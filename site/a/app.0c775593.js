(()=>{var $S=Object.defineProperty;var Ts=(n,e)=>{for(var t in e)$S(n,t,{get:e[t],enumerable:!0})};var Iv=0,mm=1,Lv=2;var ra=1,Dv=2,Ro=3,Si=0,rn=1,mt=2,aa=0,Co=1,rl=2,gm=3,xm=4,Po=5;var Gs=100,Nv=101,Fv=102,Uv=103,Ov=104,al=200,br=201,kv=202,Bv=203,bm=204,vm=205,zv=206,Hv=207,Gv=208,Vv=209,Wv=210,qv=211,Xv=212,Kv=213,jv=214,xh=0,bh=1,vh=2,oo=3,_h=4,yh=5,Mh=6,Sh=7,_m=0,Yv=1,Jv=2,wi=0,ym=1,Mm=2,Sm=3,wm=4,Tm=5,ol=6,Em=7,nm="attached",Zv="detached",Am=300,Vs=301,vr=302,cl=303,ll=304,es=1e3,bi=1001,co=1002,ut=1003,Io=1004;var ul=1005;var Dt=1006,Hh=1007;var Ti=1008;var qn=1009,Rm=1010,Cm=1011,Lo=1012,Gh=1013,Vi=1014,dn=1015,pn=1016,Vh=1017,Wh=1018,oa=1020,Pm=35902,Im=35899,Lm=1021,Dm=1022,Cn=1023,ts=1026,ls=1027,qh=1028,Xh=1029,_r=1030,Kh=1031;var jh=1033,hl=33776,fl=33777,dl=33778,pl=33779,Yh=35840,Jh=35841,Zh=35842,$h=35843,Qh=36196,ef=37492,tf=37496,nf=37488,sf=37489,ml=37490,rf=37491,af=37808,of=37809,cf=37810,lf=37811,uf=37812,hf=37813,ff=37814,df=37815,pf=37816,mf=37817,gf=37818,xf=37819,bf=37820,vf=37821,_f=36492,yf=36494,Mf=36495,Sf=36283,wf=36284,gl=36285,Tf=36286;var Kr=2300,jr=2301,mh=2302,im=2303,sm=2400,rm=2401,am=2402,$v=2500;var Nm=0,xl=1,Do=2,Qv=3200;var Ef=0,e_=1,Ws="",_t="srgb",Fn="srgb-linear",kc="linear",ht="srgb";var gh=7680;var t_=519,n_=512,i_=513,s_=514,Fm=515,r_=516,a_=517,Um=518,Om=519,km=35044,bl=35048;var vl="300 es",vi=2e3,lo=2001;function QS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var e1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(e1.Float16Array=Float16Array);function t1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function o_(){let n=uo("canvas");return n.style.display="block",n}var Ob={},ho=null;function Bc(...n){let e="THREE."+n.shift();ho?ho("log",e,...n):console.log(e,...n)}function c_(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Re(...n){n=c_(n);let e="THREE."+n.shift();if(ho)ho("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=c_(n);let e="THREE."+n.shift();if(ho)ho("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _i(...n){let e=n.join(" ");e in Ob||(Ob[e]=!0,Re(...n))}function l_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var u_={[xh]:xh,[vh]:Mh,[_h]:_h,[oo]:yh,[bh]:bh,[Mh]:vh,[Sh]:Sh,[yh]:oo},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kb=1234567,Uc=Math.PI/180,Yr=180/Math.PI;function us(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function He(n,e,t){return Math.max(e,Math.min(t,n))}function Bm(n,e){return(n%e+e)%e}function n1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function i1(n,e,t){return n!==e?(t-n)/(e-n):0}function Oc(n,e,t){return(1-t)*n+t*e}function s1(n,e,t,i){return Oc(n,e,1-Math.exp(-t*i))}function r1(n,e=1){return e-Math.abs(Bm(n,e*2)-e)}function a1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function o1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function c1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function l1(n,e){return n+Math.random()*(e-n)}function u1(n){return n*(.5-Math.random())}function h1(n){n!==void 0&&(kb=n);let e=kb+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f1(n){return n*Uc}function d1(n){return n*Yr}function p1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function m1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function _l(n){return Math.pow(2,Math.floor(Math.log2(n)))}function g1(n,e,t,i,s){let r=Math.cos,a=Math.sin,c=r(t/2),o=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(c*u,o*h,o*f,c*l);break;case"YZY":n.set(o*f,c*u,o*h,c*l);break;case"ZXZ":n.set(o*h,o*f,c*u,c*l);break;case"XZX":n.set(c*u,o*g,o*d,c*l);break;case"YXY":n.set(o*d,c*u,o*g,c*l);break;case"ZYZ":n.set(o*g,o*d,c*u,c*l);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Af(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Rf={DEG2RAD:Uc,RAD2DEG:Yr,generateUUID:us,clamp:He,euclideanModulo:Bm,mapLinear:n1,inverseLerp:i1,lerp:Oc,damp:s1,pingpong:r1,smoothstep:a1,smootherstep:o1,randInt:c1,randFloat:l1,randFloatSpread:u1,seededRandom:h1,degToRad:f1,radToDeg:d1,isPowerOfTwo:p1,ceilPowerOfTwo:m1,floorPowerOfTwo:_l,setQuaternionFromProperEuler:g1,normalize:Hm,denormalize:zm},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,c){let o=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(h!==v||o!==f||l!==d||u!==g){let m=o*f+l*d+u*g+h*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-c;if(m<.9995){let b=Math.acos(m),S=Math.sin(b);p=Math.sin(p*b)/S,c=Math.sin(c*b)/S,o=o*p+f*c,l=l*p+d*c,u=u*p+g*c,h=h*p+v*c}else{o=o*p+f*c,l=l*p+d*c,u=u*p+g*c,h=h*p+v*c;let b=1/Math.sqrt(o*o+l*l+u*u+h*h);o*=b,l*=b,u*=b,h*=b}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let c=i[s],o=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=c*g+u*h+o*d-l*f,e[t+1]=o*g+u*f+l*h-c*d,e[t+2]=l*g+u*d+c*f-o*h,e[t+3]=u*g-c*h-o*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(i/2),u=c(s/2),h=c(r/2),f=o(i/2),d=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],h=t[10],f=i+c+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-o)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>c&&i>h){let d=2*Math.sqrt(1+i-c-h);this._w=(u-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(c>h){let d=2*Math.sqrt(1+c-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+u)/d}else{let d=2*Math.sqrt(1+h-i-c);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(o+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=i*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-i*l,this._z=r*u+a*l+i*o-s*c,this._w=a*u-i*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bb.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bb.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*i),u=2*(c*t-r*s),h=2*(r*i-a*t);return this.x=t+o*l+a*h-c*u,this.y=i+o*u+c*l-r*h,this.z=s+o*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-i*o,this.z=i*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rp.copy(this).projectOnVector(e),this.sub(Rp)}reflect(e){return this.sub(Rp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rp=new P,Bb=new $t,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,c,o,l)}set(e,t,i,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],c=i[3],o=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],b=s[1],S=s[4],_=s[7],E=s[2],y=s[5],x=s[8];return r[0]=a*v+c*b+o*E,r[3]=a*m+c*S+o*y,r[6]=a*p+c*_+o*x,r[1]=l*v+u*b+h*E,r[4]=l*m+u*S+h*y,r[7]=l*p+u*_+h*x,r[2]=f*v+d*b+g*E,r[5]=f*m+d*S+g*y,r[8]=f*p+d*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-i*r*u+i*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],h=u*a-c*l,f=c*o-u*r,d=l*r-a*o,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(c*i-s*a)*v,e[3]=f*v,e[4]=(u*t-s*o)*v,e[5]=(s*r-c*t)*v,e[6]=d*v,e[7]=(i*o-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(i*o,i*l,-i*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cp.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cp.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cp=new Ge,zb=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hb=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x1(){let n={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ws?kc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fn]:{primaries:e,whitePoint:i,transfer:kc,toXYZ:zb,fromXYZ:Hb,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:zb,fromXYZ:Hb,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),n}var Je=x1();function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var za,wh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{za===void 0&&(za=uo("canvas")),za.width=e.width,za.height=e.height;let s=za.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=za}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ds(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ds(t[i]/255)*255):t[i]=Ds(t[i]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b1=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Pp(s[a].image)):r.push(Pp(s[a]))}else r=Pp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Pp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var v1=0,Ip=new P,Nt=class n extends ns{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bi,s=bi,r=Dt,a=Ti,c=Cn,o=qn,l=n.DEFAULT_ANISOTROPY,u=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=us(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ip).x}get height(){return this.source.getSize(Ip).y}get depth(){return this.source.getSize(Ip).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Am)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Am;Nt.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=He(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,l=o[0],u=o[4],h=o[8],f=o[1],d=o[5],g=o[9],v=o[2],m=o[6],p=o[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(d+1)/2,E=(p+1)/2,y=(u+f)/4,x=(h+v)/4,M=(g+m)/4;return S>_&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=y/i,r=x/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=y/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-v)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Th=class extends ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Nt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Th{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zc=class extends Nt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eh=class extends Nt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ce=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,c,o,l,u,h,f,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,c,o,l,u,h,f,d,g,v,m)}set(e,t,i,s,r,a,c,o,l,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=c,p[13]=o,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ha.setFromMatrixColumn(e,0).length(),r=1/Ha.setFromMatrixColumn(e,1).length(),a=1/Ha.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),c=Math.sin(i),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=c*u,v=c*h;t[0]=o*u,t[4]=-o*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-c*o,t[2]=v-f*l,t[6]=g+d*l,t[10]=a*o}else if(e.order==="YXZ"){let f=o*u,d=o*h,g=l*u,v=l*h;t[0]=f+v*c,t[4]=g*c-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-c,t[2]=d*c-g,t[6]=v+f*c,t[10]=a*o}else if(e.order==="ZXY"){let f=o*u,d=o*h,g=l*u,v=l*h;t[0]=f-v*c,t[4]=-a*h,t[8]=g+d*c,t[1]=d+g*c,t[5]=a*u,t[9]=v-f*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=c*u,v=c*h;t[0]=o*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=o*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,d=a*l,g=c*o,v=c*l;t[0]=o*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*o,d=a*l,g=c*o,v=c*l;t[0]=o*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=c*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_1,e,y1)}lookAt(e,t,i){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),or.crossVectors(i,ni),or.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),or.crossVectors(i,ni)),or.normalize(),Fu.crossVectors(ni,or),s[0]=or.x,s[4]=Fu.x,s[8]=ni.x,s[1]=or.y,s[5]=Fu.y,s[9]=ni.y,s[2]=or.z,s[6]=Fu.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],c=i[4],o=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],S=i[7],_=i[11],E=i[15],y=s[0],x=s[4],M=s[8],I=s[12],R=s[1],F=s[5],D=s[9],N=s[13],k=s[2],G=s[6],Y=s[10],W=s[14],$=s[3],q=s[7],Q=s[11],xe=s[15];return r[0]=a*y+c*R+o*k+l*$,r[4]=a*x+c*F+o*G+l*q,r[8]=a*M+c*D+o*Y+l*Q,r[12]=a*I+c*N+o*W+l*xe,r[1]=u*y+h*R+f*k+d*$,r[5]=u*x+h*F+f*G+d*q,r[9]=u*M+h*D+f*Y+d*Q,r[13]=u*I+h*N+f*W+d*xe,r[2]=g*y+v*R+m*k+p*$,r[6]=g*x+v*F+m*G+p*q,r[10]=g*M+v*D+m*Y+p*Q,r[14]=g*I+v*N+m*W+p*xe,r[3]=b*y+S*R+_*k+E*$,r[7]=b*x+S*F+_*G+E*q,r[11]=b*M+S*D+_*Y+E*Q,r[15]=b*I+S*N+_*W+E*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],b=o*d-l*f,S=c*d-l*h,_=c*f-o*h,E=a*d-l*u,y=a*f-o*u,x=a*h-c*u;return t*(v*b-m*S+p*_)-i*(g*b-m*E+p*y)+s*(g*S-v*E+p*x)-r*(g*_-v*y+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-i*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=t*c-i*a,S=t*o-s*a,_=t*l-r*a,E=i*o-s*c,y=i*l-r*c,x=s*l-r*o,M=u*v-h*g,I=u*m-f*g,R=u*p-d*g,F=h*m-f*v,D=h*p-d*v,N=f*p-d*m,k=b*N-S*D+_*F+E*R-y*I+x*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(c*N-o*D+l*F)*G,e[1]=(s*D-i*N-r*F)*G,e[2]=(v*x-m*y+p*E)*G,e[3]=(f*y-h*x-d*E)*G,e[4]=(o*R-a*N-l*I)*G,e[5]=(t*N-s*R+r*I)*G,e[6]=(m*_-g*x-p*S)*G,e[7]=(u*x-f*_+d*S)*G,e[8]=(a*D-c*R+l*M)*G,e[9]=(i*R-t*D-r*M)*G,e[10]=(g*y-v*_+p*b)*G,e[11]=(h*_-u*y-d*b)*G,e[12]=(c*I-a*F-o*M)*G,e[13]=(t*F-i*I+s*M)*G,e[14]=(v*S-g*E-m*b)*G,e[15]=(u*E-h*S+f*b)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+i,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+i,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,h=c+c,f=r*l,d=r*u,g=r*h,v=a*u,m=a*h,p=c*h,b=o*l,S=o*u,_=o*h,E=i.x,y=i.y,x=i.z;return s[0]=(1-(v+p))*E,s[1]=(d+_)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(d-_)*y,s[5]=(1-(f+p))*y,s[6]=(m+b)*y,s[7]=0,s[8]=(g+S)*x,s[9]=(m-b)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ha.set(s[0],s[1],s[2]).length(),c=Ha.set(s[4],s[5],s[6]).length(),o=Ha.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ki.copy(this);let l=1/a,u=1/c,h=1/o;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,t.setFromRotationMatrix(ki),i.x=a,i.y=c,i.z=o,this}makePerspective(e,t,i,s,r,a,c=vi,o=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,v;if(o)g=r/(a-r),v=a*r/(a-r);else if(c===vi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(c===lo)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,c=vi,o=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,v;if(o)g=1/(a-r),v=a/(a-r);else if(c===vi)g=-2/(a-r),v=-(a+r)/(a-r);else if(c===lo)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ha=new P,ki=new Ce,_1=new P(0,0,0),y1=new P(1,1,1),or=new P,Fu=new P,ni=new P,Gb=new Ce,Vb=new $t,Ns=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gb.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gb,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vb.setFromEuler(this),this.setFromQuaternion(Vb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ns.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M1=0,Wb=new P,Ga=new $t,Es=new Ce,Uu=new P,Sc=new P,S1=new P,w1=new $t,qb=new P(1,0,0),Xb=new P(0,1,0),Kb=new P(0,0,1),jb={type:"added"},T1={type:"removed"},Va={type:"childadded",child:null},Lp={type:"childremoved",child:null},Dp=!0,Np=!0,Ut=class n extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new Ns,i=new $t,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Ge}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Dp,this.matrixWorldAutoUpdate=Np,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.premultiply(Ga),this}rotateX(e){return this.rotateOnAxis(qb,e)}rotateY(e){return this.rotateOnAxis(Xb,e)}rotateZ(e){return this.rotateOnAxis(Kb,e)}translateOnAxis(e,t){return Wb.copy(e).applyQuaternion(this.quaternion),this.position.add(Wb.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qb,e)}translateY(e){return this.translateOnAxis(Xb,e)}translateZ(e){return this.translateOnAxis(Kb,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uu.copy(e):Uu.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(Sc,Uu,this.up):Es.lookAt(Uu,Sc,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),Ga.setFromRotationMatrix(Es),this.quaternion.premultiply(Ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jb),Va.child=e,this.dispatchEvent(Va),Va.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T1),Lp.child=e,this.dispatchEvent(Lp),Lp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Es.multiply(e.parent.matrixWorld)),e.applyMatrix4(Es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jb),Va.child=e,this.dispatchEvent(Va),Va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sc,e,S1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sc,w1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let h=o[l];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);c.length>0&&(i.geometries=c),o.length>0&&(i.materials=o),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Np}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Np=e}};Ut.DEFAULT_UP=new P(0,1,0);var lt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},E1={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(E1)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},h_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Fp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=Bm(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fp(a,r,e+1/3),this.g=Fp(a,r,e),this.b=Fp(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=_t){function i(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=h_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Je.workingToColorSpace(Rn.copy(this),e),Math.round(He(Rn.r*255,0,255))*65536+Math.round(He(Rn.g*255,0,255))*256+Math.round(He(Rn.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Rn.copy(this),t);let i=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(i,s,r),c=Math.min(i,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let h=a-c;switch(l=u<=.5?h/(a+c):h/(2-a-c),a){case i:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-i)/h+2;break;case r:o=(i-s)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=_t){Je.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,s=Rn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Gr),Bi.s===0&&(Bi.h=Gr.h),Gr.s===0&&(Gr.h=Bi.h);let i=Oc(Bi.h,Gr.h,t),s=Oc(Bi.s,Gr.s,t),r=Oc(Bi.l,Gr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Me;Me.NAMES=h_;var Hc=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ns,this.environmentIntensity=1,this.environmentRotation=new Ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new P,As=new P,Up=new P,Rs=new P,Wa=new P,qa=new P,Yb=new P,Op=new P,kp=new P,Bp=new P,zp=new qe,Hp=new qe,Gp=new qe,pr=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),zi.subVectors(e,t),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){zi.subVectors(s,t),As.subVectors(i,t),Up.subVectors(e,t);let a=zi.dot(zi),c=zi.dot(As),o=zi.dot(Up),l=As.dot(As),u=As.dot(Up),h=a*l-c*c;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*o-c*u)*f,g=(a*u-c*o)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,i,s,r,a,c,o){return this.getBarycoord(e,t,i,s,Rs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Rs.x),o.addScaledVector(a,Rs.y),o.addScaledVector(c,Rs.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return zp.setScalar(0),Hp.setScalar(0),Gp.setScalar(0),zp.fromBufferAttribute(e,t),Hp.fromBufferAttribute(e,i),Gp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zp,r.x),a.addScaledVector(Hp,r.y),a.addScaledVector(Gp,r.z),a}static isFrontFacing(e,t,i,s){return zi.subVectors(i,t),As.subVectors(e,t),zi.cross(As).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),As.subVectors(this.a,this.b),zi.cross(As).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,c;Wa.subVectors(s,i),qa.subVectors(r,i),Op.subVectors(e,i);let o=Wa.dot(Op),l=qa.dot(Op);if(o<=0&&l<=0)return t.copy(i);kp.subVectors(e,s);let u=Wa.dot(kp),h=qa.dot(kp);if(u>=0&&h<=u)return t.copy(s);let f=o*h-u*l;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(Wa,a);Bp.subVectors(e,r);let d=Wa.dot(Bp),g=qa.dot(Bp);if(g>=0&&d<=g)return t.copy(r);let v=d*l-o*g;if(v<=0&&l>=0&&g<=0)return c=l/(l-g),t.copy(i).addScaledVector(qa,c);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Yb.subVectors(r,s),c=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Yb,c);let p=1/(m+v+f);return a=v*p,c=f*p,t.copy(i).addScaledVector(Wa,a).addScaledVector(qa,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ou.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ou.copy(i.boundingBox)),Ou.applyMatrix4(e.matrixWorld),this.union(Ou)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wc),ku.subVectors(this.max,wc),Xa.subVectors(e.a,wc),Ka.subVectors(e.b,wc),ja.subVectors(e.c,wc),!Vp(A1,Xa,Ka,ja,ku)))return!1;cr.subVectors(Ka,Xa),lr.subVectors(ja,Ka),Vr.subVectors(Xa,ja);let t=[0,-cr.z,cr.y,0,-lr.z,lr.y,0,-Vr.z,Vr.y,cr.z,0,-cr.x,lr.z,0,-lr.x,Vr.z,0,-Vr.x,-cr.y,cr.x,0,-lr.y,lr.x,0,-Vr.y,Vr.x,0];return Vp(t,Xa,Ka,ja,ku)?(Bu.crossVectors(cr,lr),t=[Bu.x,Bu.y,Bu.z],Vp(t,Xa,Ka,ja,ku)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cs=[new P,new P,new P,new P,new P,new P,new P,new P],Hi=new P,Ou=new Gt,Xa=new P,Ka=new P,ja=new P,cr=new P,lr=new P,Vr=new P,wc=new P,ku=new P,Bu=new P,Wr=new P,A1=[1,0,0,0,1,0,0,0,1];function Vp(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wr.fromArray(n,r);let c=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),o=e.dot(Wr),l=t.dot(Wr),u=i.dot(Wr);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var Jt=new P,zu=new be,R1=0,rt=class extends ns{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=km,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?Af(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zu.fromBufferAttribute(this,t),zu.applyMatrix3(e),this.setXY(t,zu.x,zu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hm(e,this.array)}};var mo=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var go=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},C1=new Gt,Tc=new P,Wp=new P,Ot=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):C1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tc.subVectors(e,this.center);let t=Tc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Tc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tc.copy(e.center).add(Wp)),this.expandByPoint(Tc.copy(e.center).sub(Wp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},P1=0,xi=new Ce,qp=new Ut,Ya=new P,ii=new Gt,Ec=new Gt,Zi=new P,Hu=new P,Gu=new P,pt=class n extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(QS(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return qp.lookAt(e),qp.updateMatrix(),this.applyMatrix4(qp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ya).negate(),this.translate(Ya.x,Ya.y,Ya.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Hu.addVectors(this.boundingBox.min,ii.min),Gu.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Hu),this.boundingBox.expandByPoint(Gu)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Ec.setFromBufferAttribute(c),this.morphTargetsRelative?(Hu.addVectors(ii.min,Ec.min),Gu.addVectors(ii.max,Ec.max),ii.expandByPoint(Hu),ii.expandByPoint(Gu)):(ii.expandByPoint(Ec.min),ii.expandByPoint(Ec.max))}ii.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Zi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zi));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Zi.fromBufferAttribute(c,l),o&&(Ya.fromBufferAttribute(e,l),Zi.add(Ya)),s=Math.max(s,i.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)c[I]=new P,o[I]=new P;let u=new P,h=new P,f=new P,d=new be,g=new be,v=new be,m=new P,p=new P;function b(I,R,F){l[I]=l[R]=l[F]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),h.sub(u),f.sub(u),g.sub(d),v.sub(d);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(D),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(D),c[I].add(m),c[R].add(m),c[F].add(m),o[I].add(p),o[R].add(p),o[F].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,R=S.length;I<R;++I){let F=S[I],D=F.start,N=F.count;for(let k=D,G=Math.min(e.count,D+N);k<G;k+=3)b(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new P,E=new P,y=new P,x=new P;function M(I){y.fromBufferAttribute(s,I),x.copy(y);let R=c[I];_.copy(R),_.sub(y.multiplyScalar(y.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,R);let D=E.dot(o[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,D)}for(let I=0,R=i.count;I<R;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,c=new P,o=new P,l=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),c.fromBufferAttribute(i,g),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),c.add(u),o.add(u),l.add(u),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zi.fromBufferAttribute(e,t),Zi.normalize(),e.setXYZ(t,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,h=c.normalized,f=new l.constructor(o.length*u),d=0,g=0;for(let v=0,m=o.length;v<m;v++){c.isInterleavedBufferAttribute?d=o[v]*c.data.stride+c.offset:d=o[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new rt(f,u,h)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,i);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);o.push(d)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let l=i[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=km,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jb(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jb(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Jb(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=us()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Nn=new P,mr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Af(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Bc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Bc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hm(e,this.data.array)}},Xp=new P,I1=new P,L1=new Ge,_n=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xp.subVectors(i,t).cross(I1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Xp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||L1.getNormalMatrix(e),s=this.coplanarPoint(Xp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},D1=0,Un=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Co,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bm,this.blendDst=vm,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gh,this.stencilZFail=gh,this.stencilZPass=gh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _n().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xo=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ja,Ac=new P,Za=new P,$a=new P,Qa=new be,Rc=new be,f_=new Ce,Vu=new P,Cc=new P,Wu=new P,Zb=new be,Kp=new be,$b=new be,Gc=class extends Ut{constructor(e=new xo){if(super(),this.isSprite=!0,this.type="Sprite",Ja===void 0){Ja=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jr(t,5);Ja.setIndex([0,1,2,0,2,3]),Ja.setAttribute("position",new mr(i,3,0,!1)),Ja.setAttribute("uv",new mr(i,2,3,!1))}this.geometry=Ja,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Za.setFromMatrixScale(this.matrixWorld),f_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Za.multiplyScalar(-$a.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;qu(Vu.set(-.5,-.5,0),$a,a,Za,s,r),qu(Cc.set(.5,-.5,0),$a,a,Za,s,r),qu(Wu.set(.5,.5,0),$a,a,Za,s,r),Zb.set(0,0),Kp.set(1,0),$b.set(1,1);let c=e.ray.intersectTriangle(Vu,Cc,Wu,!1,Ac);if(c===null&&(qu(Cc.set(-.5,.5,0),$a,a,Za,s,r),Kp.set(0,1),c=e.ray.intersectTriangle(Vu,Wu,Cc,!1,Ac),c===null))return;let o=e.ray.origin.distanceTo(Ac);o<e.near||o>e.far||t.push({distance:o,point:Ac.clone(),uv:pr.getInterpolation(Ac,Vu,Cc,Wu,Zb,Kp,$b,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function qu(n,e,t,i,s,r){Qa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Rc.x=r*Qa.x-s*Qa.y,Rc.y=s*Qa.x+r*Qa.y):Rc.copy(Qa),n.copy(e),n.x+=Rc.x,n.y+=Rc.y,n.applyMatrix4(f_)}var Ps=new P,jp=new P,Xu=new P,Ku=new P,is=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jp.copy(e).add(t).multiplyScalar(.5),Xu.copy(t).sub(e).normalize(),Ku.copy(this.origin).sub(jp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xu),c=Ku.dot(this.direction),o=-Ku.dot(Xu),l=Ku.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*o-c,f=a*c-o,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*c)+f*(a*h+f+2*o)+l}else f=r,h=Math.max(0,-(a*f+c)),d=-h*h+f*(f+2*o)+l;else f=-r,h=Math.max(0,-(a*f+c)),d=-h*h+f*(f+2*o)+l;else f<=-g?(h=Math.max(0,-(-a*r+c)),f=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+f*(f+2*o)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-o),r),d=f*(f+2*o)+l):(h=Math.max(0,-(a*r+c)),f=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+f*(f+2*o)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+c)),d=-h*h+f*(f+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jp).addScaledVector(Xu,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ps.subVectors(e.center,this.origin);let i=Ps.dot(this.direction),s=Ps.dot(Ps)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=i-a,o=i+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(c=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(c=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),i>o||c>s)||((c>i||i!==i)&&(i=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=i.x-a.x,b=i.y-a.y,S=i.z-a.z,_=Math.abs(o),E=Math.abs(l),y=Math.abs(u),x,M,I,R,F,D,N,k,G,Y,W,$;if(_>=E&&_>=y?(I=o,D=h,G=g,$=p,o>=0?(x=l,M=u,R=f,F=d,N=v,k=m,Y=b,W=S):(x=u,M=l,R=d,F=f,N=m,k=v,Y=S,W=b)):E>=y?(I=l,D=f,G=v,$=b,l>=0?(x=u,M=o,R=d,F=h,N=m,k=g,Y=S,W=p):(x=o,M=u,R=h,F=d,N=g,k=m,Y=p,W=S)):(I=u,D=d,G=m,$=S,u>=0?(x=o,M=l,R=h,F=f,N=g,k=v,Y=p,W=b):(x=l,M=o,R=f,F=h,N=v,k=g,Y=b,W=p)),I===0)return null;let q=x/I,Q=M/I,xe=1/I,_e=R-q*D,et=F-Q*D,J=N-q*G,pe=k-Q*G,Se=Y-q*$,De=W-Q*$,me=Se*pe-De*J,Xe=_e*De-et*Se,jt=J*et-pe*_e;if(s){if(me<0||Xe<0||jt<0)return null}else if((me<0||Xe<0||jt<0)&&(me>0||Xe>0||jt>0))return null;let Ue=me+Xe+jt;if(Ue===0)return null;let dt=xe*(me*D+Xe*G+jt*$);return(Ue>0?dt<0:dt>0)?null:this.at(dt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.combine=_m,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qb=new Ce,qr=new is,ju=new Ot,ev=new P,Yu=new P,Ju=new P,Zu=new P,tv=new P,nv=new P,iv=new P,$u=new be,Qu=new be,eh=new be,Yp=new qe,th=new qe,sv=new P,nh=new P,st=class extends Ut{constructor(e=new pt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){th.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=o[l];h!==0&&(Yp.fromBufferAttribute(a[l],t),c?th.addScaledVector(Yp,h):th.addScaledVector(Yp.sub(i),h))}i.add(th)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ju.copy(i.boundingSphere),ju.applyMatrix4(r),qr.copy(e.ray).recast(e.near),!(ju.containsPoint(qr.origin)===!1&&(qr.intersectSphere(ju,ev)===null||qr.origin.distanceToSquared(ev)>(e.far-e.near)**2))&&(Qb.copy(r).invert(),qr.copy(e.ray).applyMatrix4(Qb),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,E=S;_<E;_+=3){let y=c.getX(_),x=c.getX(_+1),M=c.getX(_+2);s=ih(this,p,e,i,l,u,h,y,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=c.getX(m),S=c.getX(m+1),_=c.getX(m+2);s=ih(this,a,e,i,l,u,h,b,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,E=S;_<E;_+=3){let y=_,x=_+1,M=_+2;s=ih(this,p,e,i,l,u,h,y,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=m,S=m+1,_=m+2;s=ih(this,a,e,i,l,u,h,b,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function N1(n,e,t,i,s,r,a,c){let o;if(e.side===rn?o=i.intersectTriangle(a,r,s,!0,c):o=i.intersectTriangle(s,r,a,e.side===Si,c),o===null)return null;nh.copy(c),nh.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(nh);return l<t.near||l>t.far?null:{distance:l,point:nh.clone(),object:n}}function ih(n,e,t,i,s,r,a,c,o,l){n.getVertexAttribute("position",c,Yu),n.getVertexAttribute("position",o,Ju),n.getVertexAttribute("position",l,Zu);let u=N1(n,e,t,i,Yu,Ju,Zu,sv);if(u){let h=new P;pr.getBarycoord(sv,Yu,Ju,Zu,h),s&&(n.getVertexAttribute("uv",c,$u),n.getVertexAttribute("uv",o,Qu),n.getVertexAttribute("uv",l,eh),u.uv=new be().addScaledVector($u,h.x).addScaledVector(Qu,h.y).addScaledVector(eh,h.z)),r&&(n.getVertexAttribute("uv1",c,$u),n.getVertexAttribute("uv1",o,Qu),n.getVertexAttribute("uv1",l,eh),u.uv1=new be().addScaledVector($u,h.x).addScaledVector(Qu,h.y).addScaledVector(eh,h.z)),a&&(n.getVertexAttribute("normal",c,tv),n.getVertexAttribute("normal",o,nv),n.getVertexAttribute("normal",l,iv),u.normal=new P().addScaledVector(tv,h.x).addScaledVector(nv,h.y).addScaledVector(iv,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:c,b:o,c:l,normal:new P,materialIndex:0};pr.getNormal(Yu,Ju,Zu,f.normal),u.face=f,u.barycoord=h}return u}var Pc=new qe,rv=new qe,av=new qe,ov=new qe,Ic=new qe,sh=new P,Jp=new Ot,cv=new Ce,Zp=new is,Zr=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nm,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,sh),this.boundingBox.expandByPoint(sh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ot),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,sh),this.boundingSphere.expandByPoint(sh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jp.copy(this.boundingSphere),Jp.applyMatrix4(s),e.ray.intersectsSphere(Jp)!==!1&&(cv.copy(s).invert(),Zp.copy(e.ray).applyMatrix4(cv),!(this.boundingBox!==null&&Zp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zp)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ic.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ic),i.x=Ic.x,i.y=Ic.y,i.z=Ic.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zv?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;rv.fromBufferAttribute(s.attributes.skinIndex,e),av.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Pc.copy(t),t.set(0,0,0,0)):(Pc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=av.getComponent(r);if(a!==0){let c=rv.getComponent(r);ov.copy(Pc).applyMatrix4(i.boneInverses[c]).applyMatrix4(i.bones[c].matrixWorld),t.addScaledVector(ov,a)}}return t.isVector4&&(t.w=Pc.w),t.applyMatrix4(this.bindMatrixInverse)}},gr=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},ss=class extends Nt{constructor(e=null,t=1,i=1,s,r,a,c,o,l=ut,u=ut,h,f){super(null,a,c,o,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lv=new Ce,F1=new Ce,$r=class n{constructor(e=[],t=[]){this.uuid=us(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ce;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:F1;lv.multiplyMatrices(c,t[r]),lv.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ss(t,e,e,Cn,dn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Re("Skeleton: No bone found with UUID:",r),a=new gr),this.bones.push(a),this.boneInverses.push(new Ce().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let c=i[s];e.boneInverses.push(c.toArray())}return e}},yi=class extends rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},eo=new Ce,uv=new Ce,rh=[],hv=new Gt,U1=new Ce,Lc=new st,Dc=new Ot,Qr=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,U1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,eo),hv.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(hv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ot),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,eo),Dc.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Dc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Lc.geometry=this.geometry,Lc.material=this.material,Lc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dc.copy(this.boundingSphere),Dc.applyMatrix4(i),e.ray.intersectsSphere(Dc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),uv.multiplyMatrices(i,eo),Lc.matrixWorld=uv,Lc.raycast(e,rh);for(let a=0,c=rh.length;a<c;a++){let o=rh[a];o.instanceId=r,o.object=this,t.push(o)}rh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,qh,dn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xr=new Ot,O1=new be(.5,.5),ah=new P,rs=class{constructor(e=new _n,t=new _n,i=new _n,s=new _n,r=new _n,a=new _n){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],b=r[12],S=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,d-u,p-g,E-b).normalize(),s[1].setComponents(l+a,d+u,p+g,E+b).normalize(),s[2].setComponents(l+c,d+h,p+v,E+S).normalize(),s[3].setComponents(l-c,d-h,p-v,E-S).normalize(),i)s[4].setComponents(o,f,m,_).normalize(),s[5].setComponents(l-o,d-f,p-m,E-_).normalize();else if(s[4].setComponents(l-o,d-f,p-m,E-_).normalize(),t===vi)s[5].setComponents(l+o,d+f,p+m,E+_).normalize();else if(t===lo)s[5].setComponents(o,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);let t=O1.distanceTo(e.center);return Xr.radius=.7071067811865476+t,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ah.x=s.normal.x>0?e.max.x:e.min.x,ah.y=s.normal.y>0?e.max.y:e.min.y,ah.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ah)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fv=new Ce,Ah=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fv.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(fv,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var bo=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rh=new P,Ch=new P,dv=new Ce,Nc=new is,oh=new Ot,$p=new P,pv=new P,ea=class extends Ut{constructor(e=new pt,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Rh.fromBufferAttribute(t,s-1),Ch.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Rh.distanceTo(Ch);e.setAttribute("lineDistance",new at(i,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oh.copy(i.boundingSphere),oh.applyMatrix4(s),oh.radius+=r,e.ray.intersectsSphere(oh)===!1)return;dv.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(dv);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){let p=u.getX(v),b=u.getX(v+1),S=ch(this,e,Nc,o,p,b,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),p=ch(this,e,Nc,o,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){let p=ch(this,e,Nc,o,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=ch(this,e,Nc,o,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function ch(n,e,t,i,s,r,a){let c=n.geometry.attributes.position;if(Rh.fromBufferAttribute(c,s),Ch.fromBufferAttribute(c,r),t.distanceSqToSegment(Rh,Ch,$p,pv)>i)return;$p.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo($p);if(!(l<e.near||l>e.far))return{distance:l,point:pv.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var mv=new P,gv=new P,Vc=class extends ea{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)mv.fromBufferAttribute(t,s),gv.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mv.distanceTo(gv);e.setAttribute("lineDistance",new at(i,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wc=class extends ea{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vo=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xv=new Ce,om=new is,lh=new Ot,uh=new P,as=class extends Ut{constructor(e=new pt,t=new vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lh.copy(i.boundingSphere),lh.applyMatrix4(s),lh.radius+=r,e.ray.intersectsSphere(lh)===!1)return;xv.copy(s).invert(),om.copy(e.ray).applyMatrix4(xv);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);uh.fromBufferAttribute(h,m),bv(uh,m,o,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,v=d;g<v;g++)uh.fromBufferAttribute(h,g),bv(uh,g,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function bv(n,e,t,i,s,r,a){let c=om.distanceSqToPoint(n);if(c<t){let o=new P;om.closestPointToPoint(n,o),o.applyMatrix4(i);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qc=class extends Nt{constructor(e=[],t=Vs,i,s,r,a,c,o,l,u){super(e,t,i,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fs=class extends Nt{constructor(e,t,i,s,r,a,c,o,l){super(e,t,i,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Us=class extends Nt{constructor(e,t,i=Vi,s,r,a,c=ut,o=ut,l,u=ts,h=1){if(u!==ts&&u!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,c,o,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xc=class extends Us{constructor(e,t=Vi,i=Vs,s,r,a=ut,c=ut,o,l=ts){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,c,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kc=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},si=class n extends pt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function g(v,m,p,b,S,_,E,y,x,M,I){let R=_/x,F=E/M,D=_/2,N=E/2,k=y/2,G=x+1,Y=M+1,W=0,$=0,q=new P;for(let Q=0;Q<Y;Q++){let xe=Q*F-N;for(let _e=0;_e<G;_e++){let et=_e*R-D;q[v]=et*b,q[m]=xe*S,q[p]=k,l.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=y>0?1:-1,u.push(q.x,q.y,q.z),h.push(_e/x),h.push(1-Q/M),W+=1}}for(let Q=0;Q<M;Q++)for(let xe=0;xe<x;xe++){let _e=f+xe+G*Q,et=f+xe+G*(Q+1),J=f+(xe+1)+G*(Q+1),pe=f+(xe+1)+G*Q;o.push(_e,et,pe),o.push(et,J,pe),$+=6}c.addGroup(d,$,I),d+=$,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _o=class n extends pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],c=[],o=[],l=new P,u=new be;a.push(0,0,0),c.push(0,0,1),o.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),c.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,o.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yo=class n extends pt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,v=[],m=i/2,p=0;b(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function b(){let _=new P,E=new P,y=0,x=(t-e)/i;for(let M=0;M<=r;M++){let I=[],R=M/r,F=R*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,k=N*o+c,G=Math.sin(k),Y=Math.cos(k);E.x=F*G,E.y=-R*i+m,E.z=F*Y,h.push(E.x,E.y,E.z),_.set(G,x,Y).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-R),I.push(g++)}v.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=v[I][M],F=v[I+1][M],D=v[I+1][M+1],N=v[I][M+1];(e>0||I!==0)&&(u.push(R,F,N),y+=3),(t>0||I!==r-1)&&(u.push(F,D,N),y+=3)}l.addGroup(p,y,0),p+=y}function S(_){let E=g,y=new be,x=new P,M=0,I=_===!0?e:t,R=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),g++;let F=g;for(let D=0;D<=s;D++){let k=D/s*o+c,G=Math.cos(k),Y=Math.sin(k);x.x=I*Y,x.y=m*R,x.z=I*G,h.push(x.x,x.y,x.z),f.push(0,R,0),y.x=G*.5+.5,y.y=Y*.5*R+.5,d.push(y.x,y.y),g++}for(let D=0;D<s;D++){let N=E+D,k=F+D;_===!0?u.push(k,k+1,N):u.push(k+1,k,N),M+=3}l.addGroup(p,M,_===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mo=class n extends pt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=He(s,0,Math.PI*2);let r=[],a=[],c=[],o=[],l=[],u=1/t,h=new P,f=new be,d=new P,g=new P,v=new P,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),o.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),o.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=t;b++){let S=i+b*u*s,_=Math.sin(S),E=Math.cos(S);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*_,h.y=e[y].y,h.z=e[y].x*E,a.push(h.x,h.y,h.z),f.x=b/t,f.y=y/(e.length-1),c.push(f.x,f.y);let x=o[3*y+0]*_,M=o[3*y+1],I=o[3*y+0]*E;l.push(x,M,I)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){let _=S+b*e.length,E=_,y=_+e.length,x=_+e.length+1,M=_+1;r.push(E,y,M),r.push(x,M,y)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(c,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Mi=class n extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(i),o=Math.floor(s),l=c+1,u=o+1,h=e/c,f=t/o,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let b=p*f-a;for(let S=0;S<l;S++){let _=S*h-r;g.push(_,-b,0),v.push(0,0,1),m.push(S/c),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let b=0;b<c;b++){let S=b+l*p,_=b+l*(p+1),E=b+1+l*(p+1),y=b+1+l*p;d.push(S,_,y),d.push(_,E,y)}this.setIndex(d),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},jc=class n extends pt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let c=[],o=[],l=[],u=[],h=e,f=(t-e)/s,d=new P,g=new be;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),o.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let b=p+m,S=b,_=b+i+1,E=b+i+2,y=b+1;c.push(S,_,y),c.push(_,E,y)}}this.setIndex(c),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ta=class n extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+c,Math.PI),l=0,u=[],h=new P,f=new P,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let b=[],S=p/i,_=a+S*c,E=e*Math.cos(_),y=Math.sqrt(e*e-E*E),x=0;p===0&&a===0?x=.5/t:p===i&&o===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let I=M/t,R=s+I*r;h.x=-y*Math.cos(R),h.y=E,h.z=y*Math.sin(R),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(I+x,1-S),b.push(l++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let S=u[p][b+1],_=u[p][b],E=u[p+1][b],y=u[p+1][b+1];(p!==0||a>0)&&d.push(S,_,y),(p!==i-1||o<Math.PI)&&d.push(_,E,y)}this.setIndex(d),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yc=class n extends pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],u=[],h=[],f=new P,d=new P,g=new P;for(let v=0;v<=i;v++){let m=a+v/i*c;for(let p=0;p<=s;p++){let b=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(p/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,_=(s+1)*v+m;o.push(p,b,_),o.push(b,S,_)}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ca(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(vv(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(vv(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Pn(n){let e={};for(let t=0;t<n.length;t++){let i=ca(n[t]);for(let s in i)e[s]=i[s]}return e}function vv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Cf={clone:ca,merge:Pn},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=k1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Me().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ph=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yn=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ef,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ih=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lh=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function H1(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function _v(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let c=t[r]*e;for(let o=0;o!==e;++o)s[a++]=n[c+o]}return s}function G1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var os=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(i=2,r=c);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let c=i+a>>>1;e<t[c]?a=c:i=c+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dh=class extends os{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sm,endingEnd:sm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case rm:r=e,c=2*t-i;break;case am:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=i}if(o===void 0)switch(this.getSettings_().endingEnd){case rm:a=e,o=2*i-t;break;case am:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let E=0;E!==c;++E)r[E]=p*a[u+E]+b*a[l+E]+S*a[o+E]+_*a[h+E];return r}},Nh=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==c;++f)r[f]=a[l+f]*h+a[o+f]*u;return r}},Fh=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Uh=class extends os{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),v=1-g;for(let m=0;m!==c;++m)r[m]=a[l+m]*v+a[o+m]*g;return r}let f=c*2,d=e-1;for(let g=0;g!==c;++g){let v=a[l+g],m=a[o+g],p=d*f+g*2,b=h[p],S=h[p+1],_=e*f+g*2,E=u[_],y=u[_+1],x=W1(i,t,b,E,s);r[g]=d_(x,v,S,y,m)}return r}};function d_(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function V1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function W1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let c=d_(r,e,t,i,s)-n;if(Math.abs(c)<1e-10)break;let o=V1(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var Wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fc(e.settings)&&(i.settings={inTangents:hr(e.settings.inTangents,Array),outTangents:hr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case jr:t=this.InterpolantFactoryMethodLinear;break;case mh:t=this.InterpolantFactoryMethodSmooth;break;case im:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Re("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return jr;case this.InterpolantFactoryMethodSmooth:return mh;case this.InterpolantFactoryMethodBezier:return im}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Fc(this.settings)&&(yv(this.settings.inTangents,e),yv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fc(this.settings)&&(Mv(this.settings.inTangents,e),Mv(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=i[c];if(typeof o=="number"&&isNaN(o)){Ne("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){Ne("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&t1(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mh,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let h=c*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let h=c*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let c=r*i,o=a*i,l=0;l!==i;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Mv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=jr;var Os=class extends Wn{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Kr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};Jc.prototype.ValueTypeName="color";var ks=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};ks.prototype.ValueTypeName="number";var Oh=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(i-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)$t.slerpFlat(r,0,a,l-c,a,l,o);return r}},Bs=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Oh(this.times,this.values,this.getValueSize(),e)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Wn{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Kr;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};xr.prototype.ValueTypeName="vector";var Zc=class{constructor(e="",t=-1,i=[],s=$v){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=us(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,c=i.length;a!==c;++a)t.push(X1(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Wn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let c=0;c<r;c++){let o=[],l=[];o.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=H1(o);o=_v(o,1,u),l=_v(l,1,u),!s&&o[0]===0&&(o.push(r),l.push(l[0])),a.push(new ks(".morphTargetInfluences["+t[c].name+"]",o,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function q1(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ks;case"vector":case"vector2":case"vector3":case"vector4":return xr;case"color":return Jc;case"quaternion":return Bs;case"bool":case"boolean":return Os;case"string":return zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function X1(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=q1(n.type);if(n.times===void 0){let i=[],s=[];G1(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Fc(n.settings)&&(t.settings={inTangents:hr(n.settings.inTangents,Float32Array),outTangents:hr(n.settings.outTangents,Float32Array)}),t}var Qi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Sv(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Sv(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Sv(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kh=class{constructor(e,t,i){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},p_=new kh,cs=class{constructor(e){this.manager=e!==void 0?e:p_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is={},cm=class extends Error{constructor(e,t){super(e),this.response=t}},So=class extends cs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Is[e]!==void 0){Is[e].push({onLoad:t,onProgress:i,onError:s});return}Is[e]=[],Is[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Is[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:S,value:_})=>{if(S)p.close();else{v+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let y=0,x=u.length;y<x;y++){let M=u[y];M.onProgress&&M.onProgress(E)}p.enqueue(_),b()}},S=>{p.error(S)})}}});return new Response(m)}else throw new cm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(c),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Qi.add(`file:${e}`,l);let u=Is[e];delete Is[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Is[e];if(u===void 0)throw this.manager.itemError(e),l;delete Is[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var to=new WeakMap,Bh=class extends cs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=to.get(a);h===void 0&&(h=[],to.set(a,h)),h.push({onLoad:t,onError:s})}return a}let c=uo("img");function o(){u(),t&&t(this);let h=to.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}to.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Qi.remove(`image:${e}`);let f=to.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}to.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Qi.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var $c=class extends cs{constructor(e){super(e)}load(e,t,i,s){let r=new Nt,a=new Bh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},na=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qc=class extends na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qp=new Ce,wv=new P,Tv=new P,wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wv.setFromMatrixPosition(e.matrixWorld),t.position.copy(wv),Tv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Qp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===lo||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Qp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hh=new P,fh=new $t,$i=new P,el=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hh,fh,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hh,fh,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(hh,fh,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hh,fh,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ur=new P,Ev=new be,Av=new be,Zt=class extends el{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,Ev,Av),t.subVectors(Av,Ev)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/l,s*=a.width/o,i*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lm=class extends wo{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Yr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},tl=class extends na{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},um=class extends wo{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},nl=class extends na{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gi=class extends el{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hm=class extends wo{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new hm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},To=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var em=new WeakMap,il=class extends cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{em.has(a)===!0?(s&&s(em.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Qi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),em.set(o,l),Qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var no=-90,io=1,Eo=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(no,io,e,t);s.layers=this.layers,this.add(s);let r=new Zt(no,io,e,t);r.layers=this.layers,this.add(r);let a=new Zt(no,io,e,t);a.layers=this.layers,this.add(a);let c=new Zt(no,io,e,t);c.layers=this.layers,this.add(c);let o=new Zt(no,io,e,t);o.layers=this.layers,this.add(o);let l=new Zt(no,io,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zh=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vm="\\[\\]\\.:\\/",K1=new RegExp("["+Vm+"]","g"),Wm="[^"+Vm+"]",j1="[^"+Vm.replace("\\.","")+"]",Y1=/((?:WC+[\/:])*)/.source.replace("WC",Wm),J1=/(WCOD+)?/.source.replace("WCOD",j1),Z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wm),$1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wm),Q1=new RegExp("^"+Y1+J1+Z1+$1+"$"),ew=["material","materials","bones","map"],dh=["__proto__","constructor","prototype"],fm=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(e){let t=Q1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ew.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=i(c.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(dh.includes(i)||dh.includes(t.objectIndex)||dh.includes(s)||dh.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=fm;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OC=new Float32Array(1);var Rv=new Ce,sa=class{constructor(e,t,i=0,s=1/0){this.ray=new is(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rv),this}intersectObject(e,t=!0,i=[]){return dm(e,this,i,t),i.sort(Cv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)dm(e[s],this,i,t);return i.sort(Cv),i}};function Cv(n,e){return n.distance-e.distance}function dm(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,c=r.length;a<c;a++)dm(r[a],e,t,!0)}}var pm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Pv=new P,ph=new P,so=new P,ro=new P,tm=new P,tw=new P,nw=new P,Ao=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Pv.subVectors(e,this.start),ph.subVectors(this.end,this.start);let i=ph.dot(ph);if(i===0)return 0;let r=ph.dot(Pv)/i;return t&&(r=He(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=tw,i=nw){let s=10000000000000001e-32,r,a,c=this.start,o=e.start,l=this.end,u=e.end;so.subVectors(l,c),ro.subVectors(u,o),tm.subVectors(c,o);let h=so.dot(so),f=ro.dot(ro),d=ro.dot(tm);if(h<=s&&f<=s)return t.copy(c),i.copy(o),t.distanceToSquared(i);if(h<=s)r=0,a=d/f,a=He(a,0,1);else{let g=so.dot(tm);if(f<=s)a=0,r=He(-g/h,0,1);else{let v=so.dot(ro),m=h*f-v*v;m!==0?r=He((v*d-g*f)/m,0,1):r=0,a=(v*r+d)/f,a<0?(a=0,r=He(-g/h,0,1)):a>1&&(a=1,r=He((v-g)/h,0,1))}}return t.copy(c).addScaledVector(so,r),i.copy(o).addScaledVector(ro,a),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Ls=iw();function iw(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(i[o]=1024>>-l-14,i[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(i[o]=l+15<<10,i[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function sw(n){Math.abs(n)>65504&&Re("DataUtils.toHalfFloat(): Value out of range."),n=He(n,-65504,65504),Ls.floatView[0]=n;let e=Ls.uint32View[0],t=e>>23&511;return Ls.baseTable[t]+((e&8388607)>>Ls.shiftTable[t])}function rw(n){let e=n>>10;return Ls.uint32View[0]=Ls.mantissaTable[Ls.offsetTable[e]+(n&1023)]+Ls.exponentTable[e],Ls.floatView[0]}var sl=class{static toHalfFloat(e){return sw(e)}static fromHalfFloat(e){return rw(e)}};function qm(n,e,t,i){let s=aw(i);switch(t){case Lm:return n*e;case qh:return n*e/s.components*s.byteLength;case Xh:return n*e/s.components*s.byteLength;case _r:return n*e*2/s.components*s.byteLength;case Kh:return n*e*2/s.components*s.byteLength;case Dm:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case jh:return n*e*4/s.components*s.byteLength;case hl:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dl:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jh:case $h:return Math.max(n,16)*Math.max(e,8)/4;case Yh:case Zh:return Math.max(n,8)*Math.max(e,8)/2;case Qh:case ef:case nf:case sf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tf:case ml:case rf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case af:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case of:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ff:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case df:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _f:case yf:case Mf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sf:case wf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gl:case Tf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aw(n){switch(n){case qn:case Rm:return{byteLength:1,components:1};case Lo:case Cm:case pn:return{byteLength:2,components:1};case Vh:case Wh:return{byteLength:2,components:4};case Vi:case Gh:case dn:return{byteLength:4,components:1};case Pm:case Im:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function U_(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function cw(n){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),o.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,o),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let v=f[d],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){let m=f[g];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var lw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uw=`#ifdef USE_ALPHAHASH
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
#endif`,hw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mw=`#ifdef USE_AOMAP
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
#endif`,gw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xw=`#ifdef USE_BATCHING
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
#endif`,bw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_w=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mw=`#ifdef USE_IRIDESCENCE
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
#endif`,Sw=`#ifdef USE_BUMPMAP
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
#endif`,ww=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ew=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Aw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lw=`#define PI 3.141592653589793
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
} // validated`,Dw=`vec3 transformedNormal = objectNormal;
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
#endif`,Nw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ow=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zw=`#ifdef USE_ENVMAP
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
#endif`,Hw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gw=`#ifdef USE_ENVMAP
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
#endif`,Vw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ww=`#ifdef USE_ENVMAP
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
#endif`,qw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yw=`#ifdef USE_GRADIENTMAP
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
}`,Jw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eT=`#ifdef USE_ANISOTROPY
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
#endif`,tT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rT=`PhysicalMaterial material;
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
#endif`,aT=`uniform sampler2D dfgLUT;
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
}`,oT=`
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
#endif`,cT=`#if defined( RE_IndirectDiffuse )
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
#endif`,lT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bT=`#if defined( USE_POINTS_UV )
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
#endif`,vT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_T=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MT=`#if defined( USE_MORPHCOLORS )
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
#endif`,ST=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wT=`#ifdef USE_MORPHTARGETS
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
#endif`,TT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ET=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,AT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IT=`#ifdef USE_NORMALMAP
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
#endif`,LT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,KT=`float getShadowMask() {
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
}`,jT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,YT=`#ifdef USE_SKINNING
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
#endif`,JT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZT=`#ifdef USE_SKINNING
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
#endif`,$T=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nE=`#ifdef USE_TRANSMISSION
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
#endif`,iE=`#ifdef USE_TRANSMISSION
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
#endif`,sE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lE=`uniform sampler2D t2D;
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
}`,uE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hE=`uniform float backgroundBlurriness;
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
}`,fE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pE=`#include <common>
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
}`,mE=`#if DEPTH_PACKING == 3200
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
}`,gE=`#define DISTANCE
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
}`,xE=`#define DISTANCE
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
}`,bE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_E=`uniform float scale;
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
}`,yE=`uniform vec3 diffuse;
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
}`,ME=`#include <common>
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
}`,SE=`uniform vec3 diffuse;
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
}`,wE=`#define LAMBERT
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
}`,TE=`#define LAMBERT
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
}`,EE=`#define MATCAP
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
}`,AE=`#define MATCAP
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
}`,RE=`#define NORMAL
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
}`,CE=`#define NORMAL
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
}`,PE=`#define PHONG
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
}`,IE=`#define PHONG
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
}`,LE=`#define STANDARD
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
}`,DE=`#define STANDARD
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
}`,NE=`#define TOON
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
}`,FE=`#define TOON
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
}`,UE=`uniform float size;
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
}`,OE=`uniform vec3 diffuse;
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
}`,kE=`#include <common>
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
}`,BE=`uniform vec3 color;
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
}`,zE=`uniform float rotation;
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
}`,HE=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:lw,alphahash_pars_fragment:uw,alphamap_fragment:hw,alphamap_pars_fragment:fw,alphatest_fragment:dw,alphatest_pars_fragment:pw,aomap_fragment:mw,aomap_pars_fragment:gw,batching_pars_vertex:xw,batching_vertex:bw,begin_vertex:vw,beginnormal_vertex:_w,bsdfs:yw,iridescence_fragment:Mw,bumpmap_pars_fragment:Sw,clipping_planes_fragment:ww,clipping_planes_pars_fragment:Tw,clipping_planes_pars_vertex:Ew,clipping_planes_vertex:Aw,color_fragment:Rw,color_pars_fragment:Cw,color_pars_vertex:Pw,color_vertex:Iw,common:Lw,defaultnormal_vertex:Dw,displacementmap_pars_vertex:Nw,displacementmap_vertex:Fw,emissivemap_fragment:Uw,emissivemap_pars_fragment:Ow,colorspace_fragment:kw,colorspace_pars_fragment:Bw,envmap_fragment:zw,envmap_common_pars_fragment:Hw,envmap_pars_fragment:Gw,envmap_pars_vertex:Vw,envmap_physical_pars_fragment:eT,envmap_vertex:Ww,fog_vertex:qw,fog_pars_vertex:Xw,fog_fragment:Kw,fog_pars_fragment:jw,gradientmap_pars_fragment:Yw,lightmap_pars_fragment:Jw,lights_lambert_fragment:Zw,lights_lambert_pars_fragment:$w,lights_pars_begin:Qw,lights_toon_fragment:tT,lights_toon_pars_fragment:nT,lights_phong_fragment:iT,lights_phong_pars_fragment:sT,lights_physical_fragment:rT,lights_physical_pars_fragment:aT,lights_fragment_begin:oT,lights_fragment_maps:cT,lights_fragment_end:lT,lightprobes_pars_fragment:uT,logdepthbuf_fragment:hT,logdepthbuf_pars_fragment:fT,logdepthbuf_pars_vertex:dT,logdepthbuf_vertex:pT,map_fragment:mT,map_pars_fragment:gT,map_particle_fragment:xT,map_particle_pars_fragment:bT,metalnessmap_fragment:vT,metalnessmap_pars_fragment:_T,morphinstance_vertex:yT,morphcolor_vertex:MT,morphnormal_vertex:ST,morphtarget_pars_vertex:wT,morphtarget_vertex:TT,normal_fragment_begin:ET,normal_fragment_maps:AT,normal_pars_fragment:RT,normal_pars_vertex:CT,normal_vertex:PT,normalmap_pars_fragment:IT,clearcoat_normal_fragment_begin:LT,clearcoat_normal_fragment_maps:DT,clearcoat_pars_fragment:NT,iridescence_pars_fragment:FT,opaque_fragment:UT,packing:OT,premultiplied_alpha_fragment:kT,project_vertex:BT,dithering_fragment:zT,dithering_pars_fragment:HT,roughnessmap_fragment:GT,roughnessmap_pars_fragment:VT,shadowmap_pars_fragment:WT,shadowmap_pars_vertex:qT,shadowmap_vertex:XT,shadowmask_pars_fragment:KT,skinbase_vertex:jT,skinning_pars_vertex:YT,skinning_vertex:JT,skinnormal_vertex:ZT,specularmap_fragment:$T,specularmap_pars_fragment:QT,tonemapping_fragment:eE,tonemapping_pars_fragment:tE,transmission_fragment:nE,transmission_pars_fragment:iE,uv_pars_fragment:sE,uv_pars_vertex:rE,uv_vertex:aE,worldpos_vertex:oE,background_vert:cE,background_frag:lE,backgroundCube_vert:uE,backgroundCube_frag:hE,cube_vert:fE,cube_frag:dE,depth_vert:pE,depth_frag:mE,distance_vert:gE,distance_frag:xE,equirect_vert:bE,equirect_frag:vE,linedashed_vert:_E,linedashed_frag:yE,meshbasic_vert:ME,meshbasic_frag:SE,meshlambert_vert:wE,meshlambert_frag:TE,meshmatcap_vert:EE,meshmatcap_frag:AE,meshnormal_vert:RE,meshnormal_frag:CE,meshphong_vert:PE,meshphong_frag:IE,meshphysical_vert:LE,meshphysical_frag:DE,meshtoon_vert:NE,meshtoon_frag:FE,points_vert:UE,points_frag:OE,shadow_vert:kE,shadow_frag:BE,sprite_vert:zE,sprite_frag:HE},Sl=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:aa});r.uniforms.tEquirect.value=t;let a=new st(s,r),c=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Dt),new Eo(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Lf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new st(new si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Vs||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=g_(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m_(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Df(n,e,t){return new Sl(n,{minFilter:Ti,generateMipmaps:e,type:pn,colorSpace:Fn,depthBuffer:t})}function Uo(n,e,t){return new kt({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:rn,blending:aa,depthTest:!1,depthWrite:!1})}function m_(n){return Uo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function g_(n){return Uo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var GE=256,x_=256,VE=512,jm=class{constructor(e){this._cubeMapGenerator=new Lf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_l(6/r),16),GE),c=Math.min(2*a,x_),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Df(a,!1,!1),i.texture.minFilter=Dt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=WE());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/c),f.sourceSize.value=c,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Vs||e.mapping===vr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_l(s),x_),VE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Df(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function WE(){return Uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var de={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},fs={basic:{uniforms:Pn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Pn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Pn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Pn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Pn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Pn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Pn([de.points,de.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Pn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Pn([de.common,de.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Pn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Pn([de.sprite,de.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Pn([de.common,de.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Pn([de.lights,de.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};fs.physical={uniforms:Pn([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Pf={r:0,b:0,g:0},qE=new Ce,O_=new Ge;O_.set(-1,0,0,0,1,0,0,0,1);function XE(n,e,t,i,s,r){let a=new Me(0),c=s===!0?0:1,o,l,u=null,h=0,f=null,d=new WeakMap,g=null;function v(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Vs||x===vr||x===cl||x===ll)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(E):y=e.get(y)}return y}function m(E){let y=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let M=E.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==M){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new jm(n)),x.renderTarget=g.fromTexture(y,M,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function p(E){let y=!1,x=v(E);x===null?S(a,c):x&&x.isColor&&(S(x,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(E,y){let x=v(y);x&&x.isCubeTexture?(l===void 0&&(l=new st(new si(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:ca(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qE.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(O_),l.material.toneMapped=Je.getTransfer(x.colorSpace)!==ht,(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new st(new Mi(2,2),new kt({name:"BackgroundMaterial",uniforms:ca(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=Je.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(o.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function S(E,y){E.getRGB(Pf,Gm(n)),t.buffers.color.setClear(Pf.r,Pf.g,Pf.b,y,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),c=y,S(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,S(a,c)},render:p,addToRenderList:b,dispose:_}}function KE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function c(F,D,N,k,G){let Y=!1,W=h(F,k,N,D);r!==W&&(r=W,l(r.object)),Y=d(F,k,N,G),Y&&g(F,k,N,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(F,D,N,k),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function o(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function h(F,D,N,k){let G=k.wireframe===!0,Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);let W=F.isInstancedMesh===!0?F.id:0,$=Y[W];$===void 0&&($={},Y[W]=$);let q=$[N.id];q===void 0&&(q={},$[N.id]=q);let Q=q[G];return Q===void 0&&(Q=f(o()),q[G]=Q),Q}function f(F){let D=[],N=[],k=[];for(let G=0;G<t;G++)D[G]=0,N[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:k,object:F,attributes:{},index:null}}function d(F,D,N,k){let G=r.attributes,Y=D.attributes,W=0,$=N.getAttributes();for(let q in $)if($[q].location>=0){let xe=G[q],_e=Y[q];if(_e===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(_e=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(_e=F.instanceColor)),xe===void 0||xe.attribute!==_e||_e&&xe.data!==_e.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function g(F,D,N,k){let G={},Y=D.attributes,W=0,$=N.getAttributes();for(let q in $)if($[q].location>=0){let xe=Y[q];xe===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(xe=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(xe=F.instanceColor));let _e={};_e.attribute=xe,xe&&xe.data&&(_e.data=xe.data),G[q]=_e,W++}r.attributes=G,r.attributesNum=W,r.index=k}function v(){let F=r.newAttributes;for(let D=0,N=F.length;D<N;D++)F[D]=0}function m(F){p(F,0)}function p(F,D){let N=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;N[F]=1,k[F]===0&&(n.enableVertexAttribArray(F),k[F]=1),G[F]!==D&&(n.vertexAttribDivisor(F,D),G[F]=D)}function b(){let F=r.newAttributes,D=r.enabledAttributes;for(let N=0,k=D.length;N<k;N++)D[N]!==F[N]&&(n.disableVertexAttribArray(N),D[N]=0)}function S(F,D,N,k,G,Y,W){W===!0?n.vertexAttribIPointer(F,D,N,G,Y):n.vertexAttribPointer(F,D,N,k,G,Y)}function _(F,D,N,k){v();let G=k.attributes,Y=N.getAttributes(),W=D.defaultAttributeValues;for(let $ in Y){let q=Y[$];if(q.location>=0){let Q=G[$];if(Q===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let xe=Q.normalized,_e=Q.itemSize,et=e.get(Q);if(et===void 0)continue;let J=et.buffer,pe=et.type,Se=et.bytesPerElement,De=pe===n.INT||pe===n.UNSIGNED_INT||Q.gpuType===Gh;if(Q.isInterleavedBufferAttribute){let me=Q.data,Xe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,jt=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ue=0;Ue<q.locationSize;Ue++)p(q.location+Ue,me.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ue=0;Ue<q.locationSize;Ue++)m(q.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ue=0;Ue<q.locationSize;Ue++)S(q.location+Ue,_e/q.locationSize,pe,xe,Xe*Se,(jt+_e/q.locationSize*Ue)*Se,De)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<q.locationSize;me++)p(q.location+me,Q.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<q.locationSize;me++)m(q.location+me);n.bindBuffer(n.ARRAY_BUFFER,J);for(let me=0;me<q.locationSize;me++)S(q.location+me,_e/q.locationSize,pe,xe,_e*Se,_e/q.locationSize*me*Se,De)}}else if(W!==void 0){let xe=W[$];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(q.location,xe);break;case 3:n.vertexAttrib3fv(q.location,xe);break;case 4:n.vertexAttrib4fv(q.location,xe);break;default:n.vertexAttrib1fv(q.location,xe)}}}}b()}function E(){I();for(let F in i){let D=i[F];for(let N in D){let k=D[N];for(let G in k){let Y=k[G];for(let W in Y)u(Y[W].object),delete Y[W];delete k[G]}}delete i[F]}}function y(F){if(i[F.id]===void 0)return;let D=i[F.id];for(let N in D){let k=D[N];for(let G in k){let Y=k[G];for(let W in Y)u(Y[W].object),delete Y[W];delete k[G]}}delete i[F.id]}function x(F){for(let D in i){let N=i[D];for(let k in N){let G=N[k];if(G[F.id]===void 0)continue;let Y=G[F.id];for(let W in Y)u(Y[W].object),delete Y[W];delete G[F.id]}}}function M(F){for(let D in i){let N=i[D],k=F.isInstancedMesh===!0?F.id:0,G=N[k];if(G!==void 0){for(let Y in G){let W=G[Y];for(let $ in W)u(W[$].object),delete W[$];delete G[Y]}delete N[k],Object.keys(N).length===0&&delete i[D]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function jE(n,e,t){let i;function s(o){i=o}function r(o,l){n.drawArrays(i,o,l),t.update(l,i,1)}function a(o,l,u){u!==0&&(n.drawArraysInstanced(i,o,l,u),t.update(l,i,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function YE(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Cn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(x){let M=x===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qn&&x!==dn&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(Re("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:_,maxSamples:E,samples:y}}function JE(n){let e=this,t=null,i=0,s=!1,r=!1,a=new _n,c=new Ge,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:i,S=b*4,_=p.clippingState||null;o.value=_,_=u(g,f,S,d);for(let E=0;E!==S;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=o.value,g!==!0||m===null){let p=d+v*4,b=f.matrixWorldInverse;c.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=d;S!==v;++S,_+=4)a.copy(h[S]).applyMatrix4(b,c),a.normal.toArray(m,_),m[_+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var b_=256,ZE=3,$E=20,k_=256,B_=16,QE=3,eA=new P,tA=new Me,Fo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:c=eA}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,f=o.autoClearColor,d=o.autoClearDepth,g=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(tA));let m=new Eo(i,s,u);return m.position.copy(c),m.update(o,e),o.autoClear=h,o.autoClearColor=f,o.autoClearDepth=d,o.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(b_,_l(e))}_fromTexture(e,t){e.mapping===Vs||e.mapping===vr?this._setSize(e.image.length===0?b_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Df(e,!1,!1),i=Math.log2(e)-ZE;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Df(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nA(),this._integrationMaterial=iA());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/B_);for(let a=0;a<=i;a++){let c=n.lodToRoughness(a,i);if(a>i-QE)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(k_*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sA());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function nA(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${k_}u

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
	`)}function iA(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:B_}},`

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
	`)}function sA(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$E}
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
	`)}function rA(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===cl||d===ll)if(e.has(f)){let g=e.get(f).texture;return c(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Sl(g.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",l),c(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===cl||d===ll,v=d===Vs||d===vr;if(g||v){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Fo(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return g&&b&&b.height>0||v&&b&&o(b)?(i===null&&(i=new Fo(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function c(f,d){return d===cl?f.mapping=Vs:d===ll&&(f.mapping=vr),f}function o(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function aA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&_i("WebGLRenderer: "+i+" extension not supported."),s}}}function oA(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function c(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",c),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",c),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function h(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=v!==null?v.count:m.count-1,S=m.count>=65535?go:mo,_=new S(Math.ceil(b/3)*6,1),E=_.array;if(v!==null){let x=v.array;p=v.version;for(let M=0,I=0;M<b;M+=3){let R=x[M+0],F=x[M+1],D=x[M+2];E[I++]=R,E[I++]=F,E[I++]=F,E[I++]=D,E[I++]=D,E[I++]=R}}else{p=m.version;for(let x=0,M=0;x<b;x+=3){let I=x+0,R=x+1,F=x+2;E[M++]=I,E[M++]=R,E[M++]=R,E[M++]=F,E[M++]=F,E[M++]=I}}_.version=p;let y=r.get(g);y&&e.remove(y),r.set(g,_)}function f(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&o(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function cA(n,e,t){let i;function s(h){i=h}let r,a;function c(h){r=h.type,a=h.bytesPerElement}function o(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,i,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function lA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,c){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function uA(n,e,t){let i=new WeakMap,s=new qe;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(c);if(f===void 0||f.count!==h){let I=function(){x.dispose(),i.delete(c),c.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=c.attributes.position.count*S,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*E*4*h),x=new zc(y,_,E,h);x.type=dn,x.needsUpdate=!0;let M=S*4;for(let R=0;R<h;R++){let F=m[R],D=p[R],N=b[R],k=_*E*4*R;for(let G=0;G<F.count;G++){let Y=G*M;d===!0&&(s.fromBufferAttribute(F,G),y[k+Y+0]=s.x,y[k+Y+1]=s.y,y[k+Y+2]=s.z,y[k+Y+3]=0),g===!0&&(s.fromBufferAttribute(D,G),y[k+Y+4]=s.x,y[k+Y+5]=s.y,y[k+Y+6]=s.z,y[k+Y+7]=0),v===!0&&(s.fromBufferAttribute(N,G),y[k+Y+8]=s.x,y[k+Y+9]=s.y,y[k+Y+10]=s.z,y[k+Y+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new be(_,E)},i.set(c,f),c.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=c.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",g),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function hA(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var fA={[ym]:"LINEAR_TONE_MAPPING",[Mm]:"REINHARD_TONE_MAPPING",[Sm]:"CINEON_TONE_MAPPING",[wm]:"ACES_FILMIC_TONE_MAPPING",[ol]:"AGX_TONE_MAPPING",[Em]:"NEUTRAL_TONE_MAPPING",[Tm]:"CUSTOM_TONE_MAPPING"};function dA(n,e,t,i,s,r){let a=new Ft(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new pt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let h=new Ph({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new st(u,h),d=new Gi(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,b=null,S=[],_=!1,E=performance.now();this.setSize=function(y,x){a.setSize(y,x),c!==null&&c.setSize(y,x),o!==null&&o.setSize(y,x);for(let M=0;M<S.length;M++){let I=S[M];I.setSize&&I.setSize(y,x)}},this.setEffects=function(y){S=y,_=S.length>0&&S[0].isRenderPass===!0;let x=a.width,M=a.height;S.length>0&&c===null&&(c=new Ft(x,M,{type:pn,depthBuffer:!1,stencilBuffer:!1}),o=new Ft(x,M,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Us(x,M),r===!0&&(l.format=ls,l.type=oa)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<S.length;R++){let F=S[R];F.setSize&&F.setSize(x,M),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(y,x){if(m||y.toneMapping===wi&&S.length===0)return!1;if(b=x,x!==null){let M=x.width,I=x.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return _===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=wi,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=p,m=!0;let x=performance.now(),M=(x-E)/1e3;E=x;let I=a,R=c;for(let F=0;F<S.length;F++){let D=S[F];D.enabled!==!1&&(D.render(y,R,I,M),D.needsSwap!==!1&&(I=R,R=R===c?o:c))}if(g!==y.outputColorSpace||v!==y.toneMapping){g=y.outputColorSpace,v=y.toneMapping,h.defines={},Je.getTransfer(g)===ht&&(h.defines.SRGB_TRANSFER="");let F=fA[v];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(b),y.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var z_=new Nt,H_=new Us(1,1),G_=new Xc(1),V_=new zc,W_=new Eh,q_=new qc,v_=[],__=[],y_=new Float32Array(16),M_=new Float32Array(9),S_=new Float32Array(4);function Oo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=v_[s];if(r===void 0&&(r=new Float32Array(s),v_[s]=r),e!==0){i.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,n[a].toArray(r,c)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ff(n,e){let t=__[e];t===void 0&&(t=new Int32Array(e),__[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function gA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function xA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function bA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;S_.set(i),n.uniformMatrix2fv(this.addr,!1,S_),on(t,i)}}function vA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;M_.set(i),n.uniformMatrix3fv(this.addr,!1,M_),on(t,i)}}function _A(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;y_.set(i),n.uniformMatrix4fv(this.addr,!1,y_),on(t,i)}}function yA(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function MA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function SA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function wA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function TA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function EA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function AA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function RA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Uf(n){return n.version===0&&(n.compareFunction=Om,n.needsUpdate=!0),n}function CA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Uf(H_):r=z_,t.setTexture2D(e||r,s)}function PA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||W_,s)}function IA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Uf(G_):r=q_,t.setTextureCube(e||r,s)}function LA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||V_,s)}function DA(n){switch(n){case 5126:return pA;case 35664:return mA;case 35665:return gA;case 35666:return xA;case 35674:return bA;case 35675:return vA;case 35676:return _A;case 5124:case 35670:return yA;case 35667:case 35671:return MA;case 35668:case 35672:return SA;case 35669:case 35673:return wA;case 5125:return TA;case 36294:return EA;case 36295:return AA;case 36296:return RA;case 35678:case 36198:case 36298:case 36306:case 35682:return CA;case 35679:case 36299:case 36307:return PA;case 35680:case 36300:case 36308:case 36293:return IA;case 36289:case 36303:case 36311:case 36292:return LA}}function NA(n,e){n.uniform1fv(this.addr,e)}function FA(n,e){let t=Oo(e,this.size,2);n.uniform2fv(this.addr,t)}function UA(n,e){let t=Oo(e,this.size,3);n.uniform3fv(this.addr,t)}function OA(n,e){let t=Oo(e,this.size,4);n.uniform4fv(this.addr,t)}function kA(n,e){let t=Oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function BA(n,e){let t=Oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zA(n,e){let t=Oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function HA(n,e){n.uniform1iv(this.addr,e)}function GA(n,e){n.uniform2iv(this.addr,e)}function VA(n,e){n.uniform3iv(this.addr,e)}function WA(n,e){n.uniform4iv(this.addr,e)}function qA(n,e){n.uniform1uiv(this.addr,e)}function XA(n,e){n.uniform2uiv(this.addr,e)}function KA(n,e){n.uniform3uiv(this.addr,e)}function jA(n,e){n.uniform4uiv(this.addr,e)}function YA(n,e,t){let i=this.cache,s=e.length,r=Ff(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Uf(H_):a=z_;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function JA(n,e,t){let i=this.cache,s=e.length,r=Ff(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||W_,r[a])}function ZA(n,e,t){let i=this.cache,s=e.length,r=Ff(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Uf(G_):a=q_;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function $A(n,e,t){let i=this.cache,s=e.length,r=Ff(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||V_,r[a])}function QA(n){switch(n){case 5126:return NA;case 35664:return FA;case 35665:return UA;case 35666:return OA;case 35674:return kA;case 35675:return BA;case 35676:return zA;case 5124:case 35670:return HA;case 35667:case 35671:return GA;case 35668:case 35672:return VA;case 35669:case 35673:return WA;case 5125:return qA;case 36294:return XA;case 36295:return KA;case 36296:return jA;case 35678:case 36198:case 36298:case 36306:case 35682:return YA;case 35679:case 36299:case 36307:return JA;case 35680:case 36300:case 36308:case 36293:return ZA;case 36289:case 36303:case 36311:case 36292:return $A}}var Ym=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=DA(t.type)}},Jm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QA(t.type)}},Zm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],i)}}},Xm=/(\w+)(\])?(\[|\.)?/g;function w_(n,e){n.seq.push(e),n.map[e.id]=e}function eR(n,e,t){let i=n.name,s=i.length;for(Xm.lastIndex=0;;){let r=Xm.exec(i),a=Xm.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){w_(t,l===void 0?new Ym(c,n,e):new Jm(c,n,e));break}else{let h=t.map[c];h===void 0&&(h=new Zm(c),w_(t,h)),t=h}}}var No=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);eR(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=i[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function T_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var tR=37297,nR=0;function iR(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;i.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return i.join(`
`)}var E_=new Ge;function sR(n){Je._getMatrix(E_,Je.workingColorSpace,n);let e=`mat3( ${E_.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case kc:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function A_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+iR(n.getShaderSource(e),c)}else return r}function rR(n,e){let t=sR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var aR={[ym]:"Linear",[Mm]:"Reinhard",[Sm]:"Cineon",[wm]:"ACESFilmic",[ol]:"AgX",[Em]:"Neutral",[Tm]:"Custom"};function oR(n,e){let t=aR[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var If=new P;function cR(){Je.getLuminanceCoefficients(If);let n=If.x.toFixed(4),e=If.y.toFixed(4),t=If.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function uR(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hR(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:c}}return t}function Ml(n){return n!==""}function R_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function C_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fR=/^[ \t]*#include +<([\w\d./]+)>/gm;function $m(n){return n.replace(fR,dR)}function dR(n,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $m(t)}var pR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P_(n){return n.replace(pR,mR)}function mR(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function I_(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var gR={[ra]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function xR(n){return gR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bR={[vr]:"ENVMAP_MODE_REFRACTION"};function vR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _R={[_m]:"ENVMAP_BLENDING_MULTIPLY",[Yv]:"ENVMAP_BLENDING_MIX",[Jv]:"ENVMAP_BLENDING_ADD"};function yR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_R[n.combine]||"ENVMAP_BLENDING_NONE"}function MR(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=xR(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vR(t),h=yR(t),f=lR(t),d=uR(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ml).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ml).join(`
`),m.length>0&&(m+=`
`)):(v=[I_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),m=[I_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==wi?oR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,rR("linearToOutputTexel",t.outputColorSpace),cR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ml).join(`
`)),a=$m(a),a=R_(a,t),a=C_(a,t),c=$m(c),c=R_(c,t),c=C_(c,t),a=P_(a),c=P_(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+v+a,S=p+m+c,_=T_(s,s.VERTEX_SHADER,b),E=T_(s,s.FRAGMENT_SHADER,S);s.attachShader(g,_),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(E)||"",k=F.trim(),G=D.trim(),Y=N.trim(),W=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,E);else{let q=A_(s,_,"vertex"),Q=A_(s,E,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+q+`
`+Q)}else k!==""?Re("WebGLProgram: Program Info Log:",k):(G===""||Y==="")&&($=!1);$&&(R.diagnostics={runnable:W,programLog:k,vertexShader:{log:G,prefix:v},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(_),s.deleteShader(E),x=new No(s,g),M=hR(s,g)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,tR)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nR++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=E,this}var SR=0,Qm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new eg(e),t.set(e,i)),i}},eg=class{constructor(e){this.id=SR++,this.code=e,this.usedTimes=0}};function wR(n){return n===_r||n===ml||n===gl}function TR(n,e,t,i,s,r){let a=new fr,c=new Qm,o=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return o.add(x),x===0?"uv":`uv${x}`}function g(x,M,I,R,F,D){let N=R.fog,k=F.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||G,Y),$=f[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Re("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xe=Q!==void 0?Q.length:0,_e=0;k.morphAttributes.position!==void 0&&(_e=1),k.morphAttributes.normal!==void 0&&(_e=2),k.morphAttributes.color!==void 0&&(_e=3);let et,J,pe,Se;if($){let fe=fs[$];et=fe.vertexShader,J=fe.fragmentShader}else{et=x.vertexShader,J=x.fragmentShader;let fe=c.getVertexShaderStage(x),je=c.getFragmentShaderStage(x);c.update(x,fe,je),pe=fe.id,Se=je.id}let De=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Xe=F.isInstancedMesh===!0,jt=F.isBatchedMesh===!0,Ue=!!x.map,dt=!!x.matcap,Ct=!!W,nt=Ct&&W.isPMREMTexture===!0,bn=!!x.aoMap,zt=!!x.lightMap,di=!!x.bumpMap&&x.wireframe===!1,Pt=!!x.normalMap,Fi=!!x.displacementMap,vn=!!x.emissiveMap,ti=!!x.metalnessMap,pi=!!x.roughnessMap,mi=x.anisotropy>0,O=x.clearcoat>0,gi=x.diffuseRoughness>0,It=x.dispersion>0,Lt=x.retroreflectivity>0,ae=x.iridescence>0,nn=x.sheen>0,Oe=x.transmission>0,We=mi&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,w=O&&!!x.clearcoatNormalMap,B=O&&!!x.clearcoatRoughnessMap,ee=gi&&!!x.diffuseRoughnessMap,Z=ae&&!!x.iridescenceMap,se=ae&&!!x.iridescenceThicknessMap,oe=nn&&!!x.sheenColorMap,K=nn&&!!x.sheenRoughnessMap,j=!!x.specularMap,re=!!x.specularColorMap,ye=!!x.specularIntensityMap,L=Oe&&!!x.transmissionMap,X=Oe&&!!x.thicknessMap,te=!!x.gradientMap,ie=!!x.alphaMap,ue=x.alphaTest>0,he=!!x.alphaHash,ke=!!x.extensions,ne=wi;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Ke=nt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ae={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:J,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:jt,batchingColor:jt&&F._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&F.instanceColor!==null,instancingMorph:Xe&&F.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:dt,envMap:Ct,envMapMode:Ct&&W.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ke.length-1:null,envMapSize:nt?Ke[0].width:null,aoMap:bn,lightMap:zt,bumpMap:di,normalMap:Pt,displacementMap:Fi,emissiveMap:vn,normalMapObjectSpace:Pt&&x.normalMapType===e_,normalMapTangentSpace:Pt&&x.normalMapType===Ef,packedNormalMap:Pt&&x.normalMapType===Ef&&wR(x.normalMap.format),metalnessMap:ti,roughnessMap:pi,anisotropy:mi,anisotropyMap:We,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:B,diffuseRoughness:gi,diffuseRoughnessMap:ee,dispersion:It,retroreflection:Lt,iridescence:ae,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:nn,sheenColorMap:oe,sheenRoughnessMap:K,specularMap:j,specularColorMap:re,specularIntensityMap:ye,transmission:Oe,transmissionMap:L,thicknessMap:X,gradientMap:te,opaque:x.transparent===!1&&x.blending===Co&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:ue,alphaHash:he,combine:x.combine,mapUv:Ue&&d(x.map.channel),aoMapUv:bn&&d(x.aoMap.channel),lightMapUv:zt&&d(x.lightMap.channel),bumpMapUv:di&&d(x.bumpMap.channel),normalMapUv:Pt&&d(x.normalMap.channel),displacementMapUv:Fi&&d(x.displacementMap.channel),emissiveMapUv:vn&&d(x.emissiveMap.channel),metalnessMapUv:ti&&d(x.metalnessMap.channel),roughnessMapUv:pi&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:re&&d(x.specularColorMap.channel),specularIntensityMapUv:ye&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:ie&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Pt||mi),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Ue||ie),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:_e,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&Je.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:vn&&x.emissiveMap.isVideoTexture===!0&&Je.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mt,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&x.extensions.multiDraw===!0||jt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ae.vertexUv1s=o.has(1),Ae.vertexUv2s=o.has(2),Ae.vertexUv3s=o.has(3),o.clear(),Ae}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let M=f[x.type],I;if(M){let R=fs[M];I=Cf.clone(R.uniforms)}else I=x.uniforms;return I}function S(x,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new MR(n,M,x,s),l.push(I),u.set(M,I)),I}function _(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){c.remove(x)}function y(){c.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:b,acquireProgram:S,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:y}}function ER(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function s(a,c,o){n.get(a)[c]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function AR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function L_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function D_(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function c(f,d,g,v,m,p){let b=n[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},n[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=g,b.materialVariant=a(f),b.groupOrder=v,b.renderOrder=f.renderOrder,b.z=m,b.group=p),e++,b}function o(f,d,g,v,m,p,b){b.reversedDepth===!0&&(m=-m);let S=c(f,d,g,v,m,p);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(f,d,g,v,m,p){let b=c(f,d,g,v,m,p);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function u(f,d){t.length>1&&t.sort(f||AR),i.length>1&&i.sort(d||L_),s.length>1&&s.sort(d||L_)}function h(){for(let f=e,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function RR(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new D_,n.set(i,[a])):s>=r.length?(a=new D_,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function CR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Me};break;case"SpotLight":t={position:new P,direction:new P,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function PR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var IR=0;function LR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function DR(n){let e=new CR,t=PR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ce,a=new Ce;function c(l){let u=0,h=0,f=0,d=0,g=0,v=0,m=0,p=0,b=0,S=0,_=0,E=0,y=0,x=0,M=0,I=0;l.sort(LR);for(let F=0,D=l.length;F<D;F++){let N=l[F],k=N.color,G=N.intensity,Y=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===_r?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=k.r*G,h+=k.g*G,f+=k.b*G;else if(N.isSunLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,Q=t.get(N);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=Q,i.sunShadowMap[g]=W;let xe=q.getViewportCount();for(let _e=0;_e<xe;_e++)i.sunShadowMatrix[v+_e]=q.getMatrix(_e),i.sunShadowCascade[v+_e]=q._cascadeData[_e];v+=xe,g++}i.sun[d]=$,d++}else if(N.isDirectionalLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,Q=t.get(N);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=N.shadow.matrix,E++}i.directional[m]=$,m++}else if(N.isSpotLight){let $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(k).multiplyScalar(G),$.distance=Y,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,i.spot[b]=$;let q=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,q.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[b]=q.matrix,N.castShadow){let Q=t.get(N);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[b]=Q,i.spotShadowMap[b]=W,x++}b++}else if(N.isRectAreaLight){let $=e.get(N);$.color.copy(k).multiplyScalar(G),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=$,S++}else if(N.isPointLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let q=N.shadow,Q=t.get(N);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[p]=Q,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=N.shadow.matrix,y++}i.point[p]=$,p++}else if(N.isHemisphereLight){let $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(G),$.groundColor.copy(N.groundColor).multiplyScalar(G),i.hemi[_]=$,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==b||R.rectAreaLength!==S||R.hemiLength!==_||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=m,i.spot.length=b,i.rectArea.length=S,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=b,R.rectAreaLength=S,R.hemiLength=_,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=M,i.version=IR++)}function o(l,u){let h=0,f=0,d=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let b=0,S=l.length;b<S;b++){let _=l[b];if(_.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),h++}else if(_.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(_.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:c,setupView:o,state:i}}function N_(n){let e=new DR(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function c(h){i.push(h)}function o(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function NR(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new N_(n),e.set(s,[c])):r>=a.length?(c=new N_(n),a.push(c)):c=a[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var FR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UR=`uniform sampler2D shadow_pass;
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
}`,OR=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],kR=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],F_=new Ce,yl=new P,Km=new P;function BR(n,e,t){let i=new rs,s=new be,r=new be,a=new qe,c=new Ih,o=new Lh,l={},u=t.maxTextureSize,h={[Si]:rn,[rn]:Si,[mt]:mt},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:FR,fragmentShader:UR}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new st(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let p=this.type;this.render=function(y,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Dv&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),D=n.state;D.setBlending(aa),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=y.length;k<G;k++){let Y=y[k],W=Y.shadow;if(W===void 0){Re("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let $=W.getFrameExtents();s.multiply($),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,W.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ro){if(Y.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ft(s.x,s.y,{format:_r,type:pn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Us(s.x,s.y,dn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=ts,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ut,W.map.depthTexture.magFilter=ut}else Y.isPointLight?(W.map=new Sl(s.x),W.map.depthTexture=new Xc(s.x,Vi)):(W.map=new Ft(s.x,s.y),W.map.depthTexture=new Us(s.x,s.y,Vi)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=ts,this.type===ra?(W.map.depthTexture.compareFunction=q?Um:Fm,W.map.depthTexture.minFilter=Dt,W.map.depthTexture.magFilter=Dt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ut,W.map.depthTexture.magFilter=ut);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,M);let xe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let _e=0;_e<Q;_e++){let et=W.getCamera(_e);if(Y.isPointLight){let J=W.camera,pe=W.matrix,Se=Y.distance||J.far;Se!==J.far&&(J.far=Se,J.updateProjectionMatrix()),yl.setFromMatrixPosition(Y.matrixWorld),J.position.copy(yl),Km.copy(J.position),Km.add(OR[_e]),J.up.copy(kR[_e]),J.lookAt(Km),J.updateMatrixWorld(),pe.makeTranslation(-yl.x,-yl.y,-yl.z),F_.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(F_,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(W.map),n.clear());let J=W.getViewport(_e);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a)}i=W.getFrustum(_e),_(x,M,et,Y,xe,this.type)}W.isPointLightShadow!==!0&&this.type===Ro&&b(W,M),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(I,R,F)};function b(y,x){let M=e.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ft(s.x,s.y,{format:_r,type:pn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(x,null,M,d,v,null)}function S(y,x,M,I){let R=null,F=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(F!==void 0)R=F;else if(R=M.isPointLight===!0?o:c,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,N=x.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let G=k[N];G===void 0&&(G=R.clone(),k[N]=G,x.addEventListener("dispose",E)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Ro?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=M}return R}function _(y,x,M,I,R,F){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&F===Ro)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let k=e.update(y),G=y.material;if(Array.isArray(G)){let Y=k.groups;for(let W=0,$=Y.length;W<$;W++){let q=Y[W],Q=G[q.materialIndex];if(Q&&Q.visible){let xe=S(y,Q,I,F);y.onBeforeShadow(n,y,x,M,k,xe,q),n.renderBufferDirect(M,null,k,xe,y,q),y.onAfterShadow(n,y,x,M,k,xe,q)}}}else if(G.visible){let Y=S(y,G,I,F);y.onBeforeShadow(n,y,x,M,k,Y,null),n.renderBufferDirect(M,null,k,Y,y,null),y.onAfterShadow(n,y,x,M,k,Y,null)}}let N=y.children;for(let k=0,G=N.length;k<G;k++)_(N[k],x,M,I,R,F)}function E(y){y.target.removeEventListener("dispose",E);for(let M in l){let I=l[M],R=y.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function zR(n,e){function t(){let L=!1,X=new qe,te=null,ie=new qe(0,0,0,0);return{setMask:function(ue){te!==ue&&!L&&(n.colorMask(ue,ue,ue,ue),te=ue)},setLocked:function(ue){L=ue},setClear:function(ue,he,ke,ne,Ke){Ke===!0&&(ue*=ne,he*=ne,ke*=ne),X.set(ue,he,ke,ne),ie.equals(X)===!1&&(n.clearColor(ue,he,ke,ne),ie.copy(X))},reset:function(){L=!1,te=null,ie.set(-1,0,0,0)}}}function i(){let L=!1,X=!1,te=null,ie=null,ue=null;return{setReversed:function(he){if(X!==he){let ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),X=he;let ne=ue;ue=null,this.setClear(ne)}},getReversed:function(){return X},setTest:function(he){he?me(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(he){te!==he&&!L&&(n.depthMask(he),te=he)},setFunc:function(he){if(X&&(he=u_[he]),ie!==he){switch(he){case xh:n.depthFunc(n.NEVER);break;case bh:n.depthFunc(n.ALWAYS);break;case vh:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case _h:n.depthFunc(n.EQUAL);break;case yh:n.depthFunc(n.GEQUAL);break;case Mh:n.depthFunc(n.GREATER);break;case Sh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=he}},setLocked:function(he){L=he},setClear:function(he){ue!==he&&(ue=he,X&&(he=1-he),n.clearDepth(he))},reset:function(){L=!1,te=null,ie=null,ue=null,X=!1}}}function s(){let L=!1,X=null,te=null,ie=null,ue=null,he=null,ke=null,ne=null,Ke=null;return{setTest:function(Ae){L||(Ae?me(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Ae){X!==Ae&&!L&&(n.stencilMask(Ae),X=Ae)},setFunc:function(Ae,fe,je){(te!==Ae||ie!==fe||ue!==je)&&(n.stencilFunc(Ae,fe,je),te=Ae,ie=fe,ue=je)},setOp:function(Ae,fe,je){(he!==Ae||ke!==fe||ne!==je)&&(n.stencilOp(Ae,fe,je),he=Ae,ke=fe,ne=je)},setLocked:function(Ae){L=Ae},setClear:function(Ae){Ke!==Ae&&(n.clearStencil(Ae),Ke=Ae)},reset:function(){L=!1,X=null,te=null,ie=null,ue=null,he=null,ke=null,ne=null,Ke=null}}}let r=new t,a=new i,c=new s,o={},l=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],v=null,m=!1,p=null,b=null,S=null,_=null,E=null,y=null,x=null,M=new Me(0,0,0),I=0,R=!1,F=null,D=null,N=null,k=null,G=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,$=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=$>=2);let Q=null,xe={},_e=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),J=new qe().fromArray(_e),pe=new qe().fromArray(et);function Se(L,X,te,ie){let ue=new Uint8Array(4),he=n.createTexture();n.bindTexture(L,he),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<te;ke++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(X+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return he}let De={};De[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),me(n.DEPTH_TEST),a.setFunc(oo),Pt(!1),Fi(mm),me(n.CULL_FACE),zt(aa);function me(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Xe(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function jt(L,X){return L===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[L]===X?!1:(n.bindFramebuffer(L,X),f[L]=X,!0)}function Ue(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),f[L]||null}function dt(L,X){let te=g,ie=!1;if(L){te=d.get(X),te===void 0&&(te=[],d.set(X,te));let ue=L.textures;if(te.length!==ue.length||te[0]!==n.COLOR_ATTACHMENT0){for(let he=0,ke=ue.length;he<ke;he++)te[he]=n.COLOR_ATTACHMENT0+he;te.length=ue.length,ie=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ie=!0);ie&&n.drawBuffers(te)}function Ct(L){return v!==L?(n.useProgram(L),v=L,!0):!1}let nt={[Gs]:n.FUNC_ADD,[Nv]:n.FUNC_SUBTRACT,[Fv]:n.FUNC_REVERSE_SUBTRACT};nt[Uv]=n.MIN,nt[Ov]=n.MAX;let bn={[al]:n.ZERO,[br]:n.ONE,[kv]:n.SRC_COLOR,[bm]:n.SRC_ALPHA,[Wv]:n.SRC_ALPHA_SATURATE,[Gv]:n.DST_COLOR,[zv]:n.DST_ALPHA,[Bv]:n.ONE_MINUS_SRC_COLOR,[vm]:n.ONE_MINUS_SRC_ALPHA,[Vv]:n.ONE_MINUS_DST_COLOR,[Hv]:n.ONE_MINUS_DST_ALPHA,[qv]:n.CONSTANT_COLOR,[Xv]:n.ONE_MINUS_CONSTANT_COLOR,[Kv]:n.CONSTANT_ALPHA,[jv]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(L,X,te,ie,ue,he,ke,ne,Ke,Ae){if(L===aa){m===!0&&(Xe(n.BLEND),m=!1);return}if(m===!1&&(me(n.BLEND),m=!0),L!==Po){if(L!==p||Ae!==R){if((b!==Gs||E!==Gs)&&(n.blendEquation(n.FUNC_ADD),b=Gs,E=Gs),Ae)switch(L){case Co:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFunc(n.ONE,n.ONE);break;case gm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",L);break}else switch(L){case Co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gm:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xm:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",L);break}S=null,_=null,y=null,x=null,M.set(0,0,0),I=0,p=L,R=Ae}return}ue=ue||X,he=he||te,ke=ke||ie,(X!==b||ue!==E)&&(n.blendEquationSeparate(nt[X],nt[ue]),b=X,E=ue),(te!==S||ie!==_||he!==y||ke!==x)&&(n.blendFuncSeparate(bn[te],bn[ie],bn[he],bn[ke]),S=te,_=ie,y=he,x=ke),(ne.equals(M)===!1||Ke!==I)&&(n.blendColor(ne.r,ne.g,ne.b,Ke),M.copy(ne),I=Ke),p=L,R=!1}function di(L,X){L.side===mt?Xe(n.CULL_FACE):me(n.CULL_FACE);let te=L.side===rn;X&&(te=!te),Pt(te),L.blending===Co&&L.transparent===!1?zt(aa):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ie=L.stencilWrite;c.setTest(ie),ie&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ti(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(L){F!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),F=L)}function Fi(L){L!==Iv?(me(n.CULL_FACE),L!==D&&(L===mm?n.cullFace(n.BACK):L===Lv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),D=L}function vn(L){L!==N&&(W&&n.lineWidth(L),N=L)}function ti(L,X,te){L?(me(n.POLYGON_OFFSET_FILL),(k!==X||G!==te)&&(k=X,G=te,a.getReversed()&&(X=-X,te=-te),n.polygonOffset(X,te))):Xe(n.POLYGON_OFFSET_FILL)}function pi(L){L?me(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function mi(L){L===void 0&&(L=n.TEXTURE0+Y-1),Q!==L&&(n.activeTexture(L),Q=L)}function O(L,X,te){te===void 0&&(Q===null?te=n.TEXTURE0+Y-1:te=Q);let ie=xe[te];ie===void 0&&(ie={type:void 0,texture:void 0},xe[te]=ie),(ie.type!==L||ie.texture!==X)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(L,X||De[L]),ie.type=L,ie.texture=X)}function gi(){let L=xe[Q];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function It(){try{n.compressedTexImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ae(){try{n.texSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function nn(){try{n.texSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function C(){try{n.texStorage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function w(){try{n.texStorage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function B(){try{n.texImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ee(){try{n.texImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Z(L){return h[L]!==void 0?h[L]:n.getParameter(L)}function se(L,X){h[L]!==X&&(n.pixelStorei(L,X),h[L]=X)}function oe(L){J.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function K(L){pe.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),pe.copy(L))}function j(L,X){let te=l.get(X);te===void 0&&(te=new WeakMap,l.set(X,te));let ie=te.get(L);ie===void 0&&(ie=n.getUniformBlockIndex(X,L.name),n.uniformBlockBinding(X,ie,ie),te.set(L,ie))}function re(L,X,te){let ue=l.get(X).get(L);o[ue]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,te),o[ue]=te)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,xe={},f={},o={},d=new WeakMap,g=[],v=null,m=!1,p=null,b=null,S=null,_=null,E=null,y=null,x=null,M=new Me(0,0,0),I=0,R=!1,F=null,D=null,N=null,k=null,G=null,J.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:me,disable:Xe,bindFramebuffer:jt,getBoundFramebuffer:Ue,drawBuffers:dt,useProgram:Ct,setBlending:zt,setMaterial:di,setFlipSided:Pt,setCullFace:Fi,setLineWidth:vn,setPolygonOffset:ti,setScissorTest:pi,activeTexture:mi,bindTexture:O,unbindTexture:gi,compressedTexImage2D:It,compressedTexImage3D:Lt,texImage2D:B,texImage3D:ee,pixelStorei:se,getParameter:Z,updateUBOMapping:j,uniformBlockBinding:re,texStorage2D:C,texStorage3D:w,texSubImage2D:ae,texSubImage3D:nn,compressedTexSubImage2D:Oe,compressedTexSubImage3D:We,scissor:oe,viewport:K,reset:ye}}function HR(n,e,t,i,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return m?new OffscreenCanvas(C,w):uo("canvas")}function b(C,w,B){let ee=1,Z=We(C);if((Z.width>B||Z.height>B)&&(ee=B/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(ee*Z.width),oe=Math.floor(ee*Z.height);f===void 0&&(f=p(se,oe));let K=w?p(se,oe):f;return K.width=se,K.height=oe,K.getContext("2d").drawImage(C,0,0,se,oe),Re("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+oe+")."),K}else return"data"in C&&Re("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function S(C){return C.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,w,B,ee,Z,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe;ee&&(oe=e.get("EXT_texture_norm16"),oe||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===n.RED&&(B===n.FLOAT&&(K=n.R32F),B===n.HALF_FLOAT&&(K=n.R16F),B===n.UNSIGNED_BYTE&&(K=n.R8),B===n.UNSIGNED_SHORT&&oe&&(K=oe.R16_EXT),B===n.SHORT&&oe&&(K=oe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.R8UI),B===n.UNSIGNED_SHORT&&(K=n.R16UI),B===n.UNSIGNED_INT&&(K=n.R32UI),B===n.BYTE&&(K=n.R8I),B===n.SHORT&&(K=n.R16I),B===n.INT&&(K=n.R32I)),w===n.RG&&(B===n.FLOAT&&(K=n.RG32F),B===n.HALF_FLOAT&&(K=n.RG16F),B===n.UNSIGNED_BYTE&&(K=n.RG8),B===n.UNSIGNED_SHORT&&oe&&(K=oe.RG16_EXT),B===n.SHORT&&oe&&(K=oe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RG8UI),B===n.UNSIGNED_SHORT&&(K=n.RG16UI),B===n.UNSIGNED_INT&&(K=n.RG32UI),B===n.BYTE&&(K=n.RG8I),B===n.SHORT&&(K=n.RG16I),B===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RGB8UI),B===n.UNSIGNED_SHORT&&(K=n.RGB16UI),B===n.UNSIGNED_INT&&(K=n.RGB32UI),B===n.BYTE&&(K=n.RGB8I),B===n.SHORT&&(K=n.RGB16I),B===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),B===n.UNSIGNED_INT&&(K=n.RGBA32UI),B===n.BYTE&&(K=n.RGBA8I),B===n.SHORT&&(K=n.RGBA16I),B===n.INT&&(K=n.RGBA32I)),w===n.RGB&&(B===n.UNSIGNED_SHORT&&oe&&(K=oe.RGB16_EXT),B===n.SHORT&&oe&&(K=oe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),w===n.RGBA){let j=se?kc:Je.getTransfer(Z);B===n.FLOAT&&(K=n.RGBA32F),B===n.HALF_FLOAT&&(K=n.RGBA16F),B===n.UNSIGNED_BYTE&&(K=j===ht?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&oe&&(K=oe.RGBA16_EXT),B===n.SHORT&&oe&&(K=oe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(C,w){let B;return C?w===null||w===Vi||w===oa?B=n.DEPTH24_STENCIL8:w===dn?B=n.DEPTH32F_STENCIL8:w===Lo&&(B=n.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vi||w===oa?B=n.DEPTH_COMPONENT24:w===dn?B=n.DEPTH_COMPONENT32F:w===Lo&&(B=n.DEPTH_COMPONENT16),B}function M(C,w){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==ut&&C.minFilter!==Dt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function I(C){let w=new WeakRef(C);i.get(C).__ref=w,g.add(w),v.register(C,w,w)}function R(C){let w=i.get(C).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function F(C){N(C.target)}function D(C){k(C.target)}function N(C){C.removeEventListener("dispose",F),R(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function k(C){C.removeEventListener("dispose",D),R(C),$(C)}function G(){for(let C of g){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):N(w))}g.clear(),h.clear()}function Y(C){let w=i.get(C);if(w.__webglInit===void 0)return;let B=C.source,ee=d.get(B);if(ee){let Z=ee[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&W(C),Object.keys(ee).length===0&&d.delete(B)}i.remove(C)}function W(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let B=C.source,ee=d.get(B);delete ee[w.__cacheKey],a.memory.textures--}function $(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&N(B),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let se=0;se<w.__webglFramebuffer[Z].length;se++)n.deleteFramebuffer(w.__webglFramebuffer[Z][se]);else n.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[Z]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ee=C.textures;for(let Z=0,se=ee.length;Z<se;Z++){let oe=i.get(ee[Z]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),a.memory.textures--),i.remove(ee[Z])}i.remove(C)}let q=0;function Q(){q=0}function xe(){return q}function _e(C){q=C}function et(){let C=q;return C>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function J(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function pe(C,w){let B=i.get(C);if(C.isVideoTexture&&nn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let ee=C.image;if(ee===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(B,C,w);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function Se(C,w){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){zt(B,C,w);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function De(C,w){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){zt(B,C,w);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function me(C,w){let B=i.get(C);if(C.version>0&&B.__version!==C.version){di(B,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}let Xe={[es]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[co]:n.MIRRORED_REPEAT},jt={[ut]:n.NEAREST,[Io]:n.NEAREST_MIPMAP_NEAREST,[ul]:n.NEAREST_MIPMAP_LINEAR,[Dt]:n.LINEAR,[Hh]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},Ue={[n_]:n.NEVER,[Om]:n.ALWAYS,[i_]:n.LESS,[Fm]:n.LEQUAL,[s_]:n.EQUAL,[Um]:n.GEQUAL,[r_]:n.GREATER,[a_]:n.NOTEQUAL};function dt(C,w){let B=w.magFilter,ee=w.minFilter;if(w.type===dn&&w.format!==ts&&w.format!==ls&&e.has("OES_texture_float_linear")===!1&&((B!==ut||ee!==ut&&ee!==Io)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ut,ee=ee!==ut&&ee!==Dt&&w.mipmaps.length>0?Io:ut),n.texParameteri(C,n.TEXTURE_WRAP_S,Xe[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Xe[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Xe[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,jt[B]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,jt[ee]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ut||w.minFilter!==ul&&w.minFilter!==Ti||w.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ct(C,w){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",F),I(w));let ee=w.source,Z=d.get(ee);Z===void 0&&(Z={},d.set(ee,Z));let se=J(w);if(se!==C.__cacheKey){Z[se]===void 0&&(Z[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[se].usedTimes++;let oe=Z[C.__cacheKey];oe!==void 0&&(Z[C.__cacheKey].usedTimes--,oe.usedTimes===0&&W(w)),C.__cacheKey=se,C.__webglTexture=Z[se].texture}return B}function nt(C,w,B){return Math.floor(Math.floor(C/B)/w)}function bn(C,w,B,ee){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,B,ee,w.data);else{se.sort((ye,L)=>ye.start-L.start);let oe=0;for(let ye=1;ye<se.length;ye++){let L=se[oe],X=se[ye],te=L.start+L.count,ie=nt(X.start,w.width,4),ue=nt(L.start,w.width,4);X.start<=te+1&&ie===ue&&nt(X.start+X.count-1,w.width,4)===ie?L.count=Math.max(L.count,X.start+X.count-L.start):(++oe,se[oe]=X)}se.length=oe+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ye=0,L=se.length;ye<L;ye++){let X=se[ye],te=Math.floor(X.start/4),ie=Math.ceil(X.count/4),ue=te%w.width,he=Math.floor(te/w.width),ke=ie,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,he),t.texSubImage2D(n.TEXTURE_2D,0,ue,he,ke,ne,B,ee,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function zt(C,w,B){let ee=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=n.TEXTURE_3D);let Z=Ct(C,w),se=w.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+B);let oe=i.get(se);if(se.version!==oe.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ne=Je.getPrimaries(Je.workingColorSpace),Ke=w.colorSpace===Ws?null:Je.getPrimaries(w.colorSpace),Ae=w.colorSpace===Ws||ne===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let j=b(w.image,!1,s.maxTextureSize);j=Oe(w,j);let re=r.convert(w.format,w.colorSpace),ye=r.convert(w.type),L=y(w.internalFormat,re,ye,w.normalized,w.colorSpace,w.isVideoTexture);dt(ee,w);let X,te=w.mipmaps,ie=w.isVideoTexture!==!0,ue=oe.__version===void 0||Z===!0,he=se.dataReady,ke=M(w,j);if(w.isDepthTexture)L=x(w.format===ls,w.type),ue&&(ie?t.texStorage2D(n.TEXTURE_2D,1,L,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,L,j.width,j.height,0,re,ye,null));else if(w.isDataTexture)if(te.length>0){ie&&ue&&t.texStorage2D(n.TEXTURE_2D,ke,L,te[0].width,te[0].height);for(let ne=0,Ke=te.length;ne<Ke;ne++)X=te[ne],ie?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,re,ye,X.data):t.texImage2D(n.TEXTURE_2D,ne,L,X.width,X.height,0,re,ye,X.data);w.generateMipmaps=!1}else ie?(ue&&t.texStorage2D(n.TEXTURE_2D,ke,L,j.width,j.height),he&&bn(w,j,re,ye)):t.texImage2D(n.TEXTURE_2D,0,L,j.width,j.height,0,re,ye,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ie&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,L,te[0].width,te[0].height,j.depth);for(let ne=0,Ke=te.length;ne<Ke;ne++)if(X=te[ne],w.format!==Cn)if(re!==null)if(ie){if(he)if(w.layerUpdates.size>0){let Ae=qm(X.width,X.height,w.format,w.type);for(let fe of w.layerUpdates){let je=X.data.subarray(fe*Ae/X.data.BYTES_PER_ELEMENT,(fe+1)*Ae/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,fe,X.width,X.height,1,re,je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,j.depth,re,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,L,X.width,X.height,j.depth,0,X.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,j.depth,re,ye,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,L,X.width,X.height,j.depth,0,re,ye,X.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ie&&ue&&t.texStorage2D(n.TEXTURE_2D,ke,L,te[0].width,te[0].height);for(let ne=0,Ke=te.length;ne<Ke;ne++)X=te[ne],w.format!==Cn?re!==null?ie?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,re,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,L,X.width,X.height,0,X.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,re,ye,X.data):t.texImage2D(n.TEXTURE_2D,ne,L,X.width,X.height,0,re,ye,X.data)}else if(w.isDataArrayTexture)if(ie){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,L,j.width,j.height,j.depth),he)if(w.layerUpdates.size>0){let ne=qm(j.width,j.height,w.format,w.type);for(let Ke of w.layerUpdates){let Ae=j.data.subarray(Ke*ne/j.data.BYTES_PER_ELEMENT,(Ke+1)*ne/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,j.width,j.height,1,re,ye,Ae)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,re,ye,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,j.width,j.height,j.depth,0,re,ye,j.data);else if(w.isData3DTexture)ie?(ue&&t.texStorage3D(n.TEXTURE_3D,ke,L,j.width,j.height,j.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,re,ye,j.data)):t.texImage3D(n.TEXTURE_3D,0,L,j.width,j.height,j.depth,0,re,ye,j.data);else if(w.isFramebufferTexture){if(ue)if(ie)t.texStorage2D(n.TEXTURE_2D,ke,L,j.width,j.height);else{let ne=j.width,Ke=j.height;for(let Ae=0;Ae<ke;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,L,ne,Ke,0,re,ye,null),ne>>=1,Ke>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ne){ne.appendChild(j),h.add(w),ne.onpaint=je=>{let Yt=je.changedElements;for(let Ui of h)Yt.includes(Ui.image)&&(Ui.needsUpdate=!0)},ne.requestPaint();return}let Ke;try{Ke=ne.getElementImageDefaultSize(j)}catch(je){if(je.name!=="InvalidStateError")throw je;ne.requestPaint();return}let Ae=Math.ceil(Ke.width),fe=Math.ceil(Ke.height);if(Ae===0||fe===0)return;(ue||C.__width!==Ae||C.__height!==fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ae,fe,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ae,C.__height=fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Ae,height:fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&ue){let ne=We(te[0]);t.texStorage2D(n.TEXTURE_2D,ke,L,ne.width,ne.height)}for(let ne=0,Ke=te.length;ne<Ke;ne++)X=te[ne],ie?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re,ye,X):t.texImage2D(n.TEXTURE_2D,ne,L,re,ye,X);w.generateMipmaps=!1}else if(ie){if(ue){let ne=We(j);t.texStorage2D(n.TEXTURE_2D,ke,L,ne.width,ne.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,ye,j)}else t.texImage2D(n.TEXTURE_2D,0,L,re,ye,j);S(w)&&w.mipmapsAutoUpdate===!0&&_(ee),oe.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function di(C,w,B){if(w.image.length!==6)return;let ee=Ct(C,w),Z=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let se=i.get(Z);if(Z.version!==se.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);let oe=Je.getPrimaries(Je.workingColorSpace),K=w.colorSpace===Ws?null:Je.getPrimaries(w.colorSpace),j=w.colorSpace===Ws||oe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let re=w.isCompressedTexture||w.image[0].isCompressedTexture,ye=w.image[0]&&w.image[0].isDataTexture,L=[];for(let fe=0;fe<6;fe++)!re&&!ye?L[fe]=b(w.image[fe],!0,s.maxCubemapSize):L[fe]=ye?w.image[fe].image:w.image[fe],L[fe]=Oe(w,L[fe]);let X=L[0],te=r.convert(w.format,w.colorSpace),ie=r.convert(w.type),ue=y(w.internalFormat,te,ie,w.normalized,w.colorSpace),he=w.isVideoTexture!==!0,ke=se.__version===void 0||ee===!0,ne=Z.dataReady,Ke=M(w,X);dt(n.TEXTURE_CUBE_MAP,w);let Ae;if(w.isDepthTexture){if(ue=x(w.format===ls,w.type),ke)if(he)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,X.width,X.height);else for(let fe=0;fe<6;fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,X.width,X.height,0,te,ie,null)}else if(re){he&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,ue,X.width,X.height);for(let fe=0;fe<6;fe++){Ae=L[fe].mipmaps;for(let je=0;je<Ae.length;je++){let Yt=Ae[je];w.format!==Cn?te!==null?he?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je,0,0,Yt.width,Yt.height,te,Yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je,ue,Yt.width,Yt.height,0,Yt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je,0,0,Yt.width,Yt.height,te,ie,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je,ue,Yt.width,Yt.height,0,te,ie,Yt.data)}}}else{if(Ae=w.mipmaps,he&&ke){Ae.length>0&&Ke++;let fe=We(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,ue,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ye){he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,L[fe].width,L[fe].height,te,ie,L[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,L[fe].width,L[fe].height,0,te,ie,L[fe].data);for(let je=0;je<Ae.length;je++){let Ui=Ae[je].image[fe].image;he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je+1,0,0,Ui.width,Ui.height,te,ie,Ui.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je+1,ue,Ui.width,Ui.height,0,te,ie,Ui.data)}}else{he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,te,ie,L[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,te,ie,L[fe]);for(let je=0;je<Ae.length;je++){let Yt=Ae[je];he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je+1,0,0,te,ie,Yt.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je+1,ue,te,ie,Yt.image[fe])}}}S(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),se.__version=Z.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Pt(C,w,B,ee,Z,se){let oe=r.convert(B.format,B.colorSpace),K=r.convert(B.type),j=y(B.internalFormat,oe,K,B.normalized,B.colorSpace),re=i.get(w),ye=i.get(B);if(ye.__renderTarget=w,!re.__hasExternalTextures){let L=Math.max(1,w.width>>se),X=Math.max(1,w.height>>se);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,j,L,X,w.depth,0,oe,K,null):t.texImage2D(Z,se,j,L,X,0,oe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ae(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Z,ye.__webglTexture,0,Lt(w)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,Z,ye.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fi(C,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let ee=w.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,se=x(w.stencilBuffer,Z),oe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(w),se,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(w),se,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,se,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,C)}else{let ee=w.textures;for(let Z=0;Z<ee.length;Z++){let se=ee[Z],oe=r.convert(se.format,se.colorSpace),K=r.convert(se.type),j=y(se.internalFormat,oe,K,se.normalized,se.colorSpace);ae(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(w),j,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(w),j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vn(C,w,B){let ee=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(w.depthTexture);Z.__renderTarget=w;let se=ee?w.depthTexture.image[0]:w.depthTexture.image;(!Z.__webglTexture||se.width!==w.width||se.height!==w.height)&&(se.width=w.width,se.height=w.height,w.depthTexture.needsUpdate=!0),ee?me(w.depthTexture,0):pe(w.depthTexture,0);let oe=Z.__webglTexture,K=Lt(w),j=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,re=w.depthTexture.format===ls?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ts)ae(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,j,oe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,re,j,oe,0);else if(w.depthTexture.format===ls)ae(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,j,oe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,re,j,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(C){let w=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=ee}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let ee=0;ee<6;ee++)vn(w.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?vn(w.__webglFramebuffer[0],C,0):vn(w.__webglFramebuffer,C,0);else if(B){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=n.createRenderbuffer(),Fi(w.__webglDepthbuffer[ee],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Fi(w.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pi(C,w,B){let ee=i.get(C);w!==void 0&&Pt(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ti(C)}function mi(C){let w=C.texture,B=i.get(C),ee=i.get(w);C.addEventListener("dispose",D),I(C);let Z=C.textures,se=C.isWebGLCubeRenderTarget===!0,oe=Z.length>1;if(oe||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=w.version,a.memory.textures++),se){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let j=0;j<w.mipmaps.length;j++)B.__webglFramebuffer[K][j]=n.createFramebuffer()}else B.__webglFramebuffer[K]=n.createFramebuffer()}else{if(w.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)B.__webglFramebuffer[K]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(oe)for(let K=0,j=Z.length;K<j;K++){let re=i.get(Z[K]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ae(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){let j=Z[K];B.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let re=r.convert(j.format,j.colorSpace),ye=r.convert(j.type),L=y(j.internalFormat,re,ye,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),X=Lt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,L,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,B.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Fi(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),dt(n.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Pt(B.__webglFramebuffer[K][j],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Pt(B.__webglFramebuffer[K],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let K=0,j=Z.length;K<j;K++){let re=Z[K],ye=i.get(re),L=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,ye.__webglTexture),dt(L,re),Pt(B.__webglFramebuffer,C,re,n.COLOR_ATTACHMENT0+K,L,0),S(re)&&_(L)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ee.__webglTexture),dt(K,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Pt(B.__webglFramebuffer[j],C,w,n.COLOR_ATTACHMENT0,K,j);else Pt(B.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,K,0);S(w)?_(K):w.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ti(C)}function O(C){let w=C.textures;for(let B=0,ee=w.length;B<ee;B++){let Z=w[B];if(S(Z)&&Z.mipmapsAutoUpdate===!0){let se=E(C),oe=i.get(Z).__webglTexture;t.bindTexture(se,oe),_(se),t.unbindTexture()}}}let gi=[];function It(C){if(C.samples>0){if(ae(C)===!1){let w=C.textures,B=C.width,ee=C.height,Z=n.COLOR_BUFFER_BIT,se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(C),K=w.length>1;if(K)for(let re=0;re<w.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<w.length;re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ye=i.get(w[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,B,ee,0,0,B,ee,Z,n.NEAREST),o===!0&&(gi.length=0,gi.push(n.COLOR_ATTACHMENT0+re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&gi.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let re=0;re<w.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ye=i.get(w[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Lt(C){return Math.min(s.maxSamples,C.samples)}function ae(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nn(C){let w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Oe(C,w){let B=C.colorSpace,ee=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Fn&&B!==Ws&&(Je.getTransfer(B)===ht?(ee!==Cn||Z!==qn)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",B)),w}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=Q,this.getTextureUnits=xe,this.setTextureUnits=_e,this.setTexture2D=pe,this.setTexture2DArray=Se,this.setTexture3D=De,this.setTextureCube=me,this.rebindTextures=pi,this.setupRenderTarget=mi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ae,this.dispose=G}function GR(n,e){function t(i,s=Ws){let r,a=Je.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===Vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Im)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rm)return n.BYTE;if(i===Cm)return n.SHORT;if(i===Lo)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===pn)return n.HALF_FLOAT;if(i===Lm)return n.ALPHA;if(i===Dm)return n.RGB;if(i===Cn)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===qh)return n.RED;if(i===Xh)return n.RED_INTEGER;if(i===_r)return n.RG;if(i===Kh)return n.RG_INTEGER;if(i===jh)return n.RGBA_INTEGER;if(i===hl||i===fl||i===dl||i===pl)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yh||i===Jh||i===Zh||i===$h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qh||i===ef||i===tf||i===nf||i===sf||i===ml||i===rf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qh||i===ef)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nf)return r.COMPRESSED_R11_EAC;if(i===sf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ml)return r.COMPRESSED_RG11_EAC;if(i===rf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===af||i===of||i===cf||i===lf||i===uf||i===hf||i===ff||i===df||i===pf||i===mf||i===gf||i===xf||i===bf||i===vf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===af)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===of)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ff)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===df)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vf)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_f||i===yf||i===Mf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_f)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sf||i===wf||i===gl||i===Tf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var VR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WR=`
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

}`,tg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new kt({vertexShader:VR,fragmentShader:WR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ng=class extends ns{constructor(e,t){super();let i=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,h=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new tg,p={},b=t.getContextAttributes(),S=null,_=null,E=[],y=[],x=new be,M=null,I=null,R=new Zt;R.viewport=new qe;let F=new Zt;F.viewport=new qe;let D=[R,F],N=new zh,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=E[J];return pe===void 0&&(pe=new po,E[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=E[J];return pe===void 0&&(pe=new po,E[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=E[J];return pe===void 0&&(pe=new po,E[J]=pe),pe.getHandSpace()};function Y(J){let pe=y.indexOf(J.inputSource);if(pe===-1)return;let Se=E[pe];Se!==void 0&&(Se.update(J.inputSource,J.frame,l||a),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let J=0;J<E.length;J++){let pe=y[J];pe!==null&&(y[J]=null,E[J].disconnect(pe))}k=null,G=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(S),d=null,f=null,h=null,s=null,_=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,i.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,De=null,me=null;b.depth&&(me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=b.stencil?ls:ts,De=b.stencil?oa:Vi);let Xe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Ft(f.textureWidth,f.textureHeight,{format:Cn,type:qn,depthTexture:new Us(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ft(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(J){for(let pe=0;pe<J.removed.length;pe++){let Se=J.removed[pe],De=y.indexOf(Se);De>=0&&(y[De]=null,E[De].disconnect(Se))}for(let pe=0;pe<J.added.length;pe++){let Se=J.added[pe],De=y.indexOf(Se);if(De===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=y.length){y.push(Se),De=Xe;break}else if(y[Xe]===null){y[Xe]=Se,De=Xe;break}if(De===-1)break}let me=E[De];me&&me.connect(Se)}}function q(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pe=J.near,Se=J.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),N.near=F.near=R.near=pe,N.far=F.far=R.far=Se,(k!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,G=N.far),N.layers.mask=J.layers.mask|6,R.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let De=J.parent,me=N.cameras;q(N,De);for(let Xe=0;Xe<me.length;Xe++)q(me[Xe],De);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,N,De)};function Q(J,pe,Se){Se===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Yr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(J){o=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let xe=null;function _e(J,pe){if(u=pe.getViewerPose(l||a),g=pe,u!==null){let Se=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let De=!1;Se.length!==N.cameras.length&&(N.cameras.length=0,De=!0);for(let Ue=0;Ue<Se.length;Ue++){let dt=Se[Ue],Ct=null;if(d!==null)Ct=d.getViewport(dt);else{let bn=h.getViewSubImage(f,dt);Ct=bn.viewport,Ue===0&&(e.setRenderTargetTextures(_,bn.colorTexture,bn.depthStencilTexture),e.setRenderTarget(_))}let nt=D[Ue];nt===void 0&&(nt=new Zt,nt.layers.enable(Ue),nt.viewport=new qe,D[Ue]=nt),nt.matrix.fromArray(dt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(dt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Ue===0&&(N.matrix.copy(nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),De===!0&&N.cameras.push(nt)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Ue=h.getDepthInformation(Se[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Ue=0;Ue<Se.length;Ue++){let dt=Se[Ue].camera;if(dt){let Ct=p[dt];Ct||(Ct=new Kc,p[dt]=Ct);let nt=h.getCameraImage(dt);Ct.sourceTexture=nt}}}}for(let Se=0;Se<E.length;Se++){let De=y[Se],me=E[Se];De!==null&&me!==void 0&&me.update(De,pe,l||a)}xe&&xe(J,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),g=null}let et=new U_;et.setAnimationLoop(_e),this.setAnimationLoop=function(J){xe=J},this.dispose=function(){}}},qR=new Ce,X_=new Ge;X_.set(-1,0,0,0,1,0,0,0,1);function XR(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,S,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&c(m,p)):p.isPointsMaterial?o(m,p,b,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),S=b.envMap,_=b.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(qR.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(X_),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function c(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function KR(n,e,t,i){let s={},r={};function a(b,S){let _=S.program;i.uniformBlockBinding(b,_,s[b.id])}function c(b,S){let _=s[b.id];_===void 0&&(g(b),_=o(b),s[b.id]=_,b.addEventListener("dispose",m));let E=S.program;i.updateUBOMapping(b,E);let y=e.render.frame;r[b.id]!==y&&(l(b),r[b.id]=y)}function o(b){let S=n.createBuffer(),_=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(b){let S=s[b.id],_=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,x=_.length;y<x;y++){let M=_[y];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)u(M[I],y,I,E);else u(M,y,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,S,_,E){if(f(b,S,_,E)===!0){let y=b.__offset,x=b.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let R=x[I],F=v(R,!0);h(R,b.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function h(b,S,_){typeof b=="number"||typeof b=="boolean"?S[_]=b:b.isMatrix3?(S[_]=b.elements[0],S[_+1]=b.elements[1],S[_+2]=b.elements[2],S[_+3]=0,S[_+4]=b.elements[3],S[_+5]=b.elements[4],S[_+6]=b.elements[5],S[_+7]=0,S[_+8]=b.elements[6],S[_+9]=b.elements[7],S[_+10]=b.elements[8],S[_+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-_),_):b.toArray(S,_)}function f(b,S,_,E){let y=b.value,x=S+"_"+_;if(Array.isArray(y)){E[x]===void 0&&(E[x]=[]);let M=E[x],I=!1;for(let R=0;R<y.length;R++)d(y[R],M,R)===!0&&(I=!0);return I}return d(y,E,x)}function d(b,S,_){if(S[_]===void 0)return typeof b=="number"||typeof b=="boolean"?S[_]=b:ArrayBuffer.isView(b)?S[_]=b.slice():S[_]=b.clone(),!0;{let E=S[_];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return S[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function g(b){let S=b.uniforms,_=0,E=16;for(let x=0,M=S.length;x<M;x++){let I=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,F=I.length;R<F;R++){let D=I[R],N=Array.isArray(D.value)?D.value:[D.value],k=Array.isArray(S[x])||Array.isArray(D.value),G=_;for(let W=0,$=N.length;W<$;W++){let q=N[W],Q=v(q,k),xe=_%E,_e=xe%Q.boundary,et=xe+_e;_+=_e,et!==0&&E-et<Q.storage&&(_+=E-et),W===0&&(G=_),_+=Q.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((_-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let y=_%E;return y>0&&(_+=E-y),b.__size=_,b.__cache={},this}function v(b,S){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let S=b.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:c,dispose:p}}var jR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function YR(){return hs===null&&(hs=new ss(jR,16,16,_r,pn),hs.name="DFG_LUT",hs.minFilter=Dt,hs.magFilter=Dt,hs.wrapS=bi,hs.wrapT=bi,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var Nf=class{constructor(e={}){let{canvas:t=o_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=d,m=new Set([jh,Kh,Xh]),p=new Set([qn,Vi,Lo,oa,Vh,Wh]),b=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,y=null,x=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,D=null,N=null,k=null,G=null;this._outputColorSpace=_t;let Y=0,W=0,$=null,q=-1,Q=null,xe=new qe,_e=new qe,et=null,J=new Me(0),pe=0,Se=t.width,De=t.height,me=1,Xe=null,jt=null,Ue=new qe(0,0,Se,De),dt=new qe(0,0,Se,De),Ct=!1,nt=new rs,bn=new Ah,zt=!1,di=!1,Pt=new Ce,Fi=new P,vn=new qe,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pi=!1;function mi(){return $===null?me:1}let O=i;function gi(A,U){return t.getContext(A,U)}let It,Lt,ae,nn,Oe,We,C,w,B,ee,Z,se,oe,K,j,re,ye,L,X,te,ie,ue,he;try{let A={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",fe,!1),O===null){let U="webgl2";if(O=gi(U,A),O===null)throw gi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(A){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ne("WebGLRenderer: "+A.message),A}function ke(){It=new aA(O),It.init(),ie=new GR(O,It),Lt=new YE(O,It,e,ie),ae=new zR(O,It),Lt.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),N=O.createFramebuffer(),k=O.createFramebuffer(),G=O.createFramebuffer(),nn=new lA(O),Oe=new ER,We=new HR(O,It,ae,Oe,Lt,ie,nn),C=new rA(R),w=new cw(O),ue=new KE(O,w),B=new oA(O,w,nn,ue),ee=new hA(O,B,w,ue,nn),L=new uA(O,Lt,We),j=new JE(Oe),Z=new TR(R,C,It,Lt,ue,j),se=new XR(R,Oe),oe=new RR,K=new NR(It),ye=new XE(R,C,ae,ee,g,o),re=new BR(R,ee,Lt),he=new KR(O,nn,Lt,ae),X=new jE(O,It,nn),te=new cA(O,It,nn),nn.programs=Z.programs,R.capabilities=Lt,R.extensions=It,R.properties=Oe,R.renderLists=oe,R.shadowMap=re,R.state=ae,R.info=nn}v!==qn&&(I=new dA(v,t.width,t.height,c,s,r));let ne=new ng(R,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=It.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=It.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A===void 0||A===me||(me=A,this.setSize(Se,De,!1))},this.getSize=function(A){return A.set(Se,De)},this.setSize=function(A,U,V=!0){if(ne.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,De=U,t.width=Math.floor(A*me),t.height=Math.floor(U*me),V===!0&&(t.style.width=A+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Se*me,De*me).floor()},this.setDrawingBufferSize=function(A,U,V){Se=A,De=U,me=V,t.width=Math.floor(A*V),t.height=Math.floor(U*V),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(v===qn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(xe)},this.getViewport=function(A){return A.copy(Ue)},this.setViewport=function(A,U,V,z){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,U,V,z),ae.viewport(xe.copy(Ue).multiplyScalar(mi()).round())},this.getScissor=function(A){return A.copy(dt)},this.setScissor=function(A,U,V,z){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,U,V,z),ae.scissor(_e.copy(dt).multiplyScalar(mi()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(A){ae.setScissorTest(Ct=A)},this.setOpaqueSort=function(A){Xe=A},this.setTransparentSort=function(A){jt=A},this.getClearColor=function(A){return A.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,V=!0){let z=0;if(A){let H=!1;if($!==null){let ce=$.texture.format;H=m.has(ce)}if(H){let ce=$.texture.type,we=p.has(ce),le=ye.getClearColor(),ge=ye.getClearAlpha(),Ie=le.r,Be=le.g,it=le.b;we?(b[0]=Ie,b[1]=Be,b[2]=it,b[3]=ge,O.clearBufferuiv(O.COLOR,0,b)):(S[0]=Ie,S[1]=Be,S[2]=it,S[3]=ge,O.clearBufferiv(O.COLOR,0,S))}else z|=O.COLOR_BUFFER_BIT}U&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),I!==null&&I.dispose(),ye.dispose(),oe.dispose(),K.dispose(),We.dispose(),Oe.dispose(),C.dispose(),ee.dispose(),B.dispose(),ue.dispose(),he.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ab),ne.removeEventListener("sessionend",Rb),Br.stop()};function Ke(A){A.preventDefault(),Bc("WebGLRenderer: Context Lost."),F=!0}function Ae(){Bc("WebGLRenderer: Context Restored."),F=!1;let A=nn.autoReset,U=re.enabled,V=re.autoUpdate,z=re.needsUpdate,H=re.type;ke(),nn.autoReset=A,re.enabled=U,re.autoUpdate=V,re.needsUpdate=z,re.type=H}function fe(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function je(A){let U=A.target;U.removeEventListener("dispose",je),Yt(U)}function Yt(A){Ui(A),Oe.remove(A)}function Ui(A){let U=Oe.get(A).programs;U!==void 0&&(U.forEach(function(V){Z.releaseProgram(V)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,V,z,H,ce){U===null&&(U=ti);let we=H.isMesh&&H.matrixWorld.determinantAffine()<0,le=YS(A,U,V,z,H);ae.setMaterial(z,we);let ge=V.index,Ie=1;if(z.wireframe===!0){if(ge=B.getWireframeAttribute(V),ge===void 0)return;Ie=2}let Be=V.drawRange,it=V.attributes.position,Ee=Be.start*Ie,Qe=(Be.start+Be.count)*Ie;ce!==null&&(Ee=Math.max(Ee,ce.start*Ie),Qe=Math.min(Qe,(ce.start+ce.count)*Ie)),ge!==null?(Ee=Math.max(Ee,0),Qe=Math.min(Qe,ge.count)):it!=null&&(Ee=Math.max(Ee,0),Qe=Math.min(Qe,it.count));let Ht=Qe-Ee;if(Ht<0||Ht===1/0)return;ue.setup(H,z,le,V,ge);let wt,bt=X;if(ge!==null&&(wt=w.get(ge),bt=te,bt.setIndex(wt)),H.isMesh)z.wireframe===!0?(ae.setLineWidth(z.wireframeLinewidth*mi()),bt.setMode(O.LINES)):bt.setMode(O.TRIANGLES);else if(H.isLine){let Tn=z.linewidth;Tn===void 0&&(Tn=1),ae.setLineWidth(Tn*mi()),H.isLineSegments?bt.setMode(O.LINES):H.isLineLoop?bt.setMode(O.LINE_LOOP):bt.setMode(O.LINE_STRIP)}else H.isPoints?bt.setMode(O.POINTS):H.isSprite&&bt.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(It.get("WEBGL_multi_draw"))bt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Tn=H._multiDrawStarts,Te=H._multiDrawCounts,Dn=H._multiDrawCount,ct=ge?w.get(ge).bytesPerElement:1,zr=Oe.get(z).currentProgram.getUniforms();for(let En=0;En<Dn;En++)zr.setValue(O,"_gl_DrawID",En),bt.render(Tn[En]/ct,Te[En])}else if(H.isInstancedMesh)bt.renderInstances(Ee,Ht,H.count);else if(V.isInstancedBufferGeometry){let Tn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Te=Math.min(V.instanceCount,Tn);bt.renderInstances(Ee,Ht,Te)}else bt.render(Ee,Ht)};function Eb(A,U,V,z){D!==null&&A.isNodeMaterial&&D.setObject(z,A),zt===!0&&j.setState(A,V,!1),A.transparent===!0&&A.side===mt&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Mc(A,U,z),A.side=Si,A.needsUpdate=!0,Mc(A,U,z),A.side=mt):Mc(A,U,z)}this.compile=function(A,U,V=null){V===null&&(V=A),D!==null&&D.renderStart(A,U,V),y=K.get(V),y.init(U),M.push(y),V.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),A!==V&&A.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),di=this.localClippingEnabled,zt=j.init(this.clippingPlanes,di),zt===!0&&j.setGlobalState(this.clippingPlanes,U),D!==null&&re.render(y.state.shadowsArray,V,U);let z=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ce=H.material;if(ce)if(Array.isArray(ce))for(let we=0;we<ce.length;we++){let le=ce[we];Eb(le,V,U,H),z.add(le)}else Eb(ce,V,U,H),z.add(ce)}),y=M.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(A,U,V=null){let z=this.compile(A,U,V);return new Promise(H=>{function ce(){if(z.forEach(function(we){let ge=Oe.get(we).currentProgram;(ge===void 0||ge.isReady())&&z.delete(we)}),z.size===0){H(A);return}setTimeout(ce,10)}It.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ep=null;function KS(A){Ep&&Ep(A)}function Ab(){Br.stop()}function Rb(){Br.start()}let Br=new U_;Br.setAnimationLoop(KS),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(A){Ep=A,ne.setAnimationLoop(A),A===null?Br.stop():Br.start()},ne.addEventListener("sessionstart",Ab),ne.addEventListener("sessionend",Rb),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(A,U);let V=ne.enabled===!0&&ne.isPresenting===!0,z=I!==null&&($===null||V)&&I.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,$),y=K.get(A,M.length),y.init(U),y.state.textureUnits=We.getTextureUnits(),M.push(y),Pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?bn.setFromArrayCamera(U):nt.setFromProjectionMatrix(Pt,vi,U.reversedDepth),di=this.localClippingEnabled,zt=j.init(this.clippingPlanes,di),E=oe.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&Ap(we,U,-1/0,R.sortObjects)}Ap(A,U,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(y.state.lightsArray),R.sortObjects===!0&&E.sort(Xe,jt),pi=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,pi&&ye.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),zt===!0&&j.beginShadows();let H=y.state.shadowsArray;if(re.render(H,A,U),zt===!0&&j.endShadows(),(z&&I.hasRenderPass())===!1){let we=E.opaque,le=E.transmissive;if(y.setupLights(),U.isArrayCamera){let ge=U.cameras;if(le.length>0)for(let Ie=0,Be=ge.length;Ie<Be;Ie++){let it=ge[Ie];Pb(we,le,A,it)}pi&&ye.render(A);for(let Ie=0,Be=ge.length;Ie<Be;Ie++){let it=ge[Ie];Cb(E,A,it,it.viewport)}}else le.length>0&&Pb(we,le,A,U),pi&&ye.render(A),Cb(E,A,U)}$!==null&&W===0&&(We.updateMultisampleRenderTarget($),We.updateRenderTargetMipmap($)),z&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),ue.resetDefaultState(),q=-1,Q=null,M.pop(),M.length>0?(y=M[M.length-1],We.setTextureUnits(y.state.textureUnits),zt===!0&&j.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function Ap(A,U,V,z){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let we=U.isArrayCamera?bn:nt;if(!A.frustumCulled||A.intersectsFrustum(we)){z&&vn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pt);let le=ee.update(A),ge=A.material;ge.visible&&E.push(A,le,ge,V,vn.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let we=U.isArrayCamera?bn:nt;if(!A.frustumCulled||A.intersectsFrustum(we)){let le=ee.update(A),ge=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),vn.copy(A.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),vn.copy(le.boundingSphere.center)),vn.applyMatrix4(A.matrixWorld).applyMatrix4(Pt)),Array.isArray(ge)){let Ie=le.groups;for(let Be=0,it=Ie.length;Be<it;Be++){let Ee=Ie[Be],Qe=ge[Ee.materialIndex];Qe&&Qe.visible&&E.push(A,le,Qe,V,vn.z,Ee,U)}}else ge.visible&&E.push(A,le,ge,V,vn.z,null,U)}}}let ce=A.children;for(let we=0,le=ce.length;we<le;we++)Ap(ce[we],U,V,z)}function Cb(A,U,V,z){let{opaque:H,transmissive:ce,transparent:we}=A;y.setupLightsView(V),zt===!0&&j.setGlobalState(R.clippingPlanes,V),z&&ae.viewport(xe.copy(z)),H.length>0&&Du(H,U,V),ce.length>0&&Du(ce,U,V),we.length>0&&Du(we,U,V),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Pb(A,U,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){let Ee=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new Ft(1,1,{generateMipmaps:!0,type:Ee?pn:qn,minFilter:Ti,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let ce=y.state.transmissionRenderTarget[z.id],we=z.viewport||xe;ce.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let le=R.getRenderTarget(),ge=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(ce),R.getClearColor(J),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),pi&&ye.render(V);let Be=R.toneMapping;R.toneMapping=wi;let it=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),zt===!0&&j.setGlobalState(R.clippingPlanes,z),Du(A,V,z),We.updateMultisampleRenderTarget(ce),We.updateRenderTargetMipmap(ce),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Qe=0,Ht=U.length;Qe<Ht;Qe++){let wt=U[Qe],{object:bt,geometry:Tn,material:Te,group:Dn}=wt;if(Te.side===mt&&bt.layers.test(z.layers)){let ct=Te.side;Te.side=rn,Te.needsUpdate=!0,Ib(bt,V,z,Tn,Te,Dn),Te.side=ct,Te.needsUpdate=!0,Ee=!0}}Ee===!0&&(We.updateMultisampleRenderTarget(ce),We.updateRenderTargetMipmap(ce))}R.setRenderTarget(le,ge,Ie),R.setClearColor(J,pe),it!==void 0&&(z.viewport=it),R.toneMapping=Be}function Du(A,U,V){let z=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ce=A.length;H<ce;H++){let we=A[H],{object:le,geometry:ge,group:Ie}=we,Be=we.material;Be.allowOverride===!0&&z!==null&&(Be=z),le.layers.test(V.layers)&&Ib(le,U,V,ge,Be,Ie)}}function Ib(A,U,V,z,H,ce){D!==null&&H.isNodeMaterial&&D.setObject(A,H),A.onBeforeRender(R,U,V,z,H,ce),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(R,U,V,z,A,ce),H.transparent===!0&&H.side===mt&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,R.renderBufferDirect(V,U,z,H,A,ce),H.side=Si,H.needsUpdate=!0,R.renderBufferDirect(V,U,z,H,A,ce),H.side=mt):R.renderBufferDirect(V,U,z,H,A,ce),A.onAfterRender(R,U,V,z,H,ce)}function Lb(A){let U=0;for(let V of A)V.texture!==null&&U++;return U}function Mc(A,U,V){U.isScene!==!0&&(U=ti);let z=Oe.get(A),H=y.state.lights,ce=y.state.shadowsArray,we=H.state.version,le=Z.getParameters(A,H.state,ce,U,V,y.state.lightProbeGridArray),ge=Z.getProgramCacheKey(le),Ie=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let Be=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=C.get(A.envMap||z.environment,Be),z.envMapRotation=z.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ie===void 0&&(A.addEventListener("dispose",je),Ie=new Map,z.programs=Ie,z.programVariants=new Map);let it=Ie.get(ge);if(it!==void 0){if(z.currentProgram===it&&z.lightsStateVersion===we)return Nb(A,le),it}else le.uniforms=Z.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,V,le),A.onBeforeCompile(le,R),it=Z.acquireProgram(le,ge),Ie.set(ge,it),z.uniforms=le.uniforms;let Ee=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ee.clippingPlanes=j.uniform),Nb(A,le),z.needsLights=ZS(A),z.lightsStateVersion=we,z.needsLights&&(Ee.ambientLightColor.value=H.state.ambient,Ee.sunLights.value=H.state.sun,Ee.sunLightShadows.value=H.state.sunShadow,Ee.directionalLights.value=H.state.directional,Ee.directionalLightShadows.value=H.state.directionalShadow,Ee.spotLights.value=H.state.spot,Ee.spotLightShadows.value=H.state.spotShadow,Ee.rectAreaLights.value=H.state.rectArea,Ee.ltc_1.value=H.state.rectAreaLTC1,Ee.ltc_2.value=H.state.rectAreaLTC2,Ee.pointLights.value=H.state.point,Ee.pointLightShadows.value=H.state.pointShadow,Ee.hemisphereLights.value=H.state.hemi,Ee.sunShadowMatrix.value=H.state.sunShadowMatrix,Ee.sunShadowCascade.value=H.state.sunShadowCascade,Ee.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ee.spotLightMatrix.value=H.state.spotLightMatrix,Ee.spotLightMap.value=H.state.spotLightMap,Ee.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Lb(y.state.lightProbeGridArray),z.currentProgram=it,z.uniformsList=null,it}function jS(A,U,V,z,H){let ce=Oe.get(A),we=ce.currentProgram.id+","+z+","+H,le=ce.programVariants.get(we);return le===void 0?(le=Mc(A,U,V),ce.programVariants.set(we,le)):(ce.currentProgram=le,ce.uniformsList=null,ce.outputColorSpace=z,ce.toneMapping=H),le}function Db(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=No.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Nb(A,U){let V=Oe.get(A);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function YS(A,U,V,z,H){U.isScene!==!0&&(U=ti),We.resetTextureUnits();let ce=U.fog,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,le=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Je.workingColorSpace,ge=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ie=C.get(z.envMap||we,ge),Be=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,it=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ee=!!V.morphAttributes.position,Qe=!!V.morphAttributes.normal,Ht=!!V.morphAttributes.color,wt=wi;z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(wt=R.toneMapping);let bt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Tn=bt!==void 0?bt.length:0,Te=Oe.get(z),Dn=y.state.lights;if(zt===!0&&(di===!0||A!==Q)){let Et=A===Q&&z.id===q;j.setState(z,A,Et)}let ct=!1,zr=!1;z.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Dn.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Ie||z.fog===!0&&Te.fog!==ce||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==j.numPlanes||Te.numIntersection!==j.numIntersection)||Te.vertexAlphas!==Be||Te.vertexTangents!==it||Te.morphTargets!==Ee||Te.morphNormals!==Qe||Te.morphColors!==Ht||Te.morphTargetsCount!==Tn||Te.numLightProbeGrids!==Lb(y.state.lightProbeGridArray)?ct=!0:(Te.outputColorSpace!==le||Te.toneMapping!==wt)&&(zr=!0):(ct=!0,Te.__version=z.version);let En=Te.currentProgram;(ct===!0||zr===!0)&&(En=zr===!0?jS(z,U,H,le,wt):Mc(z,U,H),D&&z.isNodeMaterial&&D.onUpdateProgram(z,En,Te));let Nu=!1,ar=!1,Hr=!1,ot=En.getUniforms(),fn=Te.uniforms;if(ae.useProgram(En.program)&&(Nu=!0,ar=!0,Hr=!0),z.id!==q&&(q=z.id,ar=!0),Nu||Q!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(O,"projectionMatrix",A.projectionMatrix),ot.setValue(O,"viewMatrix",A.matrixWorldInverse);let sn=ot.map.cameraPosition;sn!==void 0&&sn.setValue(O,Fi.setFromMatrixPosition(A.matrixWorld)),Lt.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ot.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,ar=!0,Hr=!0)}if(Te.needsLights&&(Dn.state.sunShadowMap.length>0&&ot.setValue(O,"sunShadowMap",Dn.state.sunShadowMap,We),Dn.state.directionalShadowMap.length>0&&ot.setValue(O,"directionalShadowMap",Dn.state.directionalShadowMap,We),Dn.state.spotShadowMap.length>0&&ot.setValue(O,"spotShadowMap",Dn.state.spotShadowMap,We),Dn.state.pointShadowMap.length>0&&ot.setValue(O,"pointShadowMap",Dn.state.pointShadowMap,We)),H.isSkinnedMesh){ot.setOptional(O,H,"bindMatrix"),ot.setOptional(O,H,"bindMatrixInverse");let Et=H.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ot.setValue(O,"boneTexture",Et.boneTexture,We))}H.isBatchedMesh&&(ot.setOptional(O,H,"batchingTexture"),ot.setValue(O,"batchingTexture",H._matricesTexture,We),ot.setOptional(O,H,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",H._indirectTexture,We),ot.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",H._colorsTexture,We));let Oi=V.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&L.update(H,V,En),(ar||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,ot.setValue(O,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=YR()),ar){if(ot.setValue(O,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&JS(fn,Hr),ce&&z.fog===!0&&se.refreshFogUniforms(fn,ce),se.refreshMaterialUniforms(fn,z,me,De,y.state.transmissionRenderTarget[A.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Et=_,sn=0;for(let Ji of y.state.lightProbeGridArray)Ji.texture!==null&&(Et.textures[sn]=Ji.texture,Et.min[sn]=Ji.boundingBox.min,Et.max[sn]=Ji.boundingBox.max,Et.resolution[sn]=Ji.resolution,Et.intensity[sn]=Ji.intensity,sn++);for(let Ji in Et)Et[Ji].length=sn;fn.probesSH.value=Et.textures,fn.probesMin.value=Et.min,fn.probesMax.value=Et.max,fn.probesResolution.value=Et.resolution,fn.probesIntensity.value=Et.intensity}No.upload(O,Db(Te),fn,We)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(No.upload(O,Db(Te),fn,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ot.setValue(O,"center",H.center),ot.setValue(O,"modelViewMatrix",H.modelViewMatrix),ot.setValue(O,"normalMatrix",H.normalMatrix),ot.setValue(O,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Et=z.uniformsGroups;for(let sn=0,Ji=Et.length;sn<Ji;sn++){let Ub=Et[sn];he.update(Ub,En),he.bind(Ub,En)}}return En}function JS(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function ZS(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,U,V){let z=Oe.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=U,Oe.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let V=Oe.get(A);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,V=0){$=A,Y=U,W=V;let z=null,H=!1,ce=!1;if(A){let le=Oe.get(A);if(le.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(O.FRAMEBUFFER,le.__webglFramebuffer),xe.copy(A.viewport),_e.copy(A.scissor),et=A.scissorTest,ae.viewport(xe),ae.scissor(_e),ae.setScissorTest(et),q=-1;return}else if(le.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(le.__hasExternalTextures)We.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(le.__boundDepthTexture!==Be){if(Be!==null&&Oe.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let ge=A.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ce=!0);let Ie=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ie[U])?z=Ie[U][V]:z=Ie[U],H=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?z=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ie)?z=Ie[V]:z=Ie,xe.copy(A.viewport),_e.copy(A.scissor),et=A.scissorTest}else xe.copy(Ue).multiplyScalar(me).round(),_e.copy(dt).multiplyScalar(me).round(),et=Ct;if(V!==0&&(z=N),ae.bindFramebuffer(O.FRAMEBUFFER,z)&&ae.drawBuffers(A,z),ae.viewport(xe),ae.scissor(_e),ae.setScissorTest(et),H){let le=Oe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,le.__webglTexture,V)}else if(ce){let le=U;for(let ge=0;ge<A.textures.length;ge++){let Ie=Oe.get(A.textures[ge]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ge,Ie.__webglTexture,V,le)}}else if(A!==null&&V!==0){let le=Oe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,V)}q=-1};function Fb(A){let U=Oe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Lt.textureFormatReadable(A.format),U.__typeReadable=Lt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,V,z,H,ce,we,le=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(ge=ge[we]),Array.isArray(ge)&&(ge=ge[0]),ge){let Ie=ae.getBoundFramebuffer(O.READ_FRAMEBUFFER);ae.bindFramebuffer(O.READ_FRAMEBUFFER,ge);try{let Be=A.textures[le],it=Be.format,Ee=Be.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+le);let Qe=Fb(Be);if(Qe.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-z&&V>=0&&V<=A.height-H&&O.readPixels(U,V,z,H,ie.convert(it),ie.convert(Ee),ce)}finally{ae.bindFramebuffer(O.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(A,U,V,z,H,ce,we,le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(ge=ge[we]),Array.isArray(ge)&&(ge=ge[0]),ge)if(U>=0&&U<=A.width-z&&V>=0&&V<=A.height-H){let Ie=ae.getBoundFramebuffer(O.READ_FRAMEBUFFER);ae.bindFramebuffer(O.READ_FRAMEBUFFER,ge);let Be=A.textures[le],it=Be.format,Ee=Be.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+le);let Qe=Fb(Be);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ht),O.bufferData(O.PIXEL_PACK_BUFFER,ce.byteLength,O.STREAM_READ),O.readPixels(U,V,z,H,ie.convert(it),ie.convert(Ee),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(O.READ_FRAMEBUFFER,Ie);let wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await l_(O,wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ce),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ht),O.deleteSync(wt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,V=0){let z=Math.pow(2,-V),H=Math.floor(A.image.width*z),ce=Math.floor(A.image.height*z),we=U!==null?U.x:0,le=U!==null?U.y:0;We.setTexture2D(A,0),ae.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,we,le,H,ce),ae.unbindTexture()},this.copyTextureToTexture=function(A,U,V=null,z=null,H=0,ce=0){let we,le,ge,Ie,Be,it,Ee,Qe,Ht,wt=A.isCompressedTexture?A.mipmaps[ce]:A.image;if(V!==null)we=V.max.x-V.min.x,le=V.max.y-V.min.y,ge=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,Be=V.min.y,it=V.isBox3?V.min.z:0;else{let ot=Math.pow(2,-H);we=Math.floor(A.width*ot),le=Math.floor(A.height*ot),A.isDataArrayTexture?ge=wt.depth:A.isData3DTexture?ge=Math.floor(wt.depth*ot):ge=1,Ie=0,Be=0,it=0}z!==null?(Ee=z.x,Qe=z.y,Ht=z.z):(Ee=0,Qe=0,Ht=0);let bt=ie.convert(U.format),Tn=ie.convert(U.type),Te;U.isData3DTexture?(We.setTexture3D(U,0),Te=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),Te=O.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),Te=O.TEXTURE_2D),ae.activeTexture(O.TEXTURE0),ae.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ae.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ae.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Dn=ae.getParameter(O.UNPACK_ROW_LENGTH),ct=ae.getParameter(O.UNPACK_IMAGE_HEIGHT),zr=ae.getParameter(O.UNPACK_SKIP_PIXELS),En=ae.getParameter(O.UNPACK_SKIP_ROWS),Nu=ae.getParameter(O.UNPACK_SKIP_IMAGES);ae.pixelStorei(O.UNPACK_ROW_LENGTH,wt.width),ae.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wt.height),ae.pixelStorei(O.UNPACK_SKIP_PIXELS,Ie),ae.pixelStorei(O.UNPACK_SKIP_ROWS,Be),ae.pixelStorei(O.UNPACK_SKIP_IMAGES,it);let ar=A.isDataArrayTexture||A.isData3DTexture,Hr=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ot=Oe.get(A),fn=Oe.get(U),Oi=Oe.get(ot.__renderTarget),Et=Oe.get(fn.__renderTarget);ae.bindFramebuffer(O.READ_FRAMEBUFFER,Oi.__webglFramebuffer),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let sn=0;sn<ge;sn++)ar&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,H,it+sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,ce,Ht+sn)),O.blitFramebuffer(Ie,Be,Ie+we,Be+le,Ee,Qe,Ee+we,Qe+le,O.DEPTH_BUFFER_BIT,O.NEAREST);ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Oe.has(A)){let ot=Oe.get(A),fn=Oe.get(U);ae.bindFramebuffer(O.READ_FRAMEBUFFER,k),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let Oi=0;Oi<ge;Oi++)ar?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.__webglTexture,H,it+Oi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ot.__webglTexture,H),Hr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,ce,Ht+Oi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,ce),H!==0?O.blitFramebuffer(Ie,Be,Ie+we,Be+le,Ee,Qe,Ee+we,Qe+le,O.COLOR_BUFFER_BIT,O.NEAREST):Hr?O.copyTexSubImage3D(Te,ce,Ee,Qe,Ht+Oi,Ie,Be,we,le):O.copyTexSubImage2D(Te,ce,Ee,Qe,Ie,Be,we,le);ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Hr?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Te,ce,Ee,Qe,Ht,we,le,ge,bt,Tn,wt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,ce,Ee,Qe,Ht,wt.width,wt.height,ge,bt,wt.data):O.texSubImage3D(Te,ce,Ee,Qe,Ht,we,le,ge,bt,Tn,wt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ce,Ee,Qe,we,le,bt,Tn,wt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ce,Ee,Qe,wt.width,wt.height,bt,wt.data):O.texSubImage2D(O.TEXTURE_2D,ce,Ee,Qe,we,le,bt,Tn,wt);ae.pixelStorei(O.UNPACK_ROW_LENGTH,Dn),ae.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),ae.pixelStorei(O.UNPACK_SKIP_PIXELS,zr),ae.pixelStorei(O.UNPACK_SKIP_ROWS,En),ae.pixelStorei(O.UNPACK_SKIP_IMAGES,Nu),ce===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),ae.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){Y=0,W=0,$=null,ae.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var JR=new Float64Array(1),LL=new Int32Array(JR.buffer);function ig(n,e){if(e===Nm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Do||e===xl){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Do)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function K_(n){let e=new Map,t=new Map,i=n.clone();return j_(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),c=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=c.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),i}function j_(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)j_(n.children[i],e.children[i],t)}var Of=class extends cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ug(t)}),this.register(function(t){return new hg(t)}),this.register(function(t){return new fg(t)}),this.register(function(t){return new yg(t)}),this.register(function(t){return new Mg(t)}),this.register(function(t){return new Sg(t)}),this.register(function(t){return new pg(t)}),this.register(function(t){return new mg(t)}),this.register(function(t){return new gg(t)}),this.register(function(t){return new xg(t)}),this.register(function(t){return new lg(t)}),this.register(function(t){return new bg(t)}),this.register(function(t){return new dg(t)}),this.register(function(t){return new _g(t)}),this.register(function(t){return new vg(t)}),this.register(function(t){return new og(t)}),this.register(function(t){return new kf(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new kf(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wg(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Hs.extractUrlBase(e);a=Hs.resolveURL(l,this.path)}else a=Hs.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},o=new So(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},i,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},c={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Q_){try{a[Ze.KHR_BINARY_GLTF]=new Tg(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Lg(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ze.KHR_MATERIALS_UNLIT:a[h]=new cg;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[h]=new Eg(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[h]=new Ag;break;case Ze.KHR_MESH_QUANTIZATION:a[h]=new Rg;break;default:f.indexOf(h)>=0&&c[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(c),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function ZR(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Bt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},og=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Me(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],Fn);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new ia(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new nl(u),l.distance=h;break;case"spot":l=new tl(u),l.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),ds(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return i._getNodeRef(t.cache,c,o)})}},cg=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,i){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(s)}},lg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},ug=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(r,r)}return Promise.all(s)}},hg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},fg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},dg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},pg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Fn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,_t)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},mg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},gg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],Fn),Promise.all(s)}},xg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},bg=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],Fn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,_t)),Promise.all(s)}},vg=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},_g=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},yg=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Mg=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=i.textureLoader;if(c.uri){let l=i.options.manager.getHandler(c.uri);l!==null&&(o=l)}return i.loadTextureImage(e,a.source,o)}},Sg=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=i.textureLoader;if(c.uri){let l=i.options.manager.getHandler(c.uri);l!==null&&(o=l)}return i.loadTextureImage(e,a.source,o)}},kf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let o=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(c,o,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},wg=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Ei.TRIANGLES&&l.mode!==Ei.TRIANGLE_STRIP&&l.mode!==Ei.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,c=[],o={};for(let l in a)c.push(this.parser.getDependency("accessor",a[l]).then(u=>(o[l]=u,o[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let v=new Ce,m=new P,p=new $t,b=new P(1,1,1),S=new Qr(g.geometry,g.material,f);for(let E=0;E<f;E++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,E),o.ROTATION&&p.fromBufferAttribute(o.ROTATION,E),o.SCALE&&b.fromBufferAttribute(o.SCALE,E),S.setMatrixAt(E,v.compose(m,p,b));let _=null;for(let E in o)if(E==="_COLOR_0"){let y=o[E];S.instanceColor=new yi(y.array,y.itemSize,y.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(_===null){let x=S.geometry;_=new pt,_.name=x.name;for(let M in x.attributes)_.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)_.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)_.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),S.geometry=_}let y=o[E];_.setAttribute(E,new yi(y.array,y.itemSize,y.normalized))}Ut.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Q_="glTF",wl=12,Y_={JSON:1313821514,BIN:5130562},Tg=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wl),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Q_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-wl,r=new DataView(e,wl),a=0;for(;a<s;){let c=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Y_.JSON){let l=new Uint8Array(e,wl+a,c);this.content=i.decode(l)}else if(o===Y_.BIN){let l=wl+a;this.body=e.slice(l,l+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Eg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},o={},l={};for(let u in a){let h=Pg[u]||u.toLowerCase();c[h]=a[u]}for(let u in e.attributes){let h=Pg[u]||u.toLowerCase();if(a[u]!==void 0){let f=i.accessors[e.attributes[u]],d=ko[f.componentType];l[h]=d.name,o[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let v=d.attributes[g],m=o[g];m!==void 0&&(v.normalized=m)}h(d)},c,l,Fn,f)})})}},Ag=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Rg=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},Bf=class extends os{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=c*2,l=c*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,g=e*l,v=g-l,m=-2*d+3*f,p=d-f,b=1-m,S=p-f+h;for(let _=0;_!==c;_++){let E=a[v+_+c],y=a[v+_+o]*u,x=a[g+_+c],M=a[g+_]*u;r[_]=b*E+S*y+m*x+p*M}return r}},$R=new $t,Cg=class extends Bf{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return $R.fromArray(r).normalize().toArray(r),r}},Ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ko={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},J_={9728:ut,9729:Dt,9984:Io,9985:Hh,9986:ul,9987:Ti},Z_={33071:bi,33648:co,10497:es},sg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},QR={CUBICSPLINE:void 0,LINEAR:jr,STEP:Kr},rg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function e2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),n.DefaultMaterial}function la(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ds(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function t2(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],c=[],o=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;c.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;o.push(f)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function n2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function i2(n){let e,t=n.extensions&&n.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ag(t.attributes):e=n.indices+":"+ag(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+ag(n.targets[i]);return e}function ag(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Ig(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function s2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var r2=new Ce,Lg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ZR,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);s=i&&o?parseInt(o[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new $c(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new il(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new So(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return la(r,c,s),ds(c,s),Promise.all(i._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let c=0,o=a.length;c<o;c++)e[a[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,c)=>{let o=this.associations.get(a);o!=null&&this.associations.set(c,o);for(let[l,u]of a.children.entries())r(u,c.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Hs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=sg[s.type],c=ko[s.componentType],o=s.normalized===!0,l=new c(s.count*a);return Promise.resolve(new rt(l,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],o=sg[s.type],l=ko[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*o,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(d&&d!==h){let p=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(b);S||(v=new l(c,p*d,s.count*d/u),S=new Jr(v,d/u),t.cache.add(b,S)),m=new mr(S,o,f%d/u,g)}else c===null?v=new l(s.count*o):v=new l(c,f,s.count*o),m=new rt(v,o,g);if(s.sparse!==void 0){let p=sg.SCALAR,b=ko[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,E=new b(a[1],S,s.sparse.count*p),y=new l(a[2],_,s.sparse.count*o);c!==null&&(m=new rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,M=E.length;x<M;x++){let I=E[x];if(m.setX(I,y[x*o]),o>=2&&m.setY(I,y[x*o+1]),o>=3&&m.setZ(I,y[x*o+2]),o>=4&&m.setW(I,y[x*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let o=i.manager.getHandler(a.uri);o!==null&&(c=o)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],c=r.images[t],o=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=J_[f.magFilter]||Dt,u.minFilter=J_[f.minFilter]||Ti,u.wrapS=Z_[f.wrapS]||es,u.wrapT=Z_[f.wrapT]||es,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ut&&u.minFilter!==Dt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],c=self.URL||self.webkitURL,o=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)o=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return o=c.createObjectURL(d),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(f){return new Promise(function(d,g){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let p=new Nt(m);p.needsUpdate=!0,d(p)}),t.load(Hs.resolveURL(f,r.path),v,void 0,g)})})}let h=u.then(function(f){return l===!0&&c.revokeObjectURL(o),ds(f,a),f.userData.mimeType=a.mimeType||s2(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let c=i.extensions!==void 0?i.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=r.associations.get(a);a=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+i.uuid,o=this.cache.get(c);o||(o=new vo,Un.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,o.sizeAttenuation=!1,this.cache.add(c,o)),i=o}else if(e.isLine){let c="LineBasicMaterial:"+i.uuid,o=this.cache.get(c);o||(o=new bo,Un.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,this.cache.add(c,o)),i=o}if(s||r||a){let c="ClonedMaterial:"+i.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=i.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(i))),i=o}e.material=i}getMaterialType(){return yn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,c={},o=r.extensions||{},l=[];if(o[Ze.KHR_MATERIALS_UNLIT]){let h=s[Ze.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(c,r,t))}else{let h=r.pbrMetallicRoughness||{};if(c.color=new Me(1,1,1),c.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;c.color.setRGB(f[0],f[1],f[2],Fn),c.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",h.baseColorTexture,_t)),c.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,c.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=mt);let u=r.alphaMode||rg.OPAQUE;if(u===rg.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===rg.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Xt&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;c.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Xt&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Xt){let h=r.emissiveFactor;c.emissive=new Me().setRGB(h[0],h[1],h[2],Fn)}return r.emissiveTexture!==void 0&&a!==Xt&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,_t)),Promise.all(l).then(function(){let h=new a(c);return r.name&&(h.name=r.name),ds(h,r),t.associations.set(h,{materials:e}),r.extensions&&la(s,h,r),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(c){return i[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return $_(o,c,t)})}let a=[];for(let c=0,o=e.length;c<o;c++){let l=e[c],u=i2(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=$_(new pt,l,t),l.mode===Ei.TRIANGLE_STRIP?f=f.then(d=>ig(d,xl)):l.mode===Ei.TRIANGLE_FAN&&(f=f.then(d=>ig(d,Do))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,c=[];for(let o=0,l=a.length;o<l;o++){let u=a[o].material===void 0?e2(this.cache):this.getDependency("material",a[o].material);c.push(u)}return c.push(t.loadGeometries(a)),Promise.all(c).then(async function(o){let l=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let v=u[d],m=a[d],p,b=l[d];if(m.mode===Ei.TRIANGLES||m.mode===Ei.TRIANGLE_STRIP||m.mode===Ei.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,_=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");S&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&_?new Zr(v,b):new st(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Ei.LINES)p=new Vc(v,b);else if(m.mode===Ei.LINE_STRIP)p=new ea(v,b);else if(m.mode===Ei.LINE_LOOP)p=new Wc(v,b);else if(m.mode===Ei.POINTS)p=new as(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&n2(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ds(p,r),m.extensions&&la(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&la(s,h[0],r),h[0];let f=new lt;r.extensions&&la(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Zt(Rf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Gi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ds(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,c=[],o=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){c.push(h);let f=new Ce;r!==null&&f.fromArray(r.array,l*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new $r(c,o)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],c=[],o=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),c.push(this.getDependency("accessor",p)),o.push(this.getDependency("accessor",b)),l.push(g),u.push(v))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let S=0,_=f.length;S<_;S++){let E=f[S],y=d[S],x=g[S],M=v[S],I=m[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=i._createAnimationTracks(E,y,x,M,I);if(R)for(let F=0;F<R.length;F++)p.push(R[F])}let b=new Zc(r,void 0,p);return ds(b,s),b})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let o=0,l=s.weights.length;o<l;o++)c.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)a.push(i.getDependency("node",c[l]));let o=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,r2)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",c=[],o=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&c.push(o),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new gr:l.length>1?u=new lt:l.length===1?u=l[0]:u=new Ut,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ds(u,r),r.extensions&&la(i,u,r),r.matrix!==void 0){let h=new Ce;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new lt;i.name&&(r.name=s.createUniqueName(i.name)),ds(r,i),i.extensions&&la(t,r,i);let a=i.nodes||[],c=[];for(let o=0,l=a.length;o<l;o++)c.push(s.getDependency("node",a[o]));return Promise.all(c).then(function(o){for(let u=0,h=o.length;u<h;u++){let f=o[u];f.parent!==null?r.add(K_(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Un||f instanceof Nt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],c=e.name?e.name:e.uuid,o=[];function l(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}Mr[r.path]===Mr.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(c);let u;switch(Mr[r.path]){case Mr.weights:u=ks;break;case Mr.rotation:u=Bs;break;case Mr.translation:case Mr.scale:u=xr;break;default:i.itemSize===1?u=ks:u=xr;break}let h=s.interpolation!==void 0?QR[s.interpolation]:jr,f=this._getArrayFromAccessor(i);for(let d=0,g=o.length;d<g;d++){let v=new u(o[d]+"."+Mr[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Ig(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Bs?Cg:Bf;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function a2(n,e,t){let i=e.attributes,s=new Gt;if(i.POSITION!==void 0){let c=t.json.accessors[i.POSITION],o=c.min,l=c.max;if(o!==void 0&&l!==void 0){if(s.set(new P(o[0],o[1],o[2]),new P(l[0],l[1],l[2])),c.normalized){let u=Ig(ko[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new P,o=new P;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(o.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),o.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),o.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=Ig(ko[f.componentType]);o.multiplyScalar(v)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}n.boundingBox=s;let a=new Ot;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function $_(n,e,t){let i=e.attributes,s=[];function r(a,c){return t.getDependency("accessor",a).then(function(o){n.setAttribute(c,o)})}for(let a in i){let c=Pg[a]||a.toLowerCase();c in n.attributes||s.push(r(i[a],c))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(c){n.setIndex(c)});s.push(a)}return Je.workingColorSpace!==Fn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),ds(n,e),a2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?t2(n,e.targets,t):n})}var ey=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(n),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function c(p){for(var b=new Uint8Array(p.length),S=0;S<p.length;++S){var _=p.charCodeAt(S);b[S]=_>96?_-97:_>64?_-39:_+4}for(var E=0,S=0;S<p.length;++S)b[E++]=b[S]<60?i[b[S]]:(b[S]-60)*64+b[++S];return b.buffer.slice(0,E)}function o(p,b,S,_,E,y,x){var M=p.exports.sbrk,I=_+3&-4,R=M(I*E),F=M(y.length),D=new Uint8Array(p.exports.memory.buffer);D.set(y,F);var N=b(R,_,E,F,y.length);if(N==0&&x&&x(R,I,E),S.set(D.subarray(R,R+_*E)),M(R-M(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(S){var _=S.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+o.toString()+m.toString(),S=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(S),E=h.length;E<p;++E)h[E]=d(_);for(var E=p;E<h.length;++E)h[E].object.postMessage({});h.length=p,URL.revokeObjectURL(_)}function v(p,b,S,_,E){for(var y=h[0],x=1;x<h.length;++x)h[x].pending<y.pending&&(y=h[x]);return new Promise(function(M,I){var R=new Uint8Array(S),F=++f;y.pending+=p,y.requests[F]={resolve:M,reject:I},y.object.postMessage({id:F,count:p,size:b,source:R,mode:_,filter:E},[R.buffer])})}function m(p){var b=p.data;self.ready.then(function(S){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);o(S,S.exports[b.mode],_,b.count,b.size,b.source,S.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(E){self.postMessage({id:b.id,count:b.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,S,_,E){o(r,r.exports.meshopt_decodeVertexBuffer,p,b,S,_,r.exports[l[E]])},decodeIndexBuffer:function(p,b,S,_){o(r,r.exports.meshopt_decodeIndexBuffer,p,b,S,_)},decodeIndexSequence:function(p,b,S,_){o(r,r.exports.meshopt_decodeIndexSequence,p,b,S,_)},decodeGltfBuffer:function(p,b,S,_,E,y){o(r,r.exports[u[E]],p,b,S,_,r.exports[l[y]])},decodeGltfBufferAsync:function(p,b,S,_,E){return h.length>0?v(p,b,S,u[_],l[E]):a.then(function(){var y=new Uint8Array(p*b);return o(r,r.exports[u[_]],y,p,b,S,r.exports[l[E]]),y})}}})();var ua=class{constructor(e=new P(0,0,0),t=new P(0,1,0),i=1){this.start=e,this.end=t,this.radius=i}clone(){return new this.constructor().copy(this)}set(e,t,i){return this.start.copy(e),this.end.copy(t),this.radius=i,this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this.radius=e.radius,this}getCenter(e){return e.copy(this.end).add(this.start).multiplyScalar(.5)}translate(e){return this.start.add(e),this.end.add(e),this}intersectsBox(e){return Dg(this.start.x,this.start.y,this.end.x,this.end.y,e.min.x,e.max.x,e.min.y,e.max.y,this.radius)&&Dg(this.start.x,this.start.z,this.end.x,this.end.z,e.min.x,e.max.x,e.min.z,e.max.z,this.radius)&&Dg(this.start.y,this.start.z,this.end.y,this.end.z,e.min.y,e.max.y,e.min.z,e.max.z,this.radius)}};function Dg(n,e,t,i,s,r,a,c,o){return(s-n<o||s-t<o)&&(n-r<o||t-r<o)&&(a-e<o||a-i<o)&&(e-c<o||i-c<o)}var Wi=new P,Tl=new P,zf=new P,El=new P,kn=new _n,Ng=new Ao,o2=new Ao,Hf=new Gt,Gf=new Ot,Al=new ua,ty=new P,c2=new P,l2=new P,u2=new P,ny=1e-10;function h2(n,e,t=null,i=null){let s=c2.copy(n.end).sub(n.start),r=l2.copy(e.end).sub(e.start),a=u2.copy(e.start).sub(n.start),c=s.dot(r),o=s.dot(s),l=r.dot(r),u=r.dot(a),h=s.dot(a),f,d,g=o*l-c*c;if(Math.abs(g)<ny){let v=-u/l,m=(c-u)/l;f=Math.abs(v-.5)<Math.abs(m-.5)?0:1}else f=(h*l-u*c)/g;f=Math.max(0,Math.min(1,f)),d=(f*c-u)/l,(d<0||d>1)&&(d=Math.max(0,Math.min(1,d)),o>ny&&(f=Math.max(0,Math.min(1,(d*c+h)/o)))),t&&t.copy(s).multiplyScalar(f).add(n.start),i&&i.copy(r).multiplyScalar(d).add(e.start)}var Vf=class n{constructor(e){this.box=e,this.bounds=new Gt,this.layers=new fr,this.trianglesPerLeaf=8,this.maxLevel=16,this.subTrees=[],this.triangles=[]}addTriangle(e){return this.bounds.min.x=Math.min(this.bounds.min.x,e.a.x,e.b.x,e.c.x),this.bounds.min.y=Math.min(this.bounds.min.y,e.a.y,e.b.y,e.c.y),this.bounds.min.z=Math.min(this.bounds.min.z,e.a.z,e.b.z,e.c.z),this.bounds.max.x=Math.max(this.bounds.max.x,e.a.x,e.b.x,e.c.x),this.bounds.max.y=Math.max(this.bounds.max.y,e.a.y,e.b.y,e.c.y),this.bounds.max.z=Math.max(this.bounds.max.z,e.a.z,e.b.z,e.c.z),this.triangles.push(e),this}calcBox(){return this.box=this.bounds.clone(),this.box.min.x-=.01,this.box.min.y-=.01,this.box.min.z-=.01,this}split(e){if(!this.box)return;let t=[],i=Tl.copy(this.box.max).sub(this.box.min).multiplyScalar(.5);for(let r=0;r<2;r++)for(let a=0;a<2;a++)for(let c=0;c<2;c++){let o=new Gt,l=Wi.set(r,a,c);o.min.copy(this.box.min).add(l.multiply(i)),o.max.copy(o.min).add(i);let u=new n(o);u.trianglesPerLeaf=this.trianglesPerLeaf,u.maxLevel=this.maxLevel,t.push(u)}let s;for(;s=this.triangles.pop();)for(let r=0;r<t.length;r++)t[r].box.intersectsTriangle(s)&&t[r].triangles.push(s);for(let r=0;r<t.length;r++){let a=t[r].triangles.length;a>this.trianglesPerLeaf&&e<this.maxLevel&&t[r].split(e+1),a!==0&&this.subTrees.push(t[r])}return this}build(){return this.calcBox(),this.split(0),this}getRayTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getRayTriangles(e,t)}}triangleCapsuleIntersect(e,t){t.getPlane(kn);let i=kn.distanceToPoint(e.start)-e.radius,s=kn.distanceToPoint(e.end)-e.radius;if(i>0&&s>0||i<-e.radius&&s<-e.radius)return!1;let r=Math.abs(i/(Math.abs(i)+Math.abs(s))),a=Wi.copy(e.start).lerp(e.end,r);if(t.containsPoint(a))return{normal:kn.normal.clone(),point:a.clone(),depth:Math.abs(Math.min(i,s))};let c=e.radius*e.radius,o=Ng.set(e.start,e.end),l=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let u=0;u<l.length;u++){let h=o2.set(l[u][0],l[u][1]);if(h2(o,h,zf,El),zf.distanceToSquared(El)<c)return{normal:zf.clone().sub(El).normalize(),point:El.clone(),depth:e.radius-zf.distanceTo(El)}}return!1}triangleBoxIntersect(e,t){if(Math.max(t.a.x,t.b.x,t.c.x)<e.min.x||Math.min(t.a.x,t.b.x,t.c.x)>e.max.x||Math.max(t.a.y,t.b.y,t.c.y)<e.min.y||Math.min(t.a.y,t.b.y,t.c.y)>e.max.y||Math.max(t.a.z,t.b.z,t.c.z)<e.min.z||Math.min(t.a.z,t.b.z,t.c.z)>e.max.z||!e.intersectsTriangle(t))return!1;t.getPlane(kn),Wi.x=kn.normal.x>0?e.min.x:e.max.x,Wi.y=kn.normal.y>0?e.min.y:e.max.y,Wi.z=kn.normal.z>0?e.min.z:e.max.z;let i=kn.distanceToPoint(Wi),s={depth:-i,normal:kn.normal.clone(),point:Wi.clone()};return s.point.addScaledVector(s.normal,-i),s}triangleSphereIntersect(e,t){if(t.getPlane(kn),!e.intersectsPlane(kn))return!1;let i=e.radius*e.radius,s=kn.projectPoint(e.center,Wi);if(t.containsPoint(e.center))return{normal:kn.normal.clone(),point:s.clone(),depth:Math.abs(kn.distanceToSphere(e))};let r=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let a=0;a<r.length;a++){Ng.set(r[a][0],r[a][1]),Ng.closestPointToPoint(s,!0,Tl);let c=Tl.distanceToSquared(e.center);if(c<i)return{normal:e.center.clone().sub(Tl).normalize(),point:Tl.clone(),depth:e.radius-Math.sqrt(c)}}return!1}getSphereTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getSphereTriangles(e,t)}}getBoxTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getBoxTriangles(e,t)}}getCapsuleTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getCapsuleTriangles(e,t)}}boxIntersect(e){Hf.copy(e);let t=[],i,s=!1;this.getBoxTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleBoxIntersect(Hf,t[r]))&&(s=!0,Hf.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=Hf.getCenter(ty).sub(e.getCenter(Wi)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}sphereIntersect(e){Gf.copy(e);let t=[],i,s=!1;this.getSphereTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleSphereIntersect(Gf,t[r]))&&(s=!0,Gf.center.add(i.normal.multiplyScalar(i.depth)));if(s){let r=Gf.center.clone().sub(e.center),a=r.length();return{normal:r.normalize(),depth:a}}return!1}capsuleIntersect(e){Al.copy(e);let t=[],i,s=!1;this.getCapsuleTriangles(Al,t);for(let r=0;r<t.length;r++)(i=this.triangleCapsuleIntersect(Al,t[r]))&&(s=!0,Al.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=Al.getCenter(ty).sub(e.getCenter(Wi)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}rayIntersect(e){let t=[],i,s,r=1e100;this.getRayTriangles(e,t);for(let a=0;a<t.length;a++){let c=e.intersectTriangle(t[a].a,t[a].b,t[a].c,!0,Wi);if(c){let o=c.sub(e.origin).length();r>o&&(s=c.clone().add(e.origin),r=o,i=t[a])}}return r<1e100?{distance:r,triangle:i,position:s}:!1}fromGraphNode(e){return e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(t.isMesh===!0&&this.layers.test(t.layers)){let i,s=!1;t.geometry.index!==null?(s=!0,i=t.geometry.toNonIndexed()):i=t.geometry;let r=i.getAttribute("position");for(let a=0;a<r.count;a+=3){let c=new P().fromBufferAttribute(r,a),o=new P().fromBufferAttribute(r,a+1),l=new P().fromBufferAttribute(r,a+2);c.applyMatrix4(t.matrixWorld),o.applyMatrix4(t.matrixWorld),l.applyMatrix4(t.matrixWorld),this.addTriangle(new pr(c,o,l))}s&&i.dispose()}}),this.build(),this}clear(){return this.box=null,this.bounds.makeEmpty(),this.subTrees.length=0,this.triangles.length=0,this}};var f2=6,Fg=new is,iy=new P,Wf=class extends Vf{build(){let e=this.triangles,t=e.length,i=new Float64Array(t*6),s=this.ids=Uint32Array.from({length:t},(c,o)=>o),r=[];e.forEach(({a:c,b:o,c:l},u)=>{i.set([Math.min(c.x,o.x,l.x),Math.min(c.y,o.y,l.y),Math.min(c.z,o.z,l.z),Math.max(c.x,o.x,l.x),Math.max(c.y,o.y,l.y),Math.max(c.z,o.z,l.z)],u*6)});let a=(c,o)=>{let l=r.length/9,u=[1e9,1e9,1e9,-1e9,-1e9,-1e9],h=[1e9,1e9,1e9,-1e9,-1e9,-1e9];r.push(0,0,0,0,0,0,0,0,0);for(let g=c;g<o;g++){let v=s[g]*6;for(let m=0;m<3;m++){u[m]=Math.min(u[m],i[v+m]),u[m+3]=Math.max(u[m+3],i[v+m+3]);let p=i[v+m]+i[v+m+3];h[m]=Math.min(h[m],p),h[m+3]=Math.max(h[m+3],p)}}let f=c,d=0;if(o-c<=f2)f=c,d=o-c;else{let g=0;for(let m of[1,2])h[m+3]-h[m]>h[g+3]-h[g]&&(g=m);s.subarray(c,o).sort((m,p)=>i[m*6+g]+i[m*6+g+3]-i[p*6+g]-i[p*6+g+3]||m-p);let v=c+o>>1;f=a(c,v),d=-a(v,o)}return r.splice(l*9,9,...u,f,d,0),l};return t&&a(0,t),this.nodes=Float64Array.from(r),this.boxes=i,this.stack=[],this}getCapsuleTriangles(e,t){let i=this.nodes;if(!i.length)return;let s=e.radius,r=e.start,a=e.end,c=Math.min(r.x,a.x)-s,o=Math.min(r.y,a.y)-s,l=Math.min(r.z,a.z)-s,u=Math.max(r.x,a.x)+s,h=Math.max(r.y,a.y)+s,f=Math.max(r.z,a.z)+s,d=this.boxes,g=this.stack,v=[];for(g.push(0);g.length;){let m=g.pop()*9;if(i[m]>u||i[m+3]<c||i[m+1]>h||i[m+4]<o||i[m+2]>f||i[m+5]<l)continue;let p=i[m+6],b=i[m+7];if(b<0){g.push(p,-b);continue}for(let S=p;S<p+b;S++){let _=this.ids[S],E=_*6;d[E]<=u&&d[E+3]>=c&&d[E+1]<=h&&d[E+4]>=o&&d[E+2]<=f&&d[E+5]>=l&&v.push(_)}}v.sort((m,p)=>m-p);for(let m of v)t.push(this.triangles[m])}blocked(e,t){let i=[];this.getCapsuleTriangles({start:e,end:t,radius:0},i);let s=e.distanceTo(t);return Fg.origin.copy(e),Fg.direction.subVectors(t,e).normalize(),i.some(r=>Fg.intersectTriangle(r.a,r.b,r.c,!1,iy)&&iy.distanceTo(e)<s)}};var sy=globalThis.createImageBitmap?.bind(globalThis),Ug=window.FILES||{},ay=n=>{Ug={...Ug,...n}},d2=n=>new Promise(e=>setTimeout(e,n));async function Qt(n,e){let t=document.querySelector(`script.pack[data-n="${n}"]`);if(t){let r=atob(t.textContent),a=new Uint8Array(r.length);for(let c=0;c<r.length;c++)a[c]=r.charCodeAt(c);return a}let[i,s]=Ug[n];for(let r=0;;r++)try{let a=await fetch(i);if(!a.ok)throw new Error(i+" "+a.status);if(!e||!a.body)return new Uint8Array(await a.arrayBuffer());let c=[],o=a.body.getReader(),l=0;for(;;){let{done:h,value:f}=await o.read();if(h)break;c.push(f),l+=f.length,e(Math.min(1,l/s))}let u=new Uint8Array(l);l=0;for(let h of c)u.set(h,l),l+=h.length;return u}catch(a){if(r===3)throw a;await d2(500*2**r)}}var Sr=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function Og(n){let e=new Blob([n],{type:"image/avif"});if(sy)try{return await sy(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}let t=new Image;t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}return t}var oy=async n=>Og(await Qt(n)),ry=new Map,Bo=null;function p2(){if(!Bo){Bo=document.createElement("canvas"),Bo.width=Bo.height=1;let n=Bo.getContext("2d");n.fillStyle="rgb(128,128,255)",n.fillRect(0,0,1,1)}return Bo}function ha(n,e=!1){let t=ry.get(n);return t||(t=new Nt(e?p2():void 0),t.name=n,t.flipY=!1,n.startsWith("light:")?(t.channel=1,t.generateMipmaps=!1,t.minFilter=Dt):t.wrapS=t.wrapT=es,e?t.needsUpdate=!0:t.colorSpace=_t,ry.set(n,t)),t}var kg=async(n,e)=>{let t=ha(n);t.image=await Og(e),t.needsUpdate=!0};function m2(n,e,t){e.dispose(),e.image=t,e.needsUpdate=!0,n.initTexture(e),t.close?.()}async function cy(n,e){let t=[],i=0,s=!0,r=()=>{},a=async()=>{for(;i<e.length;){let l=e[i++];try{t.push([l,await Og(await Qt(l))])}catch(u){console.warn("no picture "+l,u)}r()}},o=(async()=>{let l=performance.now();for(;s||t.length;){if(!t.length){await new Promise(f=>r=f);continue}await new Promise(f=>{let d=setTimeout(f,200);requestAnimationFrame(()=>{clearTimeout(d),f()})});let u=performance.now(),h=Math.max(4,Math.min(60,(u-l)*.1));l=u;do{let[f,d]=t.shift();m2(n,ha(f),d)}while(t.length&&performance.now()-u<h)}})();await Promise.all(Array.from({length:6},a)),s=!1,r(),await o}var Rl=class n extends st{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Me(t.color):new Me(8355711),r=t.textureWidth||512,a=t.textureHeight||512,c=t.clipBias||0,o=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new _n,h=new P,f=new P,d=new P,g=new Ce,v=new P(0,0,-1),m=new qe,p=new P,b=new P,S=new qe,_=new Ce,E=new Ft(r,a,{samples:l,type:pn}),y=new kt({name:o.name!==void 0?o.name:"unspecified",uniforms:Cf.clone(o.uniforms),fragmentShader:o.fragmentShader,vertexShader:o.vertexShader});y.uniforms.tDiffuse.value=E.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=_,this.material=y,this.onBeforeRender=function(x,M,I){let R=this.getReflectionCamera(I);if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(I.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(I.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),b.subVectors(f,v),b.reflect(h).negate(),b.add(f),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(h),R.lookAt(b),R.far=I.far,R.updateMatrixWorld(),R.projectionMatrix.copy(I.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(R.projectionMatrix),_.multiply(R.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=R.projectionMatrix;R.isOrthographicCamera?(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-I.far,S.w=1):(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-1,S.w=(1+D.elements[10])/D.elements[14]),m.multiplyScalar(2/m.dot(S)),D.elements[2]=m.x,D.elements[6]=m.y,R.isOrthographicCamera?(D.elements[10]=m.z-c,D.elements[14]=m.w-1):(D.elements[10]=m.z+1-c,D.elements[14]=m.w),i.visible=!1;let N=x.getRenderTarget(),k=x.xr.enabled,G=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(E),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(M,R),x.xr.enabled=k,x.shadowMap.autoUpdate=G,x.setRenderTarget(N);let Y=I.viewport;Y!==void 0&&x.state.viewport(Y),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),i.material.dispose()},this.getReflectionCamera=function(x){let M=this._reflectionCameras.get(x);return M===void 0&&(M=x.clone(),this._reflectionCameras.set(x,M)),M}}};Rl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var qo={};Ts(qo,{S:()=>Ai,chime:()=>Qg,hop:()=>Zg,kit:()=>I2,land:()=>$g,rest:()=>Ul,setup:()=>n0,sit:()=>Qf,slosh:()=>$f,splash:()=>Zf,toggle:()=>Nl,treat:()=>oi,update:()=>Fl,walker:()=>Yg});var gy=["stepsout","stepsrun","stepsgrass","stepsin","stepscab","dooropen","doorshut","slideopen","slideshut","cubicleopen","cubicleshut","liftopen","liftshut","bulbul"],g2=["fountain","leaves","wind","air","ride"],x2={bulbul:4,stepsin:.5,stepsout:.5,stepsrun:.5,stepsgrass:.5,stepscab:.5},wr=32e3,Kf=Math.PI*2,Pl=(n,e,t)=>Math.max(e,Math.min(t,n)),Tt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Le=null,da,Yf,Vo,Il,ai=!1,fa=null,Er={},Vt={},ps={jets:[],trees:[],hums:[],racks:[],macs:[]},Gg=[],Tr=null,qf=null,zo=0,Wo=1,Vg=0,ly={},uy=new WeakMap,Ho=.5,Bn={door:0,dir:0,go:null,want:[],hold:0},Xf=0;try{ai=localStorage.getItem("muted")==="1"}catch{}var Wg=n=>{let e=new Float32Array(n);for(let t=0;t<n;t++)e[t]=Math.random()*2-1;return e};function xy(n,e){let t=1-Math.exp(-Kf*e/wr),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]=i;return n}function b2(n,e){let t=1-Math.exp(-Kf*e/wr),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]-=i;return n}function by(n,e){let t=0;for(let s of n)t+=s*s;let i=e/Math.sqrt(t/n.length||1);for(let s=0;s<n.length;s++)n[s]*=i;return n}function qg(n,e=.5,t=wr){let i=Math.floor(e*t),s=n.length-i,r=n.slice(0,s);for(let a=0;a<i;a++){let c=a/i;r[a]=n[a]*Math.sqrt(c)+n[s+a]*Math.sqrt(1-c)}return r}function vy(){let n=t=>Math.floor((t+.5)*wr);return{fan:(t=>[qg(t()),qg(t())])(()=>{let t=by(xy(b2(Wg(n(5)),350),1900),.1);for(let i=0;i<t.length;i++)t[i]+=.018*Math.sin(Kf*236*i/wr)+.01*Math.sin(Kf*472*i/wr);return t}),noise:[Wg(wr*2)]}}function v2(){fa??=vy();for(let n in fa){let e=Er[n]=Le.createBuffer(fa[n].length,fa[n][0].length,wr);fa[n].forEach((t,i)=>e.copyToChannel(t,i))}fa=null}var Xn=(n,e)=>{let t=Le.createGain();return t.gain.value=n,e&&t.connect(e),t},Jf=(n,e,t,i)=>{let s=Le.createBiquadFilter();return s.type=n,s.frequency.value=e,s.Q.value=t,i&&s.connect(i),s},ri=(n,e,t=.12)=>n.setTargetAtTime(e,Le.currentTime,t);function _y(n,e,t=18e3){let i=Le.createBufferSource();i.buffer=Er[n],i.loop=!0;let s=Le.createChannelSplitter(2),r=Le.createChannelMerger(2),a=Xn(0),c=Xn(0),o=Jf("lowpass",t,.3,e);return i.connect(s),s.connect(a,0),s.connect(c,1),a.connect(r,0,0),c.connect(r,0,1),r.connect(o),i.start(0,Tt(4)),{speed:i.playbackRate,l:a.gain,r:c.gain,f:o.frequency,set(l,u=l,h=.12){ri(this.l,l,h),ri(this.r,u,h)}}}var hy=(n,e=Qt("audio/"+n))=>Promise.resolve(e).then(t=>new Promise((i,s)=>{Le.decodeAudioData(t.slice().buffer,i,s)?.catch?.(()=>{})})).catch(t=>console.warn("no "+n,t));async function _2(){for(let n of gy)hy(n).then(e=>{e&&(Er[n]=e)});for(let n of g2){let e=await hy(n);if(!e)continue;let t=Math.floor(.06*e.sampleRate),i=[0,1].map(r=>qg(e.getChannelData(Math.min(r,e.numberOfChannels-1)).slice(t,-t),1.5,e.sampleRate)),s=Er[n]=Le.createBuffer(2,i[0].length,e.sampleRate);i.forEach((r,a)=>s.copyToChannel(r,a)),Vt[n]=_y(n,n==="air"||n==="ride"?Vo:Yf)}}function y2(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Le=new n({latencyHint:"interactive"}),v2();let e=Le.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=8,e.attack.value=.004,e.release.value=.2,e.connect(Le.destination),da=Xn(ai?0:.9,e),Vt.outGain=Xn(1,da),Yf=Jf("lowpass",18e3,.3,Vt.outGain),Vo=Xn(1,da);let t=Le.sampleRate,i=Le.createBuffer(2,Math.floor(1.5*t),t);for(let r=0;r<2;r++){let a=xy(Wg(i.length),3800);for(let c=0;c<a.length;c++)a[c]*=Math.exp(-c/t*4.6)*Math.min(1,c/200);i.copyToChannel(by(a,.05),r)}let s=Le.createConvolver();s.buffer=i,Il=Xn(0),Il.connect(s),s.connect(da),Vt.fan=_y("fan",Vo),_2(),Vt.hum=Xn(0,Vo);for(let[r,a]of[[50,.5],[100,.35],[150,.12],[200,.06]]){let c=Le.createOscillator();c.frequency.value=r,c.connect(Xn(a,Vt.hum)),c.start()}Vg=Le.currentTime+1.5}var fy=.28,dy=.09,Fe={x:0,y:0,z:0,rx:1,ry:0};function Kg(n,e,t,i){let s=n-Fe.x,r=e-Fe.y,a=t-Fe.z,c=Math.hypot(s,r,a),o=1/(1+(c/i)**2)**.75,l=c<.05?0:Pl((s*Fe.rx+r*Fe.ry)/c,-1,1)*Math.min(1,c/1.5)*.85;return[o,l,c]}function Go(n,e,t=1){let i=0,s=0,r=1e9;for(let c of n){let[o,l,u]=Kg(c[0],c[1],c[2],e),h=o*o;i+=h*(1-l)/2,s+=h*(1+l)/2,u<r&&(r=u)}i=Math.sqrt(i*2),s=Math.sqrt(s*2);let a=t/Math.max(t,i,s);return[i*a,s*a,r]}var jg=()=>Le&&Le.state==="running"&&!ai;function In(n,e,t,i,s=2.5,r=!1,a=.5){if(!jg())return null;let[c,o,l]=Kg(n,e,t,s);if(Math.abs(t-Fe.z)>2.6&&!r&&(c*=.3),c*=i,c<.004)return null;let u=Le.createStereoPanner?Le.createStereoPanner():Xn(1);u.pan&&(u.pan.value=o);let h=Jf("lowpass",Pl(16e3-l*450,1500,16e3),.3,Xn(c,u));return u.connect(r?Yf:Vo),r||u.connect(Xn(a,Il)),h}function yt(n,e,t,{type:i="bandpass",f:s=1e3,f1:r=s,q:a=1,v:c=.5,att:o=.005,rel:l=t*.6}){let u=Le.createBufferSource();u.buffer=Er.noise;let h=Jf(i,s,a,n),f=Xn(0);u.connect(f),f.connect(h),h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(r,e+t),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(c,e+o),f.gain.setValueAtTime(c,Math.max(e+o,e+t-l)),f.gain.exponentialRampToValueAtTime(1e-4,e+t),u.start(e,Tt(1.5)*.6),u.stop(e+t+.02)}function gt(n,e,t,{f:i=440,f1:s=i,v:r=.3,type:a="sine",att:c=.003,hold:o=0}){let l=Le.createOscillator(),u=Xn(0,n);l.type=a,l.connect(u),l.frequency.setValueAtTime(i,e),s!==i&&l.frequency.exponentialRampToValueAtTime(s,e+t),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+c),o&&u.gain.setValueAtTime(r,e+c+o),u.gain.exponentialRampToValueAtTime(1e-4,e+t),l.start(e),l.stop(e+t+.02)}function qs(n,e,{v:t=1,rate:i=1,skip:s=0,t:r=Le.currentTime}={}){let a=Er[e];if(!a||!n)return null;let c=x2[e],o=Le.createBufferSource(),l=Xn(0,n),u=a.duration-s;if(c){let h=Math.round(a.duration/c),f=Math.floor(Tt(h));f===ly[e]&&(f=(f+1)%h),ly[e]=f,s=f*c,u=c-.01}return o.buffer=a,o.playbackRate.value=i,o.connect(l),l.gain.setValueAtTime(s&&!c?0:t,r),s&&!c&&l.gain.linearRampToValueAtTime(t,r+.07),o.start(r,s,u),l}function yy(n,e){let t=uy.get(n);t&&ri(t.gain,0,.04),e&&uy.set(n,e)}var Cl=[],Kn=n=>{Ai.log[n]=(Ai.log[n]||0)+1};function M2(n,e){let t=Le?Le.currentTime:0;for(;Cl.length&&t-Cl[0][0]>.12;)Cl.shift();return Cl.some(i=>i[3]===e&&Math.hypot(i[1]-n.c[0],i[2]-n.c[1])<2.2)?!0:(Cl.push([t,n.c[0],n.c[1],e]),!1)}function zg(n,e){if(M2(n,e))return;let t=n.b[5]-n.b[2],i=t<1.3,s=In(n.c[0],n.c[1],n.c[2]+1,i?1.7:n.k==="slide"?1.5:e==="shut"?.8:1.1,2.6);if(!s)return;let r=Le.currentTime;if(Kn(e),n.k==="slide"){if(i){e==="open"&&gt(s,r,.12,{f:1870,v:.1,hold:.06}),e!=="shut"?(yt(s,r,.42,{f:900,f1:1500,q:2.5,v:.22,att:.03}),gt(s,r,.42,{f:210,f1:330,v:.05,type:"triangle",att:.04,hold:.2})):gt(s,r,.07,{f:170,f1:90,v:.3});return}if(e==="shut")return;yy(n,qs(s,e==="open"?"slideopen":"slideshut",{v:.42,skip:.42}));return}if(i){e==="open"&&(yt(s,r,.04,{f:2900,q:3,v:.5}),gt(s,r+.02,.3,{f:640,f1:780,v:.04,type:"triangle",att:.08})),e==="shut"&&(yt(s,r,.05,{f:2300,q:3,v:.7}),gt(s,r,.35,{f:1240,v:.08}),gt(s,r,.25,{f:2015,v:.05}));return}e!=="close"&&qs(s,(n.stall?"cubicle":"door")+e,{v:e==="open"?.55:.85,rate:Tt(.95,1.05)})}var Ll=22.35,S2=15.2;function Hg(n,e){let t=In(Ll,14.65,n+1.1,.85,3);t&&(Kn("lift "+e),e!=="shut"&&yy(Bn,qs(t,e==="open"?"liftopen":"liftshut",{v:.48,skip:.15})))}function w2(n){let e=In(Ll,14.4,n+2.2,.85,4,!1,.9);if(!e)return;let t=Le.currentTime;Kn("ding"),[[1318.5,0],[1046.5,.34]].forEach(([i,s])=>{gt(e,t+s,1.3,{f:i,v:.34}),gt(e,t+s,.8,{f:i*2.01,v:.09}),gt(e,t+s,.35,{f:i*3.98,v:.04})})}function T2(n,e){let t=e?In(Fe.x+Fe.rx*.3,Fe.y+Fe.ry*.3,Fe.z,.4):In(Ll+.85,14.4,n+1.1,.5);if(!t)return;let i=Le.currentTime;Kn("button"),yt(t,i,.018,{f:3200,q:2,v:.5}),gt(t,i+.012,.11,{f:988,v:.3,hold:.05})}function E2(n,e,t){let i=Le.currentTime,s=Wo*.12,r=(e?1:.68)*Tt(.8,1.12),a=In(Fe.x+Fe.rx*s,Fe.y+Fe.ry*s,t+.9,r*(n==="stone"||n==="grass"?.42:.75),3,n==="stone"||n==="grass",.75);if(Wo=-Wo,!a)return;Kn("step");let c=n==="grass"?"stepsgrass":n==="metal"?"stepscab":n==="tile"?"stepsin":e?"stepsrun":"stepsout";qs(a,c,{v:{stepsin:1,stepsout:1.1,stepsrun:.85,stepsgrass:.6,stepscab:.8}[c],rate:Tt(.94,1.06)*(e&&c!=="stepsrun"?1.12:1)})}function Yg(n,e,t,i,s){let r=s==="out",a=In(n,e,t+.1,i?.85:.5,2.2,r,.6);a&&(Kn("walker"),qs(a,r?i?"stepsrun":"stepsout":s,{v:.9,rate:Tt(.92,1.08)}))}function Jg(n,e,t,i,s){for(let r=0;r<t;r++){let a=Tt(380,1500),c=Tt(.03,.11),o=e+.04+i*Math.pow(Math.random(),1.5);gt(n,o,c,{f:a,f1:a*Tt(1.15,1.6),v:s*Tt(.3,1)*(600/(a+300)),att:.004})}}function Zf(n){let e=In(Fe.x,Fe.y,Fe.z-1.4,1,3,!0);if(!e)return;let t=Le.currentTime,i=.35+.65*n;Kn("splash"),gt(e,t,.28,{f:120,f1:55,v:.55*n}),yt(e,t,.38*i+.1,{type:"lowpass",f:1500,f1:260,q:.5,v:.95*i,att:.008}),yt(e,t+.02,.75*i+.15,{f:3400,f1:1300,q:.6,v:.5*i,att:.03}),yt(e,t+.16,.55*i+.1,{f:2300,f1:900,q:.7,v:.32*i,att:.09}),Jg(e,t+.05,Math.round(8+22*n),.9*i,.2),yt(e,t+.42,.8*i,{type:"highpass",f:4200,f1:2600,q:.5,v:.1*i,att:.12})}function $f(n){let e=Wo*.15,t=In(Fe.x+Fe.rx*e,Fe.y+Fe.ry*e,Fe.z-1.4,1,3,!0);if(Wo=-Wo,!t)return;let i=Le.currentTime,s=(.3+.7*n)*Tt(.8,1.15);Kn("slosh"),yt(t,i,.3,{type:"lowpass",f:Tt(700,1e3),f1:320,q:.6,v:.42*s,att:.05}),yt(t,i+.05,.34,{f:Tt(1700,2500),f1:1100,q:.8,v:.17*s,att:.08}),Jg(t,i+.06,3+Math.round(5*n),.3,.12*s)}var Dl="out",Xg=()=>Dl==="out"?"stepsout":Dl==="cab"?"stepscab":"stepsin";function Zg(n){if(n)return $f(.8);let e=In(Fe.x,Fe.y,Fe.z-1.4,.4,3,Dl==="out",.5);e&&(Kn("jump"),qs(e,Xg(),{v:.55,rate:1.15}))}function $g(n){let e=In(Fe.x,Fe.y,Fe.z-1.5,.75,3,Dl==="out",.8);if(!e)return;let t=Le.currentTime;Kn("land"),gt(e,t,.13,{f:105,f1:48,v:.5*n}),qs(e,Xg(),{v:.9+.5*n,rate:.88}),qs(e,Xg(),{v:.6,rate:.95,t:t+.035})}function Qf(n){let e=In(Fe.x,Fe.y,Fe.z-.8,.6,3,!1,.4);if(!e)return;let t=Le.currentTime;Kn("sit"),yt(e,t,.3,{type:"lowpass",f:n?700:420,f1:n?240:620,q:.5,v:.5,att:.05}),gt(e,t+.05,.16,{f:n?150:190,f1:n?95:240,v:.12,type:"triangle",att:.03}),yt(e,t+.3,.5,{f:900,f1:600,q:2,v:.09,att:.12})}function Qg(){let n=In(Fe.x,Fe.y,Fe.z,.3,3,!1,.3);if(!n)return;let e=Le.currentTime;Kn("login"),[392,587.3,784].forEach((t,i)=>gt(n,e+i*.07,.9,{f:t,v:.16,att:.012}))}var A2=(n,e)=>n?In(n[0],n[1],n[2],e,2):In(Fe.x+Fe.rx*.1,Fe.y+Fe.ry*.1,Fe.z-.15,e,2,!1,.25),R2={coin(n,e){yt(n,e,.018,{f:3200,q:2,v:.5}),gt(n,e+.01,.1,{f:988,v:.25,hold:.05});for(let[t,i]of[[.16,3100],[.21,4150],[.33,2750]])gt(n,e+t,.2,{f:i,v:.13}),gt(n,e+t,.12,{f:i*1.47,v:.07});yt(n,e+.42,.07,{f:900,q:1,v:.4})},spiral(n,e){yt(n,e,.55,{f:420,f1:520,q:3,v:.35,att:.05}),gt(n,e,.55,{f:92,f1:98,v:.12,type:"sawtooth",att:.05,hold:.4})},drop(n,e){gt(n,e,.16,{f:130,f1:55,v:.8}),yt(n,e,.12,{f:620,f1:300,q:.8,v:.9}),yt(n,e+.13,.08,{f:800,f1:400,q:.8,v:.4}),gt(n,e+.02,.25,{f:310,v:.08,type:"triangle"})},cup(n,e){yt(n,e,.05,{f:1500,q:1.2,v:.7}),yt(n,e+.09,.04,{f:1200,q:1.2,v:.35})},pour(n,e,t){gt(n,e,t,{f:112,f1:118,v:.09,type:"sawtooth",att:.1,hold:t-.3}),yt(n,e+.25,t-.25,{f:900,f1:1900,q:1.3,v:.32,att:.2,rel:.25}),Jg(n,e+.3,Math.round(t*9),t-.5,.05)},refuse(n,e){for(let t of[0,.17])gt(n,e+t,.11,{f:196,v:.16,type:"square",hold:.06})},ready(n,e){gt(n,e,.5,{f:1568,v:.2}),gt(n,e+.14,.6,{f:2093,v:.2})},wrapper(n,e){for(let t=0;t<9;t++)yt(n,e+t*.035+Tt(.02),Tt(.02,.06),{f:Tt(3200,7500),q:1.4,v:Tt(.15,.5)})},bite(n,e){for(let t=0;t<7;t++)yt(n,e+Tt(.12),Tt(.015,.04),{f:Tt(900,3400),q:1.8,v:Tt(.4,.9)});for(let t=0;t<5;t++)yt(n,e+.22+t*.09,.05,{f:Tt(600,1400),q:1.2,v:.18})},cap(n,e){yt(n,e,.03,{f:2400,q:2,v:.7}),yt(n,e+.03,.5,{type:"highpass",f:5200,f1:3800,q:.5,v:.3,att:.01})},gulp(n,e){gt(n,e,.1,{f:190,f1:330,v:.4,att:.02}),yt(n,e+.02,.08,{type:"lowpass",f:700,f1:350,q:.7,v:.35}),gt(n,e+.12,.07,{f:260,f1:160,v:.2,att:.01})}};function oi(n,e,t){let i=A2(e,n==="pour"?.5:.7);i&&(Kn(n),R2[n](i,Le.currentTime,t))}function C2(){let n=ps.trees.length?ps.trees[Math.floor(Tt(ps.trees.length))]:null;if(!n)return;let e=In(n[0],n[1],n[2],.5,13,!0);e&&qs(e,"bulbul",{v:.3,rate:Tt(.95,1.04)})&&Kn("bird")}function P2(n){let e=n[0];return n==="out"||n==="roof"?{open:1,cut:18e3,wet:0,air:0}:n==="park"?{open:.08,cut:600,wet:.75,air:.4}:n==="tunnel"?{open:.45,cut:3e3,wet:.8,air:.1}:n==="cab"?{open:.03,cut:350,wet:.12,air:.5}:n==="hall"?{open:.32,cut:1500,wet:.5,air:.3}:n==="cantine"||n==="nurse"?{open:.26,cut:1200,wet:.32,air:.35}:e==="s"||n==="lobby"?{open:.07,cut:600,wet:.8,air:.16}:e==="w"?{open:.05,cut:500,wet:.65,air:.3}:n==="deck"?{open:.12,cut:900,wet:.35,air:.35}:{open:.14,cut:900,wet:.3,air:.4}}function Fl(n,e){Dl=e.zone==="out"||e.zone==="roof"?"out":e.cab?"cab":"in";let t=e.cam.position,i=e.cam.matrixWorld.elements;Fe.x=t.x,Fe.y=-t.z,Fe.z=t.y;{let y=Math.hypot(i[0],i[2])||1;Fe.rx=i[0]/y,Fe.ry=-i[2]/y}let s=jg();for(let y of Gg){let x=y.d.t,M=Math.sign(x-y.t);s&&(M>0&&y.dir<=0?zg(y.d,"open"):M<0&&y.dir>=0&&zg(y.d,"close"),x===0&&y.t>0&&zg(y.d,"shut")),(M||x===0||x===1)&&(y.dir=x===0||x===1?0:M),y.t=x}let r=e.L,a=Math.sign(r.door-Bn.door),c=r.go===null?[...r.q]:[r.go,...r.q];s&&(a>0&&Bn.dir<=0?Hg(r.z,"open"):a<0&&Bn.dir>=0&&Hg(r.z,"close"),r.door===0&&Bn.door>0&&Hg(r.z,"shut"),r.go===null&&Bn.go!==null&&w2(r.z),(c.some(y=>!Bn.want.includes(y))||r.go===null&&Bn.go===null&&r.hold>Bn.hold+.01)&&T2(e.pos[2],e.cab||Math.hypot(Fe.x-Ll,Fe.y-14)<3)),Bn.dir=r.door===0||r.door===1?0:a||Bn.dir,Bn.door=r.door,Bn.go=r.go,Bn.want=c,Bn.hold=r.hold;let o=e.pos;if(qf){let y=Math.hypot(o[0]-qf[0],o[1]-qf[1]),x=e.zone==="out"||e.zone==="roof";if(e.wet)zo=0;else if(y<1.2&&e.ground){zo+=y,y<5e-4*n*60&&(zo=.6);let M=y/Math.max(n,.001)>4.4;zo>(M?1.6:.95)&&(zo=0,s&&E2(e.cab?"metal":x?e.zone==="out"&&o[2]>.07&&o[2]<.16?"grass":"stone":"tile",M,o[2]))}else y>=1.2&&(zo=0)}if(qf=[...o],Xf+=n,!s||Xf<.045)return;n=Xf,Xf=0;let l=P2(e.zone),u=l.open,h=l.cut;if(u<1&&o[2]<2){for(let y of Gg)if(y.t>0&&Math.abs(y.d.c[1]-4.33)<.4&&y.d.c[2]<1){let x=y.t/(1+(Math.hypot(Fe.x-y.d.c[0],Fe.y-y.d.c[1])/2.5)**2);u=Math.max(u,l.open+(.85-l.open)*x),h=Math.max(h,l.cut+9e3*x)}}if(ri(Vt.outGain.gain,u,.18),ri(Yf.frequency,h,.18),ri(Il.gain,l.wet,.2),Ho+=(e.gust-Ho)*(1-Math.exp(-n/.5)),Vt.fountain){let y=Go(ps.jets,2.6,1.1),x=Go(ps.jets,7,1.2);Vt.fountain.set(y[0]*fy+x[0]*dy,y[1]*fy+x[1]*dy,.15),ri(Vt.fountain.f,Pl(14e3-y[2]*450,2500,14e3))}let f=Go(ps.trees,3.4,1.5),d=.22+.95*Ho;Vt.leaves?.set(f[0]*d*.35,f[1]*d*.35,.25);let g=Pl(Fe.z/16,0,1),v=(.1+.34*Ho)*(.55+1.1*g);Vt.wind&&(Vt.wind.set(v*1.6,v*1.6*(.8+.4*Ho),.4),ri(Vt.wind.f,700+2500*Ho+800*g,.5)),Le.currentTime>Vg&&(Vg=Le.currentTime+Tt(7,20),u>.1&&C2());let m=y=>y.filter(x=>Math.abs(x[2]-o[2])<2.4),p=Go(m(ps.racks),1.8,1.5),b=Go(m(ps.hums),1.2,1),S=Go(m(ps.macs),1.1,1.2);Vt.fan.set(p[0]*.2+S[0]*.02,p[1]*.2+S[1]*.02),ri(Vt.hum.gain,Math.max(b[0],b[1])*.03),Vt.air?.set(l.air*.4,l.air*.4,.3);let _=r.go===null?0:Pl(r.v/1.7,0,1),[E]=Kg(Ll,S2,r.z+1.2,e.cab?3:2.6);if(Vt.ride){let y=_?(.12+.5*_)*E*(e.cab?2.2:1.5):0;Vt.ride.set(y,y,.1),ri(Vt.ride.f,e.cab?6e3:420,.1),ri(Vt.ride.speed,.8+.25*_,.1)}}function My(){Tr&&(Tr.setAttribute("aria-pressed",String(!ai)),Tr.setAttribute("aria-label",ai?"Turn the sound on":"Turn the sound off"),Tr.classList.toggle("off",ai))}var py=0,jf=!1,my=()=>ai||jf||document.hidden;function e0(){Le&&(clearTimeout(py),my()?(ri(da.gain,0,.04),py=setTimeout(()=>{my()&&Le.suspend().catch(()=>{})},300)):(Le.resume().catch(()=>{}),ri(da.gain,.9,.08)))}function Nl(){ai=!ai;try{localStorage.setItem("muted",ai?"1":"0")}catch{}!Le&&!ai&&t0(),e0(),My()}function Ul(n){jf!==n&&(jf=n,n||t0(),e0())}function t0(){if(!(ai||jf)){if(!Le)try{y2()}catch(n){console.warn("no sound",n),Le=null;return}Le&&Le.state!=="running"&&!document.hidden&&Le.resume().catch(()=>{})}}function n0(n,e,t){let i=(s,r)=>n.inst.filter(a=>s.test(a[0])).map(a=>[a[2],a[3],a[4]+r]);ps={jets:i(/^jet$/,.8),trees:[...i(/^(tree|o_tree|o_weep)$/,2.6),...i(/^palm$/,5)],hums:i(/^(fridge|snackc?|coffee(art)?|water)$/,1),racks:i(/^rack$/,1),macs:i(/^imac$/,1)},Gg=e.map(s=>({d:s,t:s.t,dir:0})),Tr=t,My(),Tr.onclick=s=>{Nl(),s.detail&&Tr.blur()};for(let s of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(s,r=>{r.composedPath().includes(Tr)||t0()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",e0),addEventListener("keydown",s=>{s.repeat||s.ctrlKey||s.metaKey||s.altKey||/^(SELECT|INPUT)$/.test(s.target.tagName)||(s.key.toLowerCase()==="m"||s.code==="KeyM"&&s.key.charCodeAt(0)>127)&&Nl()}),setTimeout(()=>{Le||(fa??=vy())},400)}var I2=()=>Le&&{ctx:Le,inn:Vo,wet:Il,puff:yt,tone:gt,live:jg,bufs:Er},Ai={log:{},get muted(){return ai},get ctx(){return Le},get master(){return da},get beds(){return Vt},get pieces(){return gy.filter(n=>Er[n]).length}};var _0={};Ts(_0,{DROPS:()=>xd,SUND:()=>u0,WIND:()=>dd,addWater:()=>d0,debug:()=>W2,fountains:()=>gd,gust:()=>Ko,init:()=>x0,materials:()=>f0,plants:()=>m0,rillMat:()=>md,splash:()=>vd,start:()=>b0,tick:()=>v0,time:()=>Ar,wade:()=>p0,waterAt:()=>ya,waterMat:()=>pd,windy:()=>g0});var va=1/60,pa=9.81,Xl=innerWidth<800,u0=new P(-38,44,58).normalize(),Ar={value:0},sd=.86,rd=.51,dd=`
const vec2 WD=vec2(${sd},${rd});
float gustAt(vec2 p,float t){float s=dot(p,WD), c=dot(p,vec2(-WD.y,WD.x)), a=s*.055-t*.36; return smoothstep(-.75,.95,.5*sin(a+.35*sin(c*.045+t*.05))+.3*sin(a*2.3+c*.03+1.7)+.2*sin(a*4.7-c*.06+t*.13+.6));}
`;function Ko(n,e,t=Ar.value){let i=n*sd+e*rd,s=-n*rd+e*sd,r=i*.055-t*.36,a=.5*Math.sin(r+.35*Math.sin(s*.045+t*.05))+.3*Math.sin(r*2.3+s*.03+1.7)+.2*Math.sin(r*4.7-s*.06+t*.13+.6),c=Math.max(0,Math.min(1,(a+.75)/1.7));return c*c*(3-2*c)}var Ey=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
`,s0="vec3(1.35,1.75,2.2)",Ay=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,ln,h0,nd,Xo=!1,Sy=0,Ol=0,ad=new Gi(-1,1,1,-1,0,1),r0=new st(new Mi(2,2));r0.frustumCulled=!1;var wy=(n,e,t)=>{r0.material=n,ln.setRenderTarget(e),t&&ln.clear(),ln.render(r0,ad)},cn=Xl?320:512,_a=24,ms=_a/cn,gs={on:{value:0},tex:{value:null},c:{value:new be(1e4,1e4)}},ma=[],a0,Wl,Hl,Ty,o0,od,cd,ld,ga=0,c0=256,Ry=[],L2=[],D2="varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}";function N2(){let n={type:pn,format:Cn,minFilter:Dt,magFilter:Dt,depthBuffer:!1};ma=[new Ft(cn,cn,n),new Ft(cn,cn,n)],a0=new Ft(cn,cn,{depthBuffer:!1,minFilter:ut,magFilter:ut}),Wl=new kt({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:null},uK:{value:a0.texture},uShift:{value:new be}},vertexShader:D2,fragmentShader:`uniform sampler2D uA,uK; uniform vec2 uShift; varying vec2 vU;
   void main(){ivec2 c=ivec2(gl_FragCoord.xy), s=ivec2(uShift); if(texelFetch(uK,c,0).r<.5){gl_FragColor=vec4(0.);return;}
    vec4 a=texelFetch(uA,clamp(c+s,ivec2(0),ivec2(${cn-1})),0); if(any(notEqual(clamp(c+s,ivec2(0),ivec2(${cn-1})),c+s)))a=vec4(0.);
    float sum=0., f=0.; for(int i=0;i<4;i++){ivec2 d=ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0), n=c+d; bool in_=n.x>=0&&n.y>=0&&n.x<${cn}&&n.y<${cn}&&texelFetch(uK,n,0).r>.5; vec4 b=in_?texelFetch(uA,clamp(n+s,ivec2(0),ivec2(${cn-1})),0):a; sum+=b.r; f+=b.b;}   // the edge of the pool throws waves back
    float v=a.g+(sum-4.*a.r)*${(1.1**2/ms**2*va).toFixed(4)}; v*=.982; vec2 e=min(vU,1.-vU); v*=mix(.86,1.,smoothstep(0.,.06,min(e.x,e.y)));
    float h=(a.r+v*${va.toFixed(6)})*.998; gl_FragColor=vec4(clamp(h,-.25,.25),clamp(v,-4.,4.),min(1.6,mix(a.b,f*.25,.16)*.978),1.);}`});let e=At.w*At.h,t=new pt;t.setAttribute("position",new rt(new Float32Array(e*3),3));let i={transparent:!0,depthTest:!1,depthWrite:!1,blending:Po,blendSrc:br,blendDst:br,blendEquation:Gs},s="varying vec3 vI; void main(){vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.)discard; float k=(1.-r)*(1.-r), m=k*(1.-4.*r); gl_FragColor=vec4(vI.x*m,vI.y*m,vI.z*k,0.);}";Hl=new kt({...i,uniforms:{uP0:{value:null},uP1:{value:null},uV0:{value:null},uJ:{value:At.J},uC:gs.c},vertexShader:`uniform sampler2D uP0,uP1,uV0,uJ; uniform vec2 uC; varying vec3 vI;
   void main(){ivec2 c=ivec2(gl_VertexID%${At.w},gl_VertexID/${At.w}); vec4 a=texelFetch(uP0,c,0), b=texelFetch(uP1,c,0), v=texelFetch(uV0,c,0), j=texelFetch(uJ,c,0); vec2 p=(j.xy+a.xz-uC)/${(_a/2).toFixed(1)}; vI=vec3(0.); gl_PointSize=1.;
    if(b.w<a.w&&a.y<.25&&max(abs(p.x),abs(p.y))<1.){float e=clamp(length(v.xyz)/5.,.1,1.3)*(v.w>.5?.35:1.); float f=fract(a.w*97.+v.x*31.); vI=vec3(0.,-.62*e/(.6+f),.022*e); gl_PointSize=${(.36/ms).toFixed(2)}*(.45+.75*f); gl_Position=vec4(p,0.,1.);} else gl_Position=vec4(3.,3.,0.,1.);}`,fragmentShader:s}),o0=new as(t,Hl),o0.frustumCulled=!1;let r=new pt;cd=new rt(new Float32Array(c0*3),3),ld=new rt(new Float32Array(c0*3),3),r.setAttribute("position",cd),r.setAttribute("aI",ld),Ty=new kt({...i,uniforms:{uC:gs.c},vertexShader:`attribute vec3 aI; uniform vec2 uC; varying vec3 vI; void main(){vI=aI; gl_PointSize=position.z*${(2/ms).toFixed(2)}; gl_Position=vec4((position.xy-uC)/${(_a/2).toFixed(1)},0.,1.);}`,fragmentShader:s}),od=new as(r,Ty),od.frustumCulled=!1}function ba(n,e,t,i,s,r=0){ga>=c0||(cd.setXYZ(ga,n,e,t),ld.setXYZ(ga,i,s,r),ga++)}var F2=new kt({side:mt,depthTest:!1,depthWrite:!1,uniforms:{uC:gs.c},vertexShader:`uniform vec2 uC; void main(){vec3 w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=vec4((w.xz-uC)/${(_a/2).toFixed(1)},0.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),Cy=new dr,kl=new P;function U2(){nd.getWorldDirection(kl);let n=Math.hypot(kl.x,kl.z)||1,e=nd.position.x+kl.x/n*6,t=nd.position.z+kl.z/n*6,i=gs.c.value;if(Wl.uniforms.uShift.value.set(0,0),Math.hypot(e-i.x,t-i.y)<2.5)return;let s=Math.round(e/ms)*ms,r=Math.round(t/ms)*ms;Wl.uniforms.uShift.value.set(Math.max(-9999,Math.min(9999,Math.round((s-i.x)/ms))),Math.max(-9999,Math.min(9999,Math.round((r-i.y)/ms)))),i.set(s,r),ln.setRenderTarget(a0),ln.clear(),ln.render(Cy,ad)}var ud=24,Py=()=>({value:Array.from({length:ud},()=>new qe(0,0,0,0))}),Iy=Py(),Ly=Py(),pd,md;function f0(n){let e={uOn:n.on,uM:n.mat,uR:n.tex,uT:Ar,uS:{value:u0},uSim:gs.tex,uSimOn:gs.on,uC:gs.c},t=i=>new kt({uniforms:{...e,uJ:i},vertexShader:"varying vec3 vW; void main(){vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW; uniform float uOn,uT,uSimOn; uniform mat4 uM; uniform sampler2D uR,uSim; uniform vec3 uS; uniform vec2 uC; uniform vec4 uJ[${ud}];
  ${dd}${Ey}
  // slope of the surface: small wind waves, each layer turned and moving on its own. layers that are too fine to see from here become roughness
  vec2 waves(vec2 p,float px,float g0,out float rough){vec2 g=vec2(0.); rough=0.; float k=1.9,a=.052; mat2 m=mat2(.8,.6,-.6,.8); vec2 q=p; mat2 M=mat2(1.); for(int i=0;i<5;i++){float fi=float(i), w=1.-smoothstep(.12,.5,px*k); if(w>0.){vec3 n=nd(q*k+vec2(uT*(.75+.30*fi),uT*.27*(fi+1.))*(mod(fi,2.)<.5?-1.:1.)); g+=(n.yz*M)*a*w;} rough+=a*a*(1.-w*w); q=m*q; M=m*M; k*=2.05; a*=1.02;} float s=.45+.95*g0; rough*=s*s; return g*s;}
  float tile(vec2 p){vec2 f=abs(fract(p*3.3)-.5); float w=fwidth(p.x)*3.3+fwidth(p.y)*3.3; return 1.-smoothstep(.478-w,.478+w,max(f.x,f.y))*clamp(1.-w*2.,0.,1.);}
  float caus(vec2 p){vec2 w=vec2(nd(p*1.7+uT*.2).x,nd(p*1.7-uT*.23+9.).x)*.9; float a=nd(p*3.6+w+uT*.45).x*.7+nd(p*7.1-w).x*.3, b=nd(p*4.3-w-uT*.4+7.).x*.7+nd(p*8.3+w+3.).x*.3; return pow(1.-abs(a-b)*1.5,5.);}
  float wt(vec2 p){vec2 e=abs(p-uC)/${_a.toFixed(1)}; return uSimOn*smoothstep(.49,.40,max(e.x,e.y));}
  vec4 sim(vec2 p){return texture2D(uSim,(p-uC)/${_a.toFixed(1)}+.5);}
  void main(){vec3 V=normalize(cameraPosition-vW); float d=length(cameraPosition-vW); vec2 p=vW.xz; float px=d*.0016/max(V.y,.06), g0=gustAt(p,uT), rough; vec2 g=waves(p,px,g0,rough); float foam=0., lens=0.;
   float near=wt(p); if(near>0.){float e=max(${ms.toFixed(4)},px*.7); vec4 s0=sim(p); float a=sim(p+vec2(e,0.)).r,b=sim(p-vec2(e,0.)).r,c=sim(p+vec2(0.,e)).r,f=sim(p-vec2(0.,e)).r; g+=vec2(a-b,c-f)/(2.*e)*near; foam=s0.b*near; lens=(4.*s0.r-a-b-c-f)/(e*e)*near;}
   // fountains outside the square: rings from a formula, uneven like the real ones
   if(near<1.)for(int i=0;i<${ud};i++){vec4 j=uJ[i]; if(j.w<.01)continue; vec2 o=p-j.xy; float q=length(o); if(q>6.)continue; vec2 n=o/max(q,.001); float u=nd(p*1.9+j.z+uT*.6).x, A=.16*(1.-near)*min(1.,j.w)*exp(-q*.75)*smoothstep(.05,.5,q)*(.3+1.2*u); g+=n*A*(cos(q*17.-uT*13.+j.z+u*5.)+.6*cos(q*9.-uT*8.+u*4.)); foam=max(foam,(1.-near)*min(1.,j.w)*exp(-q*q/(.10+.12*j.w))*.9);}
   vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(V,N),.02), sg=sqrt(rough); vec3 r=reflect(-V,N); r.y=abs(r.y)+sg*.7;
   vec3 c=mix(${s0},vec3(.13,.36,1.15),pow(clamp(r.y,0.,1.),.6)); if(uOn>.5){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w, k=N.xz*vec2(.20,.42)*(1.+4./(1.+d*.2)); u=clamp(u+k+vec2(0.,sg*.10),.002,.998); c=mix(c,textureLod(uR,u,clamp(sg*18.,0.,3.)).rgb,.86);}
   float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
   // the floor, seen through moving water. waves gather the sunlight into bright lines
   vec3 t=refract(-V,N,.752); float dep=.40/max(-t.y,.2); vec2 fl=p+t.xz*dep; float w=tile(fl); vec3 bed=mix(vec3(.030,.075,.10),mix(vec3(.030,.125,.215),vec3(.048,.170,.275),h1(floor(fl*3.3))),w); bed*=.58+.55*caus(fl)+clamp(lens*.035,-.3,1.3); vec3 ab=exp(-vec3(1.6,.55,.30)*dep*1.35); vec3 deep=bed*ab*1.6+vec3(.006,.030,.055);
   c=mix(deep,c,clamp(F,0.,1.)); vec3 H=normalize(V+uS); float nh=max(dot(N,H),0.), sh=mix(900.,120.,clamp(sg*9.,0.,1.)); c+=vec3(9.,8.3,7.2)*pow(nh,sh)*(.2+F*3.)*2.*sh/900.+vec3(1.,.93,.8)*pow(nh,90.)*.07;
   // foam is made of bubbles: thick foam covers, thin foam breaks up into lace
   if(foam>.01){float b=nd(p*13.+g*.5+uT*.15).x*.55+nd(p*31.-uT*.2).x*.45, m1=smoothstep(b*1.1,b*1.1+.55,min(foam,.95)); c=mix(c,vec3(1.35,1.55,1.70)*(.62+.40*max(0.,dot(N,uS)))*(.72+.5*b),clamp(m1*.85+foam*.16,0.,.84));}
   float fg=smoothstep(150.,560.,d); c=mix(c,${s0},fg); gl_FragColor=vec4(c,1.);${Ay}}`});pd=t(Iy),md=t(Ly)}function d0(n,e){L2.push(n);let t=n.geometry.attributes.position,i=n.geometry.index,s=new P,r=c=>(s.fromBufferAttribute(t,i?i.getX(c):c).applyMatrix4(n.matrixWorld),[s.x,s.z]);for(let c=0,o=i?i.count:t.count;c<o;c+=3)Ry.push([r(c),r(c+1),r(c+2),e]);let a=new st(n.geometry,F2);a.matrixAutoUpdate=!1,a.matrix.copy(n.matrixWorld),a.frustumCulled=!1,Cy.add(a)}function ya(n,e){for(let[t,i,s,r]of Ry){let a=(u,h)=>(h[0]-u[0])*(e-u[1])-(h[1]-u[1])*(n-u[0]),c=a(t,i),o=a(i,s),l=a(s,t);if(c>=0&&o>=0&&l>=0||c<=0&&o<=0&&l<=0)return r}return null}var At={w:192,h:1,n:0,J:null,K:null},hd=[],ql=[],l0,Bl;function gd(n,e,t,i,s,r){let a=e==="rill"?Ly:Iy;n.slice(0,ud).forEach((c,o)=>{let l=t+i*((o*.618+.13)%1);a.value[o].set(c[2],-c[3],o*2.1,l),hd.push({x:c[2],z:-c[3],y:c[4],h:l,n:s,nozzle:r,seed:o*2.1+(e==="rill"?50:0)})})}var xd=Xl?450:1300,O2=`
uniform sampler2D uP,uV,uJ,uK; uniform float uT; uniform vec4 uMe; uniform float uDt;
layout(location=0) out highp vec4 oP; layout(location=1) out highp vec4 oV;
${dd}
vec4 rnd(vec2 p,float t){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099)+fract(t*vec4(.731,.417,.913,.559))); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx);}
void main(){ivec2 c=ivec2(gl_FragCoord.xy); vec4 P=texelFetch(uP,c,0), V=texelFetch(uV,c,0), J=texelFetch(uJ,c,0), K=texelFetch(uK,c,0);
 if(J.z<.01){oP=vec4(0.);oV=vec4(0.);return;}
 float dt=uDt, h=J.z; bool mist=K.y>.95, core=K.y<.66; vec4 r=rnd(gl_FragCoord.xy,uT); vec4 r2=rnd(gl_FragCoord.yx+71.,uT*1.37+3.);
 // air: big drops hardly notice it, the closed column shields itself on the way up, mist goes where the wind goes
 float gu=gustAt(J.xy,uT); vec3 air=vec3(WD.x,0.,WD.y)*(.35+2.6*gu)*(.35+.4*clamp(P.y,0.,1.6)); vec3 q=V.xyz-air; float k=mist?2.4:core?(V.y>0.?.018:.10):mix(.07,.17,K.z); V.xyz-=(vec3(0.,${pa},0.)*(mist?.45:1.)+k*length(q)*q)*dt; vec3 at=P.xyz+V.xyz*dt; float age=P.w+dt;
 // you stand in the way: drops bounce off
 vec2 o=J.xy+at.xz-uMe.xz; float y=K.w+at.y-uMe.y, l=length(o); if(l<.30&&y>0.&&y<1.75&&uMe.w>.5){vec2 n=o/max(l,.01); at.xz+=n*(.31-l); float in_=dot(V.xz,n); V.xz+=n*(max(0.,-in_)*1.4+.5*r.x); V.y*=.55; V.xz+=(r.yz-.5)*.8;}
 bool down=at.y<0.&&V.y<0., gone=mist&&age>.8+1.3*K.z;
 if(!down&&!gone){oP=vec4(at,age);oV=V;return;}
 if(down&&!mist&&V.w<.5&&r.x<.38){   // a drop that lands throws up a few small ones
  float a=6.2832*r.y, s=.15+.75*r.z*r.z, e=min(1.,length(V.xyz)/5.); oV=vec4(cos(a)*s,(.5+1.7*r.w)*e,sin(a)*s,1.); oP=vec4(at.x,.004,at.z,0.); return;}
 // a new drop leaves the nozzle. the pressure is never quite steady, and drops that leave together share the same push
 float v0=sqrt(${(2*pa).toFixed(2)}*h)*(1.+.035*h), tt=uT-dt*r.w, z=J.w, pu=1.+.055*sin(tt*3.1+z*3.)+.045*sin(tt*7.7+z)+.035*sin(tt*19.+z*5.); vec2 sway=vec2(sin(tt*6.3+z)+.6*sin(tt*13.7+z*2.),cos(tt*5.6+z*2.)+.6*sin(tt*16.1+z))*.0085;
 float a=6.2832*r.x, sp=core?.030*sqrt(-log(max(r.y,.02))):.03+.105*r.y*r.y; float v=v0*pu*(core?mix(.70,1.,pow(r2.x,.55)):mix(.72,1.05,r2.x)); if(mist){v*=.8;sp=.05+.07*r.y;}
 oV=vec4((cos(a)*sp+sway.x)*v0,v,(sin(a)*sp+sway.y)*v0,0.); vec2 at0=vec2(cos(a),sin(a))*r2.y*.016*min(1.,h+.3); oP=vec4(vec3(at0.x,K.x,at0.y)+oV.xyz*dt*r.w,dt*r.w*.5);}`;function k2(){let n=hd.reduce((f,d)=>f+d.n,0);At.n=n,At.h=Math.ceil(n/At.w);let e=At.w*At.h,t=new Float32Array(e*4),i=new Float32Array(e*4),s=new Float32Array(e*4),r=new Float32Array(e*4),a=1,c=0,o=()=>(a=a*16807%2147483647)/2147483647;for(let f of hd)for(let d=0;d<f.n;d++,c++){t.set([f.x,f.z,f.h,f.seed],c*4),i.set([f.nozzle,o(),o(),f.y],c*4);let g=Math.sqrt(2*pa*f.h)*(.7+.3*o()),v=o()*2*g/pa;s.set([(o()-.5)*.1*v,Math.max(.01,g*v-pa/2*v*v),(o()-.5)*.1*v,v],c*4),r.set([0,g-pa*v,0,0],c*4)}let l=f=>{let d=new ss(f,At.w,At.h,Cn,dn);return d.needsUpdate=!0,d};At.J=l(t),At.K=l(i);let u={count:2,type:ln.extensions.has("EXT_color_buffer_float")?dn:pn,format:Cn,minFilter:ut,magFilter:ut,depthBuffer:!1};ql=[new Ft(At.w,At.h,u),new Ft(At.w,At.h,u)],l0=new kt({glslVersion:vl,depthTest:!1,depthWrite:!1,uniforms:{uP:{value:l(s)},uV:{value:l(r)},uJ:{value:At.J},uK:{value:At.K},uT:{value:0},uDt:{value:va},uMe:{value:new qe}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:O2});let h=new To;h.setAttribute("position",new rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),h.setIndex([0,1,2,0,2,3]),h.instanceCount=n,Bl=new st(h,new kt({transparent:!0,depthWrite:!1,side:mt,uniforms:{uP:{value:null},uV:{value:null},uJ:{value:At.J},uK:{value:At.K},uLate:{value:0},uS:{value:u0}},vertexShader:`uniform sampler2D uP,uV,uJ,uK; uniform float uLate; uniform vec3 uS; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){ivec2 c=ivec2(gl_InstanceID%${At.w},gl_InstanceID/${At.w}); vec4 P=texelFetch(uP,c,0),V=texelFetch(uV,c,0),J=texelFetch(uJ,c,0),K=texelFetch(uK,c,0); bool mist=K.y>.95, core=K.y<.66, bit=V.w>.5; float h=J.z, age=P.w;
    vec3 rel=P.xyz+V.xyz*uLate; rel.y=max(rel.y,.003); vec3 w=vec3(J.x,K.w,J.y)+rel; vec4 mv=viewMatrix*vec4(w,1.); vec3 vv=(viewMatrix*vec4(V.xyz,0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x);
    float big=min(1.,.30+h*.45), s, len, a; vK=bit?0.:core?1.:mist?2.:0.;
    if(mist){s=(.09+.20*age)*big*(.6+.8*K.z); len=1.; a=.055*smoothstep(0.,.12,age)*(1.-smoothstep(.5,.8+1.3*K.z,age));}
    else if(core&&!bit){float up=clamp(rel.y/h,0.,1.); s=mix(.020,.050,smoothstep(0.,.5,up))*big*(.55+.9*K.z); if(V.y<0.)s*=.72; len=1.+min(sl*.017/s,5.); a=V.y>0.?.62:.50;}
    else {s=(bit?mix(.0035,.008,K.z):mix(.005,.0125,K.z*K.z))*(.55+.45*big); len=1.+min(sl*.010/s,7.); a=.92;}
    float px=-mv.z*.00085; if(s<px){a*=max(.25,s/px); s=px;} a*=smoothstep(.12,.5,-mv.z);
    mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vB=K.z; vA=a; vD=-mv.z; vL=.5+.5*dot(normalize(rel.xz+vec2(.0001)),normalize(uS.xz))*smoothstep(0.,.03,length(rel.xz)); gl_Position=projectionMatrix*mv;}`,fragmentShader:Dy})),Bl.frustumCulled=!1,Bl.renderOrder=3,h0.add(Bl)}var Dy=`varying vec2 vU; varying float vA,vK,vB,vD,vL; ${Ey}
 void main(){float r=dot(vU,vU); if(r>1.)discard; float a; vec3 c;
  if(vK>1.5){a=vA*(1.-r)*(1.-r); c=vec3(1.5,1.68,1.85);}
  else if(vK>.5){float n=nd(vU*vec2(1.7,2.3)+vB*91.).x; a=vA*smoothstep(1.05,.25,r+(n-.5)*1.1); c=mix(vec3(.60,.80,1.02),vec3(1.95,1.95,1.93),smoothstep(.1,.95,vL*.62+n*.45+vU.y*.08));}
  else {a=vA*smoothstep(1.,.45,r); float g=length(vU-vec2(-.3,.35)); c=mix(vec3(1.25,1.45,1.65),vec3(.50,.72,.95),smoothstep(.75,.0,r)*.75)+vec3(2.6,2.5,2.3)*smoothstep(.42,.05,g);}
  c=mix(c,${s0},smoothstep(150.,560.,vD)); gl_FragColor=vec4(c,a);${Ay}}`,fd=Xl?900:2200,bd=Array.from({length:fd},()=>({t:9,life:0})),i0=0,Gl,Vl,xa,Ny=new qe(0,-99,0,0);function B2(){let n=new To;n.setAttribute("position",new rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),Gl=new yi(new Float32Array(fd*4),4),Vl=new yi(new Float32Array(fd*4),4);for(let e of[Gl,Vl])e.setUsage(bl);n.setAttribute("aP",Gl),n.setAttribute("aV",Vl),n.instanceCount=0,xa=new st(n,new kt({transparent:!0,depthWrite:!1,side:mt,vertexShader:`attribute vec4 aP,aV; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec3 vv=(viewMatrix*vec4(aV.xyz,0.)).xyz; float sl=length(vv.xy), s=aP.w, k=floor(aV.w), a=fract(aV.w); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x); float px=-mv.z*.00085; if(s<px){a*=max(.3,s/px);s=px;} a*=k<.5?smoothstep(.10,.55,-mv.z):smoothstep(.45,1.5,-mv.z); float len=k>1.5?1.:1.+min(sl*(k>.5?.016:.012)/s,8.); mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vA=a; vK=k; vB=fract(aP.w*977.); vL=.65; vD=-mv.z; gl_Position=projectionMatrix*mv;}`,fragmentShader:Dy})),xa.frustumCulled=!1,xa.renderOrder=3,h0.add(xa)}var xt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);function id(n,e,t,i,s,r,a,c,o=0){let l=bd[i0];i0=(i0+1)%fd,Object.assign(l,{x:n,y:e,z:t,vx:i,vy:s,vz:r,s:a,kind:c,t:-o,life:c===2?xt(.5,1.1):3,wy:ya(n,t)??-.02})}function vd(n,e,t,i,s=0,r=0){let a=Math.min(1,i/5),c=Math.round((Xl?.45:1)*(60+1150*a)),o=xt(6.28),l=.26+.1*a;ba(n,t,.7,-.15*a-.02,-2.2*a,.35+.6*a);for(let u=0;u<10;u++){let h=u*.628+o;ba(n+Math.cos(h)*.5,t+Math.sin(h)*.5,.22,.045*a,.5*a,.5*a)}zl.push([.17,()=>ba(n,t,.5,.07*a,2.9*a,.6*a)]);for(let u=0;u<c;u++){let h=xt(6.283),f=1+.45*Math.cos(h*7+o)+.25*Math.cos(h*12+o*2),d=xt(),g=(1.1+4.3*a)*(.22+.78*d*d**.4)*(.6+.4*f),v=(.5+1.5*a)*(.35+.75*xt())*(1.1-.35*d),m=l*xt(.75,1.2),p=u%2&&d<.8&&a>.12?1:0;id(n+Math.cos(h)*m,e+.01,t+Math.sin(h)*m,Math.cos(h)*v+s*.35,g*(p?.85:1),Math.sin(h)*v+r*.35,p?xt(.005,.018):.0014+.004*Math.random()**2.5,p,xt(.1))}for(let u=0;u<c*.22;u++){let h=xt(6.283),f=xt(.09);id(n+Math.cos(h)*f,e+.02,t+Math.sin(h)*f,xt(-.35,.35)+s*.2,xt(1.2,2.2+3*a),xt(-.35,.35)+r*.2,u%2?xt(.002,.006):xt(.012,.034),u%2?0:1,xt(.17,.28))}for(let u=0;u<46*a;u++){let h=xt(6.283);id(n+Math.cos(h)*.3,e+.1,t+Math.sin(h)*.3,Math.cos(h)*xt(.3,1),xt(.8,2.6),Math.sin(h)*xt(.3,1),xt(.1,.26),2,xt(.12))}}var zl=[],ed=0,td=1;function p0(n,e,t,i,s,r){let a=Math.hypot(s,r);if(a<.15)return ed=.3,!1;let c=Math.min(1,a/2.2),o=s/a,l=r/a;for(let f of[-1,1])ba(e+o*.24-l*f*.13,i+l*.24+o*f*.13,.17,0,1.9*c*n*60*.1,.035*c),ba(e-o*.18-l*f*.12,i-l*.18+o*f*.12,.16,0,-1.7*c*n*60*.1,.02*c);if(ed+=a*n,ed<.62)return!1;ed=0,td=-td;let u=e+o*.3-l*td*.13,h=i+l*.3+o*td*.13;ba(u,h,.24,-.012,-.5*c,.35*c);for(let f=0;f<(Xl?20:48)*c;f++){let d=xt(6.283),g=xt(.3,1);id(u+Math.cos(d)*.1,t+.01,h+Math.sin(d)*.1,Math.cos(d)*g*.8+o*g*1.3*c,xt(.5,1.9)*c,Math.sin(d)*g*.8+l*g*1.3*c,f%4?xt(.0018,.0055):xt(.008,.02),f%4?0:1,xt(.05))}return!0}function z2(n){for(let e=zl.length-1;e>=0;e--)(zl[e][0]-=n)<=0&&(zl[e][1](),zl.splice(e,1));for(let e of bd){if(e.t>=e.life||(e.t+=n,e.t<0))continue;let t=.35+2.6*Ko(e.x,e.z),i=e.kind===2?2.2:e.kind?.05:.11,s=e.vx-sd*t*.6,r=e.vz-rd*t*.6,a=Math.hypot(s,e.vy,r)*i;e.vx-=s*a*n,e.vy-=(pa*(e.kind===2?.35:1)+e.vy*a)*n,e.vz-=r*a*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<e.wy&&e.vy<0&&(ya(e.x,e.z)!==null&&e.kind!==2&&ba(e.x,e.z,e.kind?.1:.07,0,e.kind?-.45:-.28,e.kind?.16:.05),e.life=0)}}function H2(n){let e=0;for(let t of bd)t.t>=t.life||t.t<0||(Gl.setXYZW(e,t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n,t.kind===2?t.s*(1+t.t*1.5):t.s),Vl.setXYZW(e,t.vx,t.vy,t.vz,t.kind+(t.kind===2?.12*(1-t.t/t.life):t.kind?.62:.85)),e++);xa.geometry.instanceCount=e,xa.visible=e>0,e&&(Gl.needsUpdate=Vl.needsUpdate=!0)}var Fy={palm:[6.6,.34,.34,.3,0,2],tree:[2.9,.085,.85,.055,.34,0],o_tree:[6.2,.2,.46,.15,.36,0],o_weep:[5.6,.17,.42,.13,.2,1],o_orch:[2.8,.08,.8,.06,.34,0],o_shrub:[.75,.035,1.3,.02,.3,0],o_bush:[.95,.03,1.2,.018,.28,0],o_bushf:[.8,.03,1.2,.018,.28,0],o_bushg:[1.5,.05,1,.025,.28,0],o_thuja:[1,.035,1.5,.01,.16,0]},m0=Object.keys(Fy),G2=`${dd}
uniform float uT; uniform vec4 uTree; uniform vec2 uLeaf;
#ifdef USE_CARD
attribute vec4 aCard;
#endif
// moves a point of the plant and turns its normal. n is only used for the light
void sway(inout vec3 p,inout vec3 n){
 mat3 I=mat3(1.); vec3 o=vec3(0.); float sc=1.;
 #ifdef USE_INSTANCING
  I=mat3(instanceMatrix); o=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz; sc=length(I[0]); I/=sc;
 #endif
 vec3 to=vec3(WD.x,0.,WD.y)*I, side=vec3(-WD.y,0.,WD.x)*I;   // the wind as this plant sees it
 float ph=fract(sin(dot(o.xz,vec2(12.99,78.23)))*437.58)*6.2832, g=gustAt(o.xz,uT), g1=gustAt(o.xz,uT-.7), H=uTree.x, w0=6.2832*uTree.z/sqrt(max(sc,.3));
 vec3 q=p; float fl=0.;
 #ifdef USE_CARD
  // a twig turns as one piece round its middle. gusts make it shake, and every twig has its own rhythm
  vec3 c=aCard.xyz; float rn=aCard.w, w=uT*(5.5+5.*rn), e=(.18+.95*g*g)*uLeaf.x; vec3 r=p-c, ax=normalize(side+to*(rn-.5)*1.4), ay=vec3(0.,1.,0.);
  float t1=e*(sin(w+rn*40.)+.45*sin(w*2.3+rn*17.)+.35), t2=e*.8*sin(w*.77+rn*63.); r+=cross(ax,r)*t1+cross(ay,r)*t2; n=normalize(n+cross(ax,n)*t1*1.3+cross(ay,n)*t2);
  if(uLeaf.y>.5&&uLeaf.y<1.5){float lo=clamp((c.y+1.-p.y)*.5,0.,1.); float s=lo*lo*(.10+.55*g+.16*(.3+g)*sin(uT*2.1+dot(c.xz,vec2(1.3,.9))+ph)+.05*sin(uT*4.7+rn*9.)); r+=to*s+side*lo*lo*.10*(.3+g)*sin(uT*1.7+c.x*2.+ph); r.y+=s*s*.35;}
  q=c; fl=1.;
 #endif
 // branches: neighbours move together, the trunk does not. bark and leaves use the same rule, so they stay attached
 float out_=smoothstep(.12,.55,length(q.xz)/(H*.32))*smoothstep(.25,.6,q.y/H), y=clamp(q.y/H,0.,1.15); vec3 d=vec3(0.);
 if(uLeaf.y<1.5){float b=dot(q,vec3(1.7,1.1,1.3))+ph; d+=uTree.w*out_*(.25+.95*g)*(to*(sin(uT*w0*.55+b)+.4*sin(uT*w0*.97+b*1.9))+side*.6*sin(uT*w0*.46+b*1.4)+vec3(0.,.55,0.)*sin(uT*w0*.63+b*1.2));}
 else {vec3 f=q-vec3(0.,H-.1,0.); float l=length(f.xz), a=smoothstep(H-1.6,H-.5,q.y); vec3 u=f/max(length(f),.05); float b=dot(u,vec3(4.1,2.7,3.6))+ph, m=l*l*a;   // a fan leaf is a spring: soft at the tip, stiff at the trunk
  d+=uTree.w*m*((.15+.85*g)*(to*(.55+.45*sin(uT*2.6+b))+side*.35*sin(uT*2.1+b*1.7))+vec3(0.,1.,0.)*(.10+.5*g)*(sin(uT*3.1+b*1.3)*.55+.25*sin(uT*6.7+b*2.9))-vec3(0.,.35*g1,0.));
  d+=.030*g*l*l*a*sin(uT*17.+q.x*9.+q.z*7.+b)*(u*.2+vec3(0.,1.,0.)); n=normalize(n+d*.5);}
 // the whole plant leans away from the wind and swings back
 float lean=uTree.y*y*y*(.50*g1+.30*g+.05+(.10+.30*g)*sin(uT*w0+ph)), s2=uTree.y*y*y*(.06+.20*g)*sin(uT*w0*.87+ph*1.7); d+=to*lean+side*s2; d.y-=(lean*lean+s2*s2)/(H*1.2);
 #ifdef USE_CARD
  p=c+r+d;
 #else
  p+=d;
 #endif
}`;function V2(n){let e=n.index,t=n.attributes.position,i=t.count,s=new Int32Array(i).map((o,l)=>l),r=o=>{for(;s[o]!==o;)o=s[o]=s[s[o]];return o};for(let o=0;o<e.count;o+=3){let l=r(e.getX(o));s[r(e.getX(o+1))]=l,s[r(e.getX(o+2))]=l}let a=new Float32Array(i*4),c=new Float32Array(i*4);for(let o=0;o<i;o++){let l=r(o)*4;a[l]+=t.getX(o),a[l+1]+=t.getY(o),a[l+2]+=t.getZ(o),a[l+3]++}for(let o=0;o<i;o++){let l=r(o)*4,u=a[l+3],h=Math.sin((a[l]*12.99+a[l+1]*78.23+a[l+2]*37.72)/u)*43758.5;c.set([a[l]/u,a[l+1]/u,a[l+2]/u,h-Math.floor(h)],o*4)}n.setAttribute("aCard",new rt(c,4))}function g0(n,e){let t=Fy[e.replace("~lo","")];if(!t)return;let i=n.material,s=i.clone(),r=i.onBeforeCompile,a=i.customProgramCacheKey(),c=t[5]!==2&&/^img:o_(leaf|shade|weep|flora)/.test(i.name);c&&V2(n.geometry),c&&(s.defines={...s.defines,USE_CARD:""});let o={value:new qe(...t)},l={value:new be(t[4],t[5])};s.onBeforeCompile=(u,h)=>{r.call(s,u,h),Object.assign(u.uniforms,{uT:Ar,uTree:o,uLeaf:l}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+G2).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 swayed=position; sway(swayed,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=swayed;")},s.customProgramCacheKey=()=>a+"wind"+(c?1:0),n.material=s}function x0(n,e,t){ln=n,h0=e,nd=t}function b0(){if(B2(),Xo=hd.length>0&&(ln.extensions.has("EXT_color_buffer_float")||ln.extensions.has("EXT_color_buffer_half_float")),Xo&&(k2(),N2(),gs.on.value=1),Ar.value=1,Xo)for(let n=0;n<70;n++)Uy()}function Uy(){let n=ln.autoClear,e=ln.getRenderTarget();if(ln.autoClear=!1,Ar.value=(Ar.value+va)%7200,Xo){let t=l0.uniforms,[i,s]=ql;t.uT.value=Ar.value,t.uMe.value.copy(Ny),wy(l0,s),Hl.uniforms.uP0.value=t.uP.value,Hl.uniforms.uV0.value=t.uV.value,t.uP.value=s.textures[0],t.uV.value=s.textures[1],Hl.uniforms.uP1.value=s.textures[0],ql=[s,i],U2(),Wl.uniforms.uA.value=ma[0].texture,wy(Wl,ma[1]),ma.reverse(),ln.setRenderTarget(ma[0]),ln.render(o0,ad),ga&&(od.geometry.setDrawRange(0,ga),cd.needsUpdate=ld.needsUpdate=!0,ln.render(od,ad))}ga=0,z2(va),ln.setRenderTarget(e),ln.autoClear=n}function v0(n,e,t,i){let s=Math.min(.07,Math.max(0,n-Sy));Sy=n,Ny.set(e,t,i,1),Ol+=s;let r=0;for(;Ol>=va&&r++<5;)Ol-=va,Uy();if(Xo){gs.tex.value=ma[0].texture;let a=Bl.material.uniforms;a.uP.value=ql[0].textures[0],a.uV.value=ql[0].textures[1],a.uLate.value=Ol}xa&&H2(Ol)}var W2={get ok(){return Xo},get drops(){return At.n},get bits(){return bd.filter(n=>n.t<n.life).length},read(){let n=new Float32Array(cn*cn*4),e=new Uint16Array(cn*cn*4);ln.readRenderTargetPixels(ma[0],0,0,cn,cn,e);for(let t=0;t<e.length;t++)n[t]=sl.fromHalfFloat(e[t]);return n},SIM:cn,SIZE:_a,centre:gs.c.value};var E0={};Ts(E0,{again:()=>T0,debug:()=>K2,init:()=>M0,paint:()=>S0,reach:()=>Md,show:()=>w0});var xs=48,q2=640,_d={x0:-8.5,x1:48.5,y0:-4,y1:22},zy=[0,2.75,5.3,8.55,11.8,-3.5],wa=new Map,Rr=new Gi,y0="#24303a",X2=new Xt({color:y0,side:rn,toneMapped:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-400}),jn=null,Hy,Sa,Gy=[0,0,0],yd=0,Ma=0,Oy="",ky=0;function M0(n){jn=n,Sa=jn.canvas,Hy=Sa.getContext("2d")}var Vy=n=>{let e=0;return n<-1.2?5:(zy.forEach((t,i)=>{i<5&&n>t-1.2&&(e=i)}),e)};function By(n,e,t,i,s,r,a,c,o){let{R:l,sc:u}=jn,h=l.getDrawingBufferSize(new be),f=l.getPixelRatio(),d=Math.min((i-e)/(s-t)*q2*(o?1.1:1),h.x),g=Math.floor(Math.min(d,h.y*(i-e)/(s-t))),v=Math.floor(g*(s-t)/(i-e));Object.assign(Rr,{left:-(i-e)/2,right:(i-e)/2,top:(s-t)/2,bottom:-(s-t)/2,near:a,far:c}),Rr.position.set((e+i)/2,r,-(t+s)/2),Rr.rotation.set(-Math.PI/2,0,0),Rr.updateProjectionMatrix(),Rr.updateMatrixWorld();let{near:m,far:p}=u.fog,b=l.toneMappingExposure,S=jn.U.on.value,_=l.autoClear,E=l.getClearColor(new Me),y=jn.sky;u.fog.near=1e7,u.fog.far=2e7,jn.U.on.value=0,y.visible=!1,l.toneMappingExposure=o?1.25:.8,l.setClearColor(y0),jn.lod(!1,Rr),l.setViewport(0,0,g/f,v/f),l.setScissor(0,0,g/f,v/f),l.setScissorTest(!0),l.clear(),l.autoClear=!1,l.render(u,Rr),o&&(u.overrideMaterial=X2,l.render(u,Rr),u.overrideMaterial=null);let x=document.createElement("canvas");x.width=g,x.height=v,x.getContext("2d").drawImage(l.domElement,0,l.domElement.height-v,g,v,0,0,g,v),l.setScissorTest(!1),l.setViewport(0,0,h.x/f,h.y/f),l.autoClear=_,l.setClearColor(E),l.toneMappingExposure=b,y.visible=!0,jn.U.on.value=S,u.fog.near=m,u.fog.far=p,wa.set(n,{c:x,x0:e,y0:t,x1:i,y1:s})}function S0(){if(!jn)return;let[n,e,t]=Gy,i=jn.outside();if(yd--,!i){let o=Vy(t),l="f"+o;wa.has(l)||(By(l,_d.x0,_d.y0,_d.x1,_d.y1,zy[o]+2.15,.01,o===1?5.2:2.6,!0),yd=20);return}let s=null,r=46,a=Math.floor(n/xs),c=Math.floor(e/xs);for(let o=a-1;o<=a+1;o++)for(let l=c-1;l<=c+1;l++){if(wa.has(o+","+l))continue;let u=Math.hypot(Math.max(o*xs-n,0,n-(o+1)*xs),Math.max(l*xs-e,0,e-(l+1)*xs));u<r&&(r=u,s=[o,l])}s&&(r===0||yd<=0)&&(By(s.join(),s[0]*xs,s[1]*xs,(s[0]+1)*xs,(s[1]+1)*xs,95,1,130,!1),yd=8)}function w0(n,e,t,i){Gy=[n,e,t];let s=performance.now();if(!jn||s-ky<30)return;ky=s;let r=jn.outside(),a=Vy(t),c=Sa.clientWidth;if(!c)return;let o=Math.min(devicePixelRatio||1,2),l=Math.round(c*o);Sa.width!==l&&(Sa.width=Sa.height=l);let u=r?27:10.5;Ma=Ma?Ma+(u-Ma)*.12:u;let h=l/2/Ma,f=Hy;f.setTransform(1,0,0,1,0,0),f.fillStyle=y0,f.fillRect(0,0,l,l),f.imageSmoothingQuality="high",f.translate(l/2,l/2),f.rotate(i),f.scale(h,h);let d=_=>f.drawImage(_.c,_.x0-n,-(_.y1-e),_.x1-_.x0+.05,_.y1-_.y0+.05),g=Ma*1.02;for(let[_,E]of wa)_[0]!=="f"&&E.x1>n-g&&E.x0<n+g&&E.y1>e-g&&E.y0<e+g&&d(E);if(!r){f.fillStyle="rgba(20,28,36,.62)",f.fillRect(-g*2,-g*2,g*4,g*4);let _=wa.get("f"+a);_&&d(_)}for(let[_,E,y,x]of jn.dots?.()??[])Math.hypot(_-n,E-e)>Md()||(f.globalAlpha=Math.abs(y-t)>2.2?.4:1,f.beginPath(),f.arc(_-n,e-E,4.2*l/132/h,0,7),f.fillStyle=x,f.fill(),f.lineWidth=1.6*l/132/h,f.strokeStyle="#fff",f.stroke());f.globalAlpha=1,f.setTransform(1,0,0,1,l/2,l/2);let v=l/132,m=i+Math.PI/2-.119,p=l/2-9*v;f.fillStyle="#fff",f.font=`700 ${10.5*v}px system-ui,sans-serif`,f.textAlign="center",f.textBaseline="middle",f.lineWidth=3*v,f.strokeStyle="rgba(16,24,32,.75)",f.strokeText("N",Math.sin(m)*p,-Math.cos(m)*p),f.fillText("N",Math.sin(m)*p,-Math.cos(m)*p);let b=f.createRadialGradient(0,0,0,0,0,34*v);b.addColorStop(0,"rgba(255,255,255,.75)"),b.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=b,f.beginPath(),f.moveTo(0,0),f.arc(0,0,34*v,-Math.PI/2-.62,-Math.PI/2+.62),f.fill(),f.beginPath(),f.arc(0,0,5.2*v,0,7),f.fillStyle="#e5482d",f.fill(),f.lineWidth=2*v,f.strokeStyle="#fff",f.stroke();let S="Map. You are "+(r&&t<2?"outside":"on: "+jn.level(t));S!==Oy&&(Oy=S,Sa.setAttribute("aria-label",S))}var Md=()=>Ma*.94;function T0(){wa.clear()}var K2={tiles:wa};var I0={};Ts(I0,{init:()=>C0,show:()=>P0});var Sd=n=>`hsl(${30+Math.round(n*111)%300} 72% 46%)`;var A0={school:{at:[22,-3],say:"The school is this way",here:[[-20,-66],[60,-66],[60,30],[-20,30]]},dorms:{at:[165,-345],say:"The student residence is this way",here:[[103,-226],[103,-218],[116,-212],[172,-216],[228,-223],[213,-326],[250,-337],[241,-396],[213,-390],[192,-558],[76,-540],[97,-459],[114,-337],[119,-284]]}},Wy=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[a,c]=t[s],[o,l]=t[r];c>e!=l>e&&n<(o-a)*(e-c)/(l-c)+a&&(i=!i)}return i},j2=matchMedia("(prefers-reduced-motion: reduce)"),jo=n=>Math.atan2(Math.sin(n),Math.cos(n)),Yl=n=>(jo(n)*180/Math.PI).toFixed(1),Ed=(n,e)=>{n.was!==e&&n.setAttribute("transform",n.was=e)},Td,Xy,Ky,jy,R0={},Kl="",Ta=0,qy=0,wd=new Map;function C0(n,e={}){Td=n,R0=e,Xy=n.querySelector(".pin"),Ky=n.querySelector(".icon"),jy=n.querySelector(".others")}var Y2=.245,J2=.085,Z2=.14,$2=[.15,.2],Q2=[.3,.38];function e3(n){n.sort((r,a)=>r.dir-a.dir);let e=0,t=-1;n.forEach((r,a)=>{let c=n[(a||n.length)-1],o=a?r.dir-c.dir:r.dir-c.dir+Math.PI*2;o>t&&(t=o,e=a)});let i=[],s=null;for(let r=0;r<n.length;r++){let a=n[(e+r)%n.length],c=s?.at(-1),o=c&&jl.get(a.id)!==void 0&&jl.get(a.id)===jl.get(c.id)?1:0;s&&jo(a.dir-c.dir)<$2[o]&&jo(a.dir-s[0].dir)<Q2[o]?s.push(a):i.push(s=[a])}return jl.clear(),i.map(r=>{let a=Math.min(...r.map(c=>c.id));for(let c of r)jl.set(c.id,a);return{key:a,n:r.length,look:r[0].look,true:Math.atan2(r.reduce((c,o)=>c+Math.sin(o.dir),0),r.reduce((c,o)=>c+Math.cos(o.dir),0))}})}var jl=new Map;function t3(){let n=document.createElementNS("http://www.w3.org/2000/svg","g");return n.innerHTML='<g class="size"><path stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><text text-anchor="middle" dy=".36em" fill="#fff"/></g>',jy.append(n),{g:n,path:n.querySelector("path"),text:n.querySelector("text"),side:0,at:null,was:""}}function n3(n,e,t,i){let s=R0.reach?.()??0,r={1:[],[-1]:[]},a=[],c=new Set;for(let o of R0.people?.()??[]){let l=o.now.x-n,u=o.now.y-e;Math.hypot(l,u)>s&&a.push({id:o.id,look:o.look,dir:Math.atan2(l,u)})}for(let o of e3(a)){let l=wd.get(o.key);l||wd.set(o.key,l=t3()),c.add(o.key),l.true=o.true,l.half=o.n>1?Z2:J2;let u=o.n+"|"+o.look;if(l.was!==u){l.was=u;let f=o.n>1;l.path.setAttribute("d",f?"M0-16.5 7.2-5.4A9 9 0 1 1-7.2-5.4Z":"M0-12 4.9-3.5A6 6 0 1 1-4.9-3.5Z"),l.path.setAttribute("fill",f?"#16201b":Sd(o.look)),l.text.textContent=f?o.n:"",l.g.dataset.n=o.n}let h=jo(l.true-Ta);(!l.side||Math.abs(h)>.43)&&(l.side=h<0?-1:1),l.off=h*l.side,r[l.side].push(l)}for(let[o,l]of wd)c.has(o)||(l.g.remove(),wd.delete(o));for(let o of[1,-1]){let l=Y2;for(let u of r[o].sort((h,f)=>h.off-f.off)){let h=Math.max(u.off,l+u.half),f=Ta+h*o;l=h+u.half,u.at=u.at===null?f:u.at+jo(f-u.at)*i,Ed(u.g,`rotate(${Yl(u.at+t)}) translate(0 -70) rotate(${Yl(u.true-u.at)})`),Ed(u.text,`rotate(${Yl(-u.true-t)})`)}}}function P0(n,e,t){if(!Td)return;let i=performance.now(),s=Math.min(.1,(i-qy)/1e3);qy=i;let r=Wy(n,e,A0.school.here)?"dorms":Wy(n,e,A0.dorms.here)?"school":Kl||"school",a=A0[r],c=Math.atan2(a.at[0]-n,a.at[1]-e),o=!Kl,l=j2.matches?1:1-Math.exp(-s*7);r!==Kl&&(Kl=r,Td.dataset.to=Kl,Td.setAttribute("aria-label",a.say)),Ta=o?c:Ta+jo(c-Ta)*l,Ed(Xy,`rotate(${Yl(Ta+t)}) translate(0 -64)`),Ed(Ky,`rotate(${Yl(-Ta-t)})`),n3(n,e,t,l)}var fx={};Ts(fx,{call:()=>ox,debug:()=>w3,door:()=>cx,dots:()=>hx,enter:()=>ux,init:()=>lx,live:()=>Ys,near:()=>Gd,people:()=>ax,some:()=>Vd,update:()=>ec});var Ql=2,F0=3,Ri=(n,e,t)=>new P(n,e,t),ci=()=>new $t,Zl=Ri(0,1,0),Ad=Ri(1,0,0),Pd=Ri(0,0,1);var i3=1,Yy=2,s3=3,Rd=(n,e,t)=>n+(e-n)*t,L0=n=>n-Math.PI*2*Math.round(n/(Math.PI*2)),Yo=(n,e,t)=>Math.max(e,Math.min(t,n)),Jy=(n,e,t)=>{let i=Yo((t-n)/(e-n),0,1);return i*i*(3-2*i)},r3=null,a3=()=>r3??=Qt("people:moves").then(Sr).then(n=>JSON.parse(new TextDecoder().decode(n))),Cd=new Map,o3=n=>(Cd.has(n)||Cd.set(n,c3(n).catch(e=>{throw Cd.delete(n),e})),Cd.get(n));async function c3(n){let[e,t,i]=await Promise.all([Qt("people:"+n).then(Sr),oy("people:"+n+":skin"),a3()]),s=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(4,4+s))),a=r.v,c=4+s,o=(p,b)=>{let S=new Uint8Array(p*b);for(let _=0;_<b;_++)for(let E=0;E<p;E++)S[E*b+_]=e[c+_*p+E];return c+=p*b,S.buffer},l=new Uint16Array(o(a,6)),u=new Float32Array(a*3);for(let p=0;p<a*3;p++)u[p]=r.lo[p%3]+(r.hi[p%3]-r.lo[p%3])*l[p]/65535;let h={position:new rt(u,3),normal:new rt(new Int8Array(o(a,3)),3,!0),uv:new rt(new Uint16Array(o(a,4)),2,!0),skinIndex:new rt(new Uint8Array(o(a,4)),4),skinWeight:new rt(new Uint8Array(o(a,4)),4,!0)},f=new Uint16Array(o(r.lod.reduce((p,b)=>p+b,0),2)),d=0,g=r.lod.map(p=>{let b=new pt;for(let S in h)b.setAttribute(S,h[S]);return b.setIndex(new rt(f.slice(d,d+=p),1)),b.boundingSphere=new Ot(Ri(0,r.height/2,0),r.height*.75),b}),v=new Nt(t);v.colorSpace=_t,v.flipY=!1,v.anisotropy=4,v.needsUpdate=!0;let m=new yn({map:v,roughness:.78,alphaTest:.42,alphaToCoverage:!0,side:mt,blending:Po,blendSrc:br,blendDst:al,blendSrcAlpha:al,blendDstAlpha:br});return{h:r,lod:g,material:m,...l3(r,i)}}var Zy={LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"};function l3(n,e){let t=Object.fromEntries(e.bones.map((p,b)=>[p[0],b])),i=e.bones.map(p=>p[1]),s=n.joints.map(p=>Ri(...p)),r=s.map((p,b)=>i[b]<0?p.clone():p.clone().sub(s[i[b]])),a=e.bones.map(([p])=>Zy[p]?s[t[Zy[p]]].clone().sub(s[t[p]]).normalize():null);a[t.LeftHand]=a[t.LeftForeArm],a[t.RightHand]=a[t.RightForeArm];let c=(p,b)=>ci().setFromUnitVectors(a[t[p]],b.clone().normalize()),o=s[t.LeftUpLeg].y-s[t.LeftFoot].y,l=p=>Math.min(...["Left","Right"].flatMap(b=>{let S=Ri(0,0,0),_=[t[b+"UpLeg"],t[b+"Leg"],t[b+"Foot"],t[b+"ToeBase"]],E=p[t.Hips];for(let y of _)S.add(r[y].clone().applyQuaternion(E)),E=p[y],y===_[2]&&(S.foot=S.y-s[y].y);return[S.foot,S.y-s[_[3]].y]})),u=p=>{let b=a[t[p+"Foot"]],S=Math.atan2(b.x,b.z);return ci().setFromAxisAngle(Zl,Yo(S,-.1,.1)-S)},h=p=>{let b=s[t[p+"UpLeg"]],S=s[t[p+"Foot"]],_=p==="Left"?1:-1,E=Math.atan2((S.x-b.x)*_,b.y-S.y);return ci().setFromAxisAngle(Pd,_*(E-Yo(E,.07,.113)))},f=p=>(e.bones.forEach(([b],S)=>{p[S]??=p[i[S]]?.clone()??ci()}),p),d=p=>{let b=p.bones.length,S=p.rot.length/b/4,_=[],E=p.bones.map(D=>{let N=p.dir[D],k=/^(Left|Right)(.*)/.exec(D),G=N&&a[t[D]]?c(D,Ri(...N)):ci();return G.premultiply(ci().fromArray(p.bias[D]??[0,0,0,1])),k?.[2]==="Foot"&&!N&&G.premultiply(u(k[1])),/Leg$/.test(D)&&G.premultiply(h(k[1])),G});for(let D=0;D<S;D++){let N=[];p.bones.forEach((k,G)=>{N[t[k]]=ci().fromArray(p.rot,(D*b+G)*4).normalize().multiply(E[G])}),_.push({W:f(N),hips:Ri(...p.hips.slice(D*3,D*3+3)).multiplyScalar(o)})}let y=_.map(D=>D.hips.y+l(D.W)).sort((D,N)=>D-N)[1];for(let D of _)D.hips.y-=y;let x=_.reduce((D,N)=>D+N.hips.x,0)/S,M=_.reduce((D,N)=>D+N.hips.z,0)/S;for(let D of _)D.hips.x-=x,D.hips.z-=M;let I=0,R=0,F=(D,N)=>a[t[N]].clone().applyQuaternion(D[t[N]]).z;for(let D=0;D<S-1;D++){let N=F(_[D].W,"LeftUpLeg")-F(_[D].W,"RightUpLeg"),k=D/(S-1)*2*Math.PI;I+=N*Math.cos(k),R+=N*Math.sin(k)}return{frames:_,start:Math.atan2(R,I)/(2*Math.PI),stride:Math.hypot(...p.travel)*o,sec:p.sec}},g=p=>{let b=[];for(let S in p)for(let[_,E]of[["Left",1],["Right",-1]]){let y=Array.isArray(p[S][0])?p[S][E>0?0:1]:p[S];b[t[_+S]]=c(_+S,Ri(y[0]*E,y[1],y[2]))}for(let S of["Left","Right"]){let _=u(S);p.Foot&&_.premultiply(b[t[S+"Foot"]].clone().multiply(ci())),b[t[S+"Foot"]]=p.Foot?b[t[S+"Foot"]]:ci().setFromAxisAngle(Zl,S==="Left"?.09:-.09).multiply(_)}return f(b),{W:b,hips:Ri(0,-l(b),0)}},v=g({Shoulder:[.985,-.17,-.02],Arm:[.17,-.98,-.05],ForeArm:[.1,-.97,.2],Hand:[.03,-.975,.22],UpLeg:[.055,-1,.03],Leg:[.045,-1,-.035]}),m=g({Shoulder:[.98,-.1,.05],Arm:[.42,-.88,.12],ForeArm:[.3,-.62,.72],Hand:[.2,-.7,.68],UpLeg:[[.08,-.96,.28],[.1,-.74,.67]],Leg:[[.05,-.93,-.36],[.05,-.8,-.6]],Foot:[[.1,-.62,.78],[.1,-.5,.86]]});return m.hips.y=v.hips.y,{id:t,up:i,rest:r,walk:d(e.moves.walk),run:d(e.moves.run),idle:v,air:m,legs:o}}var D0=null;function u3(){if(D0)return D0;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"rgba(0,0,0,.5)"),t.addColorStop(.5,"rgba(0,0,0,.22)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new Xt({map:new Fs(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),s=new Mi(.85,.85);return s.rotateX(-Math.PI/2),D0=[s,i]}function h3(n,e,t){let i=n.userData.c,s=i.getContext("2d"),r="600 44px Quicksand,system-ui,sans-serif";s.font=r;let a=Math.min(620,Math.ceil(s.measureText(e).width)+56+(t?46:0));i.width=a,i.height=76,s.font=r,s.fillStyle=t?"#a3de83":"rgba(6,9,7,.72)",s.beginPath(),s.roundRect(0,0,a,76,38),s.fill(),s.fillStyle=t?"#0a1406":"#fff",s.textBaseline="middle";let c=28;t&&([[0,16],[12,34],[24,22]].forEach(([l,u])=>{s.beginPath(),s.roundRect(c+l,38-u/2,7,u,3.5),s.fill()}),c+=46),s.fillText(e,c,40,a-c-26),n.userData.ratio=a/76,n.material.map?.dispose();let o=n.material.map=new Fs(i);o.colorSpace=_t,n.material.needsUpdate=!0}var Ea=Ri(0,0,0),N0=ci(),$y=ci(),f3=ci(),Jl=Ri(0,0,0),$l=class{constructor(e,t,i=!1,s=null){let r=this.root=new lt;this.look=e,this.self=i,this.gone=!1,this.height=1.75;let[a,c]=u3();if(this.blob=new st(a,c),this.blob.position.y=.02,r.add(this.blob),!i){let o=this.tag=new Gc(new xo({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));o.userData.c=document.createElement("canvas"),r.add(o),this.say(t,!1)}this.t=Math.random()*60,this.odd=Math.random()*7,this.phase=0,this.w=[1,0,0,0],this.turn=null,this.last=null,this.sp=0,this.look_=0,this.layer(r),this.ready=o3(e).then(o=>this.dress(o,s)).catch(o=>console.warn("no character "+e,o))}layer(e){e.traverse(t=>t.layers.set(this.self?F0:Ql))}async dress(e,t){let i=e.rest.map(r=>{let a=new gr;return a.position.copy(r),a});i.forEach((r,a)=>{e.up[a]>=0&&i[e.up[a]].add(r)});let s=new Zr(e.lod[0],e.material);if(s.boundingSphere=e.lod[0].boundingSphere.clone(),s.receiveShadow=!0,s.add(i[0]),s.updateMatrixWorld(!0),s.bind(new $r(i)),s.rotation.y=Math.PI,this.W=i.map(()=>ci()),this.bones=i,this.height=e.h.height,this.layer(s),t){let r=new lt;r.add(s),await t(r)}if(this.gone){s.skeleton.dispose();return}this.b=e,this.mesh=s,this.root.add(s)}say(e,t){this.name===e&&this.on===t||(this.name=e,this.on=t,h3(this.tag,e,t))}pose(e,t,i){let s=this.root,r=this.last,a=0,c=0;r&&(a=t.x-r[0],c=t.y-r[1]);let o=Math.hypot(a,c),l=o>1.5;this.last=[t.x,t.y],s.position.set(t.x,t.z,-t.y);let u=l||e<=0?0:Math.min(8,o/e);this.sp=Rd(this.sp,u,1-Math.exp(-e*11));let h=this.sp,f=h>.2,d=-Math.sin(t.yaw)*a+Math.cos(t.yaw)*c,g=Math.cos(t.yaw)*a+Math.sin(t.yaw)*c,v=d<-Math.abs(g)*.35,m=t.yaw;f&&!l&&o>1e-4&&(m-=Yo(Math.atan2(v?-g:g,Math.abs(d)),-1.05,1.05)),this.turn??=t.yaw;let p=L0(m-this.turn);(f||Math.abs(L0(t.yaw-this.turn))>.8)&&(this.turning=!0),this.turning&&(this.turn+=p*(1-Math.exp(-e*(f?9:5))),!f&&Math.abs(p)<.04&&(this.turning=!1)),s.rotation.y=this.turn,this.look_=Rd(this.look_,Yo(L0(t.yaw-this.turn),-1.25,1.25),1-Math.exp(-e*14)),this.t+=e;let b=this.w,S=1-Math.exp(-e*9),_=t.ground?0:1,E=Jy(.12,1,h),y=Jy(1.5,5.4,h);[(1-E)*(1-_),E*(1-y)*(1-_),E*y*(1-_),_].forEach((R,F)=>b[F]=Rd(b[F],R,F===s3?1-Math.exp(-e*13):S)),this.blob.visible=!t.wet&&t.ground&&!this.self;let x=!i||(Ea.copy(i.position).sub(s.position),!(Math.hypot(Ea.x,Ea.z)<.42&&Ea.y>-.3&&Ea.y<2.2)),M=i?Ea.length():2,I=!1;if(this.b){let R=this.b,F=b[i3]+b[Yy],D=F>.001?b[Yy]/F:0,N=Rd(R.walk.stride,R.run.stride,D),k=this.phase;!l&&t.ground&&(this.phase+=(v?-1:1)*o/N),I=f&&t.ground&&!t.wet&&!l&&Math.floor(k*2+.5)!==Math.floor(this.phase*2+.5),this.phase%=1e3,this.mesh.visible=x,x&&(this.mesh.geometry=R.lod[M<9?0:M<28?1:2],this.move(R,b,t,M))}if(i){let R=this.tag;R.visible=M<45&&x;let F=Yo(M*.026,.115,.62);R.scale.set(F*R.userData.ratio,F,1),R.position.y=this.height+.1+F*.62}return I}move(e,t,i,s){let{W:r,bones:a}=this,c=e.id,o=a.length,l=this.t,u=0;Jl.set(0,0,0);for(let M=0;M<o;M++)r[M].set(0,0,0,0);let h=(M,I)=>{for(let R=0;R<o;R++){let F=M.W[R],D=r[R],N=D.x*F.x+D.y*F.y+D.z*F.z+D.w*F.w<0?-I:I;D.x+=F.x*N,D.y+=F.y*N,D.z+=F.z*N,D.w+=F.w*N}Jl.addScaledVector(M.hips,I),u+=I},f=(M,I)=>{if(I<.004)return;let R=M.frames.length-1,F=((this.phase+M.start)%1+1)%1*R,D=Math.min(R-1,Math.floor(F));F-=D,h(M.frames[D],I*(1-F)),h(M.frames[D+1],I*F)};t[0]>.004&&h(e.idle,t[0]),f(e.walk,t[1]),f(e.run,t[2]),t[3]>.004&&h(e.air,t[3]),Jl.multiplyScalar(1/u);for(let M of r)M.normalize();let d=t[0],g=this.odd,v=Math.sin(l*1.55+g),m=Math.sin(l*.43+g)+.5*Math.sin(l*.71+g*2),p=(M,I,R)=>r[M].premultiply(N0.setFromAxisAngle(I,R)),b=[c.Spine,c.Spine1,c.Spine2],S=["Left","Right"].flatMap(M=>["Shoulder","Arm","ForeArm","Hand"].map(I=>c[M+I]));if(d>.02){Jl.x+=m*.012*d;let M=-m*.0135*d;for(let I of["LeftUpLeg","LeftLeg","RightUpLeg","RightLeg"])p(c[I],Pd,M);p(c.Hips,Pd,m*.012*d);for(let I of[...b,...S])p(I,Pd,-m*.006*d);p(c.Spine2,Ad,-v*.011*d);for(let I of S)p(I,Ad,v*.008*d);p(c.Head,Zl,Math.sin(l*.31+g*3)*.05*d),p(c.Head,Ad,Math.sin(l*.47+g)*.02*d)}let _=this.look_,E=[[c.Spine,.12],[c.Spine1,.26],[c.Spine2,.42],...S.map(M=>[M,.42]),[c.Neck,.7],[c.Head,1]];if(Math.abs(_)>.003)for(let[M,I]of E)p(M,Zl,_*I);$y.setFromAxisAngle(Zl,_);let y=(M,I)=>{N0.setFromAxisAngle(Ea.copy(Ad).applyQuaternion($y),I),r[M].premultiply(N0)},x=-i.pitch;y(c.Spine2,x*.1),y(c.Neck,x*.35),y(c.Head,x*.72+(this.on?Math.sin(l*8.3)*.022+Math.sin(l*5.1)*.018:0)),a[0].position.copy(Jl);for(let M=0;M<o;M++){let I=e.up[M];I<0?a[M].quaternion.copy(r[M]):a[M].quaternion.copy(f3.copy(r[I]).conjugate().multiply(r[M]))}}free(){this.gone=!0,this.tag?.material.map.dispose(),this.tag?.material.dispose(),this.mesh?.skeleton.dispose()}};var Aa=[0,5.3,8.55,11.8,-3.5],Mt=22.35,Qy=(n=0)=>({z:Aa[n],at:n,v:0,door:0,hold:0,go:null,q:[]});function eM(n,e){if(n.go===null&&n.at===e){n.hold=3.2;return}!n.q.includes(e)&&n.go!==e&&n.q.push(e)}var U0=(n,e,t,i)=>Math.abs(e-Mt)<.95&&t>14.15&&t<15.12&&Math.abs(i-n.z)<.6;function O0(n,e,t){let i=0;if(n.go!==null){let s=Aa[n.go]-n.z,r=Math.sign(s),a=Math.abs(s);n.v=Math.min(1.7,n.v+1.1*e,Math.sqrt(2*a)+.04),i=Math.min(a,n.v*e)*r,n.z+=i,a-Math.abs(i)<1e-4&&(n.z=Aa[n.go],n.at=n.go,n.go=null,n.v=0,n.hold=3.2)}else{n.hold=Math.max(0,n.hold-e);let s=n.hold>0||n.door>0&&t();if(n.door=Math.max(0,Math.min(1,n.door+(s?1:-1)*e/.9)),!s&&n.door===0&&n.q.length){let r=n.q.shift();r===n.at?n.hold=3.2:n.go=r}}return i}function tM(n,e,t=0){if(t>0){for(e={...e,q:[...e.q]},t=Math.min(t,20);t>0;t-=.05)O0(e,Math.min(t,.05),()=>!1);t=0}let i=Math.abs(e.z-n.z)<.12&&Math.abs(e.door-n.door)<.4,s=n.go===e.go||(n.go??n.at)===(e.go??e.at);!i||!s?(n.go=e.go,n.at=e.at,n.v=e.v,n.door=e.door,n.hold=e.hold,n.err=e.z-n.z,n.debt=t):n.go===null&&e.go===null&&(n.hold=Math.max(n.hold,e.hold)),n.q=e.q.filter(r=>r!==n.go&&!(r===n.at&&n.go===null))}var j0={};Ts(j0,{S:()=>Ks,able:()=>H0,drop:()=>vs,gotIce:()=>q0,hear:()=>V0,hush:()=>X0,init:()=>z0,mic:()=>G0,reset:()=>W0,talking:()=>Pr,update:()=>K0});var rM=[{urls:"stun:stun.cloudflare.com:3478"}],Xs=null,Yn=null,Ld=null,Cr=!1,bs=null,eu=null,aM=0,Dd=null,oM=0,nM=null,zn=new Map,Jo=new Set,Nd=new Map;function z0(n){Xs=n}var Ks={get on(){return Cr},links:zn,hushed:Jo},H0=()=>!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection);async function d3(){if(Yn?.readyState!=="live"){Ld=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),Yn=Ld.getAudioTracks()[0],Yn.enabled=!1,bs?.source.disconnect(),bs=null;for(let n of zn.values())n.sender?.replaceTrack(Yn).catch(()=>{})}}var Id=!1;async function G0(n){if(Id=n,n)try{await(nM??=d3().finally(()=>nM=null))}catch(e){throw Id=Cr=!1,e}return Id!==n?!1:(Cr=n,oM=performance.now(),Yn&&(Yn.enabled=n),Xs.send({t:"mic",on:n}),!0)}function p3(){if(!(!Yn||Cr||Id||performance.now()-oM<3e4)){Yn.stop(),Yn=null,Ld=null,bs?.source.disconnect(),bs=null;for(let n of zn.values())n.sender?.replaceTrack(null).catch(()=>{})}}function m3(){return eu&&performance.now()-aM<6*36e5?Promise.resolve(eu):new Promise(n=>{let e=Dd;Dd=t=>{e?.(t),n(t)},e||Xs.send({t:"ice"}),setTimeout(()=>n(eu??rM),3e3)})}var Fd=(n,e,t)=>Xs.send({t:"rtc",to:n.id,n:n.n,kind:e,data:t});function cM(n,e,t){vs(n);let i={id:n,n:e,caller:t,pc:null,queue:[],near:performance.now(),level:0,loud:0};return zn.set(n,i),i}async function lM(n){let e=await m3();if(zn.get(n.id)!==n)return!1;let t=n.pc=new RTCPeerConnection({iceServers:e});return t.onicecandidate=i=>{i.candidate&&Fd(n,"ice",i.candidate.toJSON())},t.ontrack=i=>{n.stream=new MediaStream([i.track]);let s=n.audio=new Audio;s.muted=!0,s.srcObject=n.stream,s.play().catch(()=>{})},t.onconnectionstatechange=()=>{t.connectionState==="failed"&&(vs(n.id),Nd.set(n.id,performance.now()+6e3))},!0}async function g3(n){let e=cM(n,Math.floor(Math.random()*1e9),!0);try{if(!await lM(e))return;e.sender=e.pc.addTransceiver("audio",{direction:"sendrecv"}).sender,Yn&&await e.sender.replaceTrack(Yn),await e.pc.setLocalDescription(),Fd(e,"offer",e.pc.localDescription.sdp)}catch(t){B0(e,t)}}var B0=(n,e)=>{console.warn("voice",e),zn.get(n.id)===n&&(vs(n.id),Nd.set(n.id,performance.now()+6e3))};async function iM(n,e,t){await n.pc.setRemoteDescription({type:e,sdp:t}),n.open=!0;for(let i of n.queue.splice(0))await n.pc.addIceCandidate(i).catch(()=>{})}async function V0({from:n,n:e,kind:t,data:i}){let s=zn.get(n);if(t==="offer"){if(typeof i!="string"||n>Xs.id())return;s=cM(n,e,!1);try{if(!await lM(s))return;await iM(s,"offer",i);let r=s.pc.getTransceivers()[0];r.direction="sendrecv",s.sender=r.sender,Yn&&await s.sender.replaceTrack(Yn),await s.pc.setLocalDescription(),Fd(s,"answer",s.pc.localDescription.sdp)}catch(r){B0(s,r)}return}if(!(!s||s.n!==e)){if(t==="bye")return vs(n);try{t==="answer"&&s.caller?await iM(s,"answer",i):t==="ice"&&(s.open?await s.pc.addIceCandidate(i).catch(()=>{}):s.queue.length<50&&s.queue.push(i))}catch(r){B0(s,r)}}}function vs(n,e=!1){let t=zn.get(n);t&&(zn.delete(n),e&&Fd(t,"bye"),t.node&&(t.node.source.disconnect(),t.node.gain.disconnect()),t.audio&&(t.audio.srcObject=null),t.pc?.close())}function W0(){for(let n of[...zn.keys()])vs(n);Jo.clear(),Nd.clear()}function q0(n){Array.isArray(n)&&n.length&&(eu=n,aM=performance.now()),Dd?.(eu??rM),Dd=null}var X0=(n,e)=>e?Jo.add(n):Jo.delete(n);function uM(n,e){let t=n.createAnalyser();return t.fftSize=512,e.connect(t),{a:t,b:new Float32Array(512)}}var sM=n=>{n.a.getFloatTimeDomainData(n.b);let e=0;for(let t of n.b)e+=t*t;return Math.sqrt(e/n.b.length)};function x3(n,{ctx:e,out:t}){let i=e.createMediaStreamSource(n.stream),s=e.createBiquadFilter(),r=e.createPanner(),a=e.createGain();s.type="lowpass",s.frequency.value=16e3,r.panningModel="HRTF",r.distanceModel="linear",r.refDistance=2,r.maxDistance=26,r.rolloffFactor=1,a.gain.value=0,i.connect(s),s.connect(r),r.connect(a),a.connect(t),n.node={source:i,dull:s,pan:r,gain:a,meter:uM(e,i)}}var k0=0;function K0(n){let e=performance.now(),t=Xs.sound(),i=t?.ctx,s=i?.currentTime;if(Yn&&i&&!bs){let l=i.createMediaStreamSource(Ld);bs={source:l,...uM(i,l),loud:0}}bs&&Cr&&sM(bs)>.012&&(bs.loud=e);for(let l of zn.values()){if(i&&l.stream&&!l.node&&x3(l,t),!l.node)continue;let u=Xs.ear(l.id),h=l.node;if(!u)continue;sM(h.meter)>.01&&(l.loud=e);let f=(d,g)=>d.setTargetAtTime(g,s,.05);f(h.pan.positionX,u.x),f(h.pan.positionY,u.y),f(h.pan.positionZ,u.z),f(h.gain.gain,Jo.has(l.id)?0:u.level?1.5:.6),f(h.dull.frequency,u.level?16e3:700)}if(k0+=n,k0<.4)return;k0=0,p3();let r=Xs.people(),a=Xs.id(),c=new Map(r.map(l=>[l.id,l]));for(let l of[...zn.values()]){let u=c.get(l.id);if(!u){vs(l.id);continue}u.far<30&&(Cr||u.mic)?l.near=e:l.caller&&e-l.near>15e3&&vs(l.id,!0)}let o=10-[...zn.values()].filter(l=>l.caller).length;for(let l of r.filter(u=>u.id>a&&(Cr||u.mic)&&u.far<22&&!zn.has(u.id)&&(Nd.get(u.id)??0)<e).sort((u,h)=>u.far-h.far)){if(o--<=0)break;g3(l.id)}}var Pr=n=>performance.now()-(n===void 0?bs?.loud??-1e9:zn.get(n)?.loud||-1e9)<350&&(n===void 0?Cr:!Jo.has(n));var Jn=n=>document.querySelector(n),b3=170,yM=95,MM=1,SM=2,$0=4,hM=8,sx=/^https?:$/.test(location.protocol)&&"WebSocket"in window,Wt=new Map,rx=new lt,Ud=new P,un=null,li=null,Hn="off",ys=null,Ir=null,_s="",wM="",tu=1,Bd=0,js=null,Q0="",fM=0,ex=0,dM=0,$o=[],pM="",Ys=()=>Hn==="on",ax=()=>Wt.values(),Gd=(n,e)=>{for(let t of Wt.values())if(t.now&&Math.abs(t.now.z-n[2])<1.4&&Math.hypot(t.now.x-n[0],t.now.y-n[1])<e)return!0;return!1},Vd=n=>{for(let e of Wt.values())if(e.now&&n(e.now.x,e.now.y,e.now.z))return!0;return!1},Qo=n=>{li?.readyState===1&&li.send(JSON.stringify(n))},ox=n=>Qo({t:"lift",k:n}),cx=(n,e)=>Qo({t:"door",i:n,on:e});function lx(n){if(un=n,un.cam.layers.enable(Ql),!!sx){document.body.classList.add("online"),un.sc.add(rx);try{_s=Jn("#name").value=localStorage.getItem("name")??""}catch{}wM=(new URLSearchParams(location.search).get("room")??"").toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,30),z0({send:Qo,id:()=>ys?.id??0,sound:()=>Ai.ctx&&Ai.master?{ctx:Ai.ctx,out:Ai.master}:null,people:()=>[...Wt.values()].filter(e=>e.now).map(e=>({id:e.id,mic:e.mic,far:EM(e)})),ear:e=>{let t=Wt.get(e);return t?.now?(Ud.set(t.now.x,t.now.z+1.6,-t.now.y).applyMatrix4(un.cam.matrixWorldInverse),{x:Ud.x,y:Ud.y,z:Ud.z,level:Math.abs(t.now.z-un.me().z)<2.4}):null}}),Jn("#name").addEventListener("change",zd),Jn("#name").addEventListener("input",()=>{clearTimeout(nx),nx=setTimeout(zd,700),nu()}),nu(),H0()?(Jn("#mic").onclick=e=>{Ra(!Ks.on),e.detail&&Jn("#mic").blur()},M3()):Jn("#mic").remove()}}var TM=n=>un.warm(n).catch(()=>{}),EM=n=>{let e=un.me();return Math.hypot(n.now.x-e.x,n.now.y-e.y,(n.now.z-e.z)*2.2)};function nu(){let n=Jn("#name").value.trim(),e=n||ys?.name,t=Jn("#iam");if(Jn("#log").classList.toggle("saved",!!n&&n===_s),!e||!n&&_s){t.textContent="Without a login you get a random name";return}let i=document.createElement("b");i.textContent=e,t.replaceChildren("You are ",i)}var tx=null,nx=0;function zd(){clearTimeout(nx);let n=Jn("#name").value.trim();if(n!==_s){_s=n;try{localStorage.setItem("name",n)}catch{}}Hn==="on"&&tx!==_s&&(tx=_s,Qo({t:"name",name:_s})),nu()}function ux(){sx&&(zd(),Hn==="off"&&Hd())}function Hd(){clearTimeout(dM),Hn="wait";let n=(wM||"campus")+(tu>1?"-"+tu:""),e=li=new WebSocket(location.origin.replace(/^http/,"ws")+"/ws?room="+n);e.binaryType="arraybuffer",ex=performance.now(),e.onopen=()=>{tx=_s,Qo({t:"hello",name:_s||ys?.name,look:ys?.look})},e.onmessage=t=>{e===li&&(ex=performance.now(),typeof t.data!="string"?_3(t.data):t.data!=="pong"&&v3(JSON.parse(t.data)))},e.onclose=t=>{if(e!==li)return;li=null;let i=Hn;Hn="wait";for(let s of[...Wt.keys()])AM(s);if(W0(),i==="on"&&un.change(),t.code===4001&&tu<20)return tu++,Hd();Bd>3&&(tu=1),dM=setTimeout(Hd,Math.min(3e4,1e3*2**Bd++)*(.7+Math.random()*.6)),Wd()}}setInterval(()=>{li?.readyState===1&&(performance.now()-ex>15e4?li.close():li.send("ping"))},25e3);document.addEventListener("visibilitychange",()=>{document.hidden?(Od=Ks.on,Od&&Ra(!1)):(Od&&Ra(!0),Od=!1,Hn==="wait"&&!li&&(Bd=0,Hd()))});var Od=!1;function v3(n){let e=Wt.get(n.id);if(n.t==="welcome"){Bd=0,Hn="on",js=null,Q0="",ys={id:n.id,look:n.look,name:n.name};for(let t of n.people)gM(t);mM(n.lift);for(let t of Wt.values())t.now=PM(t,0);Ir&&(un.sc.remove(Ir.root),Ir.free()),Ir=new $l(n.look,n.name,!0,TM),un.sc.add(Ir.root),un.change(),un.place((t,i)=>Vd((s,r)=>Math.hypot(s-t,r-i)<1)),Ks.on&&Qo({t:"mic",on:!0}),zd()}else if(n.t==="join")gM(n.p),kd(n.p.name+" joined");else if(n.t==="leave")e&&(kd(e.name+" left"),AM(n.id));else if(n.t==="name")e?e.name=n.name:n.id===ys?.id&&(ys.name=n.name,nu(),kd("You are now "+n.name));else if(n.t==="mic")e&&(e.mic=n.on);else if(n.t==="lift")mM(n.s);else if(n.t==="door"){let t=un.dyn[n.i];t?.man&&!t.lock&&(t.on=n.on)}else n.t==="rtc"?Wt.has(n.from)&&V0(n):n.t==="ice"&&q0(n.servers)}var mM=n=>{CM(n.t),tM(un.L,n,(un.last()-n.t-js)/1e3)};function gM(n){if(Wt.has(n.id))return;let e={...n,body:new $l(n.look,n.name,!1,TM),buf:[],now:null};e.body.root.visible=!1,rx.add(e.body.root),Wt.set(e.id,e),n.at&&e.buf.push(RM(n.at,-1e9))}function AM(n){let e=Wt.get(n);e&&(vs(n),rx.remove(e.body.root),e.body.free(),Wt.delete(n))}var RM=([n,e,t,i,s,r],a)=>({t:a,x:n,y:e,z:t,yaw:i/1e4,pitch:s/80,f:r});function CM(n){let e=performance.now()-n;js===null||Math.abs(e-js)>5e3||e<js?js=e:js+=(e-js)*.01}function _3(n){let e=new DataView(n),t=e.getUint32(0,!0);CM(t);for(let i=4;i+18<=n.byteLength;i+=18){let s=Wt.get(e.getUint16(i,!0));if(!s)continue;let r=RM([e.getFloat32(i+2,!0),e.getFloat32(i+6,!0),e.getFloat32(i+10,!0),e.getInt16(i+14,!0),e.getInt8(i+16),e.getUint8(i+17)],t),a=s.buf.at(-1);a&&t-a.t>260&&s.buf.push({...a,t:t-yM}),s.buf.push(r),s.buf.length>40&&s.buf.shift()}}var y3=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,xM=n=>n.f&$0?un.L.z+n.z:n.z;function PM(n,e){let t=n.buf;if(!t.length)return null;for(;t.length>1&&t[1].t<=e;)t.shift();let i=t[0],s=t[1],r=s&&s.t>i.t?Math.max(0,Math.min(1,(e-i.t)/(s.t-i.t))):0;s&&Math.hypot(s.x-i.x,s.y-i.y)>4&&(r=r<1?0:1);let a=s??i,c=xM(i),o=r>.5?a:i;return{x:i.x+(a.x-i.x)*r,y:i.y+(a.y-i.y)*r,z:c+(xM(a)-c)*r,yaw:y3(i.yaw,a.yaw,r),pitch:i.pitch+(a.pitch-i.pitch)*r,f:o.f,ground:!!(o.f&MM),wet:!!(o.f&SM)}}var Y0=0;function ec(n){if(!sx||Hn==="off")return;let e=performance.now(),t=un.me();if(Hn==="on"){if(e-fM>=yM){let i=(t.ground?MM:0)|(t.wet?SM:0)|(t.cab?$0:0)|(t.open?hM:0),s=t.cab?t.z-un.L.z:t.z,r=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw)),a=[t.x.toFixed(2),t.y.toFixed(2),s.toFixed(2),r.toFixed(2),t.pitch.toFixed(2),i].join();if(a!==Q0&&li?.readyState===1){Q0=a,fM=e;let c=new DataView(new ArrayBuffer(16));c.setFloat32(0,t.x,!0),c.setFloat32(4,t.y,!0),c.setFloat32(8,s,!0),c.setInt16(12,Math.round(r*1e4),!0),c.setInt8(14,Math.round(t.pitch*80)),c.setUint8(15,i),li.send(c.buffer)}}for(let i of Wt.values()){let s=i.now=PM(i,e-(js??0)-b3);i.body.root.visible=!!s,s&&(i.body.say(i.name,i.mic&&Pr(i.id)),i.body.pose(n,s,un.cam)&&Yg(s.x,s.y,s.z,i.body.sp>4.4,s.f&$0?"stepscab":s.f&hM?"out":"stepsin"))}Ir&&(Ir.root.visible=t.cab,t.cab&&Ir.pose(n,t,null))}K0(n),Y0+=n,Y0>.12&&(Y0=0,Wd())}var hx=()=>Ys()?[...Wt.values()].filter(n=>n.now).map(n=>[n.now.x,n.now.y,n.now.z,Sd(n.look)]):[],J0="",Zo=0,Z0=!1;async function Ra(n){J0="";try{await G0(n),n&&window.watch?.("voice_on")}catch(e){J0=e?.name==="NotFoundError"?"No microphone found":e?.name==="NotAllowedError"?"The browser blocks the microphone. Allow it next to the address of this page.":"The microphone does not start",kd(J0,7)}Wd()}function M3(){let n=t=>t.code==="KeyV"&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&t.target.tagName!=="INPUT";addEventListener("keydown",t=>{!n(t)||t.repeat||!Ys()||(Zo=t.timeStamp||1,Z0=Ks.on,Z0||Ra(!0))});let e=t=>{if(!Zo)return;let i=t-Zo>350;Zo=0,(Z0||i)&&Ra(!1)};addEventListener("keyup",t=>{t.code==="KeyV"&&e(t.timeStamp)}),addEventListener("blur",()=>{Zo&&(Zo=0,Ra(!1))})}function kd(n,e=4){$o.push([n,performance.now()+e*1e3]),$o.length>3&&$o.shift()}var S3=(n,e)=>{let t=document.createElement("div");return t.textContent=n,t.className=e,t},bM="";function Wd(){let n=performance.now(),e=Wt.size,t=Ks.on;$o=$o.filter(o=>o[1]>n);let i=[[Hn==="on"?e?e+1+" people here":"You are the first one here":"Playing alone. Looking for the others.","n"],...Pr()?[["You","t"]]:[],...[...Wt.values()].filter(o=>o.mic&&Pr(o.id)).slice(0,5).map(o=>[o.name,"t"]),...$o.map(o=>[o[0],"i"])],s=JSON.stringify(i);s!==bM&&(bM=s,Jn("#who").replaceChildren(...i.map(o=>S3(...o))));let r=Jn("#mic");r&&(r.classList.toggle("off",!t),r.classList.toggle("talk",Pr()),r.setAttribute("aria-pressed",String(t)),r.setAttribute("aria-label",t?"Turn the microphone off":"Turn the microphone on")),Jn("#n").textContent=Hn==="on"?e+1:"";let a=JSON.stringify([ys?.name,Hn,[...Wt.values()].map(o=>[o.id,o.name,Ks.hushed.has(o.id)])]),c=Jn("#here");if(a!==pM){pM=a,nu(),c.hidden=Hn!=="on";let o=document.activeElement?.dataset?.id;ix.clear(),c.replaceChildren(...c.hidden?[]:[_M(0,ys.name),...[...Wt.values()].map(l=>_M(l.id,l.name))]),o&&c.querySelector(`[data-id="${o}"]`)?.focus()}for(let[o,l]of ix){let u=Wt.get(o),h=u?u.now?Math.round(EM(u))+" m":"":"You",f=u?!!u.mic&&Pr(o):Pr();l.far.textContent!==h&&(l.far.textContent=h),l.bars.hidden===f&&(l.bars.hidden=!f)}}var ix=new Map,vM=(n,e)=>`<svg class="i ${e}" aria-hidden="true"><use href="#i-${n}"/></svg>`;function _M(n,e){let t=document.createElement("div"),i=n&&Ks.hushed.has(n);if(t.className="row p"+(i?" mute":""),t.innerHTML='<span></span><div class="bars" hidden><i></i><i></i><i></i></div><small></small>',t.firstChild.textContent=e,ix.set(n,{bars:t.children[1],far:t.children[2]}),n){let s=document.createElement("button");s.type="button",s.dataset.id=n,s.setAttribute("aria-pressed",String(!i)),s.setAttribute("aria-label","Hear "+e),s.title=i?"Unmute":"Mute",s.innerHTML=vM("snd","yes")+vM("sndoff","no"),s.onclick=()=>{X0(n,!i),Wd()},t.append(s)}return t}var w3={get state(){return Hn},get me(){return ys},all:Wt,voice:j0,talk:Ra,get ws(){return li}};var dx=n=>document.querySelector(n),ui=document.body.classList,iu=null,Gn="",hi=0,LM=!1,px="Start walking",qd=0,DM=()=>hi>0;function tc(n){if(Gn=n===Gn?"":n,ui.toggle("open",!!Gn),Gn)for(let e of document.querySelectorAll("#side section"))e.hidden=e.id!==Gn;for(let e of document.querySelectorAll("[data-t]"))e.setAttribute("aria-expanded",String(e.dataset.t===Gn))}var mx=n=>dx("#go span").textContent=n;function IM(n){ui.contains("online")&&(hi||(LM=iu.free()),hi=n,ui.add("peek"),ui.remove("tip"),Gn!=="people"&&tc("people"),mx("Save"))}function qi(n=!0){hi&&(hi=0,ui.remove("peek"),Gn&&tc(Gn),document.activeElement?.blur?.(),mx(px),n&&LM&&iu.lock())}function gx(){return hi?(qi(),!0):!1}function xx(){return hi?(qi(),!0):Gn?(tc(Gn),!0):!1}function NM(){Gn&&tc(Gn),clearTimeout(qd),ui.contains("begun")||(ui.add("begun"),ui.contains("online")&&!ui.contains("touch")&&(qd=setTimeout(()=>{ui.contains("walking")&&!hi&&(ui.add("tip"),qd=setTimeout(()=>ui.remove("tip"),6e3))},2200)))}function FM(){qi(!1),clearTimeout(qd),ui.remove("tip"),px="Keep walking",mx(px)}function UM(n){iu=n;for(let t of document.querySelectorAll("[data-t]"))t.onclick=i=>{let s=t.dataset.t;iu.walking()&&s==="people"?hi?qi():IM(2):(qi(!1),tc(s)),i.detail&&t.blur()};addEventListener("keydown",t=>{t.key!=="Tab"||!iu.walking()||t.altKey||t.ctrlKey||t.metaKey||(t.preventDefault(),t.repeat||(hi===2?qi():IM(1)))}),addEventListener("keyup",t=>{t.key==="Tab"&&hi===1&&(document.activeElement===dx("#name")?hi=2:qi())}),addEventListener("blur",()=>{hi===1&&qi(!1)}),dx("#in").addEventListener("pointerdown",()=>{Gn&&tc(Gn)});let e=window.visualViewport;if(e)for(let t of["resize","scroll"])e.addEventListener(t,()=>document.body.style.setProperty("--kb",Math.max(0,innerHeight-e.height-e.offsetTop).toFixed(0)+"px"))}var Rx={};Ts(Rx,{aimed:()=>Kd,busy:()=>Xi,click:()=>jd,look:()=>wx,moving:()=>yx,now:()=>R3,pad:()=>Ax,setup:()=>Sx,stand:()=>sc,start:()=>Tx,tick:()=>Ex,where:()=>Mx});async function E3(){if(location.protocol!=="file:")try{let n=await fetch("/stars",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8e3)});if(n.ok)return(await n.json()).stars}catch{}}var su=Math.PI/180,A3=1.9,vx=.6,ou=(n,e,t)=>Math.max(e,Math.min(t,n)),OM=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,Rt=null,HM=[],Ms=null,en=null,mn="",Ye=null,Ci=null,Lr=null,au="",ic=null,_x="",Xi=()=>mn!=="",yx=()=>mn==="sit"||mn==="stand",Kd=()=>en!==null,R3=()=>mn,Mx=()=>[Rt.cam.position.x,-Rt.cam.position.z,Ye.floor];function Sx(n){Rt=n;let e=new Gt;n.model.traverse(c=>{c.isMesh&&c.material.name.startsWith("img:imac")&&(c.geometry.computeBoundingBox(),e.copy(c.geometry.boundingBox))});let t=e.max.x-e.min.x,i=e.max.y-e.min.y;Ms={x:(e.min.x+e.max.x)/2,y:(e.min.y+e.max.y)/2,w:e.max.z-e.min.z,h:Math.hypot(t,i),tilt:Math.atan2(t,i)};let s={},r=[];for(let c of n.inst){let o=s[c[0]]=(s[c[0]]??-1)+1;/^(office|bluechair)$/.test(c[0])&&r.push({g:n.lods.find(l=>l.name===c[0]),k:o,x:c[2],z:-c[3],y:c[4],turn:c[5]*su})}for(let[c,o,l,u,h,f]of n.inst){if(c!=="imac")continue;let d=Math.cos(f*su),g=-Math.sin(f*su),v=p=>Math.hypot(p.x-l-d*.8,p.z+u-g*.8),m=r.filter(p=>Math.abs(p.y+.77-h)<.2).sort((p,b)=>v(p)-v(b))[0];!m||v(m)>.45||HM.push({x:l,z:-u,y:h,fx:d,fz:g,turn:f*su,floor:m.y,chair:m,eye:new P(l+d*Ms.x,h+Ms.y,-u+g*Ms.x),host:o===1||o===2?`e${o}r${1+Math.floor((18.04-l)/1.68)}p${1+Math.round(u/.69)}`:"imac"})}let a=Rt.popup;a.firstChild.textContent=Rt.touch?"Tap to log in":"Click to log in",a.onclick=()=>Tx()}var nc=new P,ru=new P,kM=new sa,BM=new Ot(new P,.36);function wx(n=!0){if(!Rt)return;let e=Rt.cam.position,t=en;Rt.cam.getWorldDirection(nc);let i=Math.hypot(nc.x,nc.z)||1,s=1e9;if(en=null,n)for(let a of HM){let c=a.eye.x-e.x,o=a.eye.y-e.y,l=a.eye.z-e.z;if(Math.abs(o+.52)>.5)continue;let u=Math.hypot(c,l);if(u>A3||u<.3||-(c*a.fx+l*a.fz)<u*.3)continue;let h=(c*nc.x+l*nc.z)/u/i;if(h<.84||Math.abs(Math.atan2(o,u)-Math.asin(nc.y))>.85)continue;let f=(1-h)*4+u*.3;f<s&&(s=f,en=a)}en&&Rt.solid.blocked(e,ru.copy(en.eye).setY(en.eye.y+.17))&&(en=null),en&&!ic&&GM();let r=Rt.popup;!!en!=!!t&&r.classList.toggle("on",!!en),en&&(ru.set(en.x,en.y+.57,en.z).project(Rt.cam),r.style.transform=`translate(${ou((ru.x+1)/2*innerWidth,90,innerWidth-90).toFixed(1)}px,${ou((1-ru.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function jd(n,e){return!en||mn||(n||e)&&(kM.setFromCamera(new be(n,e),Rt.cam),BM.center.copy(en.eye),!kM.ray.intersectsSphere(BM))?!1:(Tx(),!0)}function GM(){return ic=Promise.all([Qt("mac").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"text/javascript"}));return import(e).finally(()=>URL.revokeObjectURL(e))}),Qt("imac")]).catch(n=>{throw ic=null,n}),ic.catch(()=>{}),ic}function zM(n){let e=n[0].length,t=n.map((i,s)=>i.map((r,a)=>{if(!s||s===n.length-1||!a)return 0;let c=i[0]-n[s-1][0],o=n[s+1][0]-i[0],l=(r-n[s-1][a])/c,u=(n[s+1][a]-r)/o;return l*u>0?3*(c+o)/((2*o+c)/l+(o+2*c)/u):0}));return i=>{let s=0;for(;s<n.length-2&&i>n[s+1][0];)s++;let r=n[s],a=n[s+1],c=a[0]-r[0],o=ou((i-r[0])/c,0,1),l=o*o,u=l*o,h=[];for(let f=1;f<e;f++)h.push((2*u-3*l+1)*r[f]+(u-2*l+o)*c*t[s][f]+(3*l-2*u)*a[f]+(u-l)*c*t[s+1][f]);return h}}function VM(){let n=innerWidth,e=innerHeight,t=Ms.w/Ms.h,i=n<760||e<480,s=i?Math.max(e,n/t):Math.min(e*.84,n*.94/t);return{small:i,w:s*t,h:s,fov:2*Math.atan(Ms.h*e/s/2/vx)/su}}function WM(){let n=Ye.m,[e,t,i,s,r,a]=Ye.from,c=n.chair,o=Ye.walk,l=R=>[n.x+n.fx*R,n.z+n.fz*R],[u,h]=l(.82),[f,d]=l(.86),g=OM(s,Math.atan2(n.fx,n.fz)),v=(R,F,D)=>R+(F-R)*D,m=Math.cos(Ms.tilt)*vx,p=Math.sin(Ms.tilt)*vx;Ye.cam=zM([[0,e,t,i,s,r,a],[o*.5,v(e,u,.5),t,v(i,h,.5),v(s,g,.4),v(r,-.45,.75),a],[o,u,t,h,v(s,g,.93),-.45,a],[o+.3,u,t-.02,h,g,-.47,a],[o+1.1,f,n.floor+1.17,d,g,-.2,a],[o+2,n.eye.x+n.fx*m,n.eye.y+p,n.eye.z+n.fz*m,g,-Ms.tilt,Ye.frame.fov]]);let b=OM(c.turn,n.turn+Math.PI),S=Math.sign((e-n.x)*n.fz-(i-n.z)*n.fx)||1,[_,E]=l(1.02),[y,x]=l(.94),[M,I]=l(.76);Ye.end=o+2,Ye.chair=zM([[0,c.x,c.z,c.turn],[o*.35,c.x,c.z,c.turn],[o+.1,_,E,b+S*.8],[o+.35,_,E,b+S*.75],[o+1.1,y,x,b],[o+2,M,I,b]])}var aD=new Ce,C3=new $t,P3=new P(0,1,0),I3=new P(1,1,1);function qM(n,e,t,i){n.g.m[n.k].compose(ru.set(e,n.y,t),C3.setFromAxisAngle(P3,i),I3);for(let s of n.g.want)for(let r=0;r<s.length;r++)s[r]===n.k&&(s[r]=-1)}function bx(n){let[e,t,i,s,r,a]=Ye.cam(n),c=Rt.cam,o=ou(Math.min(n,Ye.walk-n)*4,0,1),l=n-Ye.walk-1.05;c.position.set(e,t+(Rt.still?0:-.022*o*Math.abs(Math.sin(n*5.2))-(l>0?.028*Math.exp(-l*6)*Math.sin(l*15):0)),i),c.rotation.set(r,s,0),c.fov!==a&&(c.fov=a,c.updateProjectionMatrix()),qM(Ye.m.chair,...Ye.chair(n))}function Tx(){if(!en||mn)return;let n=en,e=Rt.cam.position,t=Rt.cam.rotation;Rt.calm(),mn="sit",_x=innerWidth+"x"+innerHeight,Ye={m:n,floor:n.floor,from:[e.x,e.y,e.z,t.y,t.x,Rt.cam.fov],walk:ou(Math.hypot(n.x+n.fx*.82-e.x,n.z+n.fz*.82-e.z)/1.4,.5,1.2),t:0,sat:!1,frame:VM()},WM(),en=null,Rt.popup.classList.remove("on"),document.body.classList.add("seated"),Ci=document.createElement("div"),Ci.id="mac",Ci.className="ph-no-capture",Ci.tabIndex=-1,document.body.append(Ci),Ci.focus({preventScroll:!0}),document.pointerLockElement&&document.exitPointerLock(),window.watch("computer_opened"),Rt.still&&(Ye.t=Ye.end)}async function L3(){let n=Ye,e=ic??GM(),t;try{t=await e}catch(i){console.warn("no Mac",i),Ye===n&&sc();return}Ye!==n||mn!=="use"||(au=URL.createObjectURL(new Blob([t[1]],{type:"image/avif"})),Lr=t[0].open(Ci,{host:Ye.m.host,stars:E3,wall:au,touch:Rt.touch,sound:{off:()=>Ai.muted,toggle:Nl},chime:()=>{Qg(),window.watch("computer_login")},leave:sc}),Xd(),visualViewport?.addEventListener("resize",Xd))}function Xd(){if(!Lr)return;let n=Ye.frame,e=window.visualViewport,t=n.small&&e?e.height:innerHeight;Lr.fit(n.small?{small:!0,x:0,y:e?e.offsetTop:0,w:innerWidth,h:t}:{small:!1,x:(innerWidth-n.w)/2,y:(innerHeight-n.h)/2,w:n.w,h:n.h})}function sc(){if(mn!=="sit"&&mn!=="use")return;mn="stand",visualViewport?.removeEventListener("resize",Xd),Lr?.close(),Lr=null,au&&URL.revokeObjectURL(au),au="";let n=Ci;Ci=null,n.style.pointerEvents="none",n.style.opacity=0,setTimeout(()=>n.remove(),260),Ye.sat&&Qf(!1),Rt.lock(),Rt.still&&(Ye.t=0)}function Ex(n){let e=innerWidth+"x"+innerHeight,t=e!==_x;if(t&&(_x=e,Ye.frame=VM(),WM(),Xd()),mn==="use")return t&&bx(Ye.end),t;if(mn==="sit")Ye.t=Math.min(Ye.end,Ye.t+n),!Ye.sat&&Ye.t>Ye.walk+1&&(Ye.sat=!0,Qf(!0)),bx(Ye.t),Ye.t===Ye.end&&(mn="use",L3());else if(Ye.t=Math.max(0,Ye.t-n*1.35),bx(Ye.t),!Ye.t){let i=Ye.m.chair;qM(i,i.x,i.z,i.turn),mn="",Rt.cam.fov=innerWidth<innerHeight?84:72,Rt.cam.updateProjectionMatrix(),document.body.classList.remove("seated")}return!0}function Ax(n,e){e?sc():n&&Lr?.guest()}for(let n of["keydown","keyup"])addEventListener(n,e=>{mn&&(!Ci||!Ci.contains(e.target)?(e.stopPropagation(),/^(Tab|Space|Arrow)/.test(e.code)&&mn!=="use"&&e.preventDefault(),e.code==="Escape"&&n==="keydown"&&!Lr?sc():Ci?.focus({preventScroll:!0})):(mn==="sit"||!Lr)&&(e.stopPropagation(),e.code==="Escape"&&n==="keydown"&&sc()))},!0);var Jx={};Ts(Jx,{ITEMS:()=>Vn,active:()=>Kx,aim:()=>Vx,aimed:()=>$s,buy:()=>ap,close:()=>er,count:()=>Ca,find:()=>Gx,follow:()=>cp,hint:()=>Wx,key:()=>jx,machines:()=>rp,models:()=>Hx,move:()=>ac,open:()=>cc,pressed:()=>Yx,say:()=>Pa,setup:()=>zx,shown:()=>gn,step:()=>pu,toggle:()=>Q3,use:()=>aS,using:()=>op});var Yd={items:{betop:{name:"Be Top",price:2,kind:"eat"},king:{name:"King Chocolat Cookies",price:2,kind:"eat"},eyoo:{name:"Eyoo Cream Up",price:2,kind:"eat"},capri:{name:"Capri Choco",price:2,kind:"eat"},genova:{name:"Genova Autentico",price:2,kind:"eat"},bono:{name:"Bono Cover",price:2,kind:"eat"},cola:{name:"Coca-Cola",price:4,kind:"drink"},zero:{name:"Coca-Cola Zero",price:4,kind:"drink"},fanta:{name:"Fanta",price:4,kind:"drink"},sprite:{name:"Sprite",price:4,kind:"drink"},hawai:{name:"Hawai",price:4,kind:"drink"},poms:{name:"Pom's",price:4,kind:"drink"},pulpy:{name:"Cappy Pulpy",price:4,kind:"drink"},ciel:{name:"Ciel water",price:2,kind:"drink"},espresso:{name:"Espresso",price:1,kind:"coffee",top:"#a8672f",fill:.45,sec:2.2},double:{name:"Double espresso",price:1,kind:"coffee",top:"#9a5a28",fill:.7,sec:3.2},macchiato:{name:"Macchiato",price:1,kind:"coffee",top:"#d9b288",fill:.55,sec:2.6},cappuccino:{name:"Cappuccino",price:1,kind:"coffee",top:"#f1e2cb",fill:.92,sec:3.6},chococino:{name:"Chocolate cappuccino",price:1,kind:"coffee",top:"#c99a72",fill:.92,sec:3.8},mocaccino:{name:"Mocaccino",price:1,kind:"coffee",top:"#8d5a3a",fill:.9,sec:3.6},lattemacchiato:{name:"Latte macchiato",price:1,kind:"coffee",top:"#ecd9bd",fill:.92,sec:3.8},milk:{name:"Hot milk",price:1,kind:"coffee",top:"#fbf7ee",fill:.9,sec:3.2},decaf:{name:"Decaf coffee",price:1,kind:"coffee",top:"#a56a36",fill:.55,sec:2.4},decafmacchiato:{name:"Decaf macchiato",price:1,kind:"coffee",top:"#dcb991",fill:.6,sec:2.7},decafcappuccino:{name:"Decaf cappuccino",price:1,kind:"coffee",top:"#f3e6d2",fill:.92,sec:3.6},barley:{name:"Barley coffee",price:1,kind:"coffee",top:"#7a4a26",fill:.7,sec:2.8},barleymacchiato:{name:"Barley macchiato",price:1,kind:"coffee",top:"#cba57c",fill:.72,sec:3},ginseng:{name:"Ginseng coffee",price:1,kind:"coffee",top:"#c79a68",fill:.75,sec:3},tea:{name:"Lemon tea",price:1,kind:"coffee",top:"#c9822f",fill:.9,sec:3.2},water:{name:"Hot water",price:1,kind:"coffee",top:"#cfdcdd",fill:.9,sec:2.8}},coffees:[["espresso","double","macchiato","cappuccino","chococino","mocaccino","lattemacchiato","milk"],["decaf","decafmacchiato","decafcappuccino","barley","barleymacchiato","ginseng","tea","water"]],machines:{coffee:{kind:"coffee",x:.328,cols:[-.0605,.1085],rows:[1.33,1.283,1.236,1.189,1.142,1.095,1.048,1.001],w:.161,h:.043,niche:[-.076,.124,.7,.93]},coffeeart:{kind:"coffee",x:.327,cols:[-.1385,.0081],rows:[1.2603,1.2172,1.1749,1.1332,1.0908,1.0484,1.0067,.9657],w:.143,h:.0365,niche:[-.148,.042,.693,.916]},snack:{kind:"snack",x:.352,from:-.265,to:.265,tray:.24,rows:[[1.6,.19,["betop","king","eyoo","capri","bono"]],[1.39,.2,["eyoo","genova","capri","bono","betop"]],[1.17,.2,["betop","king","eyoo","capri","genova","bono"]],[.935,.225,["cola","zero","fanta","sprite","hawai","poms"]],[.7,.225,["pulpy","ciel","cola","fanta","sprite","ciel"]],[.465,.225,["ciel","hawai","poms","pulpy","zero","cola"]]]},snackc:{kind:"snack",x:.352,from:-.3,to:.16,tray:.24,rows:[[1.6,.19,["genova","bono","capri","king","eyoo"]],[1.39,.2,["bono","capri","betop","genova","king"]],[1.17,.2,["king","eyoo","bono","betop","capri"]],[.935,.225,["cola","zero","fanta","sprite","ciel"]],[.7,.225,["hawai","poms","pulpy","cola","ciel"]],[.465,.225,["ciel","sprite","zero","fanta","hawai"]]]}}};var Cx={betop:{cell:[.01042,.01562,.3099,.15234],long:"x",size:[.19,.058],line:[[0,.4429],[.0109,.5],[.987,.5],[1,.4429]]},king:{cell:[.01042,.19531,.3099,.33691],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},eyoo:{cell:[.01042,.375,.3099,.5166],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},capri:{cell:[.33854,.01562,.63802,.21191],long:"x",size:[.165,.072],line:[[0,.5],[.0609,.494],[.137,.4243],[.187,.4048],[.4109,.4036],[.8109,.4191],[.837,.4289],[.887,.4767],[.9609,.4981],[1,.4995]]},genova:{cell:[.83984,.01562,.97982,.46484],long:"y",size:[.165,.077],line:[[0,.5],[.0609,.4998],[.1109,.4265],[.137,.4049],[.487,.3814],[.737,.3965],[.837,.3941],[.887,.4174],[.9609,.4972],[1,.5]]},bono:{cell:[.33854,.24414,.63802,.3877],long:"x",size:[.175,.056],line:[[0,.4988],[.0609,.4718],[.087,.4307],[.1109,.3754],[.137,.3546],[.537,.3776],[.8109,.381],[.887,.4071],[.9609,.4864],[1,.4992]]},cola:{cell:[.01562,.52344,.09896,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},zero:{cell:[.11719,.52344,.20052,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},ciel:{cell:[.21875,.52344,.30339,.97266],long:"y",size:[.21,.0593],line:[[0,.2361],[.0609,.2422],[.087,.2035],[.1109,.2313],[.137,.2819],[.1609,.3562],[.2109,.4583],[.237,.4861],[.2609,.5],[.5109,.496],[.587,.474],[.737,.4531],[.787,.4531],[.837,.4778],[.9109,.4843],[.9609,.4548],[.987,.4118],[1,.3669]]},pulpy:{cell:[.32161,.52344,.38932,.97266],long:"y",size:[.2,.0452],line:[[0,.3422],[.0109,.3536],[.137,.359],[.1609,.415],[.187,.4605],[.237,.4949],[.9609,.5],[1,.4728]]},fanta:{cell:[.40755,.52344,.48698,.97266],long:"y",size:[.21,.0557],line:[[0,.2289],[.0609,.241],[.087,.1995],[.1109,.2144],[.1609,.3801],[.187,.4381],[.2109,.473],[.287,.5],[.5109,.5],[.6109,.4499],[.6609,.401],[.687,.3863],[.737,.4002],[.8109,.4609],[.887,.4917],[.937,.4913],[.9609,.4599],[.987,.4006],[1,.3517]]},sprite:{cell:[.50521,.52344,.58594,.97266],long:"y",size:[.21,.0566],line:[[0,.2266],[.087,.2309],[.1109,.2065],[.1609,.2518],[.287,.4502],[.337,.5],[.6609,.4922],[.9109,.4909],[.9609,.4721],[.987,.4315],[1,.3954]]},hawai:{cell:[.60417,.52344,.67188,.97266],long:"y",size:[.21,.0475],line:[[0,.2108],[.037,.2176],[.0609,.1306],[.137,.1468],[.187,.2494],[.237,.3766],[.2609,.4205],[.3609,.4755],[.637,.5],[.9609,.5],[.987,.4611],[1,.4252]]},poms:{cell:[.6901,.52344,.76302,.97266],long:"y",size:[.2,.0487],line:[[0,.2512],[.0109,.2622],[.087,.2622],[.1109,.2277],[.1609,.2946],[.187,.3347],[.3609,.4721],[.437,.4872],[.6109,.4963],[.9109,.4559],[.9609,.3996],[1,.2925]]},tag2:{cell:[.8958333333333334,.546875,.9791666666666666,.6015625]},tag4:{cell:[.8958333333333334,.634765625,.9791666666666666,.689453125]}};var Qd={};Ts(Qd,{KEY:()=>Jd,MAX:()=>U3,START:()=>F3,balance:()=>lu,can:()=>Dx,earn:()=>k3,money:()=>Dr,on:()=>$d,pay:()=>Nx,refuse:()=>Ux,show:()=>Fx});var F3=20,Jd="wallet",U3=1e6,XM=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e6,Lx=n=>{if(!XM(n)||!n)throw new RangeError(`a price must be a whole number of dirhams above 0, not ${n}`);return n},Ki=20,Px=!0,Ix=new Set;function O3(){try{let n=JSON.parse(localStorage.getItem(Jd))?.balance;return XM(n)?n:null}catch{return null}}var Zd=()=>(Px&&(Ki=O3()??Ki),Ki);function KM(n,e,t){Ki=n;try{localStorage.setItem(Jd,JSON.stringify({balance:n})),Px=!0}catch{Px=!1}jM(e,t)}var jM=(n,e="")=>{for(let t of[...Ix])try{t({balance:Ki,change:n,what:e})}catch(i){console.error(i)}};Zd();var lu=()=>Ki,Dx=n=>Ki>=Lx(n),Dr=n=>`${n} DH`;function Nx(n,e){return Lx(n),Zd()<n?!1:(KM(Ki-n,-n,e),!0)}function k3(n,e){return Lx(n),KM(Math.min(1e6,Zd()+n),n,e),Ki}function $d(n){return Ix.add(n),()=>Ix.delete(n)}globalThis.addEventListener?.("storage",n=>{if(n.key!==Jd)return;let e=Ki;Zd()!==e&&jM(0)});var cu=null,YM=n=>{cu&&(cu.classList.remove("pop","no"),cu.offsetWidth,cu.classList.add(n))};function Fx(n){cu=n;let e=()=>{n.querySelector("b").textContent=Dr(Ki)};e(),$d(({change:t})=>{e(),t&&YM("pop")})}var Ux=()=>YM("no");var Vn=Yd.items,fi=n=>document.querySelector(n),JM=2.3,eS=(n,e,t)=>Math.max(e,Math.min(t,n)),hu=n=>(n=eS(n,0,1),n*n*(3-2*n)),Zs,tp,Bx,Ox=!1,oc=null,Ss=null,rp=[],Nr=[],fu=[],$s=null,Qs={},kx=!0,B3=(n,e)=>Number.isInteger(n)&&n>0?Math.min(n,e):0;function np(){if(!kx)return;let n;try{n=JSON.parse(localStorage.getItem("bag"))}catch{return}if(n){Qs={};for(let e in Vn){let t=B3(n.items?.[e],999);t&&(Qs[e]=t)}}}function tS(){try{localStorage.setItem("bag",JSON.stringify({items:Qs})),kx=!0}catch{kx=!1}}var Ca=n=>n?Math.max(0,(Qs[n]||0)-Nr.filter(e=>e.id===n).length):Object.keys(Qs).reduce((e,t)=>e+Ca(t),0);function zx(n){({sc:Zs,cam:tp,hooks:Bx,touch:Ox}=n),np();for(let[t,,i,s,r,a]of n.inst){let c=Yd.machines[t];if(!c)continue;let o=new lt;o.position.set(i,r,-s),o.rotation.y=a*Math.PI/180,o.updateMatrixWorld(!0),Zs.add(o);let l=[];if(c.kind==="coffee")Yd.coffees.forEach((u,h)=>u.forEach((f,d)=>l.push({id:f,y:c.cols[h],z:c.rows[d],w:c.w,h:c.h})));else for(let[u,h,f]of c.rows){let d=(c.to-c.from)/f.length;f.forEach((g,v)=>l.push({id:g,y:c.from+(v+.5)*d,z:u+h/2,w:d,h,floor:u}))}rp.push({n:t,d:c,at:o,x:i,y:s,z:r,slots:l,back:o.matrixWorld.clone().invert(),work:null})}let e=new Xt({color:"#ffffff",toneMapped:!1,fog:!1});Js=new lt;for(let t=0;t<4;t++)Js.add(new st(new si(1,1,1),e));Js.visible=!1,Zs.add(Js),$d(()=>{gn&&sp()}),addEventListener("storage",t=>{t.key==="bag"&&(np(),ip(),gn&&sp())}),fi("#bag").onclick=()=>cc(),fi("#inv .x").onclick=()=>er(),fi("#inv").addEventListener("pointerdown",t=>{t.target.id==="inv"&&er()}),ip()}var nS=null,Hx=n=>{oc=n,n["T|snack"].traverse(e=>{/^img:items/.test(e.material?.name)&&(nS=e.material)})},Js=null,Pi=new P,uu=new P;function Gx(n,e,t){let i=null;if(!oc)return null;for(let s of rp){if(Math.abs(t-s.z)>1.2||Math.hypot(n.x-s.at.position.x,n.z-s.at.position.z)>JM+1||(Pi.copy(n).applyMatrix4(s.back),uu.copy(e).transformDirection(s.back),uu.x>-.05))continue;let r=(s.d.x-Pi.x)/uu.x;if(r<0||r>JM)continue;let a=-(Pi.z+uu.z*r),c=Pi.y+uu.y*r,o=s.slots.find(l=>Math.abs(a-l.y)<l.w/2&&Math.abs(c-l.z)<l.h/2);o&&(!i||r<i.d)&&(i={m:s,s:o,d:r})}return i}function Vx(n){if($s=n,Js.visible=!!n,!n)return;let{m:e,s:t}=n,i=.004,s=t.w/2-i,r=t.h/2-i,a=e.d.x+.008;Js.position.copy(e.at.position),Js.quaternion.copy(e.at.quaternion),Js.children.forEach((c,o)=>{let l=o<2,u=o%2?1:-1;c.position.set(a,t.z+(l?0:u*r),-(t.y+(l?u*s:0))),c.scale.set(.002,l?r*2+i:i,l?i:s*2+i)}),Js.children[0].material.color.set(e.work?"#ffb020":"#ffffff")}function Wx(n,e,t){if($s){let{m:s,s:r}=$s,a=Vn[r.id];return s.work?`Your ${Vn[s.work].name.toLowerCase()} is on its way`:Dx(a.price)?(Ox?"Tap here":"Press E or click")+` to buy ${a.name}, ${Dr(a.price)}`:`${a.name} costs ${Dr(a.price)}, you have ${Dr(lu())}`}let i=oc&&rp.find(s=>Math.abs(n-s.z)<1.2&&z3(s,e,t));return i?(Ox?"Look at or tap ":"Look at ")+(i.d.kind==="coffee"?"a coffee button":"a snack or a drink")+" to buy it":""}var z3=(n,e,t)=>(Pi.set(e,n.z,-t).applyMatrix4(n.back),Pi.x>.3&&Pi.x<1.7&&Math.abs(Pi.z)<.7),rc=(n,e,t,i)=>(Pi.set(e,i,-t).applyMatrix4(n.at.matrixWorld),[Pi.x,-Pi.z,Pi.y]),qx=n=>(n.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.frustumCulled=!1)}),n),iS=n=>{let e=oc["T|item_"+n].clone();return e.position.set(0,0,0),qx(new lt().add(e))};function ap(n=$s){if(!n||!oc)return!1;let{m:e,s:t}=n,i=Vn[t.id];if(e.work)return!0;let s=rc(e,e.d.x,t.y,t.z);return Nx(i.price,i.name)?(np(),Qs[t.id]=(Qs[t.id]||0)+1,tS(),oi("coin",s),window.watch("item_bought",{item:i.name,price:i.price,kind:i.kind}),i.kind==="coffee"?G3(e,t,i):H3(e,t),!0):(oi("refuse",s),Ux(),Pa(`Not enough money. You have ${Dr(lu())}`),!0)}function H3(n,e){let t=iS(e.id);t.traverse(o=>{o.isMesh&&(o.material=nS)});let i=Cx[e.id],s=e.w>.25,r=i.size[0];!s&&i.long==="x"&&(t.children[0].rotation.x=Math.PI/2),s&&t.scale.setScalar(1.3);let c=e.floor+(s?.107:r/2);t.position.set(.27,c,-e.y),n.at.add(t),oi("spiral",rc(n,.3,e.y,c)),Nr.push({o:t,m:n,id:e.id,t:0,z:c,v:0,phase:"push"})}function G3(n,e,t){let[i,s,r]=n.d.niche,a=(i+s)/2,c=sS(e.id,0);c.position.set(.24,r+.012+.05,-a),n.at.add(c),n.work=e.id;let o=[-1,1].map(l=>{let u=new st(new yo(.0022,.0018,1,8),new yn({color:"#4a2412",roughness:.15}));return u.position.set(.24,0,-a+l*.014),u.visible=!1,n.at.add(u),u});Nr.push({o:c,m:n,id:e.id,t:0,phase:"brew",sec:t.sec,fill:t.fill,pipes:o,base:r+.012,y:a,done:{}})}var Xx={h:.086,r0:.026,r1:.037},V3=new yn({color:"#f6f1e6",roughness:.75}),W3=new yn({color:"#7a4a2b",roughness:.9});function sS(n,e){let t=new lt,{h:i,r0:s,r1:r}=Xx,a=(l,u)=>new be(l,u),c=l=>s+(r-s)*l/i;t.add(new st(new Mo([a(1e-4,.003),a(s-.002,.003),a(r-.0012,i),a(r+.0016,i+8e-4),a(r+.0016,i-.002),a(r,i-.0025),a(s,0),a(1e-4,0)].reverse(),32),V3)),t.add(new st(new Mo([a(c(i*.24)+9e-4,i*.24),a(c(i*.72)+9e-4,i*.72)],32),W3));let o=new st(new _o(1,32),new yn({color:Vn[n].top,roughness:.3}));o.rotation.x=-Math.PI/2,t.add(o);for(let l of t.children)l!==o&&(l.material.side=mt);return t.userData.level=l=>{let u=.006+(i-.014)*l;o.position.y=u,o.scale.setScalar(c(u)-.0014),o.visible=l>.02},t.userData.level(e),qx(t)}function q3(n){Zs.remove(n.o),ip(!0),Pa(`${Vn[n.id].name} is in your bag`),gn&&sp()}var X3=(n,e=.7)=>new yn({color:n,roughness:e,side:mt}),K3={},rS=(n,e)=>K3[n]??=X3(n,e);function ZM(n,e){let t=new lt,i=(c,o,l,u=0,h=0,f=0)=>{let d=new st(c,rS(o,l));return d.position.set(u,h,f),t.add(d),d},s=Math.PI*2*e,r=Math.PI*.5,a=(c,o,l,u)=>i(new yo(c,c,o,Math.max(6,Math.round(40*e)),1,!1,r,s),l,.8,0,0,u).rotation.x=Math.PI/2;if(n==="eyoo")a(.027,.005,"#1d1512",-.0065),a(.0255,.006,"#f8f4ec",0),a(.027,.005,"#1d1512",.0065);else if(n==="king"){a(.032,.01,"#c78a45",0);for(let c=0;c<16;c++){let o=c*.618%1,l=r+o*Math.PI*2,u=.028*Math.sqrt((c+.5)/16);o<e-.03&&i(new ta(.0032,8,6),"#3a1c0e",.4,Math.sin(l)*u,-Math.cos(l)*u,.005)}}else if(n==="betop"){let c=i(new Yc(.02,.0105,14,Math.max(6,Math.round(36*e)),s),"#4a2212",.28);if(c.rotation.z=r,e<1)for(let o of[r,r+s])i(new _o(.0088,14),"#d99a4c",.8,Math.cos(o)*.02,Math.sin(o)*.02,0).rotation.set(Math.PI/2,o+(o===r?Math.PI:0),0,"ZXY")}else{let c=.085*e,o=-.0425+c/2,l={capri:.03,genova:.034,bono:.024}[n],u=n!=="capri",h=n==="genova"?5:7;for(let f=0;f<h;f++){let d=-l/2+(f+.5)*l/h,g=f%2;i(new si(c-(u?.002:0),l/h,.026),g?"#4a2616":n==="genova"?"#eec95f":"#e0b36d",.85,o,d,0)}if(u){for(let f of[-1,1])i(new si(c,.003,.032),"#5a2b16",.3,o,f*(l/2+.0015),0);for(let f of[-1,1])i(new si(c,l+.006,.003),"#5a2b16",.3,o,0,f*.0145);i(new si(.003,l+.006,.032),"#5a2b16",.3,-.0425,0,0)}}return t.rotation.set(.3,/eyoo|king|betop/.test(n)?.35:-.6,.1),qx(t)}var j3=(n,e)=>{for(let t=0;t<9;t++){let i=new st(new si(.003,.003,.003),rS(n,.8));i.scale.setScalar(.5+Math.random()),i.position.copy(e),Zs.add(i),fu.push({m:i,t:0,v:new P((Math.random()-.5)*.5,Math.random()*.35,(Math.random()-.5)*.5)})}},op=()=>Ss?.id??null,Kx=()=>!!(Ss||Nr.length||fu.length);function aS(n){let e=Vn[n];if(np(),!Ca(n)||!oc)return!1;if(Ss)return Pa(`Finish your ${Vn[Ss.id].name} first`),!1;--Qs[n]<=0&&delete Qs[n],tS(),ip(),er();let t=new lt,i=e.kind==="coffee"?sS(n,e.fill):iS(n);return e.kind==="coffee"?i.position.y=-Xx.h/2:i.rotation.y=-Math.PI/2,t.add(i),Zs.add(t),Ss={id:n,i:e,g:t,o:i,t:0,n:0,mouth:0,tilt:0},!0}var Y3={eyoo:"#1d1512",king:"#c78a45",betop:"#4a2212",capri:"#e0b36d",genova:"#eec95f",bono:"#46200f"};function J3(n){let e=Ss,t=e.t;e.t+=n;let i=o=>t<o&&e.t>=o,s=e.i.kind==="eat",r=s?[1.5,2.15,2.8]:[1.1,1.75,2.4],a=s?3.2:3.3;s?(i(.55)&&oi("wrapper"),i(1)&&(e.g.remove(e.o),e.o=ZM(e.id,1),e.g.add(e.o))):e.i.kind==="drink"&&i(.55)&&oi("cap");for(let o of r)i(o)&&(e.n++,s?(oi("bite"),e.g.remove(e.o),j3(Y3[e.id],e.g.position),e.n<3&&(e.o=ZM(e.id,1-e.n/3),e.g.add(e.o))):(oi("gulp"),e.i.kind==="coffee"&&e.o.userData.level(e.i.fill*(1-e.n/3))));let c=0;for(let o of r)c=Math.max(c,1-Math.abs(e.t-o)/.34);c=hu(c),e.mouth+=(c-e.mouth)*(1-Math.exp(-n*14)),s||(e.tilt+=((e.t>r[0]-.4&&e.t<r[2]+.3?.55+.5*c:0)-e.tilt)*(1-Math.exp(-n*9))),e.t>=a&&(Zs.remove(e.g),Ss=null,Pa(`${e.i.name}, finished. Bsaha!`))}function pu(n){for(let e of[...Nr]){e.t+=n;let t=e.o.position;if(e.phase==="push")t.x=.27+.062*hu(e.t/.6),e.t>.6&&(e.phase="fall");else if(e.phase==="fall")e.v+=9.8*n,t.y-=e.v*n,e.o.rotation.z-=n*1.1,t.y<.3&&(oi("drop",rc(e.m,.4,-t.z,.2)),e.phase="tray",e.t=0,e.o.visible=!1);else if(e.phase==="tray")e.t>.4&&(t.set(e.m.d.x+.05,e.m.d.tray,t.z),e.o.rotation.z=0,e.o.visible=!0,$M(e));else if(e.phase==="brew"){let i=e.done,s=(e.t-.55)/e.sec;t.y=e.base+.05*(1-Math.min(1,(e.t/.22)**2)),e.t>.22&&!i.a&&(i.a=1,oi("cup",rc(e.m,.3,e.y,e.base))),s>=0&&!i.b&&(i.b=1,oi("pour",rc(e.m,.3,e.y,e.base+.1),e.sec));let r=e.fill*eS(s,0,1),a=e.m.d.niche[3]-.06,c=e.base+.006+(Xx.h-.014)*r;e.o.userData.level(r);for(let o of e.pipes)o.visible=s>0&&s<1,o.scale.y=a-c,o.position.y=(a+c)/2,o.scale.x=o.scale.z=.85+.3*Math.random();s>=1&&!i.c&&(i.c=1,oi("ready",rc(e.m,.3,e.y,e.base))),e.t>.55+e.sec+.55&&(e.pipes.forEach(o=>{e.m.at.remove(o),o.geometry.dispose()}),e.m.work=null,$M(e))}else e.phase==="take"&&e.t>=.55&&(Nr.splice(Nr.indexOf(e),1),q3(e))}for(let e of[...fu])e.t+=n,e.v.y-=9.8*n,e.m.position.addScaledVector(e.v,n),e.t>.7&&(Zs.remove(e.m),fu.splice(fu.indexOf(e),1));Ss&&J3(n)}function $M(n){n.phase="take",n.t=0,Zs.attach(n.o),n.from=n.o.position.clone(),n.k=n.o.scale.x}var ep=new P;function cp(){for(let n of Nr)if(n.phase==="take"){let e=hu(n.t/.55);ep.set(.16,-.26,-.42).applyMatrix4(tp.matrixWorld),n.o.position.lerpVectors(n.from,ep,e),n.o.position.y+=.08*Math.sin(e*Math.PI),n.o.scale.setScalar(n.k*(1-.45*e))}if(Ss){let n=Ss,e=hu(n.t/.35)*(1-(n.i.kind==="eat"?0:hu((n.t-2.95)/.35))),t=n.mouth,i=n.i.kind!=="eat";ep.set(.11-.09*t,-.42+.31*e+(i?-.035:.02)*t,-.36+.12*t).applyMatrix4(tp.matrixWorld),n.g.position.copy(ep),n.g.quaternion.copy(tp.quaternion),i&&n.g.rotateX(n.tilt)}}var gn=!1,du=null,QM=0;function ip(n){let e=Ca(),t=fi("#bag"),i=fi("#bag i");i.textContent=e>99?"99+":e,i.hidden=!e,t.setAttribute("aria-label",`Open your bag. ${e===1?"1 thing":e+" things"} inside`),n&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"))}function Pa(n){let e=fi("#note");e.textContent=n,e.classList.add("on"),clearTimeout(QM),QM=setTimeout(()=>e.classList.remove("on"),2600)}var Z3=n=>`<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true"><path d="M13 14h34l-5 40a3 3 0 0 1-3 2.6H21a3 3 0 0 1-3-2.6z" fill="#f6f1e6" stroke="#d8cdb8"/><path d="M14.7 25h30.600l-2.200 18H16.900z" fill="#7a4a2b"/><ellipse cx="30" cy="14" rx="17.5" ry="5.5" fill="#fffaf0" stroke="#d8cdb8"/><ellipse cx="30" cy="14.6" rx="14.8" ry="3.9" fill="${n}"/></svg>`;function $3(n){let e=document.createElement("span");if(e.className="pic",Vn[n].kind==="coffee")return e.innerHTML=Z3(Vn[n].top),e;let[t,i,s,r]=Cx[n].cell,a=(s-t)*1536,c=(r-i)*1024,o=Math.min(84/a,84/c),l=document.createElement("span");return Object.assign(l.style,{width:a*o+"px",height:c*o+"px",backgroundSize:`${1536*o}px ${1024*o}px`,backgroundPosition:`${-t*1536*o}px ${-i*1024*o}px`}),du&&(l.style.backgroundImage=`url(${du})`),l.className="cut",e.append(l),e}function sp(){let n=fi("#inv ul"),e=Object.keys(Vn).filter(Ca),t=document.activeElement?.dataset?.id;n.replaceChildren(...e.map(i=>{let s=Vn[i],r=document.createElement("li"),a=document.createElement("b"),c=document.createElement("button");a.textContent=s.name;let o=document.createElement("small");return o.textContent="\xD7 "+Ca(i),c.type="button",c.textContent=s.kind==="eat"?"Eat":"Drink",c.setAttribute("aria-label",`${c.textContent} ${s.name}, you have ${Ca(i)}`),c.dataset.id=i,c.onclick=()=>aS(i),r.append($3(i),a,o,c),r})),fi("#inv .none").hidden=!!e.length,fi("#inv .sum").textContent=`You have ${Dr(lu())} in your wallet.`,t&&n.querySelector(`[data-id=${t}]`)?.focus()}function cc(){gn||!Bx.open()||(gn=!0,fi("#inv").hidden=!1,document.body.classList.add("bagged"),sp(),(fi("#inv li button")??fi("#inv .x")).focus({preventScroll:!0}),du||Qt("items").then(n=>{du=URL.createObjectURL(new Blob([n],{type:"image/avif"})),gn&&document.querySelectorAll("#inv .cut").forEach(e=>e.style.backgroundImage=`url(${du})`)}).catch(n=>console.warn("no product pictures",n)))}function er(){gn&&(gn=!1,fi("#inv").hidden=!0,document.body.classList.remove("bagged"),document.activeElement?.blur?.(),Bx.close())}var Q3=()=>gn?er():cc();function jx(n){return gn?(!n.repeat&&(n.code==="Escape"||n.code==="KeyI")?er():/^Arrow/.test(n.code)?(ac(/Left|Up/.test(n.code)?-1:1),n.preventDefault()):n.code==="Tab"&&(ac(n.shiftKey?-1:1),n.preventDefault()),!0):!1}function ac(n){let e=[...document.querySelectorAll("#inv button")],t=e.indexOf(document.activeElement);e[(t+n+e.length)%e.length]?.focus()}var Yx=()=>document.activeElement?.closest?.("#inv")&&document.activeElement.click();var qt=null,St=n=>document.querySelector(n),tt=new Nf({antialias:!0,canvas:St("#c"),powerPreference:"high-performance"}),Oa=Math.PI/180,$e=new dr;$e.fog=new Hc(new Me("#c3d0da"),150,560);var ve=new Zt(72,1,.09,720);ve.rotation.order="YXZ";Ve.tonemapping_pars_fragment=Ve.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );","color = agxDefaultContrastApprox( color ); color = pow( max( vec3( 0. ), color ), vec3( 1.22 ) ); color = max( vec3( 0. ), mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, 1.32 ) );");tt.toneMapping=ol;tt.toneMappingExposure=1.5;tt.shadowMap.enabled=!0;tt.shadowMap.type=ra;tt.shadowMap.autoUpdate=!1;{let n=new ta(640,32,24),e=[],t=new Me(.13,.36,1.15),i=new Me(1.35,1.75,2.2),s=n.attributes.position;for(let a=0;a<s.count;a++){let c=i.clone().lerp(t,Math.pow(Math.max(0,s.getY(a)/640),.6));e.push(c.r,c.g,c.b)}n.setAttribute("color",new at(e,3));let r=new st(n,new Xt({vertexColors:!0,side:rn,fog:!1,depthWrite:!1}));r.renderOrder=-1,r.frustumCulled=!1,$e.add(r),$e.userData.sky=r}var ws=new ia(new Me(1,.93,.82),5.5);ws.position.set(-18,48,52);ws.target.position.set(20,4,-6);$e.add(ws,ws.target);ws.castShadow=!0;ws.shadow.mapSize.set(4096,4096);Object.assign(ws.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130});ws.shadow.bias=-6e-4;ws.shadow.normalBias=.04;var vu=Math.min(devicePixelRatio,2),lb=()=>{let n=innerWidth,e=innerHeight;tt.setPixelRatio(vu),tt.setSize(n,e,!1),ve.aspect=n/e,!Xi()&&!qt?.busy()&&(ve.fov=n<e?84:72),ve.updateProjectionMatrix()};addEventListener("resize",lb);lb();var dc=new Wf,vp=1.7,Sn=.28,ze=new ua(new P,new P,Sn),ft=new P,Ni=0,kr=0,hn=!1,ir=!1,ub=window.AWAY,nr=ub?[169.9,-321.9,0,-179,4]:[21.5,-59,0,1,4];function _p([n,e,t,i,s=0]){ze.start.set(n,t+Sn+.02,-e),ze.end.set(n,t+vp-Sn+.02,-e),ft.set(0,0,0),Ni=i*Oa,kr=s*Oa}var Mn={},rr={x:0,y:0},ei=()=>ze.start.x,wn=()=>-ze.start.z,xn=()=>ze.start.y-Sn,bS=n=>{ze.start.y+=n,ze.end.y+=n},Di=[],vS=n=>n*n*(3-2*n),Pe={...Qy(),err:0},Na=[],Cu=[[],[],[],[],[]],Pu=[],_S=()=>Math.abs(ve.position.x-Mt)<1.25&&ve.position.z<-14.62&&ve.position.z>-17.2&&Math.abs(ve.position.y-Pe.z-1.5)<1,Yi=()=>Math.abs(ei()-Mt)<1.25&&wn()>14.62&&wn()<17.2&&Math.abs(xn()-Pe.z)<.6,eC=()=>U0(Pe,ei(),wn(),xn())||Vd((n,e,t)=>U0(Pe,n,e,t)),yS=()=>Yi()||Math.abs(ei()-Mt)>1.9||wn()<11.7||wn()>14.7?-1:Aa.findIndex(n=>Math.abs(n-xn())<.5);function xc(n){eM(Pe,n),ox(n)}function MS(n){n.on=!n.on&&!n.lock,n.lock||cx(Di.indexOf(n),n.on)}function mp(n){let e=Yi(),t=Pe.z;if(Pe.err){let s=Math.abs(Pe.err)<.002?Pe.err:Pe.err*(1-Math.exp(-n*6));Pe.z+=s,Pe.err-=s}O0(Pe,n,eC),e&&Pe.z!==t&&bS(Pe.z-t);let i=vS(Pe.door);for(let s of Na)s.position.y=Pe.z;for(let s of Pu)s.o.position.set(s.d[0]*i,Pe.z,0),s.box=[s.b[0]+s.d[0]*i,s.b[1],Pe.z,s.b[3]+s.d[0]*i,s.b[4],Pe.z+2.1];Cu.forEach((s,r)=>{let a=r===Pe.at&&Pe.go===null?i:0;for(let c of s)c.o.position.set(c.d[0]*a,0,-c.d[1]*a),c.box=[c.b[0]+c.d[0]*a,c.b[1],c.b[2],c.b[3]+c.d[0]*a,c.b[4],c.b[5]]})}function ib(n){let e=ei(),t=wn(),i=xn();for(let s of Di){let r=Math.hypot(e-s.c[0],t-s.c[1]),a=Math.abs(i-s.c[2])<1.4;s.man&&s.on&&(r>5||!a)&&!Gd(s.c,5)&&(s.on=!1);let c=s.r+(s.t>0?.25:0),o=s.hold||(s.man?s.on:r<c&&a||Gd(s.c,c)),l=Math.max(0,Math.min(1,s.t+(o?1:-1)*n/(s.k==="swing"?.55:.6)));if(l===s.t)continue;s.t=l;let u=vS(l);s.k==="swing"?s.o.rotation.y=s.a*Oa*u:s.o.position.set(s.d[0]*u,0,-s.d[1]*u)}}function lp(n,e=.34){let t=xn(),i=ei(),s=wn();if(t>=n[5]-.001&&t>n[5]+.03||t+vp<=n[2])return;let r=Math.max(n[0],Math.min(i,n[3])),a=Math.max(n[1],Math.min(s,n[4])),c=i-r,o=s-a,l=Math.hypot(c,o);if(!(l>=Sn)){if(t>=n[5]-e){l<Sn*.8&&ft.y<=0&&(bS(n[5]-t),hn=!0);return}if(l>1e-5){let u=(Sn-l)/l;ze.translate(new P(c*u,0,-o*u))}else{let u=[[i-n[0],-1,0],[n[3]-i,1,0],[s-n[1],0,-1],[n[4]-s,0,1]].sort((h,f)=>h[0]-f[0])[0];ze.translate(new P(u[1]*(u[0]+Sn),0,-u[2]*(u[0]+Sn)))}}}function tC(){let n=Pe.z,e=n+2.3;return[[Mt-1.2,14.6,n-.4,Mt+1.2,17.09,n+.012],[Mt-1.25,14.7,n,Mt-1.16,17.1,e],[Mt+1.16,14.7,n,Mt+1.25,17.1,e],[Mt-1.2,17.04,n,Mt+1.2,17.14,e],[Mt-1.2,14.7,n,Mt-.55,14.81,e],[Mt+.55,14.7,n,Mt+1.2,14.81,e]]}var oS=4.05,dp=0,lc=0,uc=0,Zn=null,mu=0,sb=0,up=0,xu={splash:0,land:0,jump:0,steps:0};function yp(){dp=.14}function SS(n,e,t,i){mp(n),ib(n);let s=Zn!==null?.5:1,r=(i?6.2:3.1)*s,a=Math.sin(Ni),c=Math.cos(Ni),o=(e*c-t*a)*r,l=(-e*a-t*c)*r,u=!hn&&lc<=0,h=1-Math.exp(-(u?2.5:12)*n);ft.x+=(o-ft.x)*h,ft.z+=(l-ft.z)*h,lc=hn?.1:lc-n,dp-=n,dp>0&&lc>0?(ft.y=oS,dp=lc=0,hn=!1,xu.jump++,Zg(Zn!==null)):ft.y=hn?-1.5:ft.y-14*n,Zn!==null&&ft.y<-1&&(ft.y+=(-1-ft.y)*(1-Math.exp(-9*n))),ft.y<0&&!hn&&(uc=-ft.y);let f=ze.start.x,d=ze.start.z,g=hn;if(ze.translate(new P(ft.x*n,ft.y*n,ft.z*n)),hn=!1,Math.abs(ei()-Mt)<2.2&&wn()>13.8&&wn()<17.6){for(let b of tC())lp(b);for(let b of Pu)lp(b.box,0);for(let b of Cu)for(let S of b)lp(S.box,0)}for(let b of Di)b.t<.35&&Math.abs(b.c[0]-ei())<2.5&&Math.abs(b.c[1]-wn())<2.5&&lp(b.b,0);for(let b=0;b<3;b++){let S=dc.capsuleIntersect(ze);if(!S||S.depth<1e-6)break;if(S.normal.y>.45)ft.y<=.5&&(hn=!0),ze.translate(new P(0,S.depth/S.normal.y,0));else{ze.translate(S.normal.clone().multiplyScalar(S.depth));let _=ft.dot(S.normal);_<0&&ft.addScaledVector(S.normal,-_)}}{let b=qt?.block(ze.start.x,xn(),ze.start.z,Sn);b&&ze.translate(new P(b[0],0,b[1]))}hn&&!g&&uc>2.2&&(up-=Math.min(.9,uc*.13),Zn===null&&(xu.land++,$g(Math.min(1,uc/6)))),hn&&(uc=0);let v=xn()<.1?ya(ze.start.x,ze.start.z):null,m=v!==null&&xn()<v-.02?v:null,p=Math.hypot(ft.x,ft.z);if(m!==null&&Zn===null){let b=Math.max(1.1,Math.max(-ft.y,uc)+p*.25);xu.splash++,vd(ze.start.x,v,ze.start.z,b,ft.x,ft.z),Zf(Math.min(1,b/5))}Zn=m,Zn!==null?(hn&&p0(n,ze.start.x,Zn,ze.start.z,ft.x,ft.z)&&(xu.steps++,$f(Math.min(1,p/2.4))),mu=hn&&Math.hypot(e,t)>.5&&Math.hypot(ze.start.x-f,ze.start.z-d)<r*n*.35?mu+n:0,mu>.22&&(mu=0,ft.y=oS,hn=!1,lc=0)):mu=0,up+=(-sb*170-up*20)*n,sb+=up*n,ze.start.y<-20&&_p(nr)}var Fa=[[],[],[],[]],hb=[],gp="",wS=-3.5,TS=n=>n<-1.2;function ES(n){return TS(n)?4:n<4.6?0:n<8?1:n<11.2?2:3}function fb(n,e,t){let i=t<-.7&&e<34;for(let o of hb)o.visible=i||t<4&&(e>19||Math.abs(n-Mt)<3.2&&e>9);let s=!i&&(e<4.2&&t<4||n<-7||n>46||e>20.5||e<-3.5),r=n>19.3&&n<25.4&&e>11.4&&t>-2.6,a=ES(t),c=s||r?"all":""+a;c!==gp&&(gp=c,Fa.forEach((o,l)=>{for(let u of o)u.visible=c==="all"||l===a}))}function nC(n,e,t){for(let i of Di)i.stall&&(i.o.visible=Math.abs(t-1.6-i.c[2])<1.6&&n>19.4&&n<25.3&&e<9&&n<Mt==i.c[0]<Mt)}function db(n){return TS(n)?"Parking":n<2?"Ground floor":n<4.6?"Upper deck level":n<8.3?"Floor 1":n<11.6?"Floor 2":n<15?"Floor 3":"Roof"}var Mp=document.createElement("canvas");Mp.width=128;Mp.height=64;var Ia=Mp.getContext("2d"),pb=new Fs(Mp);pb.colorSpace=_t;var cS="";function iC(){let n=0,e=9;Aa.forEach((i,s)=>{let r=Math.abs(i-Pe.z);r<e&&(e=r,n=s)});let t=(Pe.go===null?"":Pe.go>Pe.at||Aa[Pe.go]>Pe.z?"\u25B2 ":"\u25BC ")+(n===4?"P":n||"G");t!==cS&&(cS=t,Ia.fillStyle="#0a0a0a",Ia.fillRect(0,0,128,64),Ia.fillStyle="#ff5a3c",Ia.font="bold 46px sans-serif",Ia.textAlign="center",Ia.textBaseline="middle",Ia.fillText(t,64,35),pb.needsUpdate=!0)}var La=null,Zx=0,lS=0,xp="",rb={t:performance.now()},AS=()=>{if(bc?.p.k==="door")return bc.p.d;let n=null,e=1.7;for(let t of Di)if(t.man&&Math.abs(xn()-t.c[2])<1){let i=Math.hypot(ei()-t.c[0],wn()-t.c[1])*(t.stall?1.6:1);i<e&&(e=i,n=t)}return n};function sC(){let n=Yi(),e=yS(),t=Kd()&&bc?.p.k!=="door"?null:AS(),i=n?"":Wx(xn(),ei(),wn()),s=n||t||i?null:qt?.near(ze.start.x,xn(),ze.start.z),r=i&&($s||!t)?"shop"+i:s?"car"+s.name:n?Pe.used||bc?"":"cab":t?t.lock?"locked":t.on?"":"door":e>=0?"call"+(Pe.at===e&&Pe.go===null&&Pe.door>.5?"open":Pe.go===e||Pe.q.includes(e)?"wait":""):"";if(r===xp)return;xp=r;let a=St("#hint");a.hidden=!r,a.textContent=r.startsWith("shop")?r.slice(4):s?(Ii?"Tap here to ":"Press E to ")+(s.r.s.legs||s.r.s.two?"ride the ":"drive the ")+s.name:r==="cab"?Ii?"Tap a button on the steel panel beside the door":"Click a button on the steel panel beside the door":r==="door"?Ii?"Tap here to open the door":"Press E or click the door to open it":r==="locked"?"This door is locked":r==="callopen"?"The elevator is here. Walk in.":r==="callwait"?"The elevator is on its way":Ii?"Tap here to call the elevator":"Press E to call the elevator"}function Sp(){if(Yi())return _c(0,0);if($s)return ap();if(bc?.p.k!=="door"&&jd(0,0))return;let n=AS();if(n){MS(n);return}let e=qt?.near(ze.start.x,xn(),ze.start.z);if(e){PS(e);return}let t=yS();t>=0&&xc(t)}var uS={};function hp(n){let e={x:0,y:0,run:!1},t=null;try{t=[...navigator.getGamepads?.()||[]].find(d=>d&&d.connected&&d.axes.length>=2)}catch{}if(!t)return e;let i=d=>{let g=Math.abs(d||0);return g<.16?0:Math.sign(d)*(g-.16)/.84},s=d=>!!t.buttons[d]?.pressed,r=d=>{let g=s(d),v=g&&!uS[d];return uS[d]=g,v};if(e.x=i(t.axes[0]),e.y=-i(t.axes[1]),$n())return[0,9].map(r).some(Boolean)&&sr(),e;if(Xi()){let[d,g]=[0,1].map(r);return Ax(d,g),e}if(qt?.busy()&&!$n()){let d=y=>t.buttons[y]?.value??0,[g,v,m,p,b,S]=[0,1,2,3,9,10].map(r),_=i(t.axes[2]),E=i(t.axes[3]);return(_||E)&&qt.look(_*n*3,E*n*2),b&&vc(),{...e,x:i(t.axes[0]),go:d(7),stop:d(6),hand:s(0)||s(5),full:s(2)||s(4),leave:p,cam:r(12)||r(11),reset:r(13),horn:S||v,cross:g,square:m}}if(gn){let d=[0,1,3,12,13,14,15].map(r);return d[1]||d[2]?er():d[0]?Yx():d[3]||d[5]?ac(-1):(d[4]||d[6])&&ac(1),{x:0,y:0,run:!1}}let a=i(t.axes[2]),c=i(t.axes[3]);(a||c)&&ab(a*Math.abs(a)*n*2.9,c*Math.abs(c)*n*2.1,1),e.run=s(6)||s(7)||s(10);let o=r(0),l=r(1),u=r(2),h=r(3),f=r(9);if(!St("#in").hidden)(o||f)&&sr();else{if(f)return vc(),e;if(o&&yp(),h)return cc(),e;(l||u)&&(_c(0,0)||Sp())}return(e.x||e.y)&&sr(),e}var $x=(n,e)=>{if(Ys()){let t=Math.min(20,n)-e+(Pe.debt??0);for(Pe.debt=0;t>0;t-=.05)mp(Math.min(t,.05))}};function hS(n){if(n<.5&&(Zx+=n,++lS===50)){if(Zx/50>.036&&(vu>.7||pc.refl)){let e=document.body.classList;pc.refl?pc.refl=!1:e.contains("plain")?(vu=Math.max(.65,vu*.82),lb()):e.add("plain")}Zx=0,lS=0}}function RS(n){requestAnimationFrame(RS);let e=n??performance.now(),t=Math.max(0,e-rb.t)/1e3,i=Math.min(.1,t);if(rb.t=e,!!ir){if(yx()||NC(i),$n()&&!Ys()){hp(i),ec(i),bu&&(bu=!1,Tu());return}if(Xi()){hp(i),mp(i),$x(t,i),ib(i),ec(i);let s=Mx(),r=Kx();r&&pu(i),(Ex(i)||bu||r)&&(bu=!1,ve.updateMatrixWorld(),cp(),wu()),Fl(i,{cam:ve,L:Pe,zone:Kt,pos:s,ground:!0,cab:!1,wet:!1,gust:Ko(ve.position.x,ve.position.z)});return}if(qt?.busy()){if(window.T.pause)return;let s=hp(i);mp(i),$x(t,i),ib(i),qt.tick(i,$n()?{hand:!0}:s),pu(i),qt.busy()&&CS(),ec(i),wu(),Fl(i,{cam:ve,L:Pe,zone:Kt,pos:window.T.pos(),ground:!1,cab:!1,wet:!1,gust:Ko(ve.position.x,ve.position.z)}),hS(t),ka&&pS(t);return}if(qt?.idle(i),!window.T.pause){let s=hp(i),r=(Mn.KeyD||Mn.ArrowRight?1:0)-(Mn.KeyA||Mn.ArrowLeft?1:0)+rr.x+s.x,a=(Mn.KeyW||Mn.ArrowUp?1:0)-(Mn.KeyS||Mn.ArrowDown?1:0)+rr.y+s.y;($n()||gn)&&(r=a=0);let c=Math.hypot(r,a);c>1&&(r/=c,a/=c);let o=Math.max(1,Math.ceil(i/.012));for(let l=0;l<o;l++)SS(i/o,r,a,Mn.ShiftLeft||Mn.ShiftRight||s.run);$x(t,i),wx(!$n()&&hn&&Zn===null&&!Yi()&&!gn),pu(i),SC(),sC(),Fl(i,{cam:ve,L:Pe,zone:Kt,pos:window.T.pos(),ground:hn,cab:Yi(),wet:Zn!==null,gust:Ko(ve.position.x,ve.position.z)}),ec(i),hS(t),ka&&pS(t)}Tu()}}function CS(){gb.value=qt.view===2?1.5:5.4;let[n,e,t]=qt.where();ze.start.set(n,t+Sn+.02,-e),ze.end.set(n,t+vp-Sn+.02,-e),ft.set(0,0,0),Ni=qt.yaw(),kr=0,hn=!0,Zn=null}function PS(n){if(op())return Pa(`Finish your ${Vn[op()].name} first`);if(qt.enter(n)){Iu(),St("#hint").hidden=!0,xp="-";for(let e of vb)e.visible=!1}}function rC([n,e,t],i){gb.value=0,_p([n,-t,e,i/Oa,-6]),ve.fov=innerWidth<innerHeight?84:72,ve.updateProjectionMatrix(),La=null,xp="-",hn=!0,Iu()}var aC=(n,e)=>[...Di.filter(t=>t.t<.6&&Math.abs(t.c[0]-n)<6&&Math.abs(t.c[1]+e)<6).map(t=>[t.b[0],-t.b[4],t.b[2],t.b[3],-t.b[1],t.b[5]]),...Math.abs(n-Mt)<6&&e<-9&&e>-20?[[Mt-1.2,-14.8,-4,Mt+1.2,-14.45,16]]:[]];async function oC(){let[n,e]=await Promise.all([Qt("drive"),Qt("rides").then(Sr)]),t=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),i=await import(t).finally(()=>URL.revokeObjectURL(t)),s=[];$e.traverse(o=>{let l=/(o_soil|o_turf|lawn|o_gravel)/.exec(o.material?.name||"");l&&o.isMesh&&!o.isInstancedMesh&&s.push([o,{o_soil:1,o_gravel:3}[l[1]]??2])}),s.sort((o,l)=>o[1]-l[1]);let r=(o,l,u,h,f,d)=>{let g=new ua(new P(o,l+Sn+.06,u),new P(o,l+vp-Sn,u),Sn),v=dc.capsuleIntersect(g);return(!v||v.depth<.03||v.normal.y>.7)&&!dc.blocked(new P(h,f+1,d),new P(o,l+1,u))},a=new lt,c=await i.open({X:{BufferAttribute:rt,BufferGeometry:pt,CanvasTexture:Fs,Color:Me,Group:lt,Matrix4:Ce,Mesh:st,MeshBasicMaterial:Xt,MeshStandardMaterial:yn,PlaneGeometry:Mi,Points:as,Quaternion:$t,ShaderMaterial:kt,Vector2:be,Vector3:P,SRGBColorSpace:_t,AdditiveBlending:rl},bytes:e,clip:o=>Qt("audio/"+o),sound:qo,sc:a,cam:ve,R:tt,solid:dc,soft:s,keys:Mn,mv:rr,free:r,out:rC,floor:wS,water:ya,boxes:aC,zone:()=>Kt,deep:()=>!!hb[0]?.visible,calm_:matchMedia("(prefers-reduced-motion: reduce)").matches,told:(o,l)=>_u(o,l,o+l.vehicle),splash:(o,l,u,h,f)=>{let d=ya(o,l);d!==null&&(vd(o,d,l,u,h,f),Zf(Math.min(1,u/6)))}});await Mb(),await yc(a),$e.add(a),qt=c,Tp(["park"])}var{watch:wp,watchError:Mu}=window,fS=new Set,_u=(n,e,t=n)=>{fS.has(t)||(fS.add(t),wp(n,e))},fp=0,dS=0,cC=()=>{try{let n=tt.getContext(),e=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"unknown"}};function pS(n){if(Pe.go!==null&&Yi())_u("elevator_ridden");else{let t=db(xn());_u("level_reached",{level:t},t)}Zn!==null&&_u("pool_entered"),n<.5&&fp<30&&(fp+=n,dS++,fp>=30&&wp("frame_rate",{fps:Math.round(dS/fp),sharpness:vu,reflections:pc.refl}))}tt.domElement.addEventListener("webglcontextlost",()=>wp("graphics_lost"));var pc={refl:!0},bc=null,mb=[["cab",22.35,15.7,1.5,(n,e,t)=>_S()],["park",21,8.6,-1.8,(n,e,t)=>t<-.35&&e<20.6],["tunnel",16,27,-1.8,(n,e,t)=>t<-.2&&e>=20.6&&e<33],["out",28.6,-34,2.6,(n,e,t)=>e<4.2&&t<4.6||n<-7||n>46||e>20.6],["hall",21.5,8.9,1.9,(n,e,t)=>t<4.6&&n>14.7&&n<30.2&&e<11.2],["lobby",22.3,12.6,1.5,(n,e,t)=>t<4.6&&n>19.4&&n<25.3],["cantine",4,9.6,1.9,(n,e,t)=>t<4.6&&n<=14.7&&!(t>2.4&&e>12.7)],["deck",0,16.2,4.4,(n,e,t)=>t<4.6&&n<=14.7],["nurse",38,8.5,1.9,(n,e,t)=>t<4.6],...[5.3,8.55,11.8].flatMap((n,e)=>[["w"+e,20.4,1.4,n+1.7,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<4.5],["l"+e,22.35,7.6,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<12],["s"+e,22.35,13.2,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3],["a"+e,e<2?9:8,e<2?5.6:14.6,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5&&!(e===2&&i<12.4)],["c"+e,9,8.8,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5],["b"+e,35.5,e<2?10.6:12.4,n+1.7,(t,i,s)=>s<n+2.4]]),["s3",22.35,13.2,16.6,(n,e,t)=>n>19.4&&n<25.3&&e>11.85&&t<17.8],["roof",22,-20,20,()=>!0]],Or={},IS=new Fo(tt),Kt="",Qx=1.5,lC={park:1.35,tunnel:1.25,out:.85,b2:.85,s3:1.3},Ua=new Qc("#fff","#bdb6aa",1.3);Ua.visible=!1;$e.add(Ua);function LS(n){let e=n[0],t=$e.fog,i=t.near,s=t.far,r=$e.environment,a=$e.userData.sky.material.color,c=e==="out"||e==="roof";t.near=1e7,t.far=2e7,$e.environment=null,Ua.visible=!0,Ua.intensity=c?0:e[0]==="w"?2.3:1.3,c&&a.setRGB(1,.82,.63),ji&&(ji.visible=!1),Ln.on.value=0,Fa.forEach((o,l)=>{for(let u of o)u.visible=c||l===ES(n[3]-1.6)}),Su(tt.shadowMap.needsUpdate?"all":"far"),Or[e]=IS.fromScene($e,0,.1,800,{size:256,position:new P(n[1],n[3]+(e==="cab"?Pe.z:0),-n[2])}).texture,Ua.visible=!1,a.set("#fff"),t.near=i,t.far=s,$e.environment=r,gp="x"}function uC(){let n=ve.position.x,e=-ve.position.z,t=ve.position.y,i=mb.find(r=>r[4](n,e,t)),s=lC[i[0]]??(i[0]==="roof"?.85:/^s\d/.test(i[0])?2.5:1.5);Qx+=(s-Qx)*(T.pause?1:.05),tt.toneMappingExposure=Qx,i[0]!==Kt&&(Kt=i[0],Or[Kt]||LS(i),ws.intensity=Kt==="out"||Kt==="roof"||Kt==="tunnel"?8:5.5,$e.environment=Or[Kt])}var Ln={on:{value:0},tex:{value:null},mat:{value:new Ce},y:{value:0}},Da=new Ft(512,512,{type:pn,generateMipmaps:!0,minFilter:Ti});Ln.tex.value=Da.texture;var DS=new ss(new Uint8Array([0,0,0,255]),1,1);DS.needsUpdate=!0;var tn=new Zt,gu=new _n,tr=new qe,mS=new qe,bD=new P,hC=[wS,0,2.75,5.3,8.55,11.8],eb=null,fC=()=>eb?.n===Fa.flat().length?eb.A:(eb={A:[...Fa.flat(),...Di.map(n=>n.o),...Cu.flat().map(n=>n.o),...Pu.map(n=>n.o),...Na],n:Fa.flat().length}).A,NS=[];function dC(){Ln.on.value=0;let n=Kt==="out"||Kt==="roof";if(!pc.refl||Kt[0]==="s"||!ir)return;let e=-9;if(n){FS(ve);let l=1e9;for(let u of NS){let h=u.b.distanceToPoint(ve.position);h<l&&ve.position.y>u.y+.1&&xb.intersectsBox(u.b)&&(l=h,e=u.y-.004)}if(l===1e9)return}else for(let l of hC)ve.position.y>l+.4&&(e=l);if(e<-8)return;let t=Math.min(1024,tt.domElement.width>>1),i=Math.min(1024,tt.domElement.height>>1);(Da.width!==t||Da.height!==i)&&Da.setSize(t,i),e+=.004,tn.copy(ve),tn.matrixAutoUpdate=!1;let s=new Ce().set(1,0,0,0,0,-1,0,2*e,0,0,1,0,0,0,0,1);ve.updateMatrixWorld();let r=new Ce().makeScale(1,-1,1);tn.matrixWorld.multiplyMatrices(s,ve.matrixWorld).multiply(r),tn.matrixWorldInverse.copy(tn.matrixWorld).invert(),tn.matrixWorld.decompose(tn.position,tn.quaternion,tn.scale),tn.matrix.copy(tn.matrixWorld),tn.matrixWorldAutoUpdate=!1,tn.projectionMatrix.copy(ve.projectionMatrix),Ln.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(ve.projectionMatrix).multiply(new Ce().copy(tn.matrixWorldInverse)),Ln.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(ve.projectionMatrix).multiply(tn.matrixWorldInverse),gu.setComponents(0,1,0,-e).applyMatrix4(tn.matrixWorldInverse),tr.set(gu.normal.x,gu.normal.y,gu.normal.z,gu.constant);let a=tn.projectionMatrix.elements;mS.set((Math.sign(tr.x)+a[8])/a[0],(Math.sign(tr.y)+a[9])/a[5],-1,(1+a[10])/a[14]),tr.multiplyScalar(2/tr.dot(mS)),a[2]=tr.x,a[6]=tr.y,a[10]=tr.z+1-.003,a[14]=tr.w,tn.projectionMatrixInverse.copy(tn.projectionMatrix).invert();let c=ji&&ji.visible;ji&&(ji.visible=!1),Ln.tex.value=DS;let o=n?fC().filter(l=>l.visible):[];for(let l of o)l.visible=!1;Su("mirror"),tt.setRenderTarget(Da),tt.clear(),tt.render($e,tn),tt.setRenderTarget(null);for(let l of o)l.visible=!0;Ln.tex.value=Da.texture,ji&&(ji.visible=c),Ln.y.value=e,Ln.on.value=1}x0(tt,$e,ve);f0(Ln);var pC=n=>{n.roughness=1,n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=.08; reflectedLight.directSpecular*=.2; reflectedLight.indirectDiffuse*=vec3(1.75,1.55,1.3);`)},n.customProgramCacheKey=()=>"matte"},gb={value:0};function mC(n){n.onBeforeCompile=e=>{e.uniforms.uNear=gb,e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Ve.normal_fragment_begin.replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
   {vec3 L=directionalLights[0].direction; float b=pow(clamp(dot(-geometryViewDir,L)*.5+.5,0.,1.),3.); float sh=clamp(length(reflectedLight.directDiffuse)*2.,.35,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*directionalLights[0].color*(.03+.13*b)*sh*vColorK; reflectedLight.directDiffuse*=.5; reflectedLight.indirectDiffuse*=vec3(1.3,1.25,1.05); reflectedLight.indirectSpecular*=.06*vColorK; reflectedLight.directSpecular*=.12; }
   #endif`).replace("void main() {",`uniform float uNear;
void main() {
 if(uNear>0.&&length(vViewPosition)<uNear*(.7+.3*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.0058))))))discard;
 float vColorK=1.;
 #ifdef USE_COLOR
 vColorK=vColor.r;
 #endif
`)},n.customProgramCacheKey=()=>"leaf"}var gC=Ve.lights_fragment_begin.replace("NUM_DIR_LIGHTS > 0","0 > 0").replace("NUM_HEMI_LIGHTS > 0","0 > 0").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_HEMI_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"");function xC(n,e,t,i){return n=n.clone(),n.lightMap=e,n.lightMapIntensity=t*Math.PI,n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`);let r=Ve.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","");r+=`
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance*=smoothstep(0.,.55,dot(lightMapTexel.rgb,vec3(.33))*lightMapIntensity);
  ${i?`if(uOn>.5&&abs(vW.y-uY)<.03){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w+(normal.xy-nonPerturbedNormal.xy)*.05; float d=length(vW-cameraPosition), l=1.2+${i.toFixed(2)}*3.; vec3 c=textureLod(uR,u,l).rgb*.4; float e=.0035*(1.+${i.toFixed(2)}*6.); c+=.15*(textureLod(uR,u+vec2(e,0.),l).rgb+textureLod(uR,u-vec2(e,0.),l).rgb+textureLod(uR,u+vec2(0.,e*1.6),l).rgb+textureLod(uR,u-vec2(0.,e*1.6),l).rgb); radiance=min(c,vec3(6.));}`:""}
#endif`,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uOn,uY; uniform mat4 uM; uniform sampler2D uR;`).replace("#include <lights_fragment_begin>",gC).replace("#include <lights_fragment_maps>",r),s.uniforms.uOn=Ln.on,s.uniforms.uY=Ln.y,s.uniforms.uM=Ln.mat,s.uniforms.uR=Ln.tex},n.customProgramCacheKey=()=>"b"+(i||0),n}var bC={p_floor:.34,floor:.25,floorB:.3,tile:.45,terrazzo:.22,tealfl:.25,yline:.25,navyline:.25,yellow:0,black:0},vC={palm:[4.5,48,24,6],tree:[2,34,40,2.4],o_tree:[3.6,42,34,6],o_weep:[3.6,42,20,6],hbush:[.4,16,120,1.4],hrose:[.3,16,80,1.2],hgrass:[.4,14,120,1.4]},bp=[],xb=new rs,_C=new Ce,tb=new Ot,yC=.7,MC=13,FS=n=>xb.setFromProjectionMatrix(_C.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse.copy(n.matrixWorld).invert()));function Su(n,e=ve){FS(e);let t=e.position,i=n==="mirror",s=e.isPerspectiveCamera?tt.domElement.height*e.projectionMatrix.elements[5]/(i?4:2):1e6;i&&(n=!1);for(let r of bp){let a=r.now;a[0]=a[1]=a[2]=0;for(let c=0;c<r.m.length;c++){if(!r.on[c].visible)continue;let o=r.p[c],l;if(n)l=n==="far"&&r.tier[2]?2:r.tier[1]?1:0;else{if(tb.center.set(o[0],o[1],o[2]),tb.radius=o[3],!xb.intersectsSphere(tb))continue;let h=Math.hypot(o[0]-t.x,o[1]-t.y,o[2]-t.z),f=o[3]*s/Math.max(h,.01);if(o[4]&&f<yC)continue;l=r.tier[2]&&f<MC?2:r.tier[1]&&(i||h>=r.d||a[0]>=r.cap)?1:0}let u=r.want[l];u[a[l]]!==c&&(u[a[l]]=c,r.dirty[l]=Math.min(r.dirty[l],a[l])),a[l]++}for(let c=0;c<3;c++){let o=r.tier[c];if(!o)continue;let l=r.dirty[c],u=a[c];for(let h of o)h.visible=u>0,h.count=u;if(l<u){for(let h of o)for(let[f,d,g]of[[h.instanceMatrix,r.m,16],[h.instanceColor,r.c,3]])if(f){for(let v=l;v<u;v++)d[r.want[c][v]].toArray(f.array,v*g);f.addUpdateRange(l*g,(u-l)*g),f.needsUpdate=!0}}r.dirty[c]=1e9}}}var ji=null;function wu(){ve.updateMatrixWorld(),$e.userData.sky.position.copy(ve.position),nC(ve.position.x,-ve.position.z,ve.position.y),ir&&uC(),fb(ve.position.x,-ve.position.z,ve.position.y-1.6),ir&&(S0(),v0(performance.now()/1e3,ze.start.x,xn(),ze.start.z),ji&&(ji.visible=Math.abs(ve.position.x-Mt)<4&&ve.position.z>-17.1&&ve.position.z<-9&&Math.abs(ve.position.y-Pe.z-1.6)<1.4&&Pe.door>0||_S()),dC(),Su()),iC(),tt.render($e,ve),ir&&(w0(ei(),wn(),xn(),Ni),P0(ei(),wn(),Ni))}function Tu(){let n=ze.end.y+Sn-.1;La=La===null||Math.abs(La-n)>.6||Pe.go!==null&&Yi()?n:La+(n-La)*.35,ve.position.set(ze.start.x,La+Math.max(-.22,Math.min(.05,sb)),ze.start.z),ve.rotation.set(kr,Ni,0),ve.updateMatrixWorld(),cp(),wu()}var ka=!1,bu=!1,yu=!1,$n=()=>ka&&!St("#in").hidden,sr=()=>{ir&&!St("#in").hidden&&(St("#in").hidden=!0,_u("walk_started",{touch:Ii}),ka=!0,NM(),document.body.classList.add("walking"),document.activeElement?.blur?.(),Ul(!1),ux())},Iu=()=>{qi(!1);for(let n in Mn)Mn[n]=!1;for(let n in Ba)delete Ba[n];Au=null,rr.x=rr.y=0,_b.style.transform="",ft.set(0,0,0)},vc=()=>{!ka||$n()||Xi()||(er(),Iu(),document.body.classList.remove("walking"),FM(),St("#in").hidden=!1,St("#go").focus({preventScroll:!0}),Ul(!Ys()),document.pointerLockElement&&document.exitPointerLock())};addEventListener("resize",()=>bu=!0);var ab=(n,e,t)=>{if(qt?.busy())return qt.look(n*t,e*t);Ni-=n*t,kr=Math.max(-1.45,Math.min(1.45,kr-e*t))};addEventListener("keydown",n=>{if(jx(n))return;if(n.target.tagName==="INPUT"){n.key==="Enter"?St("#go").click():n.key==="Escape"&&(St("#in").hidden&&qi(),n.target.blur());return}if(n.code==="Space"&&n.target.tagName==="BUTTON"&&!St("#in").hidden||(Mn[n.code]=!0,/Arrow|Space/.test(n.code)&&n.preventDefault(),n.repeat||!ir))return;if(n.code==="Escape"){xx()||vc();return}if(!$n()&&qt?.busy()&&qt.key(n.code)||$n()&&/^(KeyE|KeyG|KeyP|Digit|Numpad)/.test(n.code))return;n.code==="Space"&&(St("#in").hidden?yp():ob()),!St("#in").hidden&&/^(Key[WASD]|Arrow)/.test(n.code)&&ob(),n.code==="KeyE"&&Sp(),n.code==="KeyI"&&cc();let e=/^(?:Digit|Numpad)([0-3])$/.exec(n.code);e&&Yi()&&(Pe.used=!0,xc(+e[1])),/^Key[GP]$/.test(n.code)&&Yi()&&(Pe.used=!0,xc(n.code==="KeyP"?4:0))});addEventListener("keyup",n=>Mn[n.code]=!1);addEventListener("blur",()=>{for(let n in Mn)Mn[n]=!1});var Qn=tt.domElement,Ba={},Ii=matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",Ii);var mc=new sa,gc=[];function bb(n,e){mc.setFromCamera(new be(n,e),ve),mc.far=2.6;let t=mc.intersectObjects(gc.map(r=>r.o),!0)[0];if(!t)return null;let i=null,s=t.object;for(;s&&!i;)i=gc.find(r=>r.o===s),s=s.parent;return{p:i,f:i.k==="panel"?OS[Math.max(0,Math.min(4,Math.floor((Pe.z+1.86-t.point.y)/.216)))]:0}}var US=(n,e)=>(mc.setFromCamera(new be(n,e),ve),Gx(mc.ray.origin,mc.ray.direction,xn())),OS=[3,2,1,0,4];function _c(n,e){if(qt?.busy())return!1;let t=bb(n,e);return t?(t.p.k==="call"?xc(t.p.fl):t.p.k==="door"?MS(t.p.d):(Pe.used=!0,xc(t.f)),!0):ap(US(n,e))||jd(n,e)}var vb=[];function SC(){let n=Ii?null:bb(document.pointerLockElement===Qn?0:hc[0],document.pointerLockElement===Qn?0:hc[1]);bc=n;let e=Ii||document.pointerLockElement===Qn||!kS;Vx(n||gn?null:US(e?0:hc[0],e?0:hc[1])),St("#x").classList.toggle("on",!!n||!!$s||Kd()),vb.forEach((t,i)=>{let s=Pe.go===i||Pe.q.includes(i)||Pe.at===i&&Pe.go===null&&Pe.door>.05,r=n&&n.p.k==="panel"&&n.f===i;t.visible=s||r,t.material.color.set(s?"#ffb020":"#ffffff"),t.position.y=Pe.z+1.86-.108-.216*OS.indexOf(i)})}var hc=[0,0],kS=!1;Qn.addEventListener("pointerdown",n=>{if(!(Xi()||gx()||xx())){if(sr(),n.pointerType!=="mouse")try{Qn.setPointerCapture(n.pointerId)}catch{}Ba[n.pointerId]=[n.clientX,n.clientY,n.clientX,n.clientY],n.pointerType==="mouse"&&(document.pointerLockElement===Qn?_c(0,0):_c(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2)||Lu())}});Qn.addEventListener("pointermove",n=>{if(kS=n.pointerType==="mouse",hc[0]=n.clientX/innerWidth*2-1,hc[1]=1-n.clientY/innerHeight*2,Xi())return;if(document.pointerLockElement===Qn)return yu&&ab(n.movementX,n.movementY,.0022);let e=Ba[n.pointerId];e&&(ab(n.clientX-e[0],n.clientY-e[1],.0045),e[0]=n.clientX,e[1]=n.clientY)});Qn.addEventListener("pointerup",n=>{let e=Ba[n.pointerId];e&&n.pointerType!=="mouse"&&Math.hypot(n.clientX-e[2],n.clientY-e[3])<8&&_c(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),delete Ba[n.pointerId]});Qn.addEventListener("pointercancel",n=>delete Ba[n.pointerId]);var Eu=St("#st"),_b=St("#nb"),Au=null,BS=n=>{let e=Eu.getBoundingClientRect(),t=(n.clientX-e.left-e.width/2)/(e.width/2),i=(n.clientY-e.top-e.height/2)/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),rr.x=t,rr.y=-i,_b.style.transform=`translate(${t*32}px,${i*32}px)`};Eu.addEventListener("pointerdown",n=>{sr(),Au=n.pointerId,Eu.setPointerCapture(Au),BS(n)});Eu.addEventListener("pointermove",n=>{n.pointerId===Au&&BS(n)});for(let n of["pointerup","pointercancel"])Eu.addEventListener(n,()=>{Au=null,rr.x=rr.y=0,_b.style.transform=""});St("#hint").onclick=Sp;var wC={open(){return!ir||Xi()||qt?.busy()?!1:(sr(),Iu(),yu=!1,document.pointerLockElement&&document.exitPointerLock(),!0)},close(){yb&&Lu()}},Ru=St("#jump");Ru.addEventListener("pointerdown",n=>{n.preventDefault(),sr(),yp(),Ru.classList.add("on")});for(let n of["pointerup","pointercancel","pointerleave"])Ru.addEventListener(n,()=>Ru.classList.remove("on"));Ru.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===Qn;if(n&&!HS()){pp=!0,yu=!0,document.exitPointerLock();return}yu&&!n&&(pp?pp=!1:vc()),yu=n,n&&(yb=!0)});var yb=!1,zS=0,HS=()=>ka&&!$n()&&!Xi()&&!DM()&&!gn,GS=()=>{if(HS()&&document.pointerLockElement!==Qn)try{Qn.requestPointerLock()?.catch?.(()=>{})}catch{}},Lu=()=>{Ii||(zS=6,GS())},ob=()=>{sr(),Lu()};document.addEventListener("pointerlockerror",()=>{zS-- >0&&setTimeout(GS,300)});St("#go").onclick=()=>{gx()||ob()};St("#pause").onclick=vc;var pp=!1;UM({walking:()=>ka&&!$n()&&!Xi()&&!gn,free:()=>{let n=document.pointerLockElement===Qn;return n&&(pp=!0,document.exitPointerLock()),n},lock:Lu});var fc=window.LOAD,Mb=()=>new Promise(n=>{let e=0,t=()=>{e++||n()};requestAnimationFrame(()=>setTimeout(t,0)),setTimeout(t,60)}),Fr=async(n,e)=>{fc.set(n,e),await Mb()},TC=n=>{fc.fail("The campus did not load. Reload the page, or update your browser."),Mu(n),console.error(n)},Sb=n=>new Of().setMeshoptDecoder(ey).parseAsync(n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),""),Li=(n,e)=>n.traverse(t=>t.isMesh&&e(t)),EC=Math.min(8,tt.capabilities.getMaxAnisotropy()),gS=new Set;function wb(n){n.traverse(e=>{if(!e.isMesh||gS.has(e.material))return;let t=e.material,i=t.userData.pic;if(gS.add(t),i&&(i.map&&(t.map=ha(i.map),t.map.anisotropy=EC),i.emissive&&(t.emissiveMap=ha(i.emissive)),i.normal)){t.normalMap=ha(i.normal,!0);let s=i.bump??1;t.normalScale.set(s,-s)}t.transparent&&(t.depthWrite=!1,t.map&&(t.polygonOffset=!0,t.polygonOffsetFactor=-2)),t.side=t.transparent?mt:Si,/^(img|leaf)/.test(t.name)&&(t.side=mt),/^(steelD|tealfl|yline|navyline|lgrey|black|lblue|sofab|teal|grey|p_(line|yel|teal|dark))$/.test(t.name)&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4),t.name==="lamp"&&(t.emissiveIntensity=5),t.name==="frost"&&(t.opacity=.2,t.roughness=.12),t.name==="lawn"&&t.color.set("#b9ad8c"),t.name==="glow"&&(t.emissiveIntensity=2.2),t.name.startsWith("img:imac")&&(t.emissiveIntensity=.75),/^(leaf|img:yleaf)/.test(t.name)&&(t.side=mt),/^img:o_win/.test(t.name)&&(t.roughness=.14),/^(img:o_(bark|palm):|bark$|o_(boot|core|white|cream|cream2|sand)$)/.test(t.name)&&pC(t),/^img:(foli|fan|fandry|o_frond|o_leaf|o_shade|o_weep):/.test(t.name)&&(mC(t),t.transparent=!1,t.depthWrite=!0,t.alphaTest=.38,t.alphaToCoverage=!0,t.side=mt,t.roughness=.75),/^img:spray/.test(t.name)&&(t.side=mt,t.depthWrite=!1,t.emissive.set("#fff"),t.emissiveIntensity=.35)})}var nb=new Map;function VS(n,e){let t=n.userData.atlas;t&&e[t]&&Li(n,i=>{if(!i.geometry.attributes.uv1)return;let s=i.material.name,r=t+s;nb.has(r)||nb.set(r,xC(i.material,ha("light:"+t),e[t],bC[s])),i.material=nb.get(r)})}function WS(n,e,t){Li(e,s=>{let r=s.material.transparent;s.castShadow=!r,s.receiveShadow=!r});let i=/^(\d)_(\w+)\|/.exec(n);i&&i[2]==="Stuff"&&Fa[+i[1]].push(e),/^5_/.test(n)&&hb.push(e),(/\|(o_)?water$/.test(n)||/^(o_)?water$/.test(e.material?.name))&&Li(e,s=>{s.material=/o_water/.test(n+s.material.name)?md:pd;let r=new Gt().setFromObject(s);NS.push({b:r,y:r.max.y}),d0(s,r.max.y)}),VS(e,t)}async function AC(n){let[e]=await Promise.all([Qt("park").then(Sr).then(Sb),...n.park.map(async t=>kg(t,await Qt(t)))]);wb(e.scene);for(let t of e.scene.children)WS(t.name,t,n.light);e.scene.updateMatrixWorld(!0),Tb(e.scene),await yc(e.scene),$e.add(e.scene),fb(ve.position.x,-ve.position.z,ve.position.y-1.6),Tp(["park","tunnel"])}async function RC(){if(window.FILES&&location.protocol==="file:")return fc.fail("This page needs a server. Run npx wrangler dev and open the address it prints.");let n=await Qt("core",u=>fc.set(.6*u,"Bringing in the campus"));await Fr(.62,"Opening the model");let e=await Sr(n),t=new DataView(e.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=([u,h])=>e.subarray(4+t+u,4+t+u+h),r=i.data;ay(i.files),await Fr(.69,"Reading the walls and rooms");let[a]=await Promise.all([Sb(s(i.shell)),...Object.entries(i.small).map(([u,h])=>kg(u,s(h)))]);await Fr(.79,"Raising the building");let c={};for(let u of a.scene.children)c[u.name]=u;wb(a.scene);let o=c.COLLIDER;o.removeFromParent();let l=new lt;l.add(o),dc.fromGraphNode(l),await Fr(.84,"Letting the daylight in");for(let u in c){let h=c[u];if(u!=="COLLIDER"){if(u.startsWith("T|")){h.removeFromParent();continue}WS(u,h,i.light)}}for(let u of r.dyn){let h=c[u.n];if(!h)continue;let f={...u,o:h,t:0};if(Li(h,d=>{d.castShadow=!1}),u.k==="cab")Na.push(h);else if(u.k==="cabpanel")Na.push(h),gc.push({o:h,k:"panel"});else if(u.k==="mirror"){h.visible=!1;let d=new Rl(new Mi(2.2,1.22),{textureWidth:1024,textureHeight:568,clipBias:.003,color:15331054});{let v=d.getReflectionCamera(ve).layers;v.enable(Ql),v.enable(F0)}d.position.set(Mt,1.61,-17.035);let g=new lt;g.add(d),$e.add(g),ji=d,Na.push(g)}else u.k==="cabind"||u.k==="ind"?(u.k==="cabind"&&Na.push(h),Li(h,d=>{d.material=new Xt({map:pb,side:mt,toneMapped:!1});let g=d.geometry.attributes.uv;for(let v=0;v<g.count;v++)g.setY(v,1-g.getY(v))})):u.k==="cabdoor"?Pu.push(f):u.k==="call"?gc.push({o:h,k:"call",fl:u.fl}):u.g?Cu[+u.g.slice(4)].push(f):(Di.push(f),u.man&&gc.push({o:h,k:"door",d:f}))}for(let[u,h,f]of[["tree",2.3,1.35],["palm",6.3,1.7],["o_tree",4.4,2.9],["o_weep",4.2,2.8],["o_orch",1.8,1.3],["o_shrub",.1,.75],["o_hedge",.3,.9],["o_bush",.2,.85],["o_bushf",.2,.8],["o_bushg",.5,1.05],["o_thuja",.4,.5]].flatMap(d=>[d,[d[0]+"~lo",d[1],d[2]]]).filter(d=>c["T|"+d[0]]))Li(c["T|"+u],d=>{if(!/^img:(o_|fan)/.test(d.material.name))return;let g=d.geometry,v=g.attributes.position,m=new Float32Array(v.count*3),p=new Float32Array(v.count*3),b=new P;for(let S=0;S<v.count;S++){b.fromBufferAttribute(v,S),b.y-=h;let _=b.length();if(b.normalize(),u.startsWith("palm")&&b.set(b.x*.6,Math.max(b.y,0)+.5,b.z*.6).normalize(),!u.startsWith("palm")){let y=g.attributes.normal,x=y.getX(S)*b.x+y.getY(S)*b.y+y.getZ(S)*b.z<0?-.55:.55;b.set(b.x+y.getX(S)*x,b.y+y.getY(S)*x+.3,b.z+y.getZ(S)*x).normalize()}m.set([b.x,b.y,b.z],S*3);let E=u.startsWith("palm")?.45+.55*Math.min(1,_/1.7):(.42+.58*Math.min(1,Math.max(0,(_/f-.35)/.6)))*(.8+.2*b.y);p.set([E,E,E],S*3)}g.setAttribute("normal",new rt(m,3)),g.setAttribute("color",new rt(p,3)),d.material.vertexColors=!0});for(let u of m0)for(let h of[u,u+"~lo"])Li(c["T|"+h]??new lt,f=>g0(f,h));await Fr(.89,"Planting the trees"),$e.add(qS(c,r.inst)),n0(r,Di,St("#snd")),Fx(St("#wallet")),zx({sc:$e,cam:ve,touch:Ii,inst:r.inst,hooks:wC});for(let u=0;u<5;u++){let h=new st(new jc(.073,.084,40),new Xt({color:"#ffb020",side:mt,toneMapped:!1}));h.position.set(Mt+.86,0,-14.822),h.rotation.y=Math.PI,h.visible=!1,$e.add(h),vb.push(h)}if(await Fr(.93,"Filling the pools"),$e.add(a.scene),$e.updateMatrixWorld(!0),Tb(a.scene),b0(),await Fr(.95,"Drawing the first picture"),ub)try{await XS(r,i,u=>fc.set(.95+.03*u,"Walking over to the student residence"))}catch(u){Mu(u),console.error(u)}await yc($e),Su("all"),tt.shadowMap.needsUpdate=!0,_p(nr),fb(0,-30,0),lx({sc:$e,cam:ve,L:Pe,dyn:Di,warm:yc,me:()=>({x:ei(),y:wn(),z:xn(),yaw:Ni,pitch:kr,ground:hn,wet:Zn!==null,cab:Yi(),open:Kt==="out"||Kt==="roof"}),place:CC,last:()=>rb.t,change:()=>{$n()&&Ul(!Ys())}}),M0({R:tt,sc:$e,dots:hx,lod:Su,U:Ln,level:db,sky:$e.userData.sky,canvas:St("#map"),outside:()=>Kt==="out"||Kt==="roof"||!Kt}),C0(St("#way"),{people:()=>Ys()?[...ax()].filter(u=>u.now):[],reach:Md}),ir=!0,Tu(),await Fr(.99,"Drawing the first picture"),Tu(),await Mb(),fc.done(),St("#go").disabled=!1,window.T.ready=!0,wp("campus_loaded",{seconds:Math.round(performance.now()/100)/10,touch:Ii,gpu:cC()}),DC(r,i).catch(u=>{Mu(u),console.error(u)})}function CC(n){let e=ei(),t=wn();if(!(Math.hypot(e-nr[0],t-nr[1])>1))for(let i=0;i<33;i++){let s=i%11,r=(s+1>>1)*(s%2?1:-1)*1.2,a=Math.floor(i/11)*1.2;if(!n(nr[0]+r,nr[1]-a)){i&&(ze.start.x+=nr[0]+r-e,ze.end.x=ze.start.x,ze.start.z=ze.end.z=a-nr[1]);return}}}var Tb=n=>{let e=new Set([...Di,...Pu,...Cu.flat()].map(t=>t.o).concat(Na));n.traverse(t=>{!e.has(t)&&t!==n&&(t.matrixAutoUpdate=!1)})},PC=IS.fromScene(new dr,0,.1,10,{size:256}).texture;async function yc(n){let e=$e.environment,t=tt.toneMapping;$e.environment=null,Ua.visible=!0,tt.toneMapping=wi,tt.setRenderTarget(Da),tt.compile(n,ve,$e),$e.environment=e??PC,Ua.visible=!1,tt.toneMapping=t,tt.compile(n,ve,$e),tt.setRenderTarget(null);let i=tt.compileAsync(n,ve,$e);$e.environment=e,await Promise.race([i,new Promise(s=>setTimeout(s,8e3))])}var IC=[0,1,2,3].map(n=>{let e={visible:!0};return Fa[n].push(e),e}),LC={visible:!0};function qS(n,e){let t=new lt,i={};for(let l of e)n["T|"+l[0]]&&(i[l[0]]??=[]).push(l);let s=new $t,r=new P(0,1,0),a=new P(1,1,1),c=new Gt,o=new Ot;for(let l in i){let u=i[l],h=vC[l],f=u.map(_=>new Ce().compose(new P(_[2],_[4],-_[3]),s.setFromAxisAngle(r,_[5]*Oa),a.setScalar(_[6]??1))),d=(_,E,y)=>{if(!_)return null;let x=[];return Li(_,M=>{if(/^o?_?jet$/.test(l)&&/spray/.test(M.material.name))return;let I=new Qr(M.geometry,M.material,E),R=M.material.transparent;I.castShadow=y&&!R&&!/^(o_house|tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(l),I.receiveShadow=!R,I.frustumCulled=I.matrixAutoUpdate=!1,I.instanceMatrix.setUsage(bl),h&&I.setColorAt(0,a),t.add(I),x.push(I)}),x},g=n["T|"+l+"~lo"],v=g?Math.min(u.length,h?h[2]:70):u.length,m=[d(n["T|"+l],g?v:u.length,!g),d(g,u.length,!0),d(n["T|"+l+"~far"],u.length,!1)];c.makeEmpty(),Li(n["T|"+l],_=>{_.geometry.computeBoundingBox(),c.union(_.geometry.boundingBox)}),c.getBoundingSphere(o);let p=/^(o_|tree|palm)/.test(l)?1.25:1,b=/^(o_|tree|palm|jet)/.test(l),S={name:l,tier:m,on:u.map(_=>IC[_[1]]??LC),cap:v,m:f,d:h?h[1]:l==="imac"?4.2:5,now:[0,0,0],dirty:[1e9,1e9,1e9],want:[0,1,2].map(()=>new Int32Array(u.length).fill(-1)),p:f.map((_,E)=>{let y=u[E][6]??1;if(h)return[u[E][2],u[E][4]+h[0]*y+.5,-u[E][3],h[3]];let x=o.center.clone().applyMatrix4(_);return[x.x,x.y,x.z,o.radius*y*p,!b&&u[E][1]<4]}),c:h&&u.map((_,E)=>{let y=E*.618%1,x=E*.755%1;return new Me(.84+.3*y,.9+.2*x,.82+.25*y*x)})};bp.push(S),(l==="jet"||l==="o_jet")&&(l==="jet"?gd(u,"pool",.95,1.9,xd,.1):gd(u,"rill",.35,.25,Math.round(xd*.22),.05))}return t}async function XS(n,e,t){let i=await Sb(await Sr(await Qt("furn",t))),s={};wb(i.scene);for(let c of i.scene.children)s[c.name]=c;for(let c of["T|snack","T|snackc"])Li(s[c],o=>{/^img:items/.test(o.material.name)&&(o.material=o.material.clone(),o.material.emissive.set("#fff"),o.material.emissiveMap=o.material.map,o.material.emissiveIntensity=.85)});let r=new lt;for(let c in s)if(!c.startsWith("T|")){let o=s[c];Li(o,l=>{l.castShadow=!1,l.receiveShadow=!l.material.transparent}),VS(o,e.light),o.userData.atlas==="yard"&&Li(o,l=>Object.assign(l.material,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8})),r.add(o)}r.updateMatrixWorld(!0),Tb(r),await yc(r),$e.add(r);let a=qS(s,n.inst);for(let c of bp)for(let o of c.tier)if(o)for(let l of o)l.visible=!1;await yc(a),$e.add(a),Hx(s),gp="x",Tp(),Sx({cam:ve,lods:bp,inst:n.inst,model:s["T|imac"],solid:dc,popup:St("#sit"),touch:Ii,calm:Iu,still:matchMedia("(prefers-reduced-motion: reduce)").matches,lock:()=>{yb&&Lu()}}),window.T.furnished=!0}async function DC(n,e){let t=AC(e).catch(s=>{Mu(s),console.error(s)});window.T.furnished||await XS(n,e),t.then(oC).catch(s=>{Mu(s),console.error(s)}).finally(()=>window.T.garage=!0);let i=["light:yard","light:home"];await cy(tt,ub?[...i,...e.order.filter(s=>!i.includes(s))]:e.order),cb.push(()=>{T0(),Tp()},()=>{window.T.full=!0})}function Tp(n){for(let e in Or)(!n||n.includes(e))&&(Or[e].dispose(),delete Or[e]);(!n||n.includes(Kt))&&(Kt=""),n||(tt.shadowMap.needsUpdate=!0)}var cb=[],Ur=0,xS=[0,0,0,0];function NC(n){let e=[ei(),wn(),Ni,kr],t=!$n()&&e.some((r,a)=>Math.abs(r-xS[a])>.002);if(xS=e,Ur=t?Math.min(Ur,0)-n:Math.max(Ur,0)+n,cb.length){(Ur>.4||Ur<-6)&&(Ur=0,cb.shift()());return}if(Ur<.6||!window.T.full||window.T.pause)return;let i=ve.position,s=mb.filter(r=>r[0]!=="cab").map(r=>[Math.hypot(r[1]-i.x,(r[3]-i.y)*2,r[2]+i.z),r]).sort((r,a)=>r[0]-a[0]).slice(0,4).find(([r,a])=>r<30&&!Or[a[0]]);s&&(Ur=0,LS(s[1]))}var FC=()=>document.readyState==="loading"?new Promise(n=>addEventListener("DOMContentLoaded",n,{once:!0})):Promise.resolve();FC().then(RC).catch(TC);window.T={get drive(){return qt},getIn:PS,follow:CS,render:wu,seat:Rx,sound:Ai,lookAt:(n,e,t)=>{let i=ve.position;Ni=Math.atan2(-(n-i.x),-(t-i.z)),kr=Math.atan2(e-i.y,Math.hypot(n-i.x,t-i.z))},sc:$e,cam:ve,press:gc,Q:pc,U:Ln,ZONES:mb,envs:Or,pick:bb,click:_c,act:Sp,put:_p,step:SS,draw:Tu,jump:yp,ev:xu,nature:_0,map:E0,way:I0,crowd:fx,vend:Jx,wallet:Qd,wet:()=>Zn,level:()=>db(xn()),START:nr,L:Pe,call:xc,dyn:Di,R:tt,pause:!1,go:sr,stop:vc,paused:$n,aim:(n,e)=>{Ni=Math.atan2(-(n-ze.start.x),e+ze.start.z)},pos:()=>[ze.start.x,-ze.start.z,ze.start.y-Sn],view:(n,e,t,i,s)=>{ve.position.set(n,t,-e),ve.rotation.set(s*Oa,i*Oa,0),wu()}};RS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
