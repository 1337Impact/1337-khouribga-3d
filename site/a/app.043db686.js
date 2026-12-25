(()=>{var UR=Object.defineProperty;var Kn=(n,e)=>{for(var t in e)UR(n,t,{get:e[t],enumerable:!0})};var j1=0,Z0=1,K1=2;var Ro=1,Y1=2,ml=3,_i=0,fn=1,mt=2,jr=0,gl=1,Co=2,Q0=3,eb=4,bl=5;var Kr=100,J1=101,$1=102,Z1=103,Q1=104,Ku=200,Da=201,ew=202,tw=203,tb=204,nb=205,nw=206,iw=207,sw=208,rw=209,aw=210,ow=211,cw=212,lw=213,uw=214,Pd=0,Id=1,Ld=2,$c=3,Dd=4,Nd=5,Fd=6,Ud=7,ib=0,hw=1,fw=2,Mi=0,sb=1,rb=2,ab=3,ob=4,cb=5,Yu=6,lb=7,B0="attached",dw="detached",ub=300,Yr=301,Na=302,Ju=303,$u=304,Ws=1e3,ss=1001,Zc=1002,pt=1003,xl=1004;var Zu=1005;var qt=1006,ep=1007;var cs=1008;var wi=1009,hb=1010,fb=1011,vl=1012,tp=1013,Ps=1014,Rn=1015,Cn=1016,np=1017,ip=1018,Po=1020,db=35902,pb=35899,mb=1021,gb=1022,$n=1023,qs=1026,tr=1027,sp=1028,rp=1029,Fa=1030,ap=1031;var op=1033,Qu=33776,eh=33777,th=33778,nh=33779,cp=35840,lp=35841,up=35842,hp=35843,fp=36196,dp=37492,pp=37496,mp=37488,gp=37489,ih=37490,bp=37491,xp=37808,vp=37809,yp=37810,_p=37811,Mp=37812,wp=37813,Sp=37814,Ep=37815,Tp=37816,Ap=37817,Rp=37818,Cp=37819,Pp=37820,Ip=37821,Lp=36492,Dp=36494,Np=36495,Fp=36283,Up=36284,sh=36285,kp=36286;var yo=2300,_o=2301,Rd=2302,z0=2303,H0=2400,G0=2401,V0=2402,pw=2500;var bb=0,rh=1,yl=2,mw=3200;var Op=0,gw=1,Jr="",dt="srgb",oi="srgb-linear",Au="linear",bt="srgb";var Cd=7680;var bw=519,xw=512,vw=513,yw=514,xb=515,_w=516,Mw=517,vb=518,yb=519,_b=35044,ah=35048;var oh="300 es",rs=2e3,Qc=2001;function kR(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var OR={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(OR.Float16Array=Float16Array);function BR(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function el(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ww(){let n=el("canvas");return n.style.display="block",n}var QM={},tl=null;function Ru(...n){let e="THREE."+n.shift();tl?tl("log",e,...n):console.log(e,...n)}function Sw(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=Sw(n);let e="THREE."+n.shift();if(tl)tl("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ue(...n){n=Sw(n);let e="THREE."+n.shift();if(tl)tl("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function as(...n){let e=n.join(" ");e in QM||(QM[e]=!0,Ie(...n))}function Ew(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Tw={[Pd]:Pd,[Ld]:Fd,[Dd]:Dd,[$c]:Nd,[Id]:Id,[Fd]:Ld,[Ud]:Ud,[Nd]:$c},Xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],e1=1234567,Eu=Math.PI/180,Mo=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function Mb(n,e){return(n%e+e)%e}function zR(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function HR(n,e,t){return n!==e?(t-n)/(e-n):0}function Tu(n,e,t){return(1-t)*n+t*e}function GR(n,e,t,i){return Tu(n,e,1-Math.exp(-t*i))}function VR(n,e=1){return e-Math.abs(Mb(n,e*2)-e)}function WR(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qR(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function XR(n,e){return n+Math.floor(Math.random()*(e-n+1))}function jR(n,e){return n+Math.random()*(e-n)}function KR(n){return n*(.5-Math.random())}function YR(n){n!==void 0&&(e1=n);let e=e1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function JR(n){return n*Eu}function $R(n){return n*Mo}function ZR(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function QR(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ch(n){return Math.pow(2,Math.floor(Math.log2(n)))}function e2(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*d,o*l);break;case"YXY":n.set(c*d,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*d,o*u,o*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Bp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Sb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Bp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var zp={DEG2RAD:Eu,RAD2DEG:Mo,generateUUID:nr,clamp:Xe,euclideanModulo:Mb,mapLinear:zR,inverseLerp:HR,lerp:Tu,damp:GR,pingpong:VR,smoothstep:WR,smootherstep:qR,randInt:XR,randFloat:jR,randFloatSpread:KR,seededRandom:YR,degToRad:JR,radToDeg:$R,isPowerOfTwo:ZR,ceilPowerOfTwo:QR,floorPowerOfTwo:ch,setQuaternionFromProperEuler:e2,normalize:Sb,denormalize:wb},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,c=c*g+f*o,l=l*g+d*o,u=u*g+p*o,h=h*g+x*o}else{c=c*g+f*o,l=l*g+d*o,u=u*g+p*o,h=h*g+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-o*d,e[t+2]=l*p+u*d+o*f-c*h,e[t+3]=u*p-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(t1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(t1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return h0.copy(this).projectOnVector(e),this.sub(h0)}reflect(e){return this.sub(h0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},h0=new I,t1=new Xt,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],_=s[7],w=s[2],y=s[5],b=s[8];return r[0]=a*x+o*v+c*w,r[3]=a*m+o*M+c*y,r[6]=a*g+o*_+c*b,r[1]=l*x+u*v+h*w,r[4]=l*m+u*M+h*y,r[7]=l*g+u*_+h*b,r[2]=f*x+d*v+p*w,r[5]=f*m+d*M+p*y,r[8]=f*g+d*_+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,p=t*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(f0.makeScale(e,t)),this}rotate(e){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(f0.makeRotation(-e)),this}translate(e,t){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(f0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},f0=new je,n1=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i1=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t2(){let n={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Jc(s.r),s.g=Jc(s.g),s.b=Jc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jr?Au:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oi]:{primaries:e,whitePoint:i,transfer:Au,toXYZ:n1,fromXYZ:i1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:n1,fromXYZ:i1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),n}var et=t2();function Nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pc,kd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pc===void 0&&(Pc=el("canvas")),Pc.width=e.width,Pc.height=e.height;let s=Pc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Pc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=el("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nr(t[i]/255)*255):t[i]=Nr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n2=0,nl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(d0(s[a].image)):r.push(d0(s[a]))}else r=d0(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function d0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var i2=0,p0=new I,Ot=class n extends Xs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ss,s=ss,r=qt,a=cs,o=$n,c=wi,l=n.DEFAULT_ANISOTROPY,u=Jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=nr(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(p0).x}get height(){return this.source.getSize(p0).y}get depth(){return this.source.getSize(p0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ub)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ws:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ws:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=ub;Ot.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Xe(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(d+1)/2,w=(g+1)/2,y=(u+f)/4,b=(h+x)/4,S=(p+m)/4;return M>_&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=b/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=y/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=b/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Od=class extends Xs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new nl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends Od{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Cu=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bd=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ee=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m)}set(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ic.setFromMatrixColumn(e,0).length(),r=1/Ic.setFromMatrixColumn(e,1).length(),a=1/Ic.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f-x*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s2,e,r2)}lookAt(e,t,i){let s=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),wa.crossVectors(i,Fi),wa.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),wa.crossVectors(i,Fi)),wa.normalize(),Kf.crossVectors(Fi,wa),s[0]=wa.x,s[4]=Kf.x,s[8]=Fi.x,s[1]=wa.y,s[5]=Kf.y,s[9]=Fi.y,s[2]=wa.z,s[6]=Kf.z,s[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],M=i[7],_=i[11],w=i[15],y=s[0],b=s[4],S=s[8],L=s[12],R=s[1],N=s[5],D=s[9],P=s[13],U=s[2],z=s[6],B=s[10],H=s[14],J=s[3],q=s[7],Q=s[11],pe=s[15];return r[0]=a*y+o*R+c*U+l*J,r[4]=a*b+o*N+c*z+l*q,r[8]=a*S+o*D+c*B+l*Q,r[12]=a*L+o*P+c*H+l*pe,r[1]=u*y+h*R+f*U+d*J,r[5]=u*b+h*N+f*z+d*q,r[9]=u*S+h*D+f*B+d*Q,r[13]=u*L+h*P+f*H+d*pe,r[2]=p*y+x*R+m*U+g*J,r[6]=p*b+x*N+m*z+g*q,r[10]=p*S+x*D+m*B+g*Q,r[14]=p*L+x*P+m*H+g*pe,r[3]=v*y+M*R+_*U+w*J,r[7]=v*b+M*N+_*z+w*q,r[11]=v*S+M*D+_*B+w*Q,r[15]=v*L+M*P+_*H+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=c*d-l*f,M=o*d-l*h,_=o*f-c*h,w=a*d-l*u,y=a*f-c*u,b=a*h-o*u;return t*(x*v-m*M+g*_)-i*(p*v-m*w+g*y)+s*(p*M-x*w+g*b)-r*(p*_-x*y+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-i*a,M=t*c-s*a,_=t*l-r*a,w=i*c-s*o,y=i*l-r*o,b=s*l-r*c,S=u*x-h*p,L=u*m-f*p,R=u*g-d*p,N=h*m-f*x,D=h*g-d*x,P=f*g-d*m,U=v*P-M*D+_*N+w*R-y*L+b*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return e[0]=(o*P-c*D+l*N)*z,e[1]=(s*D-i*P-r*N)*z,e[2]=(x*b-m*y+g*w)*z,e[3]=(f*y-h*b-d*w)*z,e[4]=(c*R-a*P-l*L)*z,e[5]=(t*P-s*R+r*L)*z,e[6]=(m*_-p*b-g*M)*z,e[7]=(u*b-f*_+d*M)*z,e[8]=(a*D-o*R+l*S)*z,e[9]=(i*R-t*D-r*S)*z,e[10]=(p*y-x*_+g*v)*z,e[11]=(h*_-u*y-d*v)*z,e[12]=(o*L-a*N-c*S)*z,e[13]=(t*N-i*L+s*S)*z,e[14]=(x*M-p*w-m*v)*z,e[15]=(u*w-h*M+f*v)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,p=r*h,x=a*u,m=a*h,g=o*h,v=c*l,M=c*u,_=c*h,w=i.x,y=i.y,b=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+_)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-_)*y,s[5]=(1-(f+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+M)*b,s[9]=(m-v)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ic.set(s[0],s[1],s[2]).length(),o=Ic.set(s[4],s[5],s[6]).length(),c=Ic.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ws.copy(this);let l=1/a,u=1/o,h=1/c;return ws.elements[0]*=l,ws.elements[1]*=l,ws.elements[2]*=l,ws.elements[4]*=u,ws.elements[5]*=u,ws.elements[6]*=u,ws.elements[8]*=h,ws.elements[9]*=h,ws.elements[10]*=h,t.setFromRotationMatrix(ws),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=rs,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===rs)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qc)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=rs,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===rs)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qc)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ic=new I,ws=new Ee,s2=new I(0,0,0),r2=new I(1,1,1),wa=new I,Kf=new I,Fi=new I,s1=new Ee,r1=new Xt,Fr=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return s1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(s1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return r1.setFromEuler(this),this.setFromQuaternion(r1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fr.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a2=0,a1=new I,Lc=new Xt,Ar=new Ee,Yf=new I,fu=new I,o2=new I,c2=new Xt,o1=new I(1,0,0),c1=new I(0,1,0),l1=new I(0,0,1),u1={type:"added"},l2={type:"removed"},Dc={type:"childadded",child:null},m0={type:"childremoved",child:null},g0=!0,b0=!0,Kt=class n extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Fr,i=new Xt,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new je}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=g0,this.matrixWorldAutoUpdate=b0,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lc.setFromAxisAngle(e,t),this.quaternion.multiply(Lc),this}rotateOnWorldAxis(e,t){return Lc.setFromAxisAngle(e,t),this.quaternion.premultiply(Lc),this}rotateX(e){return this.rotateOnAxis(o1,e)}rotateY(e){return this.rotateOnAxis(c1,e)}rotateZ(e){return this.rotateOnAxis(l1,e)}translateOnAxis(e,t){return a1.copy(e).applyQuaternion(this.quaternion),this.position.add(a1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(o1,e)}translateY(e){return this.translateOnAxis(c1,e)}translateZ(e){return this.translateOnAxis(l1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ar.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yf.copy(e):Yf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ar.lookAt(fu,Yf,this.up):Ar.lookAt(Yf,fu,this.up),this.quaternion.setFromRotationMatrix(Ar),s&&(Ar.extractRotation(s.matrixWorld),Lc.setFromRotationMatrix(Ar),this.quaternion.premultiply(Lc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(u1),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l2),m0.child=e,this.dispatchEvent(m0),m0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(u1),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fu,e,o2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fu,c2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),g0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),g0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),b0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),b0=e}};Kt.DEFAULT_UP=new I(0,1,0);var rt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},u2={type:"move"},il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Aw={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},mo={h:0,s:0,l:0};function x0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Mb(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=x0(a,r,e+1/3),this.g=x0(a,r,e),this.b=x0(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=dt){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let i=Aw[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}copyLinearToSRGB(e){return this.r=Jc(e.r),this.g=Jc(e.g),this.b=Jc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return et.workingToColorSpace(Jn.copy(this),e),Math.round(Xe(Jn.r*255,0,255))*65536+Math.round(Xe(Jn.g*255,0,255))*256+Math.round(Xe(Jn.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=dt){et.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,s=Jn.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(mo),Ss.s===0&&(Ss.h=mo.h),mo.s===0&&(mo.h=Ss.h);let i=Tu(Ss.h,mo.h,t),s=Tu(Ss.s,mo.s,t),r=Tu(Ss.l,mo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ve;ve.NAMES=Aw;var Pu=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},js=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fr,this.environmentIntensity=1,this.environmentRotation=new Fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Es=new I,Rr=new I,v0=new I,Cr=new I,Nc=new I,Fc=new I,h1=new I,y0=new I,_0=new I,M0=new I,w0=new qe,S0=new qe,E0=new qe,Ca=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Es.subVectors(e,t),s.cross(Es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Es.subVectors(s,t),Rr.subVectors(i,t),v0.subVectors(e,t);let a=Es.dot(Es),o=Es.dot(Rr),c=Es.dot(v0),l=Rr.dot(Rr),u=Rr.dot(v0),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,p=(a*u-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Cr)===null?!1:Cr.x>=0&&Cr.y>=0&&Cr.x+Cr.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Cr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cr.x),c.addScaledVector(a,Cr.y),c.addScaledVector(o,Cr.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return w0.setScalar(0),S0.setScalar(0),E0.setScalar(0),w0.fromBufferAttribute(e,t),S0.fromBufferAttribute(e,i),E0.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(w0,r.x),a.addScaledVector(S0,r.y),a.addScaledVector(E0,r.z),a}static isFrontFacing(e,t,i,s){return Es.subVectors(i,t),Rr.subVectors(e,t),Es.cross(Rr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Es.subVectors(this.c,this.b),Rr.subVectors(this.a,this.b),Es.cross(Rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Nc.subVectors(s,i),Fc.subVectors(r,i),y0.subVectors(e,i);let c=Nc.dot(y0),l=Fc.dot(y0);if(c<=0&&l<=0)return t.copy(i);_0.subVectors(e,s);let u=Nc.dot(_0),h=Fc.dot(_0);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Nc,a);M0.subVectors(e,r);let d=Nc.dot(M0),p=Fc.dot(M0);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Fc,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return h1.subVectors(r,s),o=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(h1,o);let g=1/(m+x+f);return a=x*g,o=f*g,t.copy(i).addScaledVector(Nc,a).addScaledVector(Fc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ts.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ts.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ts.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ts):Ts.fromBufferAttribute(r,a),Ts.applyMatrix4(e.matrixWorld),this.expandByPoint(Ts);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jf.copy(i.boundingBox)),Jf.applyMatrix4(e.matrixWorld),this.union(Jf)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ts),Ts.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(du),$f.subVectors(this.max,du),Uc.subVectors(e.a,du),kc.subVectors(e.b,du),Oc.subVectors(e.c,du),!T0(h2,Uc,kc,Oc,$f)))return!1;Sa.subVectors(kc,Uc),Ea.subVectors(Oc,kc),go.subVectors(Uc,Oc);let t=[0,-Sa.z,Sa.y,0,-Ea.z,Ea.y,0,-go.z,go.y,Sa.z,0,-Sa.x,Ea.z,0,-Ea.x,go.z,0,-go.x,-Sa.y,Sa.x,0,-Ea.y,Ea.x,0,-go.y,go.x,0];return T0(t,Uc,kc,Oc,$f)?(Zf.crossVectors(Sa,Ea),t=[Zf.x,Zf.y,Zf.z],T0(t,Uc,kc,Oc,$f)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ts).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ts).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pr=[new I,new I,new I,new I,new I,new I,new I,new I],Ts=new I,Jf=new tn,Uc=new I,kc=new I,Oc=new I,Sa=new I,Ea=new I,go=new I,du=new I,$f=new I,Zf=new I,bo=new I,h2=[1,0,0,0,1,0,0,0,1];function T0(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bo.fromArray(n,r);let o=s.x*Math.abs(bo.x)+s.y*Math.abs(bo.y)+s.z*Math.abs(bo.z),c=e.dot(bo),l=t.dot(bo),u=i.dot(bo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var cn=new I,Qf=new be,f2=0,tt=class extends Xs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_b,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Bp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qf.fromBufferAttribute(this,t),Qf.applyMatrix3(e),this.setXY(t,Qf.x,Qf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sb(e,this.array)}};var sl=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var rl=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},d2=new tn,pu=new I,A0=new I,Dt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):d2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pu.subVectors(e,this.center);let t=pu.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pu,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(A0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pu.copy(e.center).add(A0)),this.expandByPoint(pu.copy(e.center).sub(A0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p2=0,is=new Ee,R0=new Kt,Bc=new I,Ui=new tn,mu=new tn,Hs=new I,ed=new I,td=new I,ut=class n extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kR(e)?rl:sl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return is.makeRotationFromQuaternion(e),this.applyMatrix4(is),this}rotateX(e){return is.makeRotationX(e),this.applyMatrix4(is),this}rotateY(e){return is.makeRotationY(e),this.applyMatrix4(is),this}rotateZ(e){return is.makeRotationZ(e),this.applyMatrix4(is),this}translate(e,t,i){return is.makeTranslation(e,t,i),this.applyMatrix4(is),this}scale(e,t,i){return is.makeScale(e,t,i),this.applyMatrix4(is),this}lookAt(e){return R0.lookAt(e),R0.updateMatrix(),this.applyMatrix4(R0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bc).negate(),this.translate(Bc.x,Bc.y,Bc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ed.addVectors(this.boundingBox.min,Ui.min),td.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ed),this.boundingBox.expandByPoint(td)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mu.setFromBufferAttribute(o),this.morphTargetsRelative?(ed.addVectors(Ui.min,mu.min),td.addVectors(Ui.max,mu.max),Ui.expandByPoint(ed),Ui.expandByPoint(td)):(Ui.expandByPoint(mu.min),Ui.expandByPoint(mu.max))}Ui.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Hs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Hs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Hs.fromBufferAttribute(o,l),c&&(Bc.fromBufferAttribute(e,l),Hs.add(Bc)),s=Math.max(s,i.distanceToSquared(Hs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new tt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new I,c[L]=new I;let u=new I,h=new I,f=new I,d=new be,p=new be,x=new be,m=new I,g=new I;function v(L,R,N){l[L]=l[R]=l[N]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(D),o[L].add(m),o[R].add(m),o[N].add(m),c[L].add(g),c[R].add(g),c[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,R=M.length;L<R;++L){let N=M[L],D=N.start,P=N.count;for(let U=D,z=Math.min(e.count,D+P);U<z;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new I,w=new I,y=new I,b=new I;function S(L){y.fromBufferAttribute(s,L),b.copy(y);let R=o[L];_.copy(R),_.sub(y.multiplyScalar(y.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),w.crossVectors(b,R);let D=w.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,D)}for(let L=0,R=i.count;L<R;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Hs.fromBufferAttribute(e,t),Hs.normalize(),e.setXYZ(t,Hs.x,Hs.y,Hs.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new tt(f,u,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_b,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=f1(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=f1(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function f1(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=nr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ai=new I,Pa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Bp(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ru("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ru("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wb(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sb(e,this.data.array)}},C0=new I,m2=new I,g2=new je,Fn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=C0.subVectors(i,t).cross(m2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(C0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||g2.getNormalMatrix(e),s=this.coplanarPoint(C0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},b2=0,ci=class extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=gl,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tb,this.blendDst=nb,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=$c,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cd,this.stencilZFail=Cd,this.stencilZPass=Cd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},al=class extends ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zc,gu=new I,Hc=new I,Gc=new I,Vc=new be,bu=new be,Rw=new Ee,nd=new I,xu=new I,id=new I,d1=new be,P0=new be,p1=new be,Iu=class extends Kt{constructor(e=new al){if(super(),this.isSprite=!0,this.type="Sprite",zc===void 0){zc=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wo(t,5);zc.setIndex([0,1,2,0,2,3]),zc.setAttribute("position",new Pa(i,3,0,!1)),zc.setAttribute("uv",new Pa(i,2,3,!1))}this.geometry=zc,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hc.setFromMatrixScale(this.matrixWorld),Rw.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hc.multiplyScalar(-Gc.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;sd(nd.set(-.5,-.5,0),Gc,a,Hc,s,r),sd(xu.set(.5,-.5,0),Gc,a,Hc,s,r),sd(id.set(.5,.5,0),Gc,a,Hc,s,r),d1.set(0,0),P0.set(1,0),p1.set(1,1);let o=e.ray.intersectTriangle(nd,xu,id,!1,gu);if(o===null&&(sd(xu.set(-.5,.5,0),Gc,a,Hc,s,r),P0.set(0,1),o=e.ray.intersectTriangle(nd,id,xu,!1,gu),o===null))return;let c=e.ray.origin.distanceTo(gu);c<e.near||c>e.far||t.push({distance:c,point:gu.clone(),uv:Ca.getInterpolation(gu,nd,xu,id,d1,P0,p1,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function sd(n,e,t,i,s,r){Vc.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(bu.x=r*Vc.x-s*Vc.y,bu.y=s*Vc.x+r*Vc.y):bu.copy(Vc),n.copy(e),n.x+=bu.x,n.y+=bu.y,n.applyMatrix4(Rw)}var Ir=new I,I0=new I,rd=new I,ad=new I,Ks=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){I0.copy(e).add(t).multiplyScalar(.5),rd.copy(t).sub(e).normalize(),ad.copy(this.origin).sub(I0);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rd),o=ad.dot(this.direction),c=-ad.dot(rd),l=ad.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*c-o,f=a*o-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(I0).addScaledVector(rd,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ir.subVectors(e.center,this.origin);let i=Ir.dot(this.direction),s=Ir.dot(Ir)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,v=i.y-a.y,M=i.z-a.z,_=Math.abs(c),w=Math.abs(l),y=Math.abs(u),b,S,L,R,N,D,P,U,z,B,H,J;if(_>=w&&_>=y?(L=c,D=h,z=p,J=g,c>=0?(b=l,S=u,R=f,N=d,P=x,U=m,B=v,H=M):(b=u,S=l,R=d,N=f,P=m,U=x,B=M,H=v)):w>=y?(L=l,D=f,z=x,J=v,l>=0?(b=u,S=c,R=d,N=h,P=m,U=p,B=M,H=g):(b=c,S=u,R=h,N=d,P=p,U=m,B=g,H=M)):(L=u,D=d,z=m,J=M,u>=0?(b=c,S=l,R=h,N=f,P=p,U=x,B=g,H=v):(b=l,S=c,R=f,N=h,P=x,U=p,B=v,H=g)),L===0)return null;let q=b/L,Q=S/L,pe=1/L,ae=R-q*D,Te=N-Q*D,j=P-q*z,he=U-Q*z,we=B-q*J,Me=H-Q*J,fe=we*he-Me*j,$e=ae*Me-Te*we,an=j*Te-he*ae;if(s){if(fe<0||$e<0||an<0)return null}else if((fe<0||$e<0||an<0)&&(fe>0||$e>0||an>0))return null;let Oe=fe+$e+an;if(Oe===0)return null;let yt=pe*(fe*D+$e*z+an*J);return(Oe>0?yt<0:yt>0)?null:this.at(yt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fr,this.combine=ib,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},m1=new Ee,xo=new Ks,od=new Dt,g1=new I,cd=new I,ld=new I,ud=new I,b1=new I,x1=new I,v1=new I,hd=new be,fd=new be,dd=new be,L0=new qe,pd=new qe,y1=new I,md=new I,Ye=class extends Kt{constructor(e=new ut,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){pd.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(L0.fromBufferAttribute(a[l],t),o?pd.addScaledVector(L0,h):pd.addScaledVector(L0.sub(i),h))}i.add(pd)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),od.copy(i.boundingSphere),od.applyMatrix4(r),xo.copy(e.ray).recast(e.near),!(od.containsPoint(xo.origin)===!1&&(xo.intersectSphere(od,g1)===null||xo.origin.distanceToSquared(g1)>(e.far-e.near)**2))&&(m1.copy(r).invert(),xo.copy(e.ray).applyMatrix4(m1),!(i.boundingBox!==null&&xo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xo)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,w=M;_<w;_+=3){let y=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);s=gd(this,g,e,i,l,u,h,y,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=gd(this,a,e,i,l,u,h,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,w=M;_<w;_+=3){let y=_,b=_+1,S=_+2;s=gd(this,g,e,i,l,u,h,y,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;s=gd(this,a,e,i,l,u,h,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function x2(n,e,t,i,s,r,a,o){let c;if(e.side===fn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===_i,o),c===null)return null;md.copy(o),md.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(md);return l<t.near||l>t.far?null:{distance:l,point:md.clone(),object:n}}function gd(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,cd),n.getVertexAttribute("position",c,ld),n.getVertexAttribute("position",l,ud);let u=x2(n,e,t,i,cd,ld,ud,y1);if(u){let h=new I;Ca.getBarycoord(y1,cd,ld,ud,h),s&&(n.getVertexAttribute("uv",o,hd),n.getVertexAttribute("uv",c,fd),n.getVertexAttribute("uv",l,dd),u.uv=new be().addScaledVector(hd,h.x).addScaledVector(fd,h.y).addScaledVector(dd,h.z)),r&&(n.getVertexAttribute("uv1",o,hd),n.getVertexAttribute("uv1",c,fd),n.getVertexAttribute("uv1",l,dd),u.uv1=new be().addScaledVector(hd,h.x).addScaledVector(fd,h.y).addScaledVector(dd,h.z)),a&&(n.getVertexAttribute("normal",o,b1),n.getVertexAttribute("normal",c,x1),n.getVertexAttribute("normal",l,v1),u.normal=new I().addScaledVector(b1,h.x).addScaledVector(x1,h.y).addScaledVector(v1,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};Ca.getNormal(cd,ld,ud,f.normal),u.face=f,u.barycoord=h}return u}var vu=new qe,_1=new qe,M1=new qe,w1=new qe,yu=new qe,bd=new I,D0=new Dt,S1=new Ee,N0=new Ks,Ur=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=B0,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bd),this.boundingBox.expandByPoint(bd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bd),this.boundingSphere.expandByPoint(bd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),D0.copy(this.boundingSphere),D0.applyMatrix4(s),e.ray.intersectsSphere(D0)!==!1&&(S1.copy(s).invert(),N0.copy(e.ray).applyMatrix4(S1),!(this.boundingBox!==null&&N0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,N0)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(yu.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,yu),i.x=yu.x,i.y=yu.y,i.z=yu.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===B0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dw?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;_1.fromBufferAttribute(s.attributes.skinIndex,e),M1.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(vu.copy(t),t.set(0,0,0,0)):(vu.set(t.x,t.y,t.z,1),t.set(0,0,0)),vu.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=M1.getComponent(r);if(a!==0){let o=_1.getComponent(r);w1.copy(vu).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(w1,a)}}return t.isVector4&&(t.w=vu.w),t.applyMatrix4(this.bindMatrixInverse)}},As=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ys=class extends Ot{constructor(e=null,t=1,i=1,s,r,a,o,c,l=pt,u=pt,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},E1=new Ee,v2=new Ee,kr=class n{constructor(e=[],t=[]){this.uuid=nr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ee;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:v2;E1.multiplyMatrices(o,t[r]),E1.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ys(t,e,e,$n,Rn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new As),this.bones.push(a),this.boneInverses.push(new Ee().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},os=class extends tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wc=new Ee,T1=new Ee,xd=[],A1=new tn,y2=new Ee,_u=new Ye,Mu=new Dt,So=class extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,y2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wc),A1.copy(e.boundingBox).applyMatrix4(Wc),this.boundingBox.union(A1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wc),Mu.copy(e.boundingSphere).applyMatrix4(Wc),this.boundingSphere.union(Mu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(_u.geometry=this.geometry,_u.material=this.material,_u.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mu.copy(this.boundingSphere),Mu.applyMatrix4(i),e.ray.intersectsSphere(Mu)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wc),T1.multiplyMatrices(i,Wc),_u.matrixWorld=T1,_u.raycast(e,xd);for(let a=0,o=xd.length;a<o;a++){let c=xd[a];c.instanceId=r,c.object=this,t.push(c)}xd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,sp,Rn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vo=new Dt,_2=new be(.5,.5),vd=new I,Js=class{constructor(e=new Fn,t=new Fn,i=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=rs,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,d-u,g-p,w-v).normalize(),s[1].setComponents(l+a,d+u,g+p,w+v).normalize(),s[2].setComponents(l+o,d+h,g+x,w+M).normalize(),s[3].setComponents(l-o,d-h,g-x,w-M).normalize(),i)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,g-m,w-_).normalize();else if(s[4].setComponents(l-c,d-f,g-m,w-_).normalize(),t===rs)s[5].setComponents(l+c,d+f,g+m,w+_).normalize();else if(t===Qc)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vo)}intersectsSprite(e){vo.center.set(0,0,0);let t=_2.distanceTo(e.center);return vo.radius=.7071067811865476+t,vo.applyMatrix4(e.matrixWorld),this.intersectsSphere(vo)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(vd.x=s.normal.x>0?e.max.x:e.min.x,vd.y=s.normal.y>0?e.max.y:e.min.y,vd.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},R1=new Ee,zd=class n{constructor(){this.coordinateSystem=rs,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];R1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Js),i[s].setFromProjectionMatrix(R1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Js),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ol=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hd=new I,Gd=new I,C1=new Ee,wu=new Ks,yd=new Dt,F0=new I,P1=new I,Eo=class extends Kt{constructor(e=new ut,t=new ol){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Hd.fromBufferAttribute(t,s-1),Gd.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Hd.distanceTo(Gd);e.setAttribute("lineDistance",new ct(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yd.copy(i.boundingSphere),yd.applyMatrix4(s),yd.radius+=r,e.ray.intersectsSphere(yd)===!1)return;C1.copy(s).invert(),wu.copy(e.ray).applyMatrix4(C1);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=u.getX(x),v=u.getX(x+1),M=_d(this,e,wu,c,g,v,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=_d(this,e,wu,c,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=_d(this,e,wu,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=_d(this,e,wu,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _d(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Hd.fromBufferAttribute(o,s),Gd.fromBufferAttribute(o,r),t.distanceSqToSegment(Hd,Gd,F0,P1)>i)return;F0.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(F0);if(!(l<e.near||l>e.far))return{distance:l,point:P1.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var I1=new I,L1=new I,Lu=class extends Eo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)I1.fromBufferAttribute(t,s),L1.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+I1.distanceTo(L1);e.setAttribute("lineDistance",new ct(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Du=class extends Eo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},cl=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},D1=new Ee,W0=new Ks,Md=new Dt,wd=new I,$s=class extends Kt{constructor(e=new ut,t=new cl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Md.copy(i.boundingSphere),Md.applyMatrix4(s),Md.radius+=r,e.ray.intersectsSphere(Md)===!1)return;D1.copy(s).invert(),W0.copy(e.ray).applyMatrix4(D1);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=l.getX(p);wd.fromBufferAttribute(h,m),N1(wd,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,x=d;p<x;p++)wd.fromBufferAttribute(h,p),N1(wd,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function N1(n,e,t,i,s,r,a){let o=W0.distanceSqToPoint(n);if(o<t){let c=new I;W0.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Nu=class extends Ot{constructor(e=[],t=Yr,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zs=class extends Ot{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Or=class extends Ot{constructor(e,t,i=Ps,s,r,a,o=pt,c=pt,l,u=qs,h=1){if(u!==qs&&u!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fu=class extends Or{constructor(e,t=Ps,i=Yr,s,r,a=pt,o=pt,c,l=qs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Uu=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class n extends ut{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function p(x,m,g,v,M,_,w,y,b,S,L){let R=_/b,N=w/S,D=_/2,P=w/2,U=y/2,z=b+1,B=S+1,H=0,J=0,q=new I;for(let Q=0;Q<B;Q++){let pe=Q*N-P;for(let ae=0;ae<z;ae++){let Te=ae*R-D;q[x]=Te*v,q[m]=pe*M,q[g]=U,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=y>0?1:-1,u.push(q.x,q.y,q.z),h.push(ae/b),h.push(1-Q/S),H+=1}}for(let Q=0;Q<S;Q++)for(let pe=0;pe<b;pe++){let ae=f+pe+z*Q,Te=f+pe+z*(Q+1),j=f+(pe+1)+z*(Q+1),he=f+(pe+1)+z*Q;c.push(ae,Te,he),c.push(Te,j,he),J+=6}o.addGroup(d,J,L),d+=J,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ia=class n extends ut{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new be;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Br=class n extends ut{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function v(){let _=new I,w=new I,y=0,b=(t-e)/i;for(let S=0;S<=r;S++){let L=[],R=S/r,N=R*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,U=P*c+o,z=Math.sin(U),B=Math.cos(U);w.x=N*z,w.y=-R*i+m,w.z=N*B,h.push(w.x,w.y,w.z),_.set(z,b,B).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-R),L.push(p++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let R=x[L][S],N=x[L+1][S],D=x[L+1][S+1],P=x[L][S+1];(e>0||L!==0)&&(u.push(R,N,P),y+=3),(t>0||L!==r-1)&&(u.push(N,D,P),y+=3)}l.addGroup(g,y,0),g+=y}function M(_){let w=p,y=new be,b=new I,S=0,L=_===!0?e:t,R=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let N=p;for(let D=0;D<=s;D++){let U=D/s*c+o,z=Math.cos(U),B=Math.sin(U);b.x=L*B,b.y=m*R,b.z=L*z,h.push(b.x,b.y,b.z),f.push(0,R,0),y.x=z*.5+.5,y.y=B*.5*R+.5,d.push(y.x,y.y),p++}for(let D=0;D<s;D++){let P=w+D,U=N+D;_===!0?u.push(U,U+1,P):u.push(U+1,U,P),S+=3}l.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ku=class n extends Br{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ll=class n extends ut{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new I,f=new be,d=new I,p=new I,x=new I,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let M=i+v*u*s,_=Math.sin(M),w=Math.cos(M);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*_,h.y=e[y].y,h.z=e[y].x*w,a.push(h.x,h.y,h.z),f.x=v/t,f.y=y/(e.length-1),o.push(f.x,f.y);let b=c[3*y+0]*_,S=c[3*y+1],L=c[3*y+0]*w;l.push(b,S,L)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let _=M+v*e.length,w=_,y=_+e.length,b=_+e.length+1,S=_+1;r.push(w,y,S),r.push(b,S,y)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Un=class n extends ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*f-a;for(let M=0;M<l;M++){let _=M*h-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let M=v+l*g,_=v+l*(g+1),w=v+1+l*(g+1),y=v+1+l*g;d.push(M,_,y),d.push(_,w,y)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ou=class n extends ut{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new I,p=new be;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,M=v,_=v+i+1,w=v+i+2,y=v+1;o.push(M,_,y),o.push(_,w,y)}}this.setIndex(o),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zr=class n extends ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new I,f=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],M=g/i,_=a+M*o,w=e*Math.cos(_),y=Math.sqrt(e*e-w*w),b=0;g===0&&a===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let L=S/t,R=s+L*r;h.x=-y*Math.cos(R),h.y=w,h.z=y*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(L+b,1-M),v.push(l++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let M=u[g][v+1],_=u[g][v],w=u[g+1][v],y=u[g+1][v+1];(g!==0||a>0)&&d.push(M,_,y),(g!==i-1||c<Math.PI)&&d.push(_,w,y)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bu=class n extends ut{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new I,d=new I,p=new I;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,_=(s+1)*x+m;c.push(g,v,_),c.push(v,M,_)}this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Io(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(F1(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(F1(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=Io(n[t]);for(let s in i)e[s]=i[s]}return e}function F1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function M2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eb(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Hp={clone:Io,merge:Zn},w2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w2,this.fragmentShader=S2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Io(e.uniforms),this.uniformsGroups=M2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vd=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Op,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},li=class extends An{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wd=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qd=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Su(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function E2(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function U1(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function T2(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xd=class extends Qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:H0,endingEnd:H0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case G0:r=e,o=2*t-i;break;case V0:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case G0:a=e,c=2*i-t;break;case V0:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+v*a[l+w]+M*a[c+w]+_*a[h+w];return r}},jd=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},Kd=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yd=class extends Qs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*f+p*2,v=h[g],M=h[g+1],_=e*f+p*2,w=u[_],y=u[_+1],b=R2(i,t,v,w,s);r[p]=Cw(b,x,M,y,m)}return r}};function Cw(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function A2(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function R2(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Cw(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=A2(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Su(e.settings)&&(i.settings={inTangents:Aa(e.settings.inTangents,Array),outTangents:Aa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case Rd:t=this.InterpolantFactoryMethodSmooth;break;case z0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return Rd;case this.InterpolantFactoryMethodBezier:return z0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Su(this.settings)&&(k1(this.settings.inTangents,e),k1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Su(this.settings)&&(O1(this.settings.inTangents,e),O1(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ue("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ue("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&BR(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rd,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Su(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function k1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function O1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=_o;var Hr=class extends yi{constructor(e,t,i){super(e,t,i)}};Hr.prototype.ValueTypeName="bool";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=yo;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var zu=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};zu.prototype.ValueTypeName="color";var Gr=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Gr.prototype.ValueTypeName="number";var Jd=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Xt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vr=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jd(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends yi{constructor(e,t,i){super(e,t,i)}};Wr.prototype.ValueTypeName="string";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=yo;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};La.prototype.ValueTypeName="vector";var Hu=class{constructor(e="",t=-1,i=[],s=pw){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=nr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(P2(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(yi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=E2(c);c=U1(c,1,u),l=U1(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Gr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function C2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gr;case"vector":case"vector2":case"vector3":case"vector4":return La;case"color":return zu;case"quaternion":return Vr;case"bool":case"boolean":return Hr;case"string":return Wr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function P2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=C2(n.type);if(n.times===void 0){let i=[],s=[];T2(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Su(n.settings)&&(t.settings={inTangents:Aa(n.settings.inTangents,Float32Array),outTangents:Aa(n.settings.outTangents,Float32Array)}),t}var Vs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(B1(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!B1(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function B1(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $d=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pw=new $d,er=class{constructor(e){this.manager=e!==void 0?e:Pw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr={},q0=class extends Error{constructor(e,t){super(e),this.response=t}},ul=class extends er{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Lr[e]!==void 0){Lr[e].push({onLoad:t,onProgress:i,onError:s});return}Lr[e]=[],Lr[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Lr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){h.read().then(({done:M,value:_})=>{if(M)g.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let y=0,b=u.length;y<b;y++){let S=u[y];S.onProgress&&S.onProgress(w)}g.enqueue(_),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new q0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Vs.add(`file:${e}`,l);let u=Lr[e];delete Lr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Lr[e];if(u===void 0)throw this.manager.itemError(e),l;delete Lr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qc=new WeakMap,Zd=class extends er{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Vs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=qc.get(a);h===void 0&&(h=[],qc.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=el("img");function c(){u(),t&&t(this);let h=qc.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}qc.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Vs.remove(`image:${e}`);let f=qc.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}qc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vs.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Gu=class extends er{constructor(e){super(e)}load(e,t,i,s){let r=new Ot,a=new Zd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},To=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ao=class extends To{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},U0=new Ee,z1=new I,H1=new I,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;z1.setFromMatrixPosition(e.matrixWorld),t.position.copy(z1),H1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(H1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){U0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(U0,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Qc||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(U0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sd=new I,Ed=new Xt,Gs=new I,Vu=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=rs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sd,Ed,Gs),Gs.x===1&&Gs.y===1&&Gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sd,Ed,Gs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Sd,Ed,Gs),Gs.x===1&&Gs.y===1&&Gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sd,Ed,Gs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ta=new I,G1=new be,V1=new be,en=class extends Vu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(Eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ta.x,Ta.y).multiplyScalar(-e/Ta.z),Ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ta.x,Ta.y).multiplyScalar(-e/Ta.z)}getViewSize(e,t){return this.getViewBounds(e,G1,V1),t.subVectors(V1,G1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},X0=class extends hl{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Mo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wu=class extends To{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new X0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},j0=class extends hl{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},qu=class extends To{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new j0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rs=class extends Vu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},K0=class extends hl{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends To{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new K0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},fl=class extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var k0=new WeakMap,Xu=class extends er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Vs.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{k0.has(a)===!0?(s&&s(k0.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Vs.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),k0.set(c,l),Vs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Vs.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xc=-90,jc=1,dl=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Xc,jc,e,t);s.layers=this.layers,this.add(s);let r=new en(Xc,jc,e,t);r.layers=this.layers,this.add(r);let a=new en(Xc,jc,e,t);a.layers=this.layers,this.add(a);let o=new en(Xc,jc,e,t);o.layers=this.layers,this.add(o);let c=new en(Xc,jc,e,t);c.layers=this.layers,this.add(c);let l=new en(Xc,jc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===rs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Qd=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tb="\\[\\]\\.:\\/",I2=new RegExp("["+Tb+"]","g"),Ab="[^"+Tb+"]",L2="[^"+Tb.replace("\\.","")+"]",D2=/((?:WC+[\/:])*)/.source.replace("WC",Ab),N2=/(WCOD+)?/.source.replace("WCOD",L2),F2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ab),U2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ab),k2=new RegExp("^"+D2+N2+F2+U2+"$"),O2=["material","materials","bones","map"],Td=["__proto__","constructor","prototype"],Y0=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I2,"")}static parseTrackName(e){let t=k2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);O2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Td.includes(i)||Td.includes(t.objectIndex)||Td.includes(s)||Td.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Y0;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PU=new Float32Array(1);var W1=new Ee,Xr=class{constructor(e,t,i=0,s=1/0){this.ray=new Ks(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return W1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(W1),this}intersectObject(e,t=!0,i=[]){return J0(e,this,i,t),i.sort(q1),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)J0(e[s],this,i,t);return i.sort(q1),i}};function q1(n,e){return n.distance-e.distance}function J0(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)J0(r[a],e,t,!0)}}var $0=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var X1=new I,Ad=new I,Kc=new I,Yc=new I,O0=new I,B2=new I,z2=new I,pl=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){X1.subVectors(e,this.start),Ad.subVectors(this.end,this.start);let i=Ad.dot(Ad);if(i===0)return 0;let r=Ad.dot(X1)/i;return t&&(r=Xe(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=B2,i=z2){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;Kc.subVectors(l,o),Yc.subVectors(u,c),O0.subVectors(o,c);let h=Kc.dot(Kc),f=Yc.dot(Yc),d=Yc.dot(O0);if(h<=s&&f<=s)return t.copy(o),i.copy(c),t.distanceToSquared(i);if(h<=s)r=0,a=d/f,a=Xe(a,0,1);else{let p=Kc.dot(O0);if(f<=s)a=0,r=Xe(-p/h,0,1);else{let x=Kc.dot(Yc),m=h*f-x*x;m!==0?r=Xe((x*d-p*f)/m,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=Xe(-p/h,0,1)):a>1&&(a=1,r=Xe((x-p)/h,0,1))}}return t.copy(o).addScaledVector(Kc,r),i.copy(c).addScaledVector(Yc,a),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Dr=H2();function H2(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function G2(n){Math.abs(n)>65504&&Ie("DataUtils.toHalfFloat(): Value out of range."),n=Xe(n,-65504,65504),Dr.floatView[0]=n;let e=Dr.uint32View[0],t=e>>23&511;return Dr.baseTable[t]+((e&8388607)>>Dr.shiftTable[t])}function V2(n){let e=n>>10;return Dr.uint32View[0]=Dr.mantissaTable[Dr.offsetTable[e]+(n&1023)]+Dr.exponentTable[e],Dr.floatView[0]}var ju=class{static toHalfFloat(e){return G2(e)}static fromHalfFloat(e){return V2(e)}};function Rb(n,e,t,i){let s=W2(i);switch(t){case mb:return n*e;case sp:return n*e/s.components*s.byteLength;case rp:return n*e/s.components*s.byteLength;case Fa:return n*e*2/s.components*s.byteLength;case ap:return n*e*2/s.components*s.byteLength;case gb:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case op:return n*e*4/s.components*s.byteLength;case Qu:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case th:case nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lp:case hp:return Math.max(n,16)*Math.max(e,8)/4;case cp:case up:return Math.max(n,8)*Math.max(e,8)/2;case fp:case dp:case mp:case gp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pp:case ih:case bp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _p:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ep:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ip:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Lp:case Dp:case Np:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fp:case Up:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sh:case kp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W2(n){switch(n){case wi:case hb:return{byteLength:1,components:1};case vl:case fb:case Cn:return{byteLength:2,components:1};case np:case ip:return{byteLength:2,components:4};case Ps:case tp:case Rn:return{byteLength:4,components:1};case db:case pb:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zw(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function X2(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var j2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K2=`#ifdef USE_ALPHAHASH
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
#endif`,Y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q2=`#ifdef USE_AOMAP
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
#endif`,e3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t3=`#ifdef USE_BATCHING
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
#endif`,n3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a3=`#ifdef USE_IRIDESCENCE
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
#endif`,o3=`#ifdef USE_BUMPMAP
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
#endif`,c3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g3=`#define PI 3.141592653589793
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
} // validated`,b3=`vec3 transformedNormal = objectNormal;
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
#endif`,x3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M3="gl_FragColor = linearToOutputTexel( gl_FragColor );",w3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S3=`#ifdef USE_ENVMAP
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
#endif`,E3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T3=`#ifdef USE_ENVMAP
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
#endif`,A3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R3=`#ifdef USE_ENVMAP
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
#endif`,C3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D3=`#ifdef USE_GRADIENTMAP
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
}`,N3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O3=`#ifdef USE_ANISOTROPY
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
#endif`,B3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V3=`PhysicalMaterial material;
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
#endif`,W3=`uniform sampler2D dfgLUT;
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
}`,q3=`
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
#endif`,X3=`#if defined( RE_IndirectDiffuse )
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
#endif`,j3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nC=`#if defined( USE_POINTS_UV )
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
#endif`,iC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aC=`#if defined( USE_MORPHCOLORS )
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
#endif`,oC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cC=`#ifdef USE_MORPHTARGETS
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
#endif`,lC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mC=`#ifdef USE_NORMALMAP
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
#endif`,gC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_C=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RC=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CC=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,IC=`float getShadowMask() {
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
}`,LC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DC=`#ifdef USE_SKINNING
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
#endif`,NC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FC=`#ifdef USE_SKINNING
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
#endif`,UC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BC=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zC=`#ifdef USE_TRANSMISSION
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
#endif`,HC=`#ifdef USE_TRANSMISSION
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
#endif`,GC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jC=`uniform sampler2D t2D;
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
}`,KC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YC=`uniform float backgroundBlurriness;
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
}`,JC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$C=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZC=`#include <common>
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
}`,QC=`#if DEPTH_PACKING == 3200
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
}`,eP=`#define DISTANCE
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
}`,tP=`#define DISTANCE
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
}`,nP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iP=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sP=`uniform float scale;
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
}`,rP=`uniform vec3 diffuse;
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
}`,aP=`#include <common>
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
}`,oP=`uniform vec3 diffuse;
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
}`,cP=`#define LAMBERT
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
}`,lP=`#define LAMBERT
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
}`,uP=`#define MATCAP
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
}`,hP=`#define MATCAP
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
}`,fP=`#define NORMAL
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
}`,dP=`#define NORMAL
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
}`,pP=`#define PHONG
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
}`,mP=`#define PHONG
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
}`,gP=`#define STANDARD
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
}`,bP=`#define STANDARD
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
}`,xP=`#define TOON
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
}`,vP=`#define TOON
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
}`,yP=`uniform float size;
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
}`,_P=`uniform vec3 diffuse;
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
}`,MP=`#include <common>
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
}`,wP=`uniform vec3 color;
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
}`,SP=`uniform float rotation;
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
}`,EP=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:j2,alphahash_pars_fragment:K2,alphamap_fragment:Y2,alphamap_pars_fragment:J2,alphatest_fragment:$2,alphatest_pars_fragment:Z2,aomap_fragment:Q2,aomap_pars_fragment:e3,batching_pars_vertex:t3,batching_vertex:n3,begin_vertex:i3,beginnormal_vertex:s3,bsdfs:r3,iridescence_fragment:a3,bumpmap_pars_fragment:o3,clipping_planes_fragment:c3,clipping_planes_pars_fragment:l3,clipping_planes_pars_vertex:u3,clipping_planes_vertex:h3,color_fragment:f3,color_pars_fragment:d3,color_pars_vertex:p3,color_vertex:m3,common:g3,defaultnormal_vertex:b3,displacementmap_pars_vertex:x3,displacementmap_vertex:v3,emissivemap_fragment:y3,emissivemap_pars_fragment:_3,colorspace_fragment:M3,colorspace_pars_fragment:w3,envmap_fragment:S3,envmap_common_pars_fragment:E3,envmap_pars_fragment:T3,envmap_pars_vertex:A3,envmap_physical_pars_fragment:O3,envmap_vertex:R3,fog_vertex:C3,fog_pars_vertex:P3,fog_fragment:I3,fog_pars_fragment:L3,gradientmap_pars_fragment:D3,lightmap_pars_fragment:N3,lights_lambert_fragment:F3,lights_lambert_pars_fragment:U3,lights_pars_begin:k3,lights_toon_fragment:B3,lights_toon_pars_fragment:z3,lights_phong_fragment:H3,lights_phong_pars_fragment:G3,lights_physical_fragment:V3,lights_physical_pars_fragment:W3,lights_fragment_begin:q3,lights_fragment_maps:X3,lights_fragment_end:j3,lightprobes_pars_fragment:K3,logdepthbuf_fragment:Y3,logdepthbuf_pars_fragment:J3,logdepthbuf_pars_vertex:$3,logdepthbuf_vertex:Z3,map_fragment:Q3,map_pars_fragment:eC,map_particle_fragment:tC,map_particle_pars_fragment:nC,metalnessmap_fragment:iC,metalnessmap_pars_fragment:sC,morphinstance_vertex:rC,morphcolor_vertex:aC,morphnormal_vertex:oC,morphtarget_pars_vertex:cC,morphtarget_vertex:lC,normal_fragment_begin:uC,normal_fragment_maps:hC,normal_pars_fragment:fC,normal_pars_vertex:dC,normal_vertex:pC,normalmap_pars_fragment:mC,clearcoat_normal_fragment_begin:gC,clearcoat_normal_fragment_maps:bC,clearcoat_pars_fragment:xC,iridescence_pars_fragment:vC,opaque_fragment:yC,packing:_C,premultiplied_alpha_fragment:MC,project_vertex:wC,dithering_fragment:SC,dithering_pars_fragment:EC,roughnessmap_fragment:TC,roughnessmap_pars_fragment:AC,shadowmap_pars_fragment:RC,shadowmap_pars_vertex:CC,shadowmap_vertex:PC,shadowmask_pars_fragment:IC,skinbase_vertex:LC,skinning_pars_vertex:DC,skinning_vertex:NC,skinnormal_vertex:FC,specularmap_fragment:UC,specularmap_pars_fragment:kC,tonemapping_fragment:OC,tonemapping_pars_fragment:BC,transmission_fragment:zC,transmission_pars_fragment:HC,uv_pars_fragment:GC,uv_pars_vertex:VC,uv_vertex:WC,worldpos_vertex:qC,background_vert:XC,background_frag:jC,backgroundCube_vert:KC,backgroundCube_frag:YC,cube_vert:JC,cube_frag:$C,depth_vert:ZC,depth_frag:QC,distance_vert:eP,distance_frag:tP,equirect_vert:nP,equirect_frag:iP,linedashed_vert:sP,linedashed_frag:rP,meshbasic_vert:aP,meshbasic_frag:oP,meshlambert_vert:cP,meshlambert_frag:lP,meshmatcap_vert:uP,meshmatcap_frag:hP,meshnormal_vert:fP,meshnormal_frag:dP,meshphong_vert:pP,meshphong_frag:mP,meshphysical_vert:gP,meshphysical_frag:bP,meshtoon_vert:xP,meshtoon_frag:vP,points_vert:yP,points_frag:_P,shadow_vert:MP,shadow_frag:wP,sprite_vert:SP,sprite_frag:EP},hh=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Nu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:jr});r.uniforms.tEquirect.value=t;let a=new Ye(s,r),o=t.minFilter;return t.minFilter===cs&&(t.minFilter=qt),new dl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Wp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dl(1,10,null),this._boxMesh=new Ye(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Yr||e.mapping===Na?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lw(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Iw(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lw(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iw(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qp(n,e,t){return new hh(n,{minFilter:cs,generateMipmaps:e,type:Cn,colorSpace:oi,depthBuffer:t})}function wl(n,e,t){return new At({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:fn,blending:jr,depthTest:!1,depthWrite:!1})}function Iw(n){return wl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lw(n){return wl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var TP=256,Dw=256,AP=512,Ib=class{constructor(e){this._cubeMapGenerator=new Wp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ch(6/r),16),TP),o=Math.min(2*a,Dw),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=qp(a,!1,!1),i.texture.minFilter=qt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=RP());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Yr||e.mapping===Na?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ch(s),Dw),AP);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function RP(){return wl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ls={basic:{uniforms:Zn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Zn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Zn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Zn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Zn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Zn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Zn([xe.points,xe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Zn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Zn([xe.common,xe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Zn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Zn([xe.sprite,xe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Zn([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Zn([xe.lights,xe.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ls.physical={uniforms:Zn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Gp={r:0,b:0,g:0},CP=new Ee,Qw=new je;Qw.set(-1,0,0,0,1,0,0,0,1);function PP(n,e,t,i,s,r){let a=new ve(0),o=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,p=null;function x(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let b=y.mapping;(b===Yr||b===Na||b===Ju||b===$u)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(w):y=e.get(y)}return y}function m(w){let y=w.background,b=d.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(w,b));let S=w.backgroundBlurriness;if(b.texture!==y||b.version!==y.pmremVersion||b.blurriness!==S){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Ib(n)),b.renderTarget=p.fromTexture(y,S,b.renderTarget),b.texture!==y&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),y.addEventListener("dispose",b.onTextureDispose),b.texture=y),b.version=y.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function g(w){let y=!1,b=x(w);b===null?M(a,o):b&&b.isColor&&(M(b,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,y){let b=x(y);b&&b.isCubeTexture?(l===void 0&&(l=new Ye(new ki(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Io(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(CP.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qw),l.material.toneMapped=et.getTransfer(b.colorSpace)!==bt,(u!==b||h!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ye(new Un(2,2),new At({name:"BackgroundMaterial",uniforms:Io(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(b.colorSpace)!==bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function M(w,y){w.getRGB(Gp,Eb(n)),t.buffers.color.setClear(Gp.r,Gp.g,Gp.b,y,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:v,dispose:_}}function IP(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(N,D,P,U,z){let B=!1,H=h(N,U,P,D);r!==H&&(r=H,l(r.object)),B=d(N,U,P,z),B&&p(N,U,P,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(N,D,P,U),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,D,P,U){let z=U.wireframe===!0,B=i[D.id];B===void 0&&(B={},i[D.id]=B);let H=N.isInstancedMesh===!0?N.id:0,J=B[H];J===void 0&&(J={},B[H]=J);let q=J[P.id];q===void 0&&(q={},J[P.id]=q);let Q=q[z];return Q===void 0&&(Q=f(c()),q[z]=Q),Q}function f(N){let D=[],P=[],U=[];for(let z=0;z<t;z++)D[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:U,object:N,attributes:{},index:null}}function d(N,D,P,U){let z=r.attributes,B=D.attributes,H=0,J=P.getAttributes();for(let q in J)if(J[q].location>=0){let pe=z[q],ae=B[q];if(ae===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),pe===void 0||pe.attribute!==ae||ae&&pe.data!==ae.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function p(N,D,P,U){let z={},B=D.attributes,H=0,J=P.getAttributes();for(let q in J)if(J[q].location>=0){let pe=B[q];pe===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor));let ae={};ae.attribute=pe,pe&&pe.data&&(ae.data=pe.data),z[q]=ae,H++}r.attributes=z,r.attributesNum=H,r.index=U}function x(){let N=r.newAttributes;for(let D=0,P=N.length;D<P;D++)N[D]=0}function m(N){g(N,0)}function g(N,D){let P=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;P[N]=1,U[N]===0&&(n.enableVertexAttribArray(N),U[N]=1),z[N]!==D&&(n.vertexAttribDivisor(N,D),z[N]=D)}function v(){let N=r.newAttributes,D=r.enabledAttributes;for(let P=0,U=D.length;P<U;P++)D[P]!==N[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function M(N,D,P,U,z,B,H){H===!0?n.vertexAttribIPointer(N,D,P,z,B):n.vertexAttribPointer(N,D,P,U,z,B)}function _(N,D,P,U){x();let z=U.attributes,B=P.getAttributes(),H=D.defaultAttributeValues;for(let J in B){let q=B[J];if(q.location>=0){let Q=z[J];if(Q===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let pe=Q.normalized,ae=Q.itemSize,Te=e.get(Q);if(Te===void 0)continue;let j=Te.buffer,he=Te.type,we=Te.bytesPerElement,Me=he===n.INT||he===n.UNSIGNED_INT||Q.gpuType===tp;if(Q.isInterleavedBufferAttribute){let fe=Q.data,$e=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,an=Q.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Oe=0;Oe<q.locationSize;Oe++)g(q.location+Oe,fe.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Oe=0;Oe<q.locationSize;Oe++)m(q.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Oe=0;Oe<q.locationSize;Oe++)M(q.location+Oe,ae/q.locationSize,he,pe,$e*we,(an+ae/q.locationSize*Oe)*we,Me)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<q.locationSize;fe++)g(q.location+fe,Q.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<q.locationSize;fe++)m(q.location+fe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let fe=0;fe<q.locationSize;fe++)M(q.location+fe,ae/q.locationSize,he,pe,ae*we,ae/q.locationSize*fe*we,Me)}}else if(H!==void 0){let pe=H[J];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(q.location,pe);break;case 3:n.vertexAttrib3fv(q.location,pe);break;case 4:n.vertexAttrib4fv(q.location,pe);break;default:n.vertexAttrib1fv(q.location,pe)}}}}v()}function w(){L();for(let N in i){let D=i[N];for(let P in D){let U=D[P];for(let z in U){let B=U[z];for(let H in B)u(B[H].object),delete B[H];delete U[z]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;let D=i[N.id];for(let P in D){let U=D[P];for(let z in U){let B=U[z];for(let H in B)u(B[H].object),delete B[H];delete U[z]}}delete i[N.id]}function b(N){for(let D in i){let P=i[D];for(let U in P){let z=P[U];if(z[N.id]===void 0)continue;let B=z[N.id];for(let H in B)u(B[H].object),delete B[H];delete z[N.id]}}}function S(N){for(let D in i){let P=i[D],U=N.isInstancedMesh===!0?N.id:0,z=P[U];if(z!==void 0){for(let B in z){let H=z[B];for(let J in H)u(H[J].object),delete H[J];delete z[B]}delete P[U],Object.keys(P).length===0&&delete i[D]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function LP(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function DP(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==$n&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==wi&&b!==Rn&&!S&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ie("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:y}}function NP(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Fn,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,M=v*4,_=g.clippingState||null;c.value=_,_=u(p,f,M,d);for(let w=0;w!==M;++w)_[w]=t[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Nw=256,FP=3,UP=20,eS=256,tS=16,kP=3,OP=new I,BP=new ve,Ml=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=OP}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(BP));let m=new dl(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nw,ch(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===Na?this._setSize(e.image.length===0?Nw:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=qp(e,!1,!1),i=Math.log2(e)-FP;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qp(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zP(),this._integrationMaterial=HP());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tS);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-kP)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(eS*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=GP());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function zP(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eS}u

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
	`)}function HP(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tS}},`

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
	`)}function GP(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UP}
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
	`)}function VP(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ju||d===$u)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new hh(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ju||d===$u,x=d===Yr||d===Na;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ml(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Ml(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Ju?f.mapping=Yr:d===$u&&(f.mapping=Na),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function WP(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&as("WebGLRenderer: "+i+" extension not supported."),s}}}function qP(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?rl:sl,_=new M(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let b=x.array;g=x.version;for(let S=0,L=0;S<v;S+=3){let R=b[S+0],N=b[S+1],D=b[S+2];w[L++]=R,w[L++]=N,w[L++]=N,w[L++]=D,w[L++]=D,w[L++]=R}}else{g=m.version;for(let b=0,S=0;b<v;b+=3){let L=b+0,R=b+1,N=b+2;w[S++]=L,w[S++]=R,w[S++]=R,w[S++]=N,w[S++]=N,w[S++]=L}}_.version=g;let y=r.get(p);y&&e.remove(y),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function XP(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function jP(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function KP(n,e,t){let i=new WeakMap,s=new qe;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let L=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*w*4*h),b=new Cu(y,_,w,h);b.type=Rn,b.needsUpdate=!0;let S=M*4;for(let R=0;R<h;R++){let N=m[R],D=g[R],P=v[R],U=_*w*4*R;for(let z=0;z<N.count;z++){let B=z*S;d===!0&&(s.fromBufferAttribute(N,z),y[U+B+0]=s.x,y[U+B+1]=s.y,y[U+B+2]=s.z,y[U+B+3]=0),p===!0&&(s.fromBufferAttribute(D,z),y[U+B+4]=s.x,y[U+B+5]=s.y,y[U+B+6]=s.z,y[U+B+7]=0),x===!0&&(s.fromBufferAttribute(P,z),y[U+B+8]=s.x,y[U+B+9]=s.y,y[U+B+10]=s.z,y[U+B+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:b,size:new be(_,w)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function YP(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var JP={[sb]:"LINEAR_TONE_MAPPING",[rb]:"REINHARD_TONE_MAPPING",[ab]:"CINEON_TONE_MAPPING",[ob]:"ACES_FILMIC_TONE_MAPPING",[Yu]:"AGX_TONE_MAPPING",[lb]:"NEUTRAL_TONE_MAPPING",[cb]:"CUSTOM_TONE_MAPPING"};function $P(n,e,t,i,s,r){let a=new jt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new ut;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));let h=new Vd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ye(u,h),d=new Rs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1,w=performance.now();this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),c!==null&&c.setSize(y,b);for(let S=0;S<M.length;S++){let L=M[S];L.setSize&&L.setSize(y,b)}},this.setEffects=function(y){M=y,_=M.length>0&&M[0].isRenderPass===!0;let b=a.width,S=a.height;M.length>0&&o===null&&(o=new jt(b,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new jt(b,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&M.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Or(b,S),r===!0&&(l.format=tr,l.type=Po)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<M.length;R++){let N=M[R];N.setSize&&N.setSize(b,S),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(y,b){if(m||y.toneMapping===Mi&&M.length===0)return!1;if(v=b,b!==null){let S=b.width,L=b.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return _===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Mi,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=g,m=!0;let b=performance.now(),S=(b-w)/1e3;w=b;let L=a,R=o;for(let N=0;N<M.length;N++){let D=M[N];D.enabled!==!1&&(D.render(y,R,L,S),D.needsSwap!==!1&&(L=R,R=R===o?c:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,h.defines={},et.getTransfer(p)===bt&&(h.defines.SRGB_TRANSFER="");let N=JP[x];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(v),y.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var nS=new Ot,iS=new Or(1,1),sS=new Fu(1),rS=new Cu,aS=new Bd,oS=new Nu,Fw=[],Uw=[],kw=new Float32Array(16),Ow=new Float32Array(9),Bw=new Float32Array(4);function Sl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fw[s];if(r===void 0&&(r=new Float32Array(s),Fw[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jp(n,e){let t=Uw[e];t===void 0&&(t=new Int32Array(e),Uw[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZP(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function QP(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function eI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function tI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function nI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;Bw.set(i),n.uniformMatrix2fv(this.addr,!1,Bw),pn(t,i)}}function iI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;Ow.set(i),n.uniformMatrix3fv(this.addr,!1,Ow),pn(t,i)}}function sI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;kw.set(i),n.uniformMatrix4fv(this.addr,!1,kw),pn(t,i)}}function rI(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function oI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function cI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function lI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function uI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function hI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function fI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function Kp(n){return n.version===0&&(n.compareFunction=yb,n.needsUpdate=!0),n}function dI(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kp(iS):r=nS,t.setTexture2D(e||r,s)}function pI(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||aS,s)}function mI(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kp(sS):r=oS,t.setTextureCube(e||r,s)}function gI(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rS,s)}function bI(n){switch(n){case 5126:return ZP;case 35664:return QP;case 35665:return eI;case 35666:return tI;case 35674:return nI;case 35675:return iI;case 35676:return sI;case 5124:case 35670:return rI;case 35667:case 35671:return aI;case 35668:case 35672:return oI;case 35669:case 35673:return cI;case 5125:return lI;case 36294:return uI;case 36295:return hI;case 36296:return fI;case 35678:case 36198:case 36298:case 36306:case 35682:return dI;case 35679:case 36299:case 36307:return pI;case 35680:case 36300:case 36308:case 36293:return mI;case 36289:case 36303:case 36311:case 36292:return gI}}function xI(n,e){n.uniform1fv(this.addr,e)}function vI(n,e){let t=Sl(e,this.size,2);n.uniform2fv(this.addr,t)}function yI(n,e){let t=Sl(e,this.size,3);n.uniform3fv(this.addr,t)}function _I(n,e){let t=Sl(e,this.size,4);n.uniform4fv(this.addr,t)}function MI(n,e){let t=Sl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wI(n,e){let t=Sl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SI(n,e){let t=Sl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function EI(n,e){n.uniform1iv(this.addr,e)}function TI(n,e){n.uniform2iv(this.addr,e)}function AI(n,e){n.uniform3iv(this.addr,e)}function RI(n,e){n.uniform4iv(this.addr,e)}function CI(n,e){n.uniform1uiv(this.addr,e)}function PI(n,e){n.uniform2uiv(this.addr,e)}function II(n,e){n.uniform3uiv(this.addr,e)}function LI(n,e){n.uniform4uiv(this.addr,e)}function DI(n,e,t){let i=this.cache,s=e.length,r=jp(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Kp(iS):a=nS;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function NI(n,e,t){let i=this.cache,s=e.length,r=jp(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||aS,r[a])}function FI(n,e,t){let i=this.cache,s=e.length,r=jp(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Kp(sS):a=oS;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function UI(n,e,t){let i=this.cache,s=e.length,r=jp(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rS,r[a])}function kI(n){switch(n){case 5126:return xI;case 35664:return vI;case 35665:return yI;case 35666:return _I;case 35674:return MI;case 35675:return wI;case 35676:return SI;case 5124:case 35670:return EI;case 35667:case 35671:return TI;case 35668:case 35672:return AI;case 35669:case 35673:return RI;case 5125:return CI;case 36294:return PI;case 36295:return II;case 36296:return LI;case 35678:case 36198:case 36298:case 36306:case 35682:return DI;case 35679:case 36299:case 36307:return NI;case 35680:case 36300:case 36308:case 36293:return FI;case 36289:case 36303:case 36311:case 36292:return UI}}var Lb=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bI(t.type)}},Db=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kI(t.type)}},Nb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Cb=/(\w+)(\])?(\[|\.)?/g;function zw(n,e){n.seq.push(e),n.map[e.id]=e}function OI(n,e,t){let i=n.name,s=i.length;for(Cb.lastIndex=0;;){let r=Cb.exec(i),a=Cb.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zw(t,l===void 0?new Lb(o,n,e):new Db(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Nb(o),zw(t,h)),t=h}}}var _l=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);OI(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Hw(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var BI=37297,zI=0;function HI(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Gw=new je;function GI(n){et._getMatrix(Gw,et.workingColorSpace,n);let e=`mat3( ${Gw.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Au:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vw(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+HI(n.getShaderSource(e),o)}else return r}function VI(n,e){let t=GI(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WI={[sb]:"Linear",[rb]:"Reinhard",[ab]:"Cineon",[ob]:"ACESFilmic",[Yu]:"AgX",[lb]:"Neutral",[cb]:"Custom"};function qI(n,e){let t=WI[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vp=new I;function XI(){et.getLuminanceCoefficients(Vp);let n=Vp.x.toFixed(4),e=Vp.y.toFixed(4),t=Vp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jI(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uh).join(`
`)}function KI(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YI(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function uh(n){return n!==""}function Ww(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qw(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JI=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fb(n){return n.replace(JI,$I)}function $I(n,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fb(t)}var ZI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xw(n){return n.replace(ZI,QI)}function QI(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jw(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var eL={[Ro]:"SHADOWMAP_TYPE_PCF",[ml]:"SHADOWMAP_TYPE_VSM"};function tL(n){return eL[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nL={[Na]:"ENVMAP_MODE_REFRACTION"};function iL(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nL[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sL={[ib]:"ENVMAP_BLENDING_MULTIPLY",[hw]:"ENVMAP_BLENDING_MIX",[fw]:"ENVMAP_BLENDING_ADD"};function rL(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sL[n.combine]||"ENVMAP_BLENDING_NONE"}function aL(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=tL(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iL(t),h=rL(t),f=jI(t),d=KI(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(uh).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(uh).join(`
`),m.length>0&&(m+=`
`)):(x=[jw(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uh).join(`
`),m=[jw(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Mi?qI("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,VI("linearToOutputTexel",t.outputColorSpace),XI(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uh).join(`
`)),a=Fb(a),a=Ww(a,t),a=qw(a,t),o=Fb(o),o=Ww(o,t),o=qw(o,t),a=Xw(a),o=Xw(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=Hw(s,s.VERTEX_SHADER,v),w=Hw(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(w)||"",U=N.trim(),z=D.trim(),B=P.trim(),H=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,w);else{let q=Vw(s,_,"vertex"),Q=Vw(s,w,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+q+`
`+Q)}else U!==""?Ie("WebGLProgram: Program Info Log:",U):(z===""||B==="")&&(J=!1);J&&(R.diagnostics={runnable:H,programLog:U,vertexShader:{log:z,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(_),s.deleteShader(w),b=new _l(s,p),S=YI(s,p)}let b;this.getUniforms=function(){return b===void 0&&y(this),b};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,BI)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zI++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var oL=0,Ub=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kb(e),t.set(e,i)),i}},kb=class{constructor(e){this.id=oL++,this.code=e,this.usedTimes=0}};function cL(n){return n===Fa||n===ih||n===sh}function lL(n,e,t,i,s,r){let a=new Ra,o=new Ub,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,L,R,N,D){let P=R.fog,U=N.geometry,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||z,B),J=f[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Ie("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,pe=Q!==void 0?Q.length:0,ae=0;U.morphAttributes.position!==void 0&&(ae=1),U.morphAttributes.normal!==void 0&&(ae=2),U.morphAttributes.color!==void 0&&(ae=3);let Te,j,he,we;if(J){let ge=ls[J];Te=ge.vertexShader,j=ge.fragmentShader}else{Te=b.vertexShader,j=b.fragmentShader;let ge=o.getVertexShaderStage(b),Qe=o.getFragmentShaderStage(b);o.update(b,ge,Qe),he=ge.id,we=Qe.id}let Me=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),$e=N.isInstancedMesh===!0,an=N.isBatchedMesh===!0,Oe=!!b.map,yt=!!b.matcap,Ht=!!H,at=Ht&&H.isPMREMTexture===!0,Dn=!!b.aoMap,Zt=!!b.lightMap,Qi=!!b.bumpMap&&b.wireframe===!1,Gt=!!b.normalMap,ys=!!b.displacementMap,Nn=!!b.emissiveMap,Ni=!!b.metalnessMap,es=!!b.roughnessMap,ts=b.anisotropy>0,O=b.clearcoat>0,ns=b.diffuseRoughness>0,Vt=b.dispersion>0,Wt=b.retroreflectivity>0,oe=b.iridescence>0,un=b.sheen>0,Be=b.transmission>0,Ke=ts&&!!b.anisotropyMap,C=O&&!!b.clearcoatMap,E=O&&!!b.clearcoatNormalMap,G=O&&!!b.clearcoatRoughnessMap,ee=ns&&!!b.diffuseRoughnessMap,Z=oe&&!!b.iridescenceMap,se=oe&&!!b.iridescenceThicknessMap,ce=un&&!!b.sheenColorMap,Y=un&&!!b.sheenRoughnessMap,$=!!b.specularMap,re=!!b.specularColorMap,Se=!!b.specularIntensityMap,F=Be&&!!b.transmissionMap,K=Be&&!!b.thicknessMap,te=!!b.gradientMap,ie=!!b.alphaMap,de=b.alphaTest>0,me=!!b.alphaHash,ze=!!b.extensions,ne=Mi;b.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Ze=at?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Pe={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:Te,fragmentShader:j,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:we,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:an,batchingColor:an&&N._colorsTexture!==null,instancing:$e,instancingColor:$e&&N.instanceColor!==null,instancingMorph:$e&&N.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Oe,matcap:yt,envMap:Ht,envMapMode:Ht&&H.mapping,envMapPMREM:at,envMapMaxLod:at?Ze.length-1:null,envMapSize:at?Ze[0].width:null,aoMap:Dn,lightMap:Zt,bumpMap:Qi,normalMap:Gt,displacementMap:ys,emissiveMap:Nn,normalMapObjectSpace:Gt&&b.normalMapType===gw,normalMapTangentSpace:Gt&&b.normalMapType===Op,packedNormalMap:Gt&&b.normalMapType===Op&&cL(b.normalMap.format),metalnessMap:Ni,roughnessMap:es,anisotropy:ts,anisotropyMap:Ke,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:ns,diffuseRoughnessMap:ee,dispersion:Vt,retroreflection:Wt,iridescence:oe,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:un,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:$,specularColorMap:re,specularIntensityMap:Se,transmission:Be,transmissionMap:F,thicknessMap:K,gradientMap:te,opaque:b.transparent===!1&&b.blending===gl&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:me,combine:b.combine,mapUv:Oe&&d(b.map.channel),aoMapUv:Dn&&d(b.aoMap.channel),lightMapUv:Zt&&d(b.lightMap.channel),bumpMapUv:Qi&&d(b.bumpMap.channel),normalMapUv:Gt&&d(b.normalMap.channel),displacementMapUv:ys&&d(b.displacementMap.channel),emissiveMapUv:Nn&&d(b.emissiveMap.channel),metalnessMapUv:Ni&&d(b.metalnessMap.channel),roughnessMapUv:es&&d(b.roughnessMap.channel),anisotropyMapUv:Ke&&d(b.anisotropyMap.channel),clearcoatMapUv:C&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(b.sheenRoughnessMap.channel),specularMapUv:$&&d(b.specularMap.channel),specularColorMapUv:re&&d(b.specularColorMap.channel),specularIntensityMapUv:Se&&d(b.specularIntensityMap.channel),transmissionMapUv:F&&d(b.transmissionMap.channel),thicknessMapUv:K&&d(b.thicknessMap.channel),alphaMapUv:ie&&d(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Gt||ts),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(Oe||ie),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&Gt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===bt,decodeVideoTextureEmissive:Nn&&b.emissiveMap.isVideoTexture===!0&&et.getTransfer(b.emissiveMap.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mt,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||an)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(m(S,b),g(S,b)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function g(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=f[b.type],L;if(S){let R=ls[S];L=Hp.clone(R.uniforms)}else L=b.uniforms;return L}function M(b,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new aL(n,S,b,s),l.push(L),u.set(S,L)),L}function _(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:y}}function uL(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function hL(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yw(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function c(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(f,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function l(f,d,p,x,m,g){let v=o(f,d,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||hL),i.length>1&&i.sort(d||Kw),s.length>1&&s.sort(d||Kw)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function fL(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Yw,n.set(i,[a])):s>=r.length?(a=new Yw,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function dL(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ve};break;case"SpotLight":t={position:new I,direction:new I,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function pL(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var mL=0;function gL(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bL(n){let e=new dL,t=pL(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ee,a=new Ee;function o(l){let u=0,h=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,w=0,y=0,b=0,S=0,L=0;l.sort(gL);for(let N=0,D=l.length;N<D;N++){let P=l[N],U=P.color,z=P.intensity,B=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Fa?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*z,h+=U.g*z,f+=U.b*z;else if(P.isSunLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=H;let pe=q.getViewportCount();for(let ae=0;ae<pe;ae++)i.sunShadowMatrix[x+ae]=q.getMatrix(ae),i.sunShadowCascade[x+ae]=q._cascadeData[ae];x+=pe,p++}i.sun[d]=J,d++}else if(P.isDirectionalLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=J,m++}else if(P.isSpotLight){let J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(U).multiplyScalar(z),J.distance=B,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,i.spot[v]=J;let q=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,q.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[v]=q.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=H,b++}v++}else if(P.isRectAreaLight){let J=e.get(P);J.color.copy(U).multiplyScalar(z),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=J,M++}else if(P.isPointLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=J,g++}else if(P.isHemisphereLight){let J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(z),J.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[_]=J,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==y||R.numSpotShadows!==b||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=y,R.numSpotShadows=b,R.numSpotMaps=S,i.version=mL++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let _=l[v];if(_.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),h++}else if(_.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(_.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Jw(n){let e=new bL(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function xL(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jw(n),e.set(s,[o])):r>=a.length?(o=new Jw(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var vL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yL=`uniform sampler2D shadow_pass;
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
}`,_L=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ML=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],$w=new Ee,lh=new I,Pb=new I;function wL(n,e,t){let i=new Js,s=new be,r=new be,a=new qe,o=new Wd,c=new qd,l={},u=t.maxTextureSize,h={[_i]:fn,[fn]:_i,[mt]:mt},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:vL,fragmentShader:yL}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let g=this.type;this.render=function(y,b,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Y1&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(jr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&b.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=y.length;U<z;U++){let B=y[U],H=B.shadow;if(H===void 0){Ie("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ml){if(B.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new jt(s.x,s.y,{format:Fa,type:Cn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new Or(s.x,s.y,Rn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=qs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pt,H.map.depthTexture.magFilter=pt}else B.isPointLight?(H.map=new hh(s.x),H.map.depthTexture=new Fu(s.x,Ps)):(H.map=new jt(s.x,s.y),H.map.depthTexture=new Or(s.x,s.y,Ps)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=qs,this.type===Ro?(H.map.depthTexture.compareFunction=q?vb:xb,H.map.depthTexture.minFilter=qt,H.map.depthTexture.magFilter=qt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pt,H.map.depthTexture.magFilter=pt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();B.isPointLight!==!0&&H.updateMatrices(B,S);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let ae=0;ae<Q;ae++){let Te=H.getCamera(ae);if(B.isPointLight){let j=H.camera,he=H.matrix,we=B.distance||j.far;we!==j.far&&(j.far=we,j.updateProjectionMatrix()),lh.setFromMatrixPosition(B.matrixWorld),j.position.copy(lh),Pb.copy(j.position),Pb.add(_L[ae]),j.up.copy(ML[ae]),j.lookAt(Pb),j.updateMatrixWorld(),he.makeTranslation(-lh.x,-lh.y,-lh.z),$w.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix($w,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(H.map),n.clear());let j=H.getViewport(ae);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),D.viewport(a)}i=H.getFrustum(ae),_(b,S,Te,B,pe,this.type)}H.isPointLightShadow!==!0&&this.type===ml&&v(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,N)};function v(y,b){let S=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new jt(s.x,s.y,{format:Fa,type:Cn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(b,null,S,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(b,null,S,d,x,null)}function M(y,b,S,L){let R=null,N=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=R.uuid,P=b.uuid,U=l[D];U===void 0&&(U={},l[D]=U);let z=U[P];z===void 0&&(z=R.clone(),U[P]=z,b.addEventListener("dispose",w)),R=z}if(R.visible=b.visible,R.wireframe=b.wireframe,L===ml?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:h[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=S}return R}function _(y,b,S,L,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===ml)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let U=e.update(y),z=y.material;if(Array.isArray(z)){let B=U.groups;for(let H=0,J=B.length;H<J;H++){let q=B[H],Q=z[q.materialIndex];if(Q&&Q.visible){let pe=M(y,Q,L,N);y.onBeforeShadow(n,y,b,S,U,pe,q),n.renderBufferDirect(S,null,U,pe,y,q),y.onAfterShadow(n,y,b,S,U,pe,q)}}}else if(z.visible){let B=M(y,z,L,N);y.onBeforeShadow(n,y,b,S,U,B,null),n.renderBufferDirect(S,null,U,B,y,null),y.onAfterShadow(n,y,b,S,U,B,null)}}let P=y.children;for(let U=0,z=P.length;U<z;U++)_(P[U],b,S,L,R,N)}function w(y){y.target.removeEventListener("dispose",w);for(let S in l){let L=l[S],R=y.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function SL(n,e){function t(){let F=!1,K=new qe,te=null,ie=new qe(0,0,0,0);return{setMask:function(de){te!==de&&!F&&(n.colorMask(de,de,de,de),te=de)},setLocked:function(de){F=de},setClear:function(de,me,ze,ne,Ze){Ze===!0&&(de*=ne,me*=ne,ze*=ne),K.set(de,me,ze,ne),ie.equals(K)===!1&&(n.clearColor(de,me,ze,ne),ie.copy(K))},reset:function(){F=!1,te=null,ie.set(-1,0,0,0)}}}function i(){let F=!1,K=!1,te=null,ie=null,de=null;return{setReversed:function(me){if(K!==me){let ze=e.get("EXT_clip_control");me?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),K=me;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return K},setTest:function(me){me?fe(n.DEPTH_TEST):$e(n.DEPTH_TEST)},setMask:function(me){te!==me&&!F&&(n.depthMask(me),te=me)},setFunc:function(me){if(K&&(me=Tw[me]),ie!==me){switch(me){case Pd:n.depthFunc(n.NEVER);break;case Id:n.depthFunc(n.ALWAYS);break;case Ld:n.depthFunc(n.LESS);break;case $c:n.depthFunc(n.LEQUAL);break;case Dd:n.depthFunc(n.EQUAL);break;case Nd:n.depthFunc(n.GEQUAL);break;case Fd:n.depthFunc(n.GREATER);break;case Ud:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=me}},setLocked:function(me){F=me},setClear:function(me){de!==me&&(de=me,K&&(me=1-me),n.clearDepth(me))},reset:function(){F=!1,te=null,ie=null,de=null,K=!1}}}function s(){let F=!1,K=null,te=null,ie=null,de=null,me=null,ze=null,ne=null,Ze=null;return{setTest:function(Pe){F||(Pe?fe(n.STENCIL_TEST):$e(n.STENCIL_TEST))},setMask:function(Pe){K!==Pe&&!F&&(n.stencilMask(Pe),K=Pe)},setFunc:function(Pe,ge,Qe){(te!==Pe||ie!==ge||de!==Qe)&&(n.stencilFunc(Pe,ge,Qe),te=Pe,ie=ge,de=Qe)},setOp:function(Pe,ge,Qe){(me!==Pe||ze!==ge||ne!==Qe)&&(n.stencilOp(Pe,ge,Qe),me=Pe,ze=ge,ne=Qe)},setLocked:function(Pe){F=Pe},setClear:function(Pe){Ze!==Pe&&(n.clearStencil(Pe),Ze=Pe)},reset:function(){F=!1,K=null,te=null,ie=null,de=null,me=null,ze=null,ne=null,Ze=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,y=null,b=null,S=new ve(0,0,0),L=0,R=!1,N=null,D=null,P=null,U=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=J>=2);let Q=null,pe={},ae=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),j=new qe().fromArray(ae),he=new qe().fromArray(Te);function we(F,K,te,ie){let de=new Uint8Array(4),me=n.createTexture();n.bindTexture(F,me),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<te;ze++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(K+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return me}let Me={};Me[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc($c),Gt(!1),ys(Z0),fe(n.CULL_FACE),Zt(jr);function fe(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function $e(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function an(F,K){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[F]===K?!1:(n.bindFramebuffer(F,K),f[F]=K,!0)}function Oe(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function yt(F,K){let te=p,ie=!1;if(F){te=d.get(K),te===void 0&&(te=[],d.set(K,te));let de=F.textures;if(te.length!==de.length||te[0]!==n.COLOR_ATTACHMENT0){for(let me=0,ze=de.length;me<ze;me++)te[me]=n.COLOR_ATTACHMENT0+me;te.length=de.length,ie=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ie=!0);ie&&n.drawBuffers(te)}function Ht(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let at={[Kr]:n.FUNC_ADD,[J1]:n.FUNC_SUBTRACT,[$1]:n.FUNC_REVERSE_SUBTRACT};at[Z1]=n.MIN,at[Q1]=n.MAX;let Dn={[Ku]:n.ZERO,[Da]:n.ONE,[ew]:n.SRC_COLOR,[tb]:n.SRC_ALPHA,[aw]:n.SRC_ALPHA_SATURATE,[sw]:n.DST_COLOR,[nw]:n.DST_ALPHA,[tw]:n.ONE_MINUS_SRC_COLOR,[nb]:n.ONE_MINUS_SRC_ALPHA,[rw]:n.ONE_MINUS_DST_COLOR,[iw]:n.ONE_MINUS_DST_ALPHA,[ow]:n.CONSTANT_COLOR,[cw]:n.ONE_MINUS_CONSTANT_COLOR,[lw]:n.CONSTANT_ALPHA,[uw]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(F,K,te,ie,de,me,ze,ne,Ze,Pe){if(F===jr){m===!0&&($e(n.BLEND),m=!1);return}if(m===!1&&(fe(n.BLEND),m=!0),F!==bl){if(F!==g||Pe!==R){if((v!==Kr||w!==Kr)&&(n.blendEquation(n.FUNC_ADD),v=Kr,w=Kr),Pe)switch(F){case gl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Co:n.blendFunc(n.ONE,n.ONE);break;case Q0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eb:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",F);break}else switch(F){case gl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Q0:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eb:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",F);break}M=null,_=null,y=null,b=null,S.set(0,0,0),L=0,g=F,R=Pe}return}de=de||K,me=me||te,ze=ze||ie,(K!==v||de!==w)&&(n.blendEquationSeparate(at[K],at[de]),v=K,w=de),(te!==M||ie!==_||me!==y||ze!==b)&&(n.blendFuncSeparate(Dn[te],Dn[ie],Dn[me],Dn[ze]),M=te,_=ie,y=me,b=ze),(ne.equals(S)===!1||Ze!==L)&&(n.blendColor(ne.r,ne.g,ne.b,Ze),S.copy(ne),L=Ze),g=F,R=!1}function Qi(F,K){F.side===mt?$e(n.CULL_FACE):fe(n.CULL_FACE);let te=F.side===fn;K&&(te=!te),Gt(te),F.blending===gl&&F.transparent===!1?Zt(jr):Zt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ie=F.stencilWrite;o.setTest(ie),ie&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ni(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):$e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function ys(F){F!==j1?(fe(n.CULL_FACE),F!==D&&(F===Z0?n.cullFace(n.BACK):F===K1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$e(n.CULL_FACE),D=F}function Nn(F){F!==P&&(H&&n.lineWidth(F),P=F)}function Ni(F,K,te){F?(fe(n.POLYGON_OFFSET_FILL),(U!==K||z!==te)&&(U=K,z=te,a.getReversed()&&(K=-K,te=-te),n.polygonOffset(K,te))):$e(n.POLYGON_OFFSET_FILL)}function es(F){F?fe(n.SCISSOR_TEST):$e(n.SCISSOR_TEST)}function ts(F){F===void 0&&(F=n.TEXTURE0+B-1),Q!==F&&(n.activeTexture(F),Q=F)}function O(F,K,te){te===void 0&&(Q===null?te=n.TEXTURE0+B-1:te=Q);let ie=pe[te];ie===void 0&&(ie={type:void 0,texture:void 0},pe[te]=ie),(ie.type!==F||ie.texture!==K)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(F,K||Me[F]),ie.type=F,ie.texture=K)}function ns(){let F=pe[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Vt(){try{n.compressedTexImage2D(...arguments)}catch(F){Ue("WebGLState:",F)}}function Wt(){try{n.compressedTexImage3D(...arguments)}catch(F){Ue("WebGLState:",F)}}function oe(){try{n.texSubImage2D(...arguments)}catch(F){Ue("WebGLState:",F)}}function un(){try{n.texSubImage3D(...arguments)}catch(F){Ue("WebGLState:",F)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ue("WebGLState:",F)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ue("WebGLState:",F)}}function C(){try{n.texStorage2D(...arguments)}catch(F){Ue("WebGLState:",F)}}function E(){try{n.texStorage3D(...arguments)}catch(F){Ue("WebGLState:",F)}}function G(){try{n.texImage2D(...arguments)}catch(F){Ue("WebGLState:",F)}}function ee(){try{n.texImage3D(...arguments)}catch(F){Ue("WebGLState:",F)}}function Z(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function se(F,K){h[F]!==K&&(n.pixelStorei(F,K),h[F]=K)}function ce(F){j.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function Y(F){he.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function $(F,K){let te=l.get(K);te===void 0&&(te=new WeakMap,l.set(K,te));let ie=te.get(F);ie===void 0&&(ie=n.getUniformBlockIndex(K,F.name),n.uniformBlockBinding(K,ie,ie),te.set(F,ie))}function re(F,K,te){let de=l.get(K).get(F);c[de]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,te),c[de]=te)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,pe={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,y=null,b=null,S=new ve(0,0,0),L=0,R=!1,N=null,D=null,P=null,U=null,z=null,j.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:$e,bindFramebuffer:an,getBoundFramebuffer:Oe,drawBuffers:yt,useProgram:Ht,setBlending:Zt,setMaterial:Qi,setFlipSided:Gt,setCullFace:ys,setLineWidth:Nn,setPolygonOffset:Ni,setScissorTest:es,activeTexture:ts,bindTexture:O,unbindTexture:ns,compressedTexImage2D:Vt,compressedTexImage3D:Wt,texImage2D:G,texImage3D:ee,pixelStorei:se,getParameter:Z,updateUBOMapping:$,uniformBlockBinding:re,texStorage2D:C,texStorage3D:E,texSubImage2D:oe,texSubImage3D:un,compressedTexSubImage2D:Be,compressedTexSubImage3D:Ke,scissor:ce,viewport:Y,reset:Se}}function EL(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):el("canvas")}function v(C,E,G){let ee=1,Z=Ke(C);if((Z.width>G||Z.height>G)&&(ee=G/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(ee*Z.width),ce=Math.floor(ee*Z.height);f===void 0&&(f=g(se,ce));let Y=E?g(se,ce):f;return Y.width=se,Y.height=ce,Y.getContext("2d").drawImage(C,0,0,se,ce),Ie("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+ce+")."),Y}else return"data"in C&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function M(C){return C.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,E,G,ee,Z,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ce;ee&&(ce=e.get("EXT_texture_norm16"),ce||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),G===n.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),G===n.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),G===n.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let $=se?Au:et.getTransfer(Z);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=$===bt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),G===n.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,E){let G;return C?E===null||E===Ps||E===Po?G=n.DEPTH24_STENCIL8:E===Rn?G=n.DEPTH32F_STENCIL8:E===vl&&(G=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ps||E===Po?G=n.DEPTH_COMPONENT24:E===Rn?G=n.DEPTH_COMPONENT32F:E===vl&&(G=n.DEPTH_COMPONENT16),G}function S(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==pt&&C.minFilter!==qt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function L(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),x.register(C,E,E)}function R(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function N(C){P(C.target)}function D(C){U(C.target)}function P(C){C.removeEventListener("dispose",N),R(C),B(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function U(C){C.removeEventListener("dispose",D),R(C),J(C)}function z(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):P(E))}p.clear(),h.clear()}function B(C){let E=i.get(C);if(E.__webglInit===void 0)return;let G=C.source,ee=d.get(G);if(ee){let Z=ee[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(C),Object.keys(ee).length===0&&d.delete(G)}i.remove(C)}function H(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let G=C.source,ee=d.get(G);delete ee[E.__cacheKey],a.memory.textures--}function J(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&P(G),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let se=0;se<E.__webglFramebuffer[Z].length;se++)n.deleteFramebuffer(E.__webglFramebuffer[Z][se]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=C.textures;for(let Z=0,se=ee.length;Z<se;Z++){let ce=i.get(ee[Z]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(ee[Z])}i.remove(C)}let q=0;function Q(){q=0}function pe(){return q}function ae(C){q=C}function Te(){let C=q;return C>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function j(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function he(C,E){let G=i.get(C);if(C.isVideoTexture&&un(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ee=C.image;if(ee===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function we(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Zt(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Me(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Zt(G,C,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function fe(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Qi(G,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let $e={[Ws]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[Zc]:n.MIRRORED_REPEAT},an={[pt]:n.NEAREST,[xl]:n.NEAREST_MIPMAP_NEAREST,[Zu]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[ep]:n.LINEAR_MIPMAP_NEAREST,[cs]:n.LINEAR_MIPMAP_LINEAR},Oe={[xw]:n.NEVER,[yb]:n.ALWAYS,[vw]:n.LESS,[xb]:n.LEQUAL,[yw]:n.EQUAL,[vb]:n.GEQUAL,[_w]:n.GREATER,[Mw]:n.NOTEQUAL};function yt(C,E){let G=E.magFilter,ee=E.minFilter;if(E.type===Rn&&E.format!==qs&&E.format!==tr&&e.has("OES_texture_float_linear")===!1&&((G!==pt||ee!==pt&&ee!==xl)&&as("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=pt,ee=ee!==pt&&ee!==qt&&E.mipmaps.length>0?xl:pt),n.texParameteri(C,n.TEXTURE_WRAP_S,$e[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,$e[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,$e[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,an[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,an[ee]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pt||E.minFilter!==Zu&&E.minFilter!==cs||E.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",N),L(E));let ee=E.source,Z=d.get(ee);Z===void 0&&(Z={},d.set(ee,Z));let se=j(E);if(se!==C.__cacheKey){Z[se]===void 0&&(Z[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Z[se].usedTimes++;let ce=Z[C.__cacheKey];ce!==void 0&&(Z[C.__cacheKey].usedTimes--,ce.usedTimes===0&&H(E)),C.__cacheKey=se,C.__webglTexture=Z[se].texture}return G}function at(C,E,G){return Math.floor(Math.floor(C/G)/E)}function Dn(C,E,G,ee){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,ee,E.data);else{se.sort((Se,F)=>Se.start-F.start);let ce=0;for(let Se=1;Se<se.length;Se++){let F=se[ce],K=se[Se],te=F.start+F.count,ie=at(K.start,E.width,4),de=at(F.start,E.width,4);K.start<=te+1&&ie===de&&at(K.start+K.count-1,E.width,4)===ie?F.count=Math.max(F.count,K.start+K.count-F.start):(++ce,se[ce]=K)}se.length=ce+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Se=0,F=se.length;Se<F;Se++){let K=se[Se],te=Math.floor(K.start/4),ie=Math.ceil(K.count/4),de=te%E.width,me=Math.floor(te/E.width),ze=ie,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,me),t.texSubImage2D(n.TEXTURE_2D,0,de,me,ze,ne,G,ee,E.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function Zt(C,E,G){let ee=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=n.TEXTURE_3D);let Z=Ht(C,E),se=E.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+G);let ce=i.get(se);if(se.version!==ce.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ne=et.getPrimaries(et.workingColorSpace),Ze=E.colorSpace===Jr?null:et.getPrimaries(E.colorSpace),Pe=E.colorSpace===Jr||ne===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let $=v(E.image,!1,s.maxTextureSize);$=Be(E,$);let re=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),F=y(E.internalFormat,re,Se,E.normalized,E.colorSpace,E.isVideoTexture);yt(ee,E);let K,te=E.mipmaps,ie=E.isVideoTexture!==!0,de=ce.__version===void 0||Z===!0,me=se.dataReady,ze=S(E,$);if(E.isDepthTexture)F=b(E.format===tr,E.type),de&&(ie?t.texStorage2D(n.TEXTURE_2D,1,F,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,F,$.width,$.height,0,re,Se,null));else if(E.isDataTexture)if(te.length>0){ie&&de&&t.texStorage2D(n.TEXTURE_2D,ze,F,te[0].width,te[0].height);for(let ne=0,Ze=te.length;ne<Ze;ne++)K=te[ne],ie?me&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,re,Se,K.data):t.texImage2D(n.TEXTURE_2D,ne,F,K.width,K.height,0,re,Se,K.data);E.generateMipmaps=!1}else ie?(de&&t.texStorage2D(n.TEXTURE_2D,ze,F,$.width,$.height),me&&Dn(E,$,re,Se)):t.texImage2D(n.TEXTURE_2D,0,F,$.width,$.height,0,re,Se,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,F,te[0].width,te[0].height,$.depth);for(let ne=0,Ze=te.length;ne<Ze;ne++)if(K=te[ne],E.format!==$n)if(re!==null)if(ie){if(me)if(E.layerUpdates.size>0){let Pe=Rb(K.width,K.height,E.format,E.type);for(let ge of E.layerUpdates){let Qe=K.data.subarray(ge*Pe/K.data.BYTES_PER_ELEMENT,(ge+1)*Pe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ge,K.width,K.height,1,re,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,$.depth,re,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,F,K.width,K.height,$.depth,0,K.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,$.depth,re,Se,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,F,K.width,K.height,$.depth,0,re,Se,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(n.TEXTURE_2D,ze,F,te[0].width,te[0].height);for(let ne=0,Ze=te.length;ne<Ze;ne++)K=te[ne],E.format!==$n?re!==null?ie?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,re,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,F,K.width,K.height,0,K.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?me&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,re,Se,K.data):t.texImage2D(n.TEXTURE_2D,ne,F,K.width,K.height,0,re,Se,K.data)}else if(E.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,F,$.width,$.height,$.depth),me)if(E.layerUpdates.size>0){let ne=Rb($.width,$.height,E.format,E.type);for(let Ze of E.layerUpdates){let Pe=$.data.subarray(Ze*ne/$.data.BYTES_PER_ELEMENT,(Ze+1)*ne/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,$.width,$.height,1,re,Se,Pe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,re,Se,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,$.width,$.height,$.depth,0,re,Se,$.data);else if(E.isData3DTexture)ie?(de&&t.texStorage3D(n.TEXTURE_3D,ze,F,$.width,$.height,$.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,re,Se,$.data)):t.texImage3D(n.TEXTURE_3D,0,F,$.width,$.height,$.depth,0,re,Se,$.data);else if(E.isFramebufferTexture){if(de)if(ie)t.texStorage2D(n.TEXTURE_2D,ze,F,$.width,$.height);else{let ne=$.width,Ze=$.height;for(let Pe=0;Pe<ze;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,F,ne,Ze,0,re,Se,null),ne>>=1,Ze>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ne){ne.appendChild($),h.add(E),ne.onpaint=Qe=>{let on=Qe.changedElements;for(let _s of h)on.includes(_s.image)&&(_s.needsUpdate=!0)},ne.requestPaint();return}let Ze;try{Ze=ne.getElementImageDefaultSize($)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ne.requestPaint();return}let Pe=Math.ceil(Ze.width),ge=Math.ceil(Ze.height);if(Pe===0||ge===0)return;(de||C.__width!==Pe||C.__height!==ge)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,ge,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Pe,C.__height=ge),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Pe,height:ge}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&de){let ne=Ke(te[0]);t.texStorage2D(n.TEXTURE_2D,ze,F,ne.width,ne.height)}for(let ne=0,Ze=te.length;ne<Ze;ne++)K=te[ne],ie?me&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re,Se,K):t.texImage2D(n.TEXTURE_2D,ne,F,re,Se,K);E.generateMipmaps=!1}else if(ie){if(de){let ne=Ke($);t.texStorage2D(n.TEXTURE_2D,ze,F,ne.width,ne.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,Se,$)}else t.texImage2D(n.TEXTURE_2D,0,F,re,Se,$);M(E)&&E.mipmapsAutoUpdate===!0&&_(ee),ce.__version=se.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Qi(C,E,G){if(E.image.length!==6)return;let ee=Ht(C,E),Z=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let se=i.get(Z);if(Z.version!==se.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let ce=et.getPrimaries(et.workingColorSpace),Y=E.colorSpace===Jr?null:et.getPrimaries(E.colorSpace),$=E.colorSpace===Jr||ce===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let re=E.isCompressedTexture||E.image[0].isCompressedTexture,Se=E.image[0]&&E.image[0].isDataTexture,F=[];for(let ge=0;ge<6;ge++)!re&&!Se?F[ge]=v(E.image[ge],!0,s.maxCubemapSize):F[ge]=Se?E.image[ge].image:E.image[ge],F[ge]=Be(E,F[ge]);let K=F[0],te=r.convert(E.format,E.colorSpace),ie=r.convert(E.type),de=y(E.internalFormat,te,ie,E.normalized,E.colorSpace),me=E.isVideoTexture!==!0,ze=se.__version===void 0||ee===!0,ne=Z.dataReady,Ze=S(E,K);yt(n.TEXTURE_CUBE_MAP,E);let Pe;if(E.isDepthTexture){if(de=b(E.format===tr,E.type),ze)if(me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,K.width,K.height,0,te,ie,null)}else if(re){me&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,de,K.width,K.height);for(let ge=0;ge<6;ge++){Pe=F[ge].mipmaps;for(let Qe=0;Qe<Pe.length;Qe++){let on=Pe[Qe];E.format!==$n?te!==null?me?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,on.width,on.height,te,on.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,de,on.width,on.height,0,on.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,on.width,on.height,te,ie,on.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,de,on.width,on.height,0,te,ie,on.data)}}}else{if(Pe=E.mipmaps,me&&ze){Pe.length>0&&Ze++;let ge=Ke(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,de,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Se){me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,F[ge].width,F[ge].height,te,ie,F[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,F[ge].width,F[ge].height,0,te,ie,F[ge].data);for(let Qe=0;Qe<Pe.length;Qe++){let _s=Pe[Qe].image[ge].image;me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,_s.width,_s.height,te,ie,_s.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,de,_s.width,_s.height,0,te,ie,_s.data)}}else{me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te,ie,F[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,te,ie,F[ge]);for(let Qe=0;Qe<Pe.length;Qe++){let on=Pe[Qe];me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,te,ie,on.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,de,te,ie,on.image[ge])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),se.__version=Z.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Gt(C,E,G,ee,Z,se){let ce=r.convert(G.format,G.colorSpace),Y=r.convert(G.type),$=y(G.internalFormat,ce,Y,G.normalized,G.colorSpace),re=i.get(E),Se=i.get(G);if(Se.__renderTarget=E,!re.__hasExternalTextures){let F=Math.max(1,E.width>>se),K=Math.max(1,E.height>>se);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,$,F,K,E.depth,0,ce,Y,null):t.texImage2D(Z,se,$,F,K,0,ce,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Z,Se.__webglTexture,0,Wt(E)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,Z,Se.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ys(C,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let ee=E.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,se=b(E.stencilBuffer,Z),ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(E),se,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(E),se,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,se,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,C)}else{let ee=E.textures;for(let Z=0;Z<ee.length;Z++){let se=ee[Z],ce=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),$=y(se.internalFormat,ce,Y,se.normalized,se.colorSpace);oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(E),$,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(E),$,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,$,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nn(C,E,G){let ee=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(E.depthTexture);Z.__renderTarget=E;let se=ee?E.depthTexture.image[0]:E.depthTexture.image;(!Z.__webglTexture||se.width!==E.width||se.height!==E.height)&&(se.width=E.width,se.height=E.height,E.depthTexture.needsUpdate=!0),ee?fe(E.depthTexture,0):he(E.depthTexture,0);let ce=Z.__webglTexture,Y=Wt(E),$=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,re=E.depthTexture.format===tr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===qs)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,$,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,$,ce,0);else if(E.depthTexture.format===tr)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,$,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,$,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ni(C){let E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=ee}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ee=0;ee<6;ee++)Nn(E.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?Nn(E.__webglFramebuffer[0],C,0):Nn(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=n.createRenderbuffer(),ys(E.__webglDepthbuffer[ee],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ys(E.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function es(C,E,G){let ee=i.get(C);E!==void 0&&Gt(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ni(C)}function ts(C){let E=C.texture,G=i.get(C),ee=i.get(E);C.addEventListener("dispose",D),L(C);let Z=C.textures,se=C.isWebGLCubeRenderTarget===!0,ce=Z.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=E.version,a.memory.textures++),se){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let $=0;$<E.mipmaps.length;$++)G.__webglFramebuffer[Y][$]=n.createFramebuffer()}else G.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)G.__webglFramebuffer[Y]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Y=0,$=Z.length;Y<$;Y++){let re=i.get(Z[Y]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let $=Z[Y];G.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let re=r.convert($.format,$.colorSpace),Se=r.convert($.type),F=y($.internalFormat,re,Se,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),K=Wt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,F,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ys(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),yt(n.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)Gt(G.__webglFramebuffer[Y][$],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else Gt(G.__webglFramebuffer[Y],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,$=Z.length;Y<$;Y++){let re=Z[Y],Se=i.get(re),F=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Se.__webglTexture),yt(F,re),Gt(G.__webglFramebuffer,C,re,n.COLOR_ATTACHMENT0+Y,F,0),M(re)&&_(F)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),yt(Y,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)Gt(G.__webglFramebuffer[$],C,E,n.COLOR_ATTACHMENT0,Y,$);else Gt(G.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,Y,0);M(E)?_(Y):E.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ni(C)}function O(C){let E=C.textures;for(let G=0,ee=E.length;G<ee;G++){let Z=E[G];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let se=w(C),ce=i.get(Z).__webglTexture;t.bindTexture(se,ce),_(se),t.unbindTexture()}}}let ns=[];function Vt(C){if(C.samples>0){if(oe(C)===!1){let E=C.textures,G=C.width,ee=C.height,Z=n.COLOR_BUFFER_BIT,se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(C),Y=E.length>1;if(Y)for(let re=0;re<E.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let re=0;re<E.length;re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);let Se=i.get(E[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,G,ee,0,0,G,ee,Z,n.NEAREST),c===!0&&(ns.length=0,ns.push(n.COLOR_ATTACHMENT0+re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ns.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ns))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<E.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);let Se=i.get(E[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Wt(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function un(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Be(C,E){let G=C.colorSpace,ee=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==oi&&G!==Jr&&(et.getTransfer(G)===bt?(ee!==$n||Z!==wi)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",G)),E}function Ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Te,this.resetTextureUnits=Q,this.getTextureUnits=pe,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=we,this.setTexture3D=Me,this.setTextureCube=fe,this.rebindTextures=es,this.setupRenderTarget=ts,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Ni,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=oe,this.dispose=z}function TL(n,e){function t(i,s=Jr){let r,a=et.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===np)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ip)return n.UNSIGNED_SHORT_5_5_5_1;if(i===db)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pb)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hb)return n.BYTE;if(i===fb)return n.SHORT;if(i===vl)return n.UNSIGNED_SHORT;if(i===tp)return n.INT;if(i===Ps)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Cn)return n.HALF_FLOAT;if(i===mb)return n.ALPHA;if(i===gb)return n.RGB;if(i===$n)return n.RGBA;if(i===qs)return n.DEPTH_COMPONENT;if(i===tr)return n.DEPTH_STENCIL;if(i===sp)return n.RED;if(i===rp)return n.RED_INTEGER;if(i===Fa)return n.RG;if(i===ap)return n.RG_INTEGER;if(i===op)return n.RGBA_INTEGER;if(i===Qu||i===eh||i===th||i===nh)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===th)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===th)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cp||i===lp||i===up||i===hp)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===up)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fp||i===dp||i===pp||i===mp||i===gp||i===ih||i===bp)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fp||i===dp)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===mp)return r.COMPRESSED_R11_EAC;if(i===gp)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ih)return r.COMPRESSED_RG11_EAC;if(i===bp)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xp||i===vp||i===yp||i===_p||i===Mp||i===wp||i===Sp||i===Ep||i===Tp||i===Ap||i===Rp||i===Cp||i===Pp||i===Ip)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_p)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ep)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ap)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pp)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ip)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lp||i===Dp||i===Np)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Lp)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Np)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fp||i===Up||i===sh||i===kp)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fp)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Up)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var AL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RL=`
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

}`,Ob=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new At({vertexShader:AL,fragmentShader:RL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bb=class extends Xs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ob,g={},v=t.getContextAttributes(),M=null,_=null,w=[],y=[],b=new be,S=null,L=null,R=new en;R.viewport=new qe;let N=new en;N.viewport=new qe;let D=[R,N],P=new Qd,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=w[j];return he===void 0&&(he=new il,w[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=w[j];return he===void 0&&(he=new il,w[j]=he),he.getGripSpace()},this.getHand=function(j){let he=w[j];return he===void 0&&(he=new il,w[j]=he),he.getHandSpace()};function B(j){let he=y.indexOf(j.inputSource);if(he===-1)return;let we=w[he];we!==void 0&&(we.update(j.inputSource,j.frame,l||a),we.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let j=0;j<w.length;j++){let he=y[j];he!==null&&(y[j]=null,w[j].disconnect(he))}U=null,z=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,_=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Me=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?tr:qs,Me=v.stencil?Po:Ps);let $e={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer($e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new jt(f.textureWidth,f.textureHeight,{format:$n,type:wi,depthTexture:new Or(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new jt(d.framebufferWidth,d.framebufferHeight,{format:$n,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(j){for(let he=0;he<j.removed.length;he++){let we=j.removed[he],Me=y.indexOf(we);Me>=0&&(y[Me]=null,w[Me].disconnect(we))}for(let he=0;he<j.added.length;he++){let we=j.added[he],Me=y.indexOf(we);if(Me===-1){for(let $e=0;$e<w.length;$e++)if($e>=y.length){y.push(we),Me=$e;break}else if(y[$e]===null){y[$e]=we,Me=$e;break}if(Me===-1)break}let fe=w[Me];fe&&fe.connect(we)}}function q(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let he=j.near,we=j.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(we=m.depthFar)),P.near=N.near=R.near=he,P.far=N.far=R.far=we,(U!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=j.layers.mask|6,R.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let Me=j.parent,fe=P.cameras;q(P,Me);for(let $e=0;$e<fe.length;$e++)q(fe[$e],Me);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,P,Me)};function Q(j,he,we){we===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Mo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return g[j]};let pe=null;function ae(j,he){if(u=he.getViewerPose(l||a),p=he,u!==null){let we=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Me=!1;we.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let Oe=0;Oe<we.length;Oe++){let yt=we[Oe],Ht=null;if(d!==null)Ht=d.getViewport(yt);else{let Dn=h.getViewSubImage(f,yt);Ht=Dn.viewport,Oe===0&&(e.setRenderTargetTextures(_,Dn.colorTexture,Dn.depthStencilTexture),e.setRenderTarget(_))}let at=D[Oe];at===void 0&&(at=new en,at.layers.enable(Oe),at.viewport=new qe,D[Oe]=at),at.matrix.fromArray(yt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(yt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Oe===0&&(P.matrix.copy(at.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(at)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Oe=h.getDepthInformation(we[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Oe=0;Oe<we.length;Oe++){let yt=we[Oe].camera;if(yt){let Ht=g[yt];Ht||(Ht=new Uu,g[yt]=Ht);let at=h.getCameraImage(yt);Ht.sourceTexture=at}}}}for(let we=0;we<w.length;we++){let Me=y[we],fe=w[we];Me!==null&&fe!==void 0&&fe.update(Me,he,l||a)}pe&&pe(j,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),p=null}let Te=new Zw;Te.setAnimationLoop(ae),this.setAnimationLoop=function(j){pe=j},this.dispose=function(){}}},CL=new Ee,cS=new je;cS.set(-1,0,0,0,1,0,0,0,1);function PL(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Eb(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(CL.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cS),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function IL(n,e,t,i){let s={},r={};function a(v,M){let _=M.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,M){let _=s[v.id];_===void 0&&(p(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(v,w);let y=e.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function c(v){let M=n.createBuffer(),_=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],_=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,b=_.length;y<b;y++){let S=_[y];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)u(S[L],y,L,w);else u(S,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,M,_,w){if(f(v,M,_,w)===!0){let y=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let L=0;L<b.length;L++){let R=b[L],N=x(R,!0);h(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function h(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function f(v,M,_,w){let y=v.value,b=M+"_"+_;if(Array.isArray(y)){w[b]===void 0&&(w[b]=[]);let S=w[b],L=!1;for(let R=0;R<y.length;R++)d(y[R],S,R)===!0&&(L=!0);return L}return d(y,w,b)}function d(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let w=M[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,w=16;for(let b=0,S=M.length;b<S;b++){let L=Array.isArray(M[b])?M[b]:[M[b]];for(let R=0,N=L.length;R<N;R++){let D=L[R],P=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(M[b])||Array.isArray(D.value),z=_;for(let H=0,J=P.length;H<J;H++){let q=P[H],Q=x(q,U),pe=_%w,ae=pe%Q.boundary,Te=pe+ae;_+=ae,Te!==0&&w-Te<Q.storage&&(_+=w-Te),H===0&&(z=_),_+=Q.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((_-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let y=_%w;return y>0&&(_+=w-y),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var LL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ir=null;function DL(){return ir===null&&(ir=new Ys(LL,16,16,Fa,Cn),ir.name="DFG_LUT",ir.minFilter=qt,ir.magFilter=qt,ir.wrapS=ss,ir.wrapT=ss,ir.generateMipmaps=!1,ir.needsUpdate=!0),ir}var Xp=class{constructor(e={}){let{canvas:t=ww(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=wi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([op,ap,rp]),g=new Set([wi,Ps,vl,Po,np,ip]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,b=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,D=null,P=null,U=null,z=null;this._outputColorSpace=dt;let B=0,H=0,J=null,q=-1,Q=null,pe=new qe,ae=new qe,Te=null,j=new ve(0),he=0,we=t.width,Me=t.height,fe=1,$e=null,an=null,Oe=new qe(0,0,we,Me),yt=new qe(0,0,we,Me),Ht=!1,at=new Js,Dn=new zd,Zt=!1,Qi=!1,Gt=new Ee,ys=new I,Nn=new qe,Ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},es=!1;function ts(){return J===null?fe:1}let O=i;function ns(A,k){return t.getContext(A,k)}let Vt,Wt,oe,un,Be,Ke,C,E,G,ee,Z,se,ce,Y,$,re,Se,F,K,te,ie,de,me;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let k="webgl2";if(O=ns(k,A),O===null)throw ns(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(A){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue("WebGLRenderer: "+A.message),A}function ze(){Vt=new WP(O),Vt.init(),ie=new TL(O,Vt),Wt=new DP(O,Vt,e,ie),oe=new SL(O,Vt),Wt.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),P=O.createFramebuffer(),U=O.createFramebuffer(),z=O.createFramebuffer(),un=new jP(O),Be=new uL,Ke=new EL(O,Vt,oe,Be,Wt,ie,un),C=new VP(R),E=new X2(O),de=new IP(O,E),G=new qP(O,E,un,de),ee=new YP(O,G,E,de,un),F=new KP(O,Wt,Ke),$=new NP(Be),Z=new lL(R,C,Vt,Wt,de,$),se=new PL(R,Be),ce=new fL,Y=new xL(Vt),Se=new PP(R,C,oe,ee,p,c),re=new wL(R,ee,Wt),me=new IL(O,un,Wt,oe),K=new LP(O,Vt,un),te=new XP(O,Vt,un),un.programs=Z.programs,R.capabilities=Wt,R.extensions=Vt,R.properties=Be,R.renderLists=ce,R.shadowMap=re,R.state=oe,R.info=un}x!==wi&&(L=new $P(x,t.width,t.height,o,s,r));let ne=new Bb(R,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A===void 0||A===fe||(fe=A,this.setSize(we,Me,!1))},this.getSize=function(A){return A.set(we,Me)},this.setSize=function(A,k,X=!0){if(ne.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}we=A,Me=k,t.width=Math.floor(A*fe),t.height=Math.floor(k*fe),X===!0&&(t.style.width=A+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(we*fe,Me*fe).floor()},this.setDrawingBufferSize=function(A,k,X){we=A,Me=k,fe=X,t.width=Math.floor(A*X),t.height=Math.floor(k*X),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(x===wi){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(pe)},this.getViewport=function(A){return A.copy(Oe)},this.setViewport=function(A,k,X,V){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,k,X,V),oe.viewport(pe.copy(Oe).multiplyScalar(ts()).round())},this.getScissor=function(A){return A.copy(yt)},this.setScissor=function(A,k,X,V){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,k,X,V),oe.scissor(ae.copy(yt).multiplyScalar(ts()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){oe.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){$e=A},this.setTransparentSort=function(A){an=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,X=!0){let V=0;if(A){let W=!1;if(J!==null){let le=J.texture.format;W=m.has(le)}if(W){let le=J.texture.type,Ae=g.has(le),ue=Se.getClearColor(),_e=Se.getClearAlpha(),Ne=ue.r,Ge=ue.g,ot=ue.b;Ae?(v[0]=Ne,v[1]=Ge,v[2]=ot,v[3]=_e,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Ne,M[1]=Ge,M[2]=ot,M[3]=_e,O.clearBufferiv(O.COLOR,0,M))}else V|=O.COLOR_BUFFER_BIT}k&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),L!==null&&L.dispose(),Se.dispose(),ce.dispose(),Y.dispose(),Ke.dispose(),Be.dispose(),C.dispose(),ee.dispose(),G.dispose(),de.dispose(),me.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",VM),ne.removeEventListener("sessionend",WM),ho.stop()};function Ze(A){A.preventDefault(),Ru("WebGLRenderer: Context Lost."),N=!0}function Pe(){Ru("WebGLRenderer: Context Restored."),N=!1;let A=un.autoReset,k=re.enabled,X=re.autoUpdate,V=re.needsUpdate,W=re.type;ze(),un.autoReset=A,re.enabled=k,re.autoUpdate=X,re.needsUpdate=V,re.type=W}function ge(A){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){let k=A.target;k.removeEventListener("dispose",Qe),on(k)}function on(A){_s(A),Be.remove(A)}function _s(A){let k=Be.get(A).programs;k!==void 0&&(k.forEach(function(X){Z.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,X,V,W,le){k===null&&(k=Ni);let Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,ue=DR(A,k,X,V,W);oe.setMaterial(V,Ae);let _e=X.index,Ne=1;if(V.wireframe===!0){if(_e=G.getWireframeAttribute(X),_e===void 0)return;Ne=2}let Ge=X.drawRange,ot=X.attributes.position,Ce=Ge.start*Ne,st=(Ge.start+Ge.count)*Ne;le!==null&&(Ce=Math.max(Ce,le.start*Ne),st=Math.min(st,(le.start+le.count)*Ne)),_e!==null?(Ce=Math.max(Ce,0),st=Math.min(st,_e.count)):ot!=null&&(Ce=Math.max(Ce,0),st=Math.min(st,ot.count));let Qt=st-Ce;if(Qt<0||Qt===1/0)return;de.setup(W,V,ue,X,_e);let Lt,Et=K;if(_e!==null&&(Lt=E.get(_e),Et=te,Et.setIndex(Lt)),W.isMesh)V.wireframe===!0?(oe.setLineWidth(V.wireframeLinewidth*ts()),Et.setMode(O.LINES)):Et.setMode(O.TRIANGLES);else if(W.isLine){let Xn=V.linewidth;Xn===void 0&&(Xn=1),oe.setLineWidth(Xn*ts()),W.isLineSegments?Et.setMode(O.LINES):W.isLineLoop?Et.setMode(O.LINE_LOOP):Et.setMode(O.LINE_STRIP)}else W.isPoints?Et.setMode(O.POINTS):W.isSprite&&Et.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Xn=W._multiDrawStarts,Re=W._multiDrawCounts,ri=W._multiDrawCount,ft=_e?E.get(_e).bytesPerElement:1,fo=Be.get(V).currentProgram.getUniforms();for(let jn=0;jn<ri;jn++)fo.setValue(O,"_gl_DrawID",jn),Et.render(Xn[jn]/ft,Re[jn])}else if(W.isInstancedMesh)Et.renderInstances(Ce,Qt,W.count);else if(X.isInstancedBufferGeometry){let Xn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,Xn);Et.renderInstances(Ce,Qt,Re)}else Et.render(Ce,Qt)};function GM(A,k,X,V){D!==null&&A.isNodeMaterial&&D.setObject(V,A),Zt===!0&&$.setState(A,X,!1),A.transparent===!0&&A.side===mt&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,hu(A,k,V),A.side=_i,A.needsUpdate=!0,hu(A,k,V),A.side=mt):hu(A,k,V)}this.compile=function(A,k,X=null){X===null&&(X=A),D!==null&&D.renderStart(A,k,X),y=Y.get(X),y.init(k),S.push(y),X.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),A!==X&&A.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),Qi=this.localClippingEnabled,Zt=$.init(this.clippingPlanes,Qi),Zt===!0&&$.setGlobalState(this.clippingPlanes,k),D!==null&&re.render(y.state.shadowsArray,X,k);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let le=W.material;if(le)if(Array.isArray(le))for(let Ae=0;Ae<le.length;Ae++){let ue=le[Ae];GM(ue,X,k,W),V.add(ue)}else GM(le,X,k,W),V.add(le)}),y=S.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(A,k,X=null){let V=this.compile(A,k,X);return new Promise(W=>{function le(){if(V.forEach(function(Ae){let _e=Be.get(Ae).currentProgram;(_e===void 0||_e.isReady())&&V.delete(Ae)}),V.size===0){W(A);return}setTimeout(le,10)}Vt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let l0=null;function IR(A){l0&&l0(A)}function VM(){ho.stop()}function WM(){ho.start()}let ho=new Zw;ho.setAnimationLoop(IR),typeof self<"u"&&ho.setContext(self),this.setAnimationLoop=function(A){l0=A,ne.setAnimationLoop(A),A===null?ho.stop():ho.start()},ne.addEventListener("sessionstart",VM),ne.addEventListener("sessionend",WM),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(A,k);let X=ne.enabled===!0&&ne.isPresenting===!0,V=L!==null&&(J===null||X)&&L.begin(R,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(k),k=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,J),y=Y.get(A,S.length),y.init(k),y.state.textureUnits=Ke.getTextureUnits(),S.push(y),Gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Dn.setFromArrayCamera(k):at.setFromProjectionMatrix(Gt,rs,k.reversedDepth),Qi=this.localClippingEnabled,Zt=$.init(this.clippingPlanes,Qi),w=ce.get(A,b.length),w.init(),b.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&u0(Ae,k,-1/0,R.sortObjects)}u0(A,k,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(y.state.lightsArray),R.sortObjects===!0&&w.sort($e,an),es=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,es&&Se.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&$.beginShadows();let W=y.state.shadowsArray;if(re.render(W,A,k),Zt===!0&&$.endShadows(),(V&&L.hasRenderPass())===!1){let Ae=w.opaque,ue=w.transmissive;if(y.setupLights(),k.isArrayCamera){let _e=k.cameras;if(ue.length>0)for(let Ne=0,Ge=_e.length;Ne<Ge;Ne++){let ot=_e[Ne];XM(Ae,ue,A,ot)}es&&Se.render(A);for(let Ne=0,Ge=_e.length;Ne<Ge;Ne++){let ot=_e[Ne];qM(w,A,ot,ot.viewport)}}else ue.length>0&&XM(Ae,ue,A,k),es&&Se.render(A),qM(w,A,k)}J!==null&&H===0&&(Ke.updateMultisampleRenderTarget(J),Ke.updateRenderTargetMipmap(J)),V&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),de.resetDefaultState(),q=-1,Q=null,S.pop(),S.length>0?(y=S[S.length-1],Ke.setTextureUnits(y.state.textureUnits),Zt===!0&&$.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,D!==null&&D.renderEnd()};function u0(A,k,X,V){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Ae=k.isArrayCamera?Dn:at;if(!A.frustumCulled||A.intersectsFrustum(Ae)){V&&Nn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Gt);let ue=ee.update(A),_e=A.material;_e.visible&&w.push(A,ue,_e,X,Nn.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Ae=k.isArrayCamera?Dn:at;if(!A.frustumCulled||A.intersectsFrustum(Ae)){let ue=ee.update(A),_e=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nn.copy(A.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Nn.copy(ue.boundingSphere.center)),Nn.applyMatrix4(A.matrixWorld).applyMatrix4(Gt)),Array.isArray(_e)){let Ne=ue.groups;for(let Ge=0,ot=Ne.length;Ge<ot;Ge++){let Ce=Ne[Ge],st=_e[Ce.materialIndex];st&&st.visible&&w.push(A,ue,st,X,Nn.z,Ce,k)}}else _e.visible&&w.push(A,ue,_e,X,Nn.z,null,k)}}}let le=A.children;for(let Ae=0,ue=le.length;Ae<ue;Ae++)u0(le[Ae],k,X,V)}function qM(A,k,X,V){let{opaque:W,transmissive:le,transparent:Ae}=A;y.setupLightsView(X),Zt===!0&&$.setGlobalState(R.clippingPlanes,X),V&&oe.viewport(pe.copy(V)),W.length>0&&Xf(W,k,X),le.length>0&&Xf(le,k,X),Ae.length>0&&Xf(Ae,k,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function XM(A,k,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Ce=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new jt(1,1,{generateMipmaps:!0,type:Ce?Cn:wi,minFilter:cs,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let le=y.state.transmissionRenderTarget[V.id],Ae=V.viewport||pe;le.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),_e=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(le),R.getClearColor(j),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),es&&Se.render(X);let Ge=R.toneMapping;R.toneMapping=Mi;let ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),Zt===!0&&$.setGlobalState(R.clippingPlanes,V),Xf(A,X,V),Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let st=0,Qt=k.length;st<Qt;st++){let Lt=k[st],{object:Et,geometry:Xn,material:Re,group:ri}=Lt;if(Re.side===mt&&Et.layers.test(V.layers)){let ft=Re.side;Re.side=fn,Re.needsUpdate=!0,jM(Et,X,V,Xn,Re,ri),Re.side=ft,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le))}R.setRenderTarget(ue,_e,Ne),R.setClearColor(j,he),ot!==void 0&&(V.viewport=ot),R.toneMapping=Ge}function Xf(A,k,X){let V=k.isScene===!0?k.overrideMaterial:null;for(let W=0,le=A.length;W<le;W++){let Ae=A[W],{object:ue,geometry:_e,group:Ne}=Ae,Ge=Ae.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),ue.layers.test(X.layers)&&jM(ue,k,X,_e,Ge,Ne)}}function jM(A,k,X,V,W,le){D!==null&&W.isNodeMaterial&&D.setObject(A,W),A.onBeforeRender(R,k,X,V,W,le),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,k,X,V,A,le),W.transparent===!0&&W.side===mt&&W.forceSinglePass===!1?(W.side=fn,W.needsUpdate=!0,R.renderBufferDirect(X,k,V,W,A,le),W.side=_i,W.needsUpdate=!0,R.renderBufferDirect(X,k,V,W,A,le),W.side=mt):R.renderBufferDirect(X,k,V,W,A,le),A.onAfterRender(R,k,X,V,W,le)}function KM(A){let k=0;for(let X of A)X.texture!==null&&k++;return k}function hu(A,k,X){k.isScene!==!0&&(k=Ni);let V=Be.get(A),W=y.state.lights,le=y.state.shadowsArray,Ae=W.state.version,ue=Z.getParameters(A,W.state,le,k,X,y.state.lightProbeGridArray),_e=Z.getProgramCacheKey(ue),Ne=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let Ge=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",Qe),Ne=new Map,V.programs=Ne,V.programVariants=new Map);let ot=Ne.get(_e);if(ot!==void 0){if(V.currentProgram===ot&&V.lightsStateVersion===Ae)return JM(A,ue),ot}else ue.uniforms=Z.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,X,ue),A.onBeforeCompile(ue,R),ot=Z.acquireProgram(ue,_e),Ne.set(_e,ot),V.uniforms=ue.uniforms;let Ce=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=$.uniform),JM(A,ue),V.needsLights=FR(A),V.lightsStateVersion=Ae,V.needsLights&&(Ce.ambientLightColor.value=W.state.ambient,Ce.sunLights.value=W.state.sun,Ce.sunLightShadows.value=W.state.sunShadow,Ce.directionalLights.value=W.state.directional,Ce.directionalLightShadows.value=W.state.directionalShadow,Ce.spotLights.value=W.state.spot,Ce.spotLightShadows.value=W.state.spotShadow,Ce.rectAreaLights.value=W.state.rectArea,Ce.ltc_1.value=W.state.rectAreaLTC1,Ce.ltc_2.value=W.state.rectAreaLTC2,Ce.pointLights.value=W.state.point,Ce.pointLightShadows.value=W.state.pointShadow,Ce.hemisphereLights.value=W.state.hemi,Ce.sunShadowMatrix.value=W.state.sunShadowMatrix,Ce.sunShadowCascade.value=W.state.sunShadowCascade,Ce.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ce.spotLightMatrix.value=W.state.spotLightMatrix,Ce.spotLightMap.value=W.state.spotLightMap,Ce.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=KM(y.state.lightProbeGridArray),V.currentProgram=ot,V.uniformsList=null,ot}function LR(A,k,X,V,W){let le=Be.get(A),Ae=le.currentProgram.id+","+V+","+W,ue=le.programVariants.get(Ae);return ue===void 0?(ue=hu(A,k,X),le.programVariants.set(Ae,ue)):(le.currentProgram=ue,le.uniformsList=null,le.outputColorSpace=V,le.toneMapping=W),ue}function YM(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=_l.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function JM(A,k){let X=Be.get(A);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function DR(A,k,X,V,W){k.isScene!==!0&&(k=Ni),Ke.resetTextureUnits();let le=k.fog,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,ue=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:et.workingColorSpace,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ne=C.get(V.envMap||Ae,_e),Ge=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ot=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!X.morphAttributes.position,st=!!X.morphAttributes.normal,Qt=!!X.morphAttributes.color,Lt=Mi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Lt=R.toneMapping);let Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Xn=Et!==void 0?Et.length:0,Re=Be.get(V),ri=y.state.lights;if(Zt===!0&&(Qi===!0||A!==Q)){let kt=A===Q&&V.id===q;$.setState(V,A,kt)}let ft=!1,fo=!1;V.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==ri.state.version||W.isBatchedMesh&&Re.batching===!1||!W.isBatchedMesh&&Re.batching===!0||W.isBatchedMesh&&Re.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Re.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Re.instancing===!1||!W.isInstancedMesh&&Re.instancing===!0||W.isSkinnedMesh&&Re.skinning===!1||!W.isSkinnedMesh&&Re.skinning===!0||W.isInstancedMesh&&Re.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Re.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Re.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Re.instancingMorph===!1&&W.morphTexture!==null||Re.envMap!==Ne||V.fog===!0&&Re.fog!==le||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==$.numPlanes||Re.numIntersection!==$.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==ot||Re.morphTargets!==Ce||Re.morphNormals!==st||Re.morphColors!==Qt||Re.morphTargetsCount!==Xn||Re.numLightProbeGrids!==KM(y.state.lightProbeGridArray)?ft=!0:(Re.outputColorSpace!==ue||Re.toneMapping!==Lt)&&(fo=!0):(ft=!0,Re.__version=V.version);let jn=Re.currentProgram;(ft===!0||fo===!0)&&(jn=fo===!0?LR(V,k,W,ue,Lt):hu(V,k,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,jn,Re));let jf=!1,Ma=!1,po=!1,lt=jn.getUniforms(),Tn=Re.uniforms;if(oe.useProgram(jn.program)&&(jf=!0,Ma=!0,po=!0),V.id!==q&&(q=V.id,Ma=!0),jf||Q!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),lt.setValue(O,"projectionMatrix",A.projectionMatrix),lt.setValue(O,"viewMatrix",A.matrixWorldInverse);let hn=lt.map.cameraPosition;hn!==void 0&&hn.setValue(O,ys.setFromMatrixPosition(A.matrixWorld)),Wt.logarithmicDepthBuffer&&lt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&lt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,Ma=!0,po=!0)}if(Re.needsLights&&(ri.state.sunShadowMap.length>0&&lt.setValue(O,"sunShadowMap",ri.state.sunShadowMap,Ke),ri.state.directionalShadowMap.length>0&&lt.setValue(O,"directionalShadowMap",ri.state.directionalShadowMap,Ke),ri.state.spotShadowMap.length>0&&lt.setValue(O,"spotShadowMap",ri.state.spotShadowMap,Ke),ri.state.pointShadowMap.length>0&&lt.setValue(O,"pointShadowMap",ri.state.pointShadowMap,Ke)),W.isSkinnedMesh){lt.setOptional(O,W,"bindMatrix"),lt.setOptional(O,W,"bindMatrixInverse");let kt=W.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),lt.setValue(O,"boneTexture",kt.boneTexture,Ke))}W.isBatchedMesh&&(lt.setOptional(O,W,"batchingTexture"),lt.setValue(O,"batchingTexture",W._matricesTexture,Ke),lt.setOptional(O,W,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",W._indirectTexture,Ke),lt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&lt.setValue(O,"batchingColorTexture",W._colorsTexture,Ke));let Ms=X.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&F.update(W,X,jn),(Ma||Re.receiveShadow!==W.receiveShadow)&&(Re.receiveShadow=W.receiveShadow,lt.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(Tn.envMapIntensity.value=k.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=DL()),Ma){if(lt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&NR(Tn,po),le&&V.fog===!0&&se.refreshFogUniforms(Tn,le),se.refreshMaterialUniforms(Tn,V,fe,Me,y.state.transmissionRenderTarget[A.id]),Re.needsLights&&Re.numLightProbeGrids>0){let kt=_,hn=0;for(let zs of y.state.lightProbeGridArray)zs.texture!==null&&(kt.textures[hn]=zs.texture,kt.min[hn]=zs.boundingBox.min,kt.max[hn]=zs.boundingBox.max,kt.resolution[hn]=zs.resolution,kt.intensity[hn]=zs.intensity,hn++);for(let zs in kt)kt[zs].length=hn;Tn.probesSH.value=kt.textures,Tn.probesMin.value=kt.min,Tn.probesMax.value=kt.max,Tn.probesResolution.value=kt.resolution,Tn.probesIntensity.value=kt.intensity}_l.upload(O,YM(Re),Tn,Ke)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_l.upload(O,YM(Re),Tn,Ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&lt.setValue(O,"center",W.center),lt.setValue(O,"modelViewMatrix",W.modelViewMatrix),lt.setValue(O,"normalMatrix",W.normalMatrix),lt.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let kt=V.uniformsGroups;for(let hn=0,zs=kt.length;hn<zs;hn++){let ZM=kt[hn];me.update(ZM,jn),me.bind(ZM,jn)}}return jn}function NR(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function FR(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,k,X){let V=Be.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Be.get(A.texture).__webglTexture=k,Be.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let X=Be.get(A);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,X=0){J=A,B=k,H=X;let V=null,W=!1,le=!1;if(A){let ue=Be.get(A);if(ue.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(O.FRAMEBUFFER,ue.__webglFramebuffer),pe.copy(A.viewport),ae.copy(A.scissor),Te=A.scissorTest,oe.viewport(pe),oe.scissor(ae),oe.setScissorTest(Te),q=-1;return}else if(ue.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(ue.__hasExternalTextures)Ke.rebindTextures(A,Be.get(A.texture).__webglTexture,Be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(ue.__boundDepthTexture!==Ge){if(Ge!==null&&Be.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}let _e=A.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(le=!0);let Ne=Be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?V=Ne[k][X]:V=Ne[k],W=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?V=Be.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?V=Ne[X]:V=Ne,pe.copy(A.viewport),ae.copy(A.scissor),Te=A.scissorTest}else pe.copy(Oe).multiplyScalar(fe).round(),ae.copy(yt).multiplyScalar(fe).round(),Te=Ht;if(X!==0&&(V=P),oe.bindFramebuffer(O.FRAMEBUFFER,V)&&oe.drawBuffers(A,V),oe.viewport(pe),oe.scissor(ae),oe.setScissorTest(Te),W){let ue=Be.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue.__webglTexture,X)}else if(le){let ue=k;for(let _e=0;_e<A.textures.length;_e++){let Ne=Be.get(A.textures[_e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_e,Ne.__webglTexture,X,ue)}}else if(A!==null&&X!==0){let ue=Be.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,X)}q=-1};function $M(A){let k=Be.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Wt.textureFormatReadable(A.format),k.__typeReadable=Wt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,X,V,W,le,Ae,ue=0){if(!(A&&A.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(_e=_e[Ae]),Array.isArray(_e)&&(_e=_e[0]),_e){let Ne=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,_e);try{let Ge=A.textures[ue],ot=Ge.format,Ce=Ge.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let st=$M(Ge);if(st.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-V&&X>=0&&X<=A.height-W&&O.readPixels(k,X,V,W,ie.convert(ot),ie.convert(Ce),le)}finally{oe.bindFramebuffer(O.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,k,X,V,W,le,Ae,ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(_e=_e[Ae]),Array.isArray(_e)&&(_e=_e[0]),_e)if(k>=0&&k<=A.width-V&&X>=0&&X<=A.height-W){let Ne=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,_e);let Ge=A.textures[ue],ot=Ge.format,Ce=Ge.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let st=$M(Ge);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Qt),O.bufferData(O.PIXEL_PACK_BUFFER,le.byteLength,O.STREAM_READ),O.readPixels(k,X,V,W,ie.convert(ot),ie.convert(Ce),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(O.READ_FRAMEBUFFER,Ne);let Lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ew(O,Lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Qt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,le),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Qt),O.deleteSync(Lt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,X=0){let V=Math.pow(2,-X),W=Math.floor(A.image.width*V),le=Math.floor(A.image.height*V),Ae=k!==null?k.x:0,ue=k!==null?k.y:0;Ke.setTexture2D(A,0),oe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Ae,ue,W,le),oe.unbindTexture()},this.copyTextureToTexture=function(A,k,X=null,V=null,W=0,le=0){let Ae,ue,_e,Ne,Ge,ot,Ce,st,Qt,Lt=A.isCompressedTexture?A.mipmaps[le]:A.image;if(X!==null)Ae=X.max.x-X.min.x,ue=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,Ge=X.min.y,ot=X.isBox3?X.min.z:0;else{let lt=Math.pow(2,-W);Ae=Math.floor(A.width*lt),ue=Math.floor(A.height*lt),A.isDataArrayTexture?_e=Lt.depth:A.isData3DTexture?_e=Math.floor(Lt.depth*lt):_e=1,Ne=0,Ge=0,ot=0}V!==null?(Ce=V.x,st=V.y,Qt=V.z):(Ce=0,st=0,Qt=0);let Et=ie.convert(k.format),Xn=ie.convert(k.type),Re;k.isData3DTexture?(Ke.setTexture3D(k,0),Re=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ke.setTexture2DArray(k,0),Re=O.TEXTURE_2D_ARRAY):(Ke.setTexture2D(k,0),Re=O.TEXTURE_2D),oe.activeTexture(O.TEXTURE0),oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),oe.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let ri=oe.getParameter(O.UNPACK_ROW_LENGTH),ft=oe.getParameter(O.UNPACK_IMAGE_HEIGHT),fo=oe.getParameter(O.UNPACK_SKIP_PIXELS),jn=oe.getParameter(O.UNPACK_SKIP_ROWS),jf=oe.getParameter(O.UNPACK_SKIP_IMAGES);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Lt.width),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt.height),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ne),oe.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,ot);let Ma=A.isDataArrayTexture||A.isData3DTexture,po=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let lt=Be.get(A),Tn=Be.get(k),Ms=Be.get(lt.__renderTarget),kt=Be.get(Tn.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Ms.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let hn=0;hn<_e;hn++)Ma&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(A).__webglTexture,W,ot+hn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(k).__webglTexture,le,Qt+hn)),O.blitFramebuffer(Ne,Ge,Ne+Ae,Ge+ue,Ce,st,Ce+Ae,st+ue,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Be.has(A)){let lt=Be.get(A),Tn=Be.get(k);oe.bindFramebuffer(O.READ_FRAMEBUFFER,U),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Ms=0;Ms<_e;Ms++)Ma?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,W,ot+Ms):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,W),po?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tn.__webglTexture,le,Qt+Ms):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tn.__webglTexture,le),W!==0?O.blitFramebuffer(Ne,Ge,Ne+Ae,Ge+ue,Ce,st,Ce+Ae,st+ue,O.COLOR_BUFFER_BIT,O.NEAREST):po?O.copyTexSubImage3D(Re,le,Ce,st,Qt+Ms,Ne,Ge,Ae,ue):O.copyTexSubImage2D(Re,le,Ce,st,Ne,Ge,Ae,ue);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else po?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Re,le,Ce,st,Qt,Ae,ue,_e,Et,Xn,Lt.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,le,Ce,st,Qt,Lt.width,Lt.height,_e,Et,Lt.data):O.texSubImage3D(Re,le,Ce,st,Qt,Ae,ue,_e,Et,Xn,Lt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,le,Ce,st,Ae,ue,Et,Xn,Lt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,le,Ce,st,Lt.width,Lt.height,Et,Lt.data):O.texSubImage2D(O.TEXTURE_2D,le,Ce,st,Ae,ue,Et,Xn,Lt);oe.pixelStorei(O.UNPACK_ROW_LENGTH,ri),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,fo),oe.pixelStorei(O.UNPACK_SKIP_ROWS,jn),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,jf),le===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Re),oe.unbindTexture()},this.initRenderTarget=function(A){Be.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){B=0,H=0,J=null,oe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var NL=new Float64Array(1),S4=new Int32Array(NL.buffer);function zb(n,e){if(e===bb)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===yl||e===rh){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===yl)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function lS(n){let e=new Map,t=new Map,i=n.clone();return uS(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function uS(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)uS(n.children[i],e.children[i],t)}var Yp=class extends er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jb(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new Yb(t)}),this.register(function(t){return new sx(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new Xb(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new ix(t)}),this.register(function(t){return new nx(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new Jp(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jp(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ox(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=qr.extractUrlBase(e);a=qr.resolveURL(l,this.path)}else a=qr.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ul(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===mS){try{a[nt.KHR_BINARY_GLTF]=new cx(e)}catch(h){s&&s(h);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new mx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:a[h]=new qb;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[h]=new lx(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[h]=new ux;break;case nt.KHR_MESH_QUANTIZATION:a[h]=new hx;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function FL(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Yt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wb=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ve(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],oi);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Cs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qu(u),l.distance=h;break;case"spot":l=new Wu(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),sr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},qb=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,i){let s=[];e.color=new ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],oi),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(s)}},Xb=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},jb=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(r,r)}return Promise.all(s)}},Kb=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Yb=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Jb=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},$b=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],oi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,dt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Zb=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Qb=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(r[0],r[1],r[2],oi),Promise.all(s)}},ex=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},tx=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(r[0],r[1],r[2],oi),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,dt)),Promise.all(s)}},nx=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},ix=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},sx=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},rx=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},ax=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},Jp=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},ox=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==us.TRIANGLES&&l.mode!==us.TRIANGLE_STRIP&&l.mode!==us.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let p of h){let x=new Ee,m=new I,g=new Xt,v=new I(1,1,1),M=new So(p.geometry,p.material,f);for(let w=0;w<f;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,w),c.SCALE&&v.fromBufferAttribute(c.SCALE,w),M.setMatrixAt(w,x.compose(m,g,v));let _=null;for(let w in c)if(w==="_COLOR_0"){let y=c[w];M.instanceColor=new os(y.array,y.itemSize,y.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let b=M.geometry;_=new ut,_.name=b.name;for(let S in b.attributes)_.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)_.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)_.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),M.geometry=_}let y=c[w];_.setAttribute(w,new os(y.array,y.itemSize,y.normalized))}Kt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},mS="glTF",fh=12,hS={JSON:1313821514,BIN:5130562},cx=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fh),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mS)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-fh,r=new DataView(e,fh),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===hS.JSON){let l=new Uint8Array(e,fh+a,o);this.content=i.decode(l)}else if(c===hS.BIN){let l=fh+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},lx=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=dx[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=dx[u]||u.toLowerCase();if(a[u]!==void 0){let f=i.accessors[e.attributes[u]],d=El[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}h(d)},o,l,oi,f)})})}},ux=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hx=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},$p=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,p=e*l,x=p-l,m=-2*d+3*f,g=d-f,v=1-m,M=g-f+h;for(let _=0;_!==o;_++){let w=a[x+_+o],y=a[x+_+c]*u,b=a[p+_+o],S=a[p+_]*u;r[_]=v*w+M*y+m*b+g*S}return r}},UL=new Xt,fx=class extends $p{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return UL.fromArray(r).normalize().toArray(r),r}},us={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},El={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fS={9728:pt,9729:qt,9984:xl,9985:ep,9986:Zu,9987:cs},dS={33071:ss,33648:Zc,10497:Ws},Hb={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dx={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ua={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kL={CUBICSPLINE:void 0,LINEAR:_o,STEP:yo},Gb={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function OL(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new An({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_i})),n.DefaultMaterial}function Lo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function sr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function BL(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function zL(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function HL(n){let e,t=n.extensions&&n.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vb(t.attributes):e=n.indices+":"+Vb(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Vb(n.targets[i]);return e}function Vb(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function px(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function GL(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var VL=new Ee,mx=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new FL,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Gu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ul(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Lo(r,o,s),sr(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(qr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Hb[s.type],o=El[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new tt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Hb[s.type],l=El[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==h){let g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=t.cache.get(v);M||(x=new l(o,g*d,s.count*d/u),M=new wo(x,d/u),t.cache.add(v,M)),m=new Pa(M,c,f%d/u,p)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),m=new tt(x,c,p);if(s.sparse!==void 0){let g=Hb.SCALAR,v=El[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new v(a[1],M,s.sparse.count*g),y=new l(a[2],_,s.sparse.count*c);o!==null&&(m=new tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,S=w.length;b<S;b++){let L=w[b];if(m.setX(L,y[b*c]),c>=2&&m.setY(L,y[b*c+1]),c>=3&&m.setZ(L,y[b*c+2]),c>=4&&m.setW(L,y[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=fS[f.magFilter]||qt,u.minFilter=fS[f.minFilter]||cs,u.wrapS=dS[f.wrapS]||Ws,u.wrapT=dS[f.wrapT]||Ws,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pt&&u.minFilter!==qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Ot(m);g.needsUpdate=!0,d(g)}),t.load(qr.resolveURL(f,r.path),x,void 0,p)})})}let h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),sr(f,a),f.userData.mimeType=a.mimeType||GL(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new cl,ci.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new ol,ci.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return An}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let h=s[nt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ve(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],oi),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,dt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mt);let u=r.alphaMode||Gb.OPAQUE;if(u===Gb.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Gb.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Bt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bt){let h=r.emissiveFactor;o.emissive=new ve().setRGB(h[0],h[1],h[2],oi)}return r.emissiveTexture!==void 0&&a!==Bt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),sr(h,r),t.associations.set(h,{materials:e}),r.extensions&&Lo(s,h,r),h})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return pS(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=HL(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=pS(new ut,l,t),l.mode===us.TRIANGLE_STRIP?f=f.then(d=>zb(d,rh)):l.mode===us.TRIANGLE_FAN&&(f=f.then(d=>zb(d,yl))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?OL(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=a[d],g,v=l[d];if(m.mode===us.TRIANGLES||m.mode===us.TRIANGLE_STRIP||m.mode===us.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&_?new Ur(x,v):new Ye(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===us.LINES)g=new Lu(x,v);else if(m.mode===us.LINE_STRIP)g=new Eo(x,v);else if(m.mode===us.LINE_LOOP)g=new Du(x,v);else if(m.mode===us.POINTS)g=new $s(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&zL(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),sr(g,r),m.extensions&&Lo(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Lo(s,h[0],r),h[0];let f=new rt;r.extensions&&Lo(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new en(zp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),sr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Ee;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new kr(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let M=0,_=f.length;M<_;M++){let w=f[M],y=d[M],b=p[M],S=x[M],L=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=i._createAnimationTracks(w,y,b,S,L);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let v=new Hu(r,void 0,g);return sr(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,VL)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new I().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new As:l.length>1?u=new rt:l.length===1?u=l[0]:u=new Kt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),sr(u,r),r.extensions&&Lo(i,u,r),r.matrix!==void 0){let h=new Ee;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new rt;i.name&&(r.name=s.createUniqueName(i.name)),sr(r,i),i.extensions&&Lo(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(lS(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof ci||f instanceof Ot)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ua[r.path]===Ua.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Ua[r.path]){case Ua.weights:u=Gr;break;case Ua.rotation:u=Vr;break;case Ua.translation:case Ua.scale:u=La;break;default:i.itemSize===1?u=Gr:u=La;break}let h=s.interpolation!==void 0?kL[s.interpolation]:_o,f=this._getArrayFromAccessor(i);for(let d=0,p=c.length;d<p;d++){let x=new u(c[d]+"."+Ua[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=px(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Vr?fx:$p;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function WL(n,e,t){let i=e.attributes,s=new tn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let u=px(El[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=px(El[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Dt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function pS(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=dx[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return et.workingColorSpace!==oi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),sr(n,e),WL(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?BL(n,e.targets,t):n})}var gS=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),M=0;M<g.length;++M){var _=g.charCodeAt(M);v[M]=_>96?_-97:_>64?_-39:_+4}for(var w=0,M=0;M<g.length;++M)v[w++]=v[M]<60?i[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,w)}function c(g,v,M,_,w,y,b){var S=g.exports.sbrk,L=_+3&-4,R=S(L*w),N=S(y.length),D=new Uint8Array(g.exports.memory.buffer);D.set(y,N);var P=v(R,_,w,N,y.length);if(P==0&&b&&b(R,L,w),M.set(D.subarray(R,R+_*w)),S(R-S(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(M){var _=M.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(M),w=h.length;w<g;++w)h[w]=d(_);for(var w=g;w<h.length;++w)h[w].object.postMessage({});h.length=g,URL.revokeObjectURL(_)}function x(g,v,M,_,w){for(var y=h[0],b=1;b<h.length;++b)h[b].pending<y.pending&&(y=h[b]);return new Promise(function(S,L){var R=new Uint8Array(M),N=++f;y.pending+=g,y.requests[N]={resolve:S,reject:L},y.object.postMessage({id:N,count:g,size:v,source:R,mode:_,filter:w},[R.buffer])})}function m(g){var v=g.data;self.ready.then(function(M){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);c(M,M.exports[v.mode],_,v.count,v.size,v.source,M.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,M,_,w){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,M,_,r.exports[l[w]])},decodeIndexBuffer:function(g,v,M,_){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,M,_)},decodeIndexSequence:function(g,v,M,_){c(r,r.exports.meshopt_decodeIndexSequence,g,v,M,_)},decodeGltfBuffer:function(g,v,M,_,w,y){c(r,r.exports[u[w]],g,v,M,_,r.exports[l[y]])},decodeGltfBufferAsync:function(g,v,M,_,w){return h.length>0?x(g,v,M,u[_],l[w]):a.then(function(){var y=new Uint8Array(g*v);return c(r,r.exports[u[_]],y,g,v,M,r.exports[l[w]]),y})}}})();var Do=class{constructor(e=new I(0,0,0),t=new I(0,1,0),i=1){this.start=e,this.end=t,this.radius=i}clone(){return new this.constructor().copy(this)}set(e,t,i){return this.start.copy(e),this.end.copy(t),this.radius=i,this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this.radius=e.radius,this}getCenter(e){return e.copy(this.end).add(this.start).multiplyScalar(.5)}translate(e){return this.start.add(e),this.end.add(e),this}intersectsBox(e){return gx(this.start.x,this.start.y,this.end.x,this.end.y,e.min.x,e.max.x,e.min.y,e.max.y,this.radius)&&gx(this.start.x,this.start.z,this.end.x,this.end.z,e.min.x,e.max.x,e.min.z,e.max.z,this.radius)&&gx(this.start.y,this.start.z,this.end.y,this.end.z,e.min.y,e.max.y,e.min.z,e.max.z,this.radius)}};function gx(n,e,t,i,s,r,a,o,c){return(s-n<c||s-t<c)&&(n-r<c||t-r<c)&&(a-e<c||a-i<c)&&(e-o<c||i-o<c)}var Is=new I,dh=new I,Zp=new I,ph=new I,ui=new Fn,bx=new pl,qL=new pl,Qp=new tn,em=new Dt,mh=new Do,bS=new I,XL=new I,jL=new I,KL=new I,xS=1e-10;function YL(n,e,t=null,i=null){let s=XL.copy(n.end).sub(n.start),r=jL.copy(e.end).sub(e.start),a=KL.copy(e.start).sub(n.start),o=s.dot(r),c=s.dot(s),l=r.dot(r),u=r.dot(a),h=s.dot(a),f,d,p=c*l-o*o;if(Math.abs(p)<xS){let x=-u/l,m=(o-u)/l;f=Math.abs(x-.5)<Math.abs(m-.5)?0:1}else f=(h*l-u*o)/p;f=Math.max(0,Math.min(1,f)),d=(f*o-u)/l,(d<0||d>1)&&(d=Math.max(0,Math.min(1,d)),c>xS&&(f=Math.max(0,Math.min(1,(d*o+h)/c)))),t&&t.copy(s).multiplyScalar(f).add(n.start),i&&i.copy(r).multiplyScalar(d).add(e.start)}var tm=class n{constructor(e){this.box=e,this.bounds=new tn,this.layers=new Ra,this.trianglesPerLeaf=8,this.maxLevel=16,this.subTrees=[],this.triangles=[]}addTriangle(e){return this.bounds.min.x=Math.min(this.bounds.min.x,e.a.x,e.b.x,e.c.x),this.bounds.min.y=Math.min(this.bounds.min.y,e.a.y,e.b.y,e.c.y),this.bounds.min.z=Math.min(this.bounds.min.z,e.a.z,e.b.z,e.c.z),this.bounds.max.x=Math.max(this.bounds.max.x,e.a.x,e.b.x,e.c.x),this.bounds.max.y=Math.max(this.bounds.max.y,e.a.y,e.b.y,e.c.y),this.bounds.max.z=Math.max(this.bounds.max.z,e.a.z,e.b.z,e.c.z),this.triangles.push(e),this}calcBox(){return this.box=this.bounds.clone(),this.box.min.x-=.01,this.box.min.y-=.01,this.box.min.z-=.01,this}split(e){if(!this.box)return;let t=[],i=dh.copy(this.box.max).sub(this.box.min).multiplyScalar(.5);for(let r=0;r<2;r++)for(let a=0;a<2;a++)for(let o=0;o<2;o++){let c=new tn,l=Is.set(r,a,o);c.min.copy(this.box.min).add(l.multiply(i)),c.max.copy(c.min).add(i);let u=new n(c);u.trianglesPerLeaf=this.trianglesPerLeaf,u.maxLevel=this.maxLevel,t.push(u)}let s;for(;s=this.triangles.pop();)for(let r=0;r<t.length;r++)t[r].box.intersectsTriangle(s)&&t[r].triangles.push(s);for(let r=0;r<t.length;r++){let a=t[r].triangles.length;a>this.trianglesPerLeaf&&e<this.maxLevel&&t[r].split(e+1),a!==0&&this.subTrees.push(t[r])}return this}build(){return this.calcBox(),this.split(0),this}getRayTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getRayTriangles(e,t)}}triangleCapsuleIntersect(e,t){t.getPlane(ui);let i=ui.distanceToPoint(e.start)-e.radius,s=ui.distanceToPoint(e.end)-e.radius;if(i>0&&s>0||i<-e.radius&&s<-e.radius)return!1;let r=Math.abs(i/(Math.abs(i)+Math.abs(s))),a=Is.copy(e.start).lerp(e.end,r);if(t.containsPoint(a))return{normal:ui.normal.clone(),point:a.clone(),depth:Math.abs(Math.min(i,s))};let o=e.radius*e.radius,c=bx.set(e.start,e.end),l=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let u=0;u<l.length;u++){let h=qL.set(l[u][0],l[u][1]);if(YL(c,h,Zp,ph),Zp.distanceToSquared(ph)<o)return{normal:Zp.clone().sub(ph).normalize(),point:ph.clone(),depth:e.radius-Zp.distanceTo(ph)}}return!1}triangleBoxIntersect(e,t){if(Math.max(t.a.x,t.b.x,t.c.x)<e.min.x||Math.min(t.a.x,t.b.x,t.c.x)>e.max.x||Math.max(t.a.y,t.b.y,t.c.y)<e.min.y||Math.min(t.a.y,t.b.y,t.c.y)>e.max.y||Math.max(t.a.z,t.b.z,t.c.z)<e.min.z||Math.min(t.a.z,t.b.z,t.c.z)>e.max.z||!e.intersectsTriangle(t))return!1;t.getPlane(ui),Is.x=ui.normal.x>0?e.min.x:e.max.x,Is.y=ui.normal.y>0?e.min.y:e.max.y,Is.z=ui.normal.z>0?e.min.z:e.max.z;let i=ui.distanceToPoint(Is),s={depth:-i,normal:ui.normal.clone(),point:Is.clone()};return s.point.addScaledVector(s.normal,-i),s}triangleSphereIntersect(e,t){if(t.getPlane(ui),!e.intersectsPlane(ui))return!1;let i=e.radius*e.radius,s=ui.projectPoint(e.center,Is);if(t.containsPoint(e.center))return{normal:ui.normal.clone(),point:s.clone(),depth:Math.abs(ui.distanceToSphere(e))};let r=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let a=0;a<r.length;a++){bx.set(r[a][0],r[a][1]),bx.closestPointToPoint(s,!0,dh);let o=dh.distanceToSquared(e.center);if(o<i)return{normal:e.center.clone().sub(dh).normalize(),point:dh.clone(),depth:e.radius-Math.sqrt(o)}}return!1}getSphereTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getSphereTriangles(e,t)}}getBoxTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getBoxTriangles(e,t)}}getCapsuleTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getCapsuleTriangles(e,t)}}boxIntersect(e){Qp.copy(e);let t=[],i,s=!1;this.getBoxTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleBoxIntersect(Qp,t[r]))&&(s=!0,Qp.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=Qp.getCenter(bS).sub(e.getCenter(Is)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}sphereIntersect(e){em.copy(e);let t=[],i,s=!1;this.getSphereTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleSphereIntersect(em,t[r]))&&(s=!0,em.center.add(i.normal.multiplyScalar(i.depth)));if(s){let r=em.center.clone().sub(e.center),a=r.length();return{normal:r.normalize(),depth:a}}return!1}capsuleIntersect(e){mh.copy(e);let t=[],i,s=!1;this.getCapsuleTriangles(mh,t);for(let r=0;r<t.length;r++)(i=this.triangleCapsuleIntersect(mh,t[r]))&&(s=!0,mh.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=mh.getCenter(bS).sub(e.getCenter(Is)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}rayIntersect(e){let t=[],i,s,r=1e100;this.getRayTriangles(e,t);for(let a=0;a<t.length;a++){let o=e.intersectTriangle(t[a].a,t[a].b,t[a].c,!0,Is);if(o){let c=o.sub(e.origin).length();r>c&&(s=o.clone().add(e.origin),r=c,i=t[a])}}return r<1e100?{distance:r,triangle:i,position:s}:!1}fromGraphNode(e){return e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(t.isMesh===!0&&this.layers.test(t.layers)){let i,s=!1;t.geometry.index!==null?(s=!0,i=t.geometry.toNonIndexed()):i=t.geometry;let r=i.getAttribute("position");for(let a=0;a<r.count;a+=3){let o=new I().fromBufferAttribute(r,a),c=new I().fromBufferAttribute(r,a+1),l=new I().fromBufferAttribute(r,a+2);o.applyMatrix4(t.matrixWorld),c.applyMatrix4(t.matrixWorld),l.applyMatrix4(t.matrixWorld),this.addTriangle(new Ca(o,c,l))}s&&i.dispose()}}),this.build(),this}clear(){return this.box=null,this.bounds.makeEmpty(),this.subTrees.length=0,this.triangles.length=0,this}};var JL=6,xx=new Ks,vS=new I,nm=class extends tm{build(){let e=this.triangles,t=e.length,i=new Float64Array(t*6),s=this.ids=Uint32Array.from({length:t},(o,c)=>c),r=[];e.forEach(({a:o,b:c,c:l},u)=>{i.set([Math.min(o.x,c.x,l.x),Math.min(o.y,c.y,l.y),Math.min(o.z,c.z,l.z),Math.max(o.x,c.x,l.x),Math.max(o.y,c.y,l.y),Math.max(o.z,c.z,l.z)],u*6)});let a=(o,c)=>{let l=r.length/9,u=[1e9,1e9,1e9,-1e9,-1e9,-1e9],h=[1e9,1e9,1e9,-1e9,-1e9,-1e9];r.push(0,0,0,0,0,0,0,0,0);for(let p=o;p<c;p++){let x=s[p]*6;for(let m=0;m<3;m++){u[m]=Math.min(u[m],i[x+m]),u[m+3]=Math.max(u[m+3],i[x+m+3]);let g=i[x+m]+i[x+m+3];h[m]=Math.min(h[m],g),h[m+3]=Math.max(h[m+3],g)}}let f=o,d=0;if(c-o<=JL)f=o,d=c-o;else{let p=0;for(let m of[1,2])h[m+3]-h[m]>h[p+3]-h[p]&&(p=m);s.subarray(o,c).sort((m,g)=>i[m*6+p]+i[m*6+p+3]-i[g*6+p]-i[g*6+p+3]||m-g);let x=o+c>>1;f=a(o,x),d=-a(x,c)}return r.splice(l*9,9,...u,f,d,0),l};return t&&a(0,t),this.nodes=Float64Array.from(r),this.boxes=i,this.stack=[],this}getCapsuleTriangles(e,t){let i=this.nodes;if(!i.length)return;let s=e.radius,r=e.start,a=e.end,o=Math.min(r.x,a.x)-s,c=Math.min(r.y,a.y)-s,l=Math.min(r.z,a.z)-s,u=Math.max(r.x,a.x)+s,h=Math.max(r.y,a.y)+s,f=Math.max(r.z,a.z)+s,d=this.boxes,p=this.stack,x=[];for(p.push(0);p.length;){let m=p.pop()*9;if(i[m]>u||i[m+3]<o||i[m+1]>h||i[m+4]<c||i[m+2]>f||i[m+5]<l)continue;let g=i[m+6],v=i[m+7];if(v<0){p.push(g,-v);continue}for(let M=g;M<g+v;M++){let _=this.ids[M],w=_*6;d[w]<=u&&d[w+3]>=o&&d[w+1]<=h&&d[w+4]>=c&&d[w+2]<=f&&d[w+5]>=l&&x.push(_)}}x.sort((m,g)=>m-g);for(let m of x)t.push(this.triangles[m])}blocked(e,t){let i=[];this.getCapsuleTriangles({start:e,end:t,radius:0},i);let s=e.distanceTo(t);return xx.origin.copy(e),xx.direction.subVectors(t,e).normalize(),i.some(r=>xx.intersectTriangle(r.a,r.b,r.c,!1,vS)&&vS.distanceTo(e)<s)}};var ka={};Kn(ka,{best:()=>rm,card:()=>hi,decode:()=>No,drained:()=>Fo,forget:()=>_x,get:()=>Nt,image:()=>$L,more:()=>vx,pic:()=>rr,standIn:()=>yx,stream:()=>gh,unzip:()=>ar});var yS=globalThis.createImageBitmap?.bind(globalThis),im=window.FILES||{},vx=n=>{im={...im,...n}},hi={lean:!!globalThis.matchMedia?.("(pointer:coarse)").matches,lost:!1,spare:!1,gone:n=>hi.lost||n.getContext().isContextLost()},wS=n=>new Promise(e=>setTimeout(e,n));async function Nt(n,e){let t=document.querySelector(`script.pack[data-n="${n}"]`);if(t){let r=atob(t.textContent),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a}let[i,s]=im[n];for(let r=0;;r++)try{let a=await fetch(i);if(!a.ok)throw new Error(i+" "+a.status);if(!e||!a.body)return new Uint8Array(await a.arrayBuffer());let o=[],c=a.body.getReader(),l=0;for(;;){let{done:h,value:f}=await c.read();if(h)break;o.push(f),l+=f.length,e(Math.min(1,l/s))}let u=new Uint8Array(l);l=0;for(let h of o)u.set(h,l),l+=h.length;return u}catch(a){if(r===3)throw a;await wS(500*2**r)}}var rm=n=>Nt(hi.lean&&im[n+"@half"]?n+"@half":n),ar=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function No(n){let e=new Blob([n],{type:"image/avif"});if(yS)try{return await yS(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}let t=new Image;t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}return t}var $L=async n=>No(await Nt(n)),_S=new Map,Tl=null;function SS(){if(!Tl){Tl=document.createElement("canvas"),Tl.width=Tl.height=1;let n=Tl.getContext("2d");n.fillStyle="rgb(128,128,255)",n.fillRect(0,0,1,1)}return Tl}function rr(n,e=!1){let t=_S.get(n);return t||(t=new Ot(e?SS():void 0),t.name=n,t.flipY=!1,n.startsWith("light:")?(t.channel=1,t.generateMipmaps=!1,t.minFilter=qt):t.wrapS=t.wrapT=Ws,e?t.needsUpdate=!0:t.colorSpace=dt,_S.set(n,t)),t}var sm=new Map,ES=new Set,yx=async(n,e)=>{sm.set(n,e.slice());let t=rr(n);t.image=await No(e),t.needsUpdate=!0};function ZL(n,e,t){e.dispose(),e.image=t,e.needsUpdate=!0,n.initTexture(e),t.close?.(),ES.add(e.name)}var Al=null;async function _x(){let n=[...ES];if(!Al){Al=document.createElement("canvas"),Al.width=Al.height=1;let e=Al.getContext("2d");e.fillStyle="#777",e.fillRect(0,0,1,1)}return await Promise.all(n.map(async e=>{let t=rr(e),i=sm.get(e);t.image=i?await No(i):t.colorSpace===dt?Al:SS(),t.needsUpdate=!0})),hi.spare?n.filter(e=>!sm.has(e)&&rr(e).colorSpace===dt):n}async function Fo(n,e=1e4){let t=performance.now()+e,i=n.getContext(),s=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);for(i.flush();s&&performance.now()<t&&!hi.gone(n)&&i.getSyncParameter(s,i.SYNC_STATUS)!==i.SIGNALED;)await wS(20);i.deleteSync(s)}var Mx=0,TS=[],MS=n=>n.width*n.height*4,QL=async()=>{for(;Mx>(hi.lean?12e6:64e6);)await new Promise(n=>TS.push(n))},eD=n=>{Mx-=n;for(let e of TS.splice(0))e()};async function gh(n,e){let t=[],i=0,s=!0,r=()=>{},a=async()=>{for(;i<e.length;){let l=e[i++];try{let u=await rm(l);await QL();let h=await No(u);Mx+=MS(h),t.push([l,h])}catch(u){console.warn("no picture "+l,u)}r()}},c=(async()=>{let l=performance.now();for(;s||t.length;){if(!t.length){await new Promise(f=>r=f);continue}if(await Fo(n,250),await new Promise(f=>{let d=setTimeout(f,200);requestAnimationFrame(()=>{clearTimeout(d),f()})}),hi.gone(n))continue;let u=performance.now(),h=Math.max(4,Math.min(60,(u-l)*.1));l=u;do{let[f,d]=t.shift(),p=MS(d);hi.spare&&sm.has(f)?d.close?.():ZL(n,rr(f),d),eD(p)}while(t.length&&performance.now()-u<h)}})();await Promise.all(Array.from({length:hi.lean?4:6},a)),s=!1,r(),await c}var bh=class n extends Ye{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new ve(t.color):new ve(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Fn,h=new I,f=new I,d=new I,p=new Ee,x=new I(0,0,-1),m=new qe,g=new I,v=new I,M=new qe,_=new Ee,w=new jt(r,a,{samples:l,type:Cn}),y=new At({name:c.name!==void 0?c.name:"unspecified",uniforms:Hp.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});y.uniforms.tDiffuse.value=w.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=_,this.material=y,this.onBeforeRender=function(b,S,L){let R=this.getReflectionCamera(L);if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(L.matrixWorld),p.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),p.extractRotation(L.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(f,x),v.reflect(h).negate(),v.add(f),R.position.copy(g),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(h),R.lookAt(v),R.far=L.far,R.updateMatrixWorld(),R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(R.projectionMatrix),_.multiply(R.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=R.projectionMatrix;R.isOrthographicCamera?(M.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],M.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],M.z=-L.far,M.w=1):(M.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],M.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],M.z=-1,M.w=(1+D.elements[10])/D.elements[14]),m.multiplyScalar(2/m.dot(M)),D.elements[2]=m.x,D.elements[6]=m.y,R.isOrthographicCamera?(D.elements[10]=m.z-o,D.elements[14]=m.w-1):(D.elements[10]=m.z+1-o,D.elements[14]=m.w),i.visible=!1;let P=b.getRenderTarget(),U=b.xr.enabled,z=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(w),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(S,R),b.xr.enabled=U,b.shadowMap.autoUpdate=z,b.setRenderTarget(P);let B=L.viewport;B!==void 0&&b.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),i.material.dispose()},this.getReflectionCamera=function(b){let S=this._reflectionCameras.get(b);return S===void 0&&(S=b.clone(),this._reflectionCameras.set(b,S)),S}}};bh.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Nl={};Kn(Nl,{S:()=>zi,chime:()=>kx,hop:()=>Fx,kit:()=>gD,land:()=>Ux,rest:()=>Eh,setup:()=>zx,sit:()=>Dl,slosh:()=>dm,splash:()=>fm,toggle:()=>wh,treat:()=>Hi,update:()=>Sh,walker:()=>Dx});var DS=["stepsout","stepsrun","stepsgrass","stepsin","stepscab","dooropen","doorshut","slideopen","slideshut","cubicleopen","cubicleshut","liftopen","liftshut","bulbul"],tD=["fountain","leaves","wind","air","ride"],nD={bulbul:4,stepsin:.5,stepsout:.5,stepsrun:.5,stepsgrass:.5,stepscab:.5},Oa=32e3,cm=Math.PI*2,vh=(n,e,t)=>Math.max(e,Math.min(t,n)),Ft=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Fe=null,ko,um,Il,yh,Bi=!1,Uo=null,za={},nn={},or={jets:[],trees:[],hums:[],racks:[],macs:[]},Ex=[],Ba=null,am=null,Rl=0,Ll=1,Tx=0,AS={},RS=new WeakMap,Cl=.5,fi={door:0,dir:0,go:null,want:[],hold:0},om=0;try{Bi=localStorage.getItem("muted")==="1"}catch{}var Ax=n=>{let e=new Float32Array(n);for(let t=0;t<n;t++)e[t]=Math.random()*2-1;return e};function NS(n,e){let t=1-Math.exp(-cm*e/Oa),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]=i;return n}function iD(n,e){let t=1-Math.exp(-cm*e/Oa),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]-=i;return n}function FS(n,e){let t=0;for(let s of n)t+=s*s;let i=e/Math.sqrt(t/n.length||1);for(let s=0;s<n.length;s++)n[s]*=i;return n}function Rx(n,e=.5,t=Oa){let i=Math.floor(e*t),s=n.length-i,r=n.slice(0,s);for(let a=0;a<i;a++){let o=a/i;r[a]=n[a]*Math.sqrt(o)+n[s+a]*Math.sqrt(1-o)}return r}function US(){let n=t=>Math.floor((t+.5)*Oa);return{fan:(t=>[Rx(t()),Rx(t())])(()=>{let t=FS(NS(iD(Ax(n(5)),350),1900),.1);for(let i=0;i<t.length;i++)t[i]+=.018*Math.sin(cm*236*i/Oa)+.01*Math.sin(cm*472*i/Oa);return t}),noise:[Ax(Oa*2)]}}function sD(){Uo??=US();for(let n in Uo){let e=za[n]=Fe.createBuffer(Uo[n].length,Uo[n][0].length,Oa);Uo[n].forEach((t,i)=>e.copyToChannel(t,i))}Uo=null}var Ei=(n,e)=>{let t=Fe.createGain();return t.gain.value=n,e&&t.connect(e),t},hm=(n,e,t,i)=>{let s=Fe.createBiquadFilter();return s.type=n,s.frequency.value=e,s.Q.value=t,i&&s.connect(i),s},Oi=(n,e,t=.12)=>Number.isFinite(e)&&n.setTargetAtTime(e,Fe.currentTime,t);function kS(n,e,t=18e3){let i=Fe.createBufferSource();i.buffer=za[n],i.loop=!0;let s=Fe.createChannelSplitter(2),r=Fe.createChannelMerger(2),a=Ei(0),o=Ei(0),c=hm("lowpass",t,.3,e);return i.connect(s),s.connect(a,0),s.connect(o,1),a.connect(r,0,0),o.connect(r,0,1),r.connect(c),i.start(0,Ft(4)),{speed:i.playbackRate,l:a.gain,r:o.gain,f:c.frequency,set(l,u=l,h=.12){Oi(this.l,l,h),Oi(this.r,u,h)}}}var CS=(n,e=Nt("audio/"+n))=>Promise.resolve(e).then(t=>new Promise((i,s)=>{Fe.decodeAudioData(t.slice().buffer,i,s)?.catch?.(()=>{})})).catch(t=>console.warn("no "+n,t));async function rD(){for(let n of DS)CS(n).then(e=>{e&&(za[n]=e)});for(let n of tD){let e=await CS(n);if(!e)continue;let t=Math.floor(.06*e.sampleRate),i=[0,1].map(r=>Rx(e.getChannelData(Math.min(r,e.numberOfChannels-1)).slice(t,-t),1.5,e.sampleRate)),s=za[n]=Fe.createBuffer(2,i[0].length,e.sampleRate);i.forEach((r,a)=>s.copyToChannel(r,a)),nn[n]=kS(n,n==="air"||n==="ride"?Il:um)}}function aD(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Fe=new n({latencyHint:"interactive"}),sD();let e=Fe.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=8,e.attack.value=.004,e.release.value=.2,e.connect(Fe.destination),ko=Ei(Bi?0:.9,e),nn.outGain=Ei(1,ko),um=hm("lowpass",18e3,.3,nn.outGain),Il=Ei(1,ko);let t=Fe.sampleRate,i=Fe.createBuffer(2,Math.floor(1.5*t),t);for(let r=0;r<2;r++){let a=NS(Ax(i.length),3800);for(let o=0;o<a.length;o++)a[o]*=Math.exp(-o/t*4.6)*Math.min(1,o/200);i.copyToChannel(FS(a,.05),r)}let s=Fe.createConvolver();s.buffer=i,yh=Ei(0),yh.connect(s),s.connect(ko),nn.fan=kS("fan",Il),rD(),nn.hum=Ei(0,Il);for(let[r,a]of[[50,.5],[100,.35],[150,.12],[200,.06]]){let o=Fe.createOscillator();o.frequency.value=r,o.connect(Ei(a,nn.hum)),o.start()}Tx=Fe.currentTime+1.5}var PS=.28,IS=.09,ke={x:0,y:0,z:0,rx:1,ry:0};function Ix(n,e,t,i){let s=n-ke.x,r=e-ke.y,a=t-ke.z,o=Math.hypot(s,r,a),c=1/(1+(o/i)**2)**.75,l=o<.05?0:vh((s*ke.rx+r*ke.ry)/o,-1,1)*Math.min(1,o/1.5)*.85;return[c,l,o]}function Pl(n,e,t=1){let i=0,s=0,r=1e9;for(let o of n){let[c,l,u]=Ix(o[0],o[1],o[2],e),h=c*c;i+=h*(1-l)/2,s+=h*(1+l)/2,u<r&&(r=u)}i=Math.sqrt(i*2),s=Math.sqrt(s*2);let a=t/Math.max(t,i,s);return[i*a,s*a,r]}var Lx=()=>Fe&&Fe.state==="running"&&!Bi;function Qn(n,e,t,i,s=2.5,r=!1,a=.5){if(!Lx())return null;let[o,c,l]=Ix(n,e,t,s);if(Math.abs(t-ke.z)>2.6&&!r&&(o*=.3),o*=i,o<.004)return null;let u=Fe.createStereoPanner?Fe.createStereoPanner():Ei(1);u.pan&&(u.pan.value=c);let h=hm("lowpass",vh(16e3-l*450,1500,16e3),.3,Ei(o,u));return u.connect(r?um:Il),r||u.connect(Ei(a,yh)),h}function Rt(n,e,t,{type:i="bandpass",f:s=1e3,f1:r=s,q:a=1,v:o=.5,att:c=.005,rel:l=t*.6}){let u=Fe.createBufferSource();u.buffer=za.noise;let h=hm(i,s,a,n),f=Ei(0);u.connect(f),f.connect(h),h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(r,e+t),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(o,e+c),f.gain.setValueAtTime(o,Math.max(e+c,e+t-l)),f.gain.exponentialRampToValueAtTime(1e-4,e+t),u.start(e,Ft(1.5)*.6),u.stop(e+t+.02)}function wt(n,e,t,{f:i=440,f1:s=i,v:r=.3,type:a="sine",att:o=.003,hold:c=0}){let l=Fe.createOscillator(),u=Ei(0,n);l.type=a,l.connect(u),l.frequency.setValueAtTime(i,e),s!==i&&l.frequency.exponentialRampToValueAtTime(s,e+t),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+o),c&&u.gain.setValueAtTime(r,e+o+c),u.gain.exponentialRampToValueAtTime(1e-4,e+t),l.start(e),l.stop(e+t+.02)}function $r(n,e,{v:t=1,rate:i=1,skip:s=0,t:r=Fe.currentTime}={}){let a=za[e];if(!a||!n)return null;let o=nD[e],c=Fe.createBufferSource(),l=Ei(0,n),u=a.duration-s;if(o){let h=Math.round(a.duration/o),f=Math.floor(Ft(h));f===AS[e]&&(f=(f+1)%h),AS[e]=f,s=f*o,u=o-.01}return c.buffer=a,c.playbackRate.value=i,c.connect(l),l.gain.setValueAtTime(s&&!o?0:t,r),s&&!o&&l.gain.linearRampToValueAtTime(t,r+.07),c.start(r,s,u),l}function OS(n,e){let t=RS.get(n);t&&Oi(t.gain,0,.04),e&&RS.set(n,e)}var xh=[],Ti=n=>{zi.log[n]=(zi.log[n]||0)+1};function oD(n,e){let t=Fe?Fe.currentTime:0;for(;xh.length&&t-xh[0][0]>.12;)xh.shift();return xh.some(i=>i[3]===e&&Math.hypot(i[1]-n.c[0],i[2]-n.c[1])<2.2)?!0:(xh.push([t,n.c[0],n.c[1],e]),!1)}function wx(n,e){if(oD(n,e))return;let t=n.b[5]-n.b[2],i=t<1.3,s=Qn(n.c[0],n.c[1],n.c[2]+1,i?1.7:n.k==="slide"?1.5:e==="shut"?.8:1.1,2.6);if(!s)return;let r=Fe.currentTime;if(Ti(e),n.k==="slide"){if(i){e==="open"&&wt(s,r,.12,{f:1870,v:.1,hold:.06}),e!=="shut"?(Rt(s,r,.42,{f:900,f1:1500,q:2.5,v:.22,att:.03}),wt(s,r,.42,{f:210,f1:330,v:.05,type:"triangle",att:.04,hold:.2})):wt(s,r,.07,{f:170,f1:90,v:.3});return}if(e==="shut")return;OS(n,$r(s,e==="open"?"slideopen":"slideshut",{v:.42,skip:.42}));return}if(i){e==="open"&&(Rt(s,r,.04,{f:2900,q:3,v:.5}),wt(s,r+.02,.3,{f:640,f1:780,v:.04,type:"triangle",att:.08})),e==="shut"&&(Rt(s,r,.05,{f:2300,q:3,v:.7}),wt(s,r,.35,{f:1240,v:.08}),wt(s,r,.25,{f:2015,v:.05}));return}e!=="close"&&$r(s,(n.stall?"cubicle":"door")+e,{v:e==="open"?.55:.85,rate:Ft(.95,1.05)})}var _h=22.35,cD=15.2;function Sx(n,e){let t=Qn(_h,14.65,n+1.1,.85,3);t&&(Ti("lift "+e),e!=="shut"&&OS(fi,$r(t,e==="open"?"liftopen":"liftshut",{v:.48,skip:.15})))}function lD(n){let e=Qn(_h,14.4,n+2.2,.85,4,!1,.9);if(!e)return;let t=Fe.currentTime;Ti("ding"),[[1318.5,0],[1046.5,.34]].forEach(([i,s])=>{wt(e,t+s,1.3,{f:i,v:.34}),wt(e,t+s,.8,{f:i*2.01,v:.09}),wt(e,t+s,.35,{f:i*3.98,v:.04})})}function uD(n,e){let t=e?Qn(ke.x+ke.rx*.3,ke.y+ke.ry*.3,ke.z,.4):Qn(_h+.85,14.4,n+1.1,.5);if(!t)return;let i=Fe.currentTime;Ti("button"),Rt(t,i,.018,{f:3200,q:2,v:.5}),wt(t,i+.012,.11,{f:988,v:.3,hold:.05})}function hD(n,e,t){let i=Fe.currentTime,s=Ll*.12,r=(e?1:.68)*Ft(.8,1.12),a=Qn(ke.x+ke.rx*s,ke.y+ke.ry*s,t+.9,r*(n==="stone"||n==="grass"?.42:.75),3,n==="stone"||n==="grass",.75);if(Ll=-Ll,!a)return;Ti("step");let o=n==="grass"?"stepsgrass":n==="metal"?"stepscab":n==="tile"?"stepsin":e?"stepsrun":"stepsout";$r(a,o,{v:{stepsin:1,stepsout:1.1,stepsrun:.85,stepsgrass:.6,stepscab:.8}[o],rate:Ft(.94,1.06)*(e&&o!=="stepsrun"?1.12:1)})}function Dx(n,e,t,i,s){let r=s==="out",a=Qn(n,e,t+.1,i?.85:.5,2.2,r,.6);a&&(Ti("walker"),$r(a,r?i?"stepsrun":"stepsout":s,{v:.9,rate:Ft(.92,1.08)}))}function Nx(n,e,t,i,s){for(let r=0;r<t;r++){let a=Ft(380,1500),o=Ft(.03,.11),c=e+.04+i*Math.pow(Math.random(),1.5);wt(n,c,o,{f:a,f1:a*Ft(1.15,1.6),v:s*Ft(.3,1)*(600/(a+300)),att:.004})}}function fm(n){let e=Qn(ke.x,ke.y,ke.z-1.4,1,3,!0);if(!e)return;let t=Fe.currentTime,i=.35+.65*n;Ti("splash"),wt(e,t,.28,{f:120,f1:55,v:.55*n}),Rt(e,t,.38*i+.1,{type:"lowpass",f:1500,f1:260,q:.5,v:.95*i,att:.008}),Rt(e,t+.02,.75*i+.15,{f:3400,f1:1300,q:.6,v:.5*i,att:.03}),Rt(e,t+.16,.55*i+.1,{f:2300,f1:900,q:.7,v:.32*i,att:.09}),Nx(e,t+.05,Math.round(8+22*n),.9*i,.2),Rt(e,t+.42,.8*i,{type:"highpass",f:4200,f1:2600,q:.5,v:.1*i,att:.12})}function dm(n){let e=Ll*.15,t=Qn(ke.x+ke.rx*e,ke.y+ke.ry*e,ke.z-1.4,1,3,!0);if(Ll=-Ll,!t)return;let i=Fe.currentTime,s=(.3+.7*n)*Ft(.8,1.15);Ti("slosh"),Rt(t,i,.3,{type:"lowpass",f:Ft(700,1e3),f1:320,q:.6,v:.42*s,att:.05}),Rt(t,i+.05,.34,{f:Ft(1700,2500),f1:1100,q:.8,v:.17*s,att:.08}),Nx(t,i+.06,3+Math.round(5*n),.3,.12*s)}var Mh="out",Cx=()=>Mh==="out"?"stepsout":Mh==="cab"?"stepscab":"stepsin";function Fx(n){if(n)return dm(.8);let e=Qn(ke.x,ke.y,ke.z-1.4,.4,3,Mh==="out",.5);e&&(Ti("jump"),$r(e,Cx(),{v:.55,rate:1.15}))}function Ux(n){let e=Qn(ke.x,ke.y,ke.z-1.5,.75,3,Mh==="out",.8);if(!e)return;let t=Fe.currentTime;Ti("land"),wt(e,t,.13,{f:105,f1:48,v:.5*n}),$r(e,Cx(),{v:.9+.5*n,rate:.88}),$r(e,Cx(),{v:.6,rate:.95,t:t+.035})}function Dl(n){let e=Qn(ke.x,ke.y,ke.z-.8,.6,3,!1,.4);if(!e)return;let t=Fe.currentTime;Ti("sit"),Rt(e,t,.3,{type:"lowpass",f:n?700:420,f1:n?240:620,q:.5,v:.5,att:.05}),wt(e,t+.05,.16,{f:n?150:190,f1:n?95:240,v:.12,type:"triangle",att:.03}),Rt(e,t+.3,.5,{f:900,f1:600,q:2,v:.09,att:.12})}function kx(){let n=Qn(ke.x,ke.y,ke.z,.3,3,!1,.3);if(!n)return;let e=Fe.currentTime;Ti("login"),[392,587.3,784].forEach((t,i)=>wt(n,e+i*.07,.9,{f:t,v:.16,att:.012}))}var fD=(n,e)=>n?Qn(n[0],n[1],n[2],e,2):Qn(ke.x+ke.rx*.1,ke.y+ke.ry*.1,ke.z-.15,e,2,!1,.25),dD={coin(n,e){Rt(n,e,.018,{f:3200,q:2,v:.5}),wt(n,e+.01,.1,{f:988,v:.25,hold:.05});for(let[t,i]of[[.16,3100],[.21,4150],[.33,2750]])wt(n,e+t,.2,{f:i,v:.13}),wt(n,e+t,.12,{f:i*1.47,v:.07});Rt(n,e+.42,.07,{f:900,q:1,v:.4})},spiral(n,e){Rt(n,e,.55,{f:420,f1:520,q:3,v:.35,att:.05}),wt(n,e,.55,{f:92,f1:98,v:.12,type:"sawtooth",att:.05,hold:.4})},drop(n,e){wt(n,e,.16,{f:130,f1:55,v:.8}),Rt(n,e,.12,{f:620,f1:300,q:.8,v:.9}),Rt(n,e+.13,.08,{f:800,f1:400,q:.8,v:.4}),wt(n,e+.02,.25,{f:310,v:.08,type:"triangle"})},cup(n,e){Rt(n,e,.05,{f:1500,q:1.2,v:.7}),Rt(n,e+.09,.04,{f:1200,q:1.2,v:.35})},pour(n,e,t){wt(n,e,t,{f:112,f1:118,v:.09,type:"sawtooth",att:.1,hold:t-.3}),Rt(n,e+.25,t-.25,{f:900,f1:1900,q:1.3,v:.32,att:.2,rel:.25}),Nx(n,e+.3,Math.round(t*9),t-.5,.05)},refuse(n,e){for(let t of[0,.17])wt(n,e+t,.11,{f:196,v:.16,type:"square",hold:.06})},ready(n,e){wt(n,e,.5,{f:1568,v:.2}),wt(n,e+.14,.6,{f:2093,v:.2})},wrapper(n,e){for(let t=0;t<9;t++)Rt(n,e+t*.035+Ft(.02),Ft(.02,.06),{f:Ft(3200,7500),q:1.4,v:Ft(.15,.5)})},bite(n,e){for(let t=0;t<7;t++)Rt(n,e+Ft(.12),Ft(.015,.04),{f:Ft(900,3400),q:1.8,v:Ft(.4,.9)});for(let t=0;t<5;t++)Rt(n,e+.22+t*.09,.05,{f:Ft(600,1400),q:1.2,v:.18})},cap(n,e){Rt(n,e,.03,{f:2400,q:2,v:.7}),Rt(n,e+.03,.5,{type:"highpass",f:5200,f1:3800,q:.5,v:.3,att:.01})},gulp(n,e){wt(n,e,.1,{f:190,f1:330,v:.4,att:.02}),Rt(n,e+.02,.08,{type:"lowpass",f:700,f1:350,q:.7,v:.35}),wt(n,e+.12,.07,{f:260,f1:160,v:.2,att:.01})}};function Hi(n,e,t){let i=fD(e,n==="pour"?.5:.7);i&&(Ti(n),dD[n](i,Fe.currentTime,t))}function pD(){let n=or.trees.length?or.trees[Math.floor(Ft(or.trees.length))]:null;if(!n)return;let e=Qn(n[0],n[1],n[2],.5,13,!0);e&&$r(e,"bulbul",{v:.3,rate:Ft(.95,1.04)})&&Ti("bird")}function mD(n){let e=n[0];return n==="out"||n==="roof"?{open:1,cut:18e3,wet:0,air:0}:n==="park"?{open:.08,cut:600,wet:.75,air:.4}:n==="tunnel"?{open:.45,cut:3e3,wet:.8,air:.1}:n==="cab"?{open:.03,cut:350,wet:.12,air:.5}:n==="hall"?{open:.32,cut:1500,wet:.5,air:.3}:n==="cantine"||n==="nurse"?{open:.26,cut:1200,wet:.32,air:.35}:e==="s"||n==="lobby"?{open:.07,cut:600,wet:.8,air:.16}:e==="w"?{open:.05,cut:500,wet:.65,air:.3}:n==="deck"?{open:.12,cut:900,wet:.35,air:.35}:{open:.14,cut:900,wet:.3,air:.4}}function Sh(n,e){Mh=e.zone==="out"||e.zone==="roof"?"out":e.cab?"cab":"in";let t=e.cam.position,i=e.cam.matrixWorld.elements;ke.x=t.x,ke.y=-t.z,ke.z=t.y;{let y=Math.hypot(i[0],i[2])||1;ke.rx=i[0]/y,ke.ry=-i[2]/y}let s=Lx();for(let y of Ex){let b=y.d.t,S=Math.sign(b-y.t);s&&(S>0&&y.dir<=0?wx(y.d,"open"):S<0&&y.dir>=0&&wx(y.d,"close"),b===0&&y.t>0&&wx(y.d,"shut")),(S||b===0||b===1)&&(y.dir=b===0||b===1?0:S),y.t=b}let r=e.L,a=Math.sign(r.door-fi.door),o=r.go===null?[...r.q]:[r.go,...r.q];s&&(a>0&&fi.dir<=0?Sx(r.z,"open"):a<0&&fi.dir>=0&&Sx(r.z,"close"),r.door===0&&fi.door>0&&Sx(r.z,"shut"),r.go===null&&fi.go!==null&&lD(r.z),(o.some(y=>!fi.want.includes(y))||r.go===null&&fi.go===null&&r.hold>fi.hold+.01)&&uD(e.pos[2],e.cab||Math.hypot(ke.x-_h,ke.y-14)<3)),fi.dir=r.door===0||r.door===1?0:a||fi.dir,fi.door=r.door,fi.go=r.go,fi.want=o,fi.hold=r.hold;let c=e.pos;if(am){let y=Math.hypot(c[0]-am[0],c[1]-am[1]),b=e.zone==="out"||e.zone==="roof";if(e.wet)Rl=0;else if(y<1.2&&e.ground){Rl+=y,y<5e-4*n*60&&(Rl=.6);let S=y/Math.max(n,.001)>4.4;Rl>(S?1.6:.95)&&(Rl=0,s&&hD(e.cab?"metal":b?e.zone==="out"&&c[2]>.07&&c[2]<.16?"grass":"stone":"tile",S,c[2]))}else y>=1.2&&(Rl=0)}if(am=[...c],om+=n,!s||om<.045)return;n=om,om=0;let l=mD(e.zone),u=l.open,h=l.cut;if(u<1&&c[2]<2){for(let y of Ex)if(y.t>0&&Math.abs(y.d.c[1]-4.33)<.4&&y.d.c[2]<1){let b=y.t/(1+(Math.hypot(ke.x-y.d.c[0],ke.y-y.d.c[1])/2.5)**2);u=Math.max(u,l.open+(.85-l.open)*b),h=Math.max(h,l.cut+9e3*b)}}if(Oi(nn.outGain.gain,u,.18),Oi(um.frequency,h,.18),Oi(yh.gain,l.wet,.2),Cl+=(e.gust-Cl)*(1-Math.exp(-n/.5)),nn.fountain){let y=Pl(or.jets,2.6,1.1),b=Pl(or.jets,7,1.2);nn.fountain.set(y[0]*PS+b[0]*IS,y[1]*PS+b[1]*IS,.15),Oi(nn.fountain.f,vh(14e3-y[2]*450,2500,14e3))}let f=Pl(or.trees,3.4,1.5),d=.22+.95*Cl;nn.leaves?.set(f[0]*d*.35,f[1]*d*.35,.25);let p=vh(ke.z/16,0,1),x=(.1+.34*Cl)*(.55+1.1*p);nn.wind&&(nn.wind.set(x*1.6,x*1.6*(.8+.4*Cl),.4),Oi(nn.wind.f,700+2500*Cl+800*p,.5)),Fe.currentTime>Tx&&(Tx=Fe.currentTime+Ft(7,20),u>.1&&pD());let m=y=>y.filter(b=>Math.abs(b[2]-c[2])<2.4),g=Pl(m(or.racks),1.8,1.5),v=Pl(m(or.hums),1.2,1),M=Pl(m(or.macs),1.1,1.2);nn.fan.set(g[0]*.2+M[0]*.02,g[1]*.2+M[1]*.02),Oi(nn.hum.gain,Math.max(v[0],v[1])*.03),nn.air?.set(l.air*.4,l.air*.4,.3);let _=r.go===null?0:vh(r.v/1.7,0,1),[w]=Ix(_h,cD,r.z+1.2,e.cab?3:2.6);if(nn.ride){let y=_?(.12+.5*_)*w*(e.cab?2.2:1.5):0;nn.ride.set(y,y,.1),Oi(nn.ride.f,e.cab?6e3:420,.1),Oi(nn.ride.speed,.8+.25*_,.1)}}function BS(){Ba&&(Ba.setAttribute("aria-pressed",String(!Bi)),Ba.setAttribute("aria-label",Bi?"Turn the sound on":"Turn the sound off"),Ba.classList.toggle("off",Bi))}var LS=0,lm=!1,Px=()=>Bi||lm||document.hidden;function Ox(){Fe&&(clearTimeout(LS),Px()?(Oi(ko.gain,0,.04),LS=setTimeout(()=>{Px()&&Fe.suspend().catch(()=>{})},300)):(Fe.resume().catch(()=>{}),Oi(ko.gain,.9,.08)))}function wh(){Bi=!Bi;try{localStorage.setItem("muted",Bi?"1":"0")}catch{}!Fe&&!Bi&&Bx(),Ox(),BS()}function Eh(n){lm===n&&(Fe||n)||(lm=n,n||Bx(),Ox())}function Bx(){if(!(Bi||lm)){if(!Fe)try{aD()}catch(n){console.warn("no sound",n),Fe=null;return}Fe&&Fe.state!=="running"&&!document.hidden&&Fe.resume().catch(()=>{})}}function zx(n,e,t){let i=(s,r)=>n.inst.filter(a=>s.test(a[0])).map(a=>[a[2],a[3],a[4]+r]);or={jets:i(/^jet$/,.8),trees:[...i(/^(tree|o_tree|o_weep)$/,2.6),...i(/^palm$/,5)],hums:i(/^(fridge|snackc?|coffee(art)?|water)$/,1),racks:i(/^rack$/,1),macs:i(/^imac$/,1)},Ex=e.map(s=>({d:s,t:s.t,dir:0})),Ba=t,BS(),Ba.onclick=s=>{wh(),s.detail&&Ba.blur()};for(let s of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(s,r=>{!Fe&&(r.target.closest?.("[data-t=look],#look,.dressing #in")||r.code==="KeyC")||r.composedPath().includes(Ba)||Bx()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",Ox),addEventListener("keydown",s=>{s.repeat||s.ctrlKey||s.metaKey||s.altKey||/^(SELECT|INPUT)$/.test(s.target.tagName)||(s.key.toLowerCase()==="m"||s.code==="KeyM"&&s.key.charCodeAt(0)>127)&&wh()}),setTimeout(()=>{Fe||(Uo??=US())},400)}var gD=()=>Fe&&{ctx:Fe,inn:Il,wet:yh,puff:Rt,tone:wt,live:Lx,bufs:za},zi={log:{},get muted(){return Bi},get quiet(){return Px()},get ctx(){return Fe},get master(){return ko},get beds(){return nn},get pieces(){return DS.filter(n=>za[n]).length}};var rv={};Kn(rv,{DROPS:()=>Im,SUND:()=>Kx,WIND:()=>Am,addWater:()=>$x,debug:()=>sv,fountains:()=>Pm,gust:()=>Ul,init:()=>tv,materials:()=>Jx,plants:()=>Qx,rillMat:()=>Cm,splash:()=>Dm,start:()=>nv,tick:()=>iv,time:()=>Ha,wade:()=>Zx,waterAt:()=>qo,waterMat:()=>Rm,windy:()=>ev});var Vo=1/60,Oo=9.81,Fh=innerWidth<800,Kx=new I(-38,44,58).normalize(),Ha={value:0},xm=.86,vm=.51,Am=`
const vec2 WD=vec2(${xm},${vm});
float gustAt(vec2 p,float t){float s=dot(p,WD), c=dot(p,vec2(-WD.y,WD.x)), a=s*.055-t*.36; return smoothstep(-.75,.95,.5*sin(a+.35*sin(c*.045+t*.05))+.3*sin(a*2.3+c*.03+1.7)+.2*sin(a*4.7-c*.06+t*.13+.6));}
`;function Ul(n,e,t=Ha.value){let i=n*xm+e*vm,s=-n*vm+e*xm,r=i*.055-t*.36,a=.5*Math.sin(r+.35*Math.sin(s*.045+t*.05))+.3*Math.sin(r*2.3+s*.03+1.7)+.2*Math.sin(r*4.7-s*.06+t*.13+.6),o=Math.max(0,Math.min(1,(a+.75)/1.7));return o*o*(3-2*o)}var VS=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
`,Gx="vec3(1.35,1.75,2.2)",WS=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,gn,Yx,gm,Fl=!1,zS=0,Th=0,ym=new Rs(-1,1,1,-1,0,1),Vx=new Ye(new Un(2,2));Vx.frustumCulled=!1;var HS=(n,e,t)=>{Vx.material=n,gn.setRenderTarget(e),t&&gn.clear(),gn.render(Vx,ym)},mn=Fh?320:512,Wo=24,cr=Wo/mn,lr={on:{value:0},tex:{value:null},c:{value:new be(1e4,1e4)}},Bo=[],Wx,Dh,Ph,GS,qx,_m,Mm,wm,zo=0,Xx=256,qS=[],bD=[],xD="varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}";function vD(){let n={type:Cn,format:$n,minFilter:qt,magFilter:qt,depthBuffer:!1};Bo=[new jt(mn,mn,n),new jt(mn,mn,n)],Wx=new jt(mn,mn,{depthBuffer:!1,minFilter:pt,magFilter:pt}),Dh=new At({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:null},uK:{value:Wx.texture},uShift:{value:new be}},vertexShader:xD,fragmentShader:`uniform sampler2D uA,uK; uniform vec2 uShift; varying vec2 vU;
   void main(){ivec2 c=ivec2(gl_FragCoord.xy), s=ivec2(uShift); if(texelFetch(uK,c,0).r<.5){gl_FragColor=vec4(0.);return;}
    vec4 a=texelFetch(uA,clamp(c+s,ivec2(0),ivec2(${mn-1})),0); if(any(notEqual(clamp(c+s,ivec2(0),ivec2(${mn-1})),c+s)))a=vec4(0.);
    float sum=0., f=0.; for(int i=0;i<4;i++){ivec2 d=ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0), n=c+d; bool in_=n.x>=0&&n.y>=0&&n.x<${mn}&&n.y<${mn}&&texelFetch(uK,n,0).r>.5; vec4 b=in_?texelFetch(uA,clamp(n+s,ivec2(0),ivec2(${mn-1})),0):a; sum+=b.r; f+=b.b;}   // the edge of the pool throws waves back
    float v=a.g+(sum-4.*a.r)*${(1.1**2/cr**2*Vo).toFixed(4)}; v*=.982; vec2 e=min(vU,1.-vU); v*=mix(.86,1.,smoothstep(0.,.06,min(e.x,e.y)));
    float h=(a.r+v*${Vo.toFixed(6)})*.998; gl_FragColor=vec4(clamp(h,-.25,.25),clamp(v,-4.,4.),min(1.6,mix(a.b,f*.25,.16)*.978),1.);}`});let e=zt.w*zt.h,t=new ut;t.setAttribute("position",new tt(new Float32Array(e*3),3));let i={transparent:!0,depthTest:!1,depthWrite:!1,blending:bl,blendSrc:Da,blendDst:Da,blendEquation:Kr},s="varying vec3 vI; void main(){vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.)discard; float k=(1.-r)*(1.-r), m=k*(1.-4.*r); gl_FragColor=vec4(vI.x*m,vI.y*m,vI.z*k,0.);}";Ph=new At({...i,uniforms:{uP0:{value:null},uP1:{value:null},uV0:{value:null},uJ:{value:zt.J},uC:lr.c},vertexShader:`uniform sampler2D uP0,uP1,uV0,uJ; uniform vec2 uC; varying vec3 vI;
   void main(){ivec2 c=ivec2(gl_VertexID%${zt.w},gl_VertexID/${zt.w}); vec4 a=texelFetch(uP0,c,0), b=texelFetch(uP1,c,0), v=texelFetch(uV0,c,0), j=texelFetch(uJ,c,0); vec2 p=(j.xy+a.xz-uC)/${(Wo/2).toFixed(1)}; vI=vec3(0.); gl_PointSize=1.;
    if(b.w<a.w&&a.y<.25&&max(abs(p.x),abs(p.y))<1.){float e=clamp(length(v.xyz)/5.,.1,1.3)*(v.w>.5?.35:1.); float f=fract(a.w*97.+v.x*31.); vI=vec3(0.,-.62*e/(.6+f),.022*e); gl_PointSize=${(.36/cr).toFixed(2)}*(.45+.75*f); gl_Position=vec4(p,0.,1.);} else gl_Position=vec4(3.,3.,0.,1.);}`,fragmentShader:s}),qx=new $s(t,Ph),qx.frustumCulled=!1;let r=new ut;Mm=new tt(new Float32Array(Xx*3),3),wm=new tt(new Float32Array(Xx*3),3),r.setAttribute("position",Mm),r.setAttribute("aI",wm),GS=new At({...i,uniforms:{uC:lr.c},vertexShader:`attribute vec3 aI; uniform vec2 uC; varying vec3 vI; void main(){vI=aI; gl_PointSize=position.z*${(2/cr).toFixed(2)}; gl_Position=vec4((position.xy-uC)/${(Wo/2).toFixed(1)},0.,1.);}`,fragmentShader:s}),_m=new $s(r,GS),_m.frustumCulled=!1}function Go(n,e,t,i,s,r=0){zo>=Xx||(Mm.setXYZ(zo,n,e,t),wm.setXYZ(zo,i,s,r),zo++)}var yD=new At({side:mt,depthTest:!1,depthWrite:!1,uniforms:{uC:lr.c},vertexShader:`uniform vec2 uC; void main(){vec3 w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=vec4((w.xz-uC)/${(Wo/2).toFixed(1)},0.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),XS=new js,Ah=new I;function _D(){gm.getWorldDirection(Ah);let n=Math.hypot(Ah.x,Ah.z)||1,e=gm.position.x+Ah.x/n*6,t=gm.position.z+Ah.z/n*6,i=lr.c.value;if(Dh.uniforms.uShift.value.set(0,0),Math.hypot(e-i.x,t-i.y)<2.5)return;let s=Math.round(e/cr)*cr,r=Math.round(t/cr)*cr;Dh.uniforms.uShift.value.set(Math.max(-9999,Math.min(9999,Math.round((s-i.x)/cr))),Math.max(-9999,Math.min(9999,Math.round((r-i.y)/cr)))),i.set(s,r),gn.setRenderTarget(Wx),gn.clear(),gn.render(XS,ym)}var Sm=24,jS=()=>({value:Array.from({length:Sm},()=>new qe(0,0,0,0))}),KS=jS(),YS=jS(),Rm,Cm;function Jx(n){let e={uOn:n.on,uM:n.mat,uR:n.tex,uT:Ha,uS:{value:Kx},uSim:lr.tex,uSimOn:lr.on,uC:lr.c},t=i=>new At({uniforms:{...e,uJ:i},vertexShader:"varying vec3 vW; void main(){vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW; uniform float uOn,uT,uSimOn; uniform mat4 uM; uniform sampler2D uR,uSim; uniform vec3 uS; uniform vec2 uC; uniform vec4 uJ[${Sm}];
  ${Am}${VS}
  // slope of the surface: small wind waves, each layer turned and moving on its own. layers that are too fine to see from here become roughness
  vec2 waves(vec2 p,float px,float g0,out float rough){vec2 g=vec2(0.); rough=0.; float k=1.9,a=.052; mat2 m=mat2(.8,.6,-.6,.8); vec2 q=p; mat2 M=mat2(1.); for(int i=0;i<5;i++){float fi=float(i), w=1.-smoothstep(.12,.5,px*k); if(w>0.){vec3 n=nd(q*k+vec2(uT*(.75+.30*fi),uT*.27*(fi+1.))*(mod(fi,2.)<.5?-1.:1.)); g+=(n.yz*M)*a*w;} rough+=a*a*(1.-w*w); q=m*q; M=m*M; k*=2.05; a*=1.02;} float s=.45+.95*g0; rough*=s*s; return g*s;}
  float tile(vec2 p){vec2 f=abs(fract(p*3.3)-.5); float w=fwidth(p.x)*3.3+fwidth(p.y)*3.3; return 1.-smoothstep(.478-w,.478+w,max(f.x,f.y))*clamp(1.-w*2.,0.,1.);}
  float caus(vec2 p){vec2 w=vec2(nd(p*1.7+uT*.2).x,nd(p*1.7-uT*.23+9.).x)*.9; float a=nd(p*3.6+w+uT*.45).x*.7+nd(p*7.1-w).x*.3, b=nd(p*4.3-w-uT*.4+7.).x*.7+nd(p*8.3+w+3.).x*.3; return pow(1.-abs(a-b)*1.5,5.);}
  float wt(vec2 p){vec2 e=abs(p-uC)/${Wo.toFixed(1)}; return uSimOn*smoothstep(.49,.40,max(e.x,e.y));}
  vec4 sim(vec2 p){return texture2D(uSim,(p-uC)/${Wo.toFixed(1)}+.5);}
  void main(){vec3 V=normalize(cameraPosition-vW); float d=length(cameraPosition-vW); vec2 p=vW.xz; float px=d*.0016/max(V.y,.06), g0=gustAt(p,uT), rough; vec2 g=waves(p,px,g0,rough); float foam=0., lens=0.;
   float near=wt(p); if(near>0.){float e=max(${cr.toFixed(4)},px*.7); vec4 s0=sim(p); float a=sim(p+vec2(e,0.)).r,b=sim(p-vec2(e,0.)).r,c=sim(p+vec2(0.,e)).r,f=sim(p-vec2(0.,e)).r; g+=vec2(a-b,c-f)/(2.*e)*near; foam=s0.b*near; lens=(4.*s0.r-a-b-c-f)/(e*e)*near;}
   // fountains outside the square: rings from a formula, uneven like the real ones
   if(near<1.)for(int i=0;i<${Sm};i++){vec4 j=uJ[i]; if(j.w<.01)continue; vec2 o=p-j.xy; float q=length(o); if(q>6.)continue; vec2 n=o/max(q,.001); float u=nd(p*1.9+j.z+uT*.6).x, A=.16*(1.-near)*min(1.,j.w)*exp(-q*.75)*smoothstep(.05,.5,q)*(.3+1.2*u); g+=n*A*(cos(q*17.-uT*13.+j.z+u*5.)+.6*cos(q*9.-uT*8.+u*4.)); foam=max(foam,(1.-near)*min(1.,j.w)*exp(-q*q/(.10+.12*j.w))*.9);}
   vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(V,N),.02), sg=sqrt(rough); vec3 r=reflect(-V,N); r.y=abs(r.y)+sg*.7;
   vec3 c=mix(${Gx},vec3(.13,.36,1.15),pow(clamp(r.y,0.,1.),.6)); if(uOn>.5){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w, k=N.xz*vec2(.20,.42)*(1.+4./(1.+d*.2)); u=clamp(u+k+vec2(0.,sg*.10),.002,.998); c=mix(c,textureLod(uR,u,clamp(sg*18.,0.,3.)).rgb,.86);}
   float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
   // the floor, seen through moving water. waves gather the sunlight into bright lines
   vec3 t=refract(-V,N,.752); float dep=.40/max(-t.y,.2); vec2 fl=p+t.xz*dep; float w=tile(fl); vec3 bed=mix(vec3(.030,.075,.10),mix(vec3(.030,.125,.215),vec3(.048,.170,.275),h1(floor(fl*3.3))),w); bed*=.58+.55*caus(fl)+clamp(lens*.035,-.3,1.3); vec3 ab=exp(-vec3(1.6,.55,.30)*dep*1.35); vec3 deep=bed*ab*1.6+vec3(.006,.030,.055);
   c=mix(deep,c,clamp(F,0.,1.)); vec3 H=normalize(V+uS); float nh=max(dot(N,H),0.), sh=mix(900.,120.,clamp(sg*9.,0.,1.)); c+=vec3(9.,8.3,7.2)*pow(nh,sh)*(.2+F*3.)*2.*sh/900.+vec3(1.,.93,.8)*pow(nh,90.)*.07;
   // foam is made of bubbles: thick foam covers, thin foam breaks up into lace
   if(foam>.01){float b=nd(p*13.+g*.5+uT*.15).x*.55+nd(p*31.-uT*.2).x*.45, m1=smoothstep(b*1.1,b*1.1+.55,min(foam,.95)); c=mix(c,vec3(1.35,1.55,1.70)*(.62+.40*max(0.,dot(N,uS)))*(.72+.5*b),clamp(m1*.85+foam*.16,0.,.84));}
   float fg=smoothstep(150.,560.,d); c=mix(c,${Gx},fg); gl_FragColor=vec4(c,1.);${WS}}`});Rm=t(KS),Cm=t(YS)}function $x(n,e){bD.push(n);let t=n.geometry.attributes.position,i=n.geometry.index,s=new I,r=o=>(s.fromBufferAttribute(t,i?i.getX(o):o).applyMatrix4(n.matrixWorld),[s.x,s.z]);for(let o=0,c=i?i.count:t.count;o<c;o+=3)qS.push([r(o),r(o+1),r(o+2),e]);let a=new Ye(n.geometry,yD);a.matrixAutoUpdate=!1,a.matrix.copy(n.matrixWorld),a.frustumCulled=!1,XS.add(a)}function qo(n,e){for(let[t,i,s,r]of qS){let a=(u,h)=>(h[0]-u[0])*(e-u[1])-(h[1]-u[1])*(n-u[0]),o=a(t,i),c=a(i,s),l=a(s,t);if(o>=0&&c>=0&&l>=0||o<=0&&c<=0&&l<=0)return r}return null}var zt={w:192,h:1,n:0,J:null,K:null},Em=[],Nh=[],jx,Rh;function Pm(n,e,t,i,s,r){let a=e==="rill"?YS:KS;n.slice(0,Sm).forEach((o,c)=>{let l=t+i*((c*.618+.13)%1);a.value[c].set(o[2],-o[3],c*2.1,l),Em.push({x:o[2],z:-o[3],y:o[4],h:l,n:s,nozzle:r,seed:c*2.1+(e==="rill"?50:0)})})}var Im=Fh?450:1300,MD=`
uniform sampler2D uP,uV,uJ,uK; uniform float uT; uniform vec4 uMe; uniform float uDt;
layout(location=0) out highp vec4 oP; layout(location=1) out highp vec4 oV;
${Am}
vec4 rnd(vec2 p,float t){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099)+fract(t*vec4(.731,.417,.913,.559))); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx);}
void main(){ivec2 c=ivec2(gl_FragCoord.xy); vec4 P=texelFetch(uP,c,0), V=texelFetch(uV,c,0), J=texelFetch(uJ,c,0), K=texelFetch(uK,c,0);
 if(J.z<.01){oP=vec4(0.);oV=vec4(0.);return;}
 float dt=uDt, h=J.z; bool mist=K.y>.95, core=K.y<.66; vec4 r=rnd(gl_FragCoord.xy,uT); vec4 r2=rnd(gl_FragCoord.yx+71.,uT*1.37+3.);
 // air: big drops hardly notice it, the closed column shields itself on the way up, mist goes where the wind goes
 float gu=gustAt(J.xy,uT); vec3 air=vec3(WD.x,0.,WD.y)*(.35+2.6*gu)*(.35+.4*clamp(P.y,0.,1.6)); vec3 q=V.xyz-air; float k=mist?2.4:core?(V.y>0.?.018:.10):mix(.07,.17,K.z); V.xyz-=(vec3(0.,${Oo},0.)*(mist?.45:1.)+k*length(q)*q)*dt; vec3 at=P.xyz+V.xyz*dt; float age=P.w+dt;
 // you stand in the way: drops bounce off
 vec2 o=J.xy+at.xz-uMe.xz; float y=K.w+at.y-uMe.y, l=length(o); if(l<.30&&y>0.&&y<1.75&&uMe.w>.5){vec2 n=o/max(l,.01); at.xz+=n*(.31-l); float in_=dot(V.xz,n); V.xz+=n*(max(0.,-in_)*1.4+.5*r.x); V.y*=.55; V.xz+=(r.yz-.5)*.8;}
 bool down=at.y<0.&&V.y<0., gone=mist&&age>.8+1.3*K.z;
 if(!down&&!gone){oP=vec4(at,age);oV=V;return;}
 if(down&&!mist&&V.w<.5&&r.x<.38){   // a drop that lands throws up a few small ones
  float a=6.2832*r.y, s=.15+.75*r.z*r.z, e=min(1.,length(V.xyz)/5.); oV=vec4(cos(a)*s,(.5+1.7*r.w)*e,sin(a)*s,1.); oP=vec4(at.x,.004,at.z,0.); return;}
 // a new drop leaves the nozzle. the pressure is never quite steady, and drops that leave together share the same push
 float v0=sqrt(${(2*Oo).toFixed(2)}*h)*(1.+.035*h), tt=uT-dt*r.w, z=J.w, pu=1.+.055*sin(tt*3.1+z*3.)+.045*sin(tt*7.7+z)+.035*sin(tt*19.+z*5.); vec2 sway=vec2(sin(tt*6.3+z)+.6*sin(tt*13.7+z*2.),cos(tt*5.6+z*2.)+.6*sin(tt*16.1+z))*.0085;
 float a=6.2832*r.x, sp=core?.030*sqrt(-log(max(r.y,.02))):.03+.105*r.y*r.y; float v=v0*pu*(core?mix(.70,1.,pow(r2.x,.55)):mix(.72,1.05,r2.x)); if(mist){v*=.8;sp=.05+.07*r.y;}
 oV=vec4((cos(a)*sp+sway.x)*v0,v,(sin(a)*sp+sway.y)*v0,0.); vec2 at0=vec2(cos(a),sin(a))*r2.y*.016*min(1.,h+.3); oP=vec4(vec3(at0.x,K.x,at0.y)+oV.xyz*dt*r.w,dt*r.w*.5);}`;function wD(){let n=Em.reduce((f,d)=>f+d.n,0);zt.n=n,zt.h=Math.ceil(n/zt.w);let e=zt.w*zt.h,t=new Float32Array(e*4),i=new Float32Array(e*4),s=new Float32Array(e*4),r=new Float32Array(e*4),a=1,o=0,c=()=>(a=a*16807%2147483647)/2147483647;for(let f of Em)for(let d=0;d<f.n;d++,o++){t.set([f.x,f.z,f.h,f.seed],o*4),i.set([f.nozzle,c(),c(),f.y],o*4);let p=Math.sqrt(2*Oo*f.h)*(.7+.3*c()),x=c()*2*p/Oo;s.set([(c()-.5)*.1*x,Math.max(.01,p*x-Oo/2*x*x),(c()-.5)*.1*x,x],o*4),r.set([0,p-Oo*x,0,0],o*4)}let l=f=>{let d=new Ys(f,zt.w,zt.h,$n,Rn);return d.needsUpdate=!0,d};zt.J=l(t),zt.K=l(i);let u={count:2,type:gn.extensions.has("EXT_color_buffer_float")?Rn:Cn,format:$n,minFilter:pt,magFilter:pt,depthBuffer:!1};Nh=[new jt(zt.w,zt.h,u),new jt(zt.w,zt.h,u)],jx=new At({glslVersion:oh,depthTest:!1,depthWrite:!1,uniforms:{uP:{value:l(s)},uV:{value:l(r)},uJ:{value:zt.J},uK:{value:zt.K},uT:{value:0},uDt:{value:Vo},uMe:{value:new qe}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:MD});let h=new fl;h.setAttribute("position",new tt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),h.setIndex([0,1,2,0,2,3]),h.instanceCount=n,Rh=new Ye(h,new At({transparent:!0,depthWrite:!1,side:mt,uniforms:{uP:{value:null},uV:{value:null},uJ:{value:zt.J},uK:{value:zt.K},uLate:{value:0},uS:{value:Kx}},vertexShader:`uniform sampler2D uP,uV,uJ,uK; uniform float uLate; uniform vec3 uS; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){ivec2 c=ivec2(gl_InstanceID%${zt.w},gl_InstanceID/${zt.w}); vec4 P=texelFetch(uP,c,0),V=texelFetch(uV,c,0),J=texelFetch(uJ,c,0),K=texelFetch(uK,c,0); bool mist=K.y>.95, core=K.y<.66, bit=V.w>.5; float h=J.z, age=P.w;
    vec3 rel=P.xyz+V.xyz*uLate; rel.y=max(rel.y,.003); vec3 w=vec3(J.x,K.w,J.y)+rel; vec4 mv=viewMatrix*vec4(w,1.); vec3 vv=(viewMatrix*vec4(V.xyz,0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x);
    float big=min(1.,.30+h*.45), s, len, a; vK=bit?0.:core?1.:mist?2.:0.;
    if(mist){s=(.09+.20*age)*big*(.6+.8*K.z); len=1.; a=.055*smoothstep(0.,.12,age)*(1.-smoothstep(.5,.8+1.3*K.z,age));}
    else if(core&&!bit){float up=clamp(rel.y/h,0.,1.); s=mix(.020,.050,smoothstep(0.,.5,up))*big*(.55+.9*K.z); if(V.y<0.)s*=.72; len=1.+min(sl*.017/s,5.); a=V.y>0.?.62:.50;}
    else {s=(bit?mix(.0035,.008,K.z):mix(.005,.0125,K.z*K.z))*(.55+.45*big); len=1.+min(sl*.010/s,7.); a=.92;}
    float px=-mv.z*.00085; if(s<px){a*=max(.25,s/px); s=px;} a*=smoothstep(.12,.5,-mv.z);
    mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vB=K.z; vA=a; vD=-mv.z; vL=.5+.5*dot(normalize(rel.xz+vec2(.0001)),normalize(uS.xz))*smoothstep(0.,.03,length(rel.xz)); gl_Position=projectionMatrix*mv;}`,fragmentShader:JS})),Rh.frustumCulled=!1,Rh.renderOrder=3,Yx.add(Rh)}var JS=`varying vec2 vU; varying float vA,vK,vB,vD,vL; ${VS}
 void main(){float r=dot(vU,vU); if(r>1.)discard; float a; vec3 c;
  if(vK>1.5){a=vA*(1.-r)*(1.-r); c=vec3(1.5,1.68,1.85);}
  else if(vK>.5){float n=nd(vU*vec2(1.7,2.3)+vB*91.).x; a=vA*smoothstep(1.05,.25,r+(n-.5)*1.1); c=mix(vec3(.60,.80,1.02),vec3(1.95,1.95,1.93),smoothstep(.1,.95,vL*.62+n*.45+vU.y*.08));}
  else {a=vA*smoothstep(1.,.45,r); float g=length(vU-vec2(-.3,.35)); c=mix(vec3(1.25,1.45,1.65),vec3(.50,.72,.95),smoothstep(.75,.0,r)*.75)+vec3(2.6,2.5,2.3)*smoothstep(.42,.05,g);}
  c=mix(c,${Gx},smoothstep(150.,560.,vD)); gl_FragColor=vec4(c,a);${WS}}`,Tm=Fh?900:2200,Lm=Array.from({length:Tm},()=>({t:9,life:0})),Hx=0,Ih,Lh,Ho,$S=new qe(0,-99,0,0);function SD(){let n=new fl;n.setAttribute("position",new tt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),Ih=new os(new Float32Array(Tm*4),4),Lh=new os(new Float32Array(Tm*4),4);for(let e of[Ih,Lh])e.setUsage(ah);n.setAttribute("aP",Ih),n.setAttribute("aV",Lh),n.instanceCount=0,Ho=new Ye(n,new At({transparent:!0,depthWrite:!1,side:mt,vertexShader:`attribute vec4 aP,aV; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec3 vv=(viewMatrix*vec4(aV.xyz,0.)).xyz; float sl=length(vv.xy), s=aP.w, k=floor(aV.w), a=fract(aV.w); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x); float px=-mv.z*.00085; if(s<px){a*=max(.3,s/px);s=px;} a*=k<.5?smoothstep(.10,.55,-mv.z):smoothstep(.45,1.5,-mv.z); float len=k>1.5?1.:1.+min(sl*(k>.5?.016:.012)/s,8.); mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vA=a; vK=k; vB=fract(aP.w*977.); vL=.65; vD=-mv.z; gl_Position=projectionMatrix*mv;}`,fragmentShader:JS})),Ho.frustumCulled=!1,Ho.renderOrder=3,Yx.add(Ho)}var St=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);function bm(n,e,t,i,s,r,a,o,c=0){let l=Lm[Hx];Hx=(Hx+1)%Tm,Object.assign(l,{x:n,y:e,z:t,vx:i,vy:s,vz:r,s:a,kind:o,t:-c,life:o===2?St(.5,1.1):3,wy:qo(n,t)??-.02})}function Dm(n,e,t,i,s=0,r=0){let a=Math.min(1,i/5),o=Math.round((Fh?.45:1)*(60+1150*a)),c=St(6.28),l=.26+.1*a;Go(n,t,.7,-.15*a-.02,-2.2*a,.35+.6*a);for(let u=0;u<10;u++){let h=u*.628+c;Go(n+Math.cos(h)*.5,t+Math.sin(h)*.5,.22,.045*a,.5*a,.5*a)}Ch.push([.17,()=>Go(n,t,.5,.07*a,2.9*a,.6*a)]);for(let u=0;u<o;u++){let h=St(6.283),f=1+.45*Math.cos(h*7+c)+.25*Math.cos(h*12+c*2),d=St(),p=(1.1+4.3*a)*(.22+.78*d*d**.4)*(.6+.4*f),x=(.5+1.5*a)*(.35+.75*St())*(1.1-.35*d),m=l*St(.75,1.2),g=u%2&&d<.8&&a>.12?1:0;bm(n+Math.cos(h)*m,e+.01,t+Math.sin(h)*m,Math.cos(h)*x+s*.35,p*(g?.85:1),Math.sin(h)*x+r*.35,g?St(.005,.018):.0014+.004*Math.random()**2.5,g,St(.1))}for(let u=0;u<o*.22;u++){let h=St(6.283),f=St(.09);bm(n+Math.cos(h)*f,e+.02,t+Math.sin(h)*f,St(-.35,.35)+s*.2,St(1.2,2.2+3*a),St(-.35,.35)+r*.2,u%2?St(.002,.006):St(.012,.034),u%2?0:1,St(.17,.28))}for(let u=0;u<46*a;u++){let h=St(6.283);bm(n+Math.cos(h)*.3,e+.1,t+Math.sin(h)*.3,Math.cos(h)*St(.3,1),St(.8,2.6),Math.sin(h)*St(.3,1),St(.1,.26),2,St(.12))}}var Ch=[],pm=0,mm=1;function Zx(n,e,t,i,s,r){let a=Math.hypot(s,r);if(a<.15)return pm=.3,!1;let o=Math.min(1,a/2.2),c=s/a,l=r/a;for(let f of[-1,1])Go(e+c*.24-l*f*.13,i+l*.24+c*f*.13,.17,0,1.9*o*n*60*.1,.035*o),Go(e-c*.18-l*f*.12,i-l*.18+c*f*.12,.16,0,-1.7*o*n*60*.1,.02*o);if(pm+=a*n,pm<.62)return!1;pm=0,mm=-mm;let u=e+c*.3-l*mm*.13,h=i+l*.3+c*mm*.13;Go(u,h,.24,-.012,-.5*o,.35*o);for(let f=0;f<(Fh?20:48)*o;f++){let d=St(6.283),p=St(.3,1);bm(u+Math.cos(d)*.1,t+.01,h+Math.sin(d)*.1,Math.cos(d)*p*.8+c*p*1.3*o,St(.5,1.9)*o,Math.sin(d)*p*.8+l*p*1.3*o,f%4?St(.0018,.0055):St(.008,.02),f%4?0:1,St(.05))}return!0}function ED(n){for(let e=Ch.length-1;e>=0;e--)(Ch[e][0]-=n)<=0&&(Ch[e][1](),Ch.splice(e,1));for(let e of Lm){if(e.t>=e.life||(e.t+=n,e.t<0))continue;let t=.35+2.6*Ul(e.x,e.z),i=e.kind===2?2.2:e.kind?.05:.11,s=e.vx-xm*t*.6,r=e.vz-vm*t*.6,a=Math.hypot(s,e.vy,r)*i;e.vx-=s*a*n,e.vy-=(Oo*(e.kind===2?.35:1)+e.vy*a)*n,e.vz-=r*a*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<e.wy&&e.vy<0&&(qo(e.x,e.z)!==null&&e.kind!==2&&Go(e.x,e.z,e.kind?.1:.07,0,e.kind?-.45:-.28,e.kind?.16:.05),e.life=0)}}function TD(n){let e=0;for(let t of Lm)t.t>=t.life||t.t<0||(Ih.setXYZW(e,t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n,t.kind===2?t.s*(1+t.t*1.5):t.s),Lh.setXYZW(e,t.vx,t.vy,t.vz,t.kind+(t.kind===2?.12*(1-t.t/t.life):t.kind?.62:.85)),e++);Ho.geometry.instanceCount=e,Ho.visible=e>0,e&&(Ih.needsUpdate=Lh.needsUpdate=!0)}var ZS={palm:[6.6,.34,.34,.3,0,2],tree:[2.9,.085,.85,.055,.34,0],o_tree:[6.2,.2,.46,.15,.36,0],o_weep:[5.6,.17,.42,.13,.2,1],o_orch:[2.8,.08,.8,.06,.34,0],o_shrub:[.75,.035,1.3,.02,.3,0],o_bush:[.95,.03,1.2,.018,.28,0],o_bushf:[.8,.03,1.2,.018,.28,0],o_bushg:[1.5,.05,1,.025,.28,0],o_thuja:[1,.035,1.5,.01,.16,0]},Qx=Object.keys(ZS),AD=`${Am}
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
}`;function RD(n){let e=n.index,t=n.attributes.position,i=t.count,s=new Int32Array(i).map((c,l)=>l),r=c=>{for(;s[c]!==c;)c=s[c]=s[s[c]];return c};for(let c=0;c<e.count;c+=3){let l=r(e.getX(c));s[r(e.getX(c+1))]=l,s[r(e.getX(c+2))]=l}let a=new Float32Array(i*4),o=new Float32Array(i*4);for(let c=0;c<i;c++){let l=r(c)*4;a[l]+=t.getX(c),a[l+1]+=t.getY(c),a[l+2]+=t.getZ(c),a[l+3]++}for(let c=0;c<i;c++){let l=r(c)*4,u=a[l+3],h=Math.sin((a[l]*12.99+a[l+1]*78.23+a[l+2]*37.72)/u)*43758.5;o.set([a[l]/u,a[l+1]/u,a[l+2]/u,h-Math.floor(h)],c*4)}n.setAttribute("aCard",new tt(o,4))}function ev(n,e){let t=ZS[e.replace("~lo","")];if(!t)return;let i=n.material,s=i.clone(),r=i.onBeforeCompile,a=i.customProgramCacheKey(),o=t[5]!==2&&/^img:o_(leaf|shade|weep|flora)/.test(i.name);o&&RD(n.geometry),o&&(s.defines={...s.defines,USE_CARD:""});let c={value:new qe(...t)},l={value:new be(t[4],t[5])};s.onBeforeCompile=(u,h)=>{r.call(s,u,h),Object.assign(u.uniforms,{uT:Ha,uTree:c,uLeaf:l}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+AD).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 swayed=position; sway(swayed,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=swayed;")},s.customProgramCacheKey=()=>a+"wind"+(o?1:0),n.material=s}function tv(n,e,t){gn=n,Yx=e,gm=t}function nv(){if(SD(),Fl=Em.length>0&&(gn.extensions.has("EXT_color_buffer_float")||gn.extensions.has("EXT_color_buffer_half_float")),Fl&&(wD(),vD(),lr.on.value=1),Ha.value=1,Fl)for(let n=0;n<70;n++)QS()}function QS(){let n=gn.autoClear,e=gn.getRenderTarget();if(gn.autoClear=!1,Ha.value=(Ha.value+Vo)%7200,Fl){let t=jx.uniforms,[i,s]=Nh;t.uT.value=Ha.value,t.uMe.value.copy($S),HS(jx,s),Ph.uniforms.uP0.value=t.uP.value,Ph.uniforms.uV0.value=t.uV.value,t.uP.value=s.textures[0],t.uV.value=s.textures[1],Ph.uniforms.uP1.value=s.textures[0],Nh=[s,i],_D(),Dh.uniforms.uA.value=Bo[0].texture,HS(Dh,Bo[1]),Bo.reverse(),gn.setRenderTarget(Bo[0]),gn.render(qx,ym),zo&&(_m.geometry.setDrawRange(0,zo),Mm.needsUpdate=wm.needsUpdate=!0,gn.render(_m,ym))}zo=0,ED(Vo),gn.setRenderTarget(e),gn.autoClear=n}function iv(n,e,t,i){let s=Math.min(.07,Math.max(0,n-zS));zS=n,$S.set(e,t,i,1),Th+=s;let r=0;for(;Th>=Vo&&r++<5;)Th-=Vo,QS();if(Fl){lr.tex.value=Bo[0].texture;let a=Rh.material.uniforms;a.uP.value=Nh[0].textures[0],a.uV.value=Nh[0].textures[1],a.uLate.value=Th}Ho&&TD(Th)}var sv={get ok(){return Fl},get drops(){return zt.n},get bits(){return Lm.filter(n=>n.t<n.life).length},read(){let n=new Float32Array(mn*mn*4),e=new Uint16Array(mn*mn*4);gn.readRenderTargetPixels(Bo[0],0,0,mn,mn,e);for(let t=0;t<e.length;t++)n[t]=ju.fromHalfFloat(e[t]);return n},SIM:mn,SIZE:Wo,centre:lr.c.value};var uv={};Kn(uv,{again:()=>lv,debug:()=>ID,init:()=>av,paint:()=>ov,reach:()=>km,show:()=>cv});var ur=48,CD=640,Nm={x0:-8.5,x1:48.5,y0:-4,y1:22},iE=[0,2.75,5.3,8.55,11.8,-3.5],Va=new Map,Ga=new Rs,Um="#24303a",PD=new Bt({color:Um,side:fn,toneMapped:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-400}),Ai=null,sE,jo,rE=[0,0,0],Fm=0,Xo=0,eE="",tE=0;function av(n){Ai=n,jo=Ai.canvas,sE=jo.getContext("2d")}var aE=n=>{let e=0;return n<-1.2?5:(iE.forEach((t,i)=>{i<5&&n>t-1.2&&(e=i)}),e)};function nE(n,e,t,i,s,r,a,o,c){let{R:l,sc:u}=Ai,h=l.getDrawingBufferSize(new be),f=l.getPixelRatio(),d=Math.min((i-e)/(s-t)*CD*(c?1.1:1),h.x),p=Math.floor(Math.min(d,h.y*(i-e)/(s-t))),x=Math.floor(p*(s-t)/(i-e));Object.assign(Ga,{left:-(i-e)/2,right:(i-e)/2,top:(s-t)/2,bottom:-(s-t)/2,near:a,far:o}),Ga.position.set((e+i)/2,r,-(t+s)/2),Ga.rotation.set(-Math.PI/2,0,0),Ga.updateProjectionMatrix(),Ga.updateMatrixWorld();let{near:m,far:g}=u.fog,v=l.toneMappingExposure,M=Ai.U.on.value,_=l.autoClear,w=l.getClearColor(new ve),y=Ai.sky;u.fog.near=1e7,u.fog.far=2e7,Ai.U.on.value=0,y.visible=!1,l.toneMappingExposure=c?1.25:.8,l.setClearColor(Um),Ai.lod(!1,Ga),l.setViewport(0,0,p/f,x/f),l.setScissor(0,0,p/f,x/f),l.setScissorTest(!0),l.clear(),l.autoClear=!1,l.render(u,Ga),c&&(u.overrideMaterial=PD,l.render(u,Ga),u.overrideMaterial=null);let b=document.createElement("canvas"),S=b.getContext("2d");b.width=p,b.height=x,S.fillStyle=Um,S.fillRect(0,0,p,x);let L=l.getContext(),R=L.createBuffer(),N=p*4;L.bindBuffer(L.PIXEL_PACK_BUFFER,R),L.bufferData(L.PIXEL_PACK_BUFFER,N*x,L.STREAM_READ),L.readPixels(0,0,p,x,L.RGBA,L.UNSIGNED_BYTE,0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),Fo(l).then(()=>{if(hi.gone(l))return Va.delete(n);let D=new Uint8Array(N*x),P=S.createImageData(p,x);L.bindBuffer(L.PIXEL_PACK_BUFFER,R),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,D),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(R);for(let U=0;U<x;U++)P.data.set(D.subarray((x-1-U)*N,(x-U)*N),U*N);for(let U=3;U<N*x;U+=4)P.data[U]=255;S.putImageData(P,0,0)}),l.setScissorTest(!1),l.setViewport(0,0,h.x/f,h.y/f),l.autoClear=_,l.setClearColor(w),l.toneMappingExposure=v,y.visible=!0,Ai.U.on.value=M,u.fog.near=m,u.fog.far=g,Va.set(n,{c:b,x0:e,y0:t,x1:i,y1:s})}function ov(){if(!Ai)return;let[n,e,t]=rE,i=Ai.outside();if(Fm--,!i){let c=aE(t),l="f"+c;Va.has(l)||(nE(l,Nm.x0,Nm.y0,Nm.x1,Nm.y1,iE[c]+2.15,.01,c===1?5.2:2.6,!0),Fm=20);return}let s=null,r=46,a=Math.floor(n/ur),o=Math.floor(e/ur);for(let c=a-1;c<=a+1;c++)for(let l=o-1;l<=o+1;l++){if(Va.has(c+","+l))continue;let u=Math.hypot(Math.max(c*ur-n,0,n-(c+1)*ur),Math.max(l*ur-e,0,e-(l+1)*ur));u<r&&(r=u,s=[c,l])}s&&(r===0||Fm<=0)&&(nE(s.join(),s[0]*ur,s[1]*ur,(s[0]+1)*ur,(s[1]+1)*ur,95,1,130,!1),Fm=8)}function cv(n,e,t,i){rE=[n,e,t];let s=performance.now();if(!Ai||s-tE<30)return;tE=s;let r=Ai.outside(),a=aE(t),o=jo.clientWidth;if(!o)return;let c=Math.min(devicePixelRatio||1,2),l=Math.round(o*c);jo.width!==l&&(jo.width=jo.height=l);let u=r?27:10.5;Xo=Xo?Xo+(u-Xo)*.12:u;let h=l/2/Xo,f=sE;f.setTransform(1,0,0,1,0,0),f.fillStyle=Um,f.fillRect(0,0,l,l),f.imageSmoothingQuality="high",f.translate(l/2,l/2),f.rotate(i),f.scale(h,h);let d=_=>f.drawImage(_.c,_.x0-n,-(_.y1-e),_.x1-_.x0+.05,_.y1-_.y0+.05),p=Xo*1.02;for(let[_,w]of Va)_[0]!=="f"&&w.x1>n-p&&w.x0<n+p&&w.y1>e-p&&w.y0<e+p&&d(w);if(!r){f.fillStyle="rgba(20,28,36,.62)",f.fillRect(-p*2,-p*2,p*4,p*4);let _=Va.get("f"+a);_&&d(_)}for(let[_,w,y,b]of Ai.dots?.()??[])Math.hypot(_-n,w-e)>km()||(f.globalAlpha=Math.abs(y-t)>2.2?.4:1,f.beginPath(),f.arc(_-n,e-w,4.2*l/132/h,0,7),f.fillStyle=b,f.fill(),f.lineWidth=1.6*l/132/h,f.strokeStyle="#fff",f.stroke());f.globalAlpha=1,f.setTransform(1,0,0,1,l/2,l/2);let x=l/132,m=i+Math.PI/2-.119,g=l/2-9*x;f.fillStyle="#fff",f.font=`700 ${10.5*x}px system-ui,sans-serif`,f.textAlign="center",f.textBaseline="middle",f.lineWidth=3*x,f.strokeStyle="rgba(16,24,32,.75)",f.strokeText("N",Math.sin(m)*g,-Math.cos(m)*g),f.fillText("N",Math.sin(m)*g,-Math.cos(m)*g);let v=f.createRadialGradient(0,0,0,0,0,34*x);v.addColorStop(0,"rgba(255,255,255,.75)"),v.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=v,f.beginPath(),f.moveTo(0,0),f.arc(0,0,34*x,-Math.PI/2-.62,-Math.PI/2+.62),f.fill(),f.beginPath(),f.arc(0,0,5.2*x,0,7),f.fillStyle="#e5482d",f.fill(),f.lineWidth=2*x,f.strokeStyle="#fff",f.stroke();let M="Map. You are "+(r&&t<2?"outside":"on: "+Ai.level(t));M!==eE&&(eE=M,jo.setAttribute("aria-label",M))}var km=()=>Xo*.94;function lv(){Va.clear()}var ID={tiles:Va};var xv={};Kn(xv,{init:()=>gv,show:()=>bv});var Gi={tops:[{id:"tee",name:"T-shirt",src:"male_casualsuit04",print:1,colour:"#26282c"},{id:"fit",on:"f",name:"Fitted T-shirt",src:"female_casualsuit01",print:1,colour:"#c9d6cf"},{id:"long",name:"Long sleeves",src:"male_casualsuit02",print:1,colour:"#3f6b57"},{id:"hoodie",back:1,name:"Staff hoodie",src:"male_casualsuit02",own:1,colour0:"#26282c"},{id:"check",name:"Check shirt",src:"male_casualsuit03",own:1,gray:"dye"},{id:"blouse",on:"f",name:"Blouse",src:"female_elegantsuit01",colour:"#e8e2d4"},{id:"field",name:"Field jacket",src:"male_casualsuit05",own:1,gray:"solid"},{id:"suit",name:"Suit jacket",src:"male_elegantsuit01",own:1,gray:"solid",key:1},{id:"dinner",name:"Dinner jacket",src:"toigo_suit_with_dinner_jacket",own:1,gray:"solid",key:1},{id:"double",on:"f",name:"Double breasted",src:"toigo_female_double-breasted_suit",own:1,gray:"solid",key:1},{id:"blazer",on:"f",name:"Fitted blazer",src:"toigo_female_suit",own:1,gray:"solid",key:1},{id:"shirt",name:"Shirt and jeans",src:"male_casualsuit01",own:1,gray:"dye",whole:1},{id:"overall",name:"Overalls",src:"male_worksuit01",own:1,gray:"dye",whole:1},{id:"robe",on:"f",name:"Robe",src:"mindfront_kimono",own:1,gray:"dye",whole:1},{id:"dress",on:"f",name:"Long dress",src:"aethelraed_flapper_dress",own:1,gray:"solid",whole:1},{id:"midi",on:"f",name:"Midi dress",src:"toigo_halter_dress_midi",own:1,gray:"solid",whole:1}],legs:[{id:"jeans",name:"Jeans",src:"male_casualsuit04",own:1,gray:"dye"},{id:"leggings",name:"Leggings",src:"female_sportsuit01",colour:"#2e3138"},{id:"pleat",name:"Suit trousers",src:"male_elegantsuit01",own:1,gray:"solid"},{id:"skirt",on:"f",name:"Skirt",src:"female_elegantsuit01",own:1,gray:"solid"},{id:"pencil",on:"f",name:"Pencil skirt",src:"toigo_female_suit",own:1,gray:"solid"}],shoes:[{id:"s1",name:"Brown leather shoes",src:"shoes01",own:1},{id:"s2",name:"Camouflage trainers",src:"shoes02",own:1},{id:"s3",name:"Black shoes",src:"shoes03",own:1},{id:"s4",name:"Black shoes with socks",src:"shoes04",own:1},{id:"s5",name:"Striped trainers",src:"shoes05",own:1},{id:"s6",name:"Blue trainers",src:"shoes06",own:1}],hair:[{id:"bald",name:"No hair",src:""},{id:"crop",on:"m",name:"Cropped",src:"short04"},{id:"short",on:"m",name:"Short",src:"short01"},{id:"fringe",on:"m",name:"Short fringe",src:"short02"},{id:"swept",name:"Swept",src:"short03"},{id:"slick",on:"m",name:"Slicked back",src:"culturalibre_hair_02"},{id:"tousled",on:"m",name:"Tousled",src:"culturalibre_hair_05"},{id:"afro",name:"Afro",src:"afro01"},{id:"bob",on:"f",name:"Bob",src:"bob02"},{id:"layers",on:"f",name:"Layered bob",src:"bob01"},{id:"blunt",on:"f",name:"Blunt bob",src:"toigo_blunt_bob"},{id:"bangs",on:"f",name:"Bob with fringe",src:"toigo_blunt_bob_with_bangs"},{id:"angled",on:"f",name:"Angled bob",src:"toigo_inverted_bob"},{id:"curl",on:"f",name:"Curled bob",src:"toigo_curled_under_bob_with_bangs"},{id:"pony",on:"f",back:1,name:"Ponytail",src:"ponytail01"},{id:"braid",on:"f",back:1,name:"Braid",src:"braid01"},{id:"twin",on:"f",back:1,name:"Two braids",src:"elvs_double_mh_braid"},{id:"crown",on:"f",back:1,name:"Braided bun",src:"elvs_reverse_french_braid_bun"},{id:"bun",on:"f",back:1,name:"Low bun",src:"rehmanpolanski_hair_bun_brown"},{id:"wavy",on:"f",name:"Long",src:"long01"},{id:"sleek",on:"f",name:"Long and straight",src:"culturalibre_hair_01"}],eyes:[{id:"darkbrown",name:"Dark brown",src:"darkbrown"},{id:"blackbrown",name:"Black brown",src:"blackbrown"},{id:"brown",name:"Brown",src:"brown"},{id:"brownlight",name:"Light brown",src:"brownlight"},{id:"green",name:"Green",src:"green"},{id:"bluegreen",name:"Blue green",src:"bluegreen"},{id:"grey",name:"Grey",src:"grey"},{id:"lightblue",name:"Light blue",src:"lightblue"},{id:"blue",name:"Blue",src:"blue"},{id:"deepblue",name:"Violet",src:"deepblue"},{id:"ice",name:"Pale green",src:"ice"}],colours:{cloth:["#f2f2ee","#c9c1b2","#8d9196","#26282c","#7c1f2b","#c0392f","#d8712f","#d8a13c","#a3de83","#3f6b57","#4f9a94","#7fb2d6","#33507a","#1d2747","#6a4a86","#d79aa8","#7b4a3a"],hair:["#1c1614","#2a2220","#3a2419","#5b3a26","#8a6844","#c49a5c","#e4cf9c","#a4553a","#77716c","#d6d3ce","#33507a","#4f9a94","#6a4a86","#c04f7a"],skin:["#eac3aa","#ddae8c","#c99672","#b97f58","#95603f","#74462d","#55321f","#3b241a"]},cast:[{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"fringe",eyes:"brown",topc:"#26282c",hairc:"#2a2220",beard:.5,print:1},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"sleek",eyes:"brownlight",topc:"#7b4a57",legsc:"#8b8782",hairc:"#3a2419"},{sex:"m",top:"tee",legs:"jeans",shoes:"s3",hair:"short",eyes:"darkbrown",topc:"#d8a13c",hairc:"#1c1614",beard:.35},{sex:"f",top:"fit",legs:"jeans",shoes:"s4",hair:"pony",eyes:"green",topc:"#c9d6cf",hairc:"#4a3022"},{sex:"m",top:"tee",legs:"jeans",shoes:"s2",hair:"tousled",eyes:"darkbrown",topc:"#e6e3dc",hairc:"#2a2220",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"afro",eyes:"darkbrown",topc:"#e8e2d4",legsc:"#3a3d44",hairc:"#241a17"},{sex:"m",top:"shirt",legs:"jeans",shoes:"s5",hair:"crop",eyes:"brownlight",hairc:"#8a6844",beard:.3},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"crown",eyes:"darkbrown",topc:"#cfc4b0",legsc:"#2e3138",hairc:"#241a17",glasses:1},{sex:"m",top:"check",legs:"jeans",shoes:"s1",hair:"crop",eyes:"darkbrown",hairc:"#2a2220",beard:.75},{sex:"f",top:"blazer",legs:"pencil",shoes:"s6",hair:"wavy",eyes:"brown",hairc:"#3a2419"},{sex:"m",top:"suit",legs:"pleat",shoes:"s3",hair:"slick",eyes:"brown",hairc:"#77716c",beard:.4},{sex:"f",top:"fit",legs:"jeans",shoes:"s2",hair:"braid",eyes:"darkbrown",topc:"#b5483f",hairc:"#201715"},{sex:"m",top:"field",legs:"jeans",shoes:"s4",hair:"short",eyes:"darkbrown",hairc:"#1d1614"},{sex:"f",top:"fit",legs:"jeans",shoes:"s5",hair:"bob",eyes:"blue",topc:"#33507a",legsc:"#4a4a50",hairc:"#a4553a"},{sex:"m",top:"overall",legs:"jeans",shoes:"s3",hair:"fringe",eyes:"brown",hairc:"#4a423d",beard:.9},{sex:"f",top:"long",legs:"jeans",shoes:"s6",hair:"angled",eyes:"darkbrown",topc:"#3c5a52",legsc:"#c9c1b2",hairc:"#2a2220"},{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"crop",eyes:"blue",topc:"#3f6b57",hairc:"#4b3527",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"bun",eyes:"darkbrown",topc:"#4f9a94",hairc:"#1f1715"},{sex:"m",top:"tee",legs:"jeans",shoes:"s4",hair:"tousled",eyes:"darkbrown",topc:"#8f3f3a",hairc:"#1d1a1a"},{sex:"f",top:"fit",legs:"jeans",shoes:"s1",hair:"bangs",eyes:"darkbrown",topc:"#e0c9c9",hairc:"#1e1a1c"}]};var hv=Gi.cast.length,Om=n=>`hsl(${30+Math.round(n*111)%300} 72% 46%)`,DD=["top","legs","shoes","hair"],ND=["topc","legsc","shoesc","hairc","skin"],FD={top:"tops",legs:"legs",shoes:"shoes",hair:"hair",eyes:"eyes"},UD={top:"tee",legs:"jeans",shoes:"s1",hair:"crop"},kD=["eyes","beard","glasses","print"],fv=n=>Gi[FD[n]],Qr=(n,e)=>fv(n).find(t=>t.id===e);function Wa(n){if(!n||typeof n!="object")return null;let e={};for(let t of DD)Qr(t,n[t])&&(e[t]=n[t]);for(let t of ND)typeof n[t]=="string"&&/^#[0-9a-f]{6}$/i.test(n[t])&&(e[t]=n[t].toLowerCase());return Object.keys(e).length?e:null}var Ko=(n,e)=>{let t=Gi.cast[n]??Gi.cast[0],i={...UD,...e??t};for(let s of kD)i[s]=t[s];return i},Zr={wide:10,w:144,h:160,parts:["cast","tops","legs","shoes","hair"]},oE=(n,e)=>{for(let t of Zr.parts){if(t===n)return[e%Zr.wide,Math.floor(e/Zr.wide)];e+=Gi[t].length}},dv=Zr.parts.reduce((n,e)=>n+Gi[e].length,0);var pv={school:{at:[22,-3],say:"The school is this way",here:[[-20,-66],[60,-66],[60,30],[-20,30]]},dorms:{at:[165,-345],say:"The student residence is this way",here:[[103,-226],[103,-218],[116,-212],[172,-216],[228,-223],[213,-326],[250,-337],[241,-396],[213,-390],[192,-558],[76,-540],[97,-459],[114,-337],[119,-284]]}},cE=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[a,o]=t[s],[c,l]=t[r];o>e!=l>e&&n<(c-a)*(e-o)/(l-o)+a&&(i=!i)}return i},OD=matchMedia("(prefers-reduced-motion: reduce)"),kl=n=>Math.atan2(Math.sin(n),Math.cos(n)),Oh=n=>(kl(n)*180/Math.PI).toFixed(1),Hm=(n,e)=>{n.was!==e&&n.setAttribute("transform",n.was=e)},zm,uE,hE,fE,mv={},Uh="",Yo=0,lE=0,Bm=new Map;function gv(n,e={}){zm=n,mv=e,uE=n.querySelector(".pin"),hE=n.querySelector(".icon"),fE=n.querySelector(".others")}var BD=.245,zD=.085,HD=.14,GD=[.15,.2],VD=[.3,.38];function WD(n){n.sort((r,a)=>r.dir-a.dir);let e=0,t=-1;n.forEach((r,a)=>{let o=n[(a||n.length)-1],c=a?r.dir-o.dir:r.dir-o.dir+Math.PI*2;c>t&&(t=c,e=a)});let i=[],s=null;for(let r=0;r<n.length;r++){let a=n[(e+r)%n.length],o=s?.at(-1),c=o&&kh.get(a.id)!==void 0&&kh.get(a.id)===kh.get(o.id)?1:0;s&&kl(a.dir-o.dir)<GD[c]&&kl(a.dir-s[0].dir)<VD[c]?s.push(a):i.push(s=[a])}return kh.clear(),i.map(r=>{let a=Math.min(...r.map(o=>o.id));for(let o of r)kh.set(o.id,a);return{key:a,n:r.length,look:r[0].look,true:Math.atan2(r.reduce((o,c)=>o+Math.sin(c.dir),0),r.reduce((o,c)=>o+Math.cos(c.dir),0))}})}var kh=new Map;function qD(){let n=document.createElementNS("http://www.w3.org/2000/svg","g");return n.innerHTML='<g class="size"><path stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><text text-anchor="middle" dy=".36em" fill="#fff"/></g>',fE.append(n),{g:n,path:n.querySelector("path"),text:n.querySelector("text"),side:0,at:null,was:""}}function XD(n,e,t,i){let s=mv.reach?.()??0,r={1:[],[-1]:[]},a=[],o=new Set;for(let c of mv.people?.()??[]){let l=c.now.x-n,u=c.now.y-e;Math.hypot(l,u)>s&&a.push({id:c.id,look:c.look,dir:Math.atan2(l,u)})}for(let c of WD(a)){let l=Bm.get(c.key);l||Bm.set(c.key,l=qD()),o.add(c.key),l.true=c.true,l.half=c.n>1?HD:zD;let u=c.n+"|"+c.look;if(l.was!==u){l.was=u;let f=c.n>1;l.path.setAttribute("d",f?"M0-16.5 7.2-5.4A9 9 0 1 1-7.2-5.4Z":"M0-12 4.9-3.5A6 6 0 1 1-4.9-3.5Z"),l.path.setAttribute("fill",f?"#16201b":Om(c.look)),l.text.textContent=f?c.n:"",l.g.dataset.n=c.n}let h=kl(l.true-Yo);(!l.side||Math.abs(h)>.43)&&(l.side=h<0?-1:1),l.off=h*l.side,r[l.side].push(l)}for(let[c,l]of Bm)o.has(c)||(l.g.remove(),Bm.delete(c));for(let c of[1,-1]){let l=BD;for(let u of r[c].sort((h,f)=>h.off-f.off)){let h=Math.max(u.off,l+u.half),f=Yo+h*c;l=h+u.half,u.at=u.at===null?f:u.at+kl(f-u.at)*i,Hm(u.g,`rotate(${Oh(u.at+t)}) translate(0 -70) rotate(${Oh(u.true-u.at)})`),Hm(u.text,`rotate(${Oh(-u.true-t)})`)}}}function bv(n,e,t){if(!zm)return;let i=performance.now(),s=Math.min(.1,(i-lE)/1e3);lE=i;let r=cE(n,e,pv.school.here)?"dorms":cE(n,e,pv.dorms.here)?"school":Uh||"school",a=pv[r],o=Math.atan2(a.at[0]-n,a.at[1]-e),c=!Uh,l=OD.matches?1:1-Math.exp(-s*7);r!==Uh&&(Uh=r,zm.dataset.to=Uh,zm.setAttribute("aria-label",a.say)),Yo=c?o:Yo+kl(o-Yo)*l,Hm(uE,`rotate(${Oh(Yo+t)}) translate(0 -64)`),Hm(hE,`rotate(${Oh(-Yo-t)})`),XD(n,e,t,l)}var yg={};Kn(yg,{call:()=>Xy,chat:()=>Ky,debug:()=>YN,door:()=>jy,dots:()=>t_,enter:()=>Qy,init:()=>Yy,live:()=>ds,near:()=>gg,net:()=>sf,people:()=>mg,preview:()=>Jy,self:()=>$y,sits:()=>xg,some:()=>bg,update:()=>oc,wear:()=>Zy});var Ol=17,yv=22,jD=15,Jo=(n=0,e=0,t=0)=>new I(n,e,t),_v=(n,e,t)=>Math.max(e,Math.min(t,n)),KD=(n,e,t)=>{let i=_v((t-n)/(e-n),0,1);return i*i*(3-2*i)},vv=(n,e)=>Jo(n[e*3],n[e*3+1],n[e*3+2]),yE=[[.027,.054,.088],[.022,.043,.078],[.024,.048,.086],[.022,.045,.08],[.019,.036,.066]],dE=.007;function _E(n,e){if(n.rig)return n.rig;let{src:t,idx:i,si:s,sw:r,h:a}=n,o=new Map,c=new Set;for(let M=0;M<a.skin;M++)for(let _=0;_<4;_++)s[M*4+_]===Ol&&r[M*4+_]>127&&(o.set(M,new Set),r[M*4+_]>250&&c.add(M));for(let M=0;M<a.lod[0];M+=3){let _=[t[i[M]],t[i[M+1]],t[i[M+2]]];for(let w of _)for(let y of _)w!==y&&o.has(w)&&o.has(y)&&o.get(w).add(y)}let l=new Map([...o.keys()].map(M=>[M,vv(e,M)])),u=(M,_=9)=>{let w=new Map(M.map(b=>[b,0])),y=new Set(M);for(;y.size;){let b=null;for(let S of y)(b===null||w.get(S)<w.get(b))&&(b=S);if(y.delete(b),w.get(b)<_)for(let S of o.get(b)){let L=w.get(b)+l.get(b).distanceTo(l.get(S));L<(w.get(S)??9)-1e-9&&(w.set(S,L),y.add(S))}}return w},h=[...o.keys()].filter(M=>o.get(M).size&&!c.has(M)),f=u(h.length?h:[[...o.keys()].filter(M=>o.get(M).size).sort((M,_)=>l.get(_).y-l.get(M).y)[0]]),d=[];for(let M of[...f.keys()].filter(_=>[...o.get(_)].every(w=>f.get(w)<=f.get(_))).sort((_,w)=>f.get(w)-f.get(_)))d.length<5&&d.every(_=>l.get(_).distanceTo(l.get(M))>.012)&&d.push(M);let p=d.reduce((M,_)=>M.add(l.get(_)),Jo()).divideScalar(5),x=d.reduce((M,_)=>l.get(M).distanceTo(p)>l.get(_).distanceTo(p)?M:_),m=[x,...d.filter(M=>M!==x).sort((M,_)=>l.get(M).distanceTo(l.get(x))-l.get(_).distanceTo(l.get(x)))],g=new Map;m.forEach((M,_)=>{for(let[w,y]of u([M],.12))c.has(w)&&y<(g.get(w)?.s??9)&&g.set(w,{f:_,s:y})});let v=m.map(M=>{let _=new Set([M]),w=[],y=[M];for(let b=0;b<5;b++){let S=[];for(let L of y)for(let R of o.get(L))_.has(R)||(_.add(R),S.push(R));y=S,b>1&&w.push({c:y,s:y.reduce((L,R)=>L+(g.get(R)?.s??0),0)/y.length})}return w});for(let M of g.values()){let _=yE[M.f];M.w=_.map((w,y)=>1-KD(w-dE*(1+y*.5),w+dE*(1+y*.5),M.s))}return n.rig={of:g,row:m,rings:v,corners:[...o.keys()].filter(M=>o.get(M).size)}}function ME(n,e){let t=n.of.get(e);if(!t||t.w[2]<=0)return null;let i=yv+t.f*3,[s,r,a]=t.w,o=[Math.round((1-a)*255),Math.round((a-r)*255),Math.round((r-s)*255)];return{i:[Ol,i,i+1,i+2],w:[...o,255-o[0]-o[1]-o[2]]}}function wE(n,e,t){let i=Jo(...t),s=yE.map(([f,d,p],x)=>{let m=[{p:vv(e,n.row[x]),s:0},...n.rings[x].map(v=>({p:v.c.reduce((M,_)=>M.add(vv(e,_)),Jo()).divideScalar(v.c.length),s:v.s}))],g=v=>{let M=0;for(;M<m.length-2&&v>m[M+1].s;)M++;return m[M].p.clone().lerp(m[M+1].p,(v-m[M].s)/(m[M+1].s-m[M].s))};return[g(p),g(d),g(f),m[0].p]}),r=s[2][0].clone().sub(i).normalize(),a=s[1][0].clone().sub(s[4][0]);a.addScaledVector(r,-a.dot(r)).normalize();let o=a.clone().cross(r).normalize(),c=[],l=[],u=[];s.forEach(f=>{let d=0;for(let p=0;p<3;p++){c.push(f[p]);let x=f[p+1].clone().sub(f[p]).normalize(),m=Math.asin(_v(x.dot(o),-1,1)),g=x.dot(r)<0?Math.PI-m:m;u.push(g-d),d=g,l.push(x.cross(o).normalize())}});let h=s[2][0].distanceTo(i);return{w:i,line:s,along:r,up:a,out:o,spot:c,turn:l,hung:u,long:h,step:c.map((f,d)=>f.clone().sub(d%3?c[d-1]:i)),skin:(f,d)=>{let p=i.clone().addScaledVector(r,f).addScaledVector(a,d),x=Jo(),m=-9;for(let g of n.corners){if((n.of.get(g)?.w[2]??0)>.5&&n.of.get(g).f)continue;x.set(e[g*3],e[g*3+1],e[g*3+2]).sub(p);let v=x.dot(o);Math.hypot(x.dot(r),x.dot(a))<.016&&v>m&&(m=v)}return p.addScaledVector(o,m)}}}var Ls={at:[.87,-.004],sink:.003,dip:.4,yaw:.336,open:[[0,0,0],[8,10,6],[9,12,6],[11,13,7],[13,14,8]],hold:[[0,39,25],[0,10,12],[13,36,14],[19,44,17],[32,50,18]],size:[[0,53,-8],[-30,15,20],[-40,-8,50],[-65,48,5],[22,-5,-12]],thumb:{open:[.6,.75,.15],hold:[.85,.05,.68],size:[1.49,1.35,1.19]}},pE=new Xt,YD=new Xt,mE=Jo(),gE=Jo(),bE=new Ee,xE=new Ee;function SE(n,e,t,i,s){return bE.makeBasis(n.along,n.up,n.out).transpose(),xE.makeBasis(e,t,i).multiply(bE),s.setFromRotationMatrix(xE)}var EE=n=>n.touch??=n.skin(n.long*Ls.at[0],Ls.at[1]).addScaledVector(n.out,-Ls.sink).sub(n.w),vE=(n,e,t,i=e,s=0)=>(mE.copy(n.line[0][1]).sub(n.line[0][0]).normalize(),gE.set(0,0,0).addScaledVector(n.along,e[0]+i[0]*s).addScaledVector(n.up,e[1]+i[1]*s).addScaledVector(n.out,e[2]+i[2]*s).normalize(),t.setFromUnitVectors(mE,gE));function TE(n,e,t,i,s=n.long){let r=_v(s/n.long,.7,1.4)-1;for(let a=0;a<jD;a++){let o=a/3|0,c=a%3,l=e[a].quaternion;if(!t){l.identity();continue}a?l.setFromAxisAngle(n.turn[a],((Ls.open[o][c]*(1-i)+(Ls.hold[o][c]+Ls.size[o][c]*r)*i)*Math.PI/180-(o?n.hung[a]:0))*t):(vE(n,Ls.thumb.open,pE).slerp(vE(n,Ls.thumb.hold,YD,Ls.thumb.size,r),i),l.identity().slerp(pE,t))}}var JD={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array},$o=new Map,Vm=(n,e)=>($o.has(n)||$o.set(n,e().catch(t=>{throw $o.delete(n),t})),$o.get(n)),Wm=n=>Vm(n,async()=>{let e=await ar(await Nt("people:"+n)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s={h:i},r=4+t;for(let[a,o,c,l]of i.arrays){let u=JD[o],h=c*u.BYTES_PER_ELEMENT,f=new Uint8Array(l*h);for(let d=0;d<h;d++)for(let p=0;p<l;p++)f[p*h+d]=e[r+d*l+p];r+=l*h,s[a]=new u(f.buffer)}return s}),wv=n=>Vm("avif:"+n,()=>rm("people:"+n+":pic")),$D=n=>Vm("pic:"+n,async()=>{let e=new Ot(await No(await wv(n)));return e.colorSpace=dt,e.flipY=!1,e.anisotropy=4,e.needsUpdate=!0,e}).catch(e=>{throw $o.delete("avif:"+n),e}),Gm=new Map,zh=new Set,ZD=n=>{Gm.set(n,(Gm.get(n)??0)+1),zh.delete(n)},RE=n=>{let e=Gm.get(n)-1;if(Gm.set(n,e),!e)for(zh.add(n);zh.size>(hi.lean?4:12);){let[t]=zh;zh.delete(t),$o.get("pic:"+t)?.then(i=>{i.dispose(),i.image?.close?.()},()=>{}),$o.delete("pic:"+t)}},PE=(n,e)=>{for(let t=e;t<n.length;t++)n[t]+=n[t-e];return n},IE=()=>Wm("base").then(n=>(n.sum??=PE(n.mean,3),n)),LE=n=>Vm("body:"+n,async()=>{let[e,t]=await Promise.all([IE(),Wm("body_"+n)]),i=PE(t.pos,3),s=new Float32Array(i.length);for(let a=0;a<i.length;a++)s[a]=(e.sum[a]+i[a])*e.h.step;let r=_E(e,Float32Array.from(e.sum.subarray(0,e.h.skin*3),a=>a*e.h.step));return t.h.hand=wE(r,s,t.h.joints[Ol]),{P:s,h:t.h}});function Mv(n,e,t){let i=new Float32Array(n.length);for(let s=0;s<e.length;s+=3){let r=t[e[s]]*3,a=t[e[s+1]]*3,o=t[e[s+2]]*3,c=n[a]-n[r],l=n[a+1]-n[r+1],u=n[a+2]-n[r+2],h=n[o]-n[r],f=n[o+1]-n[r+1],d=n[o+2]-n[r+2],p=l*d-u*f,x=u*h-c*d,m=c*f-l*h;for(let g of[r,a,o])i[g]+=p,i[g+1]+=x,i[g+2]+=m}return i}function QD(n,e){let t=n.ref.length/3,i=new Float32Array(t*3),s=n.h.wide,r=n.h.off,a=[0,1,2].map(o=>{let c=n.h.scale?.[o];return n.h.scale?c?Math.abs(e[c[0]*3+o]-e[c[1]*3+o])/c[2]:.1:1});for(let o=0;o<t;o++){let c=n.w[o*2]*s,l=n.w[o*2+1]*s,u=1-c-l,h=n.ref[o*3]*3,f=n.ref[o*3+1]*3,d=n.ref[o*3+2]*3;for(let p=0;p<3;p++)i[o*3+p]=e[h+p]*c+e[f+p]*l+e[d+p]*u+n.off[o*3+p]*r*a[p]}return i}function CE({X:n,g:e},t,i,s,r=()=>!0){let a=e.src,o=Mv(n,e.idx.subarray(0,e.h.lod[0]),a),c=[],l=9,u=-9;for(let p=0;p<t.length/3;p++)r(p)&&(l=Math.min(l,t[p*3+1]),u=Math.max(u,t[p*3+1]));let h=(p,x)=>{if(p[1]<l-.03||p[1]>u+.03)return;let m=Math.hypot(...x)||1;c.push(...p,x[0]/m,x[1]/m,x[2]/m)},f=(p,x)=>[p[x*3],p[x*3+1],p[x*3+2]];for(let p=0;p<n.length/3;p++)h(f(n,p),f(o,p));for(let p=0;p<e.h.lod[0];p+=3){let x=[0,1,2].map(g=>a[e.idx[p+g]]),m=g=>[0,1,2].map(v=>x.reduce((M,_)=>M+g[_*3+v],0)/3);h(m(n),m(o))}let d=new Float32Array(c);for(let p=0;p<t.length/3;p++){if(!r(p))continue;let x=p*3,m=t[x],g=t[x+1],v=t[x+2],M=i[x],_=i[x+1],w=i[x+2],y=.0036,b=-1;for(let N=0;N<d.length;N+=6){let D=m-d[N],P=g-d[N+1],U=v-d[N+2],z=D*D+P*P+U*U;z>.0036||M*d[N+3]+_*d[N+4]+w*d[N+5]<=0||z<y&&(y=z,b=N)}if(b<0)continue;let S=(m-d[b])*d[b+3]+(g-d[b+1])*d[b+4]+(v-d[b+2])*d[b+5],L=Math.sqrt(Math.max(0,y-S*S)),R=Math.min(0,-s-S)*(1-Math.min(1,Math.max(0,(L-.012)/.04)));for(let N=0;N<3;N++)t[x+N]+=d[b+3+N]*R}}var eN={skin:"vec4 t=texture2D(map,vMapUv); vec3 c=t.rgb*tone; c=mix(c,hair*.53,clamp((1.-t.a)/.6*beard,0.,1.)*.92); c=mix(c,hair*.61,vZone*.9); diffuseColor.rgb*=c;",cloth:"vec4 t=texture2D(map,vec2(vMapUv.x,two>.5?vMapUv.y*.497+.0015:vMapUv.y)), g=two>.5?texture2D(map,vec2(vMapUv.x,vMapUv.y*.497+.5015)):t; vec4 dye=vZone>.5?vec4(1.,1.,1.,0.):dyeA; vec3 c=mix(t.rgb,min(vec3(1.),g.rgb*1.64)*dye.rgb,two>.5?dye.a*smoothstep(.5,.9,g.a):1.); c=mix(c,print.rgb,two>.5?0.:clamp((1.-t.a)/.6,0.,1.)*print.a); diffuseColor.rgb*=c;",hair:"vec4 t=texture2D(map,vMapUv); diffuseColor*=vec4(t.rgb*hair,t.a);",eyes:"diffuseColor.rgb*=texture2D(map,vMapUv*vec2(.25,.3333)+eye).rgb;"};function tN(n,e,t=0){let i=new An({map:e,roughness:n==="eyes"?.3:.78,side:n==="skin"||n==="eyes"?_i:mt}),s=()=>({value:new ve(1,1,1)}),r=i.userData.u={tone:s(),hair:s(),beard:{value:0},dyeA:{value:new qe},print:{value:new qe},two:{value:t},eye:{value:new be}};return n==="hair"&&Object.assign(i,{alphaTest:.42,alphaToCoverage:!0,blending:bl,blendSrc:Da,blendDst:Ku,blendSrcAlpha:Ku,blendDstAlpha:Da}),i.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float zone; varying float vZone;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vZone=zone;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vZone; uniform vec3 tone,hair; uniform float beard,two; uniform vec4 dyeA,print; uniform vec2 eye;`).replace("#include <map_fragment>",eN[n])},i.customProgramCacheKey=()=>"wear-"+n,i}var hr=new ve,Bh=(n,e)=>{e?(hr.set(e),n.set(hr.r,hr.g,hr.b,1)):n.set(1,1,1,0)};function Hh(n,e,t){let i=Ko(e,t),s=n.parts,r=(l,u)=>i[u]??Qr(l,i[l])?.colour,a=Math.max(0,fv("eyes").findIndex(l=>l.id===i.eyes));{let l=s.skin.userData.u;if(l.beard.value=i.beard??0,i.skin){hr.set(n.h.skin);let[u,h,f]=hr.toArray();hr.set(i.skin),l.tone.value.setRGB(Math.min(6,hr.r/u),Math.min(6,hr.g/h),Math.min(6,hr.b/f))}else l.tone.value.setRGB(1,1,1)}let o=i.hairc??"#2a2220";for(let l of["skin","hair"])s[l]&&s[l].userData.u.hair.value.set(o);s.eyes.userData.u.eye.value.set(a%4*.25,Math.floor(a/4)/3),Bh(s.top.userData.u.dyeA.value,r("top","topc")),s.legs&&Bh(s.legs.userData.u.dyeA.value,r("legs","legsc")),Bh(s.shoes.userData.u.dyeA.value,i.shoesc),s.glasses&&Bh(s.glasses.userData.u.dyeA.value,"#22201f");let c=s.top.userData.u.print.value;Bh(c,"#f2f2ee"),c.w=i.print?1:0}var Bl=(n,e)=>{let t=Ko(n,e),i=Qr("top",t.top).whole;return[n,t.top,i?"":t.legs,t.shoes,t.hair,t.glasses?1:0].join()},nN=new Set([5,9,17,12,13,20,21]);function DE(n,e,t){return[["skin","base","body_"+n],["eyes","eyes","eyes"],["top","tops_"+e.top],...t?[]:[["legs","legs_"+e.legs]],["shoes","shoes_"+e.shoes],...e.hair==="bald"?[]:[["hair","hair_"+e.hair]],...e.glasses?[["glasses","glasses"]]:[]]}function Sv(n){return Promise.all([Wm(n),wv(n)])}function NE(n,e){let t=Ko(n,e);return Promise.all(DE(n,t,Qr("top",t.top).whole).map(([i,s,r=s])=>i==="skin"?Promise.all([LE(n),wv(r)]):Sv(s)))}var ea=new Map;function Ev(n){for(let[e,t]of ea)n.has(e)||(ea.delete(e),t.then(i=>i?.free(),()=>{}))}function Tv(n,e){let t=Bl(n,e);if(!ea.has(t)){let i=UE(n,e);ea.set(t,i),i.catch(()=>{ea.get(t)===i&&ea.delete(t)})}return ea.get(t)}async function FE(n,e,t){let i=Bl(n,e),s=ea.get(i);if(!s)return UE(n,e,t);ea.delete(i);let r=await s;return Hh(r,n,e),r}async function UE(n,e,t){let i=Ko(n,e),s=Qr("top",i.top).whole,r=DE(n,i,s),a=r.map(([,o,c=o])=>c);a.forEach(ZD);try{return await iN(n,i,e,s,r,()=>a.forEach(RE),t)}catch(o){throw a.forEach(RE),o}}async function iN(n,e,t,i,s,r,a){let[o,...c]=await Promise.all([LE(n),...s.map(async([D,P,U=P])=>{let[z,B]=await Promise.all([D==="skin"?IE():Wm(P),$D(U)]);return{k:D,g:z,map:B}})]),l=o.P,u=c[0].g.h.skin;if(a?.())return r(),null;let h=new Uint8Array(u),f=new Uint8Array(u);for(let{g:D}of c){if(D.hide)for(let P=0;P<u;P++)h[P]|=D.hide[P];if(D.scalp)for(let P=0;P<u;P++)f[P]=Math.max(f[P],D.scalp[P])}let d=0;for(let D of c)D.X=D.k==="skin"?l:QD(D.g,l),D.at=d,d+=D.g.src.length;{let D=ae=>c.find(Te=>Te.k===ae),P=D("top"),U=D("legs"),z=c[0],B=ae=>Mv(ae.X,ae.g.idx.subarray(0,ae.g.h.lod[0]),ae.g.src);U&&CE(P,U.X,B(U),.006),z.X=l.slice(0,u*3);let{idx:H,src:J,si:q,h:Q}=z.g,pe=new Uint8Array(u);for(let ae=0;ae<Q.lod[0];ae+=3){let Te=[0,1,2].map(j=>J[H[ae+j]]);if(!Te.every(j=>h[j]))for(let j of Te)nN.has(q[j*4])||(pe[j]=1)}CE(P,z.X,B(z),.007,ae=>pe[ae])}let p=9;for(let D of c)if(D.k==="legs"||D.k==="top"&&i)for(let P=1;P<D.X.length;P+=3)p=Math.min(p,D.X[P]);let x=new Float32Array(d*3),m=new Int8Array(d*3),g=new Uint16Array(d*2),v=new Uint8Array(d*4),M=new Uint8Array(d*4),_=new Uint8Array(d),w=[[],[],[]],y=[[],[],[]],b={},S=[];c.forEach(({k:D,g:P,map:U,X:z,at:B},H)=>{let J=P.src.length,q=Mv(z,P.idx.subarray(0,P.h.lod[0]),P.src);for(let Te=0;Te<J;Te++){let j=P.src[Te],he=127/(Math.hypot(q[j*3],q[j*3+1],q[j*3+2])||1);for(let Me=0;Me<3;Me++)x[(B+Te)*3+Me]=z[j*3+Me],m[(B+Te)*3+Me]=Math.round(q[j*3+Me]*he);for(let Me=0;Me<4;Me++)v[(B+Te)*4+Me]=P.si[j*4+Me],M[(B+Te)*4+Me]=P.sw[j*4+Me];let we=D==="skin"&&ME(P.rig,j);we&&(v.set(we.i,(B+Te)*4),M.set(we.w,(B+Te)*4)),_[B+Te]=D==="skin"?f[j]:P.zone?.[Te]?255:0}g.set(P.uv,B*2);let Q=D==="shoes"&&p<.16?p+.022:null,pe=D==="skin"?Te=>h[P.src[Te[0]]]&&h[P.src[Te[1]]]&&h[P.src[Te[2]]]:Q===null?()=>!1:Te=>Math.min(...Te.map(j=>z[P.src[j]*3+1]))>=Q,ae=0;P.h.lod.forEach((Te,j)=>{let he=w[j],we=he.length;for(let Me=ae;Me<ae+Te;Me+=3){let fe=[P.idx[Me],P.idx[Me+1],P.idx[Me+2]];pe(fe)||he.push(fe[0]+B,fe[1]+B,fe[2]+B)}ae+=Te,y[j].push([we,he.length-we,H])}),S.push(b[D]=tN(D==="skin"||D==="eyes"||D==="hair"?D:"cloth",U,P.h.own??0))});let L={position:new tt(x,3),normal:new tt(m,3,!0),uv:new tt(g,2,!0),skinIndex:new tt(v,4),skinWeight:new tt(M,4,!0),zone:new tt(_,1,!0)},R=w.map((D,P)=>{let U=new ut;for(let z in L)U.setAttribute(z,L[z]);U.setIndex(new tt(new Uint16Array(D),1));for(let z of y[P])z[1]&&U.addGroup(...z);return U.boundingSphere=new Dt(new I(0,o.h.height/2,0),o.h.height*.75),U}),N={h:o.h,lod:R,parts:b,materials:S,free(){for(let D of R)D.dispose();for(let D of S)D.dispose();r()}};return Hh(N,n,t),N}var OE=Ls,Vh=2,ec=3,Dv=4,Ka={on:0,beat:0,for:null},bn=(n,e,t)=>new I(n,e,t),Ri=()=>new Xt,fr=bn(0,1,0),On=bn(1,0,0),Vi=bn(0,0,1);var sN=1,BE=2,rN=3,qm=4,Zo=(n,e,t)=>n+(e-n)*t,Gh=n=>n-Math.PI*2*Math.round(n/(Math.PI*2)),hs=(n,e,t)=>Math.max(e,Math.min(t,n)),Xa=(n,e,t)=>{let i=hs((t-n)/(e-n),0,1);return i*i*(3-2*i)},zE=null,VE=()=>zE??=Nt("people:moves").then(ar).then(n=>JSON.parse(new TextDecoder().decode(n))).catch(n=>{throw zE=null,n}),Nv=()=>VE().catch(()=>{}),Av=new Map,aN=async(n,e)=>{let t=await VE();return Av.has(n)||Av.set(n,oN(e,t)),Av.get(n)},HE={LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"};function oN(n,e){let t=Object.fromEntries(e.bones.map((w,y)=>[w[0],y])),i=e.bones.map(w=>w[1]),s=n.joints.map(w=>bn(...w)),r=s.map((w,y)=>i[y]<0?w.clone():w.clone().sub(s[i[y]])),a=e.bones.map(([w])=>HE[w]?s[t[HE[w]]].clone().sub(s[t[w]]).normalize():null);a[t.LeftHand]=a[t.LeftForeArm],a[t.RightHand]=a[t.RightForeArm];let o=(w,y)=>Ri().setFromUnitVectors(a[t[w]],y.clone().normalize()),c=s[t.LeftUpLeg].y-s[t.LeftFoot].y,l=w=>Math.min(...["Left","Right"].flatMap(y=>{let b=bn(0,0,0),S=[t[y+"UpLeg"],t[y+"Leg"],t[y+"Foot"],t[y+"ToeBase"]],L=w[t.Hips];for(let R of S)b.add(r[R].clone().applyQuaternion(L)),L=w[R],R===S[2]&&(b.foot=b.y-s[R].y);return[b.foot,b.y-s[S[3]].y]})),u=w=>{let y=a[t[w+"Foot"]],b=Math.atan2(y.x,y.z);return Ri().setFromAxisAngle(fr,hs(b,-.1,.1)-b)},h=w=>{let y=s[t[w+"UpLeg"]],b=s[t[w+"Foot"]],S=w==="Left"?1:-1,L=Math.atan2((b.x-y.x)*S,y.y-b.y);return Ri().setFromAxisAngle(Vi,S*(L-hs(L,.07,.113)))},f=w=>(e.bones.forEach(([y],b)=>{w[b]??=w[i[b]]?.clone()??Ri()}),w),d=w=>{let y=w.bones.length,b=w.rot.length/y/4,S=[],L=w.bones.map(B=>{let H=w.dir[B],J=/^(Left|Right)(.*)/.exec(B),q=H&&a[t[B]]?o(B,bn(...H)):Ri();return q.premultiply(Ri().fromArray(w.bias[B]??[0,0,0,1])),J?.[2]==="Foot"&&!H&&q.premultiply(u(J[1])),/Leg$/.test(B)&&q.premultiply(h(J[1])),q});for(let B=0;B<b;B++){let H=[];w.bones.forEach((J,q)=>{H[t[J]]=Ri().fromArray(w.rot,(B*y+q)*4).normalize().multiply(L[q])}),S.push({W:f(H),hips:bn(...w.hips.slice(B*3,B*3+3)).multiplyScalar(c)})}let R=S.map(B=>B.hips.y+l(B.W)).sort((B,H)=>B-H)[1];for(let B of S)B.hips.y-=R;let N=S.reduce((B,H)=>B+H.hips.x,0)/b,D=S.reduce((B,H)=>B+H.hips.z,0)/b;for(let B of S)B.hips.x-=N,B.hips.z-=D;let P=0,U=0,z=(B,H)=>a[t[H]].clone().applyQuaternion(B[t[H]]).z;for(let B=0;B<b-1;B++){let H=z(S[B].W,"LeftUpLeg")-z(S[B].W,"RightUpLeg"),J=B/(b-1)*2*Math.PI;P+=H*Math.cos(J),U+=H*Math.sin(J)}return{frames:S,start:Math.atan2(U,P)/(2*Math.PI),stride:Math.hypot(...w.travel)*c,sec:w.sec}},p=w=>{let y=[];for(let b in w)for(let[S,L]of[["Left",1],["Right",-1]]){let R=Array.isArray(w[b][0])?w[b][L>0?0:1]:w[b];y[t[S+b]]=o(S+b,bn(R[0]*L,R[1],R[2]))}for(let b of["Left","Right"]){let S=u(b);w.Foot&&S.premultiply(y[t[b+"Foot"]].clone().multiply(Ri())),y[t[b+"Foot"]]=w.Foot?y[t[b+"Foot"]]:Ri().setFromAxisAngle(fr,b==="Left"?.09:-.09).multiply(S)}return f(y),{W:y,hips:bn(0,-l(y),0)}},x=p({Shoulder:[.985,-.17,-.02],Arm:[.17,-.98,-.05],ForeArm:[.1,-.97,.2],Hand:[.03,-.975,.22],UpLeg:[.055,-1,.03],Leg:[.045,-1,-.035]}),m=p({Shoulder:[.98,-.1,.05],Arm:[.42,-.88,.12],ForeArm:[.3,-.62,.72],Hand:[.2,-.7,.68],UpLeg:[[.08,-.96,.28],[.1,-.74,.67]],Leg:[[.05,-.93,-.36],[.05,-.8,-.6]],Foot:[[.1,-.62,.78],[.1,-.5,.86]]});m.hips.y=x.hips.y;let g=p({Shoulder:[.97,-.12,.12],Arm:[.3,-.72,.62],ForeArm:[-.02,.12,.99],Hand:[-.1,.05,.99],UpLeg:[.1,.06,.99],Leg:[.03,-.62,.78],Foot:[.08,-.35,.93]});g.hips.set(0,0,0);let v=new Map,M=s[t.LeftLeg].distanceTo(s[t.LeftUpLeg]);return{id:t,up:i,rest:r,axis:a,sit:g,seated:(w,y)=>{let b=w.toFixed(2)+y;if(v.has(b))return v.get(b);let S=w+.09,L=N=>p({Shoulder:[.985,-.15,.05],...y?{Arm:[.2,-.86,.46],ForeArm:[-.14,.02,.99],Hand:[-.05,-.06,1]}:{Arm:[.2,-.93,.3],ForeArm:[-.12,-.42,.9],Hand:[-.08,-.25,.96]},UpLeg:[.13,-N,Math.sqrt(1-N*N)],Leg:[.02,-1,.04]}),R=L(hs((S-L(0).hips.y)/M,-.35,.45));return R.hips.set(0,S,0),v.set(b,R),R},walk:d(e.moves.walk),run:d(e.moves.run),idle:x,air:m,legs:c}}var Rv=null;function cN(){if(Rv)return Rv;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"rgba(0,0,0,.5)"),t.addColorStop(.5,"rgba(0,0,0,.22)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new Bt({map:new Zs(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),s=new Un(.85,.85);return s.rotateX(-Math.PI/2),Rv=[s,i]}function lN(n,e,t){let i=n.userData.c,s=i.getContext("2d"),r="600 44px Quicksand,system-ui,sans-serif";s.font=r;let a=Math.min(620,Math.ceil(s.measureText(e).width)+56+(t?46:0));i.width=a,i.height=76,s.font=r,s.fillStyle=t?"#a3de83":"rgba(6,9,7,.72)",s.beginPath(),s.roundRect(0,0,a,76,38),s.fill(),s.fillStyle=t?"#0a1406":"#fff",s.textBaseline="middle";let o=28;t&&([[0,16],[12,34],[24,22]].forEach(([l,u])=>{s.beginPath(),s.roundRect(o+l,38-u/2,7,u,3.5),s.fill()}),o+=46),s.fillText(e,o,40,a-o-26),n.userData.ratio=a/76,n.material.map?.dispose();let c=n.material.map=new Zs(i);c.colorSpace=dt,n.material.needsUpdate=!0}var uN={m4:[-.37,.42,.12]},kn=bn(0,0,0),Cv=Ri(),ta=Ri(),WE=Ri(),ja=bn(0,0,0),Pv=bn(0,0,0),Qo=bn(0,0,0),Xm=bn(0,0,0),qa=bn(0,0,0),Iv=bn(0,0,0),GE=bn(0,0,0),Lv=bn(0,0,0),jm=Ri();function hN(n,e,t,i,s){let{rest:r,axis:a,up:o}=n.b,c=n.W,l=e.RightArm,u=e.RightForeArm,h=e.RightHand,f=n.b.h.hand,d=s*n.lean;i.forEach((b,S)=>{t(b,On,.09*d),t(b,fr,.08*(S+1)*d)}),t(e.RightShoulder,fr,.32*d);let p=[];for(let b=l;o[b]>=0;b=o[b])p.unshift(b);Pv.copy(ja);for(let b of p)Pv.add(kn.copy(r[b]).applyQuaternion(c[o[b]]));let x=OE.dip*(.35+.65*n.lean),m=OE.yaw*n.lean+n.askew;Lv.set(Math.cos(m),0,-Math.sin(m)),Iv.set(Math.sin(m)*Math.cos(x),-Math.sin(x),Math.cos(m)*Math.cos(x)),GE.copy(Iv).cross(Lv).normalize(),SE(f,Iv,GE,Lv,jm);let g=r[u].length(),v=r[h].length();Qo.copy(n.to).sub(kn.copy(EE(f)).applyQuaternion(jm)).sub(Pv);let M=hs(Qo.length(),Math.abs(g-v)+.02,(g+v)*.995);Qo.normalize(),Xm.set(-.4,-1,-.2),Xm.addScaledVector(Qo,-Xm.dot(Qo)).normalize();let _=hs((g*g+M*M-v*v)/(2*g*M),-1,1),w=Math.sqrt(1-_*_),y=(b,S,L)=>{ta.setFromUnitVectors(a[b],S).premultiply(WE.setFromAxisAngle(S,L)),c[b].slerp(ta,s)};qa.copy(Qo).multiplyScalar(_).addScaledVector(Xm,w).normalize(),y(l,kn.copy(qa),.1),qa.multiplyScalar(-g).addScaledVector(Qo,M).normalize(),ta.setFromUnitVectors(a[u],qa).conjugate().premultiply(jm),y(u,kn.copy(qa),Gh(2*Math.atan2(ta.x*qa.x+ta.y*qa.y+ta.z*qa.z,ta.w))*.65),c[h].slerp(jm,s)}function fN(n){let e=n.lod[0],t=new ut,i=e.index.array,s=e.attributes.skinIndex.array,r=e.attributes.skinWeight.array,a=new Set([n.id.RightShoulder,n.id.RightArm,n.id.RightForeArm,n.id.RightHand]),o=[],c=l=>{let u=l*4;for(let h=1;h<4;h++)r[l*4+h]>r[u]&&(u=l*4+h);return a.has(s[u])||s[u]>=yv};for(let l in e.attributes)t.setAttribute(l,e.attributes[l]);for(let l of e.groups){let u=o.length;for(let h=l.start;h<l.start+l.count;h+=3)c(i[h])&&c(i[h+1])&&c(i[h+2])&&o.push(i[h],i[h+1],i[h+2]);o.length>u&&t.addGroup(u,o.length-u,l.materialIndex)}return t.setIndex(new tt(new Uint16Array(o),1)),t.boundingSphere=e.boundingSphere,t}function dN(n,e,t,i,s){let r=Ka.beat+n.odd*.013,a=Math.floor(n.odd*7.3),o=Math.floor(r/8),c=hs((r%8+8)%8*1.6,0,1),l=.5-.5*Math.cos(r*Math.PI*2),u=Math.sin(r*Math.PI),h=n.height/1.75,f=.36*l*s;ja.y-=.84*h*(1-Math.cos(f));let d=u*.055*s;ja.x+=d*h;for(let p of["Left","Right"]){t(e[p+"UpLeg"],On,-f),t(e[p+"Leg"],On,f);for(let x of["UpLeg","Leg"])t(e[p+x],Vi,d*1.15)}t(e.Hips,fr,u*.16*s),t(e.Hips,Vi,u*.07*s),i.forEach((p,x)=>{t(p,Vi,-u*(.03+.03*x)*s),t(p,fr,-u*.05*x*s)}),t(e.Head,On,(.05+.13*l)*s),t(e.Head,Vi,-u*.08*s);for(let[p,x]of[[o,Xa(0,1,c)],[o-1,1-Xa(0,1,c)]]){let m=x*s,g=((p+a)%3+3)%3;if(!(m<.01))for(let[v,M]of[["Left",1],["Right",-1]]){let _=e[v+"Arm"],w=[e[v+"ForeArm"],e[v+"Hand"]];if(g===0){let y=Math.cos(r*Math.PI)*M;t(_,On,(-.3-.3*y)*m);for(let b of w)t(b,On,(-1.75-.4*y)*m)}else if(g===1){t(_,On,-2.35*m),t(_,Vi,(-M*.22+u*.16)*m);for(let y of w)t(y,On,(-2.8+.12*l)*m),t(y,Vi,(-M*.05+u*.3)*m)}else{let y=(Math.floor(r/4)%2?1:-1)===M,b=.5-.5*Math.cos(r*Math.PI);if(y)for(let S of[_,...w])t(S,On,(-.45-.35*b)*m),t(S,Vi,M*(-.35+2.45*b)*m);else{t(_,Vi,M*.55*m);for(let S of w)t(S,Vi,-M*.65*m),t(S,On,-.5*m)}}}}}var tc=class{constructor(e,t,i=!1,s=null,r=null){let a=this.root=new rt;this.prepare=s,this.self=i,this.gone=!1,this.height=1.75;let[o,c]=cN();if(this.blob=new Ye(o,c),this.blob.position.y=.02,a.add(this.blob),!i){let l=this.tag=new Iu(new al({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));l.userData.c=document.createElement("canvas"),a.add(l),this.say(t,!1)}this.t=Math.random()*60,this.odd=Math.random()*7,this.phase=0,this.w=[1,0,0,0,0],this.chair=null,this.turn=null,this.last=null,this.sp=0,this.look_=0,this.hand=null,this.arm=0,this.lean=0,this.to=bn(0,0,0),this.grip=0,this.other=void 0,this.askew=0,this.solo=!1,this.layer(a),this.wear(e,r)}layer(e){e.traverse(t=>t.layers.set(this.self?ec:Vh))}wear(e,t){this.look=e,this.style=t;let i=Bl(e,t),s=this.wish;if(s?.key===i)return s.style=t,this.b?.key===i&&Hh(this.b,e,t),this.ready;let r=this.wish={key:i,style:t};return Nv(),this.ready=FE(e,t,()=>this.gone||this.wish!==r).then(async a=>{if(!a)return;if(this.gone||this.wish!==r){a.free();return}let o;try{o=await aN(e,a.h)}catch(c){throw a.free(),c}return this.dress({...a,...o,key:i},e,r)}).catch(a=>{this.wish===r&&(this.wish=null),console.warn("no character "+e,a)})}async dress(e,t,i){let s=e.rest.map(l=>{let u=new As;return u.position.copy(l),u});s.forEach((l,u)=>{e.up[u]>=0&&s[e.up[u]].add(l)});let r=e.h.hand.step.map(l=>{let u=new As;return u.position.copy(l),u});r.forEach((l,u)=>(u%3?r[u-1]:s[Ol]).add(l));let a=new Ur(e.lod[0],e.materials);a.boundingSphere=e.lod[0].boundingSphere.clone(),a.receiveShadow=!0,a.add(s[0]),a.updateMatrixWorld(!0),a.bind(new kr([...s,...r])),a.rotation.y=Math.PI,this.layer(a);let o=()=>this.gone||this.wish!==i,c=()=>{a.skeleton.dispose(),e.free()};if(o())return c();if(this.prepare){let l=new rt;l.add(a),await this.prepare(l)}if(o())return c();Hh(e,t,i.style),this.undress(),this.W=s.map(()=>Ri()),this.bones=s,this.fingers=r,this.bent=!1,this.height=e.h.height,this.b=e,this.mesh=a,this.root.add(a)}undress(){this.mesh&&(this.root.remove(this.mesh),this.mesh.skeleton.dispose(),this.b.free(),this.mesh=this.b=null)}say(e,t){this.name===e&&this.on===t||(this.name=e,this.on=t,lN(this.tag,e,t))}pose(e,t,i){this.seat&&(this.seat=!1,this.w=[1,0,0,0,0],this.mesh.position.set(0,0,0));let s=this.root,r=this.last,a=t.seat;a?(r?this.chair||(this.turning=!0):(this.w=[0,0,0,0,1],this.turn=a.yaw??t.yaw),this.chair=a):this.w[qm]<.004&&(this.chair=null);let o=0,c=0;r&&(o=t.x-r[0],c=t.y-r[1]);let l=Math.hypot(o,c),u=l>1.5;this.last=[t.x,t.y],s.position.set(t.x,t.z,-t.y);let h=u||e<=0?0:Math.min(8,l/e);this.sp=Zo(this.sp,h,1-Math.exp(-e*11));let f=this.sp,d=f>.2,p=-Math.sin(t.yaw)*o+Math.cos(t.yaw)*c,x=Math.cos(t.yaw)*o+Math.sin(t.yaw)*c,m=p<-Math.abs(x)*.35,g=a?.yaw??this.hand?.face??t.yaw;(a&&a.yaw!==null||this.hand?.face!==void 0)&&(this.turning=!0),!a&&d&&!u&&l>1e-4&&(g-=hs(Math.atan2(m?-x:x,Math.abs(p)),-1.05,1.05)),this.turn??=t.yaw;let v=Gh(g-this.turn);(!a&&d||Math.abs(Gh(g-this.turn))>.8)&&(this.turning=!0),this.turning&&(this.turn+=v*(1-Math.exp(-e*(d?9:5))),!d&&Math.abs(v)<.04&&(this.turning=!1)),s.rotation.set(0,this.turn,0),this.look_=Zo(this.look_,hs(Gh(t.yaw-this.turn),-1.25,1.25),1-Math.exp(-e*14)),this.t+=e;let M=this.w,_=1-Math.exp(-e*9),w=t.ground?0:1,y=a?0:1,b=Xa(.12,1,f),S=Xa(1.5,5.4,f);[(1-b)*(1-w)*y,b*(1-S)*(1-w)*y,b*S*(1-w)*y,w*y,1-y].forEach((D,P)=>M[P]=Zo(M[P],D,P===rN?1-Math.exp(-e*13):a||M[qm]>.02?1-Math.exp(-e*7):_));{let D=this.hand,P=this.arm;if(this.arm=Zo(P,D?1:0,1-Math.exp(-e*7)),this.lean=Zo(this.lean,D&&!D.out?1:0,1-Math.exp(-e*7)),this.arm<.003&&!D&&(this.arm=0),D){if(D.out)kn.set(-.05,.62*this.height,.44*this.height/1.75);else{let z=D.x-t.x,B=t.y-D.y,H=Math.cos(this.turn),J=Math.sin(this.turn);kn.set(J*B-H*z,D.z-t.z,-J*z-H*B)}P<.02?this.to.copy(kn):this.to.lerp(kn,1-Math.exp(-e*16))}let U=D&&!D.out;U&&(this.other=D.long),this.grip=Zo(this.grip,U&&this.arm>.9&&kn.distanceTo(this.to)<.05?1:0,1-Math.exp(-e*(U?9:16))),this.askew=U?hs(Gh(D.face-this.turn),-.3,.3):this.askew*Math.exp(-e*7)}this.blob.visible=!t.wet&&t.ground&&!this.self;let L=!i||(kn.copy(i.position).sub(s.position),!(Math.hypot(kn.x,kn.z)<.42&&kn.y>-.3&&kn.y<2.2)),R=i?kn.length():2,N=!1;if(this.b){let D=this.b,P=M[sN]+M[BE],U=P>.001?M[BE]/P:0,z=Zo(D.walk.stride,D.run.stride,U),B=this.phase;!u&&t.ground&&(this.phase+=(m?-1:1)*l/z),N=d&&!a&&t.ground&&!t.wet&&!u&&Math.floor(B*2+.5)!==Math.floor(this.phase*2+.5),this.phase%=1e3,this.mesh.visible=L,L&&(this.mesh.geometry=this.solo?D.lod[3]??=fN(D):D.lod[R<9?0:R<28?1:2],this.move(D,M,t,R))}if(i){let D=this.tag;D.visible=R<45&&L;let P=hs(R*.026,.115,.62);D.scale.set(P*D.userData.ratio,P,1),D.position.y=this.height+.1+P*.62-(this.b&&this.chair?M[qm]*(this.b.idle.hips.y-this.chair.h-.09):0)}return N}ride(e,t,i){let s=this.root,r=t.o,a=uN[t.kind];s.position.copy(r.position),s.quaternion.copy(r.quaternion),this.t+=e,this.sp=0,this.last=null,this.turn=null,this.look_=0,this.arm=0,this.blob.visible=!1;let o=kn.copy(i.position).sub(s.position).length();if(this.b){let u=this.mesh;u.visible=!!a&&o<40,u.visible&&(u.geometry=this.b.lod[o<9?1:2],u.position.set(...a),this.seat=!0,this.chair=null,this.w=[0,0,0,0,0],this.move(this.b,this.w,{pitch:0},o))}let c=this.tag;c.visible=o<90;let l=hs(o*.026,.115,.9);c.scale.set(l*c.userData.ratio,l,1),c.position.y=(t.r.s.two?1.85:1.5)+.1+l*.62}move(e,t,i,s){let{W:r,bones:a}=this,o=e.id,c=a.length,l=this.t,u=0;ja.set(0,0,0);for(let R=0;R<c;R++)r[R].set(0,0,0,0);let h=(R,N)=>{for(let D=0;D<c;D++){let P=R.W[D],U=r[D],z=U.x*P.x+U.y*P.y+U.z*P.z+U.w*P.w<0?-N:N;U.x+=P.x*z,U.y+=P.y*z,U.z+=P.z*z,U.w+=P.w*z}ja.addScaledVector(R.hips,N),u+=N},f=(R,N)=>{if(N<.004)return;let D=R.frames.length-1,P=((this.phase+R.start)%1+1)%1*D,U=Math.min(D-1,Math.floor(P));P-=U,h(R.frames[U],N*(1-P)),h(R.frames[U+1],N*P)};t[0]>.004&&h(e.idle,t[0]),f(e.walk,t[1]),f(e.run,t[2]),t[3]>.004&&h(e.air,t[3]),this.seat&&h(e.sit,1);let d=this.chair?t[qm]:0;d>.004&&h(e.seated(this.chair.h,!!this.chair.desk),d),ja.multiplyScalar(1/u);for(let R of r)R.normalize();let p=t[0],x=this.odd,m=Math.sin(l*1.55+x),g=Math.sin(l*.43+x)+.5*Math.sin(l*.71+x*2),v=(R,N,D)=>r[R].premultiply(Cv.setFromAxisAngle(N,D)),M=[o.Spine,o.Spine1,o.Spine2],_=["Left","Right"].flatMap(R=>["Shoulder","Arm","ForeArm","Hand"].map(N=>o[R+N]));if(p>.02){ja.x+=g*.012*p;let R=-g*.0135*p;for(let N of["LeftUpLeg","LeftLeg","RightUpLeg","RightLeg"])v(o[N],Vi,R);v(o.Hips,Vi,g*.012*p);for(let N of[...M,..._])v(N,Vi,-g*.006*p);v(o.Spine2,On,-m*.011*p);for(let N of _)v(N,On,m*.008*p);v(o.Head,fr,Math.sin(l*.31+x*3)*.05*p),v(o.Head,On,Math.sin(l*.47+x)*.02*p)}let w=Ka.on*p*(1-Xa(0,1,this.arm));w>.02&&dN(this,o,v,M,w),d>.02&&(v(o.Spine2,On,-m*.011*d),v(o.Head,fr,Math.sin(l*.31+x*3)*.05*d),this.chair.desk&&(v(o.LeftHand,On,Math.sin(l*9+x)*.07*d),v(o.RightHand,On,Math.sin(l*7.3+x*2)*.07*d)));let y=this.look_,b=[[o.Spine,.12],[o.Spine1,.26],[o.Spine2,.42],..._.map(R=>[R,.42*(1-d*.85)]),[o.Neck,.7],[o.Head,1]];if(Math.abs(y)>.003)for(let[R,N]of b)v(R,fr,y*N);ta.setFromAxisAngle(fr,y);let S=(R,N)=>{Cv.setFromAxisAngle(kn.copy(On).applyQuaternion(ta),N),r[R].premultiply(Cv)},L=-i.pitch;S(o.Spine2,L*.1),S(o.Neck,L*.35),S(o.Head,L*.72+(this.on?Math.sin(l*8.3)*.022+Math.sin(l*5.1)*.018:0)),this.arm>.004&&!this.seat&&hN(this,o,v,M,Xa(0,1,this.arm));{let R=this.seat?0:Xa(0,1,this.arm);(R||this.bent)&&TE(e.h.hand,this.fingers,R,Xa(0,1,this.grip),this.other),this.bent=R>0}a[0].position.copy(ja);for(let R=0;R<c;R++){let N=e.up[R];N<0?a[R].quaternion.copy(r[R]):a[R].quaternion.copy(WE.copy(r[N]).conjugate().multiply(r[R]))}}alone(e){e===this.solo||!this.mesh||(this.solo=e,this.mesh.layers.set(e?Dv:ec))}free(){this.gone=!0,this.tag?.material.map.dispose(),this.tag?.material.dispose(),this.undress()}};var Ya=[0,5.3,8.55,11.8,-3.5],Ct=22.35,qE=(n=0)=>({z:Ya[n],at:n,v:0,door:0,hold:0,go:null,q:[]});function XE(n,e){if(n.go===null&&n.at===e){n.hold=3.2;return}!n.q.includes(e)&&n.go!==e&&n.q.push(e)}var Uv=(n,e,t,i)=>Math.abs(e-Ct)<.95&&t>14.15&&t<15.12&&Math.abs(i-n.z)<.6;function kv(n,e,t){let i=0;if(n.go!==null){let s=Ya[n.go]-n.z,r=Math.sign(s),a=Math.abs(s);n.v=Math.min(1.7,n.v+1.1*e,Math.sqrt(2*a)+.04),i=Math.min(a,n.v*e)*r,n.z+=i,a-Math.abs(i)<1e-4&&(n.z=Ya[n.go],n.at=n.go,n.go=null,n.v=0,n.hold=3.2)}else{n.hold=Math.max(0,n.hold-e);let s=n.hold>0||n.door>0&&t();if(n.door=Math.max(0,Math.min(1,n.door+(s?1:-1)*e/.9)),!s&&n.door===0&&n.q.length){let r=n.q.shift();r===n.at?n.hold=3.2:n.go=r}}return i}var Fv=n=>Ya[n]!==void 0;function jE(n,e,t=0){if(e={...e,at:Fv(e.at)?e.at:n.at,go:Fv(e.go)?e.go:null,q:e.q.filter(Fv)},t>0){for(t=Math.min(t,20);t>0;t-=.05)kv(e,Math.min(t,.05),()=>!1);t=0}let i=Math.abs(e.z-n.z)<.12&&Math.abs(e.door-n.door)<.4,s=n.go===e.go||(n.go??n.at)===(e.go??e.at);!i||!s?(n.go=e.go,n.at=e.at,n.v=e.v,n.door=e.door,n.hold=e.hold,n.err=e.z-n.z,n.debt=t):n.go===null&&e.go===null&&(n.hold=Math.max(n.hold,e.hold)),n.q=e.q.filter(r=>r!==n.go&&!(r===n.at&&n.go===null))}var Kv={};Kn(Kv,{S:()=>ia,able:()=>Hv,drop:()=>pr,gotIce:()=>qv,hear:()=>Vv,hush:()=>Xv,init:()=>zv,mic:()=>Gv,reset:()=>Wv,talking:()=>$a,update:()=>jv});var $E=[{urls:"stun:stun.cloudflare.com:3478"}],na=null,Ci=null,Ym=null,Ja=!1,dr=null,Wh=null,ZE=0,Jm=null,QE=0,KE=null,di=new Map,zl=new Set,$m=new Map;function zv(n){na=n}var ia={get on(){return Ja},links:di,hushed:zl},Hv=()=>!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection);async function pN(){if(Ci?.readyState!=="live"){Ym=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),Ci=Ym.getAudioTracks()[0],Ci.enabled=!1,dr?.source.disconnect(),dr=null;for(let n of di.values())n.sender?.replaceTrack(Ci).catch(()=>{})}}var Km=!1;async function Gv(n){if(Km=n,n)try{await(KE??=pN().finally(()=>KE=null))}catch(e){throw Km=Ja=!1,e}return Km!==n?!1:(Ja=n,QE=performance.now(),Ci&&(Ci.enabled=n),na.send({t:"mic",on:n}),!0)}function mN(){if(!(!Ci||Ja||Km||performance.now()-QE<3e4)){Ci.stop(),Ci=null,Ym=null,dr?.source.disconnect(),dr=null;for(let n of di.values())n.sender?.replaceTrack(null).catch(()=>{})}}function gN(){return Wh&&performance.now()-ZE<6*36e5?Promise.resolve(Wh):new Promise(n=>{let e=Jm;Jm=t=>{e?.(t),n(t)},e||na.send({t:"ice"}),setTimeout(()=>n(Wh??$E),3e3)})}var Zm=(n,e,t)=>na.send({t:"rtc",to:n.id,n:n.n,kind:e,data:t});function eT(n,e,t){pr(n);let i={id:n,n:e,caller:t,pc:null,queue:[],near:performance.now(),level:0,loud:0};return di.set(n,i),i}async function tT(n){let e=await gN();if(di.get(n.id)!==n)return!1;let t=n.pc=new RTCPeerConnection({iceServers:e});return t.onicecandidate=i=>{i.candidate&&Zm(n,"ice",i.candidate.toJSON())},t.ontrack=i=>{n.stream=new MediaStream([i.track]);let s=n.audio=new Audio;s.muted=!0,s.srcObject=n.stream,s.play().catch(()=>{})},t.onconnectionstatechange=()=>{t.connectionState==="failed"&&(pr(n.id),$m.set(n.id,performance.now()+6e3))},!0}async function bN(n){let e=eT(n,Math.floor(Math.random()*1e9),!0);try{if(!await tT(e))return;e.sender=e.pc.addTransceiver("audio",{direction:"sendrecv"}).sender,Ci&&await e.sender.replaceTrack(Ci),await e.pc.setLocalDescription(),Zm(e,"offer",e.pc.localDescription.sdp)}catch(t){Bv(e,t)}}var Bv=(n,e)=>{console.warn("voice",e),di.get(n.id)===n&&(pr(n.id),$m.set(n.id,performance.now()+6e3))};async function YE(n,e,t){await n.pc.setRemoteDescription({type:e,sdp:t}),n.open=!0;for(let i of n.queue.splice(0))await n.pc.addIceCandidate(i).catch(()=>{})}async function Vv({from:n,n:e,kind:t,data:i}){let s=di.get(n);if(t==="offer"){if(typeof i!="string"||n>na.id())return;s=eT(n,e,!1);try{if(!await tT(s))return;await YE(s,"offer",i);let r=s.pc.getTransceivers()[0];r.direction="sendrecv",s.sender=r.sender,Ci&&await s.sender.replaceTrack(Ci),await s.pc.setLocalDescription(),Zm(s,"answer",s.pc.localDescription.sdp)}catch(r){Bv(s,r)}return}if(!(!s||s.n!==e)){if(t==="bye")return pr(n);try{t==="answer"&&s.caller?await YE(s,"answer",i):t==="ice"&&(s.open?await s.pc.addIceCandidate(i).catch(()=>{}):s.queue.length<50&&s.queue.push(i))}catch(r){Bv(s,r)}}}function pr(n,e=!1){let t=di.get(n);t&&(di.delete(n),e&&Zm(t,"bye"),t.node&&(t.node.source.disconnect(),t.node.gain.disconnect()),t.audio&&(t.audio.srcObject=null),t.pc?.close())}function Wv(){for(let n of[...di.keys()])pr(n);zl.clear(),$m.clear()}function qv(n){Array.isArray(n)&&n.length&&(Wh=n,ZE=performance.now()),Jm?.(Wh??$E),Jm=null}var Xv=(n,e)=>e?zl.add(n):zl.delete(n);function nT(n,e){let t=n.createAnalyser();return t.fftSize=512,e.connect(t),{a:t,b:new Float32Array(512)}}var JE=n=>{n.a.getFloatTimeDomainData(n.b);let e=0;for(let t of n.b)e+=t*t;return Math.sqrt(e/n.b.length)};function xN(n,{ctx:e,out:t}){let i=e.createMediaStreamSource(n.stream),s=e.createBiquadFilter(),r=e.createPanner(),a=e.createGain();s.type="lowpass",s.frequency.value=16e3,r.panningModel="HRTF",r.distanceModel="linear",r.refDistance=2,r.maxDistance=26,r.rolloffFactor=1,a.gain.value=0,i.connect(s),s.connect(r),r.connect(a),a.connect(t),n.node={source:i,dull:s,pan:r,gain:a,meter:nT(e,i)}}var Ov=0;function jv(n){let e=performance.now(),t=na.sound(),i=t?.ctx,s=i?.currentTime;if(Ci&&i&&!dr){let l=i.createMediaStreamSource(Ym);dr={source:l,...nT(i,l),loud:0}}dr&&Ja&&JE(dr)>.012&&(dr.loud=e);for(let l of di.values()){if(i&&l.stream&&!l.node&&xN(l,t),!l.node)continue;let u=na.ear(l.id),h=l.node;if(!u)continue;JE(h.meter)>.01&&(l.loud=e);let f=(d,p)=>d.setTargetAtTime(p,s,.05);f(h.pan.positionX,u.x),f(h.pan.positionY,u.y),f(h.pan.positionZ,u.z),f(h.gain.gain,zl.has(l.id)?0:u.level?1.5:.6),f(h.dull.frequency,u.level?16e3:700)}if(Ov+=n,Ov<.4)return;Ov=0,mN();let r=na.people(),a=na.id(),o=new Map(r.map(l=>[l.id,l]));for(let l of[...di.values()]){let u=o.get(l.id);if(!u){pr(l.id);continue}u.far<30&&(Ja||u.mic)?l.near=e:l.caller&&e-l.near>15e3&&pr(l.id,!0)}let c=10-[...di.values()].filter(l=>l.caller).length;for(let l of r.filter(u=>u.id>a&&(Ja||u.mic)&&u.far<22&&!di.has(u.id)&&($m.get(u.id)??0)<e).sort((u,h)=>u.far-h.far)){if(c--<=0)break;bN(l.id)}}var $a=n=>performance.now()-(n===void 0?dr?.loud??-1e9:di.get(n)?.loud||-1e9)<350&&(n===void 0?Ja:!zl.has(n));var rg={};Kn(rg,{aim:()=>ly,aimed:()=>Jh,all:()=>LN,at:()=>sc,back:()=>$h,body:()=>sg,click:()=>ig,current:()=>vy,drop:()=>uy,eye:()=>xy,look:()=>py,on:()=>br,over:()=>IN,paint:()=>my,roll:()=>fy,setup:()=>hy,stand:()=>rc,start:()=>gy,still:()=>ng,tick:()=>by});var ay={};Kn(ay,{aimed:()=>ic,body:()=>Qv,busy:()=>Wi,click:()=>eg,look:()=>ny,moving:()=>Zv,now:()=>_N,pad:()=>ry,place:()=>Vl,setup:()=>ty,stand:()=>Qa,start:()=>iy,tick:()=>sy,where:()=>ey});async function vN(){if(location.protocol!=="file:")try{let n=await fetch("/stars",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8e3)});if(n.ok)return(await n.json()).stars}catch{}}var qh=Math.PI/180,yN=1.9,Jv=.6,jh=(n,e,t)=>Math.max(e,Math.min(t,n)),iT=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,_t=null,oT=[],mr=null,Jt=null,xn="",He=null,fs=null,Za=null,Xh="",Gl=null,$v="",Wi=()=>xn!=="",Zv=()=>xn==="sit"||xn==="stand",ic=()=>Jt!==null,_N=()=>xn;function Qv(){if(!xn)return null;let n=_t.cam.position,e=_t.cam.rotation;if(He.t<He.walk+.35)return _t.seated(He.m.chair.x,-He.m.chair.z,He.floor)??{x:n.x,y:-n.z,z:He.floor,yaw:e.y,pitch:e.x};let[t,i,s]=He.chair(He.t);return{x:t,y:-i,z:He.floor,yaw:s-Math.PI/2,pitch:-.12,sit:!0,desk:!0}}var ey=()=>[_t.cam.position.x,-_t.cam.position.z,He.floor];function ty(n){_t=n;let e=new tn;n.model.traverse(o=>{o.isMesh&&o.material.name.startsWith("img:imac")&&(o.geometry.computeBoundingBox(),e.copy(o.geometry.boundingBox))});let t=e.max.x-e.min.x,i=e.max.y-e.min.y;mr={x:(e.min.x+e.max.x)/2,y:(e.min.y+e.max.y)/2,w:e.max.z-e.min.z,h:Math.hypot(t,i),tilt:Math.atan2(t,i)};let s={},r=[];for(let o of n.inst){let c=s[o[0]]=(s[o[0]]??-1)+1;/^(office|bluechair)$/.test(o[0])&&r.push({g:n.lods.find(l=>l.name===o[0]),k:c,x:o[2],z:-o[3],y:o[4],turn:o[5]*qh})}for(let[o,c,l,u,h,f]of n.inst){if(o!=="imac")continue;let d=Math.cos(f*qh),p=-Math.sin(f*qh),x=g=>Math.hypot(g.x-l-d*.8,g.z+u-p*.8),m=r.filter(g=>Math.abs(g.y+.77-h)<.2).sort((g,v)=>x(g)-x(v))[0];!m||x(m)>.45||oT.push({x:l,z:-u,y:h,fx:d,fz:p,turn:f*qh,floor:m.y,chair:m,eye:new I(l+d*mr.x,h+mr.y,-u+p*mr.x),host:c===1||c===2?`e${c}r${1+Math.floor((18.04-l)/1.68)}p${1+Math.round(u/.69)}`:"imac"})}let a=_t.popup;a.firstChild.textContent=_t.touch?"Tap to log in":"Click to log in",a.onclick=()=>iy()}var nc=new I,Hl=new I,sT=new Xr,rT=new Dt(new I,.36);function ny(n=!0,e=0){if(!_t)return;let t=_t.cam.position,i=Jt;_t.cam.getWorldDirection(nc);let s=Math.hypot(nc.x,nc.z)||1,r=1e9;if(Jt=null,n)for(let o of oT){let c=o.eye.x-t.x,l=o.eye.y-t.y,u=o.eye.z-t.z;if(Math.abs(l+.52)>.5)continue;let h=Math.hypot(c,u);if(h>yN||h<.3||-(c*o.fx+u*o.fz)<h*.3)continue;let f=(c*nc.x+u*nc.z)/h/s;if(f<.84||Math.abs(Math.atan2(l,h)-Math.asin(nc.y))>.85)continue;let d=(1-f)*4+h*.3;d<r&&!_t.taken(o.chair.x,-o.chair.z,o.floor)&&(r=d,Jt=o)}Jt&&e&&Hl.copy(Jt.eye).sub(t).normalize().dot(nc)<e&&(Jt=null),Jt&&_t.solid.blocked(t,Hl.copy(Jt.eye).setY(Jt.eye.y+.17))&&(Jt=null),Jt&&!Gl&&cT();let a=_t.popup;!!Jt!=!!i&&a.classList.toggle("on",!!Jt),Jt&&(Hl.set(Jt.x,Jt.y+.57,Jt.z).project(_t.cam),a.style.transform=`translate(${jh((Hl.x+1)/2*innerWidth,90,innerWidth-90).toFixed(1)}px,${jh((1-Hl.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function eg(n,e){return!Jt||xn||(n||e)&&(sT.setFromCamera(new be(n,e),_t.cam),rT.center.copy(Jt.eye),!sT.ray.intersectsSphere(rT))?!1:(iy(),!0)}function cT(){return Gl=Promise.all([Nt("mac").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"text/javascript"}));return import(e).finally(()=>URL.revokeObjectURL(e))}),Nt("imac")]).catch(n=>{throw Gl=null,n}),Gl.catch(()=>{}),Gl}function aT(n){let e=n[0].length,t=n.map((i,s)=>i.map((r,a)=>{if(!s||s===n.length-1||!a)return 0;let o=i[0]-n[s-1][0],c=n[s+1][0]-i[0],l=(r-n[s-1][a])/o,u=(n[s+1][a]-r)/c;return l*u>0?3*(o+c)/((2*c+o)/l+(c+2*o)/u):0}));return i=>{let s=0;for(;s<n.length-2&&i>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=a[0]-r[0],c=jh((i-r[0])/o,0,1),l=c*c,u=l*c,h=[];for(let f=1;f<e;f++)h.push((2*u-3*l+1)*r[f]+(u-2*l+c)*o*t[s][f]+(3*l-2*u)*a[f]+(u-l)*o*t[s+1][f]);return h}}function lT(){let n=innerWidth,e=innerHeight,t=mr.w/mr.h,i=n<760||e<480,s=i?Math.max(e,n/t):Math.min(e*.84,n*.94/t);return{small:i,w:s*t,h:s,fov:2*Math.atan(mr.h*e/s/2/Jv)/qh}}function uT(){let n=He.m,[e,t,i,s,r,a]=He.from,o=n.chair,c=He.walk,l=R=>[n.x+n.fx*R,n.z+n.fz*R],[u,h]=l(.82),[f,d]=l(.86),p=iT(s,Math.atan2(n.fx,n.fz)),x=(R,N,D)=>R+(N-R)*D,m=Math.cos(mr.tilt)*Jv,g=Math.sin(mr.tilt)*Jv;He.cam=aT([[0,e,t,i,s,r,a],[c*.5,x(e,u,.5),t,x(i,h,.5),x(s,p,.4),x(r,-.45,.75),a],[c,u,t,h,x(s,p,.93),-.45,a],[c+.3,u,t-.02,h,p,-.47,a],[c+1.1,f,n.floor+1.17,d,p,-.2,a],[c+2,n.eye.x+n.fx*m,n.eye.y+g,n.eye.z+n.fz*m,p,-mr.tilt,He.frame.fov]]);let v=iT(o.turn,n.turn+Math.PI),M=Math.sign((e-n.x)*n.fz-(i-n.z)*n.fx)||1,[_,w]=l(1.02),[y,b]=l(.94),[S,L]=l(.76);He.end=c+2,He.chair=aT([[0,o.x,o.z,o.turn],[c*.35,o.x,o.z,o.turn],[c+.1,_,w,v+M*.8],[c+.35,_,w,v+M*.75],[c+1.1,y,b,v],[c+2,S,L,v]])}var Z4=new Ee,MN=new Xt,wN=new I(0,1,0),SN=new I(1,1,1);function Vl(n,e,t,i){n.g.m[n.k].compose(Hl.set(e,n.y,t),MN.setFromAxisAngle(wN,i),SN);for(let s of n.g.want)for(let r=0;r<s.length;r++)s[r]===n.k&&(s[r]=-1)}function Yv(n){let[e,t,i,s,r,a]=He.cam(n),o=_t.cam,c=jh(Math.min(n,He.walk-n)*4,0,1),l=n-He.walk-1.05;o.position.set(e,t+(_t.still?0:-.022*c*Math.abs(Math.sin(n*5.2))-(l>0?.028*Math.exp(-l*6)*Math.sin(l*15):0)),i),o.rotation.set(r,s,0),o.fov!==a&&(o.fov=a,o.updateProjectionMatrix()),Vl(He.m.chair,...He.chair(n))}function iy(){if(!Jt||xn)return;let n=Jt,e=_t.cam.position,t=_t.cam.rotation;_t.calm(),xn="sit",$v=innerWidth+"x"+innerHeight,He={m:n,floor:n.floor,from:[e.x,e.y,e.z,t.y,t.x,_t.cam.fov],walk:jh(Math.hypot(n.x+n.fx*.82-e.x,n.z+n.fz*.82-e.z)/1.4,.5,1.2),t:0,sat:!1,frame:lT()},uT(),Jt=null,_t.popup.classList.remove("on"),document.body.classList.add("seated"),fs=document.createElement("div"),fs.id="mac",fs.className="ph-no-capture",fs.tabIndex=-1,document.body.append(fs),fs.focus({preventScroll:!0}),document.pointerLockElement&&document.exitPointerLock(),window.watch("computer_opened"),_t.still&&(He.t=He.end)}async function EN(){let n=He,e=Gl??cT(),t;try{t=await e}catch(i){console.warn("no Mac",i),He===n&&Qa();return}He!==n||xn!=="use"||(Xh=URL.createObjectURL(new Blob([t[1]],{type:"image/avif"})),Za=t[0].open(fs,{host:He.m.host,stars:vN,wall:Xh,touch:_t.touch,sound:{off:()=>zi.muted,toggle:wh},chime:()=>{kx(),window.watch("computer_login")},leave:Qa}),Qm(),visualViewport?.addEventListener("resize",Qm))}function Qm(){if(!Za)return;let n=He.frame,e=window.visualViewport,t=n.small&&e?e.height:innerHeight;Za.fit(n.small?{small:!0,x:0,y:e?e.offsetTop:0,w:innerWidth,h:t}:{small:!1,x:(innerWidth-n.w)/2,y:(innerHeight-n.h)/2,w:n.w,h:n.h})}function Qa(){if(xn!=="sit"&&xn!=="use")return;xn="stand",visualViewport?.removeEventListener("resize",Qm),Za?.close(),Za=null,Xh&&URL.revokeObjectURL(Xh),Xh="";let n=fs;fs=null,n.style.pointerEvents="none",n.style.opacity=0,setTimeout(()=>n.remove(),260),He.sat&&Dl(!1),_t.lock(),_t.still&&(He.t=0)}function sy(n){let e=innerWidth+"x"+innerHeight,t=e!==$v;if(t&&($v=e,He.frame=lT(),uT(),Qm()),xn==="use")return t&&Yv(He.end),t;if(xn==="sit")He.t=Math.min(He.end,He.t+n),!He.sat&&He.t>He.walk+1&&(He.sat=!0,Dl(!0)),Yv(He.t),He.t===He.end&&(xn="use",EN());else if(He.t=Math.max(0,He.t-n*1.35),Yv(He.t),!He.t){let i=He.m.chair;Vl(i,i.x,i.z,i.turn),xn="",_t.cam.fov=innerWidth<innerHeight?84:72,_t.cam.updateProjectionMatrix(),document.body.classList.remove("seated")}return!0}function ry(n,e){e?Qa():n&&Za?.guest()}for(let n of["keydown","keyup"])addEventListener(n,e=>{xn&&(!fs||!fs.contains(e.target)?(e.stopPropagation(),/^(Tab|Space|Arrow)/.test(e.code)&&xn!=="use"&&e.preventDefault(),e.code==="Escape"&&n==="keydown"&&!Za?Qa():fs?.focus({preventScroll:!0})):(xn==="sit"||!Za)&&(e.stopPropagation(),e.code==="Escape"&&n==="keydown"&&Qa()))},!0);var TN=Math.PI/180,oy=1.9,AN=.66,RN=1.12,Wl=(n,e,t)=>Math.max(e,Math.min(t,n)),CN=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,tg=n=>n*n*(3-2*n),PN=[[/^(office|bluechair)$/,.52,0,"back"],[/^chair/,.475,-.05,"back"],[/^o_seat$/,.456,-.04,"back"],[/^spike$/,.61,.08,"back"],[/^armgrey$/,.4,0,"back"],[/^bean/,.5,.14,"back"],[/^stool$/,.74,0,"stool"],[/^bench$/,.46,0,"pouf",[[0,-.36],[0,.36]]],[/^gpouf$/,.39,0,"pouf",[[-.25,0],[.28,.05]]],[/^(cube|hex)/,.45,0,"pouf"],[/^wobble$/,.46,0,"pouf"]],Pn=null,Yh=[],ei=null,it=null,cy=0,br=()=>it!==null,Jh=()=>ei!==null,IN=()=>ei,ly=()=>cy,uy=()=>dy(null),LN=()=>Yh,ng=()=>!!it&&it.turned&&!it.up;function hy(n){Pn=n;let e={};Yh=[];for(let[i,,s,r,a,o,c=1]of n.inst){let l=e[i]=(e[i]??-1)+1,u=PN.find(x=>x[0].test(i));if(!u)continue;let h=o*TN,f=Math.cos(h),d=Math.sin(h),p=n.lods.find(x=>x.name===i);for(let[x,m]of u[4]??[[u[2],0]])Yh.push({x:s+(x*f-m*d)*c,y:r+(x*d+m*f)*c,z:a,h:u[1]*c,off:u[2]*c,kind:u[3],yaw:u[3]==="back"?h-Math.PI/2:null,g:p,k:l,own:[s,-r,h],now:""})}let t=n.popup;t.firstChild.textContent=n.touch?"Tap to sit":"Click to sit",t.onclick=()=>gy()}function sc(n,e,t){let i=null,s=.45;for(let r of Yh){if(Math.abs(r.z-t)>.5)continue;let a=Math.hypot(r.x-n,r.y-e);a<s&&(s=a,i=r)}return i}function fy(n,e,t,i){let s=e.toFixed(2)+t.toFixed(2)+i.toFixed(2);if(n.now===s)return;n.now=s;let r=i+Math.PI/2;Vl({g:n.g,k:n.k,y:n.z},e-n.off*Math.cos(r),-(t-n.off*Math.sin(r)),r)}function $h(n){n.now&&(n.now="",Vl({g:n.g,k:n.k,y:n.z},...n.own))}var gr=new I,Kh=new I,hT=new Xr,fT=new Dt(new I,.42);function dy(n){!!n!=!!ei&&Pn?.popup.classList.toggle("on",!!n),ei=n}function py(n=!0){if(!Pn)return;let e=Pn.cam.position;Pn.cam.getWorldDirection(gr);let t=null,i=1e9;if(cy=0,n&&!it){let s=Math.hypot(gr.x,gr.z)||1,r=Math.asin(gr.y);for(let a of Yh){let o=a.x-e.x,c=-a.y-e.z,l=a.z+a.h+.1-e.y;if(Math.abs(o)>oy||Math.abs(c)>oy||Math.abs(l+1.05)>.65)continue;let u=Math.hypot(o,c);if(u>oy)continue;let h=u<.3?1:(o*gr.x+c*gr.z)/u/s,f=Math.abs(Math.atan2(l,u)-r);if(h<.9||f>.45)continue;let d=Math.acos(Wl((o*gr.x+l*gr.y+c*gr.z)/Math.hypot(u,l),-1,1))+u*.05;d<i&&!Pn.taken(a)&&(i=d,t=a)}}t&&Pn.solid.blocked(e,Kh.set(t.x,t.z+t.h+.35,-t.y))&&(t=null),t&&(cy=Kh.set(t.x,t.z+t.h+.1,-t.y).sub(e).normalize().dot(gr)),dy(t)}function my(){ei&&(Kh.set(ei.x,ei.z+ei.h+.5,-ei.y).project(Pn.cam),Pn.popup.style.transform=`translate(${Wl((Kh.x+1)/2*innerWidth,80,innerWidth-80).toFixed(1)}px,${Wl((1-Kh.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function ig(n,e){return!ei||it||(n||e)&&(hT.setFromCamera(new be(n,e),Pn.cam),fT.center.set(ei.x,ei.z+ei.h+.15,-ei.y),!hT.ray.intersectsSphere(fT))?!1:(gy(),!0)}function gy(){if(!ei||it)return;let n=ei,e=Pn.cam,t=e.position,i=e.rotation.y,s=n.yaw??(n.kind==="stool"?i:Math.atan2(-(t.x-n.x),-t.z-n.y));it={s:n,t:Pn.still?1:0,up:!1,armed:!1,from:[t.x,t.y,t.z],yaw:i,pitch:e.rotation.x,to:CN(i,s),turned:!1},dy(null),Pn.calm(),Pn.sound(!0)}function rc(){!it||it.up||(it.up=!0,Pn.still&&(it.t=0),Pn.sound(!1))}function by(n,e){if(!it)return;if(e?it.armed&&rc():it.armed=!0,it.up){it.t-=n/.6,it.t<=0&&(it=null,Pn.free());return}if(it.turned)return;it.t=Math.min(1,it.t+n/.8);let t=tg(it.t);Pn.turn(it.yaw+(it.to-it.yaw)*t,it.pitch+(-.1-it.pitch)*t),it.turned=it.t===1}function xy(n){let{s:e,from:t}=it,i=tg(Wl(it.t,0,1)),s=tg(Wl(it.t*1.5-.5,0,1));return n.set(t[0]+(e.x-t[0])*i,t[1]+(e.z+Math.max(RN,e.h+AN)-t[1])*s,t[2]+(-e.y-t[2])*i)}var vy=()=>it?.s;function sg(n,e){if(!it)return null;let{s:t,from:i}=it,s=tg(Wl(it.t,0,1));return{x:i[0]+(t.x-i[0])*s,y:-i[2]+(t.y+i[2])*s,z:t.z,yaw:n,pitch:e,sit:!it.up&&it.t>.35}}var lg={};Kn(lg,{act:()=>Qh,aimed:()=>og,busy:()=>ql,debug:()=>zN,gap:()=>vT,init:()=>Sy,kind:()=>kN,leave:()=>Cy,look:()=>Ry,lost:()=>Ay,mine:()=>Ey,news:()=>Ty,no:()=>cg,pull:()=>Py,update:()=>Iy});var dT=(n,e,t,i)=>-Math.sin(n.yaw)*(e.x-n.x)+Math.cos(n.yaw)*(e.y-n.y)>=t*i,yy=(n,e,t=0)=>!!n&&!!e&&!((n.f|e.f)&18)&&Math.abs(n.z-e.z)<.6&&Math.hypot(n.x-e.x,n.y-e.y)<2+t,pT=(n,e,t=!1)=>{if(!yy(n,e,t?.7:0))return!1;let i=Math.hypot(n.x-e.x,n.y-e.y),s=t?.5:.77;return i>.2&&dT(n,e,i,s)&&dT(e,n,i,s)};var NN=.62,xT=(n,e,t)=>Math.max(e,Math.min(t,n)),FN=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,gT=n=>(n=xT(n,0,1),n*n*(3-2*n)),vT=(n=1.75,e=1.75)=>.98-Math.max(0,1.72-Math.min(n,e))*.6,gt=null,Pi=[],xr=[],wy=new Map,In=null,yT=null,My=!1,bT="";function Sy(n){gt=n,gt.box.onclick=()=>{Qh()}}var Ds=n=>{for(let e of gt.all())if(e.id===n)return e;return null},Zh=()=>performance.now(),ag=n=>n.now&&!n.drives?n.now:null,UN=()=>{let n=gt.me();return{x:n.x,y:n.y,z:n.z,yaw:n.yaw,f:(n.wet?2:0)|(n.sit?16:0)}},og=()=>In!==null,kN=()=>In?.kind??null,Ey=()=>xr.find(n=>n.a===gt?.id()||n.b===gt?.id())??null,ql=()=>!!gt&&!!Ey();function Ty(n){let e=gt.id(),t={a:n.a,b:n.b,t:Zh()},i=Pi.length;Pi=Pi.filter(r=>r.a!==n.a||r.b!==n.b);let s=Ds(n.a===e?n.b:n.a);n.s==="ask"?Pi.push(t):n.s==="yes"?(xr=xr.filter(r=>![r.a,r.b].some(a=>a===n.a||a===n.b)),xr.push(t)):n.s==="no"&&n.a===e&&s?(wy.set(s.id,Zh()),gt.say(`${s.name} does not want to shake hands`)):n.s==="off"&&n.b===e&&s&&i>Pi.length&&gt.say(`${s.name} took the hand back`)}function Ay(){Pi=[],xr=[],wy.clear()}var ON=new I,BN=new I;function Ry(n,e){My=!0;let t=null,i=gt?.id();if(i&&n&&!ql()){let s=UN(),r=Pi.find(o=>o.b===i&&yy(s,ag(Ds(o.a)??{}),.7)),a=Pi.find(o=>o.a===i);if(r)t={p:Ds(r.a),kind:"answer"};else if(a&&Ds(a.b))t={p:Ds(a.b),kind:"wait"};else if(!e){let o=9;for(let c of gt.all()){let l=ag(c);if(!l||!pT(s,l)||Zh()-(wy.get(c.id)??-1e9)<2e4||xr.some(h=>h.a===c.id||h.b===c.id))continue;let u=Math.hypot(l.x-s.x,l.y-s.y);u<o&&!gt.wall(BN.copy(gt.cam.position),ON.set(l.x,l.z+1.3,-l.y))&&(o=u,t={p:c,kind:"ask"})}}}In=t,_T()}function _T(){let n=In?In.kind+In.p.id+In.p.name:"";if(!gt||n===bT)return;bT=n;let e=gt.box;if(e.classList.toggle("on",!!In),!In)return;let{kind:t,p:{name:i}}=In,[s,r,a,o]=e.children,c=gt.touch?"Tap here to ":"";r.textContent=t==="wait"?`Waiting for ${i}`:c+(t==="ask"?`${c?"shake":"Shake"} hands with ${i}`:`${c?"accept":"Accept"} the handshake of ${i}`),s.hidden=t==="wait",a.hidden=o.hidden=t!=="answer"||gt.touch,e.classList.toggle("plain",t==="wait")}function Qh(){return ql()?!0:In?(In.kind!=="wait"&&gt.send({t:"shake",to:In.p.id}),!0):!1}function cg(){return!In||In.kind==="ask"?!1:(gt.send({t:"shake",to:In.p.id,no:!0}),!0)}function Cy(){let n=Pi.find(e=>e.a===gt?.id());n&&gt.send({t:"shake",to:n.b,no:!0})}function Py(n,e,t){let i=gt&&Ey();if(!i)return null;let s=Ds(i.a===gt.id()?i.b:i.a),r=s&&ag(s);if(!r)return null;let a=gt.me(),o=r.x-a.x,c=r.y-a.y,l=Math.hypot(o,c)||1,u=Zh()-i.t,h=l-vT(s.body.height,yT?.height),f=u<2700&&Math.abs(h)>.03?xT(h*1.3,-.3,.5):0,d=Math.cos(n),p=Math.sin(n),x=o/l*f,m=c/l*f,g={x:x*d+m*p,y:m*d-x*p,yaw:n,pitch:e};if(u<1500){let v=1-Math.exp(-t*7),M=FN(n,Math.atan2(-o,c));g.yaw=n+(M-n)*v,g.pitch=e+(-.3-e)*v}return g}function Iy(n){if(yT=n,!gt)return;let e=Zh(),t=gt.id();My||(In=null,_T()),My=!1;for(let o of Pi)e-o.t>=1e4&&o.a===t&&Ds(o.b)&&gt.say(`${Ds(o.b).name} did not answer`);let i=o=>o===t||!!Ds(o);Pi=Pi.filter(o=>e-o.t<1e4&&i(o.a)&&i(o.b)),xr=xr.filter(o=>e-o.t<3400&&i(o.a)&&i(o.b));let s=o=>o===t?n:Ds(o)?.body,r=o=>o===t?gt.me():ag(Ds(o)),a=o=>o?.height??1.75;for(let o of gt.all())o.body.hand=null;n&&(n.hand=null);for(let o of Pi){let c=s(o.a);c&&r(o.a)&&(c.hand={out:!0})}for(let o of xr){let c=r(o.a),l=r(o.b),u=(e-o.t)/1e3;if(!c||!l||u>3400/1e3-.45||Math.hypot(c.x-l.x,c.y-l.y)>2.9)continue;let h=s(o.a),f=s(o.b),d=Math.atan2(-(l.x-c.x),l.y-c.y),p=Math.sin((u-1)*Math.PI*2*2.1)*.04*gT((u-1)/.25)*gT((2.45-u)/.25),x={x:(c.x+l.x)/2,y:(c.y+l.y)/2,z:(c.z+l.z)/2+NN*(a(h)+a(f))/2+p},m=g=>g?.b?.h.hand.long;h&&(h.hand={...x,face:d,long:m(f)}),f&&(f.hand={...x,face:d+Math.PI,long:m(h)})}}var zN={get yaw(){return gt.me().yaw},get open(){return Pi},get on(){return xr},get over(){return In}};var eo=new Map,HN=crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),sa=null,sf={send:n=>yr(n),id:()=>vn==="on"?sn.id:0,ids:()=>[...Ut.keys()],time:()=>xt.last()-(Ns??0),now:()=>performance.now()-(Ns??0),join(n){sa=n,vn==="on"&&n.sync([...eo].map(([e,t])=>[e,t.by,t.r]),!Ut.size)}},pi=n=>document.querySelector(n),GN=170,NT=95,FT=1,UT=2,Fy=4,MT=8,Uy=16,kT=32,Wy=/^https?:$/.test(location.protocol)&&"WebSocket"in window,Ut=new Map,qy=new rt,ug=new I,xt=null,qi=null,vn="off",sn=null,Bn=null,vr="",OT="",ef=1,fg=0,Ns=null,ky="",wT=0,Oy=0,ST=0,jl=[],ET="",ds=()=>vn==="on",mg=()=>Ut.values(),gg=(n,e)=>{for(let t of Ut.values())if(t.now&&Math.abs(t.now.z-n[2])<1.4&&Math.hypot(t.now.x-n[0],t.now.y-n[1])<e)return!0;return!1},bg=n=>{for(let e of Ut.values())if(e.now&&n(e.now.x,e.now.y,e.now.z))return!0;return!1},yr=n=>{qi?.readyState===1&&qi.send(JSON.stringify(n))},xg=n=>{for(let e of Ut.values())if(e.spot===n)return!0;return!1},Xy=n=>yr({t:"lift",k:n}),jy=(n,e)=>yr({t:"door",i:n,on:e}),Ky=n=>yr({t:"chat",text:n});function Yy(n){if(xt=n,xt.cam.layers.enable(Vh),xt.cam.layers.enable(Dv),!!Wy){document.body.classList.add("online"),xt.sc.add(qy);try{vr=pi("#name").value=localStorage.getItem("name")??""}catch{}OT=(new URLSearchParams(location.search).get("room")??"").toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,30),zv({send:yr,id:()=>sn?.id??0,sound:()=>zi.ctx&&zi.master?{ctx:zi.ctx,out:zi.master}:null,people:()=>[...Ut.values()].filter(e=>e.now).map(e=>({id:e.id,mic:e.mic,far:zT(e)})),ear:e=>{let t=Ut.get(e);return t?.now?(ug.set(t.now.x,t.now.z+1.6,-t.now.y).applyMatrix4(xt.cam.matrixWorldInverse),{x:ug.x,y:ug.y,z:ug.z,level:Math.abs(t.now.z-xt.me().z)<2.4}):null}}),Sy({send:yr,say:xt.say,box:pi("#shake"),cam:xt.cam,touch:xt.touch,wall:xt.wall,me:xt.me,id:()=>vn==="on"?sn.id:0,all:()=>Ut.values()}),pi("#name").addEventListener("change",dg),pi("#name").addEventListener("input",()=>{clearTimeout(zy),zy=setTimeout(dg,700),nf()}),nf(),Hv()?(pi("#mic").onclick=e=>{ac(!ia.on),e.detail&&pi("#mic").blur()},jN()):pi("#mic").remove()}}var BT=n=>xt.warm(n).catch(()=>{}),zT=n=>{let e=xt.me();return Math.hypot(n.now.x-e.x,n.now.y-e.y,(n.now.z-e.z)*2.2)};function nf(){let n=pi("#name").value.trim(),e=n||sn?.name,t=pi("#iam");if(pi("#log").classList.toggle("saved",!!n&&n===vr),!e||!n&&vr){t.textContent="Without a login you get a random name";return}let i=document.createElement("b");i.textContent=e,t.replaceChildren("You are ",i)}var By=null,zy=0;function dg(){clearTimeout(zy);let n=pi("#name").value.trim();if(n!==vr){vr=n;try{localStorage.setItem("name",n)}catch{}}vn==="on"&&By!==vr&&(By=vr,yr({t:"name",name:vr})),nf()}var Xi=null,Hy=null,Gy=0;try{let n=JSON.parse(localStorage.getItem("character"));Number.isInteger(n?.look)&&n.look>=0&&n.look<hv&&(Xi={look:n.look,style:Wa(n.style)})}catch{}var HT={look:Math.floor(Math.random()*hv),style:null},Jy=()=>Xi??sn??HT,$y=()=>{let{look:n,style:e}=Xi??sn??(Xi=HT);return{look:n,style:e??null}};function Zy(n,e){Xi={look:n,style:Wa(e)};try{localStorage.setItem("character",JSON.stringify(Xi))}catch{}clearTimeout(Gy),Gy=setTimeout(GT,500)}function GT(){if(clearTimeout(Gy),vn!=="on")return;Object.assign(sn,Xi),Bn?.wear(sn.look,sn.style);let n=JSON.stringify(Xi);n!==Hy&&(Hy=n,yr({t:"look",...Xi}))}function Qy(){Wy&&(dg(),vn==="off"&&pg())}function pg(){clearTimeout(ST),vn="wait";let n=(OT||"campus")+(ef>1?"-"+ef:""),e=qi=new WebSocket(location.origin.replace(/^http/,"ws")+"/ws?room="+n);e.binaryType="arraybuffer",Oy=performance.now(),e.onopen=()=>{By=vr;let t=Xi??sn;Hy=Xi&&JSON.stringify(Xi),yr({t:"hello",key:HN,name:vr||sn?.name,look:t?.look,style:t?.style})},e.onmessage=t=>{e===qi&&(Oy=performance.now(),typeof t.data!="string"?WN(t.data):t.data!=="pong"&&VN(JSON.parse(t.data)))},e.onclose=t=>{if(e!==qi)return;qi=null;let i=vn;vn="wait";for(let s of[...Ut.keys()])VT(s);if(Wv(),Ay(),i==="on"&&(sa?.lost(),xt.change()),t.code===4001&&ef<20)return ef++,pg();fg>3&&(ef=1),ST=setTimeout(pg,Math.min(3e4,1e3*2**fg++)*(.7+Math.random()*.6)),vg()}}setInterval(()=>{qi?.readyState===1&&(performance.now()-Oy>15e4?qi.close():qi.send("ping"))},25e3);document.addEventListener("visibilitychange",()=>{document.hidden?(hg=ia.on,hg&&ac(!1)):(hg&&ac(!0),hg=!1,vn==="wait"&&!qi&&(fg=0,pg()))});var hg=!1;function VN(n){let e=Ut.get(n.id);if(n.t==="welcome"){fg=0,vn="on",Ns=null,ky="",sn={id:n.id,look:n.look,style:Wa(n.style),name:n.name};for(let t of n.people)CT(t);RT(n.lift);for(let t of Ut.values())t.now=qT(t,0);Bn&&(xt.sc.remove(Bn.root),Bn.free()),Bn=new tc(sn.look,n.name,!0,BT,sn.style),xt.sc.add(Bn.root),xt.change(),xt.place((t,i)=>bg((s,r)=>Math.hypot(s-t,r-i)<1)),ia.on&&yr({t:"mic",on:!0}),dg(),Xi&&GT(),eo.clear();for(let[t,i,s]of n.cars??[])eo.set(t,{by:i,r:s});sa?.sync(n.cars??[],!n.people.length),AT(n.disco)}else if(n.t==="park")eo.delete(n.i),sa?.park(n);else if(n.t==="car"){for(let t of n.c){let i=eo.get(t[0]);i?i.r=t:eo.set(t[0],{by:0,r:t})}sa?.news(n)}else if(n.t==="seat"){let t=eo.get(n.i);t?t.by=n.by:eo.set(n.i,{by:n.by,r:null}),sa?.seat(n)}else if(n.t==="hit")sa?.hit(n);else if(n.t==="noise")sa?.noise(n);else if(n.t==="join")CT(n.p),tf(n.p.name+" joined");else if(n.t==="leave")e&&(tf(e.name+" left"),VT(n.id));else if(n.t==="name")e?e.name=n.name:n.id===sn?.id&&(sn.name=n.name,nf(),tf("You are now "+n.name));else if(n.t==="mic")e&&(e.mic=n.on);else if(n.t==="look")e&&(e.look=n.look,e.style=Wa(n.style),e.body.wear(e.look,e.style));else if(n.t==="shake")Ty(n);else if(n.t==="disco")AT(n.s);else if(n.t==="lift")RT(n.s);else if(n.t==="door"){let t=xt.dyn[n.i];t?.man&&!t.lock&&(t.on=n.on)}else if(n.t==="chat"){let t=n.id===sn?.id,i=t?sn?.look:e?.look;xt.chat?.({id:n.id,name:n.name,text:n.text,own:t,color:Number.isInteger(i)?`hsl(${30+Math.round(i*111)%300} 72% 72%)`:""})}else n.t==="rtc"?Ut.has(n.from)&&Vv(n):n.t==="ice"&&qv(n.servers)}var TT=!1,AT=n=>{n&&(e_(n.t),TT||tf("Disco! The stage is on floor 3",7)),TT=!!n,xt.disco?.(n??null)},RT=n=>{e_(n.t),jE(xt.L,n,(xt.last()-n.t-Ns)/1e3)};function CT(n){if(Ut.has(n.id))return;let e=Wa(n.style),t={...n,style:e,body:new tc(n.look,n.name,!1,BT,e),buf:[],now:null};t.body.root.visible=!1,qy.add(t.body.root),Ut.set(t.id,t),n.at&&t.buf.push(WT(n.at,-1e9))}function VT(n){let e=Ut.get(n);e&&(pr(n),e.spot&&$h(e.spot),qy.remove(e.body.root),e.body.free(),Ut.delete(n))}var WT=([n,e,t,i,s,r],a)=>({t:a,x:n,y:e,z:t,yaw:i/1e4,pitch:s/80,f:r});function e_(n){let e=performance.now()-n;Ns===null||Math.abs(e-Ns)>5e3||e<Ns?Ns=e:Ns+=(e-Ns)*.01}function WN(n){let e=new DataView(n),t=e.getUint32(0,!0);e_(t);for(let i=4;i+18<=n.byteLength;i+=18){let s=Ut.get(e.getUint16(i,!0));if(!s)continue;let r=WT([e.getFloat32(i+2,!0),e.getFloat32(i+6,!0),e.getFloat32(i+10,!0),e.getInt16(i+14,!0),e.getInt8(i+16),e.getUint8(i+17)],t),a=s.buf.at(-1);a&&t-a.t>260&&s.buf.push({...a,t:t-NT}),s.buf.push(r),s.buf.length>40&&s.buf.shift()}}var qN=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,PT=n=>n.f&Fy?xt.L.z+n.z:n.z;function qT(n,e){let t=n.buf;if(!t.length)return null;for(;t.length>1&&t[1].t<=e;)t.shift();let i=t[0],s=t[1],r=s&&s.t>i.t?Math.max(0,Math.min(1,(e-i.t)/(s.t-i.t))):0;s&&Math.hypot(s.x-i.x,s.y-i.y)>4&&(r=r<1?0:1);let a=s??i,o=PT(i),c=r>.5?a:i;return{x:i.x+(a.x-i.x)*r,y:i.y+(a.y-i.y)*r,z:o+(PT(a)-o)*r,yaw:qN(i.yaw,a.yaw,r),pitch:i.pitch+(a.pitch-i.pitch)*r,f:c.f,ground:!!(c.f&FT),wet:!!(c.f&UT)}}function XN(n,e,t){let i=e.f&Uy?n.spot&&Math.hypot(n.spot.x-e.x,n.spot.y-e.y)<.3&&Math.abs(n.spot.z-e.z)<.5?n.spot:sc(e.x,e.y,e.z):null,s=!!(e.f&kT);return n.spot&&n.spot!==i&&$h(n.spot),n.spot=i,i&&(s?fy(i,e.x,e.y,e.yaw):$h(i),t.sit&&n.id<sn.id&&sc(t.x,t.y,t.z)===i&&xt.up()),e.f&Uy?{h:i?.h??.475,yaw:s?e.yaw:i?.yaw??null,desk:s}:null}var Ly=0;function oc(n){if(!Wy||vn==="off")return;let e=performance.now(),t=xt.me();if(vn==="on"){if(e-wT>=NT){let i=(t.ground?FT:0)|(t.wet?UT:0)|(t.cab?Fy:0)|(t.open?MT:0)|(t.sit?Uy:0)|(t.desk?kT:0),s=t.cab?t.z-xt.L.z:t.z,r=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw)),a=[t.x.toFixed(2),t.y.toFixed(2),s.toFixed(2),r.toFixed(2),t.pitch.toFixed(2),i].join();if(a!==ky&&qi?.readyState===1){ky=a,wT=e;let o=new DataView(new ArrayBuffer(16));o.setFloat32(0,t.x,!0),o.setFloat32(4,t.y,!0),o.setFloat32(8,s,!0),o.setInt16(12,Math.round(r*1e4),!0),o.setInt8(14,Math.round(t.pitch*80)),o.setUint8(15,i),qi.send(o.buffer)}}Iy(Bn);for(let i of Ut.values()){let s=i.now=qT(i,e-(Ns??0)-GN);if(i.body.root.visible=!!s,!s)continue;i.body.say(i.name,i.mic&&$a(i.id));let r=sa?.of(i.id);if(i.drives=!!r,r){let a=r.o.position;s.x=a.x,s.y=-a.z,s.z=a.y,i.body.ride(n,r,xt.cam)}else s.seat=XN(i,s,t),i.body.pose(n,s,xt.cam)&&Dx(s.x,s.y,s.z,i.body.sp>4.4,s.f&Fy?"stepscab":s.f&MT?"out":"stepsin")}if(Bn){let i=!t.cab&&(!!Bn.hand||Bn.arm>.02);Bn.alone(i),Bn.root.visible=t.cab||i,t.cab||i?Bn.pose(n,t,null):(Bn.arm=0,Bn.last=Bn.turn=null)}}jv(n),Ly+=n,Ly>.12&&(Ly=0,vg())}var t_=()=>ds()?[...Ut.values()].filter(n=>n.now).map(n=>[n.now.x,n.now.y,n.now.z,Om(n.look)]):[],Dy="",Xl=0,Ny=!1;async function ac(n){Dy="";try{await Gv(n),n&&window.watch?.("voice_on")}catch(e){Dy=e?.name==="NotFoundError"?"No microphone found":e?.name==="NotAllowedError"?"The browser blocks the microphone. Allow it next to the address of this page.":"The microphone does not start",tf(Dy,7)}vg()}function jN(){let n=t=>t.code==="KeyV"&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&t.target.tagName!=="INPUT";addEventListener("keydown",t=>{!n(t)||t.repeat||!ds()||(Xl=t.timeStamp||1,Ny=ia.on,Ny||ac(!0))});let e=t=>{if(!Xl)return;let i=t-Xl>350;Xl=0,(Ny||i)&&ac(!1)};addEventListener("keyup",t=>{t.code==="KeyV"&&e(t.timeStamp)}),addEventListener("blur",()=>{Xl&&(Xl=0,ac(!1))})}function tf(n,e=4){jl.push([n,performance.now()+e*1e3]),jl.length>3&&jl.shift()}var KN=(n,e)=>{let t=document.createElement("div");return t.textContent=n,t.className=e,t},IT="";function vg(){let n=performance.now(),e=Ut.size,t=ia.on;jl=jl.filter(c=>c[1]>n);let i=[[vn==="on"?e?e+1+" people here":"You are the first one here":"Playing alone. Looking for the others.","n"],...$a()?[["You","t"]]:[],...[...Ut.values()].filter(c=>c.mic&&$a(c.id)).slice(0,5).map(c=>[c.name,"t"]),...jl.map(c=>[c[0],"told"])],s=JSON.stringify(i);s!==IT&&(IT=s,pi("#who").replaceChildren(...i.map(c=>KN(...c))));let r=pi("#mic");r&&(r.classList.toggle("off",!t),r.classList.toggle("talk",$a()),r.setAttribute("aria-pressed",String(t)),r.setAttribute("aria-label",t?"Turn the microphone off":"Turn the microphone on")),pi("#n").textContent=vn==="on"?e+1:"";let a=JSON.stringify([sn?.name,vn,[...Ut.values()].map(c=>[c.id,c.name,ia.hushed.has(c.id)])]),o=pi("#here");if(a!==ET){ET=a,nf(),o.hidden=vn!=="on";let c=document.activeElement?.dataset?.id;Vy.clear(),o.replaceChildren(...o.hidden?[]:[DT(0,sn.name),...[...Ut.values()].map(l=>DT(l.id,l.name))]),c&&o.querySelector(`[data-id="${c}"]`)?.focus()}for(let[c,l]of Vy){let u=Ut.get(c),h=u?u.now?Math.round(zT(u))+" m":"":"You",f=u?!!u.mic&&$a(c):$a();l.far.textContent!==h&&(l.far.textContent=h),l.bars.hidden===f&&(l.bars.hidden=!f)}}var Vy=new Map,LT=(n,e)=>`<svg class="i ${e}" aria-hidden="true"><use href="#i-${n}"/></svg>`;function DT(n,e){let t=document.createElement("div"),i=n&&ia.hushed.has(n);if(t.className="row p"+(i?" mute":""),t.innerHTML='<span></span><div class="bars" hidden><i></i><i></i><i></i></div><small></small>',t.firstChild.textContent=e,Vy.set(n,{bars:t.children[1],far:t.children[2]}),n){let s=document.createElement("button");s.type="button",s.dataset.id=n,s.setAttribute("aria-pressed",String(!i)),s.setAttribute("aria-label","Hear "+e),s.title=i?"Unmute":"Mute",s.innerHTML=LT("snd","yes")+LT("sndoff","no"),s.onclick=()=>{Xv(n,!i),vg()},t.append(s)}return t}var YN={get state(){return vn},get me(){return sn},get body(){return Bn},all:Ut,voice:Kv,talk:ac,get ws(){return qi}};var f_={};Kn(f_,{close:()=>no,init:()=>h_,key:()=>u_,on:()=>uc,open:()=>_g,panel:()=>c_,push:()=>l_});var cc=n=>document.querySelector(n),af=document.body.classList,JN=50,ps=null,_r=null,mi=null,n_=null,rn=null,lc=null,i_=null,gi=!1,ra=!1,ti=!1,s_=!1,r_=0,rf=0,uc=()=>ti;function a_(){if(!lc||!rn)return;let n=rn.value.trim().length>0;n_.classList.toggle("has",n),lc.disabled=!n}function o_(){i_&&(i_.textContent=rf?rf>99?"99+":String(rf):"")}function to(){mi&&(mi.scrollTop=mi.scrollHeight)}function XT(){gi||(clearTimeout(r_),_r?.classList.remove("dim"),!ti&&mi?.children.length&&(r_=setTimeout(()=>{ti||_r?.classList.add("dim")},12e3)))}function c_(n){ra=!!n,af.toggle("chat-panel",gi&&ra),ra?(rf=0,o_(),to(),requestAnimationFrame(()=>{ra&&to()})):gi&&ti&&no(!1)}function _g(n=!0){if(!ps||!rn)return!1;if(gi)return ra?(ti||(ti=!0,ps.stop(),af.add("chatting"),_r.classList.add("open"),to()),n&&document.activeElement!==rn&&rn.focus({preventScroll:!0}),!0):!1;if(!ti){if(!ps.can())return document.activeElement===rn&&rn.blur(),!1;ti=!0,s_=ps.free(),ps.stop(),af.add("chatting"),_r.classList.add("open"),clearTimeout(r_),_r.classList.remove("dim"),to()}return n&&document.activeElement!==rn&&rn.focus({preventScroll:!0}),!0}function no(n=!0){if(!ti)return!1;ti=!1;let e=s_;return s_=!1,af.remove("chatting"),_r.classList.remove("open"),document.activeElement===rn&&rn.blur(),gi||(to(),requestAnimationFrame(()=>{ti||to()})),!gi&&n&&e&&ps.lock(),XT(),!0}function $N(n){if(!mi)return;let e=document.createElement("div");e.className="m sys",e.textContent=n,jT(e,!0)}function jT(n,e){let i=!(gi?ra:ti)||mi.scrollHeight-mi.scrollTop-mi.clientHeight<28;for(mi.append(n);mi.children.length>JN;)mi.firstChild.remove();_r.classList.add("filled"),(i||e)&&to(),XT()}function l_({name:n,text:e,own:t,color:i}){if(!mi||!e)return;let s=document.createElement("div");s.className="m"+(t?" own":"");let r=document.createElement("b");r.textContent=n,!t&&i&&(r.style.color=i);let a=document.createElement("span");a.textContent=e,s.append(r," ",a),jT(s,!!t),gi&&!ra&&!t&&(rf++,o_())}function KT(){let n=rn.value.trim();n&&(ps.live()?(ps.send(n),rn.value="",a_()):$N("Not connected yet")),gi||no(!0)}function u_(n){return!ps||!rn?!1:ti||n.target===rn?n.isComposing?!0:n.key==="Enter"||n.code==="NumpadEnter"?(n.preventDefault(),n.stopPropagation(),KT(),!0):(n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),no(!0),gi&&ra&&ps.esc?.()),!0):!gi&&(n.key==="Enter"||n.code==="NumpadEnter")&&!n.repeat&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.isComposing?!ps.can()||n.target?.closest?.("input,textarea,select,button,a")?!1:(n.preventDefault(),n.stopPropagation(),_g(!0),!0):!1}function h_(n){if(ps=n,_r=cc("#chat"),mi=cc("#chat-log"),n_=cc("#chat-bar"),rn=cc("#chat-in"),lc=cc("#chat-send"),i_=cc("#chat-n"),!(!_r||!rn)){if(gi=af.contains("touch"),gi){let e=cc("#mchat");e&&e.append(_r),rn.placeholder="Write a message"}if(typeof ResizeObserver<"u"){let e=!0;new ResizeObserver(()=>{let t=mi.clientHeight>0;t&&(!gi&&!ti||gi&&ra&&e)&&to(),e=!t}).observe(mi)}rn.addEventListener("focus",()=>{ti||_g(!1)}),rn.addEventListener("blur",()=>{ti&&no(!1)}),rn.addEventListener("input",a_),lc.addEventListener("pointerdown",e=>e.preventDefault()),lc.onclick=()=>KT(),n_.addEventListener("pointerdown",e=>{e.target===rn||e.target===lc||lc.contains(e.target)||(e.preventDefault(),_g(!0))}),a_(),o_()}}var y_={};Kn(y_,{done:()=>Sg,esc:()=>of,hide:()=>ms,init:()=>v_,panel:()=>Mr,pause:()=>x_,peek:()=>wg,side:()=>m_,walk:()=>b_});var d_=n=>document.querySelector(n),ji=document.body.classList,hc=null,yn="",Ki=0,JT=!1,p_="Start walking",Mg=0,wg=()=>Ki>0,m_=()=>yn!=="";function Mr(n){if(yn=n===yn?"":n,ji.toggle("open",!!yn),yn)for(let e of document.querySelectorAll("#side section"))e.hidden=e.id!==yn;for(let e of document.querySelectorAll("[data-t]"))e.setAttribute("aria-expanded",String(e.dataset.t===yn));hc.shows(yn)}var g_=n=>d_("#go span").textContent=n;function YT(n){ji.contains("online")&&(Ki||(JT=hc.free()),Ki=n,ji.add("peek"),ji.remove("tip"),yn!=="people"&&Mr("people"),g_("Save"))}function ms(n=!0){Ki&&(Ki=0,ji.remove("peek"),yn&&Mr(yn),document.activeElement?.blur?.(),g_(p_),n&&JT&&hc.lock())}function Sg(){return Ki?(ms(),!0):!1}function of(){return Ki?(ms(),!0):yn?(Mr(yn),!0):!1}function b_(){yn&&Mr(yn),clearTimeout(Mg),ji.contains("begun")||(ji.add("begun"),ji.contains("online")&&!ji.contains("touch")&&(Mg=setTimeout(()=>{ji.contains("walking")&&!Ki&&(ji.add("tip"),Mg=setTimeout(()=>ji.remove("tip"),6e3))},2200)))}function x_(){ms(!1),clearTimeout(Mg),ji.remove("tip"),p_="Keep walking",g_(p_)}function v_(n){hc=n;for(let t of document.querySelectorAll("[data-t]"))t.onclick=i=>{let s=t.dataset.t;hc.walking()&&s==="people"?Ki?ms():YT(2):(ms(!1),s==="look"&&yn!==s&&hc.rest(),Mr(s)),i.detail&&t.blur()};addEventListener("keydown",t=>{t.key!=="Tab"||!hc.walking()||t.altKey||t.ctrlKey||t.metaKey||(t.preventDefault(),t.repeat||(Ki===2?ms():YT(1)))}),addEventListener("keyup",t=>{t.key==="Tab"&&Ki===1&&(document.activeElement===d_("#name")?Ki=2:ms())}),addEventListener("blur",()=>{Ki===1&&ms(!1)}),d_("#in").addEventListener("pointerdown",()=>{yn&&yn!=="look"&&Mr(yn)});let e=window.visualViewport;if(e)for(let t of["resize","scroll"])e.addEventListener(t,()=>document.body.style.setProperty("--kb",Math.max(0,innerHeight-e.height-e.offsetTop).toFixed(0)+"px"))}var R_={};Kn(R_,{clear:()=>Ag,debug:()=>nF,draw:()=>S_,init:()=>A_,on:()=>ff,panel:()=>T_,prime:()=>w_,studio:()=>tA});var Kl=n=>document.querySelector(n),_n=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),n==="button"&&(i.type="button"),i},ZN=[["cast","Person"],["skin","Skin"],["hair","Hair"],["wear","Clothes"]],__=new Map,Yi=0,Fs=null,aa="cast",Ii=null,fc=!1,wr=null,ff=()=>fc,QT=n=>window.requestIdleCallback?requestIdleCallback(n,{timeout:250}):setTimeout(n,30),eA=()=>navigator.connection?.saveData;function w_(){!document.body.classList.contains("online")||eA()||QT(()=>{if(fc||document.body.classList.contains("begun"))return;let{look:n,style:e}=Jy();Nv(),Tv(n,e).then(()=>{document.body.classList.contains("begun")||sA()},()=>{})})}var lf=0;function Ag(){lf++,Ev(new Set)}function hf(n){let e=++lf,t=[],i=new Set;if(fc&&!eA())if(aa==="cast"){let r=Gi.cast.map((a,o)=>(Yi+o+1)%Gi.cast.length).slice(0,-1);n!==void 0&&n!==Yi&&r.unshift(...r.splice(r.indexOf(n),1));for(let a of r){let o=__.get(a)??null;i.size<3?(i.add(Bl(a,o)),t.push(()=>Tv(a,o))):t.push(()=>NE(a,o))}}else for(let r of aa==="wear"?["tops","legs","shoes"]:aa==="hair"?["hair"]:[])for(let a of Gi[r])a.id!=="bald"&&t.push(()=>Sv(r+"_"+a.id));if(Ev(i),!t.length)return;let s=()=>QT(async()=>{if(!(e!==lf||!t.length||document.hidden)){try{await t.shift()()}catch{}e===lf&&t.length&&s()}});Ii.ready.then(()=>{e===lf&&Ii?.mesh&&(s(),s())})}function tA(){let n=new js,e=new Cs("#fff4e6",1.9),t=new Cs("#cfe6ff",1.3),i=new Cs("#dff0ff",.5);e.position.set(-1.4,2,2.4),t.position.set(1.6,1.8,-2.4),i.position.set(2.5,.4,1.5),n.add(new Ao("#f2f6ff","#7d8a80",1.75),e,t,i);for(let s of n.children)s.layers.enable(ec);return n}var oa=null;function nA(){if(oa)return oa;let n=tA(),e=new en(18,1,.1,40),t=new rt;e.layers.enable(ec),n.add(t);let i=new Ye(new Un(2,2),new At({depthTest:!1,depthWrite:!1,uniforms:{mid:{value:new be},ratio:{value:1}},vertexShader:"varying vec2 p; void main(){p=position.xy; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 p; uniform vec2 mid; uniform float ratio; float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);} void main(){vec2 d=(p-mid)*vec2(ratio,1.); vec3 c=mix(vec3(.225,.36,.29),vec3(.03,.05,.04),smoothstep(0.,1.45,length(d*vec2(1.,.72)))); gl_FragColor=vec4(c+(n(gl_FragCoord.xy)-.5)/170.,1.);}"}));return i.frustumCulled=!1,i.renderOrder=-9,n.add(i),oa={sc:n,cam:e,spin:t,wall:i,turn:.38,goal:.38,y:null,span:2}}var QN={cast:[.49,1.14],wear:[.49,1.14],skin:[.84,.5],hair:[.9,.34]};function S_(n,e){let t=nA(),i=innerWidth,s=innerHeight,r=Kl("#side"),a=i>s,o=a?[0,s<520?10:40,i-r.offsetWidth-28,s-(s<520?84:150)]:[0,70,i,s-r.offsetHeight-22],c=Math.max(80,o[2]-o[0]),l=Math.max(80,o[3]-o[1]);if(Ii){let[f,d]=QN[aa],p=t.y===null?1:1-Math.exp(-e*7),x=Ii.height;t.y=(t.y??0)+(f*x-(t.y??0))*p,t.span+=(Math.max(d*x,d*x*.62*l/c)-t.span)*p,t.turn+=(t.goal-t.turn)*(1-Math.exp(-e*14)),t.spin.rotation.y=Math.PI+t.turn,Ii.pose(e,{x:0,y:0,z:0,yaw:0,pitch:0,ground:!0,wet:!1},null),Ii.blob.visible=!0}let u=t.cam;u.aspect=c/l,u.position.set(0,(t.y??.9)+t.span*.05,t.span/2/Math.tan(u.fov*Math.PI/360)),u.lookAt(0,t.y??.9,0),u.setViewOffset(c,l,-o[0],-o[1],i,s),t.wall.material.uniforms.mid.value.set((o[0]+o[2])/i-1,1-(o[1]+o[3])/s),t.wall.material.uniforms.ratio.value=i/s;let h=n.toneMapping;n.toneMapping=Mi,n.render(t.sc,u),n.toneMapping=h}var uf=()=>Ko(Yi,Fs),Eg=n=>{Fs=Wa({...uf(),...n}),E_()};function E_(){Zy(Yi,Fs),iA();for(let n of wr)n()}function iA(){let n=Ii;n&&n.wear(Yi,Fs).then(()=>{Ii===n&&(Kl("#look .oops").hidden=!!n.wish)})}function Tg(n=!1){let e=(n?2.55:.38)-oa.turn;oa.goal=oa.turn+Math.atan2(Math.sin(e),Math.cos(e))}function eF(n){Tg(),__.set(Yi,Fs),Yi=n,Fs=__.get(n)??null,E_(),hf()}var M_=(n,e)=>n.setAttribute("aria-pressed",String(e));function $T(n,e,t,i){let s=_n("div","cards");return Gi[e].forEach((r,a)=>{let o=_n("button","card"),c=_n("i"),[l,u]=oE(e,a),h=r.name??`Person ${a+1}`;if(c.style.backgroundSize=`${Zr.wide*100}% ${Math.ceil(dv/Zr.wide)*100}%`,c.style.backgroundPosition=`${l/(Zr.wide-1)*100}% ${u/(Math.ceil(dv/Zr.wide)-1)*100}%`,o.append(c),o.title=h,o.setAttribute("aria-label",h),o.onclick=()=>i(r,a),e==="cast"){let f;o.onpointerenter=d=>{d.pointerType==="mouse"&&(f=setTimeout(()=>{fc&&aa==="cast"&&Yi!==a&&hf(a)},70))},o.onpointerleave=()=>clearTimeout(f),o.onfocus=()=>{o.matches(":focus-visible")&&Yi!==a&&hf(a)}}wr.push(()=>M_(o,t(r,a))),s.append(o)}),n.append(s),s}function cf(n,e,t,i,{plain:s="Original",when:r=()=>!0}={}){let a=_n("div","paint"),o=_n("h3","",e),c=_n("div","dots");a.append(o,c);let l=(p,x,m="")=>{let g=_n("button","dot "+m);return g.title=p,g.setAttribute("aria-label",p),x&&(g.style.background=x),c.append(g),g},u=s&&l(s,"","own");u&&(u.onclick=()=>Eg({[t]:void 0}));let h=i.map(p=>[p,l(p,p)]);for(let[p,x]of h)x.onclick=()=>Eg({[t]:p});let f=_n("label","dot any"),d=_n("input");d.type="color",f.title="Any colour",d.setAttribute("aria-label","Any colour"),f.append(d),c.append(f),n.append(a),d.oninput=()=>Eg({[t]:d.value}),wr.push(()=>{let p=uf(),x=p[t];a.hidden=!r(p),u&&M_(u,!x);let m=!1;for(let[v,M]of h)M_(M,v===x),m||=v===x;let g=!!x&&!m;f.classList.toggle("set",g),f.style.background=g?x:"",x&&document.activeElement!==d&&(d.value=x)})}function tF(){wr=[];let n=Kl("#look"),e=_n("div","tabs"),t={};e.setAttribute("role","tablist"),n.append(_n("h2","","Your character"),e);for(let[f,d]of ZN){let p=_n("button","",d),x=t[f]=_n("div","page");p.id="tab-"+f,x.id="page-"+f,p.setAttribute("role","tab"),p.setAttribute("aria-controls",x.id),x.setAttribute("role","tabpanel"),x.setAttribute("aria-labelledby",p.id),p.onclick=()=>{aa!==f&&(Tg(),aa=f,hf());for(let m of wr)m()},wr.push(()=>{let m=aa===f;p.setAttribute("aria-selected",String(m)),p.tabIndex=m?0:-1,x.hidden=!m}),e.append(p),n.append(x)}let i=Gi.colours,s=(f,d,p,x)=>$T(t[f],p,m=>uf()[d]===m.id,m=>{Tg(m.back),Eg({[d]:m.id,...d==="hair"||uf()[d]===m.id?{}:{[x]:void 0}})});$T(t.cast,"cast",(f,d)=>Yi===d,(f,d)=>eF(d)),cf(t.skin,"Skin colour","skin",i.skin,{plain:"Own skin colour"}),s("hair","hair","hair"),cf(t.hair,"Hair colour","hairc",i.hair,{plain:"",when:f=>f.hair!=="bald"});let r=f=>t.wear.append(_n("h3","",f)),a=_n("p","","This outfit is one piece. Choose another top, and you can change the legs.");r("Top"),s("wear","top","tops","topc"),cf(t.wear,"Colour of the top","topc",i.cloth),r("Legs"),t.wear.append(a);let o=s("wear","legs","legs","legsc");cf(t.wear,"Colour of the legs","legsc",i.cloth,{when:f=>!Qr("top",f.top).whole}),wr.push(()=>{a.hidden=!Qr("top",uf().top).whole,o.hidden=!a.hidden}),r("Shoes"),s("wear","shoes","shoes","shoesc"),cf(t.wear,"Colour of the shoes","shoesc",i.cloth);let c=_n("p","oops","These clothes did not arrive. Check your connection and choose them again."),l=_n("div","end"),u=_n("button","","Reset"),h=_n("button","go","Done");c.hidden=!0,c.setAttribute("role","alert"),u.onclick=()=>{Tg(),Fs=null,E_()},wr.push(()=>u.disabled=!Fs),h.onclick=()=>rA(),l.append(u,h),n.append(c,l),n.addEventListener("keydown",f=>{let d=f.target;if(d.tagName==="INPUT"){f.key!=="Escape"&&f.stopPropagation();return}if(!/^(Arrow|Home|End)/.test(f.key)){(f.key===" "||f.key==="Enter")&&f.stopPropagation();return}f.stopPropagation(),f.preventDefault();let p=[...d.parentNode.children].filter(M=>M.tagName==="BUTTON"),x=p.indexOf(d),m=d.classList.contains("card")?4:1,g=f.key==="Home"?0:f.key==="End"?p.length-1:x+{ArrowRight:1,ArrowLeft:-1,ArrowDown:m,ArrowUp:-m}[f.key],v=p[g];v&&(v.focus(),(d.role==="tab"||d.getAttribute("role")==="tab")&&v.click())})}var ZT=null;function sA(){ZT??=Nt("people:thumbs:pic").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"image/avif"}));Kl("#look").style.setProperty("--thumbs",`url(${e})`);for(let t of document.querySelectorAll("#look .card i"))t.textContent=""}).catch(()=>{ZT=null;for(let n of document.querySelectorAll("#look .card i"))n.textContent=n.parentNode.title})}function T_(n){if(n===fc)return;if(fc=n,document.body.classList.toggle("dressing",n),!n){Ag(),Ii.root.removeFromParent(),Ii.free(),Ii=null;return}({look:Yi,style:Fs}=$y()),wr||tF(),sA();let e=nA();e.y=null,e.turn=e.goal=.38,Ii=new tc(Yi,"",!0,null,Fs),e.spin.add(Ii.root),iA(),hf();for(let t of wr)t();Kl("#tab-"+aa).focus({preventScroll:!0})}var rA=()=>{};function A_(n){rA=n;let e=Kl("#in"),t=null;e.addEventListener("pointerdown",i=>{fc&&(t=i.clientX,e.setPointerCapture(i.pointerId))}),e.addEventListener("pointermove",i=>{t===null||!oa||(oa.goal+=(i.clientX-t)*.011,t=i.clientX)});for(let i of["pointerup","pointercancel"])e.addEventListener(i,()=>t=null)}var nF={get look(){return Yi},get style(){return Fs},get me(){return Ii},get set(){return oa}};var J_={};Kn(J_,{ITEMS:()=>bi,active:()=>j_,aim:()=>V_,aimed:()=>Er,buy:()=>Bg,close:()=>ha,count:()=>dc,find:()=>G_,follow:()=>Hg,hint:()=>W_,key:()=>K_,machines:()=>Og,models:()=>H_,move:()=>Jl,open:()=>Zl,pressed:()=>Y_,say:()=>ro,setup:()=>z_,shown:()=>Mn,step:()=>vf,toggle:()=>wF,use:()=>yA,using:()=>zg});var Rg={items:{betop:{name:"Be Top",price:2,kind:"eat"},king:{name:"King Chocolat Cookies",price:2,kind:"eat"},eyoo:{name:"Eyoo Cream Up",price:2,kind:"eat"},capri:{name:"Capri Choco",price:2,kind:"eat"},genova:{name:"Genova Autentico",price:2,kind:"eat"},bono:{name:"Bono Cover",price:2,kind:"eat"},cola:{name:"Coca-Cola",price:4,kind:"drink"},zero:{name:"Coca-Cola Zero",price:4,kind:"drink"},fanta:{name:"Fanta",price:4,kind:"drink"},sprite:{name:"Sprite",price:4,kind:"drink"},hawai:{name:"Hawai",price:4,kind:"drink"},poms:{name:"Pom's",price:4,kind:"drink"},pulpy:{name:"Cappy Pulpy",price:4,kind:"drink"},ciel:{name:"Ciel water",price:2,kind:"drink"},espresso:{name:"Espresso",price:1,kind:"coffee",top:"#a8672f",fill:.45,sec:2.2},double:{name:"Double espresso",price:1,kind:"coffee",top:"#9a5a28",fill:.7,sec:3.2},macchiato:{name:"Macchiato",price:1,kind:"coffee",top:"#d9b288",fill:.55,sec:2.6},cappuccino:{name:"Cappuccino",price:1,kind:"coffee",top:"#f1e2cb",fill:.92,sec:3.6},chococino:{name:"Chocolate cappuccino",price:1,kind:"coffee",top:"#c99a72",fill:.92,sec:3.8},mocaccino:{name:"Mocaccino",price:1,kind:"coffee",top:"#8d5a3a",fill:.9,sec:3.6},lattemacchiato:{name:"Latte macchiato",price:1,kind:"coffee",top:"#ecd9bd",fill:.92,sec:3.8},milk:{name:"Hot milk",price:1,kind:"coffee",top:"#fbf7ee",fill:.9,sec:3.2},decaf:{name:"Decaf coffee",price:1,kind:"coffee",top:"#a56a36",fill:.55,sec:2.4},decafmacchiato:{name:"Decaf macchiato",price:1,kind:"coffee",top:"#dcb991",fill:.6,sec:2.7},decafcappuccino:{name:"Decaf cappuccino",price:1,kind:"coffee",top:"#f3e6d2",fill:.92,sec:3.6},barley:{name:"Barley coffee",price:1,kind:"coffee",top:"#7a4a26",fill:.7,sec:2.8},barleymacchiato:{name:"Barley macchiato",price:1,kind:"coffee",top:"#cba57c",fill:.72,sec:3},ginseng:{name:"Ginseng coffee",price:1,kind:"coffee",top:"#c79a68",fill:.75,sec:3},tea:{name:"Lemon tea",price:1,kind:"coffee",top:"#c9822f",fill:.9,sec:3.2},water:{name:"Hot water",price:1,kind:"coffee",top:"#cfdcdd",fill:.9,sec:2.8}},coffees:[["espresso","double","macchiato","cappuccino","chococino","mocaccino","lattemacchiato","milk"],["decaf","decafmacchiato","decafcappuccino","barley","barleymacchiato","ginseng","tea","water"]],machines:{coffee:{kind:"coffee",x:.328,cols:[-.0605,.1085],rows:[1.33,1.283,1.236,1.189,1.142,1.095,1.048,1.001],w:.161,h:.043,niche:[-.076,.124,.7,.93]},coffeeart:{kind:"coffee",x:.327,cols:[-.1385,.0081],rows:[1.2603,1.2172,1.1749,1.1332,1.0908,1.0484,1.0067,.9657],w:.143,h:.0365,niche:[-.148,.042,.693,.916]},snack:{kind:"snack",x:.352,from:-.265,to:.265,tray:.24,rows:[[1.6,.19,["betop","king","eyoo","capri","bono"]],[1.39,.2,["eyoo","genova","capri","bono","betop"]],[1.17,.2,["betop","king","eyoo","capri","genova","bono"]],[.935,.225,["cola","zero","fanta","sprite","hawai","poms"]],[.7,.225,["pulpy","ciel","cola","fanta","sprite","ciel"]],[.465,.225,["ciel","hawai","poms","pulpy","zero","cola"]]]},snackc:{kind:"snack",x:.352,from:-.3,to:.16,tray:.24,rows:[[1.6,.19,["genova","bono","capri","king","eyoo"]],[1.39,.2,["bono","capri","betop","genova","king"]],[1.17,.2,["king","eyoo","bono","betop","capri"]],[.935,.225,["cola","zero","fanta","sprite","ciel"]],[.7,.225,["hawai","poms","pulpy","cola","ciel"]],[.465,.225,["ciel","sprite","zero","fanta","hawai"]]]}}};var C_={betop:{cell:[.01042,.01562,.3099,.15234],long:"x",size:[.19,.058],line:[[0,.4429],[.0109,.5],[.987,.5],[1,.4429]]},king:{cell:[.01042,.19531,.3099,.33691],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},eyoo:{cell:[.01042,.375,.3099,.5166],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},capri:{cell:[.33854,.01562,.63802,.21191],long:"x",size:[.165,.072],line:[[0,.5],[.0609,.494],[.137,.4243],[.187,.4048],[.4109,.4036],[.8109,.4191],[.837,.4289],[.887,.4767],[.9609,.4981],[1,.4995]]},genova:{cell:[.83984,.01562,.97982,.46484],long:"y",size:[.165,.077],line:[[0,.5],[.0609,.4998],[.1109,.4265],[.137,.4049],[.487,.3814],[.737,.3965],[.837,.3941],[.887,.4174],[.9609,.4972],[1,.5]]},bono:{cell:[.33854,.24414,.63802,.3877],long:"x",size:[.175,.056],line:[[0,.4988],[.0609,.4718],[.087,.4307],[.1109,.3754],[.137,.3546],[.537,.3776],[.8109,.381],[.887,.4071],[.9609,.4864],[1,.4992]]},cola:{cell:[.01562,.52344,.09896,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},zero:{cell:[.11719,.52344,.20052,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},ciel:{cell:[.21875,.52344,.30339,.97266],long:"y",size:[.21,.0593],line:[[0,.2361],[.0609,.2422],[.087,.2035],[.1109,.2313],[.137,.2819],[.1609,.3562],[.2109,.4583],[.237,.4861],[.2609,.5],[.5109,.496],[.587,.474],[.737,.4531],[.787,.4531],[.837,.4778],[.9109,.4843],[.9609,.4548],[.987,.4118],[1,.3669]]},pulpy:{cell:[.32161,.52344,.38932,.97266],long:"y",size:[.2,.0452],line:[[0,.3422],[.0109,.3536],[.137,.359],[.1609,.415],[.187,.4605],[.237,.4949],[.9609,.5],[1,.4728]]},fanta:{cell:[.40755,.52344,.48698,.97266],long:"y",size:[.21,.0557],line:[[0,.2289],[.0609,.241],[.087,.1995],[.1109,.2144],[.1609,.3801],[.187,.4381],[.2109,.473],[.287,.5],[.5109,.5],[.6109,.4499],[.6609,.401],[.687,.3863],[.737,.4002],[.8109,.4609],[.887,.4917],[.937,.4913],[.9609,.4599],[.987,.4006],[1,.3517]]},sprite:{cell:[.50521,.52344,.58594,.97266],long:"y",size:[.21,.0566],line:[[0,.2266],[.087,.2309],[.1109,.2065],[.1609,.2518],[.287,.4502],[.337,.5],[.6609,.4922],[.9109,.4909],[.9609,.4721],[.987,.4315],[1,.3954]]},hawai:{cell:[.60417,.52344,.67188,.97266],long:"y",size:[.21,.0475],line:[[0,.2108],[.037,.2176],[.0609,.1306],[.137,.1468],[.187,.2494],[.237,.3766],[.2609,.4205],[.3609,.4755],[.637,.5],[.9609,.5],[.987,.4611],[1,.4252]]},poms:{cell:[.6901,.52344,.76302,.97266],long:"y",size:[.2,.0487],line:[[0,.2512],[.0109,.2622],[.087,.2622],[.1109,.2277],[.1609,.2946],[.187,.3347],[.3609,.4721],[.437,.4872],[.6109,.4963],[.9109,.4559],[.9609,.3996],[1,.2925]]},tag2:{cell:[.8958333333333334,.546875,.9791666666666666,.6015625]},tag4:{cell:[.8958333333333334,.634765625,.9791666666666666,.689453125]}};var Lg={};Kn(Lg,{KEY:()=>Cg,MAX:()=>aF,START:()=>rF,balance:()=>pf,can:()=>D_,earn:()=>cF,money:()=>io,on:()=>Ig,pay:()=>N_,refuse:()=>U_,show:()=>F_});var rF=20,Cg="wallet",aF=1e6,aA=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e6,L_=n=>{if(!aA(n)||!n)throw new RangeError(`a price must be a whole number of dirhams above 0, not ${n}`);return n},Us=20,P_=!0,I_=new Set;function oF(){try{let n=JSON.parse(localStorage.getItem(Cg))?.balance;return aA(n)?n:null}catch{return null}}var Pg=()=>(P_&&(Us=oF()??Us),Us);function oA(n,e,t){Us=n;try{localStorage.setItem(Cg,JSON.stringify({balance:n})),P_=!0}catch{P_=!1}cA(e,t)}var cA=(n,e="")=>{for(let t of[...I_])try{t({balance:Us,change:n,what:e})}catch(i){console.error(i)}};Pg();var pf=()=>Us,D_=n=>Us>=L_(n),io=n=>`${n} DH`;function N_(n,e){return L_(n),Pg()<n?!1:(oA(Us-n,-n,e),!0)}function cF(n,e){return L_(n),oA(Math.min(1e6,Pg()+n),n,e),Us}function Ig(n){return I_.add(n),()=>I_.delete(n)}globalThis.addEventListener?.("storage",n=>{if(n.key!==Cg)return;let e=Us;Pg()!==e&&cA(0)});var df=null,lA=n=>{df&&(df.classList.remove("pop","no"),df.offsetWidth,df.classList.add(n))};function F_(n){df=n;let e=()=>{n.querySelector("b").textContent=io(Us)};e(),Ig(({change:t})=>{e(),t&&lA("pop")})}var U_=()=>lA("no");var bi=Rg.items,Ji=n=>document.querySelector(n),uA=2.3,pA=(n,e,t)=>Math.max(e,Math.min(t,n)),gf=n=>(n=pA(n,0,1),n*n*(3-2*n)),la,Ng,B_,k_=!1,$l=null,Sr=null,Og=[],so=[],bf=[],Er=null,ua={},O_=!0,lF=(n,e)=>Number.isInteger(n)&&n>0?Math.min(n,e):0;function Fg(){if(!O_)return;let n;try{n=JSON.parse(localStorage.getItem("bag"))}catch{return}if(n){ua={};for(let e in bi){let t=lF(n.items?.[e],999);t&&(ua[e]=t)}}}function mA(){try{localStorage.setItem("bag",JSON.stringify({items:ua})),O_=!0}catch{O_=!1}}var dc=n=>n?Math.max(0,(ua[n]||0)-so.filter(e=>e.id===n).length):Object.keys(ua).reduce((e,t)=>e+dc(t),0);function z_(n){({sc:la,cam:Ng,hooks:B_,touch:k_}=n),Fg();for(let[t,,i,s,r,a]of n.inst){let o=Rg.machines[t];if(!o)continue;let c=new rt;c.position.set(i,r,-s),c.rotation.y=a*Math.PI/180,c.updateMatrixWorld(!0),la.add(c);let l=[];if(o.kind==="coffee")Rg.coffees.forEach((u,h)=>u.forEach((f,d)=>l.push({id:f,y:o.cols[h],z:o.rows[d],w:o.w,h:o.h})));else for(let[u,h,f]of o.rows){let d=(o.to-o.from)/f.length;f.forEach((p,x)=>l.push({id:p,y:o.from+(x+.5)*d,z:u+h/2,w:d,h,floor:u}))}Og.push({n:t,d:o,at:c,x:i,y:s,z:r,slots:l,back:c.matrixWorld.clone().invert(),work:null})}let e=new Bt({color:"#ffffff",toneMapped:!1,fog:!1});ca=new rt;for(let t=0;t<4;t++)ca.add(new Ye(new ki(1,1,1),e));ca.visible=!1,la.add(ca),Ig(()=>{Mn&&kg()}),addEventListener("storage",t=>{t.key==="bag"&&(Fg(),Ug(),Mn&&kg())}),Ji("#bag").onclick=()=>Zl(),Ji("#inv .x").onclick=()=>ha(),Ji("#inv").addEventListener("pointerdown",t=>{t.target.id==="inv"&&ha()}),Ug()}var gA=null,H_=n=>{$l=n,n["T|snack"].traverse(e=>{/^img:items/.test(e.material?.name)&&(gA=e.material)})},ca=null,gs=new I,mf=new I;function G_(n,e,t){let i=null;if(!$l)return null;for(let s of Og){if(Math.abs(t-s.z)>1.2||Math.hypot(n.x-s.at.position.x,n.z-s.at.position.z)>uA+1||(gs.copy(n).applyMatrix4(s.back),mf.copy(e).transformDirection(s.back),mf.x>-.05))continue;let r=(s.d.x-gs.x)/mf.x;if(r<0||r>uA)continue;let a=-(gs.z+mf.z*r),o=gs.y+mf.y*r,c=s.slots.find(l=>Math.abs(a-l.y)<l.w/2&&Math.abs(o-l.z)<l.h/2);c&&(!i||r<i.d)&&(i={m:s,s:c,d:r})}return i}function V_(n){if(Er=n,ca.visible=!!n,!n)return;let{m:e,s:t}=n,i=.004,s=t.w/2-i,r=t.h/2-i,a=e.d.x+.008;ca.position.copy(e.at.position),ca.quaternion.copy(e.at.quaternion),ca.children.forEach((o,c)=>{let l=c<2,u=c%2?1:-1;o.position.set(a,t.z+(l?0:u*r),-(t.y+(l?u*s:0))),o.scale.set(.002,l?r*2+i:i,l?i:s*2+i)}),ca.children[0].material.color.set(e.work?"#ffb020":"#ffffff")}function W_(n,e,t){if(Er){let{m:s,s:r}=Er,a=bi[r.id];return s.work?`Your ${bi[s.work].name.toLowerCase()} is on its way`:D_(a.price)?(k_?"Tap here":"Press E or click")+` to buy ${a.name}, ${io(a.price)}`:`${a.name} costs ${io(a.price)}, you have ${io(pf())}`}let i=$l&&Og.find(s=>Math.abs(n-s.z)<1.2&&uF(s,e,t));return i?(k_?"Look at or tap ":"Look at ")+(i.d.kind==="coffee"?"a coffee button":"a snack or a drink")+" to buy it":""}var uF=(n,e,t)=>(gs.set(e,n.z,-t).applyMatrix4(n.back),gs.x>.3&&gs.x<1.7&&Math.abs(gs.z)<.7),Yl=(n,e,t,i)=>(gs.set(e,i,-t).applyMatrix4(n.at.matrixWorld),[gs.x,-gs.z,gs.y]),q_=n=>(n.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.frustumCulled=!1)}),n),bA=n=>{let e=$l["T|item_"+n].clone();return e.position.set(0,0,0),q_(new rt().add(e))};function Bg(n=Er){if(!n||!$l)return!1;let{m:e,s:t}=n,i=bi[t.id];if(e.work)return!0;let s=Yl(e,e.d.x,t.y,t.z);return N_(i.price,i.name)?(Fg(),ua[t.id]=(ua[t.id]||0)+1,mA(),Hi("coin",s),window.watch("item_bought",{item:i.name,price:i.price,kind:i.kind}),i.kind==="coffee"?fF(e,t,i):hF(e,t),!0):(Hi("refuse",s),U_(),ro(`Not enough money. You have ${io(pf())}`),!0)}function hF(n,e){let t=bA(e.id);t.traverse(c=>{c.isMesh&&(c.material=gA)});let i=C_[e.id],s=e.w>.25,r=i.size[0];!s&&i.long==="x"&&(t.children[0].rotation.x=Math.PI/2),s&&t.scale.setScalar(1.3);let o=e.floor+(s?.107:r/2);t.position.set(.27,o,-e.y),n.at.add(t),Hi("spiral",Yl(n,.3,e.y,o)),so.push({o:t,m:n,id:e.id,t:0,z:o,v:0,phase:"push"})}function fF(n,e,t){let[i,s,r]=n.d.niche,a=(i+s)/2,o=xA(e.id,0);o.position.set(.24,r+.012+.05,-a),n.at.add(o),n.work=e.id;let c=[-1,1].map(l=>{let u=new Ye(new Br(.0022,.0018,1,8),new An({color:"#4a2412",roughness:.15}));return u.position.set(.24,0,-a+l*.014),u.visible=!1,n.at.add(u),u});so.push({o,m:n,id:e.id,t:0,phase:"brew",sec:t.sec,fill:t.fill,pipes:c,base:r+.012,y:a,done:{}})}var X_={h:.086,r0:.026,r1:.037},dF=new An({color:"#f6f1e6",roughness:.75}),pF=new An({color:"#7a4a2b",roughness:.9});function xA(n,e){let t=new rt,{h:i,r0:s,r1:r}=X_,a=(l,u)=>new be(l,u),o=l=>s+(r-s)*l/i;t.add(new Ye(new ll([a(1e-4,.003),a(s-.002,.003),a(r-.0012,i),a(r+.0016,i+8e-4),a(r+.0016,i-.002),a(r,i-.0025),a(s,0),a(1e-4,0)].reverse(),32),dF)),t.add(new Ye(new ll([a(o(i*.24)+9e-4,i*.24),a(o(i*.72)+9e-4,i*.72)],32),pF));let c=new Ye(new Ia(1,32),new An({color:bi[n].top,roughness:.3}));c.rotation.x=-Math.PI/2,t.add(c);for(let l of t.children)l!==c&&(l.material.side=mt);return t.userData.level=l=>{let u=.006+(i-.014)*l;c.position.y=u,c.scale.setScalar(o(u)-.0014),c.visible=l>.02},t.userData.level(e),q_(t)}function mF(n){la.remove(n.o),Ug(!0),ro(`${bi[n.id].name} is in your bag`),Mn&&kg()}var gF=(n,e=.7)=>new An({color:n,roughness:e,side:mt}),bF={},vA=(n,e)=>bF[n]??=gF(n,e);function hA(n,e){let t=new rt,i=(o,c,l,u=0,h=0,f=0)=>{let d=new Ye(o,vA(c,l));return d.position.set(u,h,f),t.add(d),d},s=Math.PI*2*e,r=Math.PI*.5,a=(o,c,l,u)=>i(new Br(o,o,c,Math.max(6,Math.round(40*e)),1,!1,r,s),l,.8,0,0,u).rotation.x=Math.PI/2;if(n==="eyoo")a(.027,.005,"#1d1512",-.0065),a(.0255,.006,"#f8f4ec",0),a(.027,.005,"#1d1512",.0065);else if(n==="king"){a(.032,.01,"#c78a45",0);for(let o=0;o<16;o++){let c=o*.618%1,l=r+c*Math.PI*2,u=.028*Math.sqrt((o+.5)/16);c<e-.03&&i(new zr(.0032,8,6),"#3a1c0e",.4,Math.sin(l)*u,-Math.cos(l)*u,.005)}}else if(n==="betop"){let o=i(new Bu(.02,.0105,14,Math.max(6,Math.round(36*e)),s),"#4a2212",.28);if(o.rotation.z=r,e<1)for(let c of[r,r+s])i(new Ia(.0088,14),"#d99a4c",.8,Math.cos(c)*.02,Math.sin(c)*.02,0).rotation.set(Math.PI/2,c+(c===r?Math.PI:0),0,"ZXY")}else{let o=.085*e,c=-.0425+o/2,l={capri:.03,genova:.034,bono:.024}[n],u=n!=="capri",h=n==="genova"?5:7;for(let f=0;f<h;f++){let d=-l/2+(f+.5)*l/h,p=f%2;i(new ki(o-(u?.002:0),l/h,.026),p?"#4a2616":n==="genova"?"#eec95f":"#e0b36d",.85,c,d,0)}if(u){for(let f of[-1,1])i(new ki(o,.003,.032),"#5a2b16",.3,c,f*(l/2+.0015),0);for(let f of[-1,1])i(new ki(o,l+.006,.003),"#5a2b16",.3,c,0,f*.0145);i(new ki(.003,l+.006,.032),"#5a2b16",.3,-.0425,0,0)}}return t.rotation.set(.3,/eyoo|king|betop/.test(n)?.35:-.6,.1),q_(t)}var xF=(n,e)=>{for(let t=0;t<9;t++){let i=new Ye(new ki(.003,.003,.003),vA(n,.8));i.scale.setScalar(.5+Math.random()),i.position.copy(e),la.add(i),bf.push({m:i,t:0,v:new I((Math.random()-.5)*.5,Math.random()*.35,(Math.random()-.5)*.5)})}},zg=()=>Sr?.id??null,j_=()=>!!(Sr||so.length||bf.length);function yA(n){let e=bi[n];if(Fg(),!dc(n)||!$l)return!1;if(Sr)return ro(`Finish your ${bi[Sr.id].name} first`),!1;--ua[n]<=0&&delete ua[n],mA(),Ug(),ha();let t=new rt,i=e.kind==="coffee"?xA(n,e.fill):bA(n);return e.kind==="coffee"?i.position.y=-X_.h/2:i.rotation.y=-Math.PI/2,t.add(i),la.add(t),Sr={id:n,i:e,g:t,o:i,t:0,n:0,mouth:0,tilt:0},!0}var vF={eyoo:"#1d1512",king:"#c78a45",betop:"#4a2212",capri:"#e0b36d",genova:"#eec95f",bono:"#46200f"};function yF(n){let e=Sr,t=e.t;e.t+=n;let i=c=>t<c&&e.t>=c,s=e.i.kind==="eat",r=s?[1.5,2.15,2.8]:[1.1,1.75,2.4],a=s?3.2:3.3;s?(i(.55)&&Hi("wrapper"),i(1)&&(e.g.remove(e.o),e.o=hA(e.id,1),e.g.add(e.o))):e.i.kind==="drink"&&i(.55)&&Hi("cap");for(let c of r)i(c)&&(e.n++,s?(Hi("bite"),e.g.remove(e.o),xF(vF[e.id],e.g.position),e.n<3&&(e.o=hA(e.id,1-e.n/3),e.g.add(e.o))):(Hi("gulp"),e.i.kind==="coffee"&&e.o.userData.level(e.i.fill*(1-e.n/3))));let o=0;for(let c of r)o=Math.max(o,1-Math.abs(e.t-c)/.34);o=gf(o),e.mouth+=(o-e.mouth)*(1-Math.exp(-n*14)),s||(e.tilt+=((e.t>r[0]-.4&&e.t<r[2]+.3?.55+.5*o:0)-e.tilt)*(1-Math.exp(-n*9))),e.t>=a&&(la.remove(e.g),Sr=null,ro(`${e.i.name}, finished. Bsaha!`))}function vf(n){for(let e of[...so]){e.t+=n;let t=e.o.position;if(e.phase==="push")t.x=.27+.062*gf(e.t/.6),e.t>.6&&(e.phase="fall");else if(e.phase==="fall")e.v+=9.8*n,t.y-=e.v*n,e.o.rotation.z-=n*1.1,t.y<.3&&(Hi("drop",Yl(e.m,.4,-t.z,.2)),e.phase="tray",e.t=0,e.o.visible=!1);else if(e.phase==="tray")e.t>.4&&(t.set(e.m.d.x+.05,e.m.d.tray,t.z),e.o.rotation.z=0,e.o.visible=!0,fA(e));else if(e.phase==="brew"){let i=e.done,s=(e.t-.55)/e.sec;t.y=e.base+.05*(1-Math.min(1,(e.t/.22)**2)),e.t>.22&&!i.a&&(i.a=1,Hi("cup",Yl(e.m,.3,e.y,e.base))),s>=0&&!i.b&&(i.b=1,Hi("pour",Yl(e.m,.3,e.y,e.base+.1),e.sec));let r=e.fill*pA(s,0,1),a=e.m.d.niche[3]-.06,o=e.base+.006+(X_.h-.014)*r;e.o.userData.level(r);for(let c of e.pipes)c.visible=s>0&&s<1,c.scale.y=a-o,c.position.y=(a+o)/2,c.scale.x=c.scale.z=.85+.3*Math.random();s>=1&&!i.c&&(i.c=1,Hi("ready",Yl(e.m,.3,e.y,e.base))),e.t>.55+e.sec+.55&&(e.pipes.forEach(c=>{e.m.at.remove(c),c.geometry.dispose()}),e.m.work=null,fA(e))}else e.phase==="take"&&e.t>=.55&&(so.splice(so.indexOf(e),1),mF(e))}for(let e of[...bf])e.t+=n,e.v.y-=9.8*n,e.m.position.addScaledVector(e.v,n),e.t>.7&&(la.remove(e.m),bf.splice(bf.indexOf(e),1));Sr&&yF(n)}function fA(n){n.phase="take",n.t=0,la.attach(n.o),n.from=n.o.position.clone(),n.k=n.o.scale.x}var Dg=new I;function Hg(){for(let n of so)if(n.phase==="take"){let e=gf(n.t/.55);Dg.set(.16,-.26,-.42).applyMatrix4(Ng.matrixWorld),n.o.position.lerpVectors(n.from,Dg,e),n.o.position.y+=.08*Math.sin(e*Math.PI),n.o.scale.setScalar(n.k*(1-.45*e))}if(Sr){let n=Sr,e=gf(n.t/.35)*(1-(n.i.kind==="eat"?0:gf((n.t-2.95)/.35))),t=n.mouth,i=n.i.kind!=="eat";Dg.set(.11-.09*t,-.42+.31*e+(i?-.035:.02)*t,-.36+.12*t).applyMatrix4(Ng.matrixWorld),n.g.position.copy(Dg),n.g.quaternion.copy(Ng.quaternion),i&&n.g.rotateX(n.tilt)}}var Mn=!1,xf=null,dA=0;function Ug(n){let e=dc(),t=Ji("#bag"),i=Ji("#bag i");i.textContent=e>99?"99+":e,i.hidden=!e,t.setAttribute("aria-label",`Open your bag. ${e===1?"1 thing":e+" things"} inside`),n&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"))}function ro(n){let e=Ji("#note");e.textContent=n,e.classList.add("on"),clearTimeout(dA),dA=setTimeout(()=>e.classList.remove("on"),2600)}var _F=n=>`<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true"><path d="M13 14h34l-5 40a3 3 0 0 1-3 2.6H21a3 3 0 0 1-3-2.6z" fill="#f6f1e6" stroke="#d8cdb8"/><path d="M14.7 25h30.600l-2.200 18H16.900z" fill="#7a4a2b"/><ellipse cx="30" cy="14" rx="17.5" ry="5.5" fill="#fffaf0" stroke="#d8cdb8"/><ellipse cx="30" cy="14.6" rx="14.8" ry="3.9" fill="${n}"/></svg>`;function MF(n){let e=document.createElement("span");if(e.className="pic",bi[n].kind==="coffee")return e.innerHTML=_F(bi[n].top),e;let[t,i,s,r]=C_[n].cell,a=(s-t)*1536,o=(r-i)*1024,c=Math.min(84/a,84/o),l=document.createElement("span");return Object.assign(l.style,{width:a*c+"px",height:o*c+"px",backgroundSize:`${1536*c}px ${1024*c}px`,backgroundPosition:`${-t*1536*c}px ${-i*1024*c}px`}),xf&&(l.style.backgroundImage=`url(${xf})`),l.className="cut",e.append(l),e}function kg(){let n=Ji("#inv ul"),e=Object.keys(bi).filter(dc),t=document.activeElement?.dataset?.id;n.replaceChildren(...e.map(i=>{let s=bi[i],r=document.createElement("li"),a=document.createElement("b"),o=document.createElement("button");a.textContent=s.name;let c=document.createElement("small");return c.textContent="\xD7 "+dc(i),o.type="button",o.textContent=s.kind==="eat"?"Eat":"Drink",o.setAttribute("aria-label",`${o.textContent} ${s.name}, you have ${dc(i)}`),o.dataset.id=i,o.onclick=()=>yA(i),r.append(MF(i),a,c,o),r})),Ji("#inv .none").hidden=!!e.length,Ji("#inv .sum").textContent=`You have ${io(pf())} in your wallet.`,t&&n.querySelector(`[data-id=${t}]`)?.focus()}function Zl(){Mn||!B_.open()||(Mn=!0,Ji("#inv").hidden=!1,document.body.classList.add("bagged"),kg(),(Ji("#inv li button")??Ji("#inv .x")).focus({preventScroll:!0}),xf||Nt("items").then(n=>{xf=URL.createObjectURL(new Blob([n],{type:"image/avif"})),Mn&&document.querySelectorAll("#inv .cut").forEach(e=>e.style.backgroundImage=`url(${xf})`)}).catch(n=>console.warn("no product pictures",n)))}function ha(){Mn&&(Mn=!1,Ji("#inv").hidden=!0,document.body.classList.remove("bagged"),document.activeElement?.blur?.(),B_.close())}var wF=()=>Mn?ha():Zl();function K_(n){return Mn?(!n.repeat&&(n.code==="Escape"||n.code==="KeyI")?ha():/^Arrow/.test(n.code)?(Jl(/Left|Up/.test(n.code)?-1:1),n.preventDefault()):n.code==="Tab"&&(Jl(n.shiftKey?-1:1),n.preventDefault()),!0):!1}function Jl(n){let e=[...document.querySelectorAll("#inv button")],t=e.indexOf(document.activeElement);e[(t+n+e.length)%e.length]?.focus()}var Y_=()=>document.activeElement?.closest?.("#inv")&&document.activeElement.click();var dM={};Kn(dM,{S:()=>WF,alive:()=>fM,init:()=>uM,news:()=>lM,shade:()=>Ef,update:()=>hM});var IA=118,SF=32,$_=.5,mc=SF*240/IA,Mf=[[22.4,7.8,4.05,.45],[35,7.8,14.25,.3]],_A=12.6,zn={x:40.1,y:7.8,z:13.5,w:5.5,h:1.8,px:[1280,720]},sM=zn.h*16/9,Z_=Math.PI*2,Q_=(n,e,t)=>Math.max(e,Math.min(t,n)),Gg=n=>n*n*(3-2*n),Tr=new Float32Array(36),LA={value:1};ls.physical.uniforms.uDJ={value:Tr};var rM=Ve;rM.lights_physical_pars_fragment+=`
uniform vec4 uDJ[9]; float djKeep=0.;
vec3 djHue(float h){return pow(clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.),vec3(1.6));}
vec3 disco(vec3 P,vec3 N,float far){
  float top=P.y<-.3?-.9:P.y<4.95?${Mf[0][2].toFixed(2)}:P.y<8.25?7.7:P.y<11.5?10.95:P.y<14.8?${Mf[1][2].toFixed(2)}:19.;
  vec2 c0=vec2(${Mf[0][0].toFixed(1)},${(-Mf[0][1]).toFixed(1)}); vec3 d=P-vec3(c0+${_A.toFixed(1)}*floor((P.xz-c0)/${_A.toFixed(1)}+.5),top).xzy; float L=max(length(d),.05); d/=L;
  float face=.42+.58*clamp(dot(N,-d),0.,1.), near=1./(1.+L*L*.028); vec3 sum=vec3(0.);
  // the spots of the mirror ball: rows from pole to pole, each turning a little differently
  float lat=asin(clamp(d.y,-1.,1.))/3.14159*17., row=floor(lat), n=max(3.,floor(30.*cos((row+.5)/17.*3.14159))), lon=(atan(d.z,d.x)/6.28318+uDJ[0].y*(mod(row,2.)<.5?1.:.86))*n;
  float id=mod(floor(lon),n), h=fract(sin(id*12.99+row*78.23)*43758.5), q=length(vec2(fract(lon)-.5,fract(lat)-.5)), soft=.1+min(.4,far*.012);
  sum+=mix(vec3(1.),djHue(h),.72)*(1.-smoothstep(.2-soft*.5,.2+soft,q))*(.55+.45*h)*(2.1+.5*uDJ[0].z);
  for(int i=0;i<4;i++){float a=dot(d,uDJ[1+i].xyz); sum+=uDJ[5+i].rgb*(smoothstep(.87,.985,a)*3.2+smoothstep(-.3,1.,a)*.2);}
  return sum*face*near;}
`;rM.opaque_fragment=`#ifdef STANDARD
if(uDJ[0].x>0.){vec3 djP=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz, djN=(vec4(normal,0.)*viewMatrix).xyz, glow=totalEmissiveRadiance;
  outgoingLight=mix(outgoingLight,max(outgoingLight-glow,0.)*vec3(.06,.05,.10)+glow/(1.+2.*glow)+reflectedLight.indirectSpecular*djKeep+diffuseColor.rgb*disco(djP,djN,length(vViewPosition)),uDJ[0].x);}
#endif
`+rM.opaque_fragment;function EF(n){n.traverse(e=>{let t=e.material;!t?.isShaderMaterial||t.uniforms.tDiffuse||t.uniforms.uDim||t.userData.disco||(t.uniforms.uDim=LA,t.fragmentShader=`uniform float uDim;
`+t.fragmentShader.replace(/\}\s*$/,"gl_FragColor.rgb*=uDim;}"))})}var ni=null,Mt=null,ks=0,ao=null,aM=[],eM=0,tM=1,Ql=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,TF=n=>((n+2**31)%2**32+2**32)%2**32-2**31,DA=()=>TF(ni.net.now()-Mt.t),fa=()=>(Mt.since+DA())/1e3,AF=()=>Mt&&Mt.song+"|"+Math.round((Mt.t-Mt.since)/250);function lM(n){n&&typeof n=="object"?Mt={...n,song:/^[\w-]{11}$/.test(n.song??"")?n.song:null}:Mt=null}var MA=null,Vg=null,xi=null,gc=null,wA=0;function nM(n=.5){if(!xi)return;let e=xi.context.currentTime;gc.gain.cancelScheduledValues(e),gc.gain.setTargetAtTime(0,e,n/4),xi.stop(e+n),xi=null}function RF(n,e){let t=ni.sound.ctx,i=ni.sound.master;if(!n||!t||!i)return nM(1.2);if(t.state!=="running")return nM(.05);if(!Vg){MA??=Nt("audio/disco").then(a=>t.decodeAudioData(a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength))).then(a=>{Vg=a},a=>{console.warn("no disco music",a),setTimeout(()=>{MA=null},2e4)});return}let s=t.currentTime,r=((fa()+.05)%mc+mc)%mc;if(xi){let a=Math.abs((s+.05-wA)%mc-r);a=Math.min(a,mc-a),a>.09&&nM(.15)}xi||(xi=t.createBufferSource(),xi.buffer=Vg,xi.loop=!0,xi.loopStart=$_,xi.loopEnd=$_+mc,gc=t.createGain(),gc.gain.value=0,xi.connect(gc),gc.connect(i),xi.start(s+.05,$_+r),wA=s+.05-r),gc.gain.setTargetAtTime(e*.75,s,.15)}var SA=null;var Pt=null,CF=()=>SA??=new Promise((n,e)=>{if(window.YT?.Player)return n();let t=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{t?.(),n()};let i=document.createElement("script");i.src="https://www.youtube.com/iframe_api",i.onerror=()=>e(new Error("YouTube does not answer")),document.head.append(i),setTimeout(i.onerror,12e3)}).catch(n=>{throw SA=null,n}),wn=null,Sf=()=>performance.now()/1e3;function NA(){if(Pt){Pt=null;try{wn?.p?.pauseVideo()}catch{}wn&&(wn.box.style.visibility="hidden")}}function PF(){try{wn?.p?.destroy()}catch{}wn?.box.remove(),wn=null}var EA=n=>{n.cue=Sf(),n.p.cueVideoById(n.song)};function IF(n){NA();let e=Pt={k:n,song:Mt.song,cue:0,p:null,ready:!1,state:-1,asked:0,tries:0,silent:!!wn?.silent,bad:!1,tired:!1,met:!1,vol:-1,mute:null,sought:0,stuck:0,loose:!1,heard:Sf()};if(wn){e.p=wn.p,wn.box.style.visibility="",wn.ready&&(e.ready=!0,EA(e));return}let t=wn={p:null,ready:!1,silent:!1,box:document.createElement("div")},i=document.createElement("iframe");t.box.id="tv",Object.assign(t.box.style,{position:"fixed",left:0,top:0,width:zn.px[0]+"px",height:zn.px[1]+"px",transformOrigin:"0 0",pointerEvents:"none",background:"#000"}),Object.assign(i,{title:"The video on the stage screen",allow:"autoplay; encrypted-media",referrerPolicy:"strict-origin-when-cross-origin",tabIndex:-1}),i.style.cssText="width:100%;height:100%;border:0;display:block",i.src=`https://www.youtube-nocookie.com/embed/${e.song}?`+new URLSearchParams({enablejsapi:1,controls:0,playsinline:1,disablekb:1,fs:0,rel:0,iv_load_policy:3,...location.protocol==="file:"?{}:{origin:location.origin}}),t.box.append(i),ni.R.domElement.before(t.box);let s=a=>{wn===t&&Pt&&!Pt.bad&&(Pt.bad=!0,console.warn("no video",a?.data??a))},r=a=>{wn===t&&!t.ready&&(s(a),PF())};CF().then(()=>{wn===t&&(t.p=new window.YT.Player(i,{host:"https://www.youtube-nocookie.com",events:{onReady:()=>{t.ready=!0;let a=Pt;a&&(a.p=t.p,a.ready=!0,a.song!==e.song&&EA(a))},onAutoplayBlocked:()=>oM(),onError:s,onStateChange:a=>{let o=Pt,c=o?.state;!o||o.cue&&a.data!==5||(o.cue=0,o.state=a.data,(a.data===-1&&c===3||a.data===2)&&o.asked&&!o.loose&&Sf()-o.asked<4&&oM())}}}),setTimeout(()=>r("no answer"),15e3))}).catch(r)}function oM(){let n=Pt;!n?.ready||n.silent||n.bad||(n.silent=wn.silent=n.mute=!0,n.asked=Sf(),n.p.mute(),n.p.playVideo())}function LF(){let n=Pt;!n?.ready||!n.silent&&!n.tired||ni.sound.quiet||fa()<0||navigator.userActivation?.isActive===!1||(n.silent=wn.silent=n.mute=n.bad=n.tired=!1,n.tries=0,n.asked=Sf(),n.p.unMute(),n.p.playVideo())}var pc=null;function DF(){let n=!!(Pt&&(Pt.silent||Pt.tired)&&!ni.sound.quiet&&fa()>=0&&document.body.classList.contains("walking"));if(!pc){if(!n)return;pc=document.createElement("div"),pc.id="dj",pc.textContent=matchMedia("(pointer:coarse)").matches?"Tap to hear the DJ":"Click to hear the DJ",pc.style.cssText="position:fixed;left:50%;top:62%;transform:translateX(-50%);padding:9px 16px;border-radius:99px;background:#0a130ee0;color:#fff;font-size:15px;white-space:nowrap;pointer-events:none;z-index:2",document.body.append(pc)}pc.hidden=!n}function NF(n){let e=Pt,t=e.p,i=performance.now()/1e3,s=fa();if(!e.ready||e.bad)return;if(e.cue){if(i-e.cue<5)return;e.cue=0}let r=e.silent||ni.sound.quiet;r!==e.mute&&(e.mute=r,r?t.mute():t.unMute());let a=e.met?Math.round(n*100):0;if(a!==e.vol&&(e.vol=a,t.setVolume(a)),s<0)return;let o=t.getDuration?.()||0,c=t.getVideoData?.()?.isLive,l=o&&!c?s%o:s,u=()=>{e.sought=i,c||t.seekTo(l,!0)};if(e.state===3&&e.sought&&!e.loose){if(e.stuck||=i,i-e.stuck>7){e.loose=e.met=!0,e.asked=i,t.loadVideoById(e.song);return}}else e.stuck=0;if(e.state===1){e.tries=0;let h=c||!o?0:Math.abs(t.getCurrentTime()-l);e.loose||Math.min(h,o-h)<(e.sought?3:1.2)||e.sought&&i-e.asked>9?e.met=!0:i-e.sought>6&&u();return}if(!(e.state===3&&i-e.asked<12||e.asked&&i-e.asked<4)){if(e.tries&&!e.silent)return oM();if(e.tries>4){e.bad=e.tired=!0;return}e.tries++,e.asked=i,t.playVideo()}}function FF(){let n=Pt,e=performance.now()/1e3;return n?n.bad||n.silent?!0:((ni.sound.quiet||fa()<0||n.ready&&n.state===1&&n.met&&!n.p.isMuted?.())&&(n.heard=e),e-n.heard>2.5):!1}var TA=new Ee,AA=new Ee,iM=new I;function UF(){if(!Pt||!wn)return;let{cam:n}=ni,e=innerWidth,t=innerHeight,[i,s]=zn.px,r=wn.box.style;if(iM.setFromMatrixPosition(n.matrixWorld),iM.x>zn.x-.05||iM.x<zn.x-60){r.transform="scale(.25)";return}AA.set(0,0,0,zn.x,0,-zn.h/s,0,zn.z+zn.h/2,sM/i,0,0,-zn.y-sM/2,0,0,0,1),TA.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(AA);let a=TA.elements,o=[];for(let c of[0,4,8,12]){let l=a[c],u=a[c+1],h=a[c+3];o.push(c===8?0:(l+h)*e/2,c===8?0:(h-u)*t/2,c===8?1:0,c===8?0:h)}r.transform=`matrix3d(${o.map(c=>+c.toPrecision(9)).join()})`}var cM={value:0},FA={value:0},wf={value:0},UA={value:0},kF={value:Tr};function OF(){ao=new rt,ao.visible=!1;let n=a=>{let o=new At(a);return o.userData.disco=!0,o},e=n({uniforms:{uDJ:kF,uOn:wf},vertexShader:"varying vec2 vU; varying vec3 vW; varying mat3 vM; void main(){vU=uv; vM=mat3(modelMatrix); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec4 uDJ[9]; uniform float uOn; varying vec2 vU; varying vec3 vW; varying mat3 vM; void main(){vec2 k=vec2(36.,20.), c=(floor(vU*k)+.5)/k, f=abs(fract(vU*k)-.5); float a=c.x*6.28318, b=c.y*3.14159; vec3 N=normalize(vM*vec3(-cos(a)*sin(b),cos(b),sin(a)*sin(b))), r=reflect(normalize(vW-cameraPosition),N); float h=fract(sin(dot(floor(vU*k),vec2(12.99,78.23)))*43758.5);
     vec3 o=vec3(.10,.11,.15)*(.4+h)+vec3(.35,.38,.45)*pow(max(0.,r.y*.5+.5),3.); for(int i=0;i<4;i++)o+=uDJ[5+i].rgb*pow(max(0.,dot(r,normalize(uDJ[1+i].xyz*vec3(1.,-.6,1.)))),14.)*1.6; o+=pow(max(0.,sin(h*40.+uDJ[0].y*90.)),24.)*.9; gl_FragColor=vec4(o*(1.-smoothstep(.40,.5,max(f.x,f.y))*.75)*(.3+.7*uOn),1.);}`}),t=n({transparent:!0,depthWrite:!1,side:mt,blending:Co,uniforms:{c:{value:new ve},uOn:wf},vertexShader:"varying float vL; varying vec3 vN,vV; void main(){vL=uv.y; vec4 m=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=-m.xyz; gl_Position=projectionMatrix*m;}",fragmentShader:"uniform vec3 c; uniform float uOn; varying float vL; varying vec3 vN,vV; void main(){float e=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(c*uOn,.34*e*e*vL*vL*smoothstep(.2,1.2,length(vV)));}"}),i=new ku(1.05,9,28,1,!0).translate(0,-4.5,0),s=new Bt({color:"#15171c"});aM=[];for(let[a,o,c,l]of Mf){let u=new rt,h=new Ye(new zr(l,36,20),e),f=new Ye(new Br(.012,.012,1.2,6).translate(0,l+.6,0),s);u.position.set(a,c,-o),u.add(h,f),u.userData.ball=h;for(let d=0;d<4;d++){let p=t.clone();p.userData.disco=!0,p.uniforms.uOn=wf;let x=new Ye(i,p);x.renderOrder=4,x.userData.i=d,u.add(x),aM.push(x)}ao.add(u)}let r=new Ye(new Un(zn.w,zn.h),n({blending:jr,uniforms:{uB:FA,uT:cM,uOn:wf,uHole:UA},vertexShader:"varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uB,uT,uOn,uHole; varying vec2 vU; void main(){float x=abs(vU.x-.5)*${zn.w.toFixed(2)}; if(uHole>.5&&x<${(sM/2).toFixed(3)}){gl_FragColor=vec4(0.); return;}
     float i=floor(x*9.), h=fract(sin(i*91.7)*4375.5), w=.18+.5*h*(.55+.45*cos(6.28318*uB))+.24*(.5+.5*sin(uT*(1.1+2.*h)+i)), y=abs(vU.y-.5)*2., k=step(y,w)*step(.16,fract(x*9.))*step(.25,fract(vU.y*28.)); vec3 c=.55+.45*cos(6.28318*(vec3(0.,.33,.67)+x*.16+uT*.03)); gl_FragColor=vec4((c*k*(1.-y*.5)+vec3(.012,.012,.03))*uOn,1.);}`}));r.rotation.y=-Math.PI/2,r.position.set(zn.x,zn.z,-zn.y),ao.add(r),ao.traverse(a=>{a.frustumCulled=!1}),ni.sc.add(ao)}function uM(n){ni=n;for(let e of["touchend","click","keydown"])addEventListener(e,LF,{capture:!0,passive:!0});EF(n.sc),OF(),n.sc.updateMatrixWorld(!0)}var yf=new I,BF=new I(0,-1,0),_f=new ve,zF=new ve("#c3d0da"),HF=new ve("#05060d"),GF=new ve("#fff"),VF=new ve(.02,.013,.018),RA=0,CA=0,PA=0;function hM(){if(!ni)return;let n=performance.now(),e=Math.min(1,(n-PA)/1e3);PA=n,Mt?.left!=null&&DA()>Mt.left&&(Mt=null);let t=!!Mt&&fa()>=0,i=Mt?fa()+(Mt.early??0)/1e3:-1;if(Ka.for=i>=0?i:null,!t&&!ks&&!Pt&&!xi&&!Mt)return;ks=Q_(ks+(t?e/2.2:-e/1.8),0,1);let s=t?fa():cM.value+e;cM.value=s;let r=Mt?.bpm??IA,a=(s-(Mt?.first??0))*r/60,o=r>150?.5:1,c=Ql?.3:1;FA.value=Ql?s*.2:a*o;let l=Ql?0:Math.pow(.5+.5*Math.cos(a*o*Z_),2);Tr[1]=s*.022*c%50,Tr[2]=l,Tr[3]=Ql?1:0,Ka.on=Ql?0:Gg(ks),Ka.beat=a;for(let p=0;p<4;p++){let x=p*Z_/4+s*.31*c*(p%2?-1:1),m=-.62-.34*Math.sin(s*.47*c+p*1.7);yf.set(Math.cos(x)*Math.cos(m),Math.sin(m),Math.sin(x)*Math.cos(m)),Tr.set([yf.x,yf.y,yf.z,0],4+p*4);let g=s/(Ql?16:480/r),v=(p*.27+(Math.floor(g)+Gg(Q_(g%1*4,0,1)))*.19)%1;_f.setHSL(v,1,.5);let M=.72+.28*l;Tr.set([_f.r*M,_f.g*M,_f.b*M,1],20+p*4);for(let _ of aM)_.userData.i===p&&(_.quaternion.setFromUnitVectors(BF,yf),_.material.uniforms.c.value.copy(_f))}wf.value=Gg(ks),ao.visible=ks>0;for(let p of ao.children)p.userData.ball&&(p.userData.ball.rotation.y=-Tr[1]*Z_);let u=ni.cam.position;tM+=((u.x>25.2&&u.y>11.4&&u.y<15?1:.55)-tM)*(1-Math.exp(-e*2)),eM+=((Mt?Mt.vol/100:0)-eM)*(1-Math.exp(-e*(Mt?6:2.4)));let h=Q_(eM*tM*(Mt?1:ks),0,1),f=AF();if(Mt?.song?Pt?.k!==f&&IF(f):Pt&&(Mt||ks===0)&&NA(),UA.value=Pt&&Pt.state>0&&Pt.state<4&&!Pt.bad?1:0,(RA+=e)<.1)return;RA=0,Pt&&Mt?NF(h):Pt?.ready&&Pt.p.setVolume(Math.round(h*100)),DF();let d=!!Mt&&FF();RF(t&&(!Mt.song||d),h)}function Ef(n){if(!ni)return;let e=n*Gg(ks);e===0&&CA===0||(CA=e,Tr[0]=e,LA.value=1-.66*e,ni.sc.fog.color.copy(zF).lerp(HF,e),ni.sc.userData.sky.material.color.copy(GF).lerp(VF,e),n&&UF())}var fM=()=>ks>0,WF={get on(){return ks},get show(){return Mt},get film(){return Pt},get loop(){return!!xi},get buf(){return Vg},get at(){return Mt?fa():null},D:Tr,LEN:mc};var It=null,vt=n=>document.querySelector(n),Gn=hi;function qF(){for(let n of[{antialias:!0,powerPreference:"high-performance"},{}])try{return new Xp({...n,canvas:vt("#c")})}catch(e){if(!n.antialias)throw window.LOAD.fail("This browser cannot show 3D. Open the page in Chrome or Safari, or turn on graphics acceleration."),e}}var De=qF(),Ac=Math.PI/180,Je=new js;Je.fog=new Pu(new ve("#c3d0da"),150,560);var ye=new en(72,1,.09,720);ye.rotation.order="YXZ";Ve.tonemapping_pars_fragment=Ve.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );","color = agxDefaultContrastApprox( color ); color = pow( max( vec3( 0. ), color ), vec3( 1.22 ) ); color = max( vec3( 0. ), mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, 1.32 ) );");De.toneMapping=Yu;De.toneMappingExposure=1.5;De.shadowMap.enabled=!0;De.shadowMap.type=Ro;De.shadowMap.autoUpdate=!1;{let n=new zr(640,32,24),e=[],t=new ve(.13,.36,1.15),i=new ve(1.35,1.75,2.2),s=n.attributes.position;for(let a=0;a<s.count;a++){let o=i.clone().lerp(t,Math.pow(Math.max(0,s.getY(a)/640),.6));e.push(o.r,o.g,o.b)}n.setAttribute("color",new ct(e,3));let r=new Ye(n,new Bt({vertexColors:!0,side:fn,fog:!1,depthWrite:!1}));r.renderOrder=-1,r.frustumCulled=!1,Je.add(r),Je.userData.sky=r}var $i=new Cs(new ve(1,.93,.82),5.5);$i.position.set(-18,48,52);$i.target.position.set(20,4,-6);Je.add($i,$i.target);$i.castShadow=!0;$i.shadow.mapSize.setScalar(Gn.lean?2048:4096);Object.assign($i.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130});$i.shadow.bias=-6e-4;$i.shadow.normalBias=.04;var Mc=Math.min(devicePixelRatio,2),t0=()=>{let n=innerWidth,e=innerHeight;De.setPixelRatio(Mc),De.setSize(n,e,!1),ye.aspect=n/e,!Wi()&&!It?.busy()&&(ye.fov=n<e?84:72),ye.updateProjectionMatrix()};addEventListener("resize",t0);t0();var ga=new nm,n0=1.7,Vn=.28,We=new Do(new I,new I,Vn),ht=new I,qn=0,Zi=0,Sn=!1,xs=!1,EM=window.AWAY,ma=EM?[169.9,-321.9,0,-179,4]:[21.5,-59,0,1,4];function i0([n,e,t,i,s=0]){We.start.set(n,t+Vn+.02,-e),We.end.set(n,t+n0-Vn+.02,-e),ht.set(0,0,0),qn=i*Ac,Zi=s*Ac}var Hn={},xa={x:0,y:0},vi=()=>We.start.x,Ln=()=>-We.start.z,En=()=>We.start.y-Vn,YA=n=>{We.start.y+=n,We.end.y+=n},vs=[],JA=n=>n*n*(3-2*n),Le={...qE(),err:0},yc=[],Gf=[[],[],[],[],[]],Vf=[],$A=()=>Math.abs(ye.position.x-Ct)<1.25&&ye.position.z<-14.62&&ye.position.z>-17.2&&Math.abs(ye.position.y-Le.z-1.5)<1,Bs=()=>Math.abs(vi()-Ct)<1.25&&Ln()>14.62&&Ln()<17.2&&Math.abs(En()-Le.z)<.6,XF=()=>Uv(Le,vi(),Ln(),En())||bg((n,e,t)=>Uv(Le,n,e,t)),ZA=()=>Bs()||Math.abs(vi()-Ct)>1.9||Ln()<11.7||Ln()>14.7?-1:Ya.findIndex(n=>Math.abs(n-En())<.5);function ou(n){XE(Le,n),Xy(n)}function QA(n){n.on=!n.on&&!n.lock,n.lock||jy(vs.indexOf(n),n.on)}function Cf(n){let e=Bs(),t=Le.z;if(Le.err){let s=Math.abs(Le.err)<.002?Le.err:Le.err*(1-Math.exp(-n*6));Le.z+=s,Le.err-=s}kv(Le,n,XF),e&&Le.z!==t&&YA(Le.z-t);let i=JA(Le.door);for(let s of yc)s.position.y=Le.z;for(let s of Vf)s.o.position.set(s.d[0]*i,Le.z,0),s.box=[s.b[0]+s.d[0]*i,s.b[1],Le.z,s.b[3]+s.d[0]*i,s.b[4],Le.z+2.1];Gf.forEach((s,r)=>{let a=r===Le.at&&Le.go===null?i:0;for(let o of s)o.o.position.set(o.d[0]*a,0,-o.d[1]*a),o.box=[o.b[0]+o.d[0]*a,o.b[1],o.b[2],o.b[3]+o.d[0]*a,o.b[4],o.b[5]]})}function Kg(n){let e=vi(),t=Ln(),i=En();for(let s of vs){let r=Math.hypot(e-s.c[0],t-s.c[1]),a=Math.abs(i-s.c[2])<1.4;s.man&&s.on&&(r>5||!a)&&!gg(s.c,5)&&(s.on=!1);let o=s.r+(s.t>0?.25:0),c=s.hold||(s.man?s.on:r<o&&a||gg(s.c,o)),l=Math.max(0,Math.min(1,s.t+(c?1:-1)*n/(s.k==="swing"?.55:.6)));if(l===s.t)continue;s.t=l;let u=JA(l);s.k==="swing"?s.o.rotation.y=s.a*Ac*u:s.o.position.set(s.d[0]*u,0,-s.d[1]*u)}}function Wg(n,e=.34){let t=En(),i=vi(),s=Ln();if(t>=n[5]-.001&&t>n[5]+.03||t+n0<=n[2])return;let r=Math.max(n[0],Math.min(i,n[3])),a=Math.max(n[1],Math.min(s,n[4])),o=i-r,c=s-a,l=Math.hypot(o,c);if(!(l>=Vn)){if(t>=n[5]-e){l<Vn*.8&&ht.y<=0&&(YA(n[5]-t),Sn=!0);return}if(l>1e-5){let u=(Vn-l)/l;We.translate(new I(o*u,0,-c*u))}else{let u=[[i-n[0],-1,0],[n[3]-i,1,0],[s-n[1],0,-1],[n[4]-s,0,1]].sort((h,f)=>h[0]-f[0])[0];We.translate(new I(u[1]*(u[0]+Vn),0,-u[2]*(u[0]+Vn)))}}}function jF(){let n=Le.z,e=n+2.3;return[[Ct-1.2,14.6,n-.4,Ct+1.2,17.09,n+.012],[Ct-1.25,14.7,n,Ct-1.16,17.1,e],[Ct+1.16,14.7,n,Ct+1.25,17.1,e],[Ct-1.2,17.04,n,Ct+1.2,17.14,e],[Ct-1.2,14.7,n,Ct-.55,14.81,e],[Ct+.55,14.7,n,Ct+1.2,14.81,e]]}var kA=4.05,iu=0,eu=0,tu=0,Li=null,Tf=0,yM=0,qg=0,Rf={splash:0,land:0,jump:0,steps:0};function s0(){ql()||(br()?rc():iu=.14)}function eR(n,e,t,i){Cf(n),Kg(n);let s=Li!==null?.5:1,r=(i?6.2:3.1)*s,a=Math.sin(qn),o=Math.cos(qn),c=(e*o-t*a)*r,l=(-e*a-t*o)*r,u=!Sn&&eu<=0,h=1-Math.exp(-(u?2.5:12)*n);ht.x+=(c-ht.x)*h,ht.z+=(l-ht.z)*h,eu=Sn?.1:eu-n,iu-=n,iu>0&&eu>0?(ht.y=kA,iu=eu=0,Sn=!1,Rf.jump++,Fx(Li!==null)):ht.y=Sn?-1.5:ht.y-14*n,Li!==null&&ht.y<-1&&(ht.y+=(-1-ht.y)*(1-Math.exp(-9*n))),ht.y<0&&!Sn&&(tu=-ht.y);let f=We.start.x,d=We.start.z,p=Sn;if(We.translate(new I(ht.x*n,ht.y*n,ht.z*n)),Sn=!1,Math.abs(vi()-Ct)<2.2&&Ln()>13.8&&Ln()<17.6){for(let v of jF())Wg(v);for(let v of Vf)Wg(v.box,0);for(let v of Gf)for(let M of v)Wg(M.box,0)}for(let v of vs)v.t<.35&&Math.abs(v.c[0]-vi())<2.5&&Math.abs(v.c[1]-Ln())<2.5&&Wg(v.b,0);for(let v=0;v<3;v++){let M=ga.capsuleIntersect(We);if(!M||M.depth<1e-6)break;if(M.normal.y>.45)ht.y<=.5&&(Sn=!0),We.translate(new I(0,M.depth/M.normal.y,0));else{We.translate(M.normal.clone().multiplyScalar(M.depth));let _=ht.dot(M.normal);_<0&&ht.addScaledVector(M.normal,-_)}}{let v=It?.block(We.start.x,En(),We.start.z,Vn);v&&We.translate(new I(v[0],0,v[1]))}Sn&&!p&&tu>2.2&&(qg-=Math.min(.9,tu*.13),Li===null&&(Rf.land++,Ux(Math.min(1,tu/6)))),Sn&&(tu=0);let x=En()<.1?qo(We.start.x,We.start.z):null,m=x!==null&&En()<x-.02?x:null,g=Math.hypot(ht.x,ht.z);if(m!==null&&Li===null){let v=Math.max(1.1,Math.max(-ht.y,tu)+g*.25);Rf.splash++,Dm(We.start.x,x,We.start.z,v,ht.x,ht.z),fm(Math.min(1,v/5))}Li=m,Li!==null?(Sn&&Zx(n,We.start.x,Li,We.start.z,ht.x,ht.z)&&(Rf.steps++,dm(Math.min(1,g/2.4))),Tf=Sn&&Math.hypot(e,t)>.5&&Math.hypot(We.start.x-f,We.start.z-d)<r*n*.35?Tf+n:0,Tf>.22&&(Tf=0,ht.y=kA,Sn=!1,eu=0)):Tf=0,qg+=(-yM*170-qg*20)*n,yM+=qg*n,We.start.y<-20&&i0(ma)}var wc=[[],[],[],[]],TM=[],Jg="",tR=-3.5,nR=n=>n<-1.2;function iR(n){return nR(n)?4:n<4.6?0:n<8?1:n<11.2?2:3}function AM(n,e,t){let i=t<-.7&&e<34;for(let c of TM)c.visible=i||t<4&&(e>19||Math.abs(n-Ct)<3.2&&e>9);let s=!i&&(e<4.2&&t<4||n<-7||n>46||e>20.5||e<-3.5),r=n>19.3&&n<25.4&&e>11.4&&t>-2.6,a=iR(t),o=s||r?"all":""+a;o!==Jg&&(Jg=o,wc.forEach((c,l)=>{for(let u of c)u.visible=o==="all"||l===a}))}function KF(n,e,t){for(let i of vs)i.stall&&(i.o.visible=Math.abs(t-1.6-i.c[2])<1.6&&n>19.4&&n<25.3&&e<9&&n<Ct==i.c[0]<Ct)}function RM(n){return nR(n)?"Parking":n<2?"Ground floor":n<4.6?"Upper deck level":n<8.3?"Floor 1":n<11.6?"Floor 2":n<15?"Floor 3":"Roof"}var r0=document.createElement("canvas");r0.width=128;r0.height=64;var bc=r0.getContext("2d"),CM=new Zs(r0);CM.colorSpace=dt;var OA="";function YF(){let n=0,e=9;Ya.forEach((i,s)=>{let r=Math.abs(i-Le.z);r<e&&(e=r,n=s)});let t=(Le.go===null?"":Le.go>Le.at||Ya[Le.go]>Le.z?"\u25B2 ":"\u25BC ")+(n===4?"P":n||"G");t!==OA&&(OA=t,bc.fillStyle="#0a0a0a",bc.fillRect(0,0,128,64),bc.fillStyle="#ff5a3c",bc.font="bold 46px sans-serif",bc.textAlign="center",bc.textBaseline="middle",bc.fillText(t,64,35),CM.needsUpdate=!0)}var pa=null,pM=0,BA=0,$g="",_M={t:performance.now()},sR=()=>{if(Rc?.p.k==="door")return Rc.p.d;let n=null,e=1.7;for(let t of vs)if(t.man&&Math.abs(En()-t.c[2])<1){let i=Math.hypot(vi()-t.c[0],Ln()-t.c[1])*(t.stall?1.6:1);i<e&&(e=i,n=t)}return n};function JF(){let n=Bs(),e=ZA(),t=(ic()||Jh())&&Rc?.p.k!=="door"?null:sR(),i=n?"":W_(En(),vi(),Ln()),s=n||t||i||Jh()?null:It?.near(We.start.x,En(),We.start.z),r=og()||ql()?"":br()?ic()?"walk":"up":i&&(Er||!t)?"shop"+i:s?"car"+s.name:n?Le.used||Rc?"":"cab":t?t.lock?"locked":t.on?"":"door":e>=0?"call"+(Le.at===e&&Le.go===null&&Le.door>.5?"open":Le.go===e||Le.q.includes(e)?"wait":""):"";if(r===$g)return;$g=r;let a=vt("#hint");a.hidden=!r,a.textContent=r==="up"||r==="walk"?Wn?"Tap here to stand up":r==="up"?"Press E to stand up":"Walk to stand up":r.startsWith("shop")?r.slice(4):s?(Wn?"Tap here to ":"Press E to ")+(s.r.s.legs||s.r.s.two?"ride the ":"drive the ")+s.name:r==="cab"?Wn?"Tap a button on the steel panel beside the door":"Click a button on the steel panel beside the door":r==="door"?Wn?"Tap here to open the door":"Press E or click the door to open it":r==="locked"?"This door is locked":r==="callopen"?"The elevator is here. Walk in.":r==="callwait"?"The elevator is on its way":Wn?"Tap here to call the elevator":"Press E to call the elevator"}function a0(){if(Qh())return;if(Bs())return cu(0,0);if(Er)return Bg();if(Rc?.p.k!=="door"&&(eg(0,0)||ig(0,0)))return;if(br())return rc();let n=sR();if(n){QA(n);return}let e=It?.near(We.start.x,En(),We.start.z);if(e){oR(e);return}let t=ZA();t>=0&&ou(t)}var zA={};function Xg(n){let e={x:0,y:0,run:!1},t=null;try{t=[...navigator.getGamepads?.()||[]].find(d=>d&&d.connected&&d.axes.length>=2)}catch{}if(!t)return e;let i=d=>{let p=Math.abs(d||0);return p<.16?0:Math.sign(d)*(p-.16)/.84},s=d=>!!t.buttons[d]?.pressed,r=d=>{let p=s(d),x=p&&!zA[d];return zA[d]=p,x};if(e.x=i(t.axes[0]),e.y=-i(t.axes[1]),si())return[0,9].map(r).some(Boolean)&&ba(),e;if(Wi()){let[d,p]=[0,1].map(r);return ry(d,p),e}if(It?.busy()&&!si()){let d=y=>t.buttons[y]?.value??0,[p,x,m,g,v,M]=[0,1,2,3,9,10].map(r),_=i(t.axes[2]),w=i(t.axes[3]);return(_||w)&&It.look(_*n*3,w*n*2),v&&uo(),{...e,x:i(t.axes[0]),go:d(7),stop:d(6),hand:s(0)||s(5),full:s(2)||s(4),leave:g,cam:r(12)||r(11),reset:r(13),horn:M||x,cross:p,square:m}}if(Mn){let d=[0,1,3,12,13,14,15].map(r);return d[1]||d[2]?ha():d[0]?Y_():d[3]||d[5]?Jl(-1):(d[4]||d[6])&&Jl(1),{x:0,y:0,run:!1}}let a=i(t.axes[2]),o=i(t.axes[3]);(a||o)&&wM(a*Math.abs(a)*n*2.9,o*Math.abs(o)*n*2.1,1),e.run=s(6)||s(7)||s(10);let c=r(0),l=r(1),u=r(2),h=r(3),f=r(9);if(!vt("#in").hidden)(c||f)&&ba();else{if(f)return uo(),e;if(c&&s0(),h)return Zl(),e;if(l&&cg())return e;if(l||u){if(Qh()||cu(0,0))return e;a0()}}return(e.x||e.y)&&ba(),e}var mM=(n,e)=>{if(ds()){let t=Math.min(20,n)-e+(Le.debt??0);for(Le.debt=0;t>0;t-=.05)Cf(Math.min(t,.05))}};function HA(n){if(n<.5&&(pM+=n,++BA===50)){if(pM/50>.036&&(Mc>.7||Ec.refl)){let e=document.body.classList;Ec.refl?Ec.refl=!1:e.contains("plain")?(Mc=Math.max(.65,Mc*.82),t0()):e.add("plain")}pM=0,BA=0}}var MM=0;function rR(n){requestAnimationFrame(rR);let e=n??performance.now(),t=Math.max(0,e-_M.t)/1e3,i=MM=Math.min(.1,t);if(_M.t=e,!!xs){if(au||Gn.lost)return oc(i);if(Zv()||AU(i),hM(),si()&&!ds()){Xg(i),oc(i),(_c||ff())&&(_c=!1,Zg());return}if(Wi()){Xg(i),Cf(i),mM(t,i),Kg(i),oc(i);let s=ey(),r=j_();r&&vf(i),It?.idle(i),(sy(i)||_c||r||fM())&&(_c=!1,ye.updateMatrixWorld(),Hg(),Uf()),Sh(i,{cam:ye,L:Le,zone:$t,pos:s,ground:!0,cab:!1,wet:!1,gust:Ul(ye.position.x,ye.position.z)});return}if(It?.busy()){if(window.T.pause)return;let s=Xg(i);Cf(i),mM(t,i),Kg(i),It.tick(i,si()?{hand:!0}:uc()?{}:s),vf(i),It.busy()&&aR(),oc(i),Uf(),Sh(i,{cam:ye,L:Le,zone:$t,pos:window.T.pos(),ground:!1,cab:!1,wet:!1,gust:Ul(ye.position.x,ye.position.z)}),HA(t),ya&&WA(t);return}if(It?.idle(i),!window.T.pause){let s=Xg(i),r=(Hn.KeyD||Hn.ArrowRight?1:0)-(Hn.KeyA||Hn.ArrowLeft?1:0)+xa.x+s.x,a=(Hn.KeyW||Hn.ArrowUp?1:0)-(Hn.KeyS||Hn.ArrowDown?1:0)+xa.y+s.y;(si()||Mn||uc())&&(r=a=0);{let l=Py(qn,Zi,i);l&&({x:r,y:a,yaw:qn,pitch:Zi}=l)}let o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let c=Math.max(1,Math.ceil(i/.012));if(br())Cf(i),Kg(i),by(i,o>.4);else for(let l=0;l<c;l++)eR(i/c,r,a,Hn.ShiftLeft||Hn.ShiftRight||s.run);mM(t,i);{let l=!si()&&Sn&&Li===null&&!Bs()&&!Mn&&!uc();py(l),ny(l&&(!br()||ng()),ly()),Ry(l&&!br(),!!Rc||!!Er||ic()),(ic()||og())&&uy(),my()}vf(i),gU(),JF(),Sh(i,{cam:ye,L:Le,zone:$t,pos:window.T.pos(),ground:Sn,cab:Bs(),wet:Li!==null,gust:Ul(ye.position.x,ye.position.z)}),oc(i),HA(t),ya&&WA(t)}Zg()}}function aR(){IM.value=It.view===2?1.5:5.4;let[n,e,t]=It.where();We.start.set(n,t+Vn+.02,-e),We.end.set(n,t+n0-Vn+.02,-e),ht.set(0,0,0),qn=It.yaw(),Zi=0,Sn=!0,Li=null}function oR(n){if(zg())return ro(`Finish your ${bi[zg()].name} first`);if(It.enter(n)){qf(),vt("#hint").hidden=!0,$g="-";for(let e of FM)e.visible=!1}}function $F([n,e,t],i){IM.value=0,i0([n,-t,e,i/Ac,-6]),ye.fov=innerWidth<innerHeight?84:72,ye.updateProjectionMatrix(),pa=null,$g="-",Sn=!0,qf()}var ZF=(n,e)=>[...vs.filter(t=>t.t<.6&&Math.abs(t.c[0]-n)<6&&Math.abs(t.c[1]+e)<6).map(t=>[t.b[0],-t.b[4],t.b[2],t.b[3],-t.b[1],t.b[5]]),...Math.abs(n-Ct)<6&&e<-9&&e>-20?[[Ct-1.2,-14.8,-4,Ct+1.2,-14.45,16]]:[]];async function QF(){let[n,e]=await Promise.all([Nt("drive"),Nt("rides").then(ar)]),t=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),i=await import(t).finally(()=>URL.revokeObjectURL(t)),s=[];Je.traverse(c=>{let l=/(o_soil|o_hearth|o_turf|lawn|o_gravel)/.exec(c.material?.name||""),u=/^0_Yard/.test(c.name);(l||u)&&c.isMesh&&!c.isInstancedMesh&&s.push([c,l?{o_soil:1,o_hearth:1,o_gravel:3}[l[1]]??2:0,u])}),s.sort((c,l)=>c[2]-l[2]||c[1]-l[1]);let r=(c,l,u,h,f,d)=>{let p=new Do(new I(c,l+Vn+.06,u),new I(c,l+n0-Vn,u),Vn),x=ga.capsuleIntersect(p);return(!x||x.depth<.03||x.normal.y>.7)&&!ga.blocked(new I(h,f+1,d),new I(c,l+1,u))},a=new rt,o=await i.open({net:sf,X:{BufferAttribute:tt,BufferGeometry:ut,CanvasTexture:Zs,Color:ve,Group:rt,Matrix4:Ee,Mesh:Ye,MeshBasicMaterial:Bt,MeshStandardMaterial:An,PlaneGeometry:Un,Points:$s,Quaternion:Xt,ShaderMaterial:At,Vector2:be,Vector3:I,SRGBColorSpace:dt,AdditiveBlending:Co},bytes:e,clip:c=>Nt("audio/"+c),sound:Nl,sc:a,cam:ye,R:De,solid:ga,soft:s,keys:Hn,mv:xa,free:r,out:$F,floor:tR,water:qo,boxes:ZF,zone:()=>$t,deep:()=>!!TM[0]?.visible,calm_:matchMedia("(prefers-reduced-motion: reduce)").matches,told:(c,l)=>Pf(c,l,c+l.vehicle),splash:(c,l,u,h,f)=>{let d=qo(c,l);d!==null&&(Dm(c,d,l,u,h,f),fm(Math.min(1,u/6)))}});await c0(),await _a(a),Je.add(a),It=o,lu(["park"])}var PM=null;async function eU(){let n=await Nt("cats"),e=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),t=await import(e).finally(()=>URL.revokeObjectURL(e)),i=()=>{let r=It?.busy()?[]:[[vi(),Ln(),En(),.62,1.3]];if(ds())for(let a of mg())a.now&&r.push([a.now.x,a.now.y,a.now.z,.62,1.3]);for(let a of It?.all??[])if(a===It.me||It.fleet.driven(a)){let[o,c,l]=a.r.at;r.push([o,-l,c,2.6,4])}return r},s=await t.open({X:{Bone:As,BufferAttribute:tt,BufferGeometry:ut,CanvasTexture:Zs,Group:rt,Matrix4:Ee,Mesh:Ye,MeshBasicMaterial:Bt,MeshStandardMaterial:An,PlaneGeometry:Un,Quaternion:Xt,Skeleton:kr,SkinnedMesh:Ur,Sphere:Dt,Texture:Ot,Vector3:I,SRGBColorSpace:dt},R:De,files:ka,cam:ye,solid:ga,near:i,breathe:c0});await _a(s.root),Je.add(s.root),PM=s}var{watch:Wf,watchError:Sc}=window,GA=new Set,Pf=(n,e,t=n)=>{GA.has(t)||(GA.add(t),Wf(n,e))},jg=0,VA=0,tU=()=>{try{let n=De.getContext(),e=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"unknown"}};function WA(n){if(Le.go!==null&&Bs())Pf("elevator_ridden");else{let t=RM(En());Pf("level_reached",{level:t},t)}Li!==null&&Pf("pool_entered"),n<.5&&jg<30&&(jg+=n,VA++,jg>=30&&Wf("frame_rate",{fps:Math.round(VA/jg),sharpness:Mc,reflections:Ec.refl}))}var Ec={refl:!0},Rc=null,o0=[["cab",22.35,15.7,1.5,(n,e,t)=>$A()],["park",21,8.6,-1.8,(n,e,t)=>t<-.35&&e<20.6],["tunnel",16,27,-1.8,(n,e,t)=>t<-.2&&e>=20.6&&e<33],["out",28.6,-34,2.6,(n,e,t)=>e<4.2&&t<4.6||n<-7||n>46||e>20.6],["hall",21.5,8.9,1.9,(n,e,t)=>t<4.6&&n>14.7&&n<30.2&&e<11.2],["lobby",22.3,12.6,1.5,(n,e,t)=>t<4.6&&n>19.4&&n<25.3],["cantine",4,9.6,1.9,(n,e,t)=>t<4.6&&n<=14.7&&!(t>2.4&&e>12.7)],["deck",0,16.2,4.4,(n,e,t)=>t<4.6&&n<=14.7],["nurse",38,8.5,1.9,(n,e,t)=>t<4.6],...[5.3,8.55,11.8].flatMap((n,e)=>[["w"+e,20.4,1.4,n+1.7,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<4.5],["l"+e,22.35,7.6,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<12],["s"+e,22.35,13.2,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3],["a"+e,e<2?9:8,e<2?5.6:14.6,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5&&!(e===2&&i<12.4)],["c"+e,9,8.8,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5],["b"+e,35.5,e<2?10.6:12.4,n+1.7,(t,i,s)=>s<n+2.4]]),["s3",22.35,13.2,16.6,(n,e,t)=>n>19.4&&n<25.3&&e>11.85&&t<17.8],["roof",22,-20,20,()=>!0]],va={},cR=new Ml(De),$t="",gM=1.5,nU={park:1.35,tunnel:1.25,out:.85,b2:.85,s3:1.3},lo=new Ao("#fff","#bdb6aa",1.3);lo.visible=!1;Je.add(lo);function lR(n){Ef(0);let e=n[0],t=Je.fog,i=t.near,s=t.far,r=Je.environment,a=Je.userData.sky.material.color,o=e==="out"||e==="roof";if(t.near=1e7,t.far=2e7,Je.environment=null,lo.visible=!0,lo.intensity=o?0:e[0]==="w"?2.3:1.3,o&&a.setRGB(1,.82,.63),Os&&(Os.visible=!1),ii.on.value=0,wc.forEach((c,l)=>{for(let u of c)u.visible=o||l===iR(n[3]-1.6)}),Ff(De.shadowMap.needsUpdate?"all":"far"),va[e]=cR.fromScene(Je,0,.1,800,{size:256,position:new I(n[1],n[3]+(e==="cab"?Le.z:0),-n[2])}),lo.visible=!1,a.set("#fff"),t.near=i,t.far=s,Je.environment=r,Jg="x",Gn.lean){let c=ye.position,l=h=>{let f=o0.find(d=>d[0]===h);return Math.hypot(f[1]-c.x,(f[3]-c.y)*2,f[2]+c.z)},u=Object.keys(va).filter(h=>h!==e&&h!==$t).sort((h,f)=>l(f)-l(h));for(;u.length>4;)uR(u.shift())}}var uR=n=>{va[n].dispose(),delete va[n]};function iU(){let n=ye.position.x,e=-ye.position.z,t=ye.position.y,i=o0.find(r=>r[4](n,e,t)),s=nU[i[0]]??(i[0]==="roof"?.85:/^s\d/.test(i[0])?2.5:1.5);gM+=(s-gM)*(T.pause?1:.05),De.toneMappingExposure=gM,i[0]!==$t&&($t=i[0],!Qg&&!va[$t]&&lR(i),$i.intensity=$t==="out"||$t==="roof"||$t==="tunnel"?8:5.5,Je.environment=(Qg?e0:va[$t]).texture)}var ii={on:{value:0},tex:{value:null},mat:{value:new Ee},y:{value:0}},vc=new jt(512,512,{type:Cn,generateMipmaps:!0,minFilter:cs});ii.tex.value=vc.texture;var hR=new Ys(new Uint8Array([0,0,0,255]),1,1);hR.needsUpdate=!0;var ln=new en,Af=new Fn,da=new qe,qA=new qe,v5=new I,sU=[tR,0,2.75,5.3,8.55,11.8],bM=null,rU=()=>bM?.n===wc.flat().length?bM.A:(bM={A:[...wc.flat(),...vs.map(n=>n.o),...Gf.flat().map(n=>n.o),...Vf.map(n=>n.o),...yc],n:wc.flat().length}).A,fR=[];function aU(){ii.on.value=0;let n=$t==="out"||$t==="roof";if(!Ec.refl||Qg||$t[0]==="s"||!xs)return;let e=-9;if(n){dR(ye);let l=1e9;for(let u of fR){let h=u.b.distanceToPoint(ye.position);h<l&&ye.position.y>u.y+.1&&LM.intersectsBox(u.b)&&(l=h,e=u.y-.004)}if(l===1e9)return}else for(let l of sU)ye.position.y>l+.4&&(e=l);if(e<-8)return;let t=Math.min(1024,De.domElement.width>>1),i=Math.min(1024,De.domElement.height>>1);(vc.width!==t||vc.height!==i)&&vc.setSize(t,i),e+=.004,ln.copy(ye),ln.matrixAutoUpdate=!1;let s=new Ee().set(1,0,0,0,0,-1,0,2*e,0,0,1,0,0,0,0,1);ye.updateMatrixWorld();let r=new Ee().makeScale(1,-1,1);ln.matrixWorld.multiplyMatrices(s,ye.matrixWorld).multiply(r),ln.matrixWorldInverse.copy(ln.matrixWorld).invert(),ln.matrixWorld.decompose(ln.position,ln.quaternion,ln.scale),ln.matrix.copy(ln.matrixWorld),ln.matrixWorldAutoUpdate=!1,ln.projectionMatrix.copy(ye.projectionMatrix),ii.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(ye.projectionMatrix).multiply(new Ee().copy(ln.matrixWorldInverse)),ii.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(ye.projectionMatrix).multiply(ln.matrixWorldInverse),Af.setComponents(0,1,0,-e).applyMatrix4(ln.matrixWorldInverse),da.set(Af.normal.x,Af.normal.y,Af.normal.z,Af.constant);let a=ln.projectionMatrix.elements;qA.set((Math.sign(da.x)+a[8])/a[0],(Math.sign(da.y)+a[9])/a[5],-1,(1+a[10])/a[14]),da.multiplyScalar(2/da.dot(qA)),a[2]=da.x,a[6]=da.y,a[10]=da.z+1-.003,a[14]=da.w,ln.projectionMatrixInverse.copy(ln.projectionMatrix).invert();let o=Os&&Os.visible;Os&&(Os.visible=!1),ii.tex.value=hR;let c=n?rU().filter(l=>l.visible):[];for(let l of c)l.visible=!1;Ff("mirror"),De.setRenderTarget(vc),De.clear(),De.render(Je,ln),De.setRenderTarget(null);for(let l of c)l.visible=!0;ii.tex.value=vc.texture,Os&&(Os.visible=o),ii.y.value=e,ii.on.value=1}tv(De,Je,ye);Jx(ii);var oU=n=>{n.roughness=1,n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=.08; reflectedLight.directSpecular*=.2; reflectedLight.indirectDiffuse*=vec3(1.75,1.55,1.3);`)},n.customProgramCacheKey=()=>"matte"},IM={value:0};function cU(n){n.onBeforeCompile=e=>{e.uniforms.uNear=IM,e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Ve.normal_fragment_begin.replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
   {vec3 L=directionalLights[0].direction; float b=pow(clamp(dot(-geometryViewDir,L)*.5+.5,0.,1.),3.); float sh=clamp(length(reflectedLight.directDiffuse)*2.,.35,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*directionalLights[0].color*(.03+.13*b)*sh*vColorK; reflectedLight.directDiffuse*=.5; reflectedLight.indirectDiffuse*=vec3(1.3,1.25,1.05); reflectedLight.indirectSpecular*=.06*vColorK; reflectedLight.directSpecular*=.12; }
   #endif`).replace("void main() {",`uniform float uNear;
void main() {
 if(uNear>0.&&length(vViewPosition)<uNear*(.7+.3*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.0058))))))discard;
 float vColorK=1.;
 #ifdef USE_COLOR
 vColorK=vColor.r;
 #endif
`)},n.customProgramCacheKey=()=>"leaf"}var lU=Ve.lights_fragment_begin.replace("NUM_DIR_LIGHTS > 0","0 > 0").replace("NUM_HEMI_LIGHTS > 0","0 > 0").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_HEMI_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"");function uU(n,e,t,i){return n=n.clone(),n.lightMap=e,n.lightMapIntensity=t*Math.PI,n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`);let r=Ve.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","");r+=`
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance*=smoothstep(0.,.55,dot(lightMapTexel.rgb,vec3(.33))*lightMapIntensity);
  ${i?`if(uOn>.5&&abs(vW.y-uY)<.03){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w+(normal.xy-nonPerturbedNormal.xy)*.05; float d=length(vW-cameraPosition), l=1.2+${i.toFixed(2)}*3.; vec3 c=textureLod(uR,u,l).rgb*.4; float e=.0035*(1.+${i.toFixed(2)}*6.); c+=.15*(textureLod(uR,u+vec2(e,0.),l).rgb+textureLod(uR,u-vec2(e,0.),l).rgb+textureLod(uR,u+vec2(0.,e*1.6),l).rgb+textureLod(uR,u-vec2(0.,e*1.6),l).rgb); radiance=min(c,vec3(6.)); djKeep=1.;}`:""}
#endif`,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uOn,uY; uniform mat4 uM; uniform sampler2D uR;`).replace("#include <lights_fragment_begin>",lU).replace("#include <lights_fragment_maps>",r),s.uniforms.uOn=ii.on,s.uniforms.uY=ii.y,s.uniforms.uM=ii.mat,s.uniforms.uR=ii.tex},n.customProgramCacheKey=()=>"b"+(i||0),n}var hU={p_floor:.34,floor:.25,floorB:.3,tile:.45,terrazzo:.22,tealfl:.25,yline:.25,navyline:.25,yellow:0,black:0},fU={palm:[4.5,48,24,6],tree:[2,34,40,2.4],o_tree:[3.6,42,34,6],o_weep:[3.6,42,20,6],hbush:[.4,16,120,1.4],hrose:[.3,16,80,1.2],hgrass:[.4,14,120,1.4]},If=[],LM=new Js,dU=new Ee,xM=new Dt,pU=.7,mU=13,dR=n=>LM.setFromProjectionMatrix(dU.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse.copy(n.matrixWorld).invert()));function Ff(n,e=ye){dR(e);let t=e.position,i=n==="mirror",s=e.isPerspectiveCamera?De.domElement.height*e.projectionMatrix.elements[5]/(i?4:2):1e6;i&&(n=!1);for(let r of If){let a=r.now;a[0]=a[1]=a[2]=0;for(let o=0;o<r.m.length;o++){if(!r.on[o].visible)continue;let c=r.p[o],l;if(n)l=n==="far"&&r.tier[2]?2:r.tier[1]?1:0;else{if(xM.center.set(c[0],c[1],c[2]),xM.radius=c[3],!LM.intersectsSphere(xM))continue;let h=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),f=c[3]*s/Math.max(h,.01);if(c[4]&&f<pU)continue;l=r.tier[2]&&f<mU?2:r.tier[1]&&(i||h>=r.d||a[0]>=r.cap)?1:0}let u=r.want[l];u[a[l]]!==o&&(u[a[l]]=o,r.dirty[l]=Math.min(r.dirty[l],a[l])),a[l]++}for(let o=0;o<3;o++){let c=r.tier[o];if(!c)continue;let l=r.dirty[o],u=a[o];for(let h of c)h.visible=u>0,h.count=u;if(l<u){for(let h of c)for(let[f,d,p]of[[h.instanceMatrix,r.m,16],[h.instanceColor,r.c,3]])if(f){for(let x=l;x<u;x++)d[r.want[o][x]].toArray(f.array,x*p);f.addUpdateRange(l*p,(u-l)*p),f.needsUpdate=!0}}r.dirty[o]=1e9}}}var Os=null;function Uf(){if(!(au||Gn.gone(De))){if(Ef(0),ff())return S_(De,MM);ye.updateMatrixWorld(),Je.userData.sky.position.copy(ye.position),KF(ye.position.x,-ye.position.z,ye.position.y),xs&&iU(),AM(ye.position.x,-ye.position.z,ye.position.y-1.6),xs&&(zf||ov(),Ef(1),iv(performance.now()/1e3,We.start.x,En(),We.start.z),PM?.tick(window.T.pause?0:MM,ds()?sf.time()/1e3:null,Ka),Os&&(Os.visible=Math.abs(ye.position.x-Ct)<4&&ye.position.z>-17.1&&ye.position.z<-9&&Math.abs(ye.position.y-Le.z-1.6)<1.4&&Le.door>0||$A()),aU(),Ff()),YF(),De.render(Je,ye),xs&&(cv(vi(),Ln(),En(),qn),bv(vi(),Ln(),qn),ER=!0)}}function Zg(){let n=We.end.y+Vn-.1;pa=pa===null||Math.abs(pa-n)>.6||Le.go!==null&&Bs()?n:pa+(n-pa)*.35,br()?(xy(ye.position),pa=null):ye.position.set(We.start.x,pa+Math.max(-.22,Math.min(.05,yM)),We.start.z),ye.rotation.set(Zi,qn,0),ye.updateMatrixWorld(),Hg(),Uf()}var ya=!1,_c=!1,Lf=!1,si=()=>ya&&!vt("#in").hidden,ba=()=>{xs&&!vt("#in").hidden&&(vt("#in").hidden=!0,Pf("walk_started",{touch:Wn}),ya||Ag(),ya=!0,b_(),document.body.classList.add("walking"),document.activeElement?.blur?.(),Eh(!1),Qy())},DM=()=>{for(let n in Hn)Hn[n]=!1;for(let n in Cc)delete Cc[n];Of=null,xa.x=xa.y=0,UM.style.transform="",ht.set(0,0,0)},qf=()=>{ms(!1),no(!1),DM()},uo=()=>{!ya||si()||Wi()||(ha(),qf(),document.body.classList.remove("walking"),Cy(),x_(),vt("#in").hidden=!1,vt("#go").focus({preventScroll:!0}),Eh(!ds()),document.pointerLockElement&&document.exitPointerLock())};addEventListener("resize",()=>_c=!0);var wM=(n,e,t)=>{if(It?.busy())return It.look(n*t,e*t);qn-=n*t,Zi=Math.max(-1.45,Math.min(1.45,Zi-e*t))};addEventListener("keydown",n=>{if(K_(n)||u_(n))return;if(n.target.tagName==="INPUT"){n.key==="Enter"?vt("#go").click():n.key==="Escape"&&(vt("#in").hidden&&ms(),n.target.blur());return}if(n.code==="Space"&&n.target.tagName==="BUTTON"&&!vt("#in").hidden||(Hn[n.code]=!0,/Arrow|Space/.test(n.code)&&n.preventDefault(),n.repeat||!xs))return;if(n.code==="Escape"){of()||uo();return}if(!si()&&It?.busy()&&It.key(n.code)||si()&&/^(KeyE|KeyG|KeyP|Digit|Numpad)/.test(n.code))return;n.code==="Space"&&(vt("#in").hidden?s0():Yg()),!vt("#in").hidden&&/^(Key[WASD]|Arrow)/.test(n.code)&&Yg(),n.code==="KeyE"&&a0(),n.code==="KeyX"&&!si()&&cg(),n.code==="KeyI"&&Zl(),n.code==="KeyC"&&!n.ctrlKey&&!n.metaKey&&!Wi()&&document.body.classList.contains("online")&&(ff()?Yg():(uo(),Mr("look")));let e=/^(?:Digit|Numpad)([0-3])$/.exec(n.code);e&&Bs()&&(Le.used=!0,ou(+e[1])),/^Key[GP]$/.test(n.code)&&Bs()&&(Le.used=!0,ou(n.code==="KeyP"?4:0))});addEventListener("keyup",n=>Hn[n.code]=!1);addEventListener("blur",()=>{for(let n in Hn)Hn[n]=!1});var Di=De.domElement,Cc={},Wn=matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",Wn);var su=new Xr,ru=[];function NM(n,e){su.setFromCamera(new be(n,e),ye),su.far=2.6;let t=su.intersectObjects(ru.map(r=>r.o),!0)[0];if(!t)return null;let i=null,s=t.object;for(;s&&!i;)i=ru.find(r=>r.o===s),s=s.parent;return{p:i,f:i.k==="panel"?mR[Math.max(0,Math.min(4,Math.floor((Le.z+1.86-t.point.y)/.216)))]:0}}var pR=(n,e)=>(su.setFromCamera(new be(n,e),ye),G_(su.ray.origin,su.ray.direction,En())),mR=[3,2,1,0,4];function cu(n,e){if(It?.busy())return!1;let t=NM(n,e);return t?(t.p.k==="call"?ou(t.p.fl):t.p.k==="door"?QA(t.p.d):(Le.used=!0,ou(t.f)),!0):Bg(pR(n,e))||eg(n,e)||ig(n,e)}var FM=[];function gU(){let n=Wn?null:NM(document.pointerLockElement===Di?0:nu[0],document.pointerLockElement===Di?0:nu[1]);Rc=n;let e=Wn||document.pointerLockElement===Di||!gR;V_(n||Mn?null:pR(e?0:nu[0],e?0:nu[1])),vt("#x").classList.toggle("on",!!n||!!Er||ic()||Jh()),FM.forEach((t,i)=>{let s=Le.go===i||Le.q.includes(i)||Le.at===i&&Le.go===null&&Le.door>.05,r=n&&n.p.k==="panel"&&n.f===i;t.visible=s||r,t.material.color.set(s?"#ffb020":"#ffffff"),t.position.y=Le.z+1.86-.108-.216*mR.indexOf(i)})}var nu=[0,0],gR=!1;Di.addEventListener("pointerdown",n=>{if(!(Wi()||no()||Sg()||of())){if(ba(),n.pointerType!=="mouse")try{Di.setPointerCapture(n.pointerId)}catch{}Cc[n.pointerId]=[n.clientX,n.clientY,n.clientX,n.clientY],n.pointerType==="mouse"&&(document.pointerLockElement===Di?cu(0,0):cu(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2)||uu())}});Di.addEventListener("pointermove",n=>{if(gR=n.pointerType==="mouse",nu[0]=n.clientX/innerWidth*2-1,nu[1]=1-n.clientY/innerHeight*2,Wi())return;if(document.pointerLockElement===Di)return Lf&&wM(n.movementX,n.movementY,.0022);let e=Cc[n.pointerId];e&&(wM(n.clientX-e[0],n.clientY-e[1],.0045),e[0]=n.clientX,e[1]=n.clientY)});Di.addEventListener("pointerup",n=>{let e=Cc[n.pointerId];e&&n.pointerType!=="mouse"&&Math.hypot(n.clientX-e[2],n.clientY-e[3])<8&&cu(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),delete Cc[n.pointerId]});Di.addEventListener("pointercancel",n=>delete Cc[n.pointerId]);var kf=vt("#st"),UM=vt("#nb"),Of=null,bR=n=>{let e=kf.getBoundingClientRect(),t=(n.clientX-e.left-e.width/2)/(e.width/2),i=(n.clientY-e.top-e.height/2)/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),xa.x=t,xa.y=-i,UM.style.transform=`translate(${t*32}px,${i*32}px)`};kf.addEventListener("pointerdown",n=>{ba(),Of=n.pointerId,kf.setPointerCapture(Of),bR(n)});kf.addEventListener("pointermove",n=>{n.pointerId===Of&&bR(n)});for(let n of["pointerup","pointercancel"])kf.addEventListener(n,()=>{Of=null,xa.x=xa.y=0,UM.style.transform=""});vt("#hint").onclick=()=>br()?rc():a0();var bU={open(){return!xs||Wi()||It?.busy()?!1:(ba(),qf(),Lf=!1,document.pointerLockElement&&document.exitPointerLock(),!0)},close(){kM&&uu()}},Bf=vt("#jump");Bf.addEventListener("pointerdown",n=>{n.preventDefault(),ba(),s0(),Bf.classList.add("on")});for(let n of["pointerup","pointercancel","pointerleave"])Bf.addEventListener(n,()=>Bf.classList.remove("on"));Bf.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===Di;if(n&&!vR()){Tc=++_R,Lf=!0,document.exitPointerLock();return}if(!n){let e=Tc;Tc=0,Lf&&!e&&uo()}Lf=n,n&&(kM=!0)});var kM=!1,xR=0,vR=()=>ya&&!si()&&!Wi()&&!wg()&&!Mn&&!uc(),yR=()=>{if(vR()&&document.pointerLockElement!==Di)try{let n=Tc;Di.requestPointerLock()?.then?.(()=>{Tc===n&&(Tc=0)},()=>{})}catch{}},uu=()=>{Wn||(xR=6,yR())},Yg=()=>{ba(),uu()};document.addEventListener("pointerlockerror",()=>{xR-- >0&&setTimeout(yR,300)});vt("#go").onclick=()=>{Sg()||Yg()};vt("#pause").onclick=uo;var Tc=0,_R=0,MR=()=>{let n=document.pointerLockElement===Di;return n&&(Tc=++_R,document.exitPointerLock()),n};v_({walking:()=>ya&&!si()&&!Wi()&&!Mn&&!uc(),free:MR,lock:uu,rest:uo,shows:n=>{T_(n==="look"),c_(n==="mchat"),_c=!0}});h_({can:()=>ya&&!si()&&!Wi()&&!Mn&&!wg()&&!m_()&&document.body.classList.contains("online"),stop:DM,free:MR,lock:uu,esc:of,send:Ky,live:ds});A_(()=>Mr("look"));var co=window.LOAD,c0=()=>new Promise(n=>{let e=0,t=()=>{e++||n()};requestAnimationFrame(()=>setTimeout(t,0)),setTimeout(t,60)}),xc=async(n,e)=>{co.set(n,e),await c0(),await HM()},xU=n=>{co.fail("The campus did not load. Reload the page, or update your browser."),Sc(n),console.error(n)},OM=n=>new Yp().setMeshoptDecoder(gS).parseAsync(n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),""),bs=(n,e)=>n.traverse(t=>t.isMesh&&e(t)),vU=Math.min(8,De.capabilities.getMaxAnisotropy()),XA=new Set;function BM(n){n.traverse(e=>{if(!e.isMesh||XA.has(e.material))return;let t=e.material,i=t.userData.pic;if(XA.add(t),i&&(i.map&&(t.map=rr(i.map),t.map.anisotropy=vU),i.emissive&&(t.emissiveMap=rr(i.emissive)),i.normal)){t.normalMap=rr(i.normal,!0);let s=i.bump??1;t.normalScale.set(s,-s)}t.transparent&&(t.depthWrite=!1,t.map&&(t.polygonOffset=!0,t.polygonOffsetFactor=-2)),t.side=t.transparent?mt:_i,/^(img|leaf)/.test(t.name)&&(t.side=mt),/^(steelD|tealfl|yline|navyline|lgrey|black|lblue|sofab|teal|grey|p_(line|yel|teal|dark))$/.test(t.name)&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4),t.name==="lamp"&&(t.emissiveIntensity=5),t.name==="frost"&&(t.opacity=.2,t.roughness=.12),t.name==="lawn"&&t.color.set("#b9ad8c"),t.name==="glow"&&(t.emissiveIntensity=2.2),t.name.startsWith("img:imac")&&(t.emissiveIntensity=.75),/^(leaf|img:yleaf)/.test(t.name)&&(t.side=mt),/^img:o_win/.test(t.name)&&(t.roughness=.14),/^(img:o_(bark|palm):|bark$|o_(boot|core|white|cream|cream2|sand)$)/.test(t.name)&&oU(t),/^img:(foli|fan|fandry|o_frond|o_leaf|o_shade|o_weep):/.test(t.name)&&(cU(t),t.transparent=!1,t.depthWrite=!0,t.alphaTest=.38,t.alphaToCoverage=!0,t.side=mt,t.roughness=.75),/^img:spray/.test(t.name)&&(t.side=mt,t.depthWrite=!1,t.emissive.set("#fff"),t.emissiveIntensity=.35)})}var vM=new Map;function wR(n,e){let t=n.userData.atlas;t&&e[t]&&bs(n,i=>{if(!i.geometry.attributes.uv1)return;let s=i.material.name,r=t+s;vM.has(r)||vM.set(r,uU(i.material,rr("light:"+t),e[t],hU[s])),i.material=vM.get(r)})}function SR(n,e,t){bs(e,s=>{let r=s.material.transparent;s.castShadow=!r,s.receiveShadow=!r});let i=/^(\d)_(\w+)\|/.exec(n);i&&i[2]==="Stuff"&&wc[+i[1]].push(e),/^5_/.test(n)&&TM.push(e),(/\|(o_)?water$/.test(n)||/^(o_)?water$/.test(e.material?.name))&&bs(e,s=>{s.material=/o_water/.test(n+s.material.name)?Cm:Rm;let r=new tn().setFromObject(s);fR.push({b:r,y:r.max.y}),$x(s,r.max.y)}),wR(e,t)}async function yU(n){let e=await OM(await ar(await Nt("park")));BM(e.scene);for(let t of e.scene.children)SR(t.name,t,n.light);e.scene.updateMatrixWorld(!0),zM(e.scene),await gh(De,n.park),await _a(e.scene),Je.add(e.scene),AM(ye.position.x,-ye.position.z,ye.position.y-1.6),lu(["park","tunnel"])}async function _U(){if(window.FILES&&location.protocol==="file:")return co.fail("This page needs a server. Run npx wrangler dev and open the address it prints.");let n=await Nt("core",u=>co.set(.6*u,"Bringing in the campus"));await xc(.62,"Opening the model");let e=await ar(n),t=new DataView(e.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=([u,h])=>e.subarray(4+t+u,4+t+u+h),r=i.data;vx(i.files),await xc(.69,"Reading the walls and rooms");let[a]=await Promise.all([OM(s(i.shell)),...Object.entries(i.small).map(([u,h])=>yx(u,s(h)))]);await xc(.79,"Raising the building");let o={};for(let u of a.scene.children)o[u.name]=u;BM(a.scene);let c=o.COLLIDER;c.removeFromParent();let l=new rt;l.add(c),ga.fromGraphNode(l),await xc(.84,"Letting the daylight in");for(let u in o){let h=o[u];if(u!=="COLLIDER"){if(u.startsWith("T|")){h.removeFromParent();continue}SR(u,h,i.light)}}for(let u of r.dyn){let h=o[u.n];if(!h)continue;let f={...u,o:h,t:0};if(bs(h,d=>{d.castShadow=!1}),u.k==="cab")yc.push(h);else if(u.k==="cabpanel")yc.push(h),ru.push({o:h,k:"panel"});else if(u.k==="mirror"){h.visible=!1;let d=new bh(new Un(2.2,1.22),{textureWidth:1024,textureHeight:568,clipBias:.003,color:15331054});{let x=d.getReflectionCamera(ye).layers;x.enable(Vh),x.enable(ec)}d.position.set(Ct,1.61,-17.035);let p=new rt;p.add(d),Je.add(p),Os=d,yc.push(p)}else u.k==="cabind"||u.k==="ind"?(u.k==="cabind"&&yc.push(h),bs(h,d=>{d.material=new Bt({map:CM,side:mt,toneMapped:!1});let p=d.geometry.attributes.uv;for(let x=0;x<p.count;x++)p.setY(x,1-p.getY(x))})):u.k==="cabdoor"?Vf.push(f):u.k==="call"?ru.push({o:h,k:"call",fl:u.fl}):u.g?Gf[+u.g.slice(4)].push(f):(vs.push(f),u.man&&ru.push({o:h,k:"door",d:f}))}for(let[u,h,f]of[["tree",2.3,1.35],["palm",6.3,1.7],["o_tree",4.4,2.9],["o_weep",4.2,2.8],["o_orch",1.8,1.3],["o_shrub",.1,.75],["o_hedge",.3,.9],["o_bush",.2,.85],["o_bushf",.2,.8],["o_bushg",.5,1.05],["o_thuja",.4,.5]].flatMap(d=>[d,[d[0]+"~lo",d[1],d[2]]]).filter(d=>o["T|"+d[0]]))bs(o["T|"+u],d=>{if(!/^img:(o_|fan)/.test(d.material.name))return;let p=d.geometry,x=p.attributes.position,m=new Float32Array(x.count*3),g=new Float32Array(x.count*3),v=new I;for(let M=0;M<x.count;M++){v.fromBufferAttribute(x,M),v.y-=h;let _=v.length();if(v.normalize(),u.startsWith("palm")&&v.set(v.x*.6,Math.max(v.y,0)+.5,v.z*.6).normalize(),!u.startsWith("palm")){let y=p.attributes.normal,b=y.getX(M)*v.x+y.getY(M)*v.y+y.getZ(M)*v.z<0?-.55:.55;v.set(v.x+y.getX(M)*b,v.y+y.getY(M)*b+.3,v.z+y.getZ(M)*b).normalize()}m.set([v.x,v.y,v.z],M*3);let w=u.startsWith("palm")?.45+.55*Math.min(1,_/1.7):(.42+.58*Math.min(1,Math.max(0,(_/f-.35)/.6)))*(.8+.2*v.y);g.set([w,w,w],M*3)}p.setAttribute("normal",new tt(m,3)),p.setAttribute("color",new tt(g,3)),d.material.vertexColors=!0});for(let u of Qx)for(let h of[u,u+"~lo"])bs(o["T|"+h]??new rt,f=>ev(f,h));await xc(.89,"Planting the trees"),Je.add(CR(o,r.inst)),zx(r,vs,vt("#snd")),F_(vt("#wallet")),z_({sc:Je,cam:ye,touch:Wn,inst:r.inst,hooks:bU});for(let u=0;u<5;u++){let h=new Ye(new Ou(.073,.084,40),new Bt({color:"#ffb020",side:mt,toneMapped:!1}));h.position.set(Ct+.86,0,-14.822),h.rotation.y=Math.PI,h.visible=!1,Je.add(h),FM.push(h)}await xc(.93,"Filling the pools"),Je.add(a.scene),Je.updateMatrixWorld(!0),zM(a.scene);try{nv()}catch(u){if(!Gn.gone(De))throw u;De.autoClear=!0,De.setRenderTarget(null)}if(await xc(.95,"Drawing the first picture"),EM)try{await PR(r,i,u=>co.set(.95+.03*u,"Walking over to the student residence"))}catch(u){Sc(u),console.error(u)}for(uM({sc:Je,cam:ye,R:De,net:sf,sound:zi}),await _a(Je),Ff("all"),De.shadowMap.needsUpdate=!0,i0(ma),AM(0,-30,0),Yy({sc:Je,cam:ye,L:Le,dyn:vs,warm:_a,up:()=>{Qa(),rc()},me:()=>{let u=Qv()??sg(qn,Zi),h=$t==="out"||$t==="roof";return u?{...u,ground:!0,wet:!1,cab:!1,open:h}:{x:vi(),y:Ln(),z:En(),yaw:qn,pitch:Zi,ground:Sn,wet:Li!==null,cab:Bs(),open:h}},place:MU,last:()=>_M.t,change:()=>{si()&&Eh(!ds())},chat:l_,disco:lM,say:ro,touch:Wn,wall:(u,h)=>ga.blocked(u,h)}),av({R:De,sc:Je,dots:t_,lod:Ff,U:ii,level:RM,sky:Je.userData.sky,canvas:vt("#map"),outside:()=>$t==="out"||$t==="roof"||!$t}),gv(vt("#way"),{people:()=>ds()?[...mg()].filter(u=>u.now):[],reach:km}),xs=!0;!ER;){await HM();try{Zg()}catch(u){if(!Gn.gone(De))throw u}await c0()}co.done(),vt("#go").disabled=!1,window.T.ready=!0,w_(),Wf("campus_loaded",{seconds:Math.round(performance.now()/100)/10,...co.times(),touch:Wn,gpu:tU()}),TU(r,i).catch(u=>{Sc(u),console.error(u)})}function MU(n){let e=vi(),t=Ln();if(!(Math.hypot(e-ma[0],t-ma[1])>1))for(let i=0;i<33;i++){let s=i%11,r=(s+1>>1)*(s%2?1:-1)*1.2,a=Math.floor(i/11)*1.2;if(!n(ma[0]+r,ma[1]-a)){i&&(We.start.x+=ma[0]+r-e,We.end.x=We.start.x,We.start.z=We.end.z=a-ma[1]);return}}}var zM=n=>{let e=new Set([...vs,...Vf,...Gf.flat()].map(t=>t.o).concat(yc));n.traverse(t=>{!e.has(t)&&t!==n&&(t.matrixAutoUpdate=!1)})},Qg=!0,SM=!0,zf=0,au=!1,ER=!1,e0;function TR(){e0?.dispose();let n=new js,e=Je.userData.sky.clone(),t=new Ye(new Ia(600,24),new Bt({color:"#8d8474"}));e.material=e.material.clone(),e.material.color.setRGB(1,.82,.63),e.position.set(0,0,0),t.rotation.x=-Math.PI/2,t.position.y=-3,n.add(e,t),e0=cR.fromScene(n,0,.1,800,{size:256}),e.material.dispose(),t.material.dispose(),t.geometry.dispose()}try{TR()}catch(n){if(!Gn.gone(De))throw n}async function wU(){await _a(Je),Hf.push(()=>{Qg=!1,$t="",zf++,setTimeout(()=>Fo(De).then(()=>zf--),200)})}var jA=Promise.resolve();function _a(n){zf++;let e=jA.then(()=>AR(n));return jA=e.catch(()=>{}).then(()=>Fo(De,3e3)).finally(()=>zf--),e}async function AR(n){await HM();let e=Je.environment,t=De.toneMapping,i;try{SM||(Je.environment=null,lo.visible=!0,De.toneMapping=Mi,De.setRenderTarget(vc),De.compile(n,ye,Je)),Je.environment=e??e0.texture,lo.visible=!1,SM||(De.toneMapping=t,De.compile(n,ye,Je),De.setRenderTarget(null)),i=De.compileAsync(n,ye,Je)}catch(s){if(!Gn.gone(De))throw s}finally{Je.environment=e,lo.visible=!1,De.toneMapping=t,De.setRenderTarget(null)}if(i&&await Promise.race([i,new Promise(s=>setTimeout(s,8e3))]),Gn.gone(De))return AR(n)}var Df=0,RR=[],HM=async()=>{for(;Gn.gone(De);)await new Promise(n=>{RR.push(n),setTimeout(n,500)})},Nf=vt("#lost");De.domElement.addEventListener("webglcontextlost",()=>{Gn.lost=au=!0,Df++;let n=Df,e=performance.now();Wf("graphics_lost",{seconds:Math.round(e/1e3),step:xs?window.T.full?"walking":"pictures":co.step,hidden:document.hidden,times:n}),xs&&(DM(),Nf.hidden=!1,Nf.classList.remove("late"),setTimeout(()=>{Gn.lost&&Df===n&&Nf.classList.add("late")},6e3))});vt("#lost button").onclick=()=>location.reload();De.domElement.addEventListener("webglcontextrestored",async()=>{let n=Df,e=performance.now(),t=()=>n===Df;try{(Wn||n>1)&&(Gn.lean=!0,document.body.classList.add("plain"),Ec.refl=!1,Mc=Math.min(Mc,1.5),$i.shadow.mapSize.setScalar(2048),t0()),Gn.spare=n>(Wn?1:2),$i.shadow.map?.dispose(),$i.shadow.map=null;let i=await _x();if(!t())return;TR(),lu(),sv.centre.set(1e4,1e4),Gn.lost=!1;for(let s of RR.splice(0))s();if(!xs){au=!1;return}if(await _a(Je),!t())return;au=!1,Nf.hidden=!0,_c=!0,Wf("graphics_back",{seconds:Math.round((performance.now()-e)/100)/10,times:n}),await gh(De,i),t()&&Hf.push(()=>lu())}catch(i){t()&&!Gn.gone(De)&&(Gn.lost=au=!1,Nf.classList.add("late"),Sc(i)),console.error(i)}});var SU=[0,1,2,3].map(n=>{let e={visible:!0};return wc[n].push(e),e}),EU={visible:!0};function CR(n,e){let t=new rt,i={};for(let l of e)n["T|"+l[0]]&&(i[l[0]]??=[]).push(l);let s=new Xt,r=new I(0,1,0),a=new I(1,1,1),o=new tn,c=new Dt;for(let l in i){let u=i[l],h=fU[l],f=u.map(_=>new Ee().compose(new I(_[2],_[4],-_[3]),s.setFromAxisAngle(r,_[5]*Ac),a.setScalar(_[6]??1))),d=(_,w,y)=>{if(!_)return null;let b=[];return bs(_,S=>{if(/^o?_?jet$/.test(l)&&/spray/.test(S.material.name))return;let L=new So(S.geometry,S.material,w),R=S.material.transparent;L.castShadow=y&&!R&&!/^(o_house|tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(l),L.receiveShadow=!R,L.frustumCulled=L.matrixAutoUpdate=!1,L.instanceMatrix.setUsage(ah),h&&L.setColorAt(0,a),t.add(L),b.push(L)}),b},p=n["T|"+l+"~lo"],x=p?Math.min(u.length,h?h[2]:70):u.length,m=[d(n["T|"+l],p?x:u.length,!p),d(p,u.length,!0),d(n["T|"+l+"~far"],u.length,!1)];o.makeEmpty(),bs(n["T|"+l],_=>{_.geometry.computeBoundingBox(),o.union(_.geometry.boundingBox)}),o.getBoundingSphere(c);let g=/^(o_|tree|palm)/.test(l)?1.25:1,v=/^(o_|tree|palm|jet)/.test(l),M={name:l,tier:m,on:u.map(_=>SU[_[1]]??EU),cap:x,m:f,d:h?h[1]:l==="imac"?4.2:5,now:[0,0,0],dirty:[1e9,1e9,1e9],want:[0,1,2].map(()=>new Int32Array(u.length).fill(-1)),p:f.map((_,w)=>{let y=u[w][6]??1;if(h)return[u[w][2],u[w][4]+h[0]*y+.5,-u[w][3],h[3]];let b=c.center.clone().applyMatrix4(_);return[b.x,b.y,b.z,c.radius*y*g,!v&&u[w][1]<4]}),c:h&&u.map((_,w)=>{let y=w*.618%1,b=w*.755%1;return new ve(.84+.3*y,.9+.2*b,.82+.25*y*b)})};If.push(M),(l==="jet"||l==="o_jet")&&(l==="jet"?Pm(u,"pool",.95,1.9,Im,.1):Pm(u,"rill",.35,.25,Math.round(Im*.22),.05))}return t}async function PR(n,e,t){let i=await OM(await ar(await Nt("furn",t))),s={};BM(i.scene);for(let c of i.scene.children)s[c.name]=c;for(let c of["T|snack","T|snackc"])bs(s[c],l=>{/^img:items/.test(l.material.name)&&(l.material=l.material.clone(),l.material.emissive.set("#fff"),l.material.emissiveMap=l.material.map,l.material.emissiveIntensity=.85)});let r=new rt;for(let c in s)if(!c.startsWith("T|")){let l=s[c];bs(l,u=>{u.castShadow=!1,u.receiveShadow=!u.material.transparent}),wR(l,e.light),l.userData.atlas==="yard"&&bs(l,u=>Object.assign(u.material,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8})),r.add(l)}r.updateMatrixWorld(!0),zM(r),await _a(r),Je.add(r);let a=CR(s,n.inst);for(let c of If)for(let l of c.tier)if(l)for(let u of l)u.visible=!1;await _a(a),Je.add(a),H_(s),Jg="x",lu();let o=matchMedia("(prefers-reduced-motion: reduce)").matches;hy({cam:ye,lods:If,inst:n.inst,solid:ga,popup:vt("#perch"),touch:Wn,still:o,taken:xg,sound:Dl,calm:()=>{iu=0,ht.set(0,0,0)},turn:(c,l)=>{qn=c,Zi=l},free:()=>{iu=0,ht.set(0,0,0),pa=null}}),ty({cam:ye,lods:If,inst:n.inst,model:s["T|imac"],solid:ga,popup:vt("#sit"),touch:Wn,calm:qf,still:o,seated:(c,l,u)=>ng()&&vy()===sc(c,l,u)?sg(qn,Zi):null,taken:(c,l,u)=>{let h=sc(c,l,u);return!!h&&xg(h)},lock:()=>{kM&&uu()}}),window.T.furnished=!0}async function TU(n,e){SM=!1;let t=yU(e).catch(s=>{Sc(s),console.error(s)});window.T.furnished||await PR(n,e),await wU(),t.then(QF).catch(s=>{Sc(s),console.error(s)}).finally(()=>window.T.garage=!0).then(eU).catch(s=>{Sc(s),console.error(s)});let i=["light:yard","light:home"];await gh(De,EM?[...i,...e.order.filter(s=>!i.includes(s))]:e.order),Hf.push(()=>{lv(),lu()},()=>{window.T.full=!0})}function lu(n){for(let e in va)(!n||n.includes(e))&&uR(e);(!n||n.includes($t))&&($t=""),n||(De.shadowMap.needsUpdate=!0)}var Hf=[],oo=0,KA=[0,0,0,0];function AU(n){let e=[vi(),Ln(),qn,Zi],t=!si()&&e.some((r,a)=>Math.abs(r-KA[a])>.002);if(KA=e,oo=t?Math.min(oo,0)-n:Math.max(oo,0)+n,Hf.length){(oo>.4||oo<-6)&&(oo=0,Hf.shift()());return}if(oo<.6||!window.T.full||window.T.pause)return;let i=ye.position,s=o0.filter(r=>r[0]!=="cab").map(r=>[Math.hypot(r[1]-i.x,(r[3]-i.y)*2,r[2]+i.z),r]).sort((r,a)=>r[0]-a[0]).slice(0,4).find(([r,a])=>r<30&&!va[a[0]]);s&&(oo=0,lR(s[1]))}var RU=()=>document.readyState==="loading"?new Promise(n=>addEventListener("DOMContentLoaded",n,{once:!0})):Promise.resolve();RU().then(_U).catch(xU);window.T={get drive(){return It},get cats(){return PM},greet:lg,getIn:oR,follow:aR,render:Uf,seat:ay,chair:rg,sound:zi,lookAt:(n,e,t)=>{let i=ye.position;qn=Math.atan2(-(n-i.x),-(t-i.z)),Zi=Math.atan2(e-i.y,Math.hypot(n-i.x,t-i.z))},sc:Je,cam:ye,press:ru,Q:Ec,U:ii,ZONES:o0,envs:va,pick:NM,click:cu,act:a0,put:i0,step:eR,draw:Zg,jump:s0,ev:Rf,nature:rv,map:uv,way:xv,crowd:yg,chat:f_,closet:R_,menu:y_,vend:J_,wallet:Lg,disco:dM,wet:()=>Li,level:()=>RM(En()),START:ma,L:Le,call:ou,dyn:vs,R:De,pause:!1,go:ba,stop:uo,paused:si,aim:(n,e)=>{qn=Math.atan2(-(n-We.start.x),e+We.start.z)},pos:()=>[We.start.x,-We.start.z,We.start.y-Vn],view:(n,e,t,i,s)=>{ye.position.set(n,t,-e),ye.rotation.set(s*Ac,i*Ac,0),Uf()}};rR();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
