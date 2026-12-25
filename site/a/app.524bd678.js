(()=>{var OR=Object.defineProperty;var Ln=(n,e)=>{for(var t in e)OR(n,t,{get:e[t],enumerable:!0})};var Xw=0,Lb=1,jw=2;var No=1,Kw=2,_l=3,Ti=0,gn=1,pt=2,$r=0,Ml=1,Zr=2,Db=3,Nb=4,wl=5;var Qr=100,Jw=101,Yw=102,$w=103,Zw=104,lh=200,Ha=201,Qw=202,eS=203,Fb=204,kb=205,tS=206,nS=207,iS=208,sS=209,rS=210,aS=211,oS=212,cS=213,lS=214,Jd=0,Yd=1,$d=2,nl=3,Zd=4,Qd=5,ep=6,tp=7,Ub=0,uS=1,hS=2,Ai=0,Ob=1,Bb=2,zb=3,Hb=4,Gb=5,uh=6,Vb=7,vb="attached",fS="detached",Wb=300,ea=301,Ga=302,hh=303,fh=304,$s=1e3,ls=1001,il=1002,dt=1003,Sl=1004;var dh=1005;var Ft=1006,vp=1007;var ms=1008;var Ri=1009,qb=1010,Xb=1011,El=1012,yp=1013,ks=1014,Nn=1015,fn=1016,_p=1017,Mp=1018,Fo=1020,jb=35902,Kb=35899,Jb=1021,Yb=1022,Fn=1023,Zs=1026,ar=1027,wp=1028,Sp=1029,Va=1030,Ep=1031;var Tp=1033,ph=33776,mh=33777,gh=33778,bh=33779,Ap=35840,Rp=35841,Cp=35842,Pp=35843,Ip=36196,Lp=37492,Dp=37496,Np=37488,Fp=37489,xh=37490,kp=37491,Up=37808,Op=37809,Bp=37810,zp=37811,Hp=37812,Gp=37813,Vp=37814,Wp=37815,qp=37816,Xp=37817,jp=37818,Kp=37819,Jp=37820,Yp=37821,$p=36492,Zp=36494,Qp=36495,em=36283,tm=36284,vh=36285,nm=36286;var Eo=2300,To=2301,jd=2302,yb=2303,_b=2400,Mb=2401,wb=2402,dS=2500;var $b=0,yh=1,Tl=2,pS=3200;var im=0,mS=1,ta="",Mt="srgb",li="srgb-linear",Vu="linear",gt="srgb";var Kd=7680;var gS=519,bS=512,xS=513,vS=514,Zb=515,yS=516,_S=517,Qb=518,ex=519,tx=35044,_h=35048;var Mh="300 es",us=2e3,sl=2001;function BR(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var zR={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zR.Float16Array=Float16Array);function HR(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function MS(){let n=rl("canvas");return n.style.display="block",n}var ZM={},al=null;function Wu(...n){let e="THREE."+n.shift();al?al("log",e,...n):console.log(e,...n)}function wS(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=wS(n);let e="THREE."+n.shift();if(al)al("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=wS(n);let e="THREE."+n.shift();if(al)al("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function hs(...n){let e=n.join(" ");e in ZM||(ZM[e]=!0,Pe(...n))}function SS(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ES={[Jd]:Jd,[$d]:ep,[Zd]:Zd,[nl]:Qd,[Yd]:Yd,[ep]:$d,[tp]:tp,[Qd]:nl},Qs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],QM=1234567,Hu=Math.PI/180,Ao=180/Math.PI;function or(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function nx(n,e){return(n%e+e)%e}function GR(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function VR(n,e,t){return n!==e?(t-n)/(e-n):0}function Gu(n,e,t){return(1-t)*n+t*e}function WR(n,e,t,i){return Gu(n,e,1-Math.exp(-t*i))}function qR(n,e=1){return e-Math.abs(nx(n,e*2)-e)}function XR(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function jR(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function KR(n,e){return n+Math.floor(Math.random()*(e-n+1))}function JR(n,e){return n+Math.random()*(e-n)}function YR(n){return n*(.5-Math.random())}function $R(n){n!==void 0&&(QM=n);let e=QM+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ZR(n){return n*Hu}function QR(n){return n*Ao}function e3(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function t3(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function wh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function n3(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*d,o*l);break;case"YXY":n.set(c*d,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*d,o*u,o*l);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ix(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=sm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function sx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=sm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var rm={DEG2RAD:Hu,RAD2DEG:Ao,generateUUID:or,clamp:qe,euclideanModulo:nx,mapLinear:GR,inverseLerp:VR,lerp:Gu,damp:WR,pingpong:qR,smoothstep:XR,smootherstep:jR,randInt:KR,randFloat:JR,randFloatSpread:YR,seededRandom:$R,degToRad:ZR,radToDeg:QR,isPowerOfTwo:e3,ceilPowerOfTwo:t3,floorPowerOfTwo:wh,setQuaternionFromProperEuler:n3,normalize:sx,denormalize:ix},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,c=c*g+f*o,l=l*g+d*o,u=u*g+p*o,h=h*g+x*o}else{c=c*g+f*o,l=l*g+d*o,u=u*g+p*o,h=h*g+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-o*d,e[t+2]=l*p+u*d+o*f-c*h,e[t+3]=u*p-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ew.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ew.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return q0.copy(this).projectOnVector(e),this.sub(q0)}reflect(e){return this.sub(q0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},q0=new I,ew=new Xt,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],_=s[7],w=s[2],y=s[5],b=s[8];return r[0]=a*x+o*v+c*w,r[3]=a*m+o*M+c*y,r[6]=a*g+o*_+c*b,r[1]=l*x+u*v+h*w,r[4]=l*m+u*M+h*y,r[7]=l*g+u*_+h*b,r[2]=f*x+d*v+p*w,r[5]=f*m+d*M+p*y,r[8]=f*g+d*_+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,p=t*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(X0.makeScale(e,t)),this}rotate(e){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(X0.makeRotation(-e)),this}translate(e,t){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(X0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},X0=new Xe,tw=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nw=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i3(){let n={enabled:!0,workingColorSpace:li,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=tl(s.r),s.g=tl(s.g),s.b=tl(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ta?Vu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[li]:{primaries:e,whitePoint:i,transfer:Vu,toXYZ:tw,fromXYZ:nw,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:tw,fromXYZ:nw,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}var tt=i3();function Or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fc,np=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fc===void 0&&(Fc=rl("canvas")),Fc.width=e.width,Fc.height=e.height;let s=Fc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Or(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Or(t[i]/255)*255):t[i]=Or(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s3=0,ol=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s3++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(j0(s[a].image)):r.push(j0(s[a]))}else r=j0(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function j0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?np.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var r3=0,K0=new I,zt=class n extends Qs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ls,s=ls,r=Ft,a=ms,o=Fn,c=Ri,l=n.DEFAULT_ANISOTROPY,u=ta){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r3++}),this.uuid=or(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(K0).x}get height(){return this.source.getSize(K0).y}get depth(){return this.source.getSize(K0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wb)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Wb;zt.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=qe(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(d+1)/2,w=(g+1)/2,y=(u+f)/4,b=(h+x)/4,S=(p+m)/4;return M>_&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=b/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=y/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=b/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ip=class extends Qs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ol(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends ip{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qu=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sp=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Se=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m)}set(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/kc.setFromMatrixColumn(e,0).length(),r=1/kc.setFromMatrixColumn(e,1).length(),a=1/kc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f-x*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a3,e,o3)}lookAt(e,t,i){let s=this.elements;return zi.subVectors(e,t),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),La.crossVectors(i,zi),La.lengthSq()===0&&(Math.abs(i.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),La.crossVectors(i,zi)),La.normalize(),dd.crossVectors(zi,La),s[0]=La.x,s[4]=dd.x,s[8]=zi.x,s[1]=La.y,s[5]=dd.y,s[9]=zi.y,s[2]=La.z,s[6]=dd.z,s[10]=zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],M=i[7],_=i[11],w=i[15],y=s[0],b=s[4],S=s[8],D=s[12],R=s[1],N=s[5],L=s[9],P=s[13],U=s[2],z=s[6],B=s[10],H=s[14],J=s[3],X=s[7],Q=s[11],pe=s[15];return r[0]=a*y+o*R+c*U+l*J,r[4]=a*b+o*N+c*z+l*X,r[8]=a*S+o*L+c*B+l*Q,r[12]=a*D+o*P+c*H+l*pe,r[1]=u*y+h*R+f*U+d*J,r[5]=u*b+h*N+f*z+d*X,r[9]=u*S+h*L+f*B+d*Q,r[13]=u*D+h*P+f*H+d*pe,r[2]=p*y+x*R+m*U+g*J,r[6]=p*b+x*N+m*z+g*X,r[10]=p*S+x*L+m*B+g*Q,r[14]=p*D+x*P+m*H+g*pe,r[3]=v*y+M*R+_*U+w*J,r[7]=v*b+M*N+_*z+w*X,r[11]=v*S+M*L+_*B+w*Q,r[15]=v*D+M*P+_*H+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=c*d-l*f,M=o*d-l*h,_=o*f-c*h,w=a*d-l*u,y=a*f-c*u,b=a*h-o*u;return t*(x*v-m*M+g*_)-i*(p*v-m*w+g*y)+s*(p*M-x*w+g*b)-r*(p*_-x*y+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-i*a,M=t*c-s*a,_=t*l-r*a,w=i*c-s*o,y=i*l-r*o,b=s*l-r*c,S=u*x-h*p,D=u*m-f*p,R=u*g-d*p,N=h*m-f*x,L=h*g-d*x,P=f*g-d*m,U=v*P-M*L+_*N+w*R-y*D+b*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return e[0]=(o*P-c*L+l*N)*z,e[1]=(s*L-i*P-r*N)*z,e[2]=(x*b-m*y+g*w)*z,e[3]=(f*y-h*b-d*w)*z,e[4]=(c*R-a*P-l*D)*z,e[5]=(t*P-s*R+r*D)*z,e[6]=(m*_-p*b-g*M)*z,e[7]=(u*b-f*_+d*M)*z,e[8]=(a*L-o*R+l*S)*z,e[9]=(i*R-t*L-r*S)*z,e[10]=(p*y-x*_+g*v)*z,e[11]=(h*_-u*y-d*v)*z,e[12]=(o*D-a*N-c*S)*z,e[13]=(t*N-i*D+s*S)*z,e[14]=(x*M-p*w-m*v)*z,e[15]=(u*w-h*M+f*v)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,p=r*h,x=a*u,m=a*h,g=o*h,v=c*l,M=c*u,_=c*h,w=i.x,y=i.y,b=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+_)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-_)*y,s[5]=(1-(f+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+M)*b,s[9]=(m-v)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=kc.set(s[0],s[1],s[2]).length(),o=kc.set(s[4],s[5],s[6]).length(),c=kc.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cs.copy(this);let l=1/a,u=1/o,h=1/c;return Cs.elements[0]*=l,Cs.elements[1]*=l,Cs.elements[2]*=l,Cs.elements[4]*=u,Cs.elements[5]*=u,Cs.elements[6]*=u,Cs.elements[8]*=h,Cs.elements[9]*=h,Cs.elements[10]*=h,t.setFromRotationMatrix(Cs),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=us,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===us)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sl)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=us,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===us)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===sl)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kc=new I,Cs=new Se,a3=new I(0,0,0),o3=new I(1,1,1),La=new I,dd=new I,zi=new I,iw=new Se,sw=new Xt,Br=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return iw.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iw,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sw.setFromEuler(this),this.setFromQuaternion(sw,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Br.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c3=0,rw=new I,Uc=new Xt,Ir=new Se,pd=new I,Ru=new I,l3=new I,u3=new Xt,aw=new I(1,0,0),ow=new I(0,1,0),cw=new I(0,0,1),lw={type:"added"},h3={type:"removed"},Oc={type:"childadded",child:null},J0={type:"childremoved",child:null},Y0=!0,$0=!0,Yt=class n extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c3++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Br,i=new Xt,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Xe}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Y0,this.matrixWorldAutoUpdate=$0,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Uc.setFromAxisAngle(e,t),this.quaternion.multiply(Uc),this}rotateOnWorldAxis(e,t){return Uc.setFromAxisAngle(e,t),this.quaternion.premultiply(Uc),this}rotateX(e){return this.rotateOnAxis(aw,e)}rotateY(e){return this.rotateOnAxis(ow,e)}rotateZ(e){return this.rotateOnAxis(cw,e)}translateOnAxis(e,t){return rw.copy(e).applyQuaternion(this.quaternion),this.position.add(rw.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(aw,e)}translateY(e){return this.translateOnAxis(ow,e)}translateZ(e){return this.translateOnAxis(cw,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ir.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pd.copy(e):pd.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ru.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ir.lookAt(Ru,pd,this.up):Ir.lookAt(pd,Ru,this.up),this.quaternion.setFromRotationMatrix(Ir),s&&(Ir.extractRotation(s.matrixWorld),Uc.setFromRotationMatrix(Ir),this.quaternion.premultiply(Uc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lw),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h3),J0.child=e,this.dispatchEvent(J0),J0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lw),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ru,e,l3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ru,u3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Y0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Y0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$0=e}};Yt.DEFAULT_UP=new I(0,1,0);var rt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},f3={type:"move"},cl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f3)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},TS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Z0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=nx(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Z0(a,r,e+1/3),this.g=Z0(a,r,e),this.b=Z0(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=TS[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}copyLinearToSRGB(e){return this.r=tl(e.r),this.g=tl(e.g),this.b=tl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return tt.workingToColorSpace(ei.copy(this),e),Math.round(qe(ei.r*255,0,255))*65536+Math.round(qe(ei.g*255,0,255))*256+Math.round(qe(ei.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(ei.copy(this),t);let i=ei.r,s=ei.g,r=ei.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Mt){tt.workingToColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,s=ei.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ps),this.setHSL(Ps.h+e,Ps.s+t,Ps.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ps),e.getHSL(yo),Ps.s===0&&(Ps.h=yo.h),yo.s===0&&(yo.h=Ps.h);let i=Gu(Ps.h,yo.h,t),s=Gu(Ps.s,yo.s,t),r=Gu(Ps.l,yo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new ce;ce.NAMES=TS;var Xu=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ce(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},er=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Br,this.environmentIntensity=1,this.environmentRotation=new Br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Is=new I,Lr=new I,Q0=new I,Dr=new I,Bc=new I,zc=new I,uw=new I,eb=new I,tb=new I,nb=new I,ib=new We,sb=new We,rb=new We,Oa=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Is.subVectors(e,t),s.cross(Is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Is.subVectors(s,t),Lr.subVectors(i,t),Q0.subVectors(e,t);let a=Is.dot(Is),o=Is.dot(Lr),c=Is.dot(Q0),l=Lr.dot(Lr),u=Lr.dot(Q0),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,p=(a*u-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Dr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dr.x),c.addScaledVector(a,Dr.y),c.addScaledVector(o,Dr.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return ib.setScalar(0),sb.setScalar(0),rb.setScalar(0),ib.fromBufferAttribute(e,t),sb.fromBufferAttribute(e,i),rb.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ib,r.x),a.addScaledVector(sb,r.y),a.addScaledVector(rb,r.z),a}static isFrontFacing(e,t,i,s){return Is.subVectors(i,t),Lr.subVectors(e,t),Is.cross(Lr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Is.subVectors(this.c,this.b),Lr.subVectors(this.a,this.b),Is.cross(Lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Bc.subVectors(s,i),zc.subVectors(r,i),eb.subVectors(e,i);let c=Bc.dot(eb),l=zc.dot(eb);if(c<=0&&l<=0)return t.copy(i);tb.subVectors(e,s);let u=Bc.dot(tb),h=zc.dot(tb);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Bc,a);nb.subVectors(e,r);let d=Bc.dot(nb),p=zc.dot(nb);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(zc,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return uw.subVectors(r,s),o=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(uw,o);let g=1/(m+x+f);return a=x*g,o=f*g,t.copy(i).addScaledVector(Bc,a).addScaledVector(zc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ls.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ls.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ls.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ls):Ls.fromBufferAttribute(r,a),Ls.applyMatrix4(e.matrixWorld),this.expandByPoint(Ls);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),md.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),md.copy(i.boundingBox)),md.applyMatrix4(e.matrixWorld),this.union(md)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ls),Ls.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cu),gd.subVectors(this.max,Cu),Hc.subVectors(e.a,Cu),Gc.subVectors(e.b,Cu),Vc.subVectors(e.c,Cu),!ab(d3,Hc,Gc,Vc,gd)))return!1;Da.subVectors(Gc,Hc),Na.subVectors(Vc,Gc),_o.subVectors(Hc,Vc);let t=[0,-Da.z,Da.y,0,-Na.z,Na.y,0,-_o.z,_o.y,Da.z,0,-Da.x,Na.z,0,-Na.x,_o.z,0,-_o.x,-Da.y,Da.x,0,-Na.y,Na.x,0,-_o.y,_o.x,0];return ab(t,Hc,Gc,Vc,gd)?(bd.crossVectors(Da,Na),t=[bd.x,bd.y,bd.z],ab(t,Hc,Gc,Vc,gd)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ls).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ls).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nr=[new I,new I,new I,new I,new I,new I,new I,new I],Ls=new I,md=new sn,Hc=new I,Gc=new I,Vc=new I,Da=new I,Na=new I,_o=new I,Cu=new I,gd=new I,bd=new I,Mo=new I,d3=[1,0,0,0,1,0,0,0,1];function ab(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Mo.fromArray(n,r);let o=s.x*Math.abs(Mo.x)+s.y*Math.abs(Mo.y)+s.z*Math.abs(Mo.z),c=e.dot(Mo),l=t.dot(Mo),u=i.dot(Mo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var hn=new I,xd=new xe,p3=0,Ye=class extends Qs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p3++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tx,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?sm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xd.fromBufferAttribute(this,t),xd.applyMatrix3(e),this.setXY(t,xd.x,xd.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ix(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sx(e,this.array)}};var ll=class extends Ye{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ul=class extends Ye{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Ye{constructor(e,t,i){super(new Float32Array(e),t,i)}},m3=new sn,Pu=new I,ob=new I,kt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):m3.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pu.subVectors(e,this.center);let t=Pu.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pu,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ob.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pu.copy(e.center).add(ob)),this.expandByPoint(Pu.copy(e.center).sub(ob))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g3=0,cs=new Se,cb=new Yt,Wc=new I,Hi=new sn,Iu=new sn,Ks=new I,vd=new I,yd=new I,ct=class n extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g3++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(BR(e)?ul:ll)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cs.makeRotationFromQuaternion(e),this.applyMatrix4(cs),this}rotateX(e){return cs.makeRotationX(e),this.applyMatrix4(cs),this}rotateY(e){return cs.makeRotationY(e),this.applyMatrix4(cs),this}rotateZ(e){return cs.makeRotationZ(e),this.applyMatrix4(cs),this}translate(e,t,i){return cs.makeTranslation(e,t,i),this.applyMatrix4(cs),this}scale(e,t,i){return cs.makeScale(e,t,i),this.applyMatrix4(cs),this}lookAt(e){return cb.lookAt(e),cb.updateMatrix(),this.applyMatrix4(cb.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wc).negate(),this.translate(Wc.x,Wc.y,Wc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hi.setFromBufferAttribute(r),this.morphTargetsRelative?(vd.addVectors(this.boundingBox.min,Hi.min),yd.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(vd),this.boundingBox.expandByPoint(yd)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Iu.setFromBufferAttribute(o),this.morphTargetsRelative?(vd.addVectors(Hi.min,Iu.min),yd.addVectors(Hi.max,Iu.max),Hi.expandByPoint(vd),Hi.expandByPoint(yd)):(Hi.expandByPoint(Iu.min),Hi.expandByPoint(Iu.max))}Hi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ks.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ks));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ks.fromBufferAttribute(o,l),c&&(Wc.fromBufferAttribute(e,l),Ks.add(Wc)),s=Math.max(s,i.distanceToSquared(Ks))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new I,c[D]=new I;let u=new I,h=new I,f=new I,d=new xe,p=new xe,x=new xe,m=new I,g=new I;function v(D,R,N){l[D]=l[R]=l[N]=1,u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),o[D].add(m),o[R].add(m),o[N].add(m),c[D].add(g),c[R].add(g),c[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,R=M.length;D<R;++D){let N=M[D],L=N.start,P=N.count;for(let U=L,z=Math.min(e.count,L+P);U<z;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new I,w=new I,y=new I,b=new I;function S(D){y.fromBufferAttribute(s,D),b.copy(y);let R=o[D];_.copy(R),_.sub(y.multiplyScalar(y.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),w.crossVectors(b,R);let L=w.dot(c[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,L)}for(let D=0,R=i.count;D<R;++D)l[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ye(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ks.fromBufferAttribute(e,t),Ks.normalize(),e.setXYZ(t,Ks.x,Ks.y,Ks.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new Ye(f,u,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tx,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hw(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hw(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function hw(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=or()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ci=new I,Ba=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?sm(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ye(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ix(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sx(e,this.data.array)}},lb=new I,b3=new I,x3=new Xe,Gn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lb.subVectors(i,t).cross(b3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(lb),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||x3.getNormalMatrix(e),s=this.coplanarPoint(lb).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v3=0,ui=class extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v3++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Ml,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fb,this.blendDst=kb,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=nl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kd,this.stencilZFail=Kd,this.stencilZPass=Kd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hl=class extends ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qc,Lu=new I,Xc=new I,jc=new I,Kc=new xe,Du=new xe,AS=new Se,_d=new I,Nu=new I,Md=new I,fw=new xe,ub=new xe,dw=new xe,ju=class extends Yt{constructor(e=new hl){if(super(),this.isSprite=!0,this.type="Sprite",qc===void 0){qc=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ro(t,5);qc.setIndex([0,1,2,0,2,3]),qc.setAttribute("position",new Ba(i,3,0,!1)),qc.setAttribute("uv",new Ba(i,2,3,!1))}this.geometry=qc,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xc.setFromMatrixScale(this.matrixWorld),AS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xc.multiplyScalar(-jc.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;wd(_d.set(-.5,-.5,0),jc,a,Xc,s,r),wd(Nu.set(.5,-.5,0),jc,a,Xc,s,r),wd(Md.set(.5,.5,0),jc,a,Xc,s,r),fw.set(0,0),ub.set(1,0),dw.set(1,1);let o=e.ray.intersectTriangle(_d,Nu,Md,!1,Lu);if(o===null&&(wd(Nu.set(-.5,.5,0),jc,a,Xc,s,r),ub.set(0,1),o=e.ray.intersectTriangle(_d,Md,Nu,!1,Lu),o===null))return;let c=e.ray.origin.distanceTo(Lu);c<e.near||c>e.far||t.push({distance:c,point:Lu.clone(),uv:Oa.getInterpolation(Lu,_d,Nu,Md,fw,ub,dw,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function wd(n,e,t,i,s,r){Kc.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Du.x=r*Kc.x-s*Kc.y,Du.y=s*Kc.x+r*Kc.y):Du.copy(Kc),n.copy(e),n.x+=Du.x,n.y+=Du.y,n.applyMatrix4(AS)}var Fr=new I,hb=new I,Sd=new I,Ed=new I,tr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fr.copy(this.origin).addScaledVector(this.direction,t),Fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hb.copy(e).add(t).multiplyScalar(.5),Sd.copy(t).sub(e).normalize(),Ed.copy(this.origin).sub(hb);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sd),o=Ed.dot(this.direction),c=-Ed.dot(Sd),l=Ed.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*c-o,f=a*o-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(hb).addScaledVector(Sd,f),d}intersectSphere(e,t){if(e.radius<0)return null;Fr.subVectors(e.center,this.origin);let i=Fr.dot(this.direction),s=Fr.dot(Fr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fr)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,v=i.y-a.y,M=i.z-a.z,_=Math.abs(c),w=Math.abs(l),y=Math.abs(u),b,S,D,R,N,L,P,U,z,B,H,J;if(_>=w&&_>=y?(D=c,L=h,z=p,J=g,c>=0?(b=l,S=u,R=f,N=d,P=x,U=m,B=v,H=M):(b=u,S=l,R=d,N=f,P=m,U=x,B=M,H=v)):w>=y?(D=l,L=f,z=x,J=v,l>=0?(b=u,S=c,R=d,N=h,P=m,U=p,B=M,H=g):(b=c,S=u,R=h,N=d,P=p,U=m,B=g,H=M)):(D=u,L=d,z=m,J=M,u>=0?(b=c,S=l,R=h,N=f,P=p,U=x,B=g,H=v):(b=l,S=c,R=f,N=h,P=x,U=p,B=v,H=g)),D===0)return null;let X=b/D,Q=S/D,pe=1/D,Me=R-X*L,Je=N-Q*L,G=P-X*z,ie=U-Q*z,me=B-X*J,Ce=H-Q*J,se=me*ie-Ce*G,He=Me*Ce-Je*me,ln=G*Je-ie*Me;if(s){if(se<0||He<0||ln<0)return null}else if((se<0||He<0||ln<0)&&(se>0||He>0||ln>0))return null;let Ue=se+He+ln;if(Ue===0)return null;let _t=pe*(se*L+He*z+ln*J);return(Ue>0?_t<0:_t>0)?null:this.at(_t/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=Ub,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pw=new Se,wo=new tr,Td=new kt,mw=new I,Ad=new I,Rd=new I,Cd=new I,gw=new I,bw=new I,xw=new I,Pd=new xe,Id=new xe,Ld=new xe,fb=new We,Dd=new We,vw=new I,Nd=new I,Ke=class extends Yt{constructor(e=new ct,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Dd.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(fb.fromBufferAttribute(a[l],t),o?Dd.addScaledVector(fb,h):Dd.addScaledVector(fb.sub(i),h))}i.add(Dd)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Td.copy(i.boundingSphere),Td.applyMatrix4(r),wo.copy(e.ray).recast(e.near),!(Td.containsPoint(wo.origin)===!1&&(wo.intersectSphere(Td,mw)===null||wo.origin.distanceToSquared(mw)>(e.far-e.near)**2))&&(pw.copy(r).invert(),wo.copy(e.ray).applyMatrix4(pw),!(i.boundingBox!==null&&wo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,wo)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,w=M;_<w;_+=3){let y=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);s=Fd(this,g,e,i,l,u,h,y,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=Fd(this,a,e,i,l,u,h,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,w=M;_<w;_+=3){let y=_,b=_+1,S=_+2;s=Fd(this,g,e,i,l,u,h,y,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;s=Fd(this,a,e,i,l,u,h,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function y3(n,e,t,i,s,r,a,o){let c;if(e.side===gn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ti,o),c===null)return null;Nd.copy(o),Nd.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Nd);return l<t.near||l>t.far?null:{distance:l,point:Nd.clone(),object:n}}function Fd(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Ad),n.getVertexAttribute("position",c,Rd),n.getVertexAttribute("position",l,Cd);let u=y3(n,e,t,i,Ad,Rd,Cd,vw);if(u){let h=new I;Oa.getBarycoord(vw,Ad,Rd,Cd,h),s&&(n.getVertexAttribute("uv",o,Pd),n.getVertexAttribute("uv",c,Id),n.getVertexAttribute("uv",l,Ld),u.uv=new xe().addScaledVector(Pd,h.x).addScaledVector(Id,h.y).addScaledVector(Ld,h.z)),r&&(n.getVertexAttribute("uv1",o,Pd),n.getVertexAttribute("uv1",c,Id),n.getVertexAttribute("uv1",l,Ld),u.uv1=new xe().addScaledVector(Pd,h.x).addScaledVector(Id,h.y).addScaledVector(Ld,h.z)),a&&(n.getVertexAttribute("normal",o,gw),n.getVertexAttribute("normal",c,bw),n.getVertexAttribute("normal",l,xw),u.normal=new I().addScaledVector(gw,h.x).addScaledVector(bw,h.y).addScaledVector(xw,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};Oa.getNormal(Ad,Rd,Cd,f.normal),u.face=f,u.barycoord=h}return u}var Fu=new We,yw=new We,_w=new We,Mw=new We,ku=new We,kd=new I,db=new kt,ww=new Se,pb=new tr,zr=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vb,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kd),this.boundingBox.expandByPoint(kd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kd),this.boundingSphere.expandByPoint(kd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),db.copy(this.boundingSphere),db.applyMatrix4(s),e.ray.intersectsSphere(db)!==!1&&(ww.copy(s).invert(),pb.copy(e.ray).applyMatrix4(ww),!(this.boundingBox!==null&&pb.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pb)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(ku.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,ku),i.x=ku.x,i.y=ku.y,i.z=ku.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vb?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fS?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;yw.fromBufferAttribute(s.attributes.skinIndex,e),_w.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fu.copy(t),t.set(0,0,0,0)):(Fu.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fu.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=_w.getComponent(r);if(a!==0){let o=yw.getComponent(r);Mw.copy(Fu).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Mw,a)}}return t.isVector4&&(t.w=Fu.w),t.applyMatrix4(this.bindMatrixInverse)}},Ds=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fs=class extends zt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=dt,u=dt,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sw=new Se,_3=new Se,Hr=class n{constructor(e=[],t=[]){this.uuid=or(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Se;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:_3;Sw.multiplyMatrices(o,t[r]),Sw.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new fs(t,e,e,Fn,Nn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Ds),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ds=class extends Ye{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jc=new Se,Ew=new Se,Ud=[],Tw=new sn,M3=new Se,Uu=new Ke,Ou=new kt,Co=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,M3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jc),Tw.copy(e.boundingBox).applyMatrix4(Jc),this.boundingBox.union(Tw)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jc),Ou.copy(e.boundingSphere).applyMatrix4(Jc),this.boundingSphere.union(Ou)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Uu.geometry=this.geometry,Uu.material=this.material,Uu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ou.copy(this.boundingSphere),Ou.applyMatrix4(i),e.ray.intersectsSphere(Ou)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jc),Ew.multiplyMatrices(i,Jc),Uu.matrixWorld=Ew,Uu.raycast(e,Ud);for(let a=0,o=Ud.length;a<o;a++){let c=Ud[a];c.instanceId=r,c.object=this,t.push(c)}Ud.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,wp,Nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},So=new kt,w3=new xe(.5,.5),Od=new I,nr=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=us,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,d-u,g-p,w-v).normalize(),s[1].setComponents(l+a,d+u,g+p,w+v).normalize(),s[2].setComponents(l+o,d+h,g+x,w+M).normalize(),s[3].setComponents(l-o,d-h,g-x,w-M).normalize(),i)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,g-m,w-_).normalize();else if(s[4].setComponents(l-c,d-f,g-m,w-_).normalize(),t===us)s[5].setComponents(l+c,d+f,g+m,w+_).normalize();else if(t===sl)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),So.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),So.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(So)}intersectsSprite(e){So.center.set(0,0,0);let t=w3.distanceTo(e.center);return So.radius=.7071067811865476+t,So.applyMatrix4(e.matrixWorld),this.intersectsSphere(So)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Od.x=s.normal.x>0?e.max.x:e.min.x,Od.y=s.normal.y>0?e.max.y:e.min.y,Od.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Od)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Aw=new Se,rp=class n{constructor(){this.coordinateSystem=us,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Aw.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(Aw,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new nr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var fl=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ap=new I,op=new I,Rw=new Se,Bu=new tr,Bd=new kt,mb=new I,Cw=new I,Po=class extends Yt{constructor(e=new ct,t=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ap.fromBufferAttribute(t,s-1),op.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ap.distanceTo(op);e.setAttribute("lineDistance",new ut(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bd.copy(i.boundingSphere),Bd.applyMatrix4(s),Bd.radius+=r,e.ray.intersectsSphere(Bd)===!1)return;Rw.copy(s).invert(),Bu.copy(e.ray).applyMatrix4(Rw);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=u.getX(x),v=u.getX(x+1),M=zd(this,e,Bu,c,g,v,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=zd(this,e,Bu,c,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=zd(this,e,Bu,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=zd(this,e,Bu,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zd(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(ap.fromBufferAttribute(o,s),op.fromBufferAttribute(o,r),t.distanceSqToSegment(ap,op,mb,Cw)>i)return;mb.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(mb);if(!(l<e.near||l>e.far))return{distance:l,point:Cw.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Pw=new I,Iw=new I,Ku=class extends Po{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Pw.fromBufferAttribute(t,s),Iw.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Pw.distanceTo(Iw);e.setAttribute("lineDistance",new ut(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ju=class extends Po{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},dl=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lw=new Se,Sb=new tr,Hd=new kt,Gd=new I,ps=class extends Yt{constructor(e=new ct,t=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hd.copy(i.boundingSphere),Hd.applyMatrix4(s),Hd.radius+=r,e.ray.intersectsSphere(Hd)===!1)return;Lw.copy(s).invert(),Sb.copy(e.ray).applyMatrix4(Lw);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=l.getX(p);Gd.fromBufferAttribute(h,m),Dw(Gd,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Gd.fromBufferAttribute(h,p),Dw(Gd,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dw(n,e,t,i,s,r,a){let o=Sb.distanceSqToPoint(n);if(o<t){let c=new I;Sb.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yu=class extends zt{constructor(e=[],t=ea,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends zt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gr=class extends zt{constructor(e,t,i=ks,s,r,a,o=dt,c=dt,l,u=Zs,h=1){if(u!==Zs&&u!==ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$u=class extends Gr{constructor(e,t=ks,i=ea,s,r,a=dt,o=dt,c,l=Zs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zu=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class n extends ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function p(x,m,g,v,M,_,w,y,b,S,D){let R=_/b,N=w/S,L=_/2,P=w/2,U=y/2,z=b+1,B=S+1,H=0,J=0,X=new I;for(let Q=0;Q<B;Q++){let pe=Q*N-P;for(let Me=0;Me<z;Me++){let Je=Me*R-L;X[x]=Je*v,X[m]=pe*M,X[g]=U,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=y>0?1:-1,u.push(X.x,X.y,X.z),h.push(Me/b),h.push(1-Q/S),H+=1}}for(let Q=0;Q<S;Q++)for(let pe=0;pe<b;pe++){let Me=f+pe+z*Q,Je=f+pe+z*(Q+1),G=f+(pe+1)+z*(Q+1),ie=f+(pe+1)+z*Q;c.push(Me,Je,ie),c.push(Je,G,ie),J+=6}o.addGroup(d,J,D),d+=J,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pl=class n extends ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vr=class n extends ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function v(){let _=new I,w=new I,y=0,b=(t-e)/i;for(let S=0;S<=r;S++){let D=[],R=S/r,N=R*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,U=P*c+o,z=Math.sin(U),B=Math.cos(U);w.x=N*z,w.y=-R*i+m,w.z=N*B,h.push(w.x,w.y,w.z),_.set(z,b,B).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-R),D.push(p++)}x.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let R=x[D][S],N=x[D+1][S],L=x[D+1][S+1],P=x[D][S+1];(e>0||D!==0)&&(u.push(R,N,P),y+=3),(t>0||D!==r-1)&&(u.push(N,L,P),y+=3)}l.addGroup(g,y,0),g+=y}function M(_){let w=p,y=new xe,b=new I,S=0,D=_===!0?e:t,R=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let N=p;for(let L=0;L<=s;L++){let U=L/s*c+o,z=Math.cos(U),B=Math.sin(U);b.x=D*B,b.y=m*R,b.z=D*z,h.push(b.x,b.y,b.z),f.push(0,R,0),y.x=z*.5+.5,y.y=B*.5*R+.5,d.push(y.x,y.y),p++}for(let L=0;L<s;L++){let P=w+L,U=N+L;_===!0?u.push(U,U+1,P):u.push(U+1,U,P),S+=3}l.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qu=class n extends Vr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ml=class n extends ct{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new I,f=new xe,d=new I,p=new I,x=new I,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let M=i+v*u*s,_=Math.sin(M),w=Math.cos(M);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*_,h.y=e[y].y,h.z=e[y].x*w,a.push(h.x,h.y,h.z),f.x=v/t,f.y=y/(e.length-1),o.push(f.x,f.y);let b=c[3*y+0]*_,S=c[3*y+1],D=c[3*y+0]*w;l.push(b,S,D)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let _=M+v*e.length,w=_,y=_+e.length,b=_+e.length+1,S=_+1;r.push(w,y,S),r.push(b,S,y)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Vn=class n extends ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*f-a;for(let M=0;M<l;M++){let _=M*h-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let M=v+l*g,_=v+l*(g+1),w=v+1+l*(g+1),y=v+1+l*g;d.push(M,_,y),d.push(_,w,y)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},eh=class n extends ct{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new I,p=new xe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,M=v,_=v+i+1,w=v+i+2,y=v+1;o.push(M,_,y),o.push(_,w,y)}}this.setIndex(o),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wr=class n extends ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new I,f=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],M=g/i,_=a+M*o,w=e*Math.cos(_),y=Math.sqrt(e*e-w*w),b=0;g===0&&a===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let D=S/t,R=s+D*r;h.x=-y*Math.cos(R),h.y=w,h.z=y*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(D+b,1-M),v.push(l++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let M=u[g][v+1],_=u[g][v],w=u[g+1][v],y=u[g+1][v+1];(g!==0||a>0)&&d.push(M,_,y),(g!==i-1||c<Math.PI)&&d.push(_,w,y)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var th=class n extends ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new I,d=new I,p=new I;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,_=(s+1)*x+m;c.push(g,v,_),c.push(v,M,_)}this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ko(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Nw(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Nw(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=ko(n[t]);for(let s in i)e[s]=i[s]}return e}function Nw(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function S3(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rx(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var am={clone:ko,merge:ti},E3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E3,this.fragmentShader=T3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=S3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cp=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=im,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hi=class extends Dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var lp=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},up=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function A3(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Fw(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function R3(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var sr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hp=class extends sr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_b,endingEnd:_b}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mb:r=e,o=2*t-i;break;case wb:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Mb:a=e,c=2*i-t;break;case wb:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+v*a[l+w]+M*a[c+w]+_*a[h+w];return r}},fp=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},dp=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pp=class extends sr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*f+p*2,v=h[g],M=h[g+1],_=e*f+p*2,w=u[_],y=u[_+1],b=P3(i,t,v,w,s);r[p]=RS(b,x,M,y,m)}return r}};function RS(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function C3(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function P3(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=RS(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=C3(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),zu(e.settings)&&(i.settings={inTangents:ka(e.settings.inTangents,Array),outTangents:ka(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case jd:t=this.InterpolantFactoryMethodSmooth;break;case yb:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return jd;case this.InterpolantFactoryMethodBezier:return yb}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;zu(this.settings)&&(kw(this.settings.inTangents,e),kw(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;zu(this.settings)&&(Uw(this.settings.inTangents,e),Uw(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ne("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&HR(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jd,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,zu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kw(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Uw(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=To;var qr=class extends Ei{constructor(e,t,i){super(e,t,i)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=Eo;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};nh.prototype.ValueTypeName="color";var Xr=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};Xr.prototype.ValueTypeName="number";var mp=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Xt.slerpFlat(r,0,a,l-o,a,l,c);return r}},jr=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new mp(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends Ei{constructor(e,t,i){super(e,t,i)}};Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=Eo;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};za.prototype.ValueTypeName="vector";var ih=class{constructor(e="",t=-1,i=[],s=dS){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=or(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(L3(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Ei.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=A3(c);c=Fw(c,1,u),l=Fw(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Xr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function I3(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xr;case"vector":case"vector2":case"vector3":case"vector4":return za;case"color":return nh;case"quaternion":return jr;case"bool":case"boolean":return qr;case"string":return Kr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function L3(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=I3(n.type);if(n.times===void 0){let i=[],s=[];R3(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),zu(n.settings)&&(t.settings={inTangents:ka(n.settings.inTangents,Float32Array),outTangents:ka(n.settings.outTangents,Float32Array)}),t}var Ys={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ow(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ow(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ow(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var gp=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},CS=new gp,rr=class{constructor(e){this.manager=e!==void 0?e:CS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr={},Eb=class extends Error{constructor(e,t){super(e),this.response=t}},gl=class extends rr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ys.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(kr[e]!==void 0){kr[e].push({onLoad:t,onProgress:i,onError:s});return}kr[e]=[],kr[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=kr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){h.read().then(({done:M,value:_})=>{if(M)g.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let y=0,b=u.length;y<b;y++){let S=u[y];S.onProgress&&S.onProgress(w)}g.enqueue(_),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Eb(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ys.add(`file:${e}`,l);let u=kr[e];delete kr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=kr[e];if(u===void 0)throw this.manager.itemError(e),l;delete kr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yc=new WeakMap,bp=class extends rr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ys.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Yc.get(a);h===void 0&&(h=[],Yc.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=rl("img");function c(){u(),t&&t(this);let h=Yc.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Yc.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ys.remove(`image:${e}`);let f=Yc.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Yc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ys.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var sh=class extends rr{constructor(e){super(e)}load(e,t,i,s){let r=new zt,a=new bp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Io=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Lo=class extends Io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gb=new Se,Bw=new I,zw=new I,bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bw.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bw),zw.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zw),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){gb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gb,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===sl||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(gb)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vd=new I,Wd=new Xt,Js=new I,rh=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=us,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vd,Wd,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vd,Wd,Js.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Vd,Wd,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vd,Wd,Js.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fa=new I,Hw=new xe,Gw=new xe,nn=class extends rh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Hu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z)}getViewSize(e,t){return this.getViewBounds(e,Hw,Gw),t.subVectors(Gw,Hw)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tb=class extends bl{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ao*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ah=class extends Io{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Tb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ab=class extends bl{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},oh=class extends Io{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ab}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ns=class extends rh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rb=class extends bl{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Rb}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Jr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xl=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var bb=new WeakMap,ch=class extends rr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ys.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{bb.has(a)===!0?(s&&s(bb.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ys.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),bb.set(c,l),Ys.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ys.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $c=-90,Zc=1,vl=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn($c,Zc,e,t);s.layers=this.layers,this.add(s);let r=new nn($c,Zc,e,t);r.layers=this.layers,this.add(r);let a=new nn($c,Zc,e,t);a.layers=this.layers,this.add(a);let o=new nn($c,Zc,e,t);o.layers=this.layers,this.add(o);let c=new nn($c,Zc,e,t);c.layers=this.layers,this.add(c);let l=new nn($c,Zc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===us)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xp=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ax="\\[\\]\\.:\\/",D3=new RegExp("["+ax+"]","g"),ox="[^"+ax+"]",N3="[^"+ax.replace("\\.","")+"]",F3=/((?:WC+[\/:])*)/.source.replace("WC",ox),k3=/(WCOD+)?/.source.replace("WCOD",N3),U3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ox),O3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ox),B3=new RegExp("^"+F3+k3+U3+O3+"$"),z3=["material","materials","bones","map"],qd=["__proto__","constructor","prototype"],Cb=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D3,"")}static parseTrackName(e){let t=B3.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);z3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(qd.includes(i)||qd.includes(t.objectIndex)||qd.includes(s)||qd.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Cb;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WU=new Float32Array(1);var Vw=new Se,Yr=class{constructor(e,t,i=0,s=1/0){this.ray=new tr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vw.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vw),this}intersectObject(e,t=!0,i=[]){return Pb(e,this,i,t),i.sort(Ww),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Pb(e[s],this,i,t);return i.sort(Ww),i}};function Ww(n,e){return n.distance-e.distance}function Pb(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Pb(r[a],e,t,!0)}}var Ib=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var qw=new I,Xd=new I,Qc=new I,el=new I,xb=new I,H3=new I,G3=new I,yl=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){qw.subVectors(e,this.start),Xd.subVectors(this.end,this.start);let i=Xd.dot(Xd);if(i===0)return 0;let r=Xd.dot(qw)/i;return t&&(r=qe(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=H3,i=G3){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;Qc.subVectors(l,o),el.subVectors(u,c),xb.subVectors(o,c);let h=Qc.dot(Qc),f=el.dot(el),d=el.dot(xb);if(h<=s&&f<=s)return t.copy(o),i.copy(c),t.distanceToSquared(i);if(h<=s)r=0,a=d/f,a=qe(a,0,1);else{let p=Qc.dot(xb);if(f<=s)a=0,r=qe(-p/h,0,1);else{let x=Qc.dot(el),m=h*f-x*x;m!==0?r=qe((x*d-p*f)/m,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=qe(-p/h,0,1)):a>1&&(a=1,r=qe((x-p)/h,0,1))}}return t.copy(o).addScaledVector(Qc,r),i.copy(c).addScaledVector(el,a),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Ur=V3();function V3(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function W3(n){Math.abs(n)>65504&&Pe("DataUtils.toHalfFloat(): Value out of range."),n=qe(n,-65504,65504),Ur.floatView[0]=n;let e=Ur.uint32View[0],t=e>>23&511;return Ur.baseTable[t]+((e&8388607)>>Ur.shiftTable[t])}function q3(n){let e=n>>10;return Ur.uint32View[0]=Ur.mantissaTable[Ur.offsetTable[e]+(n&1023)]+Ur.exponentTable[e],Ur.floatView[0]}var Do=class{static toHalfFloat(e){return W3(e)}static fromHalfFloat(e){return q3(e)}};function cx(n,e,t,i){let s=X3(i);switch(t){case Jb:return n*e;case wp:return n*e/s.components*s.byteLength;case Sp:return n*e/s.components*s.byteLength;case Va:return n*e*2/s.components*s.byteLength;case Ep:return n*e*2/s.components*s.byteLength;case Yb:return n*e*3/s.components*s.byteLength;case Fn:return n*e*4/s.components*s.byteLength;case Tp:return n*e*4/s.components*s.byteLength;case ph:case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gh:case bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rp:case Pp:return Math.max(n,16)*Math.max(e,8)/4;case Ap:case Cp:return Math.max(n,8)*Math.max(e,8)/2;case Ip:case Lp:case Np:case Fp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dp:case xh:case kp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Up:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Op:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $p:case Zp:case Qp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case em:case tm:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vh:case nm:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X3(n){switch(n){case Ri:case qb:return{byteLength:1,components:1};case El:case Xb:case fn:return{byteLength:2,components:1};case _p:case Mp:return{byteLength:2,components:4};case ks:case yp:case Nn:return{byteLength:4,components:1};case jb:case Kb:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $S(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function K3(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var J3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y3=`#ifdef USE_ALPHAHASH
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
#endif`,$3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tC=`#ifdef USE_AOMAP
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
#endif`,nC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iC=`#ifdef USE_BATCHING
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
#endif`,sC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cC=`#ifdef USE_IRIDESCENCE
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
#endif`,lC=`#ifdef USE_BUMPMAP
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
#endif`,uC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xC=`#define PI 3.141592653589793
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
} // validated`,vC=`vec3 transformedNormal = objectNormal;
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
#endif`,yC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_C=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SC="gl_FragColor = linearToOutputTexel( gl_FragColor );",EC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TC=`#ifdef USE_ENVMAP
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
#endif`,AC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RC=`#ifdef USE_ENVMAP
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
#endif`,CC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PC=`#ifdef USE_ENVMAP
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
#endif`,IC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,NC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FC=`#ifdef USE_GRADIENTMAP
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
}`,kC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BC=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zC=`#ifdef USE_ANISOTROPY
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
#endif`,HC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qC=`PhysicalMaterial material;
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
#endif`,XC=`uniform sampler2D dfgLUT;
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
}`,jC=`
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
#endif`,KC=`#if defined( RE_IndirectDiffuse )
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
#endif`,JC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YC=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$C=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eP=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tP=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sP=`#if defined( USE_POINTS_UV )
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
#endif`,rP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oP=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cP=`#if defined( USE_MORPHCOLORS )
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
#endif`,lP=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uP=`#ifdef USE_MORPHTARGETS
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
#endif`,hP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bP=`#ifdef USE_NORMALMAP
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
#endif`,xP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_P=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,EP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DP=`float getShadowMask() {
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
}`,NP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FP=`#ifdef USE_SKINNING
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
#endif`,kP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UP=`#ifdef USE_SKINNING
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
#endif`,OP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BP=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zP=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HP=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GP=`#ifdef USE_TRANSMISSION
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
#endif`,VP=`#ifdef USE_TRANSMISSION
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
#endif`,WP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jP=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,KP=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JP=`uniform sampler2D t2D;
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
}`,YP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$P=`uniform float backgroundBlurriness;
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
}`,ZP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QP=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eI=`#include <common>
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
}`,tI=`#if DEPTH_PACKING == 3200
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
}`,nI=`#define DISTANCE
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
}`,iI=`#define DISTANCE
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
}`,sI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aI=`uniform float scale;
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
}`,oI=`uniform vec3 diffuse;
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
}`,cI=`#include <common>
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
}`,lI=`uniform vec3 diffuse;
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
}`,uI=`#define LAMBERT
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
}`,hI=`#define LAMBERT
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
}`,fI=`#define MATCAP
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
}`,dI=`#define MATCAP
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
}`,pI=`#define NORMAL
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
}`,mI=`#define NORMAL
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
}`,gI=`#define PHONG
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
}`,bI=`#define PHONG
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
}`,xI=`#define STANDARD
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
}`,vI=`#define STANDARD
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
}`,yI=`#define TOON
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
}`,_I=`#define TOON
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
}`,MI=`uniform float size;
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
}`,wI=`uniform vec3 diffuse;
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
}`,SI=`#include <common>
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
}`,EI=`uniform vec3 color;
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
}`,TI=`uniform float rotation;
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
}`,AI=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:J3,alphahash_pars_fragment:Y3,alphamap_fragment:$3,alphamap_pars_fragment:Z3,alphatest_fragment:Q3,alphatest_pars_fragment:eC,aomap_fragment:tC,aomap_pars_fragment:nC,batching_pars_vertex:iC,batching_vertex:sC,begin_vertex:rC,beginnormal_vertex:aC,bsdfs:oC,iridescence_fragment:cC,bumpmap_pars_fragment:lC,clipping_planes_fragment:uC,clipping_planes_pars_fragment:hC,clipping_planes_pars_vertex:fC,clipping_planes_vertex:dC,color_fragment:pC,color_pars_fragment:mC,color_pars_vertex:gC,color_vertex:bC,common:xC,defaultnormal_vertex:vC,displacementmap_pars_vertex:yC,displacementmap_vertex:_C,emissivemap_fragment:MC,emissivemap_pars_fragment:wC,colorspace_fragment:SC,colorspace_pars_fragment:EC,envmap_fragment:TC,envmap_common_pars_fragment:AC,envmap_pars_fragment:RC,envmap_pars_vertex:CC,envmap_physical_pars_fragment:zC,envmap_vertex:PC,fog_vertex:IC,fog_pars_vertex:LC,fog_fragment:DC,fog_pars_fragment:NC,gradientmap_pars_fragment:FC,lightmap_pars_fragment:kC,lights_lambert_fragment:UC,lights_lambert_pars_fragment:OC,lights_pars_begin:BC,lights_toon_fragment:HC,lights_toon_pars_fragment:GC,lights_phong_fragment:VC,lights_phong_pars_fragment:WC,lights_physical_fragment:qC,lights_physical_pars_fragment:XC,lights_fragment_begin:jC,lights_fragment_maps:KC,lights_fragment_end:JC,lightprobes_pars_fragment:YC,logdepthbuf_fragment:$C,logdepthbuf_pars_fragment:ZC,logdepthbuf_pars_vertex:QC,logdepthbuf_vertex:eP,map_fragment:tP,map_pars_fragment:nP,map_particle_fragment:iP,map_particle_pars_fragment:sP,metalnessmap_fragment:rP,metalnessmap_pars_fragment:aP,morphinstance_vertex:oP,morphcolor_vertex:cP,morphnormal_vertex:lP,morphtarget_pars_vertex:uP,morphtarget_vertex:hP,normal_fragment_begin:fP,normal_fragment_maps:dP,normal_pars_fragment:pP,normal_pars_vertex:mP,normal_vertex:gP,normalmap_pars_fragment:bP,clearcoat_normal_fragment_begin:xP,clearcoat_normal_fragment_maps:vP,clearcoat_pars_fragment:yP,iridescence_pars_fragment:_P,opaque_fragment:MP,packing:wP,premultiplied_alpha_fragment:SP,project_vertex:EP,dithering_fragment:TP,dithering_pars_fragment:AP,roughnessmap_fragment:RP,roughnessmap_pars_fragment:CP,shadowmap_pars_fragment:PP,shadowmap_pars_vertex:IP,shadowmap_vertex:LP,shadowmask_pars_fragment:DP,skinbase_vertex:NP,skinning_pars_vertex:FP,skinning_vertex:kP,skinnormal_vertex:UP,specularmap_fragment:OP,specularmap_pars_fragment:BP,tonemapping_fragment:zP,tonemapping_pars_fragment:HP,transmission_fragment:GP,transmission_pars_fragment:VP,uv_pars_fragment:WP,uv_pars_vertex:qP,uv_vertex:XP,worldpos_vertex:jP,background_vert:KP,background_frag:JP,backgroundCube_vert:YP,backgroundCube_frag:$P,cube_vert:ZP,cube_frag:QP,depth_vert:eI,depth_frag:tI,distance_vert:nI,distance_frag:iI,equirect_vert:sI,equirect_frag:rI,linedashed_vert:aI,linedashed_frag:oI,meshbasic_vert:cI,meshbasic_frag:lI,meshlambert_vert:uI,meshlambert_frag:hI,meshmatcap_vert:fI,meshmatcap_frag:dI,meshnormal_vert:pI,meshnormal_frag:mI,meshphong_vert:gI,meshphong_frag:bI,meshphysical_vert:xI,meshphysical_frag:vI,meshtoon_vert:yI,meshtoon_frag:_I,points_vert:MI,points_frag:wI,shadow_vert:SI,shadow_frag:EI,sprite_vert:TI,sprite_frag:AI},Th=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:ko(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:$r});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===ms&&(t.minFilter=Ft),new vl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},lm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vl(1,10,null),this._boxMesh=new Ke(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ea||e.mapping===Ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=IS(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=PS(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=IS(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=PS(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function um(n,e,t){return new Th(n,{minFilter:ms,generateMipmaps:e,type:fn,colorSpace:li,depthBuffer:t})}function Cl(n,e,t){return new bt({name:n,uniforms:e,vertexShader:Fe.cube_vert,fragmentShader:t,side:gn,blending:$r,depthTest:!1,depthWrite:!1})}function PS(n){return Cl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function IS(n){return Cl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var RI=256,LS=256,CI=512,hx=class{constructor(e){this._cubeMapGenerator=new lm(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wh(6/r),16),RI),o=Math.min(2*a,LS),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=um(a,!1,!1),i.texture.minFilter=Ft);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=PI());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ea||e.mapping===Ga?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wh(s),LS),CI);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=um(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function PI(){return Cl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ci={basic:{uniforms:ti([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:ti([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:ti([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:ti([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:ti([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ce(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:ti([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:ti([ve.points,ve.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:ti([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:ti([ve.common,ve.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:ti([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:ti([ve.sprite,ve.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:ti([ve.common,ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:ti([ve.lights,ve.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Ci.physical={uniforms:ti([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var om={r:0,b:0,g:0},II=new Se,ZS=new Xe;ZS.set(-1,0,0,0,1,0,0,0,1);function LI(n,e,t,i,s,r){let a=new ce(0),o=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,p=null;function x(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let b=y.mapping;(b===ea||b===Ga||b===hh||b===fh)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(w):y=e.get(y)}return y}function m(w){let y=w.background,b=d.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(w,b));let S=w.backgroundBlurriness;if(b.texture!==y||b.version!==y.pmremVersion||b.blurriness!==S){let D=y.image;if(!(D&&(y.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new hx(n)),b.renderTarget=p.fromTexture(y,S,b.renderTarget),b.texture!==y&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),y.addEventListener("dispose",b.onTextureDispose),b.texture=y),b.version=y.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function g(w){let y=!1,b=x(w);b===null?M(a,o):b&&b.isColor&&(M(b,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,y){let b=x(y);b&&b.isCubeTexture?(l===void 0&&(l=new Ke(new Gi(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:ko(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(II.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ZS),l.material.toneMapped=tt.getTransfer(b.colorSpace)!==gt,(u!==b||h!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ke(new Vn(2,2),new bt({name:"BackgroundMaterial",uniforms:ko(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=tt.getTransfer(b.colorSpace)!==gt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function M(w,y){w.getRGB(om,rx(n)),t.buffers.color.setClear(om.r,om.g,om.b,y,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:v,dispose:_}}function DI(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(N,L,P,U,z){let B=!1,H=h(N,U,P,L);r!==H&&(r=H,l(r.object)),B=d(N,U,P,z),B&&p(N,U,P,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(N,L,P,U),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,L,P,U){let z=U.wireframe===!0,B=i[L.id];B===void 0&&(B={},i[L.id]=B);let H=N.isInstancedMesh===!0?N.id:0,J=B[H];J===void 0&&(J={},B[H]=J);let X=J[P.id];X===void 0&&(X={},J[P.id]=X);let Q=X[z];return Q===void 0&&(Q=f(c()),X[z]=Q),Q}function f(N){let L=[],P=[],U=[];for(let z=0;z<t;z++)L[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:U,object:N,attributes:{},index:null}}function d(N,L,P,U){let z=r.attributes,B=L.attributes,H=0,J=P.getAttributes();for(let X in J)if(J[X].location>=0){let pe=z[X],Me=B[X];if(Me===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor)),pe===void 0||pe.attribute!==Me||Me&&pe.data!==Me.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function p(N,L,P,U){let z={},B=L.attributes,H=0,J=P.getAttributes();for(let X in J)if(J[X].location>=0){let pe=B[X];pe===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor));let Me={};Me.attribute=pe,pe&&pe.data&&(Me.data=pe.data),z[X]=Me,H++}r.attributes=z,r.attributesNum=H,r.index=U}function x(){let N=r.newAttributes;for(let L=0,P=N.length;L<P;L++)N[L]=0}function m(N){g(N,0)}function g(N,L){let P=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;P[N]=1,U[N]===0&&(n.enableVertexAttribArray(N),U[N]=1),z[N]!==L&&(n.vertexAttribDivisor(N,L),z[N]=L)}function v(){let N=r.newAttributes,L=r.enabledAttributes;for(let P=0,U=L.length;P<U;P++)L[P]!==N[P]&&(n.disableVertexAttribArray(P),L[P]=0)}function M(N,L,P,U,z,B,H){H===!0?n.vertexAttribIPointer(N,L,P,z,B):n.vertexAttribPointer(N,L,P,U,z,B)}function _(N,L,P,U){x();let z=U.attributes,B=P.getAttributes(),H=L.defaultAttributeValues;for(let J in B){let X=B[J];if(X.location>=0){let Q=z[J];if(Q===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let pe=Q.normalized,Me=Q.itemSize,Je=e.get(Q);if(Je===void 0)continue;let G=Je.buffer,ie=Je.type,me=Je.bytesPerElement,Ce=ie===n.INT||ie===n.UNSIGNED_INT||Q.gpuType===yp;if(Q.isInterleavedBufferAttribute){let se=Q.data,He=se.isInterleavedBuffer===!0?se.stride:se.itemSize,ln=Q.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Ue=0;Ue<X.locationSize;Ue++)g(X.location+Ue,se.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)m(X.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Ue=0;Ue<X.locationSize;Ue++)M(X.location+Ue,Me/X.locationSize,ie,pe,He*me,(ln+Me/X.locationSize*Ue)*me,Ce)}else{if(Q.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)g(X.location+se,Q.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let se=0;se<X.locationSize;se++)m(X.location+se);n.bindBuffer(n.ARRAY_BUFFER,G);for(let se=0;se<X.locationSize;se++)M(X.location+se,Me/X.locationSize,ie,pe,Me*me,Me/X.locationSize*se*me,Ce)}}else if(H!==void 0){let pe=H[J];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(X.location,pe);break;case 3:n.vertexAttrib3fv(X.location,pe);break;case 4:n.vertexAttrib4fv(X.location,pe);break;default:n.vertexAttrib1fv(X.location,pe)}}}}v()}function w(){D();for(let N in i){let L=i[N];for(let P in L){let U=L[P];for(let z in U){let B=U[z];for(let H in B)u(B[H].object),delete B[H];delete U[z]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;let L=i[N.id];for(let P in L){let U=L[P];for(let z in U){let B=U[z];for(let H in B)u(B[H].object),delete B[H];delete U[z]}}delete i[N.id]}function b(N){for(let L in i){let P=i[L];for(let U in P){let z=P[U];if(z[N.id]===void 0)continue;let B=z[N.id];for(let H in B)u(B[H].object),delete B[H];delete z[N.id]}}}function S(N){for(let L in i){let P=i[L],U=N.isInstancedMesh===!0?N.id:0,z=P[U];if(z!==void 0){for(let B in z){let H=z[B];for(let J in H)u(H[J].object),delete H[J];delete z[B]}delete P[U],Object.keys(P).length===0&&delete i[L]}}}function D(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function NI(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function FI(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Fn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Ri&&b!==Nn&&!S&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Pe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:y}}function kI(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Gn,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,M=v*4,_=g.clippingState||null;c.value=_,_=u(p,f,M,d);for(let w=0;w!==M;++w)_[w]=t[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var DS=256,UI=3,OI=20,QS=256,eE=16,BI=3,zI=new I,HI=new ce,Rl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lm(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=zI}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(HI));let m=new vl(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(DS,wh(e))}_fromTexture(e,t){e.mapping===ea||e.mapping===Ga?this._setSize(e.image.length===0?DS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=um(e,!1,!1),i=Math.log2(e)-UI;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=um(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=GI(),this._integrationMaterial=VI());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/eE);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-BI)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(QS*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=WI());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function GI(){return Cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${QS}u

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
	`)}function VI(){return Cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eE}},`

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
	`)}function WI(){return Cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${OI}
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
	`)}function qI(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===hh||d===fh)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Th(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===hh||d===fh,x=d===ea||d===Ga;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Rl(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Rl(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===hh?f.mapping=ea:d===fh&&(f.mapping=Ga),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function XI(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function jI(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?ul:ll,_=new M(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let b=x.array;g=x.version;for(let S=0,D=0;S<v;S+=3){let R=b[S+0],N=b[S+1],L=b[S+2];w[D++]=R,w[D++]=N,w[D++]=N,w[D++]=L,w[D++]=L,w[D++]=R}}else{g=m.version;for(let b=0,S=0;b<v;b+=3){let D=b+0,R=b+1,N=b+2;w[S++]=D,w[S++]=R,w[S++]=R,w[S++]=N,w[S++]=N,w[S++]=D}}_.version=g;let y=r.get(p);y&&e.remove(y),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function KI(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function JI(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function YI(n,e,t){let i=new WeakMap,s=new We;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let D=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*w*4*h),b=new qu(y,_,w,h);b.type=Nn,b.needsUpdate=!0;let S=M*4;for(let R=0;R<h;R++){let N=m[R],L=g[R],P=v[R],U=_*w*4*R;for(let z=0;z<N.count;z++){let B=z*S;d===!0&&(s.fromBufferAttribute(N,z),y[U+B+0]=s.x,y[U+B+1]=s.y,y[U+B+2]=s.z,y[U+B+3]=0),p===!0&&(s.fromBufferAttribute(L,z),y[U+B+4]=s.x,y[U+B+5]=s.y,y[U+B+6]=s.z,y[U+B+7]=0),x===!0&&(s.fromBufferAttribute(P,z),y[U+B+8]=s.x,y[U+B+9]=s.y,y[U+B+10]=s.z,y[U+B+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:b,size:new xe(_,w)},i.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function $I(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var ZI={[Ob]:"LINEAR_TONE_MAPPING",[Bb]:"REINHARD_TONE_MAPPING",[zb]:"CINEON_TONE_MAPPING",[Hb]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[Vb]:"NEUTRAL_TONE_MAPPING",[Gb]:"CUSTOM_TONE_MAPPING"};function QI(n,e,t,i,s,r){let a=new Jt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new ct;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let h=new cp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ke(u,h),d=new Ns(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1,w=performance.now();this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),c!==null&&c.setSize(y,b);for(let S=0;S<M.length;S++){let D=M[S];D.setSize&&D.setSize(y,b)}},this.setEffects=function(y){M=y,_=M.length>0&&M[0].isRenderPass===!0;let b=a.width,S=a.height;M.length>0&&o===null&&(o=new Jt(b,S,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(b,S,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&M.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new Gr(b,S),r===!0&&(l.format=ar,l.type=Fo)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<M.length;R++){let N=M[R];N.setSize&&N.setSize(b,S),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(y,b){if(m||y.toneMapping===Ai&&M.length===0)return!1;if(v=b,b!==null){let S=b.width,D=b.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return _===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Ai,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=g,m=!0;let b=performance.now(),S=(b-w)/1e3;w=b;let D=a,R=o;for(let N=0;N<M.length;N++){let L=M[N];L.enabled!==!1&&(L.render(y,R,D,S),L.needsSwap!==!1&&(D=R,R=R===o?c:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,h.defines={},tt.getTransfer(p)===gt&&(h.defines.SRGB_TRANSFER="");let N=ZI[x];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,y.setRenderTarget(v),y.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var tE=new zt,nE=new Gr(1,1),iE=new $u(1),sE=new qu,rE=new sp,aE=new Yu,NS=[],FS=[],kS=new Float32Array(16),US=new Float32Array(9),OS=new Float32Array(4);function Pl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=NS[s];if(r===void 0&&(r=new Float32Array(s),NS[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fm(n,e){let t=FS[e];t===void 0&&(t=new Int32Array(e),FS[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function eL(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function nL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function iL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function sL(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;OS.set(i),n.uniformMatrix2fv(this.addr,!1,OS),xn(t,i)}}function rL(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;US.set(i),n.uniformMatrix3fv(this.addr,!1,US),xn(t,i)}}function aL(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;kS.set(i),n.uniformMatrix4fv(this.addr,!1,kS),xn(t,i)}}function oL(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function lL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function uL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function hL(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function dL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function pL(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function dm(n){return n.version===0&&(n.compareFunction=ex,n.needsUpdate=!0),n}function mL(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=dm(nE):r=tE,t.setTexture2D(e||r,s)}function gL(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||rE,s)}function bL(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=dm(iE):r=aE,t.setTextureCube(e||r,s)}function xL(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||sE,s)}function vL(n){switch(n){case 5126:return eL;case 35664:return tL;case 35665:return nL;case 35666:return iL;case 35674:return sL;case 35675:return rL;case 35676:return aL;case 5124:case 35670:return oL;case 35667:case 35671:return cL;case 35668:case 35672:return lL;case 35669:case 35673:return uL;case 5125:return hL;case 36294:return fL;case 36295:return dL;case 36296:return pL;case 35678:case 36198:case 36298:case 36306:case 35682:return mL;case 35679:case 36299:case 36307:return gL;case 35680:case 36300:case 36308:case 36293:return bL;case 36289:case 36303:case 36311:case 36292:return xL}}function yL(n,e){n.uniform1fv(this.addr,e)}function _L(n,e){let t=Pl(e,this.size,2);n.uniform2fv(this.addr,t)}function ML(n,e){let t=Pl(e,this.size,3);n.uniform3fv(this.addr,t)}function wL(n,e){let t=Pl(e,this.size,4);n.uniform4fv(this.addr,t)}function SL(n,e){let t=Pl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function EL(n,e){let t=Pl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function TL(n,e){let t=Pl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function AL(n,e){n.uniform1iv(this.addr,e)}function RL(n,e){n.uniform2iv(this.addr,e)}function CL(n,e){n.uniform3iv(this.addr,e)}function PL(n,e){n.uniform4iv(this.addr,e)}function IL(n,e){n.uniform1uiv(this.addr,e)}function LL(n,e){n.uniform2uiv(this.addr,e)}function DL(n,e){n.uniform3uiv(this.addr,e)}function NL(n,e){n.uniform4uiv(this.addr,e)}function FL(n,e,t){let i=this.cache,s=e.length,r=fm(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=dm(nE):a=tE;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function kL(n,e,t){let i=this.cache,s=e.length,r=fm(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rE,r[a])}function UL(n,e,t){let i=this.cache,s=e.length,r=fm(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dm(iE):a=aE;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function OL(n,e,t){let i=this.cache,s=e.length,r=fm(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sE,r[a])}function BL(n){switch(n){case 5126:return yL;case 35664:return _L;case 35665:return ML;case 35666:return wL;case 35674:return SL;case 35675:return EL;case 35676:return TL;case 5124:case 35670:return AL;case 35667:case 35671:return RL;case 35668:case 35672:return CL;case 35669:case 35673:return PL;case 5125:return IL;case 36294:return LL;case 36295:return DL;case 36296:return NL;case 35678:case 36198:case 36298:case 36306:case 35682:return FL;case 35679:case 36299:case 36307:return kL;case 35680:case 36300:case 36308:case 36293:return UL;case 36289:case 36303:case 36311:case 36292:return OL}}var fx=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vL(t.type)}},dx=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BL(t.type)}},px=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},lx=/(\w+)(\])?(\[|\.)?/g;function BS(n,e){n.seq.push(e),n.map[e.id]=e}function zL(n,e,t){let i=n.name,s=i.length;for(lx.lastIndex=0;;){let r=lx.exec(i),a=lx.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){BS(t,l===void 0?new fx(o,n,e):new dx(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new px(o),BS(t,h)),t=h}}}var Al=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);zL(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function zS(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var HL=37297,GL=0;function VL(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var HS=new Xe;function WL(n){tt._getMatrix(HS,tt.workingColorSpace,n);let e=`mat3( ${HS.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Vu:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function GS(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+VL(n.getShaderSource(e),o)}else return r}function qL(n,e){let t=WL(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XL={[Ob]:"Linear",[Bb]:"Reinhard",[zb]:"Cineon",[Hb]:"ACESFilmic",[uh]:"AgX",[Vb]:"Neutral",[Gb]:"Custom"};function jL(n,e){let t=XL[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cm=new I;function KL(){tt.getLuminanceCoefficients(cm);let n=cm.x.toFixed(4),e=cm.y.toFixed(4),t=cm.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JL(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eh).join(`
`)}function YL(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $L(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Eh(n){return n!==""}function VS(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function WS(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZL=/^[ \t]*#include +<([\w\d./]+)>/gm;function mx(n){return n.replace(ZL,QL)}function QL(n,e){let t=Fe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mx(t)}var eD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qS(n){return n.replace(eD,tD)}function tD(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function XS(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var nD={[No]:"SHADOWMAP_TYPE_PCF",[_l]:"SHADOWMAP_TYPE_VSM"};function iD(n){return nD[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sD={[Ga]:"ENVMAP_MODE_REFRACTION"};function rD(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sD[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aD={[Ub]:"ENVMAP_BLENDING_MULTIPLY",[uS]:"ENVMAP_BLENDING_MIX",[hS]:"ENVMAP_BLENDING_ADD"};function oD(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aD[n.combine]||"ENVMAP_BLENDING_NONE"}function cD(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=iD(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rD(t),h=oD(t),f=JL(t),d=YL(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Eh).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Eh).join(`
`),m.length>0&&(m+=`
`)):(x=[XS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eh).join(`
`),m=[XS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Ai?jL("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,qL("linearToOutputTexel",t.outputColorSpace),KL(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eh).join(`
`)),a=mx(a),a=VS(a,t),a=WS(a,t),o=mx(o),o=VS(o,t),o=WS(o,t),a=qS(a),o=qS(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=zS(s,s.VERTEX_SHADER,v),w=zS(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(w)||"",U=N.trim(),z=L.trim(),B=P.trim(),H=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,w);else{let X=GS(s,_,"vertex"),Q=GS(s,w,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+X+`
`+Q)}else U!==""?Pe("WebGLProgram: Program Info Log:",U):(z===""||B==="")&&(J=!1);J&&(R.diagnostics={runnable:H,programLog:U,vertexShader:{log:z,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(_),s.deleteShader(w),b=new Al(s,p),S=$L(s,p)}let b;this.getUniforms=function(){return b===void 0&&y(this),b};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,HL)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=GL++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var lD=0,gx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bx(e),t.set(e,i)),i}},bx=class{constructor(e){this.id=lD++,this.code=e,this.usedTimes=0}};function uD(n){return n===Va||n===xh||n===vh}function hD(n,e,t,i,s,r){let a=new Ua,o=new gx,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,D,R,N,L){let P=R.fog,U=N.geometry,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||z,B),J=f[b.type],X=i.precision;b.precision!==null&&(X=i.getMaxPrecision(b.precision),X!==b.precision&&Pe("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,pe=Q!==void 0?Q.length:0,Me=0;U.morphAttributes.position!==void 0&&(Me=1),U.morphAttributes.normal!==void 0&&(Me=2),U.morphAttributes.color!==void 0&&(Me=3);let Je,G,ie,me;if(J){let be=Ci[J];Je=be.vertexShader,G=be.fragmentShader}else{Je=b.vertexShader,G=b.fragmentShader;let be=o.getVertexShaderStage(b),et=o.getFragmentShaderStage(b);o.update(b,be,et),ie=be.id,me=et.id}let Ce=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,ln=N.isBatchedMesh===!0,Ue=!!b.map,_t=!!b.matcap,Gt=!!H,at=Gt&&H.isPMREMTexture===!0,zn=!!b.aoMap,en=!!b.lightMap,ss=!!b.bumpMap&&b.wireframe===!1,Vt=!!b.normalMap,Ts=!!b.displacementMap,Hn=!!b.emissiveMap,Bi=!!b.metalnessMap,rs=!!b.roughnessMap,as=b.anisotropy>0,O=b.clearcoat>0,os=b.diffuseRoughness>0,Wt=b.dispersion>0,qt=b.retroreflectivity>0,le=b.iridescence>0,pn=b.sheen>0,Oe=b.transmission>0,je=as&&!!b.anisotropyMap,C=O&&!!b.clearcoatMap,E=O&&!!b.clearcoatNormalMap,V=O&&!!b.clearcoatRoughnessMap,ee=os&&!!b.diffuseRoughnessMap,Z=le&&!!b.iridescenceMap,ae=le&&!!b.iridescenceThicknessMap,ue=pn&&!!b.sheenColorMap,Y=pn&&!!b.sheenRoughnessMap,$=!!b.specularMap,oe=!!b.specularColorMap,we=!!b.specularIntensityMap,F=Oe&&!!b.transmissionMap,K=Oe&&!!b.thicknessMap,te=!!b.gradientMap,re=!!b.alphaMap,de=b.alphaTest>0,ge=!!b.alphaHash,Be=!!b.extensions,ne=Ai;b.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Ze=at?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Re={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:Je,fragmentShader:G,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:ln,batchingColor:ln&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:_t,envMap:Gt,envMapMode:Gt&&H.mapping,envMapPMREM:at,envMapMaxLod:at?Ze.length-1:null,envMapSize:at?Ze[0].width:null,aoMap:zn,lightMap:en,bumpMap:ss,normalMap:Vt,displacementMap:Ts,emissiveMap:Hn,normalMapObjectSpace:Vt&&b.normalMapType===mS,normalMapTangentSpace:Vt&&b.normalMapType===im,packedNormalMap:Vt&&b.normalMapType===im&&uD(b.normalMap.format),metalnessMap:Bi,roughnessMap:rs,anisotropy:as,anisotropyMap:je,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:os,diffuseRoughnessMap:ee,dispersion:Wt,retroreflection:qt,iridescence:le,iridescenceMap:Z,iridescenceThicknessMap:ae,sheen:pn,sheenColorMap:ue,sheenRoughnessMap:Y,specularMap:$,specularColorMap:oe,specularIntensityMap:we,transmission:Oe,transmissionMap:F,thicknessMap:K,gradientMap:te,opaque:b.transparent===!1&&b.blending===Ml&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:ge,combine:b.combine,mapUv:Ue&&d(b.map.channel),aoMapUv:zn&&d(b.aoMap.channel),lightMapUv:en&&d(b.lightMap.channel),bumpMapUv:ss&&d(b.bumpMap.channel),normalMapUv:Vt&&d(b.normalMap.channel),displacementMapUv:Ts&&d(b.displacementMap.channel),emissiveMapUv:Hn&&d(b.emissiveMap.channel),metalnessMapUv:Bi&&d(b.metalnessMap.channel),roughnessMapUv:rs&&d(b.roughnessMap.channel),anisotropyMapUv:je&&d(b.anisotropyMap.channel),clearcoatMapUv:C&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(b.sheenRoughnessMap.channel),specularMapUv:$&&d(b.specularMap.channel),specularColorMapUv:oe&&d(b.specularColorMap.channel),specularIntensityMapUv:we&&d(b.specularIntensityMap.channel),transmissionMapUv:F&&d(b.transmissionMap.channel),thicknessMapUv:K&&d(b.thicknessMap.channel),alphaMapUv:re&&d(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Vt||as),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(Ue||re),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&Vt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:Hn&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pt,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||ln)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(m(S,b),g(S,b)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function g(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=f[b.type],D;if(S){let R=Ci[S];D=am.clone(R.uniforms)}else D=b.uniforms;return D}function M(b,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new cD(n,S,b,s),l.push(D),u.set(S,D)),D}function _(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:y}}function fD(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function dD(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function jS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function KS(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function c(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(f,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function l(f,d,p,x,m,g){let v=o(f,d,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||dD),i.length>1&&i.sort(d||jS),s.length>1&&s.sort(d||jS)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function pD(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new KS,n.set(i,[a])):s>=r.length?(a=new KS,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function mD(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ce};break;case"SpotLight":t={position:new I,direction:new I,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function gD(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bD=0;function xD(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vD(n){let e=new mD,t=gD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Se,a=new Se;function o(l){let u=0,h=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,w=0,y=0,b=0,S=0,D=0;l.sort(xD);for(let N=0,L=l.length;N<L;N++){let P=l[N],U=P.color,z=P.intensity,B=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Va?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*z,h+=U.g*z,f+=U.b*z;else if(P.isSunLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Q=t.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=H;let pe=X.getViewportCount();for(let Me=0;Me<pe;Me++)i.sunShadowMatrix[x+Me]=X.getMatrix(Me),i.sunShadowCascade[x+Me]=X._cascadeData[Me];x+=pe,p++}i.sun[d]=J,d++}else if(P.isDirectionalLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Q=t.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=J,m++}else if(P.isSpotLight){let J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(U).multiplyScalar(z),J.distance=B,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,i.spot[v]=J;let X=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[v]=X.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=H,b++}v++}else if(P.isRectAreaLight){let J=e.get(P);J.color.copy(U).multiplyScalar(z),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=J,M++}else if(P.isPointLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let X=P.shadow,Q=t.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=J,g++}else if(P.isHemisphereLight){let J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(z),J.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[_]=J,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==y||R.numSpotShadows!==b||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=y,R.numSpotShadows=b,R.numSpotMaps=S,i.version=bD++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let _=l[v];if(_.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),h++}else if(_.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(_.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function JS(n){let e=new vD(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function yD(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new JS(n),e.set(s,[o])):r>=a.length?(o=new JS(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var _D=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MD=`uniform sampler2D shadow_pass;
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
}`,wD=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],SD=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],YS=new Se,Sh=new I,ux=new I;function ED(n,e,t){let i=new nr,s=new xe,r=new xe,a=new We,o=new lp,c=new up,l={},u=t.maxTextureSize,h={[Ti]:gn,[gn]:Ti,[pt]:pt},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:_D,fragmentShader:MD}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ct;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let g=this.type;this.render=function(y,b,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Kw&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),L=n.state;L.setBlending($r),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&b.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=y.length;U<z;U++){let B=y[U],H=B.shadow;if(H===void 0){Pe("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===_l){if(B.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Jt(s.x,s.y,{format:Va,type:fn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new Gr(s.x,s.y,Nn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=Zs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dt,H.map.depthTexture.magFilter=dt}else B.isPointLight?(H.map=new Th(s.x),H.map.depthTexture=new $u(s.x,ks)):(H.map=new Jt(s.x,s.y),H.map.depthTexture=new Gr(s.x,s.y,ks)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=Zs,this.type===No?(H.map.depthTexture.compareFunction=X?Qb:Zb,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dt,H.map.depthTexture.magFilter=dt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();B.isPointLight!==!0&&H.updateMatrices(B,S);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Me=0;Me<Q;Me++){let Je=H.getCamera(Me);if(B.isPointLight){let G=H.camera,ie=H.matrix,me=B.distance||G.far;me!==G.far&&(G.far=me,G.updateProjectionMatrix()),Sh.setFromMatrixPosition(B.matrixWorld),G.position.copy(Sh),ux.copy(G.position),ux.add(wD[Me]),G.up.copy(SD[Me]),G.lookAt(ux),G.updateMatrixWorld(),ie.makeTranslation(-Sh.x,-Sh.y,-Sh.z),YS.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H._frustum.setFromProjectionMatrix(YS,G.coordinateSystem,G.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(H.map),n.clear());let G=H.getViewport(Me);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),L.viewport(a)}i=H.getFrustum(Me),_(b,S,Je,B,pe,this.type)}H.isPointLightShadow!==!0&&this.type===_l&&v(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(D,R,N)};function v(y,b){let S=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Jt(s.x,s.y,{format:Va,type:fn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(b,null,S,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(b,null,S,d,x,null)}function M(y,b,S,D){let R=null,N=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=R.uuid,P=b.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let z=U[P];z===void 0&&(z=R.clone(),U[P]=z,b.addEventListener("dispose",w)),R=z}if(R.visible=b.visible,R.wireframe=b.wireframe,D===_l?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:h[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=n.properties.get(R);L.light=S}return R}function _(y,b,S,D,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===_l)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let U=e.update(y),z=y.material;if(Array.isArray(z)){let B=U.groups;for(let H=0,J=B.length;H<J;H++){let X=B[H],Q=z[X.materialIndex];if(Q&&Q.visible){let pe=M(y,Q,D,N);y.onBeforeShadow(n,y,b,S,U,pe,X),n.renderBufferDirect(S,null,U,pe,y,X),y.onAfterShadow(n,y,b,S,U,pe,X)}}}else if(z.visible){let B=M(y,z,D,N);y.onBeforeShadow(n,y,b,S,U,B,null),n.renderBufferDirect(S,null,U,B,y,null),y.onAfterShadow(n,y,b,S,U,B,null)}}let P=y.children;for(let U=0,z=P.length;U<z;U++)_(P[U],b,S,D,R,N)}function w(y){y.target.removeEventListener("dispose",w);for(let S in l){let D=l[S],R=y.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function TD(n,e){function t(){let F=!1,K=new We,te=null,re=new We(0,0,0,0);return{setMask:function(de){te!==de&&!F&&(n.colorMask(de,de,de,de),te=de)},setLocked:function(de){F=de},setClear:function(de,ge,Be,ne,Ze){Ze===!0&&(de*=ne,ge*=ne,Be*=ne),K.set(de,ge,Be,ne),re.equals(K)===!1&&(n.clearColor(de,ge,Be,ne),re.copy(K))},reset:function(){F=!1,te=null,re.set(-1,0,0,0)}}}function i(){let F=!1,K=!1,te=null,re=null,de=null;return{setReversed:function(ge){if(K!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),K=ge;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return K},setTest:function(ge){ge?se(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(ge){te!==ge&&!F&&(n.depthMask(ge),te=ge)},setFunc:function(ge){if(K&&(ge=ES[ge]),re!==ge){switch(ge){case Jd:n.depthFunc(n.NEVER);break;case Yd:n.depthFunc(n.ALWAYS);break;case $d:n.depthFunc(n.LESS);break;case nl:n.depthFunc(n.LEQUAL);break;case Zd:n.depthFunc(n.EQUAL);break;case Qd:n.depthFunc(n.GEQUAL);break;case ep:n.depthFunc(n.GREATER);break;case tp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=ge}},setLocked:function(ge){F=ge},setClear:function(ge){de!==ge&&(de=ge,K&&(ge=1-ge),n.clearDepth(ge))},reset:function(){F=!1,te=null,re=null,de=null,K=!1}}}function s(){let F=!1,K=null,te=null,re=null,de=null,ge=null,Be=null,ne=null,Ze=null;return{setTest:function(Re){F||(Re?se(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Re){K!==Re&&!F&&(n.stencilMask(Re),K=Re)},setFunc:function(Re,be,et){(te!==Re||re!==be||de!==et)&&(n.stencilFunc(Re,be,et),te=Re,re=be,de=et)},setOp:function(Re,be,et){(ge!==Re||Be!==be||ne!==et)&&(n.stencilOp(Re,be,et),ge=Re,Be=be,ne=et)},setLocked:function(Re){F=Re},setClear:function(Re){Ze!==Re&&(n.clearStencil(Re),Ze=Re)},reset:function(){F=!1,K=null,te=null,re=null,de=null,ge=null,Be=null,ne=null,Ze=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,y=null,b=null,S=new ce(0,0,0),D=0,R=!1,N=null,L=null,P=null,U=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=J>=2);let Q=null,pe={},Me=n.getParameter(n.SCISSOR_BOX),Je=n.getParameter(n.VIEWPORT),G=new We().fromArray(Me),ie=new We().fromArray(Je);function me(F,K,te,re){let de=new Uint8Array(4),ge=n.createTexture();n.bindTexture(F,ge),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<te;Be++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(K+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return ge}let Ce={};Ce[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(nl),Vt(!1),Ts(Lb),se(n.CULL_FACE),en($r);function se(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function He(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ln(F,K){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[F]===K?!1:(n.bindFramebuffer(F,K),f[F]=K,!0)}function Ue(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function _t(F,K){let te=p,re=!1;if(F){te=d.get(K),te===void 0&&(te=[],d.set(K,te));let de=F.textures;if(te.length!==de.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Be=de.length;ge<Be;ge++)te[ge]=n.COLOR_ATTACHMENT0+ge;te.length=de.length,re=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,re=!0);re&&n.drawBuffers(te)}function Gt(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let at={[Qr]:n.FUNC_ADD,[Jw]:n.FUNC_SUBTRACT,[Yw]:n.FUNC_REVERSE_SUBTRACT};at[$w]=n.MIN,at[Zw]=n.MAX;let zn={[lh]:n.ZERO,[Ha]:n.ONE,[Qw]:n.SRC_COLOR,[Fb]:n.SRC_ALPHA,[rS]:n.SRC_ALPHA_SATURATE,[iS]:n.DST_COLOR,[tS]:n.DST_ALPHA,[eS]:n.ONE_MINUS_SRC_COLOR,[kb]:n.ONE_MINUS_SRC_ALPHA,[sS]:n.ONE_MINUS_DST_COLOR,[nS]:n.ONE_MINUS_DST_ALPHA,[aS]:n.CONSTANT_COLOR,[oS]:n.ONE_MINUS_CONSTANT_COLOR,[cS]:n.CONSTANT_ALPHA,[lS]:n.ONE_MINUS_CONSTANT_ALPHA};function en(F,K,te,re,de,ge,Be,ne,Ze,Re){if(F===$r){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(se(n.BLEND),m=!0),F!==wl){if(F!==g||Re!==R){if((v!==Qr||w!==Qr)&&(n.blendEquation(n.FUNC_ADD),v=Qr,w=Qr),Re)switch(F){case Ml:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zr:n.blendFunc(n.ONE,n.ONE);break;case Db:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nb:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",F);break}else switch(F){case Ml:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Db:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nb:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",F);break}M=null,_=null,y=null,b=null,S.set(0,0,0),D=0,g=F,R=Re}return}de=de||K,ge=ge||te,Be=Be||re,(K!==v||de!==w)&&(n.blendEquationSeparate(at[K],at[de]),v=K,w=de),(te!==M||re!==_||ge!==y||Be!==b)&&(n.blendFuncSeparate(zn[te],zn[re],zn[ge],zn[Be]),M=te,_=re,y=ge,b=Be),(ne.equals(S)===!1||Ze!==D)&&(n.blendColor(ne.r,ne.g,ne.b,Ze),S.copy(ne),D=Ze),g=F,R=!1}function ss(F,K){F.side===pt?He(n.CULL_FACE):se(n.CULL_FACE);let te=F.side===gn;K&&(te=!te),Vt(te),F.blending===Ml&&F.transparent===!1?en($r):en(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let re=F.stencilWrite;o.setTest(re),re&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bi(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function Ts(F){F!==Xw?(se(n.CULL_FACE),F!==L&&(F===Lb?n.cullFace(n.BACK):F===jw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),L=F}function Hn(F){F!==P&&(H&&n.lineWidth(F),P=F)}function Bi(F,K,te){F?(se(n.POLYGON_OFFSET_FILL),(U!==K||z!==te)&&(U=K,z=te,a.getReversed()&&(K=-K,te=-te),n.polygonOffset(K,te))):He(n.POLYGON_OFFSET_FILL)}function rs(F){F?se(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function as(F){F===void 0&&(F=n.TEXTURE0+B-1),Q!==F&&(n.activeTexture(F),Q=F)}function O(F,K,te){te===void 0&&(Q===null?te=n.TEXTURE0+B-1:te=Q);let re=pe[te];re===void 0&&(re={type:void 0,texture:void 0},pe[te]=re),(re.type!==F||re.texture!==K)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(F,K||Ce[F]),re.type=F,re.texture=K)}function os(){let F=pe[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Wt(){try{n.compressedTexImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function qt(){try{n.compressedTexImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function le(){try{n.texSubImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function pn(){try{n.texSubImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function C(){try{n.texStorage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function E(){try{n.texStorage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function V(){try{n.texImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function ee(){try{n.texImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function Z(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function ae(F,K){h[F]!==K&&(n.pixelStorei(F,K),h[F]=K)}function ue(F){G.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),G.copy(F))}function Y(F){ie.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ie.copy(F))}function $(F,K){let te=l.get(K);te===void 0&&(te=new WeakMap,l.set(K,te));let re=te.get(F);re===void 0&&(re=n.getUniformBlockIndex(K,F.name),n.uniformBlockBinding(K,re,re),te.set(F,re))}function oe(F,K,te){let de=l.get(K).get(F);c[de]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,te),c[de]=te)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,pe={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,y=null,b=null,S=new ce(0,0,0),D=0,R=!1,N=null,L=null,P=null,U=null,z=null,G.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:He,bindFramebuffer:ln,getBoundFramebuffer:Ue,drawBuffers:_t,useProgram:Gt,setBlending:en,setMaterial:ss,setFlipSided:Vt,setCullFace:Ts,setLineWidth:Hn,setPolygonOffset:Bi,setScissorTest:rs,activeTexture:as,bindTexture:O,unbindTexture:os,compressedTexImage2D:Wt,compressedTexImage3D:qt,texImage2D:V,texImage3D:ee,pixelStorei:ae,getParameter:Z,updateUBOMapping:$,uniformBlockBinding:oe,texStorage2D:C,texStorage3D:E,texSubImage2D:le,texSubImage3D:pn,compressedTexSubImage2D:Oe,compressedTexSubImage3D:je,scissor:ue,viewport:Y,reset:we}}function AD(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):rl("canvas")}function v(C,E,V){let ee=1,Z=je(C);if((Z.width>V||Z.height>V)&&(ee=V/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(ee*Z.width),ue=Math.floor(ee*Z.height);f===void 0&&(f=g(ae,ue));let Y=E?g(ae,ue):f;return Y.width=ae,Y.height=ue,Y.getContext("2d").drawImage(C,0,0,ae,ue),Pe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ae+"x"+ue+")."),Y}else return"data"in C&&Pe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function M(C){return C.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,E,V,ee,Z,ae=!1){if(C!==null){if(n[C]!==void 0)return n[C];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===n.RED&&(V===n.FLOAT&&(Y=n.R32F),V===n.HALF_FLOAT&&(Y=n.R16F),V===n.UNSIGNED_BYTE&&(Y=n.R8),V===n.UNSIGNED_SHORT&&ue&&(Y=ue.R16_EXT),V===n.SHORT&&ue&&(Y=ue.R16_SNORM_EXT)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.R8UI),V===n.UNSIGNED_SHORT&&(Y=n.R16UI),V===n.UNSIGNED_INT&&(Y=n.R32UI),V===n.BYTE&&(Y=n.R8I),V===n.SHORT&&(Y=n.R16I),V===n.INT&&(Y=n.R32I)),E===n.RG&&(V===n.FLOAT&&(Y=n.RG32F),V===n.HALF_FLOAT&&(Y=n.RG16F),V===n.UNSIGNED_BYTE&&(Y=n.RG8),V===n.UNSIGNED_SHORT&&ue&&(Y=ue.RG16_EXT),V===n.SHORT&&ue&&(Y=ue.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RG8UI),V===n.UNSIGNED_SHORT&&(Y=n.RG16UI),V===n.UNSIGNED_INT&&(Y=n.RG32UI),V===n.BYTE&&(Y=n.RG8I),V===n.SHORT&&(Y=n.RG16I),V===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),V===n.UNSIGNED_INT&&(Y=n.RGB32UI),V===n.BYTE&&(Y=n.RGB8I),V===n.SHORT&&(Y=n.RGB16I),V===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),V===n.UNSIGNED_INT&&(Y=n.RGBA32UI),V===n.BYTE&&(Y=n.RGBA8I),V===n.SHORT&&(Y=n.RGBA16I),V===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_SHORT&&ue&&(Y=ue.RGB16_EXT),V===n.SHORT&&ue&&(Y=ue.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let $=ae?Vu:tt.getTransfer(Z);V===n.FLOAT&&(Y=n.RGBA32F),V===n.HALF_FLOAT&&(Y=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Y=$===gt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ue&&(Y=ue.RGBA16_EXT),V===n.SHORT&&ue&&(Y=ue.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,E){let V;return C?E===null||E===ks||E===Fo?V=n.DEPTH24_STENCIL8:E===Nn?V=n.DEPTH32F_STENCIL8:E===El&&(V=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ks||E===Fo?V=n.DEPTH_COMPONENT24:E===Nn?V=n.DEPTH_COMPONENT32F:E===El&&(V=n.DEPTH_COMPONENT16),V}function S(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==dt&&C.minFilter!==Ft?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function D(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),x.register(C,E,E)}function R(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function N(C){P(C.target)}function L(C){U(C.target)}function P(C){C.removeEventListener("dispose",N),R(C),B(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function U(C){C.removeEventListener("dispose",L),R(C),J(C)}function z(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):P(E))}p.clear(),h.clear()}function B(C){let E=i.get(C);if(E.__webglInit===void 0)return;let V=C.source,ee=d.get(V);if(ee){let Z=ee[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(C),Object.keys(ee).length===0&&d.delete(V)}i.remove(C)}function H(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let V=C.source,ee=d.get(V);delete ee[E.__cacheKey],a.memory.textures--}function J(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&P(V),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ae=0;ae<E.__webglFramebuffer[Z].length;ae++)n.deleteFramebuffer(E.__webglFramebuffer[Z][ae]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=C.textures;for(let Z=0,ae=ee.length;Z<ae;Z++){let ue=i.get(ee[Z]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ee[Z])}i.remove(C)}let X=0;function Q(){X=0}function pe(){return X}function Me(C){X=C}function Je(){let C=X;return C>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function G(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ie(C,E){let V=i.get(C);if(C.isVideoTexture&&pn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ee=C.image;if(ee===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{en(V,C,E);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function me(C,E){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){en(V,C,E);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function Ce(C,E){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){en(V,C,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function se(C,E){let V=i.get(C);if(C.version>0&&V.__version!==C.version){ss(V,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let He={[$s]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},ln={[dt]:n.NEAREST,[Sl]:n.NEAREST_MIPMAP_NEAREST,[dh]:n.NEAREST_MIPMAP_LINEAR,[Ft]:n.LINEAR,[vp]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},Ue={[bS]:n.NEVER,[ex]:n.ALWAYS,[xS]:n.LESS,[Zb]:n.LEQUAL,[vS]:n.EQUAL,[Qb]:n.GEQUAL,[yS]:n.GREATER,[_S]:n.NOTEQUAL};function _t(C,E){let V=E.magFilter,ee=E.minFilter;if(E.type===Nn&&E.format!==Zs&&E.format!==ar&&e.has("OES_texture_float_linear")===!1&&((V!==dt||ee!==dt&&ee!==Sl)&&hs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=dt,ee=ee!==dt&&ee!==Ft&&E.mipmaps.length>0?Sl:dt),n.texParameteri(C,n.TEXTURE_WRAP_S,He[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,He[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,He[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ln[V]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ln[ee]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===dt||E.minFilter!==dh&&E.minFilter!==ms||E.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Gt(C,E){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",N),D(E));let ee=E.source,Z=d.get(ee);Z===void 0&&(Z={},d.set(ee,Z));let ae=G(E);if(ae!==C.__cacheKey){Z[ae]===void 0&&(Z[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Z[ae].usedTimes++;let ue=Z[C.__cacheKey];ue!==void 0&&(Z[C.__cacheKey].usedTimes--,ue.usedTimes===0&&H(E)),C.__cacheKey=ae,C.__webglTexture=Z[ae].texture}return V}function at(C,E,V){return Math.floor(Math.floor(C/V)/E)}function zn(C,E,V,ee){let ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,ee,E.data);else{ae.sort((we,F)=>we.start-F.start);let ue=0;for(let we=1;we<ae.length;we++){let F=ae[ue],K=ae[we],te=F.start+F.count,re=at(K.start,E.width,4),de=at(F.start,E.width,4);K.start<=te+1&&re===de&&at(K.start+K.count-1,E.width,4)===re?F.count=Math.max(F.count,K.start+K.count-F.start):(++ue,ae[ue]=K)}ae.length=ue+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let we=0,F=ae.length;we<F;we++){let K=ae[we],te=Math.floor(K.start/4),re=Math.ceil(K.count/4),de=te%E.width,ge=Math.floor(te/E.width),Be=re,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,de,ge,Be,ne,V,ee,E.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function en(C,E,V){let ee=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=n.TEXTURE_3D);let Z=Gt(C,E),ae=E.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+V);let ue=i.get(ae);if(ae.version!==ue.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ne=tt.getPrimaries(tt.workingColorSpace),Ze=E.colorSpace===ta?null:tt.getPrimaries(E.colorSpace),Re=E.colorSpace===ta||ne===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let $=v(E.image,!1,s.maxTextureSize);$=Oe(E,$);let oe=r.convert(E.format,E.colorSpace),we=r.convert(E.type),F=y(E.internalFormat,oe,we,E.normalized,E.colorSpace,E.isVideoTexture);_t(ee,E);let K,te=E.mipmaps,re=E.isVideoTexture!==!0,de=ue.__version===void 0||Z===!0,ge=ae.dataReady,Be=S(E,$);if(E.isDepthTexture)F=b(E.format===ar,E.type),de&&(re?t.texStorage2D(n.TEXTURE_2D,1,F,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,F,$.width,$.height,0,oe,we,null));else if(E.isDataTexture)if(te.length>0){re&&de&&t.texStorage2D(n.TEXTURE_2D,Be,F,te[0].width,te[0].height);for(let ne=0,Ze=te.length;ne<Ze;ne++)K=te[ne],re?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,oe,we,K.data):t.texImage2D(n.TEXTURE_2D,ne,F,K.width,K.height,0,oe,we,K.data);E.generateMipmaps=!1}else re?(de&&t.texStorage2D(n.TEXTURE_2D,Be,F,$.width,$.height),ge&&zn(E,$,oe,we)):t.texImage2D(n.TEXTURE_2D,0,F,$.width,$.height,0,oe,we,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,F,te[0].width,te[0].height,$.depth);for(let ne=0,Ze=te.length;ne<Ze;ne++)if(K=te[ne],E.format!==Fn)if(oe!==null)if(re){if(ge)if(E.layerUpdates.size>0){let Re=cx(K.width,K.height,E.format,E.type);for(let be of E.layerUpdates){let et=K.data.subarray(be*Re/K.data.BYTES_PER_ELEMENT,(be+1)*Re/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,be,K.width,K.height,1,oe,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,$.depth,oe,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,F,K.width,K.height,$.depth,0,K.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,$.depth,oe,we,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,F,K.width,K.height,$.depth,0,oe,we,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{re&&de&&t.texStorage2D(n.TEXTURE_2D,Be,F,te[0].width,te[0].height);for(let ne=0,Ze=te.length;ne<Ze;ne++)K=te[ne],E.format!==Fn?oe!==null?re?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,oe,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,F,K.width,K.height,0,K.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,oe,we,K.data):t.texImage2D(n.TEXTURE_2D,ne,F,K.width,K.height,0,oe,we,K.data)}else if(E.isDataArrayTexture)if(re){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,F,$.width,$.height,$.depth),ge)if(E.layerUpdates.size>0){let ne=cx($.width,$.height,E.format,E.type);for(let Ze of E.layerUpdates){let Re=$.data.subarray(Ze*ne/$.data.BYTES_PER_ELEMENT,(Ze+1)*ne/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,$.width,$.height,1,oe,we,Re)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,oe,we,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,$.width,$.height,$.depth,0,oe,we,$.data);else if(E.isData3DTexture)re?(de&&t.texStorage3D(n.TEXTURE_3D,Be,F,$.width,$.height,$.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,oe,we,$.data)):t.texImage3D(n.TEXTURE_3D,0,F,$.width,$.height,$.depth,0,oe,we,$.data);else if(E.isFramebufferTexture){if(de)if(re)t.texStorage2D(n.TEXTURE_2D,Be,F,$.width,$.height);else{let ne=$.width,Ze=$.height;for(let Re=0;Re<Be;Re++)t.texImage2D(n.TEXTURE_2D,Re,F,ne,Ze,0,oe,we,null),ne>>=1,Ze>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ne){ne.appendChild($),h.add(E),ne.onpaint=et=>{let un=et.changedElements;for(let As of h)un.includes(As.image)&&(As.needsUpdate=!0)},ne.requestPaint();return}let Ze;try{Ze=ne.getElementImageDefaultSize($)}catch(et){if(et.name!=="InvalidStateError")throw et;ne.requestPaint();return}let Re=Math.ceil(Ze.width),be=Math.ceil(Ze.height);if(Re===0||be===0)return;(de||C.__width!==Re||C.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,be,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Re,C.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Re,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&de){let ne=je(te[0]);t.texStorage2D(n.TEXTURE_2D,Be,F,ne.width,ne.height)}for(let ne=0,Ze=te.length;ne<Ze;ne++)K=te[ne],re?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,oe,we,K):t.texImage2D(n.TEXTURE_2D,ne,F,oe,we,K);E.generateMipmaps=!1}else if(re){if(de){let ne=je($);t.texStorage2D(n.TEXTURE_2D,Be,F,ne.width,ne.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,we,$)}else t.texImage2D(n.TEXTURE_2D,0,F,oe,we,$);M(E)&&E.mipmapsAutoUpdate===!0&&_(ee),ue.__version=ae.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ss(C,E,V){if(E.image.length!==6)return;let ee=Gt(C,E),Z=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let ae=i.get(Z);if(Z.version!==ae.__version||ee===!0){t.activeTexture(n.TEXTURE0+V);let ue=tt.getPrimaries(tt.workingColorSpace),Y=E.colorSpace===ta?null:tt.getPrimaries(E.colorSpace),$=E.colorSpace===ta||ue===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let oe=E.isCompressedTexture||E.image[0].isCompressedTexture,we=E.image[0]&&E.image[0].isDataTexture,F=[];for(let be=0;be<6;be++)!oe&&!we?F[be]=v(E.image[be],!0,s.maxCubemapSize):F[be]=we?E.image[be].image:E.image[be],F[be]=Oe(E,F[be]);let K=F[0],te=r.convert(E.format,E.colorSpace),re=r.convert(E.type),de=y(E.internalFormat,te,re,E.normalized,E.colorSpace),ge=E.isVideoTexture!==!0,Be=ae.__version===void 0||ee===!0,ne=Z.dataReady,Ze=S(E,K);_t(n.TEXTURE_CUBE_MAP,E);let Re;if(E.isDepthTexture){if(de=b(E.format===ar,E.type),Be)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,K.width,K.height,0,te,re,null)}else if(oe){ge&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,de,K.width,K.height);for(let be=0;be<6;be++){Re=F[be].mipmaps;for(let et=0;et<Re.length;et++){let un=Re[et];E.format!==Fn?te!==null?ge?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,et,0,0,un.width,un.height,te,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,et,de,un.width,un.height,0,un.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,et,0,0,un.width,un.height,te,re,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,et,de,un.width,un.height,0,te,re,un.data)}}}else{if(Re=E.mipmaps,ge&&Be){Re.length>0&&Ze++;let be=je(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,de,be.width,be.height)}for(let be=0;be<6;be++)if(we){ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,F[be].width,F[be].height,te,re,F[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,F[be].width,F[be].height,0,te,re,F[be].data);for(let et=0;et<Re.length;et++){let As=Re[et].image[be].image;ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,et+1,0,0,As.width,As.height,te,re,As.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,et+1,de,As.width,As.height,0,te,re,As.data)}}else{ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te,re,F[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,te,re,F[be]);for(let et=0;et<Re.length;et++){let un=Re[et];ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,et+1,0,0,te,re,un.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,et+1,de,te,re,un.image[be])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ae.__version=Z.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Vt(C,E,V,ee,Z,ae){let ue=r.convert(V.format,V.colorSpace),Y=r.convert(V.type),$=y(V.internalFormat,ue,Y,V.normalized,V.colorSpace),oe=i.get(E),we=i.get(V);if(we.__renderTarget=E,!oe.__hasExternalTextures){let F=Math.max(1,E.width>>ae),K=Math.max(1,E.height>>ae);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,ae,$,F,K,E.depth,0,ue,Y,null):t.texImage2D(Z,ae,$,F,K,0,ue,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),le(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Z,we.__webglTexture,0,qt(E)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,Z,we.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ts(C,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let ee=E.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,ae=b(E.stencilBuffer,Z),ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(E),ae,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(E),ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,C)}else{let ee=E.textures;for(let Z=0;Z<ee.length;Z++){let ae=ee[Z],ue=r.convert(ae.format,ae.colorSpace),Y=r.convert(ae.type),$=y(ae.internalFormat,ue,Y,ae.normalized,ae.colorSpace);le(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(E),$,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(E),$,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,$,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Hn(C,E,V){let ee=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(E.depthTexture);Z.__renderTarget=E;let ae=ee?E.depthTexture.image[0]:E.depthTexture.image;(!Z.__webglTexture||ae.width!==E.width||ae.height!==E.height)&&(ae.width=E.width,ae.height=E.height,E.depthTexture.needsUpdate=!0),ee?se(E.depthTexture,0):ie(E.depthTexture,0);let ue=Z.__webglTexture,Y=qt(E),$=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,oe=E.depthTexture.format===ar?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Zs)le(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,$,ue,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,oe,$,ue,0);else if(E.depthTexture.format===ar)le(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,$,ue,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,oe,$,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bi(C){let E=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=ee}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let ee=0;ee<6;ee++)Hn(E.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?Hn(E.__webglFramebuffer[0],C,0):Hn(E.__webglFramebuffer,C,0);else if(V){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=n.createRenderbuffer(),Ts(E.__webglDepthbuffer[ee],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ts(E.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rs(C,E,V){let ee=i.get(C);E!==void 0&&Vt(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Bi(C)}function as(C){let E=C.texture,V=i.get(C),ee=i.get(E);C.addEventListener("dispose",L),D(C);let Z=C.textures,ae=C.isWebGLCubeRenderTarget===!0,ue=Z.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=E.version,a.memory.textures++),ae){V.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){V.__webglFramebuffer[Y]=[];for(let $=0;$<E.mipmaps.length;$++)V.__webglFramebuffer[Y][$]=n.createFramebuffer()}else V.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)V.__webglFramebuffer[Y]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ue)for(let Y=0,$=Z.length;Y<$;Y++){let oe=i.get(Z[Y]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&le(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let $=Z[Y];V.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let oe=r.convert($.format,$.colorSpace),we=r.convert($.type),F=y($.internalFormat,oe,we,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),K=qt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,F,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,V.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ts(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),_t(n.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)Vt(V.__webglFramebuffer[Y][$],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else Vt(V.__webglFramebuffer[Y],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Y=0,$=Z.length;Y<$;Y++){let oe=Z[Y],we=i.get(oe),F=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,we.__webglTexture),_t(F,oe),Vt(V.__webglFramebuffer,C,oe,n.COLOR_ATTACHMENT0+Y,F,0),M(oe)&&_(F)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),_t(Y,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)Vt(V.__webglFramebuffer[$],C,E,n.COLOR_ATTACHMENT0,Y,$);else Vt(V.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,Y,0);M(E)?_(Y):E.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Bi(C)}function O(C){let E=C.textures;for(let V=0,ee=E.length;V<ee;V++){let Z=E[V];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let ae=w(C),ue=i.get(Z).__webglTexture;t.bindTexture(ae,ue),_(ae),t.unbindTexture()}}}let os=[];function Wt(C){if(C.samples>0){if(le(C)===!1){let E=C.textures,V=C.width,ee=C.height,Z=n.COLOR_BUFFER_BIT,ae=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(C),Y=E.length>1;if(Y)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let we=i.get(E[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,we,0)}n.blitFramebuffer(0,0,V,ee,0,0,V,ee,Z,n.NEAREST),c===!0&&(os.length=0,os.push(n.COLOR_ATTACHMENT0+oe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&os.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,os))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let we=i.get(E[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,we,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function qt(C){return Math.min(s.maxSamples,C.samples)}function le(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pn(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Oe(C,E){let V=C.colorSpace,ee=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==li&&V!==ta&&(tt.getTransfer(V)===gt?(ee!==Fn||Z!==Ri)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",V)),E}function je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Je,this.resetTextureUnits=Q,this.getTextureUnits=pe,this.setTextureUnits=Me,this.setTexture2D=ie,this.setTexture2DArray=me,this.setTexture3D=Ce,this.setTextureCube=se,this.rebindTextures=rs,this.setupRenderTarget=as,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Bi,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=le,this.dispose=z}function RD(n,e){function t(i,s=ta){let r,a=tt.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===_p)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jb)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kb)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qb)return n.BYTE;if(i===Xb)return n.SHORT;if(i===El)return n.UNSIGNED_SHORT;if(i===yp)return n.INT;if(i===ks)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===fn)return n.HALF_FLOAT;if(i===Jb)return n.ALPHA;if(i===Yb)return n.RGB;if(i===Fn)return n.RGBA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===wp)return n.RED;if(i===Sp)return n.RED_INTEGER;if(i===Va)return n.RG;if(i===Ep)return n.RG_INTEGER;if(i===Tp)return n.RGBA_INTEGER;if(i===ph||i===mh||i===gh||i===bh)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ph)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ph)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ap||i===Rp||i===Cp||i===Pp)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ap)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ip||i===Lp||i===Dp||i===Np||i===Fp||i===xh||i===kp)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ip||i===Lp)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Np)return r.COMPRESSED_R11_EAC;if(i===Fp)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xh)return r.COMPRESSED_RG11_EAC;if(i===kp)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Up||i===Op||i===Bp||i===zp||i===Hp||i===Gp||i===Vp||i===Wp||i===qp||i===Xp||i===jp||i===Kp||i===Jp||i===Yp)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Up)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Op)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yp)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$p||i===Zp||i===Qp)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$p)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===em||i===tm||i===vh||i===nm)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===em)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tm)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nm)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var CD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PD=`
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

}`,xx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:CD,fragmentShader:PD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vx=class extends Qs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new xx,g={},v=t.getContextAttributes(),M=null,_=null,w=[],y=[],b=new xe,S=null,D=null,R=new nn;R.viewport=new We;let N=new nn;N.viewport=new We;let L=[R,N],P=new xp,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ie=w[G];return ie===void 0&&(ie=new cl,w[G]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(G){let ie=w[G];return ie===void 0&&(ie=new cl,w[G]=ie),ie.getGripSpace()},this.getHand=function(G){let ie=w[G];return ie===void 0&&(ie=new cl,w[G]=ie),ie.getHandSpace()};function B(G){let ie=y.indexOf(G.inputSource);if(ie===-1)return;let me=w[ie];me!==void 0&&(me.update(G.inputSource,G.frame,l||a),me.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let G=0;G<w.length;G++){let ie=y[G];ie!==null&&(y[G]=null,w[G].disconnect(ie))}U=null,z=null,m.reset();for(let G in g)delete g[G];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,_=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ce=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=v.stencil?ar:Zs,Ce=v.stencil?Fo:ks);let He={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Jt(f.textureWidth,f.textureHeight,{format:Fn,type:Ri,depthTexture:new Gr(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Jt(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(G){for(let ie=0;ie<G.removed.length;ie++){let me=G.removed[ie],Ce=y.indexOf(me);Ce>=0&&(y[Ce]=null,w[Ce].disconnect(me))}for(let ie=0;ie<G.added.length;ie++){let me=G.added[ie],Ce=y.indexOf(me);if(Ce===-1){for(let He=0;He<w.length;He++)if(He>=y.length){y.push(me),Ce=He;break}else if(y[He]===null){y[He]=me,Ce=He;break}if(Ce===-1)break}let se=w[Ce];se&&se.connect(me)}}function X(G,ie){ie===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ie.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ie=G.near,me=G.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(me=m.depthFar)),P.near=N.near=R.near=ie,P.far=N.far=R.far=me,(U!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=G.layers.mask|6,R.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let Ce=G.parent,se=P.cameras;X(P,Ce);for(let He=0;He<se.length;He++)X(se[He],Ce);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),Q(G,P,Ce)};function Q(G,ie,me){me===null?G.matrix.copy(ie.matrixWorld):(G.matrix.copy(me.matrixWorld),G.matrix.invert(),G.matrix.multiply(ie.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ao*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(G){return g[G]};let pe=null;function Me(G,ie){if(u=ie.getViewerPose(l||a),p=ie,u!==null){let me=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ce=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Ce=!0);for(let Ue=0;Ue<me.length;Ue++){let _t=me[Ue],Gt=null;if(d!==null)Gt=d.getViewport(_t);else{let zn=h.getViewSubImage(f,_t);Gt=zn.viewport,Ue===0&&(e.setRenderTargetTextures(_,zn.colorTexture,zn.depthStencilTexture),e.setRenderTarget(_))}let at=L[Ue];at===void 0&&(at=new nn,at.layers.enable(Ue),at.viewport=new We,L[Ue]=at),at.matrix.fromArray(_t.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(_t.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Ue===0&&(P.matrix.copy(at.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ce===!0&&P.cameras.push(at)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Ue=h.getDepthInformation(me[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ue=0;Ue<me.length;Ue++){let _t=me[Ue].camera;if(_t){let Gt=g[_t];Gt||(Gt=new Zu,g[_t]=Gt);let at=h.getCameraImage(_t);Gt.sourceTexture=at}}}}for(let me=0;me<w.length;me++){let Ce=y[me],se=w[me];Ce!==null&&se!==void 0&&se.update(Ce,ie,l||a)}pe&&pe(G,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),p=null}let Je=new $S;Je.setAnimationLoop(Me),this.setAnimationLoop=function(G){pe=G},this.dispose=function(){}}},ID=new Se,oE=new Xe;oE.set(-1,0,0,0,1,0,0,0,1);function LD(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,rx(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(ID.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(oE),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DD(n,e,t,i){let s={},r={};function a(v,M){let _=M.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,M){let _=s[v.id];_===void 0&&(p(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(v,w);let y=e.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function c(v){let M=n.createBuffer(),_=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],_=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,b=_.length;y<b;y++){let S=_[y];if(Array.isArray(S))for(let D=0,R=S.length;D<R;D++)u(S[D],y,D,w);else u(S,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,M,_,w){if(f(v,M,_,w)===!0){let y=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let D=0;D<b.length;D++){let R=b[D],N=x(R,!0);h(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function h(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function f(v,M,_,w){let y=v.value,b=M+"_"+_;if(Array.isArray(y)){w[b]===void 0&&(w[b]=[]);let S=w[b],D=!1;for(let R=0;R<y.length;R++)d(y[R],S,R)===!0&&(D=!0);return D}return d(y,w,b)}function d(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let w=M[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,w=16;for(let b=0,S=M.length;b<S;b++){let D=Array.isArray(M[b])?M[b]:[M[b]];for(let R=0,N=D.length;R<N;R++){let L=D[R],P=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(M[b])||Array.isArray(L.value),z=_;for(let H=0,J=P.length;H<J;H++){let X=P[H],Q=x(X,U),pe=_%w,Me=pe%Q.boundary,Je=pe+Me;_+=Me,Je!==0&&w-Je<Q.storage&&(_+=w-Je),H===0&&(z=_),_+=Q.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((_-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let y=_%w;return y>0&&(_+=w-y),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var ND=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cr=null;function FD(){return cr===null&&(cr=new fs(ND,16,16,Va,fn),cr.name="DFG_LUT",cr.minFilter=Ft,cr.magFilter=Ft,cr.wrapS=ls,cr.wrapT=ls,cr.generateMipmaps=!1,cr.needsUpdate=!0),cr}var hm=class{constructor(e={}){let{canvas:t=MS(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ri}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Tp,Ep,Sp]),g=new Set([Ri,ks,El,Fo,_p,Mp]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,b=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,L=null,P=null,U=null,z=null;this._outputColorSpace=Mt;let B=0,H=0,J=null,X=-1,Q=null,pe=new We,Me=new We,Je=null,G=new ce(0),ie=0,me=t.width,Ce=t.height,se=1,He=null,ln=null,Ue=new We(0,0,me,Ce),_t=new We(0,0,me,Ce),Gt=!1,at=new nr,zn=new rp,en=!1,ss=!1,Vt=new Se,Ts=new I,Hn=new We,Bi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rs=!1;function as(){return J===null?se:1}let O=i;function os(A,k){return t.getContext(A,k)}let Wt,qt,le,pn,Oe,je,C,E,V,ee,Z,ae,ue,Y,$,oe,we,F,K,te,re,de,ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let k="webgl2";if(O=os(k,A),O===null)throw os(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ne("WebGLRenderer: "+A.message),A}function Be(){Wt=new XI(O),Wt.init(),re=new RD(O,Wt),qt=new FI(O,Wt,e,re),le=new TD(O,Wt),qt.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),P=O.createFramebuffer(),U=O.createFramebuffer(),z=O.createFramebuffer(),pn=new JI(O),Oe=new fD,je=new AD(O,Wt,le,Oe,qt,re,pn),C=new qI(R),E=new K3(O),de=new DI(O,E),V=new jI(O,E,pn,de),ee=new $I(O,V,E,de,pn),F=new YI(O,qt,je),$=new kI(Oe),Z=new hD(R,C,Wt,qt,de,$),ae=new LD(R,Oe),ue=new pD,Y=new yD(Wt),we=new LI(R,C,le,ee,p,c),oe=new ED(R,ee,qt),ge=new DD(O,pn,qt,le),K=new NI(O,Wt,pn),te=new KI(O,Wt,pn),pn.programs=Z.programs,R.capabilities=qt,R.extensions=Wt,R.properties=Oe,R.renderLists=ue,R.shadowMap=oe,R.state=le,R.info=pn}x!==Ri&&(D=new QI(x,t.width,t.height,o,s,r));let ne=new vx(R,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A===void 0||A===se||(se=A,this.setSize(me,Ce,!1))},this.getSize=function(A){return A.set(me,Ce)},this.setSize=function(A,k,j=!0){if(ne.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}me=A,Ce=k,t.width=Math.floor(A*se),t.height=Math.floor(k*se),j===!0&&(t.style.width=A+"px",t.style.height=k+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(me*se,Ce*se).floor()},this.setDrawingBufferSize=function(A,k,j){me=A,Ce=k,se=j,t.width=Math.floor(A*j),t.height=Math.floor(k*j),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(x===Ri){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(pe)},this.getViewport=function(A){return A.copy(Ue)},this.setViewport=function(A,k,j,W){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,k,j,W),le.viewport(pe.copy(Ue).multiplyScalar(as()).round())},this.getScissor=function(A){return A.copy(_t)},this.setScissor=function(A,k,j,W){A.isVector4?_t.set(A.x,A.y,A.z,A.w):_t.set(A,k,j,W),le.scissor(Me.copy(_t).multiplyScalar(as()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(A){le.setScissorTest(Gt=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){ln=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,j=!0){let W=0;if(A){let q=!1;if(J!==null){let he=J.texture.format;q=m.has(he)}if(q){let he=J.texture.type,Ee=g.has(he),fe=we.getClearColor(),ye=we.getClearAlpha(),Le=fe.r,Ge=fe.g,ot=fe.b;Ee?(v[0]=Le,v[1]=Ge,v[2]=ot,v[3]=ye,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Le,M[1]=Ge,M[2]=ot,M[3]=ye,O.clearBufferiv(O.COLOR,0,M))}else W|=O.COLOR_BUFFER_BIT}k&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),D!==null&&D.dispose(),we.dispose(),ue.dispose(),Y.dispose(),je.dispose(),Oe.dispose(),C.dispose(),ee.dispose(),V.dispose(),de.dispose(),ge.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",GM),ne.removeEventListener("sessionend",VM),bo.stop()};function Ze(A){A.preventDefault(),Wu("WebGLRenderer: Context Lost."),N=!0}function Re(){Wu("WebGLRenderer: Context Restored."),N=!1;let A=pn.autoReset,k=oe.enabled,j=oe.autoUpdate,W=oe.needsUpdate,q=oe.type;Be(),pn.autoReset=A,oe.enabled=k,oe.autoUpdate=j,oe.needsUpdate=W,oe.type=q}function be(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){let k=A.target;k.removeEventListener("dispose",et),un(k)}function un(A){As(A),Oe.remove(A)}function As(A){let k=Oe.get(A).programs;k!==void 0&&(k.forEach(function(j){Z.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,j,W,q,he){k===null&&(k=Bi);let Ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,fe=FR(A,k,j,W,q);le.setMaterial(W,Ee);let ye=j.index,Le=1;if(W.wireframe===!0){if(ye=V.getWireframeAttribute(j),ye===void 0)return;Le=2}let Ge=j.drawRange,ot=j.attributes.position,Ae=Ge.start*Le,st=(Ge.start+Ge.count)*Le;he!==null&&(Ae=Math.max(Ae,he.start*Le),st=Math.min(st,(he.start+he.count)*Le)),ye!==null?(Ae=Math.max(Ae,0),st=Math.min(st,ye.count)):ot!=null&&(Ae=Math.max(Ae,0),st=Math.min(st,ot.count));let tn=st-Ae;if(tn<0||tn===1/0)return;de.setup(q,W,fe,j,ye);let Nt,At=K;if(ye!==null&&(Nt=E.get(ye),At=te,At.setIndex(Nt)),q.isMesh)W.wireframe===!0?(le.setLineWidth(W.wireframeLinewidth*as()),At.setMode(O.LINES)):At.setMode(O.TRIANGLES);else if(q.isLine){let $n=W.linewidth;$n===void 0&&($n=1),le.setLineWidth($n*as()),q.isLineSegments?At.setMode(O.LINES):q.isLineLoop?At.setMode(O.LINE_LOOP):At.setMode(O.LINE_STRIP)}else q.isPoints?At.setMode(O.POINTS):q.isSprite&&At.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let $n=q._multiDrawStarts,Te=q._multiDrawCounts,oi=q._multiDrawCount,ft=ye?E.get(ye).bytesPerElement:1,xo=Oe.get(W).currentProgram.getUniforms();for(let Zn=0;Zn<oi;Zn++)xo.setValue(O,"_gl_DrawID",Zn),At.render($n[Zn]/ft,Te[Zn])}else if(q.isInstancedMesh)At.renderInstances(Ae,tn,q.count);else if(j.isInstancedBufferGeometry){let $n=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Te=Math.min(j.instanceCount,$n);At.renderInstances(Ae,tn,Te)}else At.render(Ae,tn)};function HM(A,k,j,W){L!==null&&A.isNodeMaterial&&L.setObject(W,A),en===!0&&$.setState(A,j,!1),A.transparent===!0&&A.side===pt&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,Au(A,k,W),A.side=Ti,A.needsUpdate=!0,Au(A,k,W),A.side=pt):Au(A,k,W)}this.compile=function(A,k,j=null){j===null&&(j=A),L!==null&&L.renderStart(A,k,j),y=Y.get(j),y.init(k),S.push(y),j.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),A!==j&&A.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),ss=this.localClippingEnabled,en=$.init(this.clippingPlanes,ss),en===!0&&$.setGlobalState(this.clippingPlanes,k),L!==null&&oe.render(y.state.shadowsArray,j,k);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let he=q.material;if(he)if(Array.isArray(he))for(let Ee=0;Ee<he.length;Ee++){let fe=he[Ee];HM(fe,j,k,q),W.add(fe)}else HM(he,j,k,q),W.add(he)}),y=S.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(A,k,j=null){let W=this.compile(A,k,j);return new Promise(q=>{function he(){if(W.forEach(function(Ee){let ye=Oe.get(Ee).currentProgram;(ye===void 0||ye.isReady())&&W.delete(Ee)}),W.size===0){q(A);return}setTimeout(he,10)}Wt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let V0=null;function DR(A){V0&&V0(A)}function GM(){bo.stop()}function VM(){bo.start()}let bo=new $S;bo.setAnimationLoop(DR),typeof self<"u"&&bo.setContext(self),this.setAnimationLoop=function(A){V0=A,ne.setAnimationLoop(A),A===null?bo.stop():bo.start()},ne.addEventListener("sessionstart",GM),ne.addEventListener("sessionend",VM),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(A,k);let j=ne.enabled===!0&&ne.isPresenting===!0,W=D!==null&&(J===null||j)&&D.begin(R,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(k),k=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,J),y=Y.get(A,S.length),y.init(k),y.state.textureUnits=je.getTextureUnits(),S.push(y),Vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?zn.setFromArrayCamera(k):at.setFromProjectionMatrix(Vt,us,k.reversedDepth),ss=this.localClippingEnabled,en=$.init(this.clippingPlanes,ss),w=ue.get(A,b.length),w.init(),b.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&W0(Ee,k,-1/0,R.sortObjects)}W0(A,k,0,R.sortObjects),w.finish(),L!==null&&L.updateLights(y.state.lightsArray),R.sortObjects===!0&&w.sort(He,ln),rs=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,rs&&we.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),en===!0&&$.beginShadows();let q=y.state.shadowsArray;if(oe.render(q,A,k),en===!0&&$.endShadows(),(W&&D.hasRenderPass())===!1){let Ee=w.opaque,fe=w.transmissive;if(y.setupLights(),k.isArrayCamera){let ye=k.cameras;if(fe.length>0)for(let Le=0,Ge=ye.length;Le<Ge;Le++){let ot=ye[Le];qM(Ee,fe,A,ot)}rs&&we.render(A);for(let Le=0,Ge=ye.length;Le<Ge;Le++){let ot=ye[Le];WM(w,A,ot,ot.viewport)}}else fe.length>0&&qM(Ee,fe,A,k),rs&&we.render(A),WM(w,A,k)}J!==null&&H===0&&(je.updateMultisampleRenderTarget(J),je.updateRenderTargetMipmap(J)),W&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),de.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(y=S[S.length-1],je.setTextureUnits(y.state.textureUnits),en===!0&&$.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,L!==null&&L.renderEnd()};function W0(A,k,j,W){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Ee=k.isArrayCamera?zn:at;if(!A.frustumCulled||A.intersectsFrustum(Ee)){W&&Hn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Vt);let fe=ee.update(A),ye=A.material;ye.visible&&w.push(A,fe,ye,j,Hn.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Ee=k.isArrayCamera?zn:at;if(!A.frustumCulled||A.intersectsFrustum(Ee)){let fe=ee.update(A),ye=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Hn.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Hn.copy(fe.boundingSphere.center)),Hn.applyMatrix4(A.matrixWorld).applyMatrix4(Vt)),Array.isArray(ye)){let Le=fe.groups;for(let Ge=0,ot=Le.length;Ge<ot;Ge++){let Ae=Le[Ge],st=ye[Ae.materialIndex];st&&st.visible&&w.push(A,fe,st,j,Hn.z,Ae,k)}}else ye.visible&&w.push(A,fe,ye,j,Hn.z,null,k)}}}let he=A.children;for(let Ee=0,fe=he.length;Ee<fe;Ee++)W0(he[Ee],k,j,W)}function WM(A,k,j,W){let{opaque:q,transmissive:he,transparent:Ee}=A;y.setupLightsView(j),en===!0&&$.setGlobalState(R.clippingPlanes,j),W&&le.viewport(pe.copy(W)),q.length>0&&hd(q,k,j),he.length>0&&hd(he,k,j),Ee.length>0&&hd(Ee,k,j),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function qM(A,k,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let Ae=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new Jt(1,1,{generateMipmaps:!0,type:Ae?fn:Ri,minFilter:ms,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let he=y.state.transmissionRenderTarget[W.id],Ee=W.viewport||pe;he.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),ye=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(G),ie=R.getClearAlpha(),ie<1&&R.setClearColor(16777215,.5),R.clear(),rs&&we.render(j);let Ge=R.toneMapping;R.toneMapping=Ai;let ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),en===!0&&$.setGlobalState(R.clippingPlanes,W),hd(A,j,W),je.updateMultisampleRenderTarget(he),je.updateRenderTargetMipmap(he),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let st=0,tn=k.length;st<tn;st++){let Nt=k[st],{object:At,geometry:$n,material:Te,group:oi}=Nt;if(Te.side===pt&&At.layers.test(W.layers)){let ft=Te.side;Te.side=gn,Te.needsUpdate=!0,XM(At,j,W,$n,Te,oi),Te.side=ft,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(je.updateMultisampleRenderTarget(he),je.updateRenderTargetMipmap(he))}R.setRenderTarget(fe,ye,Le),R.setClearColor(G,ie),ot!==void 0&&(W.viewport=ot),R.toneMapping=Ge}function hd(A,k,j){let W=k.isScene===!0?k.overrideMaterial:null;for(let q=0,he=A.length;q<he;q++){let Ee=A[q],{object:fe,geometry:ye,group:Le}=Ee,Ge=Ee.material;Ge.allowOverride===!0&&W!==null&&(Ge=W),fe.layers.test(j.layers)&&XM(fe,k,j,ye,Ge,Le)}}function XM(A,k,j,W,q,he){L!==null&&q.isNodeMaterial&&L.setObject(A,q),A.onBeforeRender(R,k,j,W,q,he),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,k,j,W,A,he),q.transparent===!0&&q.side===pt&&q.forceSinglePass===!1?(q.side=gn,q.needsUpdate=!0,R.renderBufferDirect(j,k,W,q,A,he),q.side=Ti,q.needsUpdate=!0,R.renderBufferDirect(j,k,W,q,A,he),q.side=pt):R.renderBufferDirect(j,k,W,q,A,he),A.onAfterRender(R,k,j,W,q,he)}function jM(A){let k=0;for(let j of A)j.texture!==null&&k++;return k}function Au(A,k,j){k.isScene!==!0&&(k=Bi);let W=Oe.get(A),q=y.state.lights,he=y.state.shadowsArray,Ee=q.state.version,fe=Z.getParameters(A,q.state,he,k,j,y.state.lightProbeGridArray),ye=Z.getProgramCacheKey(fe),Le=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let Ge=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,Ge),W.envMapRotation=W.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",et),Le=new Map,W.programs=Le,W.programVariants=new Map);let ot=Le.get(ye);if(ot!==void 0){if(W.currentProgram===ot&&W.lightsStateVersion===Ee)return JM(A,fe),ot}else fe.uniforms=Z.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,j,fe),A.onBeforeCompile(fe,R),ot=Z.acquireProgram(fe,ye),Le.set(ye,ot),W.uniforms=fe.uniforms;let Ae=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ae.clippingPlanes=$.uniform),JM(A,fe),W.needsLights=UR(A),W.lightsStateVersion=Ee,W.needsLights&&(Ae.ambientLightColor.value=q.state.ambient,Ae.sunLights.value=q.state.sun,Ae.sunLightShadows.value=q.state.sunShadow,Ae.directionalLights.value=q.state.directional,Ae.directionalLightShadows.value=q.state.directionalShadow,Ae.spotLights.value=q.state.spot,Ae.spotLightShadows.value=q.state.spotShadow,Ae.rectAreaLights.value=q.state.rectArea,Ae.ltc_1.value=q.state.rectAreaLTC1,Ae.ltc_2.value=q.state.rectAreaLTC2,Ae.pointLights.value=q.state.point,Ae.pointLightShadows.value=q.state.pointShadow,Ae.hemisphereLights.value=q.state.hemi,Ae.sunShadowMatrix.value=q.state.sunShadowMatrix,Ae.sunShadowCascade.value=q.state.sunShadowCascade,Ae.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ae.spotLightMatrix.value=q.state.spotLightMatrix,Ae.spotLightMap.value=q.state.spotLightMap,Ae.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=jM(y.state.lightProbeGridArray),W.currentProgram=ot,W.uniformsList=null,ot}function NR(A,k,j,W,q){let he=Oe.get(A),Ee=he.currentProgram.id+","+W+","+q,fe=he.programVariants.get(Ee);return fe===void 0?(fe=Au(A,k,j),he.programVariants.set(Ee,fe)):(he.currentProgram=fe,he.uniformsList=null,he.outputColorSpace=W,he.toneMapping=q),fe}function KM(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Al.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function JM(A,k){let j=Oe.get(A);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function FR(A,k,j,W,q){k.isScene!==!0&&(k=Bi),je.resetTextureUnits();let he=k.fog,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,fe=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:tt.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=C.get(W.envMap||Ee,ye),Ge=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ot=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,tn=!!j.morphAttributes.color,Nt=Ai;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,$n=At!==void 0?At.length:0,Te=Oe.get(W),oi=y.state.lights;if(en===!0&&(ss===!0||A!==Q)){let Bt=A===Q&&W.id===X;$.setState(W,A,Bt)}let ft=!1,xo=!1;W.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==oi.state.version||q.isBatchedMesh&&Te.batching===!1||!q.isBatchedMesh&&Te.batching===!0||q.isBatchedMesh&&Te.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Te.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Te.instancing===!1||!q.isInstancedMesh&&Te.instancing===!0||q.isSkinnedMesh&&Te.skinning===!1||!q.isSkinnedMesh&&Te.skinning===!0||q.isInstancedMesh&&Te.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Te.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Te.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Te.instancingMorph===!1&&q.morphTexture!==null||Te.envMap!==Le||W.fog===!0&&Te.fog!==he||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==$.numPlanes||Te.numIntersection!==$.numIntersection)||Te.vertexAlphas!==Ge||Te.vertexTangents!==ot||Te.morphTargets!==Ae||Te.morphNormals!==st||Te.morphColors!==tn||Te.morphTargetsCount!==$n||Te.numLightProbeGrids!==jM(y.state.lightProbeGridArray)?ft=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==Nt)&&(xo=!0):(ft=!0,Te.__version=W.version);let Zn=Te.currentProgram;(ft===!0||xo===!0)&&(Zn=xo===!0?NR(W,k,q,fe,Nt):Au(W,k,q),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Zn,Te));let fd=!1,Ia=!1,vo=!1,lt=Zn.getUniforms(),In=Te.uniforms;if(le.useProgram(Zn.program)&&(fd=!0,Ia=!0,vo=!0),W.id!==X&&(X=W.id,Ia=!0),fd||Q!==A){le.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),lt.setValue(O,"projectionMatrix",A.projectionMatrix),lt.setValue(O,"viewMatrix",A.matrixWorldInverse);let mn=lt.map.cameraPosition;mn!==void 0&&mn.setValue(O,Ts.setFromMatrixPosition(A.matrixWorld)),qt.logarithmicDepthBuffer&&lt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&lt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,Ia=!0,vo=!0)}if(Te.needsLights&&(oi.state.sunShadowMap.length>0&&lt.setValue(O,"sunShadowMap",oi.state.sunShadowMap,je),oi.state.directionalShadowMap.length>0&&lt.setValue(O,"directionalShadowMap",oi.state.directionalShadowMap,je),oi.state.spotShadowMap.length>0&&lt.setValue(O,"spotShadowMap",oi.state.spotShadowMap,je),oi.state.pointShadowMap.length>0&&lt.setValue(O,"pointShadowMap",oi.state.pointShadowMap,je)),q.isSkinnedMesh){lt.setOptional(O,q,"bindMatrix"),lt.setOptional(O,q,"bindMatrixInverse");let Bt=q.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),lt.setValue(O,"boneTexture",Bt.boneTexture,je))}q.isBatchedMesh&&(lt.setOptional(O,q,"batchingTexture"),lt.setValue(O,"batchingTexture",q._matricesTexture,je),lt.setOptional(O,q,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",q._indirectTexture,je),lt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&lt.setValue(O,"batchingColorTexture",q._colorsTexture,je));let Rs=j.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&F.update(q,j,Zn),(Ia||Te.receiveShadow!==q.receiveShadow)&&(Te.receiveShadow=q.receiveShadow,lt.setValue(O,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(In.envMapIntensity.value=k.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=FD()),Ia){if(lt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&kR(In,vo),he&&W.fog===!0&&ae.refreshFogUniforms(In,he),ae.refreshMaterialUniforms(In,W,se,Ce,y.state.transmissionRenderTarget[A.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Bt=_,mn=0;for(let js of y.state.lightProbeGridArray)js.texture!==null&&(Bt.textures[mn]=js.texture,Bt.min[mn]=js.boundingBox.min,Bt.max[mn]=js.boundingBox.max,Bt.resolution[mn]=js.resolution,Bt.intensity[mn]=js.intensity,mn++);for(let js in Bt)Bt[js].length=mn;In.probesSH.value=Bt.textures,In.probesMin.value=Bt.min,In.probesMax.value=Bt.max,In.probesResolution.value=Bt.resolution,In.probesIntensity.value=Bt.intensity}Al.upload(O,KM(Te),In,je)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Al.upload(O,KM(Te),In,je),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&lt.setValue(O,"center",q.center),lt.setValue(O,"modelViewMatrix",q.modelViewMatrix),lt.setValue(O,"normalMatrix",q.normalMatrix),lt.setValue(O,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Bt=W.uniformsGroups;for(let mn=0,js=Bt.length;mn<js;mn++){let $M=Bt[mn];ge.update($M,Zn),ge.bind($M,Zn)}}return Zn}function kR(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function UR(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,k,j){let W=Oe.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=k,Oe.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let j=Oe.get(A);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,j=0){J=A,B=k,H=j;let W=null,q=!1,he=!1;if(A){let fe=Oe.get(A);if(fe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(O.FRAMEBUFFER,fe.__webglFramebuffer),pe.copy(A.viewport),Me.copy(A.scissor),Je=A.scissorTest,le.viewport(pe),le.scissor(Me),le.setScissorTest(Je),X=-1;return}else if(fe.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(fe.__hasExternalTextures)je.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(fe.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let ye=A.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(he=!0);let Le=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[k])?W=Le[k][j]:W=Le[k],q=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?W=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[j]:W=Le,pe.copy(A.viewport),Me.copy(A.scissor),Je=A.scissorTest}else pe.copy(Ue).multiplyScalar(se).round(),Me.copy(_t).multiplyScalar(se).round(),Je=Gt;if(j!==0&&(W=P),le.bindFramebuffer(O.FRAMEBUFFER,W)&&le.drawBuffers(A,W),le.viewport(pe),le.scissor(Me),le.setScissorTest(Je),q){let fe=Oe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,j)}else if(he){let fe=k;for(let ye=0;ye<A.textures.length;ye++){let Le=Oe.get(A.textures[ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ye,Le.__webglTexture,j,fe)}}else if(A!==null&&j!==0){let fe=Oe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,j)}X=-1};function YM(A){let k=Oe.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=qt.textureFormatReadable(A.format),k.__typeReadable=qt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,j,W,q,he,Ee,fe=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),Array.isArray(ye)&&(ye=ye[0]),ye){let Le=le.getBoundFramebuffer(O.READ_FRAMEBUFFER);le.bindFramebuffer(O.READ_FRAMEBUFFER,ye);try{let Ge=A.textures[fe],ot=Ge.format,Ae=Ge.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let st=YM(Ge);if(st.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-W&&j>=0&&j<=A.height-q&&O.readPixels(k,j,W,q,re.convert(ot),re.convert(Ae),he)}finally{le.bindFramebuffer(O.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,k,j,W,q,he,Ee,fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),Array.isArray(ye)&&(ye=ye[0]),ye)if(k>=0&&k<=A.width-W&&j>=0&&j<=A.height-q){let Le=le.getBoundFramebuffer(O.READ_FRAMEBUFFER);le.bindFramebuffer(O.READ_FRAMEBUFFER,ye);let Ge=A.textures[fe],ot=Ge.format,Ae=Ge.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let st=YM(Ge);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,tn),O.bufferData(O.PIXEL_PACK_BUFFER,he.byteLength,O.STREAM_READ),O.readPixels(k,j,W,q,re.convert(ot),re.convert(Ae),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(O.READ_FRAMEBUFFER,Le);let Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await SS(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,tn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,he),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(tn),O.deleteSync(Nt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,j=0){let W=Math.pow(2,-j),q=Math.floor(A.image.width*W),he=Math.floor(A.image.height*W),Ee=k!==null?k.x:0,fe=k!==null?k.y:0;je.setTexture2D(A,0),le.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Ee,fe,q,he),le.unbindTexture()},this.copyTextureToTexture=function(A,k,j=null,W=null,q=0,he=0){let Ee,fe,ye,Le,Ge,ot,Ae,st,tn,Nt=A.isCompressedTexture?A.mipmaps[he]:A.image;if(j!==null)Ee=j.max.x-j.min.x,fe=j.max.y-j.min.y,ye=j.isBox3?j.max.z-j.min.z:1,Le=j.min.x,Ge=j.min.y,ot=j.isBox3?j.min.z:0;else{let lt=Math.pow(2,-q);Ee=Math.floor(A.width*lt),fe=Math.floor(A.height*lt),A.isDataArrayTexture?ye=Nt.depth:A.isData3DTexture?ye=Math.floor(Nt.depth*lt):ye=1,Le=0,Ge=0,ot=0}W!==null?(Ae=W.x,st=W.y,tn=W.z):(Ae=0,st=0,tn=0);let At=re.convert(k.format),$n=re.convert(k.type),Te;k.isData3DTexture?(je.setTexture3D(k,0),Te=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(je.setTexture2DArray(k,0),Te=O.TEXTURE_2D_ARRAY):(je.setTexture2D(k,0),Te=O.TEXTURE_2D),le.activeTexture(O.TEXTURE0),le.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),le.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),le.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let oi=le.getParameter(O.UNPACK_ROW_LENGTH),ft=le.getParameter(O.UNPACK_IMAGE_HEIGHT),xo=le.getParameter(O.UNPACK_SKIP_PIXELS),Zn=le.getParameter(O.UNPACK_SKIP_ROWS),fd=le.getParameter(O.UNPACK_SKIP_IMAGES);le.pixelStorei(O.UNPACK_ROW_LENGTH,Nt.width),le.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt.height),le.pixelStorei(O.UNPACK_SKIP_PIXELS,Le),le.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),le.pixelStorei(O.UNPACK_SKIP_IMAGES,ot);let Ia=A.isDataArrayTexture||A.isData3DTexture,vo=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let lt=Oe.get(A),In=Oe.get(k),Rs=Oe.get(lt.__renderTarget),Bt=Oe.get(In.__renderTarget);le.bindFramebuffer(O.READ_FRAMEBUFFER,Rs.__webglFramebuffer),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let mn=0;mn<ye;mn++)Ia&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,q,ot+mn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(k).__webglTexture,he,tn+mn)),O.blitFramebuffer(Le,Ge,Le+Ee,Ge+fe,Ae,st,Ae+Ee,st+fe,O.DEPTH_BUFFER_BIT,O.NEAREST);le.bindFramebuffer(O.READ_FRAMEBUFFER,null),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Oe.has(A)){let lt=Oe.get(A),In=Oe.get(k);le.bindFramebuffer(O.READ_FRAMEBUFFER,U),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Rs=0;Rs<ye;Rs++)Ia?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,q,ot+Rs):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,q),vo?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,In.__webglTexture,he,tn+Rs):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,In.__webglTexture,he),q!==0?O.blitFramebuffer(Le,Ge,Le+Ee,Ge+fe,Ae,st,Ae+Ee,st+fe,O.COLOR_BUFFER_BIT,O.NEAREST):vo?O.copyTexSubImage3D(Te,he,Ae,st,tn+Rs,Le,Ge,Ee,fe):O.copyTexSubImage2D(Te,he,Ae,st,Le,Ge,Ee,fe);le.bindFramebuffer(O.READ_FRAMEBUFFER,null),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else vo?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Te,he,Ae,st,tn,Ee,fe,ye,At,$n,Nt.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,he,Ae,st,tn,Nt.width,Nt.height,ye,At,Nt.data):O.texSubImage3D(Te,he,Ae,st,tn,Ee,fe,ye,At,$n,Nt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,he,Ae,st,Ee,fe,At,$n,Nt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,he,Ae,st,Nt.width,Nt.height,At,Nt.data):O.texSubImage2D(O.TEXTURE_2D,he,Ae,st,Ee,fe,At,$n,Nt);le.pixelStorei(O.UNPACK_ROW_LENGTH,oi),le.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),le.pixelStorei(O.UNPACK_SKIP_PIXELS,xo),le.pixelStorei(O.UNPACK_SKIP_ROWS,Zn),le.pixelStorei(O.UNPACK_SKIP_IMAGES,fd),he===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),le.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){B=0,H=0,J=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var kD=new Float64Array(1),O4=new Int32Array(kD.buffer);function yx(n,e){if(e===$b)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Tl||e===yh){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Tl)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function cE(n){let e=new Map,t=new Map,i=n.clone();return lE(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function lE(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)lE(n.children[i],e.children[i],t)}var pm=class extends rr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ax(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new Ox(t)}),this.register(function(t){return new Bx(t)}),this.register(function(t){return new zx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new Nx(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new Fx(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Sx(t)}),this.register(function(t){return new mm(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new mm(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hx(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Jr.extractUrlBase(e);a=Jr.resolveURL(l,this.path)}else a=Jr.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new gl(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pE){try{a[nt.KHR_BINARY_GLTF]=new Gx(e)}catch(h){s&&s(h);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Jx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:a[h]=new Ex;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Vx(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[h]=new Wx;break;case nt.KHR_MESH_QUANTIZATION:a[h]=new qx;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function UD(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Zt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sx=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],li);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Fs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new oh(u),l.distance=h;break;case"spot":l=new ah(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),lr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Ex=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,i){let s=[];e.color=new ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],li),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(s)}},Tx=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Ax=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(r,r)}return Promise.all(s)}},Rx=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Cx=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Px=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Ix=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],li)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Mt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Lx=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Dx=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(r[0],r[1],r[2],li),Promise.all(s)}},Nx=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Fx=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(r[0],r[1],r[2],li),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Mt)),Promise.all(s)}},kx=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Ux=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Zt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Ox=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Bx=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},zx=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},mm=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Hx=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==gs.TRIANGLES&&l.mode!==gs.TRIANGLE_STRIP&&l.mode!==gs.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let p of h){let x=new Se,m=new I,g=new Xt,v=new I(1,1,1),M=new Co(p.geometry,p.material,f);for(let w=0;w<f;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,w),c.SCALE&&v.fromBufferAttribute(c.SCALE,w),M.setMatrixAt(w,x.compose(m,g,v));let _=null;for(let w in c)if(w==="_COLOR_0"){let y=c[w];M.instanceColor=new ds(y.array,y.itemSize,y.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let b=M.geometry;_=new ct,_.name=b.name;for(let S in b.attributes)_.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)_.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)_.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),M.geometry=_}let y=c[w];_.setAttribute(w,new ds(y.array,y.itemSize,y.normalized))}Yt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},pE="glTF",Ah=12,uE={JSON:1313821514,BIN:5130562},Gx=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ah),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pE)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ah,r=new DataView(e,Ah),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===uE.JSON){let l=new Uint8Array(e,Ah+a,o);this.content=i.decode(l)}else if(c===uE.BIN){let l=Ah+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vx=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=jx[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=jx[u]||u.toLowerCase();if(a[u]!==void 0){let f=i.accessors[e.attributes[u]],d=Il[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}h(d)},o,l,li,f)})})}},Wx=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qx=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},gm=class extends sr{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,p=e*l,x=p-l,m=-2*d+3*f,g=d-f,v=1-m,M=g-f+h;for(let _=0;_!==o;_++){let w=a[x+_+o],y=a[x+_+c]*u,b=a[p+_+o],S=a[p+_]*u;r[_]=v*w+M*y+m*b+g*S}return r}},OD=new Xt,Xx=class extends gm{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return OD.fromArray(r).normalize().toArray(r),r}},gs={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Il={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hE={9728:dt,9729:Ft,9984:Sl,9985:vp,9986:dh,9987:ms},fE={33071:ls,33648:il,10497:$s},_x={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jx={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wa={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},BD={CUBICSPLINE:void 0,LINEAR:To,STEP:Eo},Mx={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zD(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Dn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti})),n.DefaultMaterial}function Uo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function lr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function HD(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function GD(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function VD(n){let e,t=n.extensions&&n.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wx(t.attributes):e=n.indices+":"+wx(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+wx(n.targets[i]);return e}function wx(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Kx(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function WD(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var qD=new Se,Jx=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new UD,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new sh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ch(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gl(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Uo(r,o,s),lr(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Jr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=_x[s.type],o=Il[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ye(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=_x[s.type],l=Il[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==h){let g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=t.cache.get(v);M||(x=new l(o,g*d,s.count*d/u),M=new Ro(x,d/u),t.cache.add(v,M)),m=new Ba(M,c,f%d/u,p)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),m=new Ye(x,c,p);if(s.sparse!==void 0){let g=_x.SCALAR,v=Il[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new v(a[1],M,s.sparse.count*g),y=new l(a[2],_,s.sparse.count*c);o!==null&&(m=new Ye(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,S=w.length;b<S;b++){let D=w[b];if(m.setX(D,y[b*c]),c>=2&&m.setY(D,y[b*c+1]),c>=3&&m.setZ(D,y[b*c+2]),c>=4&&m.setW(D,y[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=hE[f.magFilter]||Ft,u.minFilter=hE[f.minFilter]||ms,u.wrapS=fE[f.wrapS]||$s,u.wrapT=fE[f.wrapT]||$s,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==dt&&u.minFilter!==Ft,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new zt(m);g.needsUpdate=!0,d(g)}),t.load(Jr.resolveURL(f,r.path),x,void 0,p)})})}let h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),lr(f,a),f.userData.mimeType=a.mimeType||WD(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new dl,ui.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new fl,ui.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Dn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let h=s[nt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ce(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],li),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Mt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=pt);let u=r.alphaMode||Mx.OPAQUE;if(u===Mx.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Mx.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==$t&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==$t&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==$t){let h=r.emissiveFactor;o.emissive=new ce().setRGB(h[0],h[1],h[2],li)}return r.emissiveTexture!==void 0&&a!==$t&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),lr(h,r),t.associations.set(h,{materials:e}),r.extensions&&Uo(s,h,r),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return dE(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=VD(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=dE(new ct,l,t),l.mode===gs.TRIANGLE_STRIP?f=f.then(d=>yx(d,yh)):l.mode===gs.TRIANGLE_FAN&&(f=f.then(d=>yx(d,Tl))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?zD(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=a[d],g,v=l[d];if(m.mode===gs.TRIANGLES||m.mode===gs.TRIANGLE_STRIP||m.mode===gs.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&_?new zr(x,v):new Ke(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===gs.LINES)g=new Ku(x,v);else if(m.mode===gs.LINE_STRIP)g=new Po(x,v);else if(m.mode===gs.LINE_LOOP)g=new Ju(x,v);else if(m.mode===gs.POINTS)g=new ps(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&GD(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),lr(g,r),m.extensions&&Uo(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Uo(s,h[0],r),h[0];let f=new rt;r.extensions&&Uo(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new nn(rm.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),lr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Se;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Hr(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let M=0,_=f.length;M<_;M++){let w=f[M],y=d[M],b=p[M],S=x[M],D=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=i._createAnimationTracks(w,y,b,S,D);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let v=new ih(r,void 0,g);return lr(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,qD)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new I().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Ds:l.length>1?u=new rt:l.length===1?u=l[0]:u=new Yt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),lr(u,r),r.extensions&&Uo(i,u,r),r.matrix!==void 0){let h=new Se;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new rt;i.name&&(r.name=s.createUniqueName(i.name)),lr(r,i),i.extensions&&Uo(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(cE(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof ui||f instanceof zt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Wa[r.path]===Wa.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Wa[r.path]){case Wa.weights:u=Xr;break;case Wa.rotation:u=jr;break;case Wa.translation:case Wa.scale:u=za;break;default:i.itemSize===1?u=Xr:u=za;break}let h=s.interpolation!==void 0?BD[s.interpolation]:To,f=this._getArrayFromAccessor(i);for(let d=0,p=c.length;d<p;d++){let x=new u(c[d]+"."+Wa[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Kx(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof jr?Xx:gm;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function XD(n,e,t){let i=e.attributes,s=new sn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let u=Kx(Il[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Kx(Il[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new kt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function dE(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=jx[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return tt.workingColorSpace!==li&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),lr(n,e),XD(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?HD(n,e.targets,t):n})}var mE=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),M=0;M<g.length;++M){var _=g.charCodeAt(M);v[M]=_>96?_-97:_>64?_-39:_+4}for(var w=0,M=0;M<g.length;++M)v[w++]=v[M]<60?i[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,w)}function c(g,v,M,_,w,y,b){var S=g.exports.sbrk,D=_+3&-4,R=S(D*w),N=S(y.length),L=new Uint8Array(g.exports.memory.buffer);L.set(y,N);var P=v(R,_,w,N,y.length);if(P==0&&b&&b(R,D,w),M.set(L.subarray(R,R+_*w)),S(R-S(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(M){var _=M.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(M),w=h.length;w<g;++w)h[w]=d(_);for(var w=g;w<h.length;++w)h[w].object.postMessage({});h.length=g,URL.revokeObjectURL(_)}function x(g,v,M,_,w){for(var y=h[0],b=1;b<h.length;++b)h[b].pending<y.pending&&(y=h[b]);return new Promise(function(S,D){var R=new Uint8Array(M),N=++f;y.pending+=g,y.requests[N]={resolve:S,reject:D},y.object.postMessage({id:N,count:g,size:v,source:R,mode:_,filter:w},[R.buffer])})}function m(g){var v=g.data;self.ready.then(function(M){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);c(M,M.exports[v.mode],_,v.count,v.size,v.source,M.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,M,_,w){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,M,_,r.exports[l[w]])},decodeIndexBuffer:function(g,v,M,_){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,M,_)},decodeIndexSequence:function(g,v,M,_){c(r,r.exports.meshopt_decodeIndexSequence,g,v,M,_)},decodeGltfBuffer:function(g,v,M,_,w,y){c(r,r.exports[u[w]],g,v,M,_,r.exports[l[y]])},decodeGltfBufferAsync:function(g,v,M,_,w){return h.length>0?x(g,v,M,u[_],l[w]):a.then(function(){var y=new Uint8Array(g*v);return c(r,r.exports[u[_]],y,g,v,M,r.exports[l[w]]),y})}}})();var Oo=class{constructor(e=new I(0,0,0),t=new I(0,1,0),i=1){this.start=e,this.end=t,this.radius=i}clone(){return new this.constructor().copy(this)}set(e,t,i){return this.start.copy(e),this.end.copy(t),this.radius=i,this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this.radius=e.radius,this}getCenter(e){return e.copy(this.end).add(this.start).multiplyScalar(.5)}translate(e){return this.start.add(e),this.end.add(e),this}intersectsBox(e){return Yx(this.start.x,this.start.y,this.end.x,this.end.y,e.min.x,e.max.x,e.min.y,e.max.y,this.radius)&&Yx(this.start.x,this.start.z,this.end.x,this.end.z,e.min.x,e.max.x,e.min.z,e.max.z,this.radius)&&Yx(this.start.y,this.start.z,this.end.y,this.end.z,e.min.y,e.max.y,e.min.z,e.max.z,this.radius)}};function Yx(n,e,t,i,s,r,a,o,c){return(s-n<c||s-t<c)&&(n-r<c||t-r<c)&&(a-e<c||a-i<c)&&(e-o<c||i-o<c)}var Us=new I,Rh=new I,bm=new I,Ch=new I,di=new Gn,$x=new yl,jD=new yl,xm=new sn,vm=new kt,Ph=new Oo,gE=new I,KD=new I,JD=new I,YD=new I,bE=1e-10;function $D(n,e,t=null,i=null){let s=KD.copy(n.end).sub(n.start),r=JD.copy(e.end).sub(e.start),a=YD.copy(e.start).sub(n.start),o=s.dot(r),c=s.dot(s),l=r.dot(r),u=r.dot(a),h=s.dot(a),f,d,p=c*l-o*o;if(Math.abs(p)<bE){let x=-u/l,m=(o-u)/l;f=Math.abs(x-.5)<Math.abs(m-.5)?0:1}else f=(h*l-u*o)/p;f=Math.max(0,Math.min(1,f)),d=(f*o-u)/l,(d<0||d>1)&&(d=Math.max(0,Math.min(1,d)),c>bE&&(f=Math.max(0,Math.min(1,(d*o+h)/c)))),t&&t.copy(s).multiplyScalar(f).add(n.start),i&&i.copy(r).multiplyScalar(d).add(e.start)}var ym=class n{constructor(e){this.box=e,this.bounds=new sn,this.layers=new Ua,this.trianglesPerLeaf=8,this.maxLevel=16,this.subTrees=[],this.triangles=[]}addTriangle(e){return this.bounds.min.x=Math.min(this.bounds.min.x,e.a.x,e.b.x,e.c.x),this.bounds.min.y=Math.min(this.bounds.min.y,e.a.y,e.b.y,e.c.y),this.bounds.min.z=Math.min(this.bounds.min.z,e.a.z,e.b.z,e.c.z),this.bounds.max.x=Math.max(this.bounds.max.x,e.a.x,e.b.x,e.c.x),this.bounds.max.y=Math.max(this.bounds.max.y,e.a.y,e.b.y,e.c.y),this.bounds.max.z=Math.max(this.bounds.max.z,e.a.z,e.b.z,e.c.z),this.triangles.push(e),this}calcBox(){return this.box=this.bounds.clone(),this.box.min.x-=.01,this.box.min.y-=.01,this.box.min.z-=.01,this}split(e){if(!this.box)return;let t=[],i=Rh.copy(this.box.max).sub(this.box.min).multiplyScalar(.5);for(let r=0;r<2;r++)for(let a=0;a<2;a++)for(let o=0;o<2;o++){let c=new sn,l=Us.set(r,a,o);c.min.copy(this.box.min).add(l.multiply(i)),c.max.copy(c.min).add(i);let u=new n(c);u.trianglesPerLeaf=this.trianglesPerLeaf,u.maxLevel=this.maxLevel,t.push(u)}let s;for(;s=this.triangles.pop();)for(let r=0;r<t.length;r++)t[r].box.intersectsTriangle(s)&&t[r].triangles.push(s);for(let r=0;r<t.length;r++){let a=t[r].triangles.length;a>this.trianglesPerLeaf&&e<this.maxLevel&&t[r].split(e+1),a!==0&&this.subTrees.push(t[r])}return this}build(){return this.calcBox(),this.split(0),this}getRayTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getRayTriangles(e,t)}}triangleCapsuleIntersect(e,t){t.getPlane(di);let i=di.distanceToPoint(e.start)-e.radius,s=di.distanceToPoint(e.end)-e.radius;if(i>0&&s>0||i<-e.radius&&s<-e.radius)return!1;let r=Math.abs(i/(Math.abs(i)+Math.abs(s))),a=Us.copy(e.start).lerp(e.end,r);if(t.containsPoint(a))return{normal:di.normal.clone(),point:a.clone(),depth:Math.abs(Math.min(i,s))};let o=e.radius*e.radius,c=$x.set(e.start,e.end),l=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let u=0;u<l.length;u++){let h=jD.set(l[u][0],l[u][1]);if($D(c,h,bm,Ch),bm.distanceToSquared(Ch)<o)return{normal:bm.clone().sub(Ch).normalize(),point:Ch.clone(),depth:e.radius-bm.distanceTo(Ch)}}return!1}triangleBoxIntersect(e,t){if(Math.max(t.a.x,t.b.x,t.c.x)<e.min.x||Math.min(t.a.x,t.b.x,t.c.x)>e.max.x||Math.max(t.a.y,t.b.y,t.c.y)<e.min.y||Math.min(t.a.y,t.b.y,t.c.y)>e.max.y||Math.max(t.a.z,t.b.z,t.c.z)<e.min.z||Math.min(t.a.z,t.b.z,t.c.z)>e.max.z||!e.intersectsTriangle(t))return!1;t.getPlane(di),Us.x=di.normal.x>0?e.min.x:e.max.x,Us.y=di.normal.y>0?e.min.y:e.max.y,Us.z=di.normal.z>0?e.min.z:e.max.z;let i=di.distanceToPoint(Us),s={depth:-i,normal:di.normal.clone(),point:Us.clone()};return s.point.addScaledVector(s.normal,-i),s}triangleSphereIntersect(e,t){if(t.getPlane(di),!e.intersectsPlane(di))return!1;let i=e.radius*e.radius,s=di.projectPoint(e.center,Us);if(t.containsPoint(e.center))return{normal:di.normal.clone(),point:s.clone(),depth:Math.abs(di.distanceToSphere(e))};let r=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let a=0;a<r.length;a++){$x.set(r[a][0],r[a][1]),$x.closestPointToPoint(s,!0,Rh);let o=Rh.distanceToSquared(e.center);if(o<i)return{normal:e.center.clone().sub(Rh).normalize(),point:Rh.clone(),depth:e.radius-Math.sqrt(o)}}return!1}getSphereTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getSphereTriangles(e,t)}}getBoxTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getBoxTriangles(e,t)}}getCapsuleTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getCapsuleTriangles(e,t)}}boxIntersect(e){xm.copy(e);let t=[],i,s=!1;this.getBoxTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleBoxIntersect(xm,t[r]))&&(s=!0,xm.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=xm.getCenter(gE).sub(e.getCenter(Us)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}sphereIntersect(e){vm.copy(e);let t=[],i,s=!1;this.getSphereTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleSphereIntersect(vm,t[r]))&&(s=!0,vm.center.add(i.normal.multiplyScalar(i.depth)));if(s){let r=vm.center.clone().sub(e.center),a=r.length();return{normal:r.normalize(),depth:a}}return!1}capsuleIntersect(e){Ph.copy(e);let t=[],i,s=!1;this.getCapsuleTriangles(Ph,t);for(let r=0;r<t.length;r++)(i=this.triangleCapsuleIntersect(Ph,t[r]))&&(s=!0,Ph.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=Ph.getCenter(gE).sub(e.getCenter(Us)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}rayIntersect(e){let t=[],i,s,r=1e100;this.getRayTriangles(e,t);for(let a=0;a<t.length;a++){let o=e.intersectTriangle(t[a].a,t[a].b,t[a].c,!0,Us);if(o){let c=o.sub(e.origin).length();r>c&&(s=o.clone().add(e.origin),r=c,i=t[a])}}return r<1e100?{distance:r,triangle:i,position:s}:!1}fromGraphNode(e){return e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(t.isMesh===!0&&this.layers.test(t.layers)){let i,s=!1;t.geometry.index!==null?(s=!0,i=t.geometry.toNonIndexed()):i=t.geometry;let r=i.getAttribute("position");for(let a=0;a<r.count;a+=3){let o=new I().fromBufferAttribute(r,a),c=new I().fromBufferAttribute(r,a+1),l=new I().fromBufferAttribute(r,a+2);o.applyMatrix4(t.matrixWorld),c.applyMatrix4(t.matrixWorld),l.applyMatrix4(t.matrixWorld),this.addTriangle(new Oa(o,c,l))}s&&i.dispose()}}),this.build(),this}clear(){return this.box=null,this.bounds.makeEmpty(),this.subTrees.length=0,this.triangles.length=0,this}};var ZD=6,Zx=new tr,xE=new I,_m=class extends ym{build(){let e=this.triangles,t=e.length,i=new Float64Array(t*6),s=this.ids=Uint32Array.from({length:t},(o,c)=>c),r=[];e.forEach(({a:o,b:c,c:l},u)=>{i.set([Math.min(o.x,c.x,l.x),Math.min(o.y,c.y,l.y),Math.min(o.z,c.z,l.z),Math.max(o.x,c.x,l.x),Math.max(o.y,c.y,l.y),Math.max(o.z,c.z,l.z)],u*6)});let a=(o,c)=>{let l=r.length/9,u=[1e9,1e9,1e9,-1e9,-1e9,-1e9],h=[1e9,1e9,1e9,-1e9,-1e9,-1e9];r.push(0,0,0,0,0,0,0,0,0);for(let p=o;p<c;p++){let x=s[p]*6;for(let m=0;m<3;m++){u[m]=Math.min(u[m],i[x+m]),u[m+3]=Math.max(u[m+3],i[x+m+3]);let g=i[x+m]+i[x+m+3];h[m]=Math.min(h[m],g),h[m+3]=Math.max(h[m+3],g)}}let f=o,d=0;if(c-o<=ZD)f=o,d=c-o;else{let p=0;for(let m of[1,2])h[m+3]-h[m]>h[p+3]-h[p]&&(p=m);s.subarray(o,c).sort((m,g)=>i[m*6+p]+i[m*6+p+3]-i[g*6+p]-i[g*6+p+3]||m-g);let x=o+c>>1;f=a(o,x),d=-a(x,c)}return r.splice(l*9,9,...u,f,d,0),l};return t&&a(0,t),this.nodes=Float64Array.from(r),this.boxes=i,this.stack=[],this}getCapsuleTriangles(e,t){let i=this.nodes;if(!i.length)return;let s=e.radius,r=e.start,a=e.end,o=Math.min(r.x,a.x)-s,c=Math.min(r.y,a.y)-s,l=Math.min(r.z,a.z)-s,u=Math.max(r.x,a.x)+s,h=Math.max(r.y,a.y)+s,f=Math.max(r.z,a.z)+s,d=this.boxes,p=this.stack,x=[];for(p.push(0);p.length;){let m=p.pop()*9;if(i[m]>u||i[m+3]<o||i[m+1]>h||i[m+4]<c||i[m+2]>f||i[m+5]<l)continue;let g=i[m+6],v=i[m+7];if(v<0){p.push(g,-v);continue}for(let M=g;M<g+v;M++){let _=this.ids[M],w=_*6;d[w]<=u&&d[w+3]>=o&&d[w+1]<=h&&d[w+4]>=c&&d[w+2]<=f&&d[w+5]>=l&&x.push(_)}}x.sort((m,g)=>m-g);for(let m of x)t.push(this.triangles[m])}blocked(e,t){let i=[];this.getCapsuleTriangles({start:e,end:t,radius:0},i);let s=e.distanceTo(t);return Zx.origin.copy(e),Zx.direction.subVectors(t,e).normalize(),i.some(r=>Zx.intersectTriangle(r.a,r.b,r.c,!1,xE)&&xE.distanceTo(e)<s)}};var qa={};Ln(qa,{decode:()=>Dl,get:()=>xt,image:()=>eN,more:()=>ev,pic:()=>na,standIn:()=>Ih,stream:()=>Mm,unzip:()=>ur});var vE=globalThis.createImageBitmap?.bind(globalThis),Qx=window.FILES||{},ev=n=>{Qx={...Qx,...n}},QD=n=>new Promise(e=>setTimeout(e,n));async function xt(n,e){let t=document.querySelector(`script.pack[data-n="${n}"]`);if(t){let r=atob(t.textContent),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a}let[i,s]=Qx[n];for(let r=0;;r++)try{let a=await fetch(i);if(!a.ok)throw new Error(i+" "+a.status);if(!e||!a.body)return new Uint8Array(await a.arrayBuffer());let o=[],c=a.body.getReader(),l=0;for(;;){let{done:h,value:f}=await c.read();if(h)break;o.push(f),l+=f.length,e(Math.min(1,l/s))}let u=new Uint8Array(l);l=0;for(let h of o)u.set(h,l),l+=h.length;return u}catch(a){if(r===3)throw a;await QD(500*2**r)}}var ur=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function Dl(n){let e=new Blob([n],{type:"image/avif"});if(vE)try{return await vE(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}let t=new Image;t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}return t}var eN=async n=>Dl(await xt(n)),yE=new Map,Ll=null;function tN(){if(!Ll){Ll=document.createElement("canvas"),Ll.width=Ll.height=1;let n=Ll.getContext("2d");n.fillStyle="rgb(128,128,255)",n.fillRect(0,0,1,1)}return Ll}function na(n,e=!1){let t=yE.get(n);return t||(t=new zt(e?tN():void 0),t.name=n,t.flipY=!1,/^(light|night):/.test(n)?(t.channel=1,t.generateMipmaps=!1,t.minFilter=Ft):t.wrapS=t.wrapT=$s,e?t.needsUpdate=!0:t.colorSpace=Mt,yE.set(n,t)),t}var Ih=async(n,e)=>{let t=na(n);t.image=await Dl(e),t.needsUpdate=!0};function nN(n,e,t){e.dispose(),e.image=t,e.needsUpdate=!0,n.initTexture(e),t.close?.()}async function Mm(n,e){let t=[],i=0,s=!0,r=()=>{},a=async()=>{for(;i<e.length;){let l=e[i++];try{t.push([l,await Dl(await xt(l))])}catch(u){console.warn("no picture "+l,u)}r()}},c=(async()=>{let l=performance.now();for(;s||t.length;){if(!t.length){await new Promise(f=>r=f);continue}await new Promise(f=>{let d=setTimeout(f,200);requestAnimationFrame(()=>{clearTimeout(d),f()})});let u=performance.now(),h=Math.max(4,Math.min(60,(u-l)*.1));l=u;do{let[f,d]=t.shift();nN(n,na(f),d)}while(t.length&&performance.now()-u<h)}})();await Promise.all(Array.from({length:6},a)),s=!1,r(),await c}var Lh=class n extends Ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new ce(t.color):new ce(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Gn,h=new I,f=new I,d=new I,p=new Se,x=new I(0,0,-1),m=new We,g=new I,v=new I,M=new We,_=new Se,w=new Jt(r,a,{samples:l,type:fn}),y=new bt({name:c.name!==void 0?c.name:"unspecified",uniforms:am.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});y.uniforms.tDiffuse.value=w.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=_,this.material=y,this.onBeforeRender=function(b,S,D){let R=this.getReflectionCamera(D);if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(D.matrixWorld),p.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),p.extractRotation(D.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(f,x),v.reflect(h).negate(),v.add(f),R.position.copy(g),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(h),R.lookAt(v),R.far=D.far,R.updateMatrixWorld(),R.projectionMatrix.copy(D.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(R.projectionMatrix),_.multiply(R.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let L=R.projectionMatrix;R.isOrthographicCamera?(M.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],M.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],M.z=-D.far,M.w=1):(M.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],M.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],M.z=-1,M.w=(1+L.elements[10])/L.elements[14]),m.multiplyScalar(2/m.dot(M)),L.elements[2]=m.x,L.elements[6]=m.y,R.isOrthographicCamera?(L.elements[10]=m.z-o,L.elements[14]=m.w-1):(L.elements[10]=m.z+1-o,L.elements[14]=m.w),i.visible=!1;let P=b.getRenderTarget(),U=b.xr.enabled,z=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(w),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(S,R),b.xr.enabled=U,b.shadowMap.autoUpdate=z,b.setRenderTarget(P);let B=D.viewport;B!==void 0&&b.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),i.material.dispose()},this.getReflectionCamera=function(b){let S=this._reflectionCameras.get(b);return S===void 0&&(S=b.clone(),this._reflectionCameras.set(b,S)),S}}};Lh.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Gl={};Ln(Gl,{S:()=>qi,chime:()=>Pv,hop:()=>Rv,kit:()=>RN,land:()=>Cv,rest:()=>Vh,setup:()=>Dv,sit:()=>Hl,slosh:()=>Wm,splash:()=>Vm,toggle:()=>Hh,treat:()=>Xi,update:()=>Gh,walker:()=>Tv});var Fh={};Ln(Fh,{GLSL:()=>Fl,L:()=>jt,SKY:()=>rn,TOWER:()=>km,WINDOWS:()=>Ho,apart:()=>ov,dark:()=>av,dim:()=>hv,dome:()=>uv,go:()=>pv,hour:()=>Bo,lamps:()=>fv,lampsForAll:()=>cv,mine:()=>rv,needsDay:()=>lv,needsNight:()=>Nm,noon:()=>mv,now:()=>vt,plain:()=>Fm,shine:()=>Dm,tick:()=>dv,wish:()=>Lm,wished:()=>Nl});var Cm=(n,e,t)=>n+(e-n)*t,Dh=(n,e,t)=>n.map((i,s)=>Cm(i,e[s],t)),sv=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),bs=(n,e,t)=>{let i=sv((t-n)/(e-n));return i*i*(3-2*i)},tv=/^(\d{1,2})(?::(\d\d))?$/.exec(new URLSearchParams(location.search).get("time")??""),Nh=tv?+tv[1]%24+ +(tv[2]??0)/60:null,iN=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Casablanca",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),Pm=()=>{if(Nh!==null)return Nh;let[n,e,t]=iN.format(new Date).split(":").map(Number);return n+e/60+t/3600},Bo=Pm(),ia=null,Im=null,SE=n=>n<6||n>=18,sN=()=>{let n=Pm();return(ia===!0&&(n>=19.5||n<4.5)||ia===!1&&n>=7.5&&n<16.5)&&(ia=null),ia===null?n:ia?21:12};function rv(n){ia=n===null||n===SE(Pm())?null:n,Rm=-1}var av=()=>SE(Bo),ov=()=>ia!==null,Lm=n=>{Im=n},Nl=()=>Im,rn=new Float32Array(32),jt={sky:{value:rn},led:{value:0},glow:{value:0},tower:{value:0},rooms:{value:0},gain:{value:1},inside:{day:{value:new ce(1,1,1)},warm:{value:new ce},white:{value:new ce},air:{value:new ce}},outside:{day:{value:new ce(1,1,1)},warm:{value:new ce},white:{value:new ce},air:{value:new ce}},park:{day:{value:new ce(1,1,1)},warm:{value:new ce},white:{value:new ce},air:{value:new ce}}},Fl=`
uniform vec4 uSky[8];
vec3 skyAt(vec3 d){float y=clamp(d.y,0.,1.); vec3 c=mix(uSky[0].rgb,uSky[1].rgb,pow(y,.6)); float s=dot(normalize(d.xz+vec2(1e-5)),normalize(uSky[3].xz+vec2(1e-5)))*.5+.5; return c+uSky[2].rgb*(pow(s,6.)*exp(-y*uSky[2].w)+.16*s*exp(-y*uSky[2].w*.45));}
vec3 skyDim(){float f=1.+uSky[7].w; return f*mix(vec3(1.,.65,.9),vec3(1.),f);}
`,wm=[[30,[1.35,1.75,2.2],[.13,.36,1.15],[0,0,0],5,0,[1.6,1.6,1.6],0,1,[.79,.9,1.1]],[13,[1.5,1.68,1.9],[.125,.33,1.02],[.55,.3,.08],5,.15,[2.2,1.75,1.3],0,1,[.72,.78,.92]],[5,[1.18,1.02,1],[.1,.23,.66],[2.6,1.05,.2],4.2,.8,[2.7,1.25,.5],0,1.05,[.5,.48,.56]],[0,[.6,.38,.42],[.05,.1,.3],[3.6,1.05,.1],3.6,1,[2.3,.6,.22],0,1.12,[.27,.22,.29]],[-5,[.21,.14,.2],[.022,.036,.115],[1.45,.36,.05],4.4,.9,[.72,.15,.1],.25,1.55,[.095,.075,.115]],[-11,[.068,.048,.062],[.0085,.0125,.032],[.17,.06,.035],5,.5,[.1,.045,.055],.8,2,[.04,.036,.05]],[-18,[.044,.032,.033],[.0048,.0068,.0155],[.012,.006,.004],5,.32,[.045,.034,.034],1,2.3,[.032,.032,.044]]];function rN(n){let e=0;for(;e<wm.length-2&&n<wm[e+1][0];)e++;let t=wm[e],i=wm[e+1],s=sv((t[0]-n)/(t[0]-i[0]));return t.map((r,a)=>Array.isArray(r)?Dh(r,i[a],s):Cm(r,i[a],s))}var aN=Math.atan2(.85,.53),oN=62*Math.PI/180,_E=n=>{let e=(n-6)/12,t=Math.sin(e*Math.PI)*oN,i=aN+e*Math.PI;return[Math.cos(i)*Math.cos(t),Math.sin(t),Math.sin(i)*Math.cos(t)]},vt={e:90,sun:1,lamps:0,open:1,morning:!1},Em=[1.3,.7,.27],EE=[.74,.92,1.2],ME=[1.03,1,.93],nv=rn.slice(24,28),TE=n=>{let e=62*Math.sin((n-6)/12*Math.PI);return n<12?1-bs(-3,1,e):1-bs(0,2.2,e)},cv=()=>TE(Pm());function Tm(n){let e=62*Math.sin((n-6)/12*Math.PI),t=n<12,i=rN(e),s=_E(n),r=_E((n+12)%24),a=(p,x,m)=>rn.set([...x,m],p*4),o=t?bs(-.5,9,e):bs(1.5,14,e),c=t?Dh([1.08,.62,.34],[1,1,1],bs(2,26,e)):Dh([1.06,.7,.42],[1,1,1],bs(4,26,e)),l=TE(n),u=bs(-4,-14,e);a(0,i[1],i[5]),a(1,i[2],i[7]),a(2,i[3],i[4]),a(3,s,bs(-1.2,.4,e)),a(4,r,u),a(5,i[6],rn[23]),a(6,Dh(i[9].map(p=>p*1.05),[1,1,1],o),o),nv=rn.slice(24,28),a(7,Dh([5,1.5,.28],[14,12.5,10],bs(0,22,e)),0),Object.assign(vt,{e,sun:o,lamps:l,open:i[8],morning:t});let h=i[9],f=1-o,d=(p,x,m,g,v)=>{p.day.value.setRGB(...c.map(M=>M*o)),p.air.value.setRGB(...h.map(M=>M*x*f)),p.warm.value.setRGB(...g.map(M=>M*m)),p.white.value.setRGB(...v.map(M=>M*m))};d(jt.inside,2,f*1.9,Em,ME),d(jt.park,1,f,Em,ME),d(jt.outside,1,l,Em,EE),jt.led.value=l,jt.glow.value=l,jt.tower.value=l,jt.rooms.value=t?1-bs(-8,2,e):1-bs(-7,3,e),jt.gain.value=Cm(3.5,1,o)}var cN=new ce(.5,.66,1);function Dm(n,e){let t=vt.e,i=bs(-6,-16,t)*.1;n.intensity=e*vt.sun+i,n.color.setRGB(1,.93,.82),vt.sun>0?n.color.multiply(jt.outside.day.value.clone().multiplyScalar(1/vt.sun)):n.color.copy(cN)}var Nm=()=>Im===!0||vt.sun<1||vt.e<34&&!vt.morning||vt.morning&&vt.e<0,lv=()=>Im===!1||vt.sun>0||vt.morning&&vt.e>-14,lN=`
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.; for(int i=0;i<5;i++){s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5;} return s;}
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx);}
`,AE=null;function uv(n){let e=new bt({side:gn,depthWrite:!1,uniforms:{uSky:jt.sky,uTint:{value:new ce(1,1,1)},uPlain:{value:0}},vertexShader:"varying vec3 vD; void main(){vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD; uniform vec3 uTint; uniform float uPlain; ${Fl}${lN}
    void main(){vec3 d=normalize(vD), c=skyAt(d); float up=smoothstep(-.01,.03,d.y), T=uSky[5].w;
     if(uPlain<.5){
      float s=dot(d,uSky[3].xyz), m=dot(d,uSky[4].xyz);
      if(uSky[1].w>.01&&d.y>0.){vec3 q=d*150., i=floor(q), r=h3(i); if(r.x>.968){vec3 o=fract(q)-.5-(h3(i+7.)-.5)*.5; float big=pow(fract(r.x*331.),6.); c+=mix(vec3(1.,.82,.62),vec3(.72,.85,1.),r.y)*(.10+.9*big)*smoothstep(.17+.12*big,.0,length(o))*uSky[1].w*smoothstep(0.,.25,d.y)*(.8+.2*sin(T*(2.+3.*r.z)+r.y*40.))*.75;}}
      if(uSky[4].w>.01){vec3 M=uSky[4].xyz, a=normalize(cross(M,vec3(0.,1.,0.))); vec2 p=vec2(dot(d,a),dot(d,cross(a,M)))/.0165; float r=length(p); if(m>0.){float face=smoothstep(1.,.93,r)*(.62+.55*fbm(p*1.7+4.))*(1.-.25*r*r); c+=vec3(1.25,1.2,1.08)*uSky[4].w*up*(face*1.5+.050*exp(-(r-1.)*.35)*step(1.,r)+.012*exp(-r*.06));}}
      if(uSky[3].w>.01){c+=uSky[7].rgb*uSky[3].w*up*(smoothstep(.99990,.99995,s)*2.+.10*pow(max(s,0.),900.)+.018*pow(max(s,0.),60.));}
     }
     if(uSky[0].w>.01&&d.y>0.){vec2 p=d.xz/(d.y+.16)*1.25+vec2(T*.0011,T*.0006); float a=fbm(p*.8+2.), b=fbm(p*vec2(5.,7.)+a*3.), e=smoothstep(.44,.64,a*.42+b*.62)*smoothstep(.0,.10,d.y)*uSky[0].w; vec2 k=normalize(uSky[3].xz+vec2(1e-5)); float to=dot(normalize(d.xz+vec2(1e-5)),k)*.5+.5; float up_=smoothstep(.0,.9,d.y); vec3 w=mix((uSky[0].rgb+uSky[1].rgb)*.42+uSky[5].rgb*.10,uSky[5].rgb*(.45+.9*b),clamp(pow(to,2.6)*(1.-.45*up_)+.10,0.,1.)); c=mix(c,w,e*.85);}   // small torn clouds, lit from below
     gl_FragColor=vec4(c*uTint*skyDim(),1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});e.color=e.uniforms.uTint.value,e.userData.disco=!0,AE=e;let t=new Ke(new Wr(640,32,24),e);return t.renderOrder=-1,t.frustumCulled=!1,n.add(t),n.userData.sky=t,t}function hv(n){let e=sv(.11/(rn[0]+rn[1]+rn[2]),.02,.6);rn[31]=n?(e-1)*n:0;for(let t=0;t<4;t++)rn[24+t]=Cm(nv[t],Math.min(nv[t],t<3?.04:0),n)}var Fm=n=>{AE.uniforms.uPlain.value=n?1:0},vn={x:-170,z:-150,w:440,h:760},iv=new Uint16Array(vn.w*vn.h*4),zo=new fs(iv,vn.w,vn.h,Fn,fn);zo.magFilter=zo.minFilter=Ft;zo.needsUpdate=!0;zo.clone=()=>zo;var Am=new Float32Array(8);function uN(){let n=Fe,e=(t,i,s)=>{if(!n[t].includes(i))throw new Error("three.js changed "+t);n[t]=n[t].replace(i,s)};e("fog_pars_vertex","varying float vFogDepth;","varying float vFogDepth; varying vec3 vFogAt;"),e("fog_vertex","vFogDepth = - mvPosition.z;","vFogDepth = - mvPosition.z; vFogAt = mvPosition.xyz;"),e("fog_pars_fragment","varying float vFogDepth;",`varying float vFogDepth; varying vec3 vFogAt; uniform sampler2D uField; uniform vec4 uLamps[2];
`+Fl),e("fog_fragment","gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );",`if(fogFactor>0.){vec3 fogC=skyAt(normalize((vec4(vFogAt,0.)*viewMatrix).xyz))*skyDim();
  #ifdef TONE_MAPPING
   fogC=toneMapping(fogC);
  #endif
   gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(vec4(fogC,1.)).rgb,fogFactor);}`),n.lights_fragment_begin+=`
#if defined( USE_FOG ) && defined( RE_IndirectDiffuse ) && !defined( USE_LIGHTMAP )
 if(uLamps[0].w>0.){irradiance+=uLamps[0].w*vec3(.17,.16,.18); vec3 at=cameraPosition+(vec4(vFogAt,0.)*viewMatrix).xyz; vec2 f=(at.xz-vec2(${vn.x}.,${vn.z}.))/vec2(${vn.w}.,${vn.h}.); if(at.y>-.4&&all(greaterThan(f,vec2(0.)))&&all(lessThan(f,vec2(1.)))){vec2 l=texture2D(uField,f).rg; irradiance+=(l.r*uLamps[0].rgb+l.g*uLamps[1].rgb)*(1.-.75*smoothstep(3.,9.,at.y));}}
#endif
`;for(let t of Object.values(Ci))t.uniforms?.fogColor&&Object.assign(t.uniforms,{uSky:{value:rn},uField:{value:zo},uLamps:{value:Am}})}var hr=null,wE=[.62,.8,.7,1.5,0,.3,.55];function fv(n,e){let t=new Float32Array(vn.w*vn.h*2),i=17;for(let[u,h,f,d,p,x]of n){let m=u-vn.x,g=-h-vn.z,v=Math.max(1,f-1.1);if(!(f>7.2&&d===5||f>3.6&&d===5&&h<-200)&&!0)for(let _=Math.max(0,Math.floor(g-i));_<Math.min(vn.h,g+i);_++)for(let w=Math.max(0,Math.floor(m-i));w<Math.min(vn.w,m+i);w++){let y=(w+.5-m)**2+(_+.5-g)**2;if(y>i*i)continue;let b=w+vn.x+.5,S=-(_+vn.z+.5);b>-1&&b<44&&S>4.3&&S<20||(t[(_*vn.w+w)*2+p]+=(d===4?.22:1)*x/(4*Math.PI)/(y+v*v)*.36*(1-y/i/i))}}let s=Do.toHalfFloat;for(let u=0;u<vn.w*vn.h;u++)iv[u*4]=s(t[u*2]),iv[u*4+1]=s(t[u*2+1]);zo.needsUpdate=!0;let r=n.filter(u=>wE[u[3]]>0),a=new ct,o=new Float32Array(r.length*3),c=new Float32Array(r.length*4);r.forEach(([u,h,f,d,p],x)=>{o.set([u,f,-h],x*3),c.set([...p?EE:Em,wE[d]],x*4)}),a.setAttribute("position",new Ye(o,3)),a.setAttribute("look",new Ye(c,4));let l=new bt({transparent:!0,depthWrite:!1,blending:Zr,uniforms:{uOn:jt.glow,uH:{value:600}},vertexShader:"attribute vec4 look; uniform float uH,uOn; varying vec3 vC; varying float vR; void main(){vec4 p=modelViewMatrix*vec4(position,1.); float d=length(p.xyz); p.xyz*=1.-min(.35/max(d,.5),.6); gl_Position=projectionMatrix*p; float s=look.w*2.*uH*projectionMatrix[1][1]*.5/max(.3,-p.z); gl_PointSize=uOn<.01?0.:clamp(s,5.,900.); vR=clamp(.11,1.3/gl_PointSize,.3); vC=look.rgb*uOn*exp(-d*.004)*min(1.,s/3.);}",fragmentShader:`varying vec3 vC; varying float vR; void main(){float r=length(gl_PointCoord*2.-1.); if(r>1.)discard; float e=(1.-r)*(1.-r); gl_FragColor=vec4(vC*(5.*smoothstep(vR*1.5,vR*.6,r)+.42*e*e+.10*e),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});hr=new ps(a,l),hr.frustumCulled=!1,hr.renderOrder=4,hr.onBeforeRender=u=>{let h=u.getRenderTarget();l.uniforms.uH.value=h?h.height:u.domElement.height,l.uniformsNeedUpdate=!0},e.add(hr)}var RE=`float rnd1(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
`,hN=`vec3 lit(float r){return r<.62?vec3(1.,.93,.80):r<.88?vec3(1.,.70,.38):vec3(.80,.92,1.);}
`,Ho={uniforms:{uRooms:jt.rooms},head:`uniform float uRooms;
`+RE+hN,house:`vec3 vW=cameraPosition+(vec4(vFogAt,0.)*viewMatrix).xyz;
`,strip:"{vec2 w=vMapUv; float b=floor(w.x), p=fract(w.x)*6.; vec3 id=vec3(b+floor(vW.x*.013)*31.,floor((vW.y-.2)/1.62),floor(vW.z*.013)*17.+3.); float r=rnd1(id), on=step(r,.20*uRooms+.0001)*step(.01,uRooms), f=min(fract(p),1.-fract(p)); float v=fract(w.y); totalEmissiveRadiance+=lit(rnd1(id+5.))*on*smoothstep(.02,.05,f)*smoothstep(.0,.02,min(v,1.-v))*smoothstep(.005,.02,abs(v-.32))*(.55+.35*rnd1(id+vec3(floor(p),9.,1.)))*(1.05-.5*v);}",pane:"{vec3 g=normalize(cross(dFdx(vW),dFdy(vW))); if(abs(g.y)<.5){vec3 id=vec3(floor(vW.x/2.7),floor((vW.y+.35)/3.4),floor(vW.z/2.7)); float r=rnd1(id+.5); totalEmissiveRadiance+=lit(rnd1(id+5.))*step(r,.30*uRooms)*step(.01,uRooms)*.62;}}"},km={uniforms:{uTower:jt.tower,uSky:jt.sky},head:`uniform float uTower;
`+RE,code:"if(uTower>.01){vec2 q=fract(vMapUv)*vec2(512.,1024.); float px=max(length(dFdx(vMapUv)*vec2(512.,1024.)),length(dFdy(vMapUv)*vec2(512.,1024.))), j=floor((q.y-3.)/38.), o=mod(j,2.)*14., i=floor((q.x-o+.5)/73.); vec2 c=vec2(36.+i*73.+o,22.+j*38.); if(i>=0.&&i<7.&&j>=0.&&j<26.){vec3 a=textureLod(map,c/vec2(512.,1024.),0.).rgb; float hole=1.-smoothstep(.02,.06,a.r), T=uSky[5].w, r=rnd1(vec3(i,j,floor(vMapUv.y)*3.+7.)), s=T*(.5+.9*r)+r*50., k=floor(s), on=mix(step(.32,rnd1(vec3(i,j,k))),step(.32,rnd1(vec3(i,j,k+1.))),smoothstep(.6,1.,fract(s))), wave=.5+.5*sin(j*.42-T*1.7+.5*sin(i*1.3+T*.6)), R=max(9.5,px*1.1), e=length(q-c); totalEmissiveRadiance+=vec3(1.,.97,.90)*uTower*hole*(.10+on*(.45+1.1*wave*wave))*(3.6*smoothstep(R,R*.45,e)*min(1.,pow(9.5/R,1.2))+.22*exp(-e*e/420.));}}"},Rm=-1,Sm=null,fN=()=>[vt.sun,vt.lamps*.6,Math.log2(.001+rn[0]+rn[1]+rn[2])*.35];function dv(n,e){rn[23]=n;let t=Math.floor(n);(t!==Rm||Nh!==null&&ia===null&&Bo!==Nh)&&(Rm=t,Bo=sN(),Tm(Bo),Am.set([...jt.outside.warm.value.toArray().map(s=>s*Math.PI),vt.lamps,...jt.outside.white.value.toArray().map(s=>s*Math.PI),0]));let i=fN();if(!Sm||i.some((s,r)=>Math.abs(s-Sm[r])>.09)){let s=!Sm;Sm=i,s||e()}}function pv(n){Nh=n??null,ia=null,Rm=-1}function mv(n){let e=Bo,t=rn[23],i=hr?.visible;Tm(12),Am[3]=0,hr&&(hr.visible=!1);try{n()}finally{Tm(e),rn[23]=t,Am[3]=vt.lamps,hr&&(hr.visible=i)}}uN();Tm(Bo);var FE=["stepsout","stepsrun","stepsgrass","stepsin","stepscab","dooropen","doorshut","slideopen","slideshut","cubicleopen","cubicleshut","liftopen","liftshut","bulbul"],dN=["fountain","leaves","wind","air","ride"],pN={bulbul:4,stepsin:.5,stepsout:.5,stepsrun:.5,stepsgrass:.5,stepscab:.5},Xa=32e3,Bm=Math.PI*2,Uh=(n,e,t)=>Math.max(e,Math.min(t,n)),Ut=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),De=null,Vo,Hm,Bl,Oh,Wi=!1,Go=null,Ka={},an={},fr={jets:[],trees:[],hums:[],racks:[],macs:[]},xv=[],ja=null,Um=null,kl=0,zl=1,vv=0,CE={},PE=new WeakMap,Ul=.5,pi={door:0,dir:0,go:null,want:[],hold:0},Om=0;try{Wi=localStorage.getItem("muted")==="1"}catch{}var yv=n=>{let e=new Float32Array(n);for(let t=0;t<n;t++)e[t]=Math.random()*2-1;return e};function kE(n,e){let t=1-Math.exp(-Bm*e/Xa),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]=i;return n}function mN(n,e){let t=1-Math.exp(-Bm*e/Xa),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]-=i;return n}function UE(n,e){let t=0;for(let s of n)t+=s*s;let i=e/Math.sqrt(t/n.length||1);for(let s=0;s<n.length;s++)n[s]*=i;return n}function _v(n,e=.5,t=Xa){let i=Math.floor(e*t),s=n.length-i,r=n.slice(0,s);for(let a=0;a<i;a++){let o=a/i;r[a]=n[a]*Math.sqrt(o)+n[s+a]*Math.sqrt(1-o)}return r}function OE(){let n=t=>Math.floor((t+.5)*Xa);return{fan:(t=>[_v(t()),_v(t())])(()=>{let t=UE(kE(mN(yv(n(5)),350),1900),.1);for(let i=0;i<t.length;i++)t[i]+=.018*Math.sin(Bm*236*i/Xa)+.01*Math.sin(Bm*472*i/Xa);return t}),noise:[yv(Xa*2)]}}function gN(){Go??=OE();for(let n in Go){let e=Ka[n]=De.createBuffer(Go[n].length,Go[n][0].length,Xa);Go[n].forEach((t,i)=>e.copyToChannel(t,i))}Go=null}var Pi=(n,e)=>{let t=De.createGain();return t.gain.value=n,e&&t.connect(e),t},Gm=(n,e,t,i)=>{let s=De.createBiquadFilter();return s.type=n,s.frequency.value=e,s.Q.value=t,i&&s.connect(i),s},Vi=(n,e,t=.12)=>n.setTargetAtTime(e,De.currentTime,t);function BE(n,e,t=18e3){let i=De.createBufferSource();i.buffer=Ka[n],i.loop=!0;let s=De.createChannelSplitter(2),r=De.createChannelMerger(2),a=Pi(0),o=Pi(0),c=Gm("lowpass",t,.3,e);return i.connect(s),s.connect(a,0),s.connect(o,1),a.connect(r,0,0),o.connect(r,0,1),r.connect(c),i.start(0,Ut(4)),{speed:i.playbackRate,l:a.gain,r:o.gain,f:c.frequency,set(l,u=l,h=.12){Vi(this.l,l,h),Vi(this.r,u,h)}}}var IE=(n,e=xt("audio/"+n))=>Promise.resolve(e).then(t=>new Promise((i,s)=>{De.decodeAudioData(t.slice().buffer,i,s)?.catch?.(()=>{})})).catch(t=>console.warn("no "+n,t));async function bN(){for(let n of FE)IE(n).then(e=>{e&&(Ka[n]=e)});for(let n of dN){let e=await IE(n);if(!e)continue;let t=Math.floor(.06*e.sampleRate),i=[0,1].map(r=>_v(e.getChannelData(Math.min(r,e.numberOfChannels-1)).slice(t,-t),1.5,e.sampleRate)),s=Ka[n]=De.createBuffer(2,i[0].length,e.sampleRate);i.forEach((r,a)=>s.copyToChannel(r,a)),an[n]=BE(n,n==="air"||n==="ride"?Bl:Hm)}}function xN(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;De=new n({latencyHint:"interactive"}),gN();let e=De.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=8,e.attack.value=.004,e.release.value=.2,e.connect(De.destination),Vo=Pi(Wi?0:.9,e),an.outGain=Pi(1,Vo),Hm=Gm("lowpass",18e3,.3,an.outGain),Bl=Pi(1,Vo);let t=De.sampleRate,i=De.createBuffer(2,Math.floor(1.5*t),t);for(let r=0;r<2;r++){let a=kE(yv(i.length),3800);for(let o=0;o<a.length;o++)a[o]*=Math.exp(-o/t*4.6)*Math.min(1,o/200);i.copyToChannel(UE(a,.05),r)}let s=De.createConvolver();s.buffer=i,Oh=Pi(0),Oh.connect(s),s.connect(Vo),an.fan=BE("fan",Bl),bN(),an.hum=Pi(0,Bl);for(let[r,a]of[[50,.5],[100,.35],[150,.12],[200,.06]]){let o=De.createOscillator();o.frequency.value=r,o.connect(Pi(a,an.hum)),o.start()}vv=De.currentTime+1.5}var LE=.28,DE=.09,ke={x:0,y:0,z:0,rx:1,ry:0};function Sv(n,e,t,i){let s=n-ke.x,r=e-ke.y,a=t-ke.z,o=Math.hypot(s,r,a),c=1/(1+(o/i)**2)**.75,l=o<.05?0:Uh((s*ke.rx+r*ke.ry)/o,-1,1)*Math.min(1,o/1.5)*.85;return[c,l,o]}function Ol(n,e,t=1){let i=0,s=0,r=1e9;for(let o of n){let[c,l,u]=Sv(o[0],o[1],o[2],e),h=c*c;i+=h*(1-l)/2,s+=h*(1+l)/2,u<r&&(r=u)}i=Math.sqrt(i*2),s=Math.sqrt(s*2);let a=t/Math.max(t,i,s);return[i*a,s*a,r]}var Ev=()=>De&&De.state==="running"&&!Wi;function ni(n,e,t,i,s=2.5,r=!1,a=.5){if(!Ev())return null;let[o,c,l]=Sv(n,e,t,s);if(Math.abs(t-ke.z)>2.6&&!r&&(o*=.3),o*=i,o<.004)return null;let u=De.createStereoPanner?De.createStereoPanner():Pi(1);u.pan&&(u.pan.value=c);let h=Gm("lowpass",Uh(16e3-l*450,1500,16e3),.3,Pi(o,u));return u.connect(r?Hm:Bl),r||u.connect(Pi(a,Oh)),h}function Ct(n,e,t,{type:i="bandpass",f:s=1e3,f1:r=s,q:a=1,v:o=.5,att:c=.005,rel:l=t*.6}){let u=De.createBufferSource();u.buffer=Ka.noise;let h=Gm(i,s,a,n),f=Pi(0);u.connect(f),f.connect(h),h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(r,e+t),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(o,e+c),f.gain.setValueAtTime(o,Math.max(e+c,e+t-l)),f.gain.exponentialRampToValueAtTime(1e-4,e+t),u.start(e,Ut(1.5)*.6),u.stop(e+t+.02)}function Et(n,e,t,{f:i=440,f1:s=i,v:r=.3,type:a="sine",att:o=.003,hold:c=0}){let l=De.createOscillator(),u=Pi(0,n);l.type=a,l.connect(u),l.frequency.setValueAtTime(i,e),s!==i&&l.frequency.exponentialRampToValueAtTime(s,e+t),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+o),c&&u.gain.setValueAtTime(r,e+o+c),u.gain.exponentialRampToValueAtTime(1e-4,e+t),l.start(e),l.stop(e+t+.02)}function sa(n,e,{v:t=1,rate:i=1,skip:s=0,t:r=De.currentTime}={}){let a=Ka[e];if(!a||!n)return null;let o=pN[e],c=De.createBufferSource(),l=Pi(0,n),u=a.duration-s;if(o){let h=Math.round(a.duration/o),f=Math.floor(Ut(h));f===CE[e]&&(f=(f+1)%h),CE[e]=f,s=f*o,u=o-.01}return c.buffer=a,c.playbackRate.value=i,c.connect(l),l.gain.setValueAtTime(s&&!o?0:t,r),s&&!o&&l.gain.linearRampToValueAtTime(t,r+.07),c.start(r,s,u),l}function zE(n,e){let t=PE.get(n);t&&Vi(t.gain,0,.04),e&&PE.set(n,e)}var kh=[],Ii=n=>{qi.log[n]=(qi.log[n]||0)+1};function vN(n,e){let t=De?De.currentTime:0;for(;kh.length&&t-kh[0][0]>.12;)kh.shift();return kh.some(i=>i[3]===e&&Math.hypot(i[1]-n.c[0],i[2]-n.c[1])<2.2)?!0:(kh.push([t,n.c[0],n.c[1],e]),!1)}function gv(n,e){if(vN(n,e))return;let t=n.b[5]-n.b[2],i=t<1.3,s=ni(n.c[0],n.c[1],n.c[2]+1,i?1.7:n.k==="slide"?1.5:e==="shut"?.8:1.1,2.6);if(!s)return;let r=De.currentTime;if(Ii(e),n.k==="slide"){if(i){e==="open"&&Et(s,r,.12,{f:1870,v:.1,hold:.06}),e!=="shut"?(Ct(s,r,.42,{f:900,f1:1500,q:2.5,v:.22,att:.03}),Et(s,r,.42,{f:210,f1:330,v:.05,type:"triangle",att:.04,hold:.2})):Et(s,r,.07,{f:170,f1:90,v:.3});return}if(e==="shut")return;zE(n,sa(s,e==="open"?"slideopen":"slideshut",{v:.42,skip:.42}));return}if(i){e==="open"&&(Ct(s,r,.04,{f:2900,q:3,v:.5}),Et(s,r+.02,.3,{f:640,f1:780,v:.04,type:"triangle",att:.08})),e==="shut"&&(Ct(s,r,.05,{f:2300,q:3,v:.7}),Et(s,r,.35,{f:1240,v:.08}),Et(s,r,.25,{f:2015,v:.05}));return}e!=="close"&&sa(s,(n.stall?"cubicle":"door")+e,{v:e==="open"?.55:.85,rate:Ut(.95,1.05)})}var Bh=22.35,yN=15.2;function bv(n,e){let t=ni(Bh,14.65,n+1.1,.85,3);t&&(Ii("lift "+e),e!=="shut"&&zE(pi,sa(t,e==="open"?"liftopen":"liftshut",{v:.48,skip:.15})))}function _N(n){let e=ni(Bh,14.4,n+2.2,.85,4,!1,.9);if(!e)return;let t=De.currentTime;Ii("ding"),[[1318.5,0],[1046.5,.34]].forEach(([i,s])=>{Et(e,t+s,1.3,{f:i,v:.34}),Et(e,t+s,.8,{f:i*2.01,v:.09}),Et(e,t+s,.35,{f:i*3.98,v:.04})})}function MN(n,e){let t=e?ni(ke.x+ke.rx*.3,ke.y+ke.ry*.3,ke.z,.4):ni(Bh+.85,14.4,n+1.1,.5);if(!t)return;let i=De.currentTime;Ii("button"),Ct(t,i,.018,{f:3200,q:2,v:.5}),Et(t,i+.012,.11,{f:988,v:.3,hold:.05})}function wN(n,e,t){let i=De.currentTime,s=zl*.12,r=(e?1:.68)*Ut(.8,1.12),a=ni(ke.x+ke.rx*s,ke.y+ke.ry*s,t+.9,r*(n==="stone"||n==="grass"?.42:.75),3,n==="stone"||n==="grass",.75);if(zl=-zl,!a)return;Ii("step");let o=n==="grass"?"stepsgrass":n==="metal"?"stepscab":n==="tile"?"stepsin":e?"stepsrun":"stepsout";sa(a,o,{v:{stepsin:1,stepsout:1.1,stepsrun:.85,stepsgrass:.6,stepscab:.8}[o],rate:Ut(.94,1.06)*(e&&o!=="stepsrun"?1.12:1)})}function Tv(n,e,t,i,s){let r=s==="out",a=ni(n,e,t+.1,i?.85:.5,2.2,r,.6);a&&(Ii("walker"),sa(a,r?i?"stepsrun":"stepsout":s,{v:.9,rate:Ut(.92,1.08)}))}function Av(n,e,t,i,s){for(let r=0;r<t;r++){let a=Ut(380,1500),o=Ut(.03,.11),c=e+.04+i*Math.pow(Math.random(),1.5);Et(n,c,o,{f:a,f1:a*Ut(1.15,1.6),v:s*Ut(.3,1)*(600/(a+300)),att:.004})}}function Vm(n){let e=ni(ke.x,ke.y,ke.z-1.4,1,3,!0);if(!e)return;let t=De.currentTime,i=.35+.65*n;Ii("splash"),Et(e,t,.28,{f:120,f1:55,v:.55*n}),Ct(e,t,.38*i+.1,{type:"lowpass",f:1500,f1:260,q:.5,v:.95*i,att:.008}),Ct(e,t+.02,.75*i+.15,{f:3400,f1:1300,q:.6,v:.5*i,att:.03}),Ct(e,t+.16,.55*i+.1,{f:2300,f1:900,q:.7,v:.32*i,att:.09}),Av(e,t+.05,Math.round(8+22*n),.9*i,.2),Ct(e,t+.42,.8*i,{type:"highpass",f:4200,f1:2600,q:.5,v:.1*i,att:.12})}function Wm(n){let e=zl*.15,t=ni(ke.x+ke.rx*e,ke.y+ke.ry*e,ke.z-1.4,1,3,!0);if(zl=-zl,!t)return;let i=De.currentTime,s=(.3+.7*n)*Ut(.8,1.15);Ii("slosh"),Ct(t,i,.3,{type:"lowpass",f:Ut(700,1e3),f1:320,q:.6,v:.42*s,att:.05}),Ct(t,i+.05,.34,{f:Ut(1700,2500),f1:1100,q:.8,v:.17*s,att:.08}),Av(t,i+.06,3+Math.round(5*n),.3,.12*s)}var zh="out",Mv=()=>zh==="out"?"stepsout":zh==="cab"?"stepscab":"stepsin";function Rv(n){if(n)return Wm(.8);let e=ni(ke.x,ke.y,ke.z-1.4,.4,3,zh==="out",.5);e&&(Ii("jump"),sa(e,Mv(),{v:.55,rate:1.15}))}function Cv(n){let e=ni(ke.x,ke.y,ke.z-1.5,.75,3,zh==="out",.8);if(!e)return;let t=De.currentTime;Ii("land"),Et(e,t,.13,{f:105,f1:48,v:.5*n}),sa(e,Mv(),{v:.9+.5*n,rate:.88}),sa(e,Mv(),{v:.6,rate:.95,t:t+.035})}function Hl(n){let e=ni(ke.x,ke.y,ke.z-.8,.6,3,!1,.4);if(!e)return;let t=De.currentTime;Ii("sit"),Ct(e,t,.3,{type:"lowpass",f:n?700:420,f1:n?240:620,q:.5,v:.5,att:.05}),Et(e,t+.05,.16,{f:n?150:190,f1:n?95:240,v:.12,type:"triangle",att:.03}),Ct(e,t+.3,.5,{f:900,f1:600,q:2,v:.09,att:.12})}function Pv(){let n=ni(ke.x,ke.y,ke.z,.3,3,!1,.3);if(!n)return;let e=De.currentTime;Ii("login"),[392,587.3,784].forEach((t,i)=>Et(n,e+i*.07,.9,{f:t,v:.16,att:.012}))}var SN=(n,e)=>n?ni(n[0],n[1],n[2],e,2):ni(ke.x+ke.rx*.1,ke.y+ke.ry*.1,ke.z-.15,e,2,!1,.25),EN={coin(n,e){Ct(n,e,.018,{f:3200,q:2,v:.5}),Et(n,e+.01,.1,{f:988,v:.25,hold:.05});for(let[t,i]of[[.16,3100],[.21,4150],[.33,2750]])Et(n,e+t,.2,{f:i,v:.13}),Et(n,e+t,.12,{f:i*1.47,v:.07});Ct(n,e+.42,.07,{f:900,q:1,v:.4})},spiral(n,e){Ct(n,e,.55,{f:420,f1:520,q:3,v:.35,att:.05}),Et(n,e,.55,{f:92,f1:98,v:.12,type:"sawtooth",att:.05,hold:.4})},drop(n,e){Et(n,e,.16,{f:130,f1:55,v:.8}),Ct(n,e,.12,{f:620,f1:300,q:.8,v:.9}),Ct(n,e+.13,.08,{f:800,f1:400,q:.8,v:.4}),Et(n,e+.02,.25,{f:310,v:.08,type:"triangle"})},cup(n,e){Ct(n,e,.05,{f:1500,q:1.2,v:.7}),Ct(n,e+.09,.04,{f:1200,q:1.2,v:.35})},pour(n,e,t){Et(n,e,t,{f:112,f1:118,v:.09,type:"sawtooth",att:.1,hold:t-.3}),Ct(n,e+.25,t-.25,{f:900,f1:1900,q:1.3,v:.32,att:.2,rel:.25}),Av(n,e+.3,Math.round(t*9),t-.5,.05)},refuse(n,e){for(let t of[0,.17])Et(n,e+t,.11,{f:196,v:.16,type:"square",hold:.06})},ready(n,e){Et(n,e,.5,{f:1568,v:.2}),Et(n,e+.14,.6,{f:2093,v:.2})},wrapper(n,e){for(let t=0;t<9;t++)Ct(n,e+t*.035+Ut(.02),Ut(.02,.06),{f:Ut(3200,7500),q:1.4,v:Ut(.15,.5)})},bite(n,e){for(let t=0;t<7;t++)Ct(n,e+Ut(.12),Ut(.015,.04),{f:Ut(900,3400),q:1.8,v:Ut(.4,.9)});for(let t=0;t<5;t++)Ct(n,e+.22+t*.09,.05,{f:Ut(600,1400),q:1.2,v:.18})},cap(n,e){Ct(n,e,.03,{f:2400,q:2,v:.7}),Ct(n,e+.03,.5,{type:"highpass",f:5200,f1:3800,q:.5,v:.3,att:.01})},gulp(n,e){Et(n,e,.1,{f:190,f1:330,v:.4,att:.02}),Ct(n,e+.02,.08,{type:"lowpass",f:700,f1:350,q:.7,v:.35}),Et(n,e+.12,.07,{f:260,f1:160,v:.2,att:.01})}};function Xi(n,e,t){let i=SN(e,n==="pour"?.5:.7);i&&(Ii(n),EN[n](i,De.currentTime,t))}function TN(){let n=fr.trees.length?fr.trees[Math.floor(Ut(fr.trees.length))]:null;if(!n)return;let e=ni(n[0],n[1],n[2],.5,13,!0);e&&sa(e,"bulbul",{v:.3,rate:Ut(.95,1.04)})&&Ii("bird")}function AN(n){let e=n[0];return n==="out"||n==="roof"?{open:1,cut:18e3,wet:0,air:0}:n==="park"?{open:.08,cut:600,wet:.75,air:.4}:n==="tunnel"?{open:.45,cut:3e3,wet:.8,air:.1}:n==="cab"?{open:.03,cut:350,wet:.12,air:.5}:n==="hall"?{open:.32,cut:1500,wet:.5,air:.3}:n==="cantine"||n==="nurse"?{open:.26,cut:1200,wet:.32,air:.35}:e==="s"||n==="lobby"?{open:.07,cut:600,wet:.8,air:.16}:e==="w"?{open:.05,cut:500,wet:.65,air:.3}:n==="deck"?{open:.12,cut:900,wet:.35,air:.35}:{open:.14,cut:900,wet:.3,air:.4}}function Gh(n,e){zh=e.zone==="out"||e.zone==="roof"?"out":e.cab?"cab":"in";let t=e.cam.position,i=e.cam.matrixWorld.elements;ke.x=t.x,ke.y=-t.z,ke.z=t.y;{let y=Math.hypot(i[0],i[2])||1;ke.rx=i[0]/y,ke.ry=-i[2]/y}let s=Ev();for(let y of xv){let b=y.d.t,S=Math.sign(b-y.t);s&&(S>0&&y.dir<=0?gv(y.d,"open"):S<0&&y.dir>=0&&gv(y.d,"close"),b===0&&y.t>0&&gv(y.d,"shut")),(S||b===0||b===1)&&(y.dir=b===0||b===1?0:S),y.t=b}let r=e.L,a=Math.sign(r.door-pi.door),o=r.go===null?[...r.q]:[r.go,...r.q];s&&(a>0&&pi.dir<=0?bv(r.z,"open"):a<0&&pi.dir>=0&&bv(r.z,"close"),r.door===0&&pi.door>0&&bv(r.z,"shut"),r.go===null&&pi.go!==null&&_N(r.z),(o.some(y=>!pi.want.includes(y))||r.go===null&&pi.go===null&&r.hold>pi.hold+.01)&&MN(e.pos[2],e.cab||Math.hypot(ke.x-Bh,ke.y-14)<3)),pi.dir=r.door===0||r.door===1?0:a||pi.dir,pi.door=r.door,pi.go=r.go,pi.want=o,pi.hold=r.hold;let c=e.pos;if(Um){let y=Math.hypot(c[0]-Um[0],c[1]-Um[1]),b=e.zone==="out"||e.zone==="roof";if(e.wet)kl=0;else if(y<1.2&&e.ground){kl+=y,y<5e-4*n*60&&(kl=.6);let S=y/Math.max(n,.001)>4.4;kl>(S?1.6:.95)&&(kl=0,s&&wN(e.cab?"metal":b?e.zone==="out"&&c[2]>.07&&c[2]<.16?"grass":"stone":"tile",S,c[2]))}else y>=1.2&&(kl=0)}if(Um=[...c],Om+=n,!s||Om<.045)return;n=Om,Om=0;let l=AN(e.zone),u=l.open,h=l.cut;if(u<1&&c[2]<2){for(let y of xv)if(y.t>0&&Math.abs(y.d.c[1]-4.33)<.4&&y.d.c[2]<1){let b=y.t/(1+(Math.hypot(ke.x-y.d.c[0],ke.y-y.d.c[1])/2.5)**2);u=Math.max(u,l.open+(.85-l.open)*b),h=Math.max(h,l.cut+9e3*b)}}if(Vi(an.outGain.gain,u,.18),Vi(Hm.frequency,h,.18),Vi(Oh.gain,l.wet,.2),Ul+=(e.gust-Ul)*(1-Math.exp(-n/.5)),an.fountain){let y=Ol(fr.jets,2.6,1.1),b=Ol(fr.jets,7,1.2);an.fountain.set(y[0]*LE+b[0]*DE,y[1]*LE+b[1]*DE,.15),Vi(an.fountain.f,Uh(14e3-y[2]*450,2500,14e3))}let f=Ol(fr.trees,3.4,1.5),d=.22+.95*Ul;an.leaves?.set(f[0]*d*.35,f[1]*d*.35,.25);let p=Uh(ke.z/16,0,1),x=(.1+.34*Ul)*(.55+1.1*p);an.wind&&(an.wind.set(x*1.6,x*1.6*(.8+.4*Ul),.4),Vi(an.wind.f,700+2500*Ul+800*p,.5)),De.currentTime>vv&&(vv=De.currentTime+Ut(7,20),u>.1&&vt.e>-2&&TN());let m=y=>y.filter(b=>Math.abs(b[2]-c[2])<2.4),g=Ol(m(fr.racks),1.8,1.5),v=Ol(m(fr.hums),1.2,1),M=Ol(m(fr.macs),1.1,1.2);an.fan.set(g[0]*.2+M[0]*.02,g[1]*.2+M[1]*.02),Vi(an.hum.gain,Math.max(v[0],v[1])*.03),an.air?.set(l.air*.4,l.air*.4,.3);let _=r.go===null?0:Uh(r.v/1.7,0,1),[w]=Sv(Bh,yN,r.z+1.2,e.cab?3:2.6);if(an.ride){let y=_?(.12+.5*_)*w*(e.cab?2.2:1.5):0;an.ride.set(y,y,.1),Vi(an.ride.f,e.cab?6e3:420,.1),Vi(an.ride.speed,.8+.25*_,.1)}}function HE(){ja&&(ja.setAttribute("aria-pressed",String(!Wi)),ja.setAttribute("aria-label",Wi?"Turn the sound on":"Turn the sound off"),ja.classList.toggle("off",Wi))}var NE=0,zm=!1,wv=()=>Wi||zm||document.hidden;function Iv(){De&&(clearTimeout(NE),wv()?(Vi(Vo.gain,0,.04),NE=setTimeout(()=>{wv()&&De.suspend().catch(()=>{})},300)):(De.resume().catch(()=>{}),Vi(Vo.gain,.9,.08)))}function Hh(){Wi=!Wi;try{localStorage.setItem("muted",Wi?"1":"0")}catch{}!De&&!Wi&&Lv(),Iv(),HE()}function Vh(n){zm===n&&(De||n)||(zm=n,n||Lv(),Iv())}function Lv(){if(!(Wi||zm)){if(!De)try{xN()}catch(n){console.warn("no sound",n),De=null;return}De&&De.state!=="running"&&!document.hidden&&De.resume().catch(()=>{})}}function Dv(n,e,t){let i=(s,r)=>n.inst.filter(a=>s.test(a[0])).map(a=>[a[2],a[3],a[4]+r]);fr={jets:i(/^jet$/,.8),trees:[...i(/^(tree|o_tree|o_weep)$/,2.6),...i(/^palm$/,5)],hums:i(/^(fridge|snackc?|coffee(art)?|water)$/,1),racks:i(/^rack$/,1),macs:i(/^imac$/,1)},xv=e.map(s=>({d:s,t:s.t,dir:0})),ja=t,HE(),ja.onclick=s=>{Hh(),s.detail&&ja.blur()};for(let s of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(s,r=>{!De&&(r.target.closest?.("[data-t=look],#look,.dressing #in")||r.code==="KeyC")||r.composedPath().includes(ja)||Lv()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",Iv),addEventListener("keydown",s=>{s.repeat||s.ctrlKey||s.metaKey||s.altKey||/^(SELECT|INPUT)$/.test(s.target.tagName)||(s.key.toLowerCase()==="m"||s.code==="KeyM"&&s.key.charCodeAt(0)>127)&&Hh()}),setTimeout(()=>{De||(Go??=OE())},400)}var RN=()=>De&&{ctx:De,inn:Bl,wet:Oh,puff:Ct,tone:Et,live:Ev,bufs:Ka},qi={log:{},get muted(){return Wi},get quiet(){return wv()},get ctx(){return De},get master(){return Vo},get beds(){return an},get pieces(){return FE.filter(n=>Ka[n]).length}};var ey={};Ln(ey,{DROPS:()=>ag,SUND:()=>Gv,WIND:()=>sg,addWater:()=>jv,dance:()=>Wv,dark:()=>qv,debug:()=>GN,fountains:()=>rg,gust:()=>jl,init:()=>$v,materials:()=>Xv,plants:()=>Jv,rillMat:()=>ef,splash:()=>cg,start:()=>Zv,tick:()=>Qv,time:()=>ra,wade:()=>Kv,waterAt:()=>Yo,waterMat:()=>Qh,windy:()=>Yv});var Ko=1/60,Wo=9.81,Zh=innerWidth<800,Gv=new I(-38,44,58).normalize(),ra={value:0},Jm=.86,Ym=.51,sg=`
const vec2 WD=vec2(${Jm},${Ym});
float gustAt(vec2 p,float t){float s=dot(p,WD), c=dot(p,vec2(-WD.y,WD.x)), a=s*.055-t*.36; return smoothstep(-.75,.95,.5*sin(a+.35*sin(c*.045+t*.05))+.3*sin(a*2.3+c*.03+1.7)+.2*sin(a*4.7-c*.06+t*.13+.6));}
`;function jl(n,e,t=ra.value){let i=n*Jm+e*Ym,s=-n*Ym+e*Jm,r=i*.055-t*.36,a=.5*Math.sin(r+.35*Math.sin(s*.045+t*.05))+.3*Math.sin(r*2.3+s*.03+1.7)+.2*Math.sin(r*4.7-s*.06+t*.13+.6),o=Math.max(0,Math.min(1,(a+.75)/1.7));return o*o*(3-2*o)}var XE=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
`,jE=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,_n,Vv,jm,ql=!1,GE=0,Wh=0,$m=new Ns(-1,1,1,-1,0,1),Fv=new Ke(new Vn(2,2));Fv.frustumCulled=!1;var VE=(n,e,t)=>{Fv.material=n,_n.setRenderTarget(e),t&&_n.clear(),_n.render(Fv,$m)},yn=Zh?320:512,Jo=24,dr=Jo/yn,pr={on:{value:0},tex:{value:null},c:{value:new xe(1e4,1e4)}},qo=[],kv,Yh,jh,WE,Uv,Zm,Qm,eg,Xo=0,Ov=256,KE=[],CN=[],PN="varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}";function IN(){let n={type:fn,format:Fn,minFilter:Ft,magFilter:Ft,depthBuffer:!1};qo=[new Jt(yn,yn,n),new Jt(yn,yn,n)],kv=new Jt(yn,yn,{depthBuffer:!1,minFilter:dt,magFilter:dt}),Yh=new bt({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:null},uK:{value:kv.texture},uShift:{value:new xe}},vertexShader:PN,fragmentShader:`uniform sampler2D uA,uK; uniform vec2 uShift; varying vec2 vU;
   void main(){ivec2 c=ivec2(gl_FragCoord.xy), s=ivec2(uShift); if(texelFetch(uK,c,0).r<.5){gl_FragColor=vec4(0.);return;}
    vec4 a=texelFetch(uA,clamp(c+s,ivec2(0),ivec2(${yn-1})),0); if(any(notEqual(clamp(c+s,ivec2(0),ivec2(${yn-1})),c+s)))a=vec4(0.);
    float sum=0., f=0.; for(int i=0;i<4;i++){ivec2 d=ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0), n=c+d; bool in_=n.x>=0&&n.y>=0&&n.x<${yn}&&n.y<${yn}&&texelFetch(uK,n,0).r>.5; vec4 b=in_?texelFetch(uA,clamp(n+s,ivec2(0),ivec2(${yn-1})),0):a; sum+=b.r; f+=b.b;}   // the edge of the pool throws waves back
    float v=a.g+(sum-4.*a.r)*${(1.1**2/dr**2*Ko).toFixed(4)}; v*=.982; vec2 e=min(vU,1.-vU); v*=mix(.86,1.,smoothstep(0.,.06,min(e.x,e.y)));
    float h=(a.r+v*${Ko.toFixed(6)})*.998; gl_FragColor=vec4(clamp(h,-.25,.25),clamp(v,-4.,4.),min(1.6,mix(a.b,f*.25,.16)*.978),1.);}`});let e=Ht.w*Ht.h,t=new ct;t.setAttribute("position",new Ye(new Float32Array(e*3),3));let i={transparent:!0,depthTest:!1,depthWrite:!1,blending:wl,blendSrc:Ha,blendDst:Ha,blendEquation:Qr},s="varying vec3 vI; void main(){vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.)discard; float k=(1.-r)*(1.-r), m=k*(1.-4.*r); gl_FragColor=vec4(vI.x*m,vI.y*m,vI.z*k,0.);}";jh=new bt({...i,uniforms:{uP0:{value:null},uP1:{value:null},uV0:{value:null},uJ:{value:Ht.J},uC:pr.c},vertexShader:`uniform sampler2D uP0,uP1,uV0,uJ; uniform vec2 uC; varying vec3 vI;
   void main(){ivec2 c=ivec2(gl_VertexID%${Ht.w},gl_VertexID/${Ht.w}); vec4 a=texelFetch(uP0,c,0), b=texelFetch(uP1,c,0), v=texelFetch(uV0,c,0), j=texelFetch(uJ,c,0); vec2 p=(j.xy+a.xz-uC)/${(Jo/2).toFixed(1)}; vI=vec3(0.); gl_PointSize=1.;
    if(b.w<a.w&&a.y<.25&&max(abs(p.x),abs(p.y))<1.){float e=clamp(length(v.xyz)/5.,.1,1.3)*(v.w>.5?.35:1.); float f=fract(a.w*97.+v.x*31.); vI=vec3(0.,-.62*e/(.6+f),.022*e); gl_PointSize=${(.36/dr).toFixed(2)}*(.45+.75*f); gl_Position=vec4(p,0.,1.);} else gl_Position=vec4(3.,3.,0.,1.);}`,fragmentShader:s}),Uv=new ps(t,jh),Uv.frustumCulled=!1;let r=new ct;Qm=new Ye(new Float32Array(Ov*3),3),eg=new Ye(new Float32Array(Ov*3),3),r.setAttribute("position",Qm),r.setAttribute("aI",eg),WE=new bt({...i,uniforms:{uC:pr.c},vertexShader:`attribute vec3 aI; uniform vec2 uC; varying vec3 vI; void main(){vI=aI; gl_PointSize=position.z*${(2/dr).toFixed(2)}; gl_Position=vec4((position.xy-uC)/${(Jo/2).toFixed(1)},0.,1.);}`,fragmentShader:s}),Zm=new ps(r,WE),Zm.frustumCulled=!1}function jo(n,e,t,i,s,r=0){Xo>=Ov||(Qm.setXYZ(Xo,n,e,t),eg.setXYZ(Xo,i,s,r),Xo++)}var LN=new bt({side:pt,depthTest:!1,depthWrite:!1,uniforms:{uC:pr.c},vertexShader:`uniform vec2 uC; void main(){vec3 w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=vec4((w.xz-uC)/${(Jo/2).toFixed(1)},0.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),JE=new er,qh=new I;function DN(){jm.getWorldDirection(qh);let n=Math.hypot(qh.x,qh.z)||1,e=jm.position.x+qh.x/n*6,t=jm.position.z+qh.z/n*6,i=pr.c.value;if(Yh.uniforms.uShift.value.set(0,0),Math.hypot(e-i.x,t-i.y)<2.5)return;let s=Math.round(e/dr)*dr,r=Math.round(t/dr)*dr;Yh.uniforms.uShift.value.set(Math.max(-9999,Math.min(9999,Math.round((s-i.x)/dr))),Math.max(-9999,Math.min(9999,Math.round((r-i.y)/dr)))),i.set(s,r),_n.setRenderTarget(kv),_n.clear(),_n.render(JE,$m)}var kn=24,Xl=new Float32Array(kn*2*3),Vl=n=>[0,2/3,1/3].map(e=>{let t=Math.max(0,Math.min(1,Math.abs(((n+e)%1+1)%1*6-3)-1));return t*t*(3-2*t)}),qE=[(n,e)=>Vl(.72+.14*Math.sin(e*.45+n*1.1)),(n,e)=>Vl(n*.09-e*.08),(n,e)=>{let t=e/2.5+n*.37,i=Math.floor(t),s=Math.max(0,(t-i-.75)*4);return Bv(Vl(i*.381+n*.618),Vl((i+1)*.381+n*.618),s)},(n,e)=>Vl(e*.05+n*.015)],Bv=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),zv=null,Wv=n=>{zv=n;for(let e of[Qh,ef,Wl?.material,Ja?.material])e&&(e.userData.disco=!0)};function NN(n){let e=zv?.S.on??0,t=Math.max(jt.led.value,e)*(1+e*1.4),i=n/30,s=Math.floor(i),r=Math.max(0,(i-s-.93)/.07);for(let a=0;a<kn*2;a++){let o=a%kn,c=Bv(qE[s%4](o,n),qE[(s+1)%4](o,n),r),l=c;if(e){let[u,h]=zv.pools(o,kn);l=Bv(c,Vl(u).map(f=>f*h),e)}Xl.set([l[0]*t,l[1]*.72*t,l[2]*1.35*t],a*3)}}var qv=()=>Xl.fill(0),YE=()=>({value:Array.from({length:kn},()=>new We(0,0,0,0))}),tg=YE(),$E=YE(),Qh,ef;function Xv(n){let e={uOn:n.on,uM:n.mat,uR:n.tex,uSky:{value:rn},uT:ra,uS:{value:Gv},uSim:pr.tex,uSimOn:pr.on,uC:pr.c},t=i=>new bt({uniforms:{...e,uJ:i,uLed:{value:i===tg?Xl.subarray(0,kn*3):Xl.subarray(kn*3)}},vertexShader:"varying vec3 vW; void main(){vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW; uniform float uOn,uT,uSimOn; uniform mat4 uM; uniform sampler2D uR,uSim; uniform vec3 uS; uniform vec2 uC; uniform vec4 uJ[${kn}]; uniform vec3 uLed[${kn}];
  ${Fl}${sg}${XE}
  // slope of the surface: small wind waves, each layer turned and moving on its own. layers that are too fine to see from here become roughness
  vec2 waves(vec2 p,float px,float g0,out float rough){vec2 g=vec2(0.); rough=0.; float k=1.9,a=.052; mat2 m=mat2(.8,.6,-.6,.8); vec2 q=p; mat2 M=mat2(1.); for(int i=0;i<5;i++){float fi=float(i), w=1.-smoothstep(.12,.5,px*k); if(w>0.){vec3 n=nd(q*k+vec2(uT*(.75+.30*fi),uT*.27*(fi+1.))*(mod(fi,2.)<.5?-1.:1.)); g+=(n.yz*M)*a*w;} rough+=a*a*(1.-w*w); q=m*q; M=m*M; k*=2.05; a*=1.02;} float s=.45+.95*g0; rough*=s*s; return g*s;}
  float tile(vec2 p){vec2 f=abs(fract(p*3.3)-.5); float w=fwidth(p.x)*3.3+fwidth(p.y)*3.3; return 1.-smoothstep(.478-w,.478+w,max(f.x,f.y))*clamp(1.-w*2.,0.,1.);}
  float caus(vec2 p){vec2 w=vec2(nd(p*1.7+uT*.2).x,nd(p*1.7-uT*.23+9.).x)*.9; float a=nd(p*3.6+w+uT*.45).x*.7+nd(p*7.1-w).x*.3, b=nd(p*4.3-w-uT*.4+7.).x*.7+nd(p*8.3+w+3.).x*.3; return pow(1.-abs(a-b)*1.5,5.);}
  float wt(vec2 p){vec2 e=abs(p-uC)/${Jo.toFixed(1)}; return uSimOn*smoothstep(.49,.40,max(e.x,e.y));}
  vec4 sim(vec2 p){return texture2D(uSim,(p-uC)/${Jo.toFixed(1)}+.5);}
  void main(){vec3 V=normalize(cameraPosition-vW); float d=length(cameraPosition-vW); vec2 p=vW.xz; float px=d*.0016/max(V.y,.06), g0=gustAt(p,uT), rough; vec2 g=waves(p,px,g0,rough); float foam=0., lens=0.;
   float near=wt(p); if(near>0.){float e=max(${dr.toFixed(4)},px*.7); vec4 s0=sim(p); float a=sim(p+vec2(e,0.)).r,b=sim(p-vec2(e,0.)).r,c=sim(p+vec2(0.,e)).r,f=sim(p-vec2(0.,e)).r; g+=vec2(a-b,c-f)/(2.*e)*near; foam=s0.b*near; lens=(4.*s0.r-a-b-c-f)/(e*e)*near;}
   // fountains outside the square: rings from a formula, uneven like the real ones
   if(near<1.)for(int i=0;i<${kn};i++){vec4 j=uJ[i]; if(j.w<.01)continue; vec2 o=p-j.xy; float q=length(o); if(q>6.)continue; vec2 n=o/max(q,.001); float u=nd(p*1.9+j.z+uT*.6).x, A=.16*(1.-near)*min(1.,j.w)*exp(-q*.75)*smoothstep(.05,.5,q)*(.3+1.2*u); g+=n*A*(cos(q*17.-uT*13.+j.z+u*5.)+.6*cos(q*9.-uT*8.+u*4.)); foam=max(foam,(1.-near)*min(1.,j.w)*exp(-q*q/(.10+.12*j.w))*.9);}
   vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(V,N),.02), sg=sqrt(rough); vec3 r=reflect(-V,N); r.y=abs(r.y)+sg*.7;
   vec3 A=uSky[6].rgb, c=skyAt(r)*skyDim(); if(uOn>.5){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w, k=N.xz*vec2(.20,.42)*(1.+4./(1.+d*.2)); u=clamp(u+k+vec2(0.,sg*.10),.002,.998); c=mix(c,textureLod(uR,u,clamp(sg*18.,0.,3.)).rgb,.86);}
   float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
   // the floor, seen through moving water. waves gather the sunlight into bright lines
   vec3 t=refract(-V,N,.752); float dep=.40/max(-t.y,.2); vec2 fl=p+t.xz*dep; float w=tile(fl); vec3 bed=mix(vec3(.030,.075,.10),mix(vec3(.030,.125,.215),vec3(.048,.170,.275),h1(floor(fl*3.3))),w); bed*=.58+.55*caus(fl)+clamp(lens*.035,-.3,1.3); vec3 ab=exp(-vec3(1.6,.55,.30)*dep*1.35); vec3 deep=(bed*ab*1.6+vec3(.006,.030,.055))*A, glow=vec3(0.);
   // the lamps of the fountains light the floor of the pool, the water and the foam
   if(uSky[6].w<.999)for(int i=0;i<${kn};i++){if(uJ[i].w<.01)continue; vec2 o=fl-uJ[i].xy; float q=dot(o,o); if(q>90.)continue; vec3 l=uLed[i]*smoothstep(90.,40.,q); deep+=l*(bed*ab*(13.*exp(-q*1.1)+1.1/(1.+q*.7))+vec3(.045)*exp(-q*.5)+vec3(1.1)*exp(-q*26.)); glow+=l*exp(-q*.6);}
   c=mix(deep,c,clamp(F,0.,1.)); vec3 H=normalize(V+uS); float nh=max(dot(N,H),0.), sh=mix(900.,120.,clamp(sg*9.,0.,1.)); c+=uSky[6].w*(vec3(9.,8.3,7.2)*pow(nh,sh)*(.2+F*3.)*2.*sh/900.+vec3(1.,.93,.8)*pow(nh,90.)*.07);
   // foam is made of bubbles: thick foam covers, thin foam breaks up into lace
   if(foam>.01){float b=nd(p*13.+g*.5+uT*.15).x*.55+nd(p*31.-uT*.2).x*.45, m1=smoothstep(b*1.1,b*1.1+.55,min(foam,.95)); c=mix(c,(vec3(1.35,1.55,1.70)*A+glow*.75)*(.62+.40*max(0.,dot(N,uS)))*(.72+.5*b),clamp(m1*.85+foam*.16,0.,.84));}
   float fg=smoothstep(150.,560.,d); if(fg>0.)c=mix(c,skyAt(-V)*skyDim(),fg); gl_FragColor=vec4(c,1.);${jE}}`});Qh=t(tg),ef=t($E)}function jv(n,e){CN.push(n);let t=n.geometry.attributes.position,i=n.geometry.index,s=new I,r=o=>(s.fromBufferAttribute(t,i?i.getX(o):o).applyMatrix4(n.matrixWorld),[s.x,s.z]);for(let o=0,c=i?i.count:t.count;o<c;o+=3)KE.push([r(o),r(o+1),r(o+2),e]);let a=new Ke(n.geometry,LN);a.matrixAutoUpdate=!1,a.matrix.copy(n.matrixWorld),a.frustumCulled=!1,JE.add(a)}function Yo(n,e){for(let[t,i,s,r]of KE){let a=(u,h)=>(h[0]-u[0])*(e-u[1])-(h[1]-u[1])*(n-u[0]),o=a(t,i),c=a(i,s),l=a(s,t);if(o>=0&&c>=0&&l>=0||o<=0&&c<=0&&l<=0)return r}return null}var Ht={w:192,h:1,n:0,J:null,K:null},ng=[],$h=[],Hv,Wl;function rg(n,e,t,i,s,r){let a=e==="rill"?$E:tg;n.slice(0,kn).forEach((o,c)=>{let l=t+i*((c*.618+.13)%1);a.value[c].set(o[2],-o[3],c*2.1,l),ng.push({x:o[2],z:-o[3],y:o[4],h:l,n:s,nozzle:r,seed:c*2.1+(e==="rill"?50:0)})})}var ag=Zh?450:1300,FN=`
uniform sampler2D uP,uV,uJ,uK; uniform float uT; uniform vec4 uMe; uniform float uDt;
layout(location=0) out highp vec4 oP; layout(location=1) out highp vec4 oV;
${sg}
vec4 rnd(vec2 p,float t){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099)+fract(t*vec4(.731,.417,.913,.559))); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx);}
void main(){ivec2 c=ivec2(gl_FragCoord.xy); vec4 P=texelFetch(uP,c,0), V=texelFetch(uV,c,0), J=texelFetch(uJ,c,0), K=texelFetch(uK,c,0);
 if(J.z<.01){oP=vec4(0.);oV=vec4(0.);return;}
 float dt=uDt, h=J.z; bool mist=K.y>.95, core=K.y<.66; vec4 r=rnd(gl_FragCoord.xy,uT); vec4 r2=rnd(gl_FragCoord.yx+71.,uT*1.37+3.);
 // air: big drops hardly notice it, the closed column shields itself on the way up, mist goes where the wind goes
 float gu=gustAt(J.xy,uT); vec3 air=vec3(WD.x,0.,WD.y)*(.35+2.6*gu)*(.35+.4*clamp(P.y,0.,1.6)); vec3 q=V.xyz-air; float k=mist?2.4:core?(V.y>0.?.018:.10):mix(.07,.17,K.z); V.xyz-=(vec3(0.,${Wo},0.)*(mist?.45:1.)+k*length(q)*q)*dt; vec3 at=P.xyz+V.xyz*dt; float age=P.w+dt;
 // you stand in the way: drops bounce off
 vec2 o=J.xy+at.xz-uMe.xz; float y=K.w+at.y-uMe.y, l=length(o); if(l<.30&&y>0.&&y<1.75&&uMe.w>.5){vec2 n=o/max(l,.01); at.xz+=n*(.31-l); float in_=dot(V.xz,n); V.xz+=n*(max(0.,-in_)*1.4+.5*r.x); V.y*=.55; V.xz+=(r.yz-.5)*.8;}
 bool down=at.y<0.&&V.y<0., gone=mist&&age>.8+1.3*K.z;
 if(!down&&!gone){oP=vec4(at,age);oV=V;return;}
 if(down&&!mist&&V.w<.5&&r.x<.38){   // a drop that lands throws up a few small ones
  float a=6.2832*r.y, s=.15+.75*r.z*r.z, e=min(1.,length(V.xyz)/5.); oV=vec4(cos(a)*s,(.5+1.7*r.w)*e,sin(a)*s,1.); oP=vec4(at.x,.004,at.z,0.); return;}
 // a new drop leaves the nozzle. the pressure is never quite steady, and drops that leave together share the same push
 float v0=sqrt(${(2*Wo).toFixed(2)}*h)*(1.+.035*h), tt=uT-dt*r.w, z=J.w, pu=1.+.055*sin(tt*3.1+z*3.)+.045*sin(tt*7.7+z)+.035*sin(tt*19.+z*5.); vec2 sway=vec2(sin(tt*6.3+z)+.6*sin(tt*13.7+z*2.),cos(tt*5.6+z*2.)+.6*sin(tt*16.1+z))*.0085;
 float a=6.2832*r.x, sp=core?.030*sqrt(-log(max(r.y,.02))):.03+.105*r.y*r.y; float v=v0*pu*(core?mix(.70,1.,pow(r2.x,.55)):mix(.72,1.05,r2.x)); if(mist){v*=.8;sp=.05+.07*r.y;}
 oV=vec4((cos(a)*sp+sway.x)*v0,v,(sin(a)*sp+sway.y)*v0,0.); vec2 at0=vec2(cos(a),sin(a))*r2.y*.016*min(1.,h+.3); oP=vec4(vec3(at0.x,K.x,at0.y)+oV.xyz*dt*r.w,dt*r.w*.5);}`;function kN(){let n=ng.reduce((f,d)=>f+d.n,0);Ht.n=n,Ht.h=Math.ceil(n/Ht.w);let e=Ht.w*Ht.h,t=new Float32Array(e*4),i=new Float32Array(e*4),s=new Float32Array(e*4),r=new Float32Array(e*4),a=1,o=0,c=()=>(a=a*16807%2147483647)/2147483647;for(let f of ng)for(let d=0;d<f.n;d++,o++){t.set([f.x,f.z,f.h,f.seed],o*4),i.set([f.nozzle,c(),c(),f.y],o*4);let p=Math.sqrt(2*Wo*f.h)*(.7+.3*c()),x=c()*2*p/Wo;s.set([(c()-.5)*.1*x,Math.max(.01,p*x-Wo/2*x*x),(c()-.5)*.1*x,x],o*4),r.set([0,p-Wo*x,0,0],o*4)}let l=f=>{let d=new fs(f,Ht.w,Ht.h,Fn,Nn);return d.needsUpdate=!0,d};Ht.J=l(t),Ht.K=l(i);let u={count:2,type:_n.extensions.has("EXT_color_buffer_float")?Nn:fn,format:Fn,minFilter:dt,magFilter:dt,depthBuffer:!1};$h=[new Jt(Ht.w,Ht.h,u),new Jt(Ht.w,Ht.h,u)],Hv=new bt({glslVersion:Mh,depthTest:!1,depthWrite:!1,uniforms:{uP:{value:l(s)},uV:{value:l(r)},uJ:{value:Ht.J},uK:{value:Ht.K},uT:{value:0},uDt:{value:Ko},uMe:{value:new We}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:FN});let h=new xl;h.setAttribute("position",new Ye(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),h.setIndex([0,1,2,0,2,3]),h.instanceCount=n,Wl=new Ke(h,new bt({transparent:!0,depthWrite:!1,side:pt,uniforms:{uP:{value:null},uV:{value:null},uJ:{value:Ht.J},uK:{value:Ht.K},uLate:{value:0},uS:{value:Gv},uSky:{value:rn},uLed:{value:Xl}},vertexShader:`uniform sampler2D uP,uV,uJ,uK; uniform float uLate; uniform vec3 uS; uniform vec3 uLed[${kn*2}]; varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){ivec2 c=ivec2(gl_InstanceID%${Ht.w},gl_InstanceID/${Ht.w}); vec4 P=texelFetch(uP,c,0),V=texelFetch(uV,c,0),J=texelFetch(uJ,c,0),K=texelFetch(uK,c,0); bool mist=K.y>.95, core=K.y<.66, bit=V.w>.5; float h=J.z, age=P.w;
    vec3 rel=P.xyz+V.xyz*uLate; rel.y=max(rel.y,.003); vec3 w=vec3(J.x,K.w,J.y)+rel; vec4 mv=viewMatrix*vec4(w,1.); vec3 vv=(viewMatrix*vec4(V.xyz,0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x);
    float big=min(1.,.30+h*.45), s, len, a; vK=bit?0.:core?1.:mist?2.:0.;
    if(mist){s=(.09+.20*age)*big*(.6+.8*K.z); len=1.; a=.055*smoothstep(0.,.12,age)*(1.-smoothstep(.5,.8+1.3*K.z,age));}
    else if(core&&!bit){float up=clamp(rel.y/h,0.,1.); s=mix(.020,.050,smoothstep(0.,.5,up))*big*(.55+.9*K.z); if(V.y<0.)s*=.72; len=1.+min(sl*.017/s,5.); a=V.y>0.?.62:.50;}
    else {s=(bit?mix(.0035,.008,K.z):mix(.005,.0125,K.z*K.z))*(.55+.45*big); len=1.+min(sl*.010/s,7.); a=.92;}
    float px=-mv.z*.00085; if(s<px){a*=max(.25,s/px); s=px;} a*=smoothstep(.12,.5,-mv.z);
    mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vB=K.z; vA=a; vD=-mv.z; vL=.5+.5*dot(normalize(rel.xz+vec2(.0001)),normalize(uS.xz))*smoothstep(0.,.03,length(rel.xz)); vC=uLed[int((J.w<50.?J.w:J.w-50.)/2.1+.5)+(J.w<50.?0:${kn})]*(1.25*exp(-rel.y*1.6)+.30); gl_Position=projectionMatrix*mv;}`,fragmentShader:ZE})),Wl.frustumCulled=!1,Wl.renderOrder=3,Vv.add(Wl)}var ZE=`varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL; ${Fl}${XE}
 void main(){float r=dot(vU,vU); if(r>1.)discard; float a; vec3 c;
  if(vK>1.5){a=vA*(1.-r)*(1.-r); c=vec3(1.5,1.68,1.85);}
  else if(vK>.5){float n=nd(vU*vec2(1.7,2.3)+vB*91.).x; a=vA*smoothstep(1.05,.25,r+(n-.5)*1.1); c=mix(vec3(.60,.80,1.02),vec3(1.95,1.95,1.93),smoothstep(.1,.95,vL*.62+n*.45+vU.y*.08));}
  else {a=vA*smoothstep(1.,.45,r); float g=length(vU-vec2(-.3,.35)); c=mix(vec3(1.25,1.45,1.65),vec3(.50,.72,.95),smoothstep(.75,.0,r)*.75)+vec3(2.6,2.5,2.3)*smoothstep(.42,.05,g);}
  c=c*uSky[6].rgb+vC*dot(c,vec3(.45)); c=mix(c,uSky[0].rgb,smoothstep(150.,560.,vD)); gl_FragColor=vec4(c,a);${jE}}`,ig=Zh?900:2200,og=Array.from({length:ig},()=>({t:9,life:0})),Nv=0,Kh,Jh,Ja,QE=new We(0,-99,0,0);function UN(){let n=new xl;n.setAttribute("position",new Ye(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),Kh=new ds(new Float32Array(ig*4),4),Jh=new ds(new Float32Array(ig*4),4);for(let e of[Kh,Jh])e.setUsage(_h);n.setAttribute("aP",Kh),n.setAttribute("aV",Jh),n.instanceCount=0,Ja=new Ke(n,new bt({transparent:!0,depthWrite:!1,side:pt,uniforms:{uSky:{value:rn},uJ:tg,uLed:{value:Xl.subarray(0,kn*3)}},vertexShader:`attribute vec4 aP,aV; uniform vec4 uJ[${kn}]; uniform vec3 uLed[${kn}]; varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec3 vv=(viewMatrix*vec4(aV.xyz,0.)).xyz; float sl=length(vv.xy), s=aP.w, k=floor(aV.w), a=fract(aV.w); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x); float px=-mv.z*.00085; if(s<px){a*=max(.3,s/px);s=px;} a*=k<.5?smoothstep(.10,.55,-mv.z):smoothstep(.45,1.5,-mv.z); float len=k>1.5?1.:1.+min(sl*(k>.5?.016:.012)/s,8.); mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vA=a; vK=k; vB=fract(aP.w*977.); vL=.65; vD=-mv.z; vC=vec3(0.); for(int i=0;i<${kn};i++){vec2 o=aP.xz-uJ[i].xy; vC+=uLed[i]*step(.01,uJ[i].w)*.8/(1.+dot(o,o)*1.2);} gl_Position=projectionMatrix*mv;}`,fragmentShader:ZE})),Ja.frustumCulled=!1,Ja.renderOrder=3,Vv.add(Ja)}var Tt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);function Km(n,e,t,i,s,r,a,o,c=0){let l=og[Nv];Nv=(Nv+1)%ig,Object.assign(l,{x:n,y:e,z:t,vx:i,vy:s,vz:r,s:a,kind:o,t:-c,life:o===2?Tt(.5,1.1):3,wy:Yo(n,t)??-.02})}function cg(n,e,t,i,s=0,r=0){let a=Math.min(1,i/5),o=Math.round((Zh?.45:1)*(60+1150*a)),c=Tt(6.28),l=.26+.1*a;jo(n,t,.7,-.15*a-.02,-2.2*a,.35+.6*a);for(let u=0;u<10;u++){let h=u*.628+c;jo(n+Math.cos(h)*.5,t+Math.sin(h)*.5,.22,.045*a,.5*a,.5*a)}Xh.push([.17,()=>jo(n,t,.5,.07*a,2.9*a,.6*a)]);for(let u=0;u<o;u++){let h=Tt(6.283),f=1+.45*Math.cos(h*7+c)+.25*Math.cos(h*12+c*2),d=Tt(),p=(1.1+4.3*a)*(.22+.78*d*d**.4)*(.6+.4*f),x=(.5+1.5*a)*(.35+.75*Tt())*(1.1-.35*d),m=l*Tt(.75,1.2),g=u%2&&d<.8&&a>.12?1:0;Km(n+Math.cos(h)*m,e+.01,t+Math.sin(h)*m,Math.cos(h)*x+s*.35,p*(g?.85:1),Math.sin(h)*x+r*.35,g?Tt(.005,.018):.0014+.004*Math.random()**2.5,g,Tt(.1))}for(let u=0;u<o*.22;u++){let h=Tt(6.283),f=Tt(.09);Km(n+Math.cos(h)*f,e+.02,t+Math.sin(h)*f,Tt(-.35,.35)+s*.2,Tt(1.2,2.2+3*a),Tt(-.35,.35)+r*.2,u%2?Tt(.002,.006):Tt(.012,.034),u%2?0:1,Tt(.17,.28))}for(let u=0;u<46*a;u++){let h=Tt(6.283);Km(n+Math.cos(h)*.3,e+.1,t+Math.sin(h)*.3,Math.cos(h)*Tt(.3,1),Tt(.8,2.6),Math.sin(h)*Tt(.3,1),Tt(.1,.26),2,Tt(.12))}}var Xh=[],qm=0,Xm=1;function Kv(n,e,t,i,s,r){let a=Math.hypot(s,r);if(a<.15)return qm=.3,!1;let o=Math.min(1,a/2.2),c=s/a,l=r/a;for(let f of[-1,1])jo(e+c*.24-l*f*.13,i+l*.24+c*f*.13,.17,0,1.9*o*n*60*.1,.035*o),jo(e-c*.18-l*f*.12,i-l*.18+c*f*.12,.16,0,-1.7*o*n*60*.1,.02*o);if(qm+=a*n,qm<.62)return!1;qm=0,Xm=-Xm;let u=e+c*.3-l*Xm*.13,h=i+l*.3+c*Xm*.13;jo(u,h,.24,-.012,-.5*o,.35*o);for(let f=0;f<(Zh?20:48)*o;f++){let d=Tt(6.283),p=Tt(.3,1);Km(u+Math.cos(d)*.1,t+.01,h+Math.sin(d)*.1,Math.cos(d)*p*.8+c*p*1.3*o,Tt(.5,1.9)*o,Math.sin(d)*p*.8+l*p*1.3*o,f%4?Tt(.0018,.0055):Tt(.008,.02),f%4?0:1,Tt(.05))}return!0}function ON(n){for(let e=Xh.length-1;e>=0;e--)(Xh[e][0]-=n)<=0&&(Xh[e][1](),Xh.splice(e,1));for(let e of og){if(e.t>=e.life||(e.t+=n,e.t<0))continue;let t=.35+2.6*jl(e.x,e.z),i=e.kind===2?2.2:e.kind?.05:.11,s=e.vx-Jm*t*.6,r=e.vz-Ym*t*.6,a=Math.hypot(s,e.vy,r)*i;e.vx-=s*a*n,e.vy-=(Wo*(e.kind===2?.35:1)+e.vy*a)*n,e.vz-=r*a*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<e.wy&&e.vy<0&&(Yo(e.x,e.z)!==null&&e.kind!==2&&jo(e.x,e.z,e.kind?.1:.07,0,e.kind?-.45:-.28,e.kind?.16:.05),e.life=0)}}function BN(n){let e=0;for(let t of og)t.t>=t.life||t.t<0||(Kh.setXYZW(e,t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n,t.kind===2?t.s*(1+t.t*1.5):t.s),Jh.setXYZW(e,t.vx,t.vy,t.vz,t.kind+(t.kind===2?.12*(1-t.t/t.life):t.kind?.62:.85)),e++);Ja.geometry.instanceCount=e,Ja.visible=e>0,e&&(Kh.needsUpdate=Jh.needsUpdate=!0)}var eT={palm:[6.6,.34,.34,.3,0,2],tree:[2.9,.085,.85,.055,.34,0],o_tree:[6.2,.2,.46,.15,.36,0],o_weep:[5.6,.17,.42,.13,.2,1],o_orch:[2.8,.08,.8,.06,.34,0],o_shrub:[.75,.035,1.3,.02,.3,0],o_bush:[.95,.03,1.2,.018,.28,0],o_bushf:[.8,.03,1.2,.018,.28,0],o_bushg:[1.5,.05,1,.025,.28,0],o_thuja:[1,.035,1.5,.01,.16,0]},Jv=Object.keys(eT),zN=`${sg}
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
}`;function HN(n){let e=n.index,t=n.attributes.position,i=t.count,s=new Int32Array(i).map((c,l)=>l),r=c=>{for(;s[c]!==c;)c=s[c]=s[s[c]];return c};for(let c=0;c<e.count;c+=3){let l=r(e.getX(c));s[r(e.getX(c+1))]=l,s[r(e.getX(c+2))]=l}let a=new Float32Array(i*4),o=new Float32Array(i*4);for(let c=0;c<i;c++){let l=r(c)*4;a[l]+=t.getX(c),a[l+1]+=t.getY(c),a[l+2]+=t.getZ(c),a[l+3]++}for(let c=0;c<i;c++){let l=r(c)*4,u=a[l+3],h=Math.sin((a[l]*12.99+a[l+1]*78.23+a[l+2]*37.72)/u)*43758.5;o.set([a[l]/u,a[l+1]/u,a[l+2]/u,h-Math.floor(h)],c*4)}n.setAttribute("aCard",new Ye(o,4))}function Yv(n,e){let t=eT[e.replace("~lo","")];if(!t)return;let i=n.material,s=i.clone(),r=i.onBeforeCompile,a=i.customProgramCacheKey(),o=t[5]!==2&&/^img:o_(leaf|shade|weep|flora)/.test(i.name);o&&HN(n.geometry),o&&(s.defines={...s.defines,USE_CARD:""});let c={value:new We(...t)},l={value:new xe(t[4],t[5])};s.onBeforeCompile=(u,h)=>{r.call(s,u,h),Object.assign(u.uniforms,{uT:ra,uTree:c,uLeaf:l}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+zN).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 swayed=position; sway(swayed,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=swayed;")},s.customProgramCacheKey=()=>a+"wind"+(o?1:0),n.material=s}function $v(n,e,t){_n=n,Vv=e,jm=t}function Zv(){if(UN(),ql=ng.length>0&&(_n.extensions.has("EXT_color_buffer_float")||_n.extensions.has("EXT_color_buffer_half_float")),ql&&(kN(),IN(),pr.on.value=1),ra.value=1,ql)for(let n=0;n<70;n++)tT()}function tT(){let n=_n.autoClear,e=_n.getRenderTarget();if(_n.autoClear=!1,ra.value=(ra.value+Ko)%7200,ql){let t=Hv.uniforms,[i,s]=$h;t.uT.value=ra.value,t.uMe.value.copy(QE),VE(Hv,s),jh.uniforms.uP0.value=t.uP.value,jh.uniforms.uV0.value=t.uV.value,t.uP.value=s.textures[0],t.uV.value=s.textures[1],jh.uniforms.uP1.value=s.textures[0],$h=[s,i],DN(),Yh.uniforms.uA.value=qo[0].texture,VE(Yh,qo[1]),qo.reverse(),_n.setRenderTarget(qo[0]),_n.render(Uv,$m),Xo&&(Zm.geometry.setDrawRange(0,Xo),Qm.needsUpdate=eg.needsUpdate=!0,_n.render(Zm,$m))}Xo=0,ON(Ko),_n.setRenderTarget(e),_n.autoClear=n}function Qv(n,e,t,i){let s=Math.min(.07,Math.max(0,n-GE));GE=n,NN(ra.value),QE.set(e,t,i,1),Wh+=s;let r=0;for(;Wh>=Ko&&r++<5;)Wh-=Ko,tT();if(ql){pr.tex.value=qo[0].texture;let a=Wl.material.uniforms;a.uP.value=$h[0].textures[0],a.uV.value=$h[0].textures[1],a.uLate.value=Wh}Ja&&BN(Wh)}var GN={get ok(){return ql},get drops(){return Ht.n},get bits(){return og.filter(n=>n.t<n.life).length},read(){let n=new Float32Array(yn*yn*4),e=new Uint16Array(yn*yn*4);_n.readRenderTargetPixels(qo[0],0,0,yn,yn,e);for(let t=0;t<e.length;t++)n[t]=Do.fromHalfFloat(e[t]);return n},SIM:yn,SIZE:Jo,centre:pr.c.value};var ry={};Ln(ry,{again:()=>fg,debug:()=>qN,init:()=>ny,paint:()=>iy,reach:()=>hg,show:()=>sy});var mr=48,VN=640,lg={x0:-8.5,x1:48.5,y0:-4,y1:22},rT=[0,2.75,5.3,8.55,11.8,-3.5],Qo=new Map,Ya=new Ns,ty="#24303a",WN=new $t({color:ty,side:gn,toneMapped:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-400}),mi=null,aT,Zo,oT=[0,0,0],ug=0,$o=0,nT="",iT=0;function ny(n){mi=n,Zo=mi.canvas,aT=Zo.getContext("2d")}var cT=n=>{let e=0;return n<-1.2?5:(rT.forEach((t,i)=>{i<5&&n>t-1.2&&(e=i)}),e)};function sT(n,e,t,i,s,r,a,o,c){let{R:l,sc:u}=mi,h=l.getDrawingBufferSize(new xe),f=l.getPixelRatio(),d=Math.min((i-e)/(s-t)*VN*(c?1.1:1),h.x),p=Math.floor(Math.min(d,h.y*(i-e)/(s-t))),x=Math.floor(p*(s-t)/(i-e));Object.assign(Ya,{left:-(i-e)/2,right:(i-e)/2,top:(s-t)/2,bottom:-(s-t)/2,near:a,far:o}),Ya.position.set((e+i)/2,r,-(t+s)/2),Ya.rotation.set(-Math.PI/2,0,0),Ya.updateProjectionMatrix(),Ya.updateMatrixWorld();let{near:m,far:g}=u.fog,v=l.toneMappingExposure,M=mi.U.on.value,_=l.autoClear,w=l.getClearColor(new ce),y=mi.sky;u.fog.near=1e7,u.fog.far=2e7,mi.U.on.value=0,y.visible=!1,l.toneMappingExposure=c?1.25:.8,l.setClearColor(ty),mi.lod(!1,Ya),l.setViewport(0,0,p/f,x/f),l.setScissor(0,0,p/f,x/f),l.setScissorTest(!0),l.clear(),l.autoClear=!1,mi.day(()=>l.render(u,Ya)),c&&(u.overrideMaterial=WN,l.render(u,Ya),u.overrideMaterial=null);let b=document.createElement("canvas");b.width=p,b.height=x,b.getContext("2d").drawImage(l.domElement,0,l.domElement.height-x,p,x,0,0,p,x),l.setScissorTest(!1),l.setViewport(0,0,h.x/f,h.y/f),l.autoClear=_,l.setClearColor(w),l.toneMappingExposure=v,y.visible=!0,mi.U.on.value=M,u.fog.near=m,u.fog.far=g,Qo.set(n,{c:b,x0:e,y0:t,x1:i,y1:s})}function iy(){if(!mi)return;let[n,e,t]=oT,i=mi.outside();if(ug--,!i){let c=cT(t),l="f"+c;Qo.has(l)||(sT(l,lg.x0,lg.y0,lg.x1,lg.y1,rT[c]+2.15,.01,c===1?5.2:2.6,!0),ug=20);return}let s=null,r=46,a=Math.floor(n/mr),o=Math.floor(e/mr);for(let c=a-1;c<=a+1;c++)for(let l=o-1;l<=o+1;l++){if(Qo.has(c+","+l))continue;let u=Math.hypot(Math.max(c*mr-n,0,n-(c+1)*mr),Math.max(l*mr-e,0,e-(l+1)*mr));u<r&&(r=u,s=[c,l])}s&&(r===0||ug<=0)&&(sT(s.join(),s[0]*mr,s[1]*mr,(s[0]+1)*mr,(s[1]+1)*mr,95,1,130,!1),ug=8)}function sy(n,e,t,i){oT=[n,e,t];let s=performance.now();if(!mi||s-iT<30)return;iT=s;let r=mi.outside(),a=cT(t),o=Zo.clientWidth;if(!o)return;let c=Math.min(devicePixelRatio||1,2),l=Math.round(o*c);Zo.width!==l&&(Zo.width=Zo.height=l);let u=r?27:10.5;$o=$o?$o+(u-$o)*.12:u;let h=l/2/$o,f=aT;f.setTransform(1,0,0,1,0,0),f.fillStyle=ty,f.fillRect(0,0,l,l),f.imageSmoothingQuality="high",f.translate(l/2,l/2),f.rotate(i),f.scale(h,h);let d=_=>f.drawImage(_.c,_.x0-n,-(_.y1-e),_.x1-_.x0+.05,_.y1-_.y0+.05),p=$o*1.02;for(let[_,w]of Qo)_[0]!=="f"&&w.x1>n-p&&w.x0<n+p&&w.y1>e-p&&w.y0<e+p&&d(w);if(!r){f.fillStyle="rgba(20,28,36,.62)",f.fillRect(-p*2,-p*2,p*4,p*4);let _=Qo.get("f"+a);_&&d(_)}for(let[_,w,y,b]of mi.dots?.()??[])Math.hypot(_-n,w-e)>hg()||(f.globalAlpha=Math.abs(y-t)>2.2?.4:1,f.beginPath(),f.arc(_-n,e-w,4.2*l/132/h,0,7),f.fillStyle=b,f.fill(),f.lineWidth=1.6*l/132/h,f.strokeStyle="#fff",f.stroke());f.globalAlpha=1,f.setTransform(1,0,0,1,l/2,l/2);let x=l/132,m=i+Math.PI/2-.119,g=l/2-9*x;f.fillStyle="#fff",f.font=`700 ${10.5*x}px system-ui,sans-serif`,f.textAlign="center",f.textBaseline="middle",f.lineWidth=3*x,f.strokeStyle="rgba(16,24,32,.75)",f.strokeText("N",Math.sin(m)*g,-Math.cos(m)*g),f.fillText("N",Math.sin(m)*g,-Math.cos(m)*g);let v=f.createRadialGradient(0,0,0,0,0,34*x);v.addColorStop(0,"rgba(255,255,255,.75)"),v.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=v,f.beginPath(),f.moveTo(0,0),f.arc(0,0,34*x,-Math.PI/2-.62,-Math.PI/2+.62),f.fill(),f.beginPath(),f.arc(0,0,5.2*x,0,7),f.fillStyle="#e5482d",f.fill(),f.lineWidth=2*x,f.strokeStyle="#fff",f.stroke();let M="Map. You are "+(r&&t<2?"outside":"on: "+mi.level(t));M!==nT&&(nT=M,Zo.setAttribute("aria-label",M))}var hg=()=>$o*.94;function fg(){Qo.clear()}var qN={tiles:Qo};var dy={};Ln(dy,{init:()=>hy,show:()=>fy});var ji={tops:[{id:"tee",name:"T-shirt",src:"male_casualsuit04",print:1,colour:"#26282c"},{id:"fit",on:"f",name:"Fitted T-shirt",src:"female_casualsuit01",print:1,colour:"#c9d6cf"},{id:"long",name:"Long sleeves",src:"male_casualsuit02",print:1,colour:"#3f6b57"},{id:"hoodie",back:1,name:"Staff hoodie",src:"male_casualsuit02",own:1,colour0:"#26282c"},{id:"check",name:"Check shirt",src:"male_casualsuit03",own:1,gray:"dye"},{id:"blouse",on:"f",name:"Blouse",src:"female_elegantsuit01",colour:"#e8e2d4"},{id:"field",name:"Field jacket",src:"male_casualsuit05",own:1,gray:"solid"},{id:"suit",name:"Suit jacket",src:"male_elegantsuit01",own:1,gray:"solid",key:1},{id:"dinner",name:"Dinner jacket",src:"toigo_suit_with_dinner_jacket",own:1,gray:"solid",key:1},{id:"double",on:"f",name:"Double breasted",src:"toigo_female_double-breasted_suit",own:1,gray:"solid",key:1},{id:"blazer",on:"f",name:"Fitted blazer",src:"toigo_female_suit",own:1,gray:"solid",key:1},{id:"shirt",name:"Shirt and jeans",src:"male_casualsuit01",own:1,gray:"dye",whole:1},{id:"overall",name:"Overalls",src:"male_worksuit01",own:1,gray:"dye",whole:1},{id:"robe",on:"f",name:"Robe",src:"mindfront_kimono",own:1,gray:"dye",whole:1},{id:"dress",on:"f",name:"Long dress",src:"aethelraed_flapper_dress",own:1,gray:"solid",whole:1},{id:"midi",on:"f",name:"Midi dress",src:"toigo_halter_dress_midi",own:1,gray:"solid",whole:1},{id:"santa",made:"santa",name:"Santa coat",colour:"#b0131d"}],legs:[{id:"jeans",name:"Jeans",src:"male_casualsuit04",own:1,gray:"dye"},{id:"leggings",name:"Leggings",src:"female_sportsuit01",colour:"#2e3138"},{id:"pleat",name:"Suit trousers",src:"male_elegantsuit01",own:1,gray:"solid"},{id:"skirt",on:"f",name:"Skirt",src:"female_elegantsuit01",own:1,gray:"solid"},{id:"pencil",on:"f",name:"Pencil skirt",src:"toigo_female_suit",own:1,gray:"solid"},{id:"santa",made:"santa",name:"Santa trousers",colour:"#a5121b"}],shoes:[{id:"s1",name:"Brown leather shoes",src:"shoes01",own:1},{id:"s2",name:"Camouflage trainers",src:"shoes02",own:1},{id:"s3",name:"Black shoes",src:"shoes03",own:1},{id:"s4",name:"Black shoes with socks",src:"shoes04",own:1},{id:"s5",name:"Striped trainers",src:"shoes05",own:1},{id:"s6",name:"Blue trainers",src:"shoes06",own:1},{id:"santa",made:"santa",name:"Santa boots",colour:"#2a2726"}],hair:[{id:"bald",name:"No hair",src:""},{id:"crop",on:"m",name:"Cropped",src:"short04"},{id:"short",on:"m",name:"Short",src:"short01"},{id:"fringe",on:"m",name:"Short fringe",src:"short02"},{id:"swept",name:"Swept",src:"short03"},{id:"slick",on:"m",name:"Slicked back",src:"culturalibre_hair_02"},{id:"tousled",on:"m",name:"Tousled",src:"culturalibre_hair_05"},{id:"afro",name:"Afro",src:"afro01"},{id:"bob",on:"f",name:"Bob",src:"bob02"},{id:"layers",on:"f",name:"Layered bob",src:"bob01"},{id:"blunt",on:"f",name:"Blunt bob",src:"toigo_blunt_bob"},{id:"bangs",on:"f",name:"Bob with fringe",src:"toigo_blunt_bob_with_bangs"},{id:"angled",on:"f",name:"Angled bob",src:"toigo_inverted_bob"},{id:"curl",on:"f",name:"Curled bob",src:"toigo_curled_under_bob_with_bangs"},{id:"pony",on:"f",back:1,name:"Ponytail",src:"ponytail01"},{id:"braid",on:"f",back:1,name:"Braid",src:"braid01"},{id:"twin",on:"f",back:1,name:"Two braids",src:"elvs_double_mh_braid"},{id:"crown",on:"f",back:1,name:"Braided bun",src:"elvs_reverse_french_braid_bun"},{id:"bun",on:"f",back:1,name:"Low bun",src:"rehmanpolanski_hair_bun_brown"},{id:"wavy",on:"f",name:"Long",src:"long01"},{id:"sleek",on:"f",name:"Long and straight",src:"culturalibre_hair_01"}],hats:[{id:"none",name:"No hat"},{id:"santa",made:"santa",name:"Santa hat",colour:"#b0131d"}],eyes:[{id:"darkbrown",name:"Dark brown",src:"darkbrown"},{id:"blackbrown",name:"Black brown",src:"blackbrown"},{id:"brown",name:"Brown",src:"brown"},{id:"brownlight",name:"Light brown",src:"brownlight"},{id:"green",name:"Green",src:"green"},{id:"bluegreen",name:"Blue green",src:"bluegreen"},{id:"grey",name:"Grey",src:"grey"},{id:"lightblue",name:"Light blue",src:"lightblue"},{id:"blue",name:"Blue",src:"blue"},{id:"deepblue",name:"Violet",src:"deepblue"},{id:"ice",name:"Pale green",src:"ice"}],colours:{cloth:["#f2f2ee","#c9c1b2","#8d9196","#26282c","#7c1f2b","#c0392f","#d8712f","#d8a13c","#a3de83","#3f6b57","#4f9a94","#7fb2d6","#33507a","#1d2747","#6a4a86","#d79aa8","#7b4a3a"],hair:["#1c1614","#2a2220","#3a2419","#5b3a26","#8a6844","#c49a5c","#e4cf9c","#a4553a","#77716c","#d6d3ce","#33507a","#4f9a94","#6a4a86","#c04f7a"],skin:["#eac3aa","#ddae8c","#c99672","#b97f58","#95603f","#74462d","#55321f","#3b241a"]},cast:[{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"fringe",eyes:"brown",topc:"#26282c",hairc:"#2a2220",beard:.5,print:1},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"sleek",eyes:"brownlight",topc:"#7b4a57",legsc:"#8b8782",hairc:"#3a2419"},{sex:"m",top:"tee",legs:"jeans",shoes:"s3",hair:"short",eyes:"darkbrown",topc:"#d8a13c",hairc:"#1c1614",beard:.35},{sex:"f",top:"fit",legs:"jeans",shoes:"s4",hair:"pony",eyes:"green",topc:"#c9d6cf",hairc:"#4a3022"},{sex:"m",top:"tee",legs:"jeans",shoes:"s2",hair:"tousled",eyes:"darkbrown",topc:"#e6e3dc",hairc:"#2a2220",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"afro",eyes:"darkbrown",topc:"#e8e2d4",legsc:"#3a3d44",hairc:"#241a17"},{sex:"m",top:"shirt",legs:"jeans",shoes:"s5",hair:"crop",eyes:"brownlight",hairc:"#8a6844",beard:.3},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"crown",eyes:"darkbrown",topc:"#cfc4b0",legsc:"#2e3138",hairc:"#241a17",glasses:1},{sex:"m",top:"check",legs:"jeans",shoes:"s1",hair:"crop",eyes:"darkbrown",hairc:"#2a2220",beard:.75},{sex:"f",top:"blazer",legs:"pencil",shoes:"s6",hair:"wavy",eyes:"brown",hairc:"#3a2419"},{sex:"m",top:"suit",legs:"pleat",shoes:"s3",hair:"slick",eyes:"brown",hairc:"#77716c",beard:.4},{sex:"f",top:"fit",legs:"jeans",shoes:"s2",hair:"braid",eyes:"darkbrown",topc:"#b5483f",hairc:"#201715"},{sex:"m",top:"field",legs:"jeans",shoes:"s4",hair:"short",eyes:"darkbrown",hairc:"#1d1614"},{sex:"f",top:"fit",legs:"jeans",shoes:"s5",hair:"bob",eyes:"blue",topc:"#33507a",legsc:"#4a4a50",hairc:"#a4553a"},{sex:"m",top:"overall",legs:"jeans",shoes:"s3",hair:"fringe",eyes:"brown",hairc:"#4a423d",beard:.9},{sex:"f",top:"long",legs:"jeans",shoes:"s6",hair:"angled",eyes:"darkbrown",topc:"#3c5a52",legsc:"#c9c1b2",hairc:"#2a2220"},{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"crop",eyes:"blue",topc:"#3f6b57",hairc:"#4b3527",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"bun",eyes:"darkbrown",topc:"#4f9a94",hairc:"#1f1715"},{sex:"m",top:"tee",legs:"jeans",shoes:"s4",hair:"tousled",eyes:"darkbrown",topc:"#8f3f3a",hairc:"#1d1a1a"},{sex:"f",top:"fit",legs:"jeans",shoes:"s1",hair:"bangs",eyes:"darkbrown",topc:"#e0c9c9",hairc:"#1e1a1c"},{name:"Santa",sex:"m",top:"santa",legs:"santa",shoes:"santa",hair:"tousled",hat:"santa",eyes:"blue",hairc:"#f4f1ea",beard:.5,whiskers:"santa"}]};var ay=ji.cast.length,dg=n=>`hsl(${30+Math.round(n*111)%300} 72% 46%)`,jN=["top","legs","shoes","hair","hat"],KN=["topc","legsc","shoesc","hairc","hatc","skin"],JN={top:"tops",legs:"legs",shoes:"shoes",hair:"hair",hat:"hats",eyes:"eyes"},YN={top:"tee",legs:"jeans",shoes:"s1",hair:"crop",hat:"none"},$N=["eyes","beard","whiskers","glasses","print"],oy=n=>ji[JN[n]],oa=(n,e)=>oy(n).find(t=>t.id===e);function $a(n){if(!n||typeof n!="object")return null;let e={};for(let t of jN)oa(t,n[t])&&(e[t]=n[t]);for(let t of KN)typeof n[t]=="string"&&/^#[0-9a-f]{6}$/i.test(n[t])&&(e[t]=n[t].toLowerCase());return Object.keys(e).length?e:null}var ec=(n,e)=>{let t=ji.cast[n]??ji.cast[0],i={...YN,...e??t};for(let s of $N)i[s]=t[s];return i},aa={wide:10,w:144,h:160,parts:["cast","tops","legs","shoes","hair","hats"]},lT=(n,e)=>{for(let t of aa.parts){if(t===n)return[e%aa.wide,Math.floor(e/aa.wide)];e+=ji[t].length}},cy=aa.parts.reduce((n,e)=>n+ji[e].length,0);var ly={school:{at:[22,-3],say:"The school is this way",here:[[-20,-66],[60,-66],[60,30],[-20,30]]},dorms:{at:[165,-345],say:"The student residence is this way",here:[[103,-226],[103,-218],[116,-212],[172,-216],[228,-223],[213,-326],[250,-337],[241,-396],[213,-390],[192,-558],[76,-540],[97,-459],[114,-337],[119,-284]]}},uT=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[a,o]=t[s],[c,l]=t[r];o>e!=l>e&&n<(c-a)*(e-o)/(l-o)+a&&(i=!i)}return i},ZN=matchMedia("(prefers-reduced-motion: reduce)"),Kl=n=>Math.atan2(Math.sin(n),Math.cos(n)),sf=n=>(Kl(n)*180/Math.PI).toFixed(1),gg=(n,e)=>{n.was!==e&&n.setAttribute("transform",n.was=e)},mg,fT,dT,pT,uy={},tf="",tc=0,hT=0,pg=new Map;function hy(n,e={}){mg=n,uy=e,fT=n.querySelector(".pin"),dT=n.querySelector(".icon"),pT=n.querySelector(".others")}var QN=.245,eF=.085,tF=.14,nF=[.15,.2],iF=[.3,.38];function sF(n){n.sort((r,a)=>r.dir-a.dir);let e=0,t=-1;n.forEach((r,a)=>{let o=n[(a||n.length)-1],c=a?r.dir-o.dir:r.dir-o.dir+Math.PI*2;c>t&&(t=c,e=a)});let i=[],s=null;for(let r=0;r<n.length;r++){let a=n[(e+r)%n.length],o=s?.at(-1),c=o&&nf.get(a.id)!==void 0&&nf.get(a.id)===nf.get(o.id)?1:0;s&&Kl(a.dir-o.dir)<nF[c]&&Kl(a.dir-s[0].dir)<iF[c]?s.push(a):i.push(s=[a])}return nf.clear(),i.map(r=>{let a=Math.min(...r.map(o=>o.id));for(let o of r)nf.set(o.id,a);return{key:a,n:r.length,look:r[0].look,true:Math.atan2(r.reduce((o,c)=>o+Math.sin(c.dir),0),r.reduce((o,c)=>o+Math.cos(c.dir),0))}})}var nf=new Map;function rF(){let n=document.createElementNS("http://www.w3.org/2000/svg","g");return n.innerHTML='<g class="size"><path stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><text text-anchor="middle" dy=".36em" fill="#fff"/></g>',pT.append(n),{g:n,path:n.querySelector("path"),text:n.querySelector("text"),side:0,at:null,was:""}}function aF(n,e,t,i){let s=uy.reach?.()??0,r={1:[],[-1]:[]},a=[],o=new Set;for(let c of uy.people?.()??[]){let l=c.now.x-n,u=c.now.y-e;Math.hypot(l,u)>s&&a.push({id:c.id,look:c.look,dir:Math.atan2(l,u)})}for(let c of sF(a)){let l=pg.get(c.key);l||pg.set(c.key,l=rF()),o.add(c.key),l.true=c.true,l.half=c.n>1?tF:eF;let u=c.n+"|"+c.look;if(l.was!==u){l.was=u;let f=c.n>1;l.path.setAttribute("d",f?"M0-16.5 7.2-5.4A9 9 0 1 1-7.2-5.4Z":"M0-12 4.9-3.5A6 6 0 1 1-4.9-3.5Z"),l.path.setAttribute("fill",f?"#16201b":dg(c.look)),l.text.textContent=f?c.n:"",l.g.dataset.n=c.n}let h=Kl(l.true-tc);(!l.side||Math.abs(h)>.43)&&(l.side=h<0?-1:1),l.off=h*l.side,r[l.side].push(l)}for(let[c,l]of pg)o.has(c)||(l.g.remove(),pg.delete(c));for(let c of[1,-1]){let l=QN;for(let u of r[c].sort((h,f)=>h.off-f.off)){let h=Math.max(u.off,l+u.half),f=tc+h*c;l=h+u.half,u.at=u.at===null?f:u.at+Kl(f-u.at)*i,gg(u.g,`rotate(${sf(u.at+t)}) translate(0 -70) rotate(${sf(u.true-u.at)})`),gg(u.text,`rotate(${sf(-u.true-t)})`)}}}function fy(n,e,t){if(!mg)return;let i=performance.now(),s=Math.min(.1,(i-hT)/1e3);hT=i;let r=uT(n,e,ly.school.here)?"dorms":uT(n,e,ly.dorms.here)?"school":tf||"school",a=ly[r],o=Math.atan2(a.at[0]-n,a.at[1]-e),c=!tf,l=ZN.matches?1:1-Math.exp(-s*7);r!==tf&&(tf=r,mg.dataset.to=tf,mg.setAttribute("aria-label",a.say)),tc=c?o:tc+Kl(o-tc)*l,gg(fT,`rotate(${sf(tc+t)}) translate(0 -64)`),gg(dT,`rotate(${sf(-tc-t)})`),aF(n,e,t,l)}var Yg={};Ln(Yg,{call:()=>B_,chat:()=>H_,debug:()=>uk,door:()=>z_,dots:()=>K_,enter:()=>X_,init:()=>G_,live:()=>ys,near:()=>Xg,net:()=>Mf,people:()=>qg,preview:()=>V_,self:()=>W_,sits:()=>Kg,some:()=>jg,update:()=>au,wear:()=>q_});var Jl=17,my=22,oF=15,nc=(n=0,e=0,t=0)=>new I(n,e,t),gy=(n,e,t)=>Math.max(e,Math.min(t,n)),cF=(n,e,t)=>{let i=gy((t-n)/(e-n),0,1);return i*i*(3-2*i)},py=(n,e)=>nc(n[e*3],n[e*3+1],n[e*3+2]),MT=[[.027,.054,.088],[.022,.043,.078],[.024,.048,.086],[.022,.045,.08],[.019,.036,.066]],mT=.007;function wT(n,e){if(n.rig)return n.rig;let{src:t,idx:i,si:s,sw:r,h:a}=n,o=new Map,c=new Set;for(let M=0;M<a.skin;M++)for(let _=0;_<4;_++)s[M*4+_]===Jl&&r[M*4+_]>127&&(o.set(M,new Set),r[M*4+_]>250&&c.add(M));for(let M=0;M<a.lod[0];M+=3){let _=[t[i[M]],t[i[M+1]],t[i[M+2]]];for(let w of _)for(let y of _)w!==y&&o.has(w)&&o.has(y)&&o.get(w).add(y)}let l=new Map([...o.keys()].map(M=>[M,py(e,M)])),u=(M,_=9)=>{let w=new Map(M.map(b=>[b,0])),y=new Set(M);for(;y.size;){let b=null;for(let S of y)(b===null||w.get(S)<w.get(b))&&(b=S);if(y.delete(b),w.get(b)<_)for(let S of o.get(b)){let D=w.get(b)+l.get(b).distanceTo(l.get(S));D<(w.get(S)??9)-1e-9&&(w.set(S,D),y.add(S))}}return w},h=[...o.keys()].filter(M=>o.get(M).size&&!c.has(M)),f=u(h.length?h:[[...o.keys()].filter(M=>o.get(M).size).sort((M,_)=>l.get(_).y-l.get(M).y)[0]]),d=[];for(let M of[...f.keys()].filter(_=>[...o.get(_)].every(w=>f.get(w)<=f.get(_))).sort((_,w)=>f.get(w)-f.get(_)))d.length<5&&d.every(_=>l.get(_).distanceTo(l.get(M))>.012)&&d.push(M);let p=d.reduce((M,_)=>M.add(l.get(_)),nc()).divideScalar(5),x=d.reduce((M,_)=>l.get(M).distanceTo(p)>l.get(_).distanceTo(p)?M:_),m=[x,...d.filter(M=>M!==x).sort((M,_)=>l.get(M).distanceTo(l.get(x))-l.get(_).distanceTo(l.get(x)))],g=new Map;m.forEach((M,_)=>{for(let[w,y]of u([M],.12))c.has(w)&&y<(g.get(w)?.s??9)&&g.set(w,{f:_,s:y})});let v=m.map(M=>{let _=new Set([M]),w=[],y=[M];for(let b=0;b<5;b++){let S=[];for(let D of y)for(let R of o.get(D))_.has(R)||(_.add(R),S.push(R));y=S,b>1&&w.push({c:y,s:y.reduce((D,R)=>D+(g.get(R)?.s??0),0)/y.length})}return w});for(let M of g.values()){let _=MT[M.f];M.w=_.map((w,y)=>1-cF(w-mT*(1+y*.5),w+mT*(1+y*.5),M.s))}return n.rig={of:g,row:m,rings:v,corners:[...o.keys()].filter(M=>o.get(M).size)}}function ST(n,e){let t=n.of.get(e);if(!t||t.w[2]<=0)return null;let i=my+t.f*3,[s,r,a]=t.w,o=[Math.round((1-a)*255),Math.round((a-r)*255),Math.round((r-s)*255)];return{i:[Jl,i,i+1,i+2],w:[...o,255-o[0]-o[1]-o[2]]}}function ET(n,e,t){let i=nc(...t),s=MT.map(([f,d,p],x)=>{let m=[{p:py(e,n.row[x]),s:0},...n.rings[x].map(v=>({p:v.c.reduce((M,_)=>M.add(py(e,_)),nc()).divideScalar(v.c.length),s:v.s}))],g=v=>{let M=0;for(;M<m.length-2&&v>m[M+1].s;)M++;return m[M].p.clone().lerp(m[M+1].p,(v-m[M].s)/(m[M+1].s-m[M].s))};return[g(p),g(d),g(f),m[0].p]}),r=s[2][0].clone().sub(i).normalize(),a=s[1][0].clone().sub(s[4][0]);a.addScaledVector(r,-a.dot(r)).normalize();let o=a.clone().cross(r).normalize(),c=[],l=[],u=[];s.forEach(f=>{let d=0;for(let p=0;p<3;p++){c.push(f[p]);let x=f[p+1].clone().sub(f[p]).normalize(),m=Math.asin(gy(x.dot(o),-1,1)),g=x.dot(r)<0?Math.PI-m:m;u.push(g-d),d=g,l.push(x.cross(o).normalize())}});let h=s[2][0].distanceTo(i);return{w:i,line:s,along:r,up:a,out:o,spot:c,turn:l,hung:u,long:h,step:c.map((f,d)=>f.clone().sub(d%3?c[d-1]:i)),skin:(f,d)=>{let p=i.clone().addScaledVector(r,f).addScaledVector(a,d),x=nc(),m=-9;for(let g of n.corners){if((n.of.get(g)?.w[2]??0)>.5&&n.of.get(g).f)continue;x.set(e[g*3],e[g*3+1],e[g*3+2]).sub(p);let v=x.dot(o);Math.hypot(x.dot(r),x.dot(a))<.016&&v>m&&(m=v)}return p.addScaledVector(o,m)}}}var Os={at:[.87,-.004],sink:.003,dip:.4,yaw:.336,open:[[0,0,0],[8,10,6],[9,12,6],[11,13,7],[13,14,8]],hold:[[0,39,25],[0,10,12],[13,36,14],[19,44,17],[32,50,18]],size:[[0,53,-8],[-30,15,20],[-40,-8,50],[-65,48,5],[22,-5,-12]],thumb:{open:[.6,.75,.15],hold:[.85,.05,.68],size:[1.49,1.35,1.19]}},gT=new Xt,lF=new Xt,bT=nc(),xT=nc(),vT=new Se,yT=new Se;function TT(n,e,t,i,s){return vT.makeBasis(n.along,n.up,n.out).transpose(),yT.makeBasis(e,t,i).multiply(vT),s.setFromRotationMatrix(yT)}var AT=n=>n.touch??=n.skin(n.long*Os.at[0],Os.at[1]).addScaledVector(n.out,-Os.sink).sub(n.w),_T=(n,e,t,i=e,s=0)=>(bT.copy(n.line[0][1]).sub(n.line[0][0]).normalize(),xT.set(0,0,0).addScaledVector(n.along,e[0]+i[0]*s).addScaledVector(n.up,e[1]+i[1]*s).addScaledVector(n.out,e[2]+i[2]*s).normalize(),t.setFromUnitVectors(bT,xT));function RT(n,e,t,i,s=n.long){let r=gy(s/n.long,.7,1.4)-1;for(let a=0;a<oF;a++){let o=a/3|0,c=a%3,l=e[a].quaternion;if(!t){l.identity();continue}a?l.setFromAxisAngle(n.turn[a],((Os.open[o][c]*(1-i)+(Os.hold[o][c]+Os.size[o][c]*r)*i)*Math.PI/180-(o?n.hung[a]:0))*t):(_T(n,Os.thumb.open,gT).slerp(_T(n,Os.thumb.hold,lF,Os.thumb.size,r),i),l.identity().slerp(gT,t))}}var uF={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array},ic=new Map,vg=(n,e)=>(ic.has(n)||ic.set(n,e().catch(t=>{throw ic.delete(n),t})),ic.get(n)),yg=n=>vg(n,async()=>{let e=await ur(await xt("people:"+n)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s={h:i},r=4+t;for(let[a,o,c,l]of i.arrays){let u=uF[o],h=c*u.BYTES_PER_ELEMENT,f=new Uint8Array(l*h);for(let d=0;d<h;d++)for(let p=0;p<l;p++)f[p*h+d]=e[r+d*l+p];r+=l*h,s[a]=new u(f.buffer)}return s}),by=n=>vg("avif:"+n,()=>xt("people:"+n+":pic")),hF=n=>vg("pic:"+n,async()=>{let e=new zt(await Dl(await by(n)));return e.colorSpace=Mt,e.flipY=!1,e.anisotropy=4,e.needsUpdate=!0,e}).catch(e=>{throw ic.delete("avif:"+n),e}),xg=new Map,rf=new Set,fF=n=>{xg.set(n,(xg.get(n)??0)+1),rf.delete(n)},PT=n=>{let e=xg.get(n)-1;if(xg.set(n,e),!e)for(rf.add(n);rf.size>12;){let[t]=rf;rf.delete(t),ic.get("pic:"+t)?.then(i=>{i.dispose(),i.image?.close?.()},()=>{}),ic.delete("pic:"+t)}},LT=(n,e)=>{for(let t=e;t<n.length;t++)n[t]+=n[t-e];return n},DT=()=>yg("base").then(n=>(n.sum??=LT(n.mean,3),n)),NT=n=>vg("body:"+n,async()=>{let[e,t]=await Promise.all([DT(),yg("body_"+n)]),i=LT(t.pos,3),s=new Float32Array(i.length);for(let a=0;a<i.length;a++)s[a]=(e.sum[a]+i[a])*e.h.step;let r=wT(e,Float32Array.from(e.sum.subarray(0,e.h.skin*3),a=>a*e.h.step));return t.h.hand=ET(r,s,t.h.joints[Jl]),{P:s,h:t.h}});function bg(n,e,t){let i=new Float32Array(n.length);for(let s=0;s<e.length;s+=3){let r=t[e[s]]*3,a=t[e[s+1]]*3,o=t[e[s+2]]*3,c=n[a]-n[r],l=n[a+1]-n[r+1],u=n[a+2]-n[r+2],h=n[o]-n[r],f=n[o+1]-n[r+1],d=n[o+2]-n[r+2],p=l*d-u*f,x=u*h-c*d,m=c*f-l*h;for(let g of[r,a,o])i[g]+=p,i[g+1]+=x,i[g+2]+=m}return i}function dF(n,e){let t=n.ref.length/3,i=new Float32Array(t*3),s=n.h.wide,r=n.h.off,a=[0,1,2].map(o=>{let c=n.h.scale?.[o];return n.h.scale?c?Math.abs(e[c[0]*3+o]-e[c[1]*3+o])/c[2]:.1:1});for(let o=0;o<t;o++){let c=n.w[o*2]*s,l=n.w[o*2+1]*s,u=1-c-l,h=n.ref[o*3]*3,f=n.ref[o*3+1]*3,d=n.ref[o*3+2]*3;for(let p=0;p<3;p++)i[o*3+p]=e[h+p]*c+e[f+p]*l+e[d+p]*u+n.off[o*3+p]*r*a[p]}return i}function pF(n,e,t){let[i,s,r,a,o,c,l]=n.h.cap,u=n.h.scale.map((x,m)=>Math.abs(e[x[0]*3+m]-e[x[1]*3+m])/x[2]),h=n.w[0]*n.h.wide,f=n.w[1]*n.h.wide,d=[h,f,1-h-f],p=[0,1,2].map(x=>d.reduce((m,g,v)=>m+g*e[n.ref[v]*3+x],0));for(let x=0;x<t.length;x+=3){let m=(t[x]-p[0])/u[0]-i,g=(t[x+2]-p[2])/u[2]-r,v=(t[x+1]-p[1])/u[1]-s-a*g,M=Math.min(1,Math.max(0,(v+.035)/.035)),_=M*M*(3-2*M);if(!_)continue;let w=Math.min(v,l*.86),y=Math.hypot(m/o,g/c),b=.93*Math.sqrt(1-(Math.max(0,w)/l)**2),S=y>b?1-_*(1-b/y):1;t[x]=p[0]+(m*S+i)*u[0],t[x+2]=p[2]+(g*S+r)*u[2],t[x+1]=p[1]+(w+s+a*g*S)*u[1]}}function IT({X:n,g:e},t,i,s,r=()=>!0){let a=e.src,o=bg(n,e.idx.subarray(0,e.h.lod[0]),a),c=[],l=9,u=-9;for(let p=0;p<t.length/3;p++)r(p)&&(l=Math.min(l,t[p*3+1]),u=Math.max(u,t[p*3+1]));let h=(p,x)=>{if(p[1]<l-.03||p[1]>u+.03)return;let m=Math.hypot(...x)||1;c.push(...p,x[0]/m,x[1]/m,x[2]/m)},f=(p,x)=>[p[x*3],p[x*3+1],p[x*3+2]];for(let p=0;p<n.length/3;p++)h(f(n,p),f(o,p));for(let p=0;p<e.h.lod[0];p+=3){let x=[0,1,2].map(g=>a[e.idx[p+g]]),m=g=>[0,1,2].map(v=>x.reduce((M,_)=>M+g[_*3+v],0)/3);h(m(n),m(o))}let d=new Float32Array(c);for(let p=0;p<t.length/3;p++){if(!r(p))continue;let x=p*3,m=t[x],g=t[x+1],v=t[x+2],M=i[x],_=i[x+1],w=i[x+2],y=.0036,b=-1;for(let N=0;N<d.length;N+=6){let L=m-d[N],P=g-d[N+1],U=v-d[N+2],z=L*L+P*P+U*U;z>.0036||M*d[N+3]+_*d[N+4]+w*d[N+5]<=0||z<y&&(y=z,b=N)}if(b<0)continue;let S=(m-d[b])*d[b+3]+(g-d[b+1])*d[b+4]+(v-d[b+2])*d[b+5],D=Math.sqrt(Math.max(0,y-S*S)),R=Math.min(0,-s-S)*(1-Math.min(1,Math.max(0,(D-.012)/.04)));for(let N=0;N<3;N++)t[x+N]+=d[b+3+N]*R}}var mF={skin:"vec4 t=texture2D(map,vMapUv); vec3 c=t.rgb*tone; c=mix(c,hair*.53,clamp((1.-t.a)/.6*beard,0.,1.)*.92); c=mix(c,hair*.61,vZone*.9); diffuseColor.rgb*=c;",cloth:"vec4 t=texture2D(map,vec2(vMapUv.x,two>.5?vMapUv.y*.497+.0015:vMapUv.y)), g=two>.5?texture2D(map,vec2(vMapUv.x,vMapUv.y*.497+.5015)):t; vec4 dye=vZone>.5?vec4(1.,1.,1.,0.):dyeA; vec3 c=mix(t.rgb,min(vec3(1.),g.rgb*1.64)*dye.rgb,two>.5?dye.a*smoothstep(.5,.9,g.a):1.); c=mix(c,print.rgb,two>.5?0.:clamp((1.-t.a)/.6,0.,1.)*print.a); diffuseColor.rgb*=c;",hair:"vec4 t=texture2D(map,vMapUv); diffuseColor*=vec4(t.rgb*hair,t.a);",eyes:"diffuseColor.rgb*=texture2D(map,vMapUv*vec2(.25,.3333)+eye).rgb;"};function gF(n,e,t=0){let i=new Dn({map:e,roughness:n==="eyes"?.3:.78,side:n==="skin"||n==="eyes"?Ti:pt}),s=()=>({value:new ce(1,1,1)}),r=i.userData.u={tone:s(),hair:s(),beard:{value:0},dyeA:{value:new We},print:{value:new We},two:{value:t},eye:{value:new xe}};return n==="hair"&&Object.assign(i,{alphaTest:.42,alphaToCoverage:!0,blending:wl,blendSrc:Ha,blendDst:lh,blendSrcAlpha:lh,blendDstAlpha:Ha}),i.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float zone; varying float vZone;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vZone=zone;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vZone; uniform vec3 tone,hair; uniform float beard,two; uniform vec4 dyeA,print; uniform vec2 eye;`).replace("#include <map_fragment>",mF[n])},i.customProgramCacheKey=()=>"wear-"+n,i}var gr=new ce,Yl=(n,e)=>{e?(gr.set(e),n.set(gr.r,gr.g,gr.b,1)):n.set(1,1,1,0)};function af(n,e,t){let i=ec(e,t),s=n.parts,r=(l,u)=>i[u]??oa(l,i[l])?.colour,a=Math.max(0,oy("eyes").findIndex(l=>l.id===i.eyes));{let l=s.skin.userData.u;if(l.beard.value=i.beard??0,i.skin){gr.set(n.h.skin);let[u,h,f]=gr.toArray();gr.set(i.skin),l.tone.value.setRGB(Math.min(6,gr.r/u),Math.min(6,gr.g/h),Math.min(6,gr.b/f))}else l.tone.value.setRGB(1,1,1)}let o=i.hairc??"#2a2220";for(let l of["skin","hair","whiskers"])s[l]&&s[l].userData.u.hair.value.set(o);s.eyes.userData.u.eye.value.set(a%4*.25,Math.floor(a/4)/3),Yl(s.top.userData.u.dyeA.value,r("top","topc")),s.legs&&Yl(s.legs.userData.u.dyeA.value,r("legs","legsc")),Yl(s.shoes.userData.u.dyeA.value,r("shoes","shoesc")),s.hat&&Yl(s.hat.userData.u.dyeA.value,r("hat","hatc")),s.glasses&&Yl(s.glasses.userData.u.dyeA.value,"#22201f");let c=s.top.userData.u.print.value;Yl(c,"#f2f2ee"),c.w=i.print?1:0}var $l=(n,e)=>{let t=ec(n,e),i=oa("top",t.top).whole;return[n,t.top,i?"":t.legs,t.shoes,t.hair,t.hat,t.glasses?1:0].join()},bF=new Set([5,9,17,12,13,20,21]);function FT(n,e,t){return[["skin","base","body_"+n],["eyes","eyes","eyes"],["top","tops_"+e.top],...t?[]:[["legs","legs_"+e.legs]],["shoes","shoes_"+e.shoes],...e.hair==="bald"?[]:[["hair","hair_"+e.hair]],...e.hat==="none"?[]:[["hat","hats_"+e.hat]],...e.whiskers?[["whiskers","whiskers_"+e.whiskers]]:[],...e.glasses?[["glasses","glasses"]]:[]]}function xy(n){return Promise.all([yg(n),by(n)])}function kT(n,e){let t=ec(n,e);return Promise.all(FT(n,t,oa("top",t.top).whole).map(([i,s,r=s])=>i==="skin"?Promise.all([NT(n),by(r)]):xy(s)))}var ca=new Map;function vy(n){for(let[e,t]of ca)n.has(e)||(ca.delete(e),t.then(i=>i?.free(),()=>{}))}function yy(n,e){let t=$l(n,e);if(!ca.has(t)){let i=OT(n,e);ca.set(t,i),i.catch(()=>{ca.get(t)===i&&ca.delete(t)})}return ca.get(t)}async function UT(n,e,t){let i=$l(n,e),s=ca.get(i);if(!s)return OT(n,e,t);ca.delete(i);let r=await s;return af(r,n,e),r}async function OT(n,e,t){let i=ec(n,e),s=oa("top",i.top).whole,r=FT(n,i,s),a=r.map(([,o,c=o])=>c);a.forEach(fF);try{return await xF(n,i,e,s,r,()=>a.forEach(PT),t)}catch(o){throw a.forEach(PT),o}}async function xF(n,e,t,i,s,r,a){let[o,...c]=await Promise.all([NT(n),...s.map(async([L,P,U=P])=>{let[z,B]=await Promise.all([L==="skin"?DT():yg(P),hF(U)]);return{k:L,g:z,map:B}})]),l=o.P,u=c[0].g.h.skin;if(a?.())return r(),null;let h=new Uint8Array(u),f=new Uint8Array(u);for(let{g:L}of c){if(L.hide)for(let P=0;P<u;P++)h[P]|=L.hide[P];if(L.scalp)for(let P=0;P<u;P++)f[P]=Math.max(f[P],L.scalp[P])}let d=0;for(let L of c)L.X=L.k==="skin"?l:dF(L.g,l),L.at=d,d+=L.g.src.length;{let L=G=>c.find(ie=>ie.k===G),P=L("top"),U=L("legs"),z=L("hat"),B=L("hair"),H=c[0],J=G=>bg(G.X,G.g.idx.subarray(0,G.g.h.lod[0]),G.g.src);z&&B&&pF(z.g,l,B.X),U&&IT(P,U.X,J(U),.006),H.X=l.slice(0,u*3);let{idx:X,src:Q,si:pe,h:Me}=H.g,Je=new Uint8Array(u);for(let G=0;G<Me.lod[0];G+=3){let ie=[0,1,2].map(me=>Q[X[G+me]]);if(!ie.every(me=>h[me]))for(let me of ie)bF.has(pe[me*4])||(Je[me]=1)}IT(P,H.X,J(H),.007,G=>Je[G])}let p=9;for(let L of c)if(L.k==="legs"||L.k==="top"&&i)for(let P=1;P<L.X.length;P+=3)p=Math.min(p,L.X[P]);let x=new Float32Array(d*3),m=new Int8Array(d*3),g=new Uint16Array(d*2),v=new Uint8Array(d*4),M=new Uint8Array(d*4),_=new Uint8Array(d),w=[[],[],[]],y=[[],[],[]],b={},S=[];c.forEach(({k:L,g:P,map:U,X:z,at:B},H)=>{let J=P.src.length,X=bg(z,P.idx.subarray(0,P.h.lod[0]),P.src),Q=bg(z,P.idx.subarray(P.h.lod[0]),P.src);for(let G=0;G<X.length;G+=3)if(!X[G]&&!X[G+1]&&!X[G+2])for(let ie=0;ie<3;ie++)X[G+ie]=Q[G+ie];for(let G=0;G<J;G++){let ie=P.src[G],me=127/(Math.hypot(X[ie*3],X[ie*3+1],X[ie*3+2])||1);for(let se=0;se<3;se++)x[(B+G)*3+se]=z[ie*3+se],m[(B+G)*3+se]=Math.round(X[ie*3+se]*me);for(let se=0;se<4;se++)v[(B+G)*4+se]=P.si[ie*4+se],M[(B+G)*4+se]=P.sw[ie*4+se];let Ce=L==="skin"&&ST(P.rig,ie);Ce&&(v.set(Ce.i,(B+G)*4),M.set(Ce.w,(B+G)*4)),_[B+G]=L==="skin"?f[ie]:P.zone?.[G]?255:0}g.set(P.uv,B*2);let pe=L==="shoes"&&p<(i?P.h.tall??.16:.16)?p+.022:null,Me=L==="skin"?G=>h[P.src[G[0]]]&&h[P.src[G[1]]]&&h[P.src[G[2]]]:pe===null?()=>!1:G=>Math.min(...G.map(ie=>z[P.src[ie]*3+1]))>=pe,Je=0;P.h.lod.forEach((G,ie)=>{let me=w[ie],Ce=me.length;for(let se=Je;se<Je+G;se+=3){let He=[P.idx[se],P.idx[se+1],P.idx[se+2]];Me(He)||me.push(He[0]+B,He[1]+B,He[2]+B)}Je+=G,y[ie].push([Ce,me.length-Ce,H])}),S.push(b[L]=gF(L==="skin"||L==="eyes"||L==="hair"?L:L==="whiskers"?"hair":"cloth",U,P.h.own??0))});let D={position:new Ye(x,3),normal:new Ye(m,3,!0),uv:new Ye(g,2,!0),skinIndex:new Ye(v,4),skinWeight:new Ye(M,4,!0),zone:new Ye(_,1,!0)},R=w.map((L,P)=>{let U=new ct;for(let z in D)U.setAttribute(z,D[z]);U.setIndex(new Ye(new Uint16Array(L),1));for(let z of y[P])z[1]&&U.addGroup(...z);return U.boundingSphere=new kt(new I(0,o.h.height/2,0),o.h.height*.75),U}),N={h:o.h,lod:R,parts:b,materials:S,free(){for(let L of R)L.dispose();for(let L of S)L.dispose();r()}};return af(N,n,t),N}var zT=Os,cf=2,ac=3,Ay=4,to={on:0,beat:0,for:null},Mn=(n,e,t)=>new I(n,e,t),Li=()=>new Xt,br=Mn(0,1,0),qn=Mn(1,0,0),Ki=Mn(0,0,1);var vF=1,HT=2,yF=3,_g=4,sc=(n,e,t)=>n+(e-n)*t,of=n=>n-Math.PI*2*Math.round(n/(Math.PI*2)),xs=(n,e,t)=>Math.max(e,Math.min(t,n)),Qa=(n,e,t)=>{let i=xs((t-n)/(e-n),0,1);return i*i*(3-2*i)},GT=null,qT=()=>GT??=xt("people:moves").then(ur).then(n=>JSON.parse(new TextDecoder().decode(n))).catch(n=>{throw GT=null,n}),Ry=()=>qT().catch(()=>{}),_y=new Map,_F=async(n,e)=>{let t=await qT();return _y.has(n)||_y.set(n,MF(e,t)),_y.get(n)},VT={LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"};function MF(n,e){let t=Object.fromEntries(e.bones.map((w,y)=>[w[0],y])),i=e.bones.map(w=>w[1]),s=n.joints.map(w=>Mn(...w)),r=s.map((w,y)=>i[y]<0?w.clone():w.clone().sub(s[i[y]])),a=e.bones.map(([w])=>VT[w]?s[t[VT[w]]].clone().sub(s[t[w]]).normalize():null);a[t.LeftHand]=a[t.LeftForeArm],a[t.RightHand]=a[t.RightForeArm];let o=(w,y)=>Li().setFromUnitVectors(a[t[w]],y.clone().normalize()),c=s[t.LeftUpLeg].y-s[t.LeftFoot].y,l=w=>Math.min(...["Left","Right"].flatMap(y=>{let b=Mn(0,0,0),S=[t[y+"UpLeg"],t[y+"Leg"],t[y+"Foot"],t[y+"ToeBase"]],D=w[t.Hips];for(let R of S)b.add(r[R].clone().applyQuaternion(D)),D=w[R],R===S[2]&&(b.foot=b.y-s[R].y);return[b.foot,b.y-s[S[3]].y]})),u=w=>{let y=a[t[w+"Foot"]],b=Math.atan2(y.x,y.z);return Li().setFromAxisAngle(br,xs(b,-.1,.1)-b)},h=w=>{let y=s[t[w+"UpLeg"]],b=s[t[w+"Foot"]],S=w==="Left"?1:-1,D=Math.atan2((b.x-y.x)*S,y.y-b.y);return Li().setFromAxisAngle(Ki,S*(D-xs(D,.07,.113)))},f=w=>(e.bones.forEach(([y],b)=>{w[b]??=w[i[b]]?.clone()??Li()}),w),d=w=>{let y=w.bones.length,b=w.rot.length/y/4,S=[],D=w.bones.map(B=>{let H=w.dir[B],J=/^(Left|Right)(.*)/.exec(B),X=H&&a[t[B]]?o(B,Mn(...H)):Li();return X.premultiply(Li().fromArray(w.bias[B]??[0,0,0,1])),J?.[2]==="Foot"&&!H&&X.premultiply(u(J[1])),/Leg$/.test(B)&&X.premultiply(h(J[1])),X});for(let B=0;B<b;B++){let H=[];w.bones.forEach((J,X)=>{H[t[J]]=Li().fromArray(w.rot,(B*y+X)*4).normalize().multiply(D[X])}),S.push({W:f(H),hips:Mn(...w.hips.slice(B*3,B*3+3)).multiplyScalar(c)})}let R=S.map(B=>B.hips.y+l(B.W)).sort((B,H)=>B-H)[1];for(let B of S)B.hips.y-=R;let N=S.reduce((B,H)=>B+H.hips.x,0)/b,L=S.reduce((B,H)=>B+H.hips.z,0)/b;for(let B of S)B.hips.x-=N,B.hips.z-=L;let P=0,U=0,z=(B,H)=>a[t[H]].clone().applyQuaternion(B[t[H]]).z;for(let B=0;B<b-1;B++){let H=z(S[B].W,"LeftUpLeg")-z(S[B].W,"RightUpLeg"),J=B/(b-1)*2*Math.PI;P+=H*Math.cos(J),U+=H*Math.sin(J)}return{frames:S,start:Math.atan2(U,P)/(2*Math.PI),stride:Math.hypot(...w.travel)*c,sec:w.sec}},p=w=>{let y=[];for(let b in w)for(let[S,D]of[["Left",1],["Right",-1]]){let R=Array.isArray(w[b][0])?w[b][D>0?0:1]:w[b];y[t[S+b]]=o(S+b,Mn(R[0]*D,R[1],R[2]))}for(let b of["Left","Right"]){let S=u(b);w.Foot&&S.premultiply(y[t[b+"Foot"]].clone().multiply(Li())),y[t[b+"Foot"]]=w.Foot?y[t[b+"Foot"]]:Li().setFromAxisAngle(br,b==="Left"?.09:-.09).multiply(S)}return f(y),{W:y,hips:Mn(0,-l(y),0)}},x=p({Shoulder:[.985,-.17,-.02],Arm:[.17,-.98,-.05],ForeArm:[.1,-.97,.2],Hand:[.03,-.975,.22],UpLeg:[.055,-1,.03],Leg:[.045,-1,-.035]}),m=p({Shoulder:[.98,-.1,.05],Arm:[.42,-.88,.12],ForeArm:[.3,-.62,.72],Hand:[.2,-.7,.68],UpLeg:[[.08,-.96,.28],[.1,-.74,.67]],Leg:[[.05,-.93,-.36],[.05,-.8,-.6]],Foot:[[.1,-.62,.78],[.1,-.5,.86]]});m.hips.y=x.hips.y;let g=p({Shoulder:[.97,-.12,.12],Arm:[.3,-.72,.62],ForeArm:[-.02,.12,.99],Hand:[-.1,.05,.99],UpLeg:[.1,.06,.99],Leg:[.03,-.62,.78],Foot:[.08,-.35,.93]});g.hips.set(0,0,0);let v=new Map,M=s[t.LeftLeg].distanceTo(s[t.LeftUpLeg]);return{id:t,up:i,rest:r,axis:a,sit:g,seated:(w,y)=>{let b=w.toFixed(2)+y;if(v.has(b))return v.get(b);let S=w+.09,D=N=>p({Shoulder:[.985,-.15,.05],...y?{Arm:[.2,-.86,.46],ForeArm:[-.14,.02,.99],Hand:[-.05,-.06,1]}:{Arm:[.2,-.93,.3],ForeArm:[-.12,-.42,.9],Hand:[-.08,-.25,.96]},UpLeg:[.13,-N,Math.sqrt(1-N*N)],Leg:[.02,-1,.04]}),R=D(xs((S-D(0).hips.y)/M,-.35,.45));return R.hips.set(0,S,0),v.set(b,R),R},walk:d(e.moves.walk),run:d(e.moves.run),idle:x,air:m,legs:c}}var My=null;function wF(){if(My)return My;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"rgba(0,0,0,.5)"),t.addColorStop(.5,"rgba(0,0,0,.22)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new $t({map:new ir(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),s=new Vn(.85,.85);return s.rotateX(-Math.PI/2),My=[s,i]}function SF(n,e,t){let i=n.userData.c,s=i.getContext("2d"),r="600 44px Quicksand,system-ui,sans-serif";s.font=r;let a=Math.min(620,Math.ceil(s.measureText(e).width)+56+(t?46:0));i.width=a,i.height=76,s.font=r,s.fillStyle=t?"#a3de83":"rgba(6,9,7,.72)",s.beginPath(),s.roundRect(0,0,a,76,38),s.fill(),s.fillStyle=t?"#0a1406":"#fff",s.textBaseline="middle";let o=28;t&&([[0,16],[12,34],[24,22]].forEach(([l,u])=>{s.beginPath(),s.roundRect(o+l,38-u/2,7,u,3.5),s.fill()}),o+=46),s.fillText(e,o,40,a-o-26),n.userData.ratio=a/76,n.material.map?.dispose();let c=n.material.map=new ir(i);c.colorSpace=Mt,n.material.needsUpdate=!0}var EF={m4:[-.37,.42,.12]},Wn=Mn(0,0,0),wy=Li(),la=Li(),XT=Li(),eo=Mn(0,0,0),Sy=Mn(0,0,0),rc=Mn(0,0,0),Mg=Mn(0,0,0),Za=Mn(0,0,0),Ey=Mn(0,0,0),WT=Mn(0,0,0),Ty=Mn(0,0,0),wg=Li();function TF(n,e,t,i,s){let{rest:r,axis:a,up:o}=n.b,c=n.W,l=e.RightArm,u=e.RightForeArm,h=e.RightHand,f=n.b.h.hand,d=s*n.lean;i.forEach((b,S)=>{t(b,qn,.09*d),t(b,br,.08*(S+1)*d)}),t(e.RightShoulder,br,.32*d);let p=[];for(let b=l;o[b]>=0;b=o[b])p.unshift(b);Sy.copy(eo);for(let b of p)Sy.add(Wn.copy(r[b]).applyQuaternion(c[o[b]]));let x=zT.dip*(.35+.65*n.lean),m=zT.yaw*n.lean+n.askew;Ty.set(Math.cos(m),0,-Math.sin(m)),Ey.set(Math.sin(m)*Math.cos(x),-Math.sin(x),Math.cos(m)*Math.cos(x)),WT.copy(Ey).cross(Ty).normalize(),TT(f,Ey,WT,Ty,wg);let g=r[u].length(),v=r[h].length();rc.copy(n.to).sub(Wn.copy(AT(f)).applyQuaternion(wg)).sub(Sy);let M=xs(rc.length(),Math.abs(g-v)+.02,(g+v)*.995);rc.normalize(),Mg.set(-.4,-1,-.2),Mg.addScaledVector(rc,-Mg.dot(rc)).normalize();let _=xs((g*g+M*M-v*v)/(2*g*M),-1,1),w=Math.sqrt(1-_*_),y=(b,S,D)=>{la.setFromUnitVectors(a[b],S).premultiply(XT.setFromAxisAngle(S,D)),c[b].slerp(la,s)};Za.copy(rc).multiplyScalar(_).addScaledVector(Mg,w).normalize(),y(l,Wn.copy(Za),.1),Za.multiplyScalar(-g).addScaledVector(rc,M).normalize(),la.setFromUnitVectors(a[u],Za).conjugate().premultiply(wg),y(u,Wn.copy(Za),of(2*Math.atan2(la.x*Za.x+la.y*Za.y+la.z*Za.z,la.w))*.65),c[h].slerp(wg,s)}function AF(n){let e=n.lod[0],t=new ct,i=e.index.array,s=e.attributes.skinIndex.array,r=e.attributes.skinWeight.array,a=new Set([n.id.RightShoulder,n.id.RightArm,n.id.RightForeArm,n.id.RightHand]),o=[],c=l=>{let u=l*4;for(let h=1;h<4;h++)r[l*4+h]>r[u]&&(u=l*4+h);return a.has(s[u])||s[u]>=my};for(let l in e.attributes)t.setAttribute(l,e.attributes[l]);for(let l of e.groups){let u=o.length;for(let h=l.start;h<l.start+l.count;h+=3)c(i[h])&&c(i[h+1])&&c(i[h+2])&&o.push(i[h],i[h+1],i[h+2]);o.length>u&&t.addGroup(u,o.length-u,l.materialIndex)}return t.setIndex(new Ye(new Uint16Array(o),1)),t.boundingSphere=e.boundingSphere,t}function RF(n,e,t,i,s){let r=to.beat+n.odd*.013,a=Math.floor(n.odd*7.3),o=Math.floor(r/8),c=xs((r%8+8)%8*1.6,0,1),l=.5-.5*Math.cos(r*Math.PI*2),u=Math.sin(r*Math.PI),h=n.height/1.75,f=.36*l*s;eo.y-=.84*h*(1-Math.cos(f));let d=u*.055*s;eo.x+=d*h;for(let p of["Left","Right"]){t(e[p+"UpLeg"],qn,-f),t(e[p+"Leg"],qn,f);for(let x of["UpLeg","Leg"])t(e[p+x],Ki,d*1.15)}t(e.Hips,br,u*.16*s),t(e.Hips,Ki,u*.07*s),i.forEach((p,x)=>{t(p,Ki,-u*(.03+.03*x)*s),t(p,br,-u*.05*x*s)}),t(e.Head,qn,(.05+.13*l)*s),t(e.Head,Ki,-u*.08*s);for(let[p,x]of[[o,Qa(0,1,c)],[o-1,1-Qa(0,1,c)]]){let m=x*s,g=((p+a)%3+3)%3;if(!(m<.01))for(let[v,M]of[["Left",1],["Right",-1]]){let _=e[v+"Arm"],w=[e[v+"ForeArm"],e[v+"Hand"]];if(g===0){let y=Math.cos(r*Math.PI)*M;t(_,qn,(-.3-.3*y)*m);for(let b of w)t(b,qn,(-1.75-.4*y)*m)}else if(g===1){t(_,qn,-2.35*m),t(_,Ki,(-M*.22+u*.16)*m);for(let y of w)t(y,qn,(-2.8+.12*l)*m),t(y,Ki,(-M*.05+u*.3)*m)}else{let y=(Math.floor(r/4)%2?1:-1)===M,b=.5-.5*Math.cos(r*Math.PI);if(y)for(let S of[_,...w])t(S,qn,(-.45-.35*b)*m),t(S,Ki,M*(-.35+2.45*b)*m);else{t(_,Ki,M*.55*m);for(let S of w)t(S,Ki,-M*.65*m),t(S,qn,-.5*m)}}}}}var oc=class{constructor(e,t,i=!1,s=null,r=null){let a=this.root=new rt;this.prepare=s,this.self=i,this.gone=!1,this.height=1.75;let[o,c]=wF();if(this.blob=new Ke(o,c),this.blob.position.y=.02,a.add(this.blob),!i){let l=this.tag=new ju(new hl({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));l.userData.c=document.createElement("canvas"),a.add(l),this.say(t,!1)}this.t=Math.random()*60,this.odd=Math.random()*7,this.phase=0,this.w=[1,0,0,0,0],this.chair=null,this.turn=null,this.last=null,this.sp=0,this.look_=0,this.hand=null,this.arm=0,this.lean=0,this.to=Mn(0,0,0),this.grip=0,this.other=void 0,this.askew=0,this.solo=!1,this.layer(a),this.wear(e,r)}layer(e){e.traverse(t=>t.layers.set(this.self?ac:cf))}wear(e,t){this.look=e,this.style=t;let i=$l(e,t),s=this.wish;if(s?.key===i)return s.style=t,this.b?.key===i&&af(this.b,e,t),this.ready;let r=this.wish={key:i,style:t};return Ry(),this.ready=UT(e,t,()=>this.gone||this.wish!==r).then(async a=>{if(!a)return;if(this.gone||this.wish!==r){a.free();return}let o;try{o=await _F(e,a.h)}catch(c){throw a.free(),c}return this.dress({...a,...o,key:i},e,r)}).catch(a=>{this.wish===r&&(this.wish=null),console.warn("no character "+e,a)})}async dress(e,t,i){let s=e.rest.map(l=>{let u=new Ds;return u.position.copy(l),u});s.forEach((l,u)=>{e.up[u]>=0&&s[e.up[u]].add(l)});let r=e.h.hand.step.map(l=>{let u=new Ds;return u.position.copy(l),u});r.forEach((l,u)=>(u%3?r[u-1]:s[Jl]).add(l));let a=new zr(e.lod[0],e.materials);a.boundingSphere=e.lod[0].boundingSphere.clone(),a.receiveShadow=!0,a.add(s[0]),a.updateMatrixWorld(!0),a.bind(new Hr([...s,...r])),a.rotation.y=Math.PI,this.layer(a);let o=()=>this.gone||this.wish!==i,c=()=>{a.skeleton.dispose(),e.free()};if(o())return c();if(this.prepare){let l=new rt;l.add(a),await this.prepare(l)}if(o())return c();af(e,t,i.style),this.undress(),this.W=s.map(()=>Li()),this.bones=s,this.fingers=r,this.bent=!1,this.height=e.h.height,this.b=e,this.mesh=a,this.root.add(a)}undress(){this.mesh&&(this.root.remove(this.mesh),this.mesh.skeleton.dispose(),this.b.free(),this.mesh=this.b=null)}say(e,t){this.name===e&&this.on===t||(this.name=e,this.on=t,SF(this.tag,e,t))}pose(e,t,i){this.seat&&(this.seat=!1,this.w=[1,0,0,0,0],this.mesh.position.set(0,0,0));let s=this.root,r=this.last,a=t.seat;a?(r?this.chair||(this.turning=!0):(this.w=[0,0,0,0,1],this.turn=a.yaw??t.yaw),this.chair=a):this.w[_g]<.004&&(this.chair=null);let o=0,c=0;r&&(o=t.x-r[0],c=t.y-r[1]);let l=Math.hypot(o,c),u=l>1.5;this.last=[t.x,t.y],s.position.set(t.x,t.z,-t.y);let h=u||e<=0?0:Math.min(8,l/e);this.sp=sc(this.sp,h,1-Math.exp(-e*11));let f=this.sp,d=f>.2,p=-Math.sin(t.yaw)*o+Math.cos(t.yaw)*c,x=Math.cos(t.yaw)*o+Math.sin(t.yaw)*c,m=p<-Math.abs(x)*.35,g=a?.yaw??this.hand?.face??t.yaw;(a&&a.yaw!==null||this.hand?.face!==void 0)&&(this.turning=!0),!a&&d&&!u&&l>1e-4&&(g-=xs(Math.atan2(m?-x:x,Math.abs(p)),-1.05,1.05)),this.turn??=t.yaw;let v=of(g-this.turn);(!a&&d||Math.abs(of(g-this.turn))>.8)&&(this.turning=!0),this.turning&&(this.turn+=v*(1-Math.exp(-e*(d?9:5))),!d&&Math.abs(v)<.04&&(this.turning=!1)),s.rotation.set(0,this.turn,0),this.look_=sc(this.look_,xs(of(t.yaw-this.turn),-1.25,1.25),1-Math.exp(-e*14)),this.t+=e;let M=this.w,_=1-Math.exp(-e*9),w=t.ground?0:1,y=a?0:1,b=Qa(.12,1,f),S=Qa(1.5,5.4,f);[(1-b)*(1-w)*y,b*(1-S)*(1-w)*y,b*S*(1-w)*y,w*y,1-y].forEach((L,P)=>M[P]=sc(M[P],L,P===yF?1-Math.exp(-e*13):a||M[_g]>.02?1-Math.exp(-e*7):_));{let L=this.hand,P=this.arm;if(this.arm=sc(P,L?1:0,1-Math.exp(-e*7)),this.lean=sc(this.lean,L&&!L.out?1:0,1-Math.exp(-e*7)),this.arm<.003&&!L&&(this.arm=0),L){if(L.out)Wn.set(-.05,.62*this.height,.44*this.height/1.75);else{let z=L.x-t.x,B=t.y-L.y,H=Math.cos(this.turn),J=Math.sin(this.turn);Wn.set(J*B-H*z,L.z-t.z,-J*z-H*B)}P<.02?this.to.copy(Wn):this.to.lerp(Wn,1-Math.exp(-e*16))}let U=L&&!L.out;U&&(this.other=L.long),this.grip=sc(this.grip,U&&this.arm>.9&&Wn.distanceTo(this.to)<.05?1:0,1-Math.exp(-e*(U?9:16))),this.askew=U?xs(of(L.face-this.turn),-.3,.3):this.askew*Math.exp(-e*7)}this.blob.visible=!t.wet&&t.ground&&!this.self;let D=!i||(Wn.copy(i.position).sub(s.position),!(Math.hypot(Wn.x,Wn.z)<.42&&Wn.y>-.3&&Wn.y<2.2)),R=i?Wn.length():2,N=!1;if(this.b){let L=this.b,P=M[vF]+M[HT],U=P>.001?M[HT]/P:0,z=sc(L.walk.stride,L.run.stride,U),B=this.phase;!u&&t.ground&&(this.phase+=(m?-1:1)*l/z),N=d&&!a&&t.ground&&!t.wet&&!u&&Math.floor(B*2+.5)!==Math.floor(this.phase*2+.5),this.phase%=1e3,this.mesh.visible=D,D&&(this.mesh.geometry=this.solo?L.lod[3]??=AF(L):L.lod[R<9?0:R<28?1:2],this.move(L,M,t,R))}if(i){let L=this.tag;L.visible=R<45&&D;let P=xs(R*.026,.115,.62);L.scale.set(P*L.userData.ratio,P,1),L.position.y=this.height+.1+P*.62-(this.b&&this.chair?M[_g]*(this.b.idle.hips.y-this.chair.h-.09):0)}return N}ride(e,t,i){let s=this.root,r=t.o,a=EF[t.kind];s.position.copy(r.position),s.quaternion.copy(r.quaternion),this.t+=e,this.sp=0,this.last=null,this.turn=null,this.look_=0,this.arm=0,this.blob.visible=!1;let o=Wn.copy(i.position).sub(s.position).length();if(this.b){let u=this.mesh;u.visible=!!a&&o<40,u.visible&&(u.geometry=this.b.lod[o<9?1:2],u.position.set(...a),this.seat=!0,this.chair=null,this.w=[0,0,0,0,0],this.move(this.b,this.w,{pitch:0},o))}let c=this.tag;c.visible=o<90;let l=xs(o*.026,.115,.9);c.scale.set(l*c.userData.ratio,l,1),c.position.y=(t.r.s.two?1.85:1.5)+.1+l*.62}move(e,t,i,s){let{W:r,bones:a}=this,o=e.id,c=a.length,l=this.t,u=0;eo.set(0,0,0);for(let R=0;R<c;R++)r[R].set(0,0,0,0);let h=(R,N)=>{for(let L=0;L<c;L++){let P=R.W[L],U=r[L],z=U.x*P.x+U.y*P.y+U.z*P.z+U.w*P.w<0?-N:N;U.x+=P.x*z,U.y+=P.y*z,U.z+=P.z*z,U.w+=P.w*z}eo.addScaledVector(R.hips,N),u+=N},f=(R,N)=>{if(N<.004)return;let L=R.frames.length-1,P=((this.phase+R.start)%1+1)%1*L,U=Math.min(L-1,Math.floor(P));P-=U,h(R.frames[U],N*(1-P)),h(R.frames[U+1],N*P)};t[0]>.004&&h(e.idle,t[0]),f(e.walk,t[1]),f(e.run,t[2]),t[3]>.004&&h(e.air,t[3]),this.seat&&h(e.sit,1);let d=this.chair?t[_g]:0;d>.004&&h(e.seated(this.chair.h,!!this.chair.desk),d),eo.multiplyScalar(1/u);for(let R of r)R.normalize();let p=t[0],x=this.odd,m=Math.sin(l*1.55+x),g=Math.sin(l*.43+x)+.5*Math.sin(l*.71+x*2),v=(R,N,L)=>r[R].premultiply(wy.setFromAxisAngle(N,L)),M=[o.Spine,o.Spine1,o.Spine2],_=["Left","Right"].flatMap(R=>["Shoulder","Arm","ForeArm","Hand"].map(N=>o[R+N]));if(p>.02){eo.x+=g*.012*p;let R=-g*.0135*p;for(let N of["LeftUpLeg","LeftLeg","RightUpLeg","RightLeg"])v(o[N],Ki,R);v(o.Hips,Ki,g*.012*p);for(let N of[...M,..._])v(N,Ki,-g*.006*p);v(o.Spine2,qn,-m*.011*p);for(let N of _)v(N,qn,m*.008*p);v(o.Head,br,Math.sin(l*.31+x*3)*.05*p),v(o.Head,qn,Math.sin(l*.47+x)*.02*p)}let w=to.on*p*(1-Qa(0,1,this.arm));w>.02&&RF(this,o,v,M,w),d>.02&&(v(o.Spine2,qn,-m*.011*d),v(o.Head,br,Math.sin(l*.31+x*3)*.05*d),this.chair.desk&&(v(o.LeftHand,qn,Math.sin(l*9+x)*.07*d),v(o.RightHand,qn,Math.sin(l*7.3+x*2)*.07*d)));let y=this.look_,b=[[o.Spine,.12],[o.Spine1,.26],[o.Spine2,.42],..._.map(R=>[R,.42*(1-d*.85)]),[o.Neck,.7],[o.Head,1]];if(Math.abs(y)>.003)for(let[R,N]of b)v(R,br,y*N);la.setFromAxisAngle(br,y);let S=(R,N)=>{wy.setFromAxisAngle(Wn.copy(qn).applyQuaternion(la),N),r[R].premultiply(wy)},D=-i.pitch;S(o.Spine2,D*.1),S(o.Neck,D*.35),S(o.Head,D*.72+(this.on?Math.sin(l*8.3)*.022+Math.sin(l*5.1)*.018:0)),this.arm>.004&&!this.seat&&TF(this,o,v,M,Qa(0,1,this.arm));{let R=this.seat?0:Qa(0,1,this.arm);(R||this.bent)&&RT(e.h.hand,this.fingers,R,Qa(0,1,this.grip),this.other),this.bent=R>0}a[0].position.copy(eo);for(let R=0;R<c;R++){let N=e.up[R];N<0?a[R].quaternion.copy(r[R]):a[R].quaternion.copy(XT.copy(r[N]).conjugate().multiply(r[R]))}}alone(e){e===this.solo||!this.mesh||(this.solo=e,this.mesh.layers.set(e?Ay:ac))}free(){this.gone=!0,this.tag?.material.map.dispose(),this.tag?.material.dispose(),this.undress()}};var cc=[0,5.3,8.55,11.8,-3.5],Pt=22.35,jT=(n=0)=>({z:cc[n],at:n,v:0,door:0,hold:0,go:null,q:[]});function KT(n,e){if(n.go===null&&n.at===e){n.hold=3.2;return}!n.q.includes(e)&&n.go!==e&&n.q.push(e)}var Cy=(n,e,t,i)=>Math.abs(e-Pt)<.95&&t>14.15&&t<15.12&&Math.abs(i-n.z)<.6;function Py(n,e,t){let i=0;if(n.go!==null){let s=cc[n.go]-n.z,r=Math.sign(s),a=Math.abs(s);n.v=Math.min(1.7,n.v+1.1*e,Math.sqrt(2*a)+.04),i=Math.min(a,n.v*e)*r,n.z+=i,a-Math.abs(i)<1e-4&&(n.z=cc[n.go],n.at=n.go,n.go=null,n.v=0,n.hold=3.2)}else{n.hold=Math.max(0,n.hold-e);let s=n.hold>0||n.door>0&&t();if(n.door=Math.max(0,Math.min(1,n.door+(s?1:-1)*e/.9)),!s&&n.door===0&&n.q.length){let r=n.q.shift();r===n.at?n.hold=3.2:n.go=r}}return i}function JT(n,e,t=0){if(t>0){for(e={...e,q:[...e.q]},t=Math.min(t,20);t>0;t-=.05)Py(e,Math.min(t,.05),()=>!1);t=0}let i=Math.abs(e.z-n.z)<.12&&Math.abs(e.door-n.door)<.4,s=n.go===e.go||(n.go??n.at)===(e.go??e.at);!i||!s?(n.go=e.go,n.at=e.at,n.v=e.v,n.door=e.door,n.hold=e.hold,n.err=e.z-n.z,n.debt=t):n.go===null&&e.go===null&&(n.hold=Math.max(n.hold,e.hold)),n.q=e.q.filter(r=>r!==n.go&&!(r===n.at&&n.go===null))}var Hy={};Ln(Hy,{S:()=>ha,able:()=>Ny,drop:()=>vr,gotIce:()=>Oy,hear:()=>ky,hush:()=>By,init:()=>Dy,mic:()=>Fy,reset:()=>Uy,talking:()=>io,update:()=>zy});var QT=[{urls:"stun:stun.cloudflare.com:3478"}],ua=null,Di=null,Eg=null,no=!1,xr=null,lf=null,eA=0,Tg=null,tA=0,YT=null,gi=new Map,Zl=new Set,Ag=new Map;function Dy(n){ua=n}var ha={get on(){return no},links:gi,hushed:Zl},Ny=()=>!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection);async function CF(){if(Di?.readyState!=="live"){Eg=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),Di=Eg.getAudioTracks()[0],Di.enabled=!1,xr?.source.disconnect(),xr=null;for(let n of gi.values())n.sender?.replaceTrack(Di).catch(()=>{})}}var Sg=!1;async function Fy(n){if(Sg=n,n)try{await(YT??=CF().finally(()=>YT=null))}catch(e){throw Sg=no=!1,e}return Sg!==n?!1:(no=n,tA=performance.now(),Di&&(Di.enabled=n),ua.send({t:"mic",on:n}),!0)}function PF(){if(!(!Di||no||Sg||performance.now()-tA<3e4)){Di.stop(),Di=null,Eg=null,xr?.source.disconnect(),xr=null;for(let n of gi.values())n.sender?.replaceTrack(null).catch(()=>{})}}function IF(){return lf&&performance.now()-eA<6*36e5?Promise.resolve(lf):new Promise(n=>{let e=Tg;Tg=t=>{e?.(t),n(t)},e||ua.send({t:"ice"}),setTimeout(()=>n(lf??QT),3e3)})}var Rg=(n,e,t)=>ua.send({t:"rtc",to:n.id,n:n.n,kind:e,data:t});function nA(n,e,t){vr(n);let i={id:n,n:e,caller:t,pc:null,queue:[],near:performance.now(),level:0,loud:0};return gi.set(n,i),i}async function iA(n){let e=await IF();if(gi.get(n.id)!==n)return!1;let t=n.pc=new RTCPeerConnection({iceServers:e});return t.onicecandidate=i=>{i.candidate&&Rg(n,"ice",i.candidate.toJSON())},t.ontrack=i=>{n.stream=new MediaStream([i.track]);let s=n.audio=new Audio;s.muted=!0,s.srcObject=n.stream,s.play().catch(()=>{})},t.onconnectionstatechange=()=>{t.connectionState==="failed"&&(vr(n.id),Ag.set(n.id,performance.now()+6e3))},!0}async function LF(n){let e=nA(n,Math.floor(Math.random()*1e9),!0);try{if(!await iA(e))return;e.sender=e.pc.addTransceiver("audio",{direction:"sendrecv"}).sender,Di&&await e.sender.replaceTrack(Di),await e.pc.setLocalDescription(),Rg(e,"offer",e.pc.localDescription.sdp)}catch(t){Ly(e,t)}}var Ly=(n,e)=>{console.warn("voice",e),gi.get(n.id)===n&&(vr(n.id),Ag.set(n.id,performance.now()+6e3))};async function $T(n,e,t){await n.pc.setRemoteDescription({type:e,sdp:t}),n.open=!0;for(let i of n.queue.splice(0))await n.pc.addIceCandidate(i).catch(()=>{})}async function ky({from:n,n:e,kind:t,data:i}){let s=gi.get(n);if(t==="offer"){if(typeof i!="string"||n>ua.id())return;s=nA(n,e,!1);try{if(!await iA(s))return;await $T(s,"offer",i);let r=s.pc.getTransceivers()[0];r.direction="sendrecv",s.sender=r.sender,Di&&await s.sender.replaceTrack(Di),await s.pc.setLocalDescription(),Rg(s,"answer",s.pc.localDescription.sdp)}catch(r){Ly(s,r)}return}if(!(!s||s.n!==e)){if(t==="bye")return vr(n);try{t==="answer"&&s.caller?await $T(s,"answer",i):t==="ice"&&(s.open?await s.pc.addIceCandidate(i).catch(()=>{}):s.queue.length<50&&s.queue.push(i))}catch(r){Ly(s,r)}}}function vr(n,e=!1){let t=gi.get(n);t&&(gi.delete(n),e&&Rg(t,"bye"),t.node&&(t.node.source.disconnect(),t.node.gain.disconnect()),t.audio&&(t.audio.srcObject=null),t.pc?.close())}function Uy(){for(let n of[...gi.keys()])vr(n);Zl.clear(),Ag.clear()}function Oy(n){Array.isArray(n)&&n.length&&(lf=n,eA=performance.now()),Tg?.(lf??QT),Tg=null}var By=(n,e)=>e?Zl.add(n):Zl.delete(n);function sA(n,e){let t=n.createAnalyser();return t.fftSize=512,e.connect(t),{a:t,b:new Float32Array(512)}}var ZT=n=>{n.a.getFloatTimeDomainData(n.b);let e=0;for(let t of n.b)e+=t*t;return Math.sqrt(e/n.b.length)};function DF(n,{ctx:e,out:t}){let i=e.createMediaStreamSource(n.stream),s=e.createBiquadFilter(),r=e.createPanner(),a=e.createGain();s.type="lowpass",s.frequency.value=16e3,r.panningModel="HRTF",r.distanceModel="linear",r.refDistance=2,r.maxDistance=26,r.rolloffFactor=1,a.gain.value=0,i.connect(s),s.connect(r),r.connect(a),a.connect(t),n.node={source:i,dull:s,pan:r,gain:a,meter:sA(e,i)}}var Iy=0;function zy(n){let e=performance.now(),t=ua.sound(),i=t?.ctx,s=i?.currentTime;if(Di&&i&&!xr){let l=i.createMediaStreamSource(Eg);xr={source:l,...sA(i,l),loud:0}}xr&&no&&ZT(xr)>.012&&(xr.loud=e);for(let l of gi.values()){if(i&&l.stream&&!l.node&&DF(l,t),!l.node)continue;let u=ua.ear(l.id),h=l.node;if(!u)continue;ZT(h.meter)>.01&&(l.loud=e);let f=(d,p)=>d.setTargetAtTime(p,s,.05);f(h.pan.positionX,u.x),f(h.pan.positionY,u.y),f(h.pan.positionZ,u.z),f(h.gain.gain,Zl.has(l.id)?0:u.level?1.5:.6),f(h.dull.frequency,u.level?16e3:700)}if(Iy+=n,Iy<.4)return;Iy=0,PF();let r=ua.people(),a=ua.id(),o=new Map(r.map(l=>[l.id,l]));for(let l of[...gi.values()]){let u=o.get(l.id);if(!u){vr(l.id);continue}u.far<30&&(no||u.mic)?l.near=e:l.caller&&e-l.near>15e3&&vr(l.id,!0)}let c=10-[...gi.values()].filter(l=>l.caller).length;for(let l of r.filter(u=>u.id>a&&(no||u.mic)&&u.far<22&&!gi.has(u.id)&&(Ag.get(u.id)??0)<e).sort((u,h)=>u.far-h.far)){if(c--<=0)break;LF(l.id)}}var io=n=>performance.now()-(n===void 0?xr?.loud??-1e9:gi.get(n)?.loud||-1e9)<350&&(n===void 0?no:!Zl.has(n));var Fg={};Ln(Fg,{aim:()=>n_,aimed:()=>mf,all:()=>jF,at:()=>hc,back:()=>gf,body:()=>Ng,click:()=>Dg,current:()=>f_,drop:()=>i_,eye:()=>h_,look:()=>o_,on:()=>Mr,over:()=>XF,paint:()=>c_,roll:()=>r_,setup:()=>s_,stand:()=>fc,start:()=>l_,still:()=>Lg,tick:()=>u_});var Qy={};Ln(Qy,{aimed:()=>uc,body:()=>Xy,busy:()=>Ji,click:()=>Pg,look:()=>Jy,moving:()=>qy,now:()=>kF,pad:()=>Zy,place:()=>tu,setup:()=>Ky,stand:()=>ro,start:()=>Yy,tick:()=>$y,where:()=>jy});async function NF(){if(location.protocol!=="file:")try{let n=await fetch("/stars",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8e3)});if(n.ok)return(await n.json()).stars}catch{}}var uf=Math.PI/180,FF=1.9,Vy=.6,ff=(n,e,t)=>Math.max(e,Math.min(t,n)),rA=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,wt=null,lA=[],yr=null,Qt=null,wn="",ze=null,vs=null,so=null,hf="",eu=null,Wy="",Ji=()=>wn!=="",qy=()=>wn==="sit"||wn==="stand",uc=()=>Qt!==null,kF=()=>wn;function Xy(){if(!wn)return null;let n=wt.cam.position,e=wt.cam.rotation;if(ze.t<ze.walk+.35)return wt.seated(ze.m.chair.x,-ze.m.chair.z,ze.floor)??{x:n.x,y:-n.z,z:ze.floor,yaw:e.y,pitch:e.x};let[t,i,s]=ze.chair(ze.t);return{x:t,y:-i,z:ze.floor,yaw:s-Math.PI/2,pitch:-.12,sit:!0,desk:!0}}var jy=()=>[wt.cam.position.x,-wt.cam.position.z,ze.floor];function Ky(n){wt=n;let e=new sn;n.model.traverse(o=>{o.isMesh&&o.material.name.startsWith("img:imac")&&(o.geometry.computeBoundingBox(),e.copy(o.geometry.boundingBox))});let t=e.max.x-e.min.x,i=e.max.y-e.min.y;yr={x:(e.min.x+e.max.x)/2,y:(e.min.y+e.max.y)/2,w:e.max.z-e.min.z,h:Math.hypot(t,i),tilt:Math.atan2(t,i)};let s={},r=[];for(let o of n.inst){let c=s[o[0]]=(s[o[0]]??-1)+1;/^(office|bluechair)$/.test(o[0])&&r.push({g:n.lods.find(l=>l.name===o[0]),k:c,x:o[2],z:-o[3],y:o[4],turn:o[5]*uf})}for(let[o,c,l,u,h,f]of n.inst){if(o!=="imac")continue;let d=Math.cos(f*uf),p=-Math.sin(f*uf),x=g=>Math.hypot(g.x-l-d*.8,g.z+u-p*.8),m=r.filter(g=>Math.abs(g.y+.77-h)<.2).sort((g,v)=>x(g)-x(v))[0];!m||x(m)>.45||lA.push({x:l,z:-u,y:h,fx:d,fz:p,turn:f*uf,floor:m.y,chair:m,eye:new I(l+d*yr.x,h+yr.y,-u+p*yr.x),host:c===1||c===2?`e${c}r${1+Math.floor((18.04-l)/1.68)}p${1+Math.round(u/.69)}`:"imac"})}let a=wt.popup;a.firstChild.textContent=wt.touch?"Tap to log in":"Click to log in",a.onclick=()=>Yy()}var lc=new I,Ql=new I,aA=new Yr,oA=new kt(new I,.36);function Jy(n=!0,e=0){if(!wt)return;let t=wt.cam.position,i=Qt;wt.cam.getWorldDirection(lc);let s=Math.hypot(lc.x,lc.z)||1,r=1e9;if(Qt=null,n)for(let o of lA){let c=o.eye.x-t.x,l=o.eye.y-t.y,u=o.eye.z-t.z;if(Math.abs(l+.52)>.5)continue;let h=Math.hypot(c,u);if(h>FF||h<.3||-(c*o.fx+u*o.fz)<h*.3)continue;let f=(c*lc.x+u*lc.z)/h/s;if(f<.84||Math.abs(Math.atan2(l,h)-Math.asin(lc.y))>.85)continue;let d=(1-f)*4+h*.3;d<r&&!wt.taken(o.chair.x,-o.chair.z,o.floor)&&(r=d,Qt=o)}Qt&&e&&Ql.copy(Qt.eye).sub(t).normalize().dot(lc)<e&&(Qt=null),Qt&&wt.solid.blocked(t,Ql.copy(Qt.eye).setY(Qt.eye.y+.17))&&(Qt=null),Qt&&!eu&&uA();let a=wt.popup;!!Qt!=!!i&&a.classList.toggle("on",!!Qt),Qt&&(Ql.set(Qt.x,Qt.y+.57,Qt.z).project(wt.cam),a.style.transform=`translate(${ff((Ql.x+1)/2*innerWidth,90,innerWidth-90).toFixed(1)}px,${ff((1-Ql.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function Pg(n,e){return!Qt||wn||(n||e)&&(aA.setFromCamera(new xe(n,e),wt.cam),oA.center.copy(Qt.eye),!aA.ray.intersectsSphere(oA))?!1:(Yy(),!0)}function uA(){return eu=Promise.all([xt("mac").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"text/javascript"}));return import(e).finally(()=>URL.revokeObjectURL(e))}),xt("imac")]).catch(n=>{throw eu=null,n}),eu.catch(()=>{}),eu}function cA(n){let e=n[0].length,t=n.map((i,s)=>i.map((r,a)=>{if(!s||s===n.length-1||!a)return 0;let o=i[0]-n[s-1][0],c=n[s+1][0]-i[0],l=(r-n[s-1][a])/o,u=(n[s+1][a]-r)/c;return l*u>0?3*(o+c)/((2*c+o)/l+(c+2*o)/u):0}));return i=>{let s=0;for(;s<n.length-2&&i>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=a[0]-r[0],c=ff((i-r[0])/o,0,1),l=c*c,u=l*c,h=[];for(let f=1;f<e;f++)h.push((2*u-3*l+1)*r[f]+(u-2*l+c)*o*t[s][f]+(3*l-2*u)*a[f]+(u-l)*o*t[s+1][f]);return h}}function hA(){let n=innerWidth,e=innerHeight,t=yr.w/yr.h,i=n<760||e<480,s=i?Math.max(e,n/t):Math.min(e*.84,n*.94/t);return{small:i,w:s*t,h:s,fov:2*Math.atan(yr.h*e/s/2/Vy)/uf}}function fA(){let n=ze.m,[e,t,i,s,r,a]=ze.from,o=n.chair,c=ze.walk,l=R=>[n.x+n.fx*R,n.z+n.fz*R],[u,h]=l(.82),[f,d]=l(.86),p=rA(s,Math.atan2(n.fx,n.fz)),x=(R,N,L)=>R+(N-R)*L,m=Math.cos(yr.tilt)*Vy,g=Math.sin(yr.tilt)*Vy;ze.cam=cA([[0,e,t,i,s,r,a],[c*.5,x(e,u,.5),t,x(i,h,.5),x(s,p,.4),x(r,-.45,.75),a],[c,u,t,h,x(s,p,.93),-.45,a],[c+.3,u,t-.02,h,p,-.47,a],[c+1.1,f,n.floor+1.17,d,p,-.2,a],[c+2,n.eye.x+n.fx*m,n.eye.y+g,n.eye.z+n.fz*m,p,-yr.tilt,ze.frame.fov]]);let v=rA(o.turn,n.turn+Math.PI),M=Math.sign((e-n.x)*n.fz-(i-n.z)*n.fx)||1,[_,w]=l(1.02),[y,b]=l(.94),[S,D]=l(.76);ze.end=c+2,ze.chair=cA([[0,o.x,o.z,o.turn],[c*.35,o.x,o.z,o.turn],[c+.1,_,w,v+M*.8],[c+.35,_,w,v+M*.75],[c+1.1,y,b,v],[c+2,S,D,v]])}var dB=new Se,UF=new Xt,OF=new I(0,1,0),BF=new I(1,1,1);function tu(n,e,t,i){n.g.m[n.k].compose(Ql.set(e,n.y,t),UF.setFromAxisAngle(OF,i),BF);for(let s of n.g.want)for(let r=0;r<s.length;r++)s[r]===n.k&&(s[r]=-1)}function Gy(n){let[e,t,i,s,r,a]=ze.cam(n),o=wt.cam,c=ff(Math.min(n,ze.walk-n)*4,0,1),l=n-ze.walk-1.05;o.position.set(e,t+(wt.still?0:-.022*c*Math.abs(Math.sin(n*5.2))-(l>0?.028*Math.exp(-l*6)*Math.sin(l*15):0)),i),o.rotation.set(r,s,0),o.fov!==a&&(o.fov=a,o.updateProjectionMatrix()),tu(ze.m.chair,...ze.chair(n))}function Yy(){if(!Qt||wn)return;let n=Qt,e=wt.cam.position,t=wt.cam.rotation;wt.calm(),wn="sit",Wy=innerWidth+"x"+innerHeight,ze={m:n,floor:n.floor,from:[e.x,e.y,e.z,t.y,t.x,wt.cam.fov],walk:ff(Math.hypot(n.x+n.fx*.82-e.x,n.z+n.fz*.82-e.z)/1.4,.5,1.2),t:0,sat:!1,frame:hA()},fA(),Qt=null,wt.popup.classList.remove("on"),document.body.classList.add("seated"),vs=document.createElement("div"),vs.id="mac",vs.className="ph-no-capture",vs.tabIndex=-1,document.body.append(vs),vs.focus({preventScroll:!0}),document.pointerLockElement&&document.exitPointerLock(),window.watch("computer_opened"),wt.still&&(ze.t=ze.end)}async function zF(){let n=ze,e=eu??uA(),t;try{t=await e}catch(i){console.warn("no Mac",i),ze===n&&ro();return}ze!==n||wn!=="use"||(hf=URL.createObjectURL(new Blob([t[1]],{type:"image/avif"})),so=t[0].open(vs,{host:ze.m.host,stars:NF,wall:hf,touch:wt.touch,sound:{off:()=>qi.muted,toggle:Hh},chime:()=>{Pv(),window.watch("computer_login")},leave:ro}),Cg(),visualViewport?.addEventListener("resize",Cg))}function Cg(){if(!so)return;let n=ze.frame,e=window.visualViewport,t=n.small&&e?e.height:innerHeight;so.fit(n.small?{small:!0,x:0,y:e?e.offsetTop:0,w:innerWidth,h:t}:{small:!1,x:(innerWidth-n.w)/2,y:(innerHeight-n.h)/2,w:n.w,h:n.h})}function ro(){if(wn!=="sit"&&wn!=="use")return;wn="stand",visualViewport?.removeEventListener("resize",Cg),so?.close(),so=null,hf&&URL.revokeObjectURL(hf),hf="";let n=vs;vs=null,n.style.pointerEvents="none",n.style.opacity=0,setTimeout(()=>n.remove(),260),ze.sat&&Hl(!1),wt.lock(),wt.still&&(ze.t=0)}function $y(n){let e=innerWidth+"x"+innerHeight,t=e!==Wy;if(t&&(Wy=e,ze.frame=hA(),fA(),Cg()),wn==="use")return t&&Gy(ze.end),t;if(wn==="sit")ze.t=Math.min(ze.end,ze.t+n),!ze.sat&&ze.t>ze.walk+1&&(ze.sat=!0,Hl(!0)),Gy(ze.t),ze.t===ze.end&&(wn="use",zF());else if(ze.t=Math.max(0,ze.t-n*1.35),Gy(ze.t),!ze.t){let i=ze.m.chair;tu(i,i.x,i.z,i.turn),wn="",wt.cam.fov=innerWidth<innerHeight?84:72,wt.cam.updateProjectionMatrix(),document.body.classList.remove("seated")}return!0}function Zy(n,e){e?ro():n&&so?.guest()}for(let n of["keydown","keyup"])addEventListener(n,e=>{wn&&(!vs||!vs.contains(e.target)?(e.stopPropagation(),/^(Tab|Space|Arrow)/.test(e.code)&&wn!=="use"&&e.preventDefault(),e.code==="Escape"&&n==="keydown"&&!so?ro():vs?.focus({preventScroll:!0})):(wn==="sit"||!so)&&(e.stopPropagation(),e.code==="Escape"&&n==="keydown"&&ro()))},!0);var HF=Math.PI/180,e_=1.9,GF=.66,VF=1.12,nu=(n,e,t)=>Math.max(e,Math.min(t,n)),WF=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,Ig=n=>n*n*(3-2*n),qF=[[/^(office|bluechair)$/,.52,0,"back"],[/^chair/,.475,-.05,"back"],[/^o_seat$/,.456,-.04,"back"],[/^spike$/,.61,.08,"back"],[/^armgrey$/,.4,0,"back"],[/^bean/,.5,.14,"back"],[/^stool$/,.74,0,"stool"],[/^bench$/,.46,0,"pouf",[[0,-.36],[0,.36]]],[/^gpouf$/,.39,0,"pouf",[[-.25,0],[.28,.05]]],[/^(cube|hex)/,.45,0,"pouf"],[/^wobble$/,.46,0,"pouf"]],Un=null,pf=[],ii=null,it=null,t_=0,Mr=()=>it!==null,mf=()=>ii!==null,XF=()=>ii,n_=()=>t_,i_=()=>a_(null),jF=()=>pf,Lg=()=>!!it&&it.turned&&!it.up;function s_(n){Un=n;let e={};pf=[];for(let[i,,s,r,a,o,c=1]of n.inst){let l=e[i]=(e[i]??-1)+1,u=qF.find(x=>x[0].test(i));if(!u)continue;let h=o*HF,f=Math.cos(h),d=Math.sin(h),p=n.lods.find(x=>x.name===i);for(let[x,m]of u[4]??[[u[2],0]])pf.push({x:s+(x*f-m*d)*c,y:r+(x*d+m*f)*c,z:a,h:u[1]*c,off:u[2]*c,kind:u[3],yaw:u[3]==="back"?h-Math.PI/2:null,g:p,k:l,own:[s,-r,h],now:""})}let t=n.popup;t.firstChild.textContent=n.touch?"Tap to sit":"Click to sit",t.onclick=()=>l_()}function hc(n,e,t){let i=null,s=.45;for(let r of pf){if(Math.abs(r.z-t)>.5)continue;let a=Math.hypot(r.x-n,r.y-e);a<s&&(s=a,i=r)}return i}function r_(n,e,t,i){let s=e.toFixed(2)+t.toFixed(2)+i.toFixed(2);if(n.now===s)return;n.now=s;let r=i+Math.PI/2;tu({g:n.g,k:n.k,y:n.z},e-n.off*Math.cos(r),-(t-n.off*Math.sin(r)),r)}function gf(n){n.now&&(n.now="",tu({g:n.g,k:n.k,y:n.z},...n.own))}var _r=new I,df=new I,dA=new Yr,pA=new kt(new I,.42);function a_(n){!!n!=!!ii&&Un?.popup.classList.toggle("on",!!n),ii=n}function o_(n=!0){if(!Un)return;let e=Un.cam.position;Un.cam.getWorldDirection(_r);let t=null,i=1e9;if(t_=0,n&&!it){let s=Math.hypot(_r.x,_r.z)||1,r=Math.asin(_r.y);for(let a of pf){let o=a.x-e.x,c=-a.y-e.z,l=a.z+a.h+.1-e.y;if(Math.abs(o)>e_||Math.abs(c)>e_||Math.abs(l+1.05)>.65)continue;let u=Math.hypot(o,c);if(u>e_)continue;let h=u<.3?1:(o*_r.x+c*_r.z)/u/s,f=Math.abs(Math.atan2(l,u)-r);if(h<.9||f>.45)continue;let d=Math.acos(nu((o*_r.x+l*_r.y+c*_r.z)/Math.hypot(u,l),-1,1))+u*.05;d<i&&!Un.taken(a)&&(i=d,t=a)}}t&&Un.solid.blocked(e,df.set(t.x,t.z+t.h+.35,-t.y))&&(t=null),t&&(t_=df.set(t.x,t.z+t.h+.1,-t.y).sub(e).normalize().dot(_r)),a_(t)}function c_(){ii&&(df.set(ii.x,ii.z+ii.h+.5,-ii.y).project(Un.cam),Un.popup.style.transform=`translate(${nu((df.x+1)/2*innerWidth,80,innerWidth-80).toFixed(1)}px,${nu((1-df.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function Dg(n,e){return!ii||it||(n||e)&&(dA.setFromCamera(new xe(n,e),Un.cam),pA.center.set(ii.x,ii.z+ii.h+.15,-ii.y),!dA.ray.intersectsSphere(pA))?!1:(l_(),!0)}function l_(){if(!ii||it)return;let n=ii,e=Un.cam,t=e.position,i=e.rotation.y,s=n.yaw??(n.kind==="stool"?i:Math.atan2(-(t.x-n.x),-t.z-n.y));it={s:n,t:Un.still?1:0,up:!1,armed:!1,from:[t.x,t.y,t.z],yaw:i,pitch:e.rotation.x,to:WF(i,s),turned:!1},a_(null),Un.calm(),Un.sound(!0)}function fc(){!it||it.up||(it.up=!0,Un.still&&(it.t=0),Un.sound(!1))}function u_(n,e){if(!it)return;if(e?it.armed&&fc():it.armed=!0,it.up){it.t-=n/.6,it.t<=0&&(it=null,Un.free());return}if(it.turned)return;it.t=Math.min(1,it.t+n/.8);let t=Ig(it.t);Un.turn(it.yaw+(it.to-it.yaw)*t,it.pitch+(-.1-it.pitch)*t),it.turned=it.t===1}function h_(n){let{s:e,from:t}=it,i=Ig(nu(it.t,0,1)),s=Ig(nu(it.t*1.5-.5,0,1));return n.set(t[0]+(e.x-t[0])*i,t[1]+(e.z+Math.max(VF,e.h+GF)-t[1])*s,t[2]+(-e.y-t[2])*i)}var f_=()=>it?.s;function Ng(n,e){if(!it)return null;let{s:t,from:i}=it,s=Ig(nu(it.t,0,1));return{x:i[0]+(t.x-i[0])*s,y:-i[2]+(t.y+i[2])*s,z:t.z,yaw:n,pitch:e,sit:!it.up&&it.t>.35}}var Bg={};Ln(Bg,{act:()=>xf,aimed:()=>Ug,busy:()=>iu,debug:()=>tk,gap:()=>_A,init:()=>b_,kind:()=>ZF,leave:()=>M_,look:()=>__,lost:()=>y_,mine:()=>x_,news:()=>v_,no:()=>Og,pull:()=>w_,update:()=>S_});var mA=(n,e,t,i)=>-Math.sin(n.yaw)*(e.x-n.x)+Math.cos(n.yaw)*(e.y-n.y)>=t*i,d_=(n,e,t=0)=>!!n&&!!e&&!((n.f|e.f)&18)&&Math.abs(n.z-e.z)<.6&&Math.hypot(n.x-e.x,n.y-e.y)<2+t,gA=(n,e,t=!1)=>{if(!d_(n,e,t?.7:0))return!1;let i=Math.hypot(n.x-e.x,n.y-e.y),s=t?.5:.77;return i>.2&&mA(n,e,i,s)&&mA(e,n,i,s)};var JF=.62,yA=(n,e,t)=>Math.max(e,Math.min(t,n)),YF=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,xA=n=>(n=yA(n,0,1),n*n*(3-2*n)),_A=(n=1.75,e=1.75)=>.98-Math.max(0,1.72-Math.min(n,e))*.6,mt=null,Ni=[],wr=[],g_=new Map,On=null,MA=null,m_=!1,vA="";function b_(n){mt=n,mt.box.onclick=()=>{xf()}}var Bs=n=>{for(let e of mt.all())if(e.id===n)return e;return null},bf=()=>performance.now(),kg=n=>n.now&&!n.drives?n.now:null,$F=()=>{let n=mt.me();return{x:n.x,y:n.y,z:n.z,yaw:n.yaw,f:(n.wet?2:0)|(n.sit?16:0)}},Ug=()=>On!==null,ZF=()=>On?.kind??null,x_=()=>wr.find(n=>n.a===mt?.id()||n.b===mt?.id())??null,iu=()=>!!mt&&!!x_();function v_(n){let e=mt.id(),t={a:n.a,b:n.b,t:bf()},i=Ni.length;Ni=Ni.filter(r=>r.a!==n.a||r.b!==n.b);let s=Bs(n.a===e?n.b:n.a);n.s==="ask"?Ni.push(t):n.s==="yes"?(wr=wr.filter(r=>![r.a,r.b].some(a=>a===n.a||a===n.b)),wr.push(t)):n.s==="no"&&n.a===e&&s?(g_.set(s.id,bf()),mt.say(`${s.name} does not want to shake hands`)):n.s==="off"&&n.b===e&&s&&i>Ni.length&&mt.say(`${s.name} took the hand back`)}function y_(){Ni=[],wr=[],g_.clear()}var QF=new I,ek=new I;function __(n,e){m_=!0;let t=null,i=mt?.id();if(i&&n&&!iu()){let s=$F(),r=Ni.find(o=>o.b===i&&d_(s,kg(Bs(o.a)??{}),.7)),a=Ni.find(o=>o.a===i);if(r)t={p:Bs(r.a),kind:"answer"};else if(a&&Bs(a.b))t={p:Bs(a.b),kind:"wait"};else if(!e){let o=9;for(let c of mt.all()){let l=kg(c);if(!l||!gA(s,l)||bf()-(g_.get(c.id)??-1e9)<2e4||wr.some(h=>h.a===c.id||h.b===c.id))continue;let u=Math.hypot(l.x-s.x,l.y-s.y);u<o&&!mt.wall(ek.copy(mt.cam.position),QF.set(l.x,l.z+1.3,-l.y))&&(o=u,t={p:c,kind:"ask"})}}}On=t,wA()}function wA(){let n=On?On.kind+On.p.id+On.p.name:"";if(!mt||n===vA)return;vA=n;let e=mt.box;if(e.classList.toggle("on",!!On),!On)return;let{kind:t,p:{name:i}}=On,[s,r,a,o]=e.children,c=mt.touch?"Tap here to ":"";r.textContent=t==="wait"?`Waiting for ${i}`:c+(t==="ask"?`${c?"shake":"Shake"} hands with ${i}`:`${c?"accept":"Accept"} the handshake of ${i}`),s.hidden=t==="wait",a.hidden=o.hidden=t!=="answer"||mt.touch,e.classList.toggle("plain",t==="wait")}function xf(){return iu()?!0:On?(On.kind!=="wait"&&mt.send({t:"shake",to:On.p.id}),!0):!1}function Og(){return!On||On.kind==="ask"?!1:(mt.send({t:"shake",to:On.p.id,no:!0}),!0)}function M_(){let n=Ni.find(e=>e.a===mt?.id());n&&mt.send({t:"shake",to:n.b,no:!0})}function w_(n,e,t){let i=mt&&x_();if(!i)return null;let s=Bs(i.a===mt.id()?i.b:i.a),r=s&&kg(s);if(!r)return null;let a=mt.me(),o=r.x-a.x,c=r.y-a.y,l=Math.hypot(o,c)||1,u=bf()-i.t,h=l-_A(s.body.height,MA?.height),f=u<2700&&Math.abs(h)>.03?yA(h*1.3,-.3,.5):0,d=Math.cos(n),p=Math.sin(n),x=o/l*f,m=c/l*f,g={x:x*d+m*p,y:m*d-x*p,yaw:n,pitch:e};if(u<1500){let v=1-Math.exp(-t*7),M=YF(n,Math.atan2(-o,c));g.yaw=n+(M-n)*v,g.pitch=e+(-.3-e)*v}return g}function S_(n){if(MA=n,!mt)return;let e=bf(),t=mt.id();m_||(On=null,wA()),m_=!1;for(let o of Ni)e-o.t>=1e4&&o.a===t&&Bs(o.b)&&mt.say(`${Bs(o.b).name} did not answer`);let i=o=>o===t||!!Bs(o);Ni=Ni.filter(o=>e-o.t<1e4&&i(o.a)&&i(o.b)),wr=wr.filter(o=>e-o.t<3400&&i(o.a)&&i(o.b));let s=o=>o===t?n:Bs(o)?.body,r=o=>o===t?mt.me():kg(Bs(o)),a=o=>o?.height??1.75;for(let o of mt.all())o.body.hand=null;n&&(n.hand=null);for(let o of Ni){let c=s(o.a);c&&r(o.a)&&(c.hand={out:!0})}for(let o of wr){let c=r(o.a),l=r(o.b),u=(e-o.t)/1e3;if(!c||!l||u>3400/1e3-.45||Math.hypot(c.x-l.x,c.y-l.y)>2.9)continue;let h=s(o.a),f=s(o.b),d=Math.atan2(-(l.x-c.x),l.y-c.y),p=Math.sin((u-1)*Math.PI*2*2.1)*.04*xA((u-1)/.25)*xA((2.45-u)/.25),x={x:(c.x+l.x)/2,y:(c.y+l.y)/2,z:(c.z+l.z)/2+JF*(a(h)+a(f))/2+p},m=g=>g?.b?.h.hand.long;h&&(h.hand={...x,face:d,long:m(f)}),f&&(f.hand={...x,face:d+Math.PI,long:m(h)})}}var tk={get yaw(){return mt.me().yaw},get open(){return Ni},get on(){return wr},get over(){return On}};var ao=new Map,nk=crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),fa=null,Mf={send:n=>Er(n),id:()=>Sn==="on"?on.id:0,ids:()=>[...Ot.keys()],time:()=>yt.last()-(zs??0),now:()=>performance.now()-(zs??0),join(n){fa=n,Sn==="on"&&n.sync([...ao].map(([e,t])=>[e,t.by,t.r]),!Ot.size)}},bi=n=>document.querySelector(n),ik=170,kA=95,UA=1,OA=2,R_=4,SA=8,C_=16,BA=32,U_=/^https?:$/.test(location.protocol)&&"WebSocket"in window,Ot=new Map,O_=new rt,zg=new I,yt=null,Yi=null,Sn="off",on=null,Xn=null,Sr="",zA="",vf=1,Gg=0,zs=null,P_="",EA=0,I_=0,TA=0,ru=[],AA="",ys=()=>Sn==="on",qg=()=>Ot.values(),Xg=(n,e)=>{for(let t of Ot.values())if(t.now&&Math.abs(t.now.z-n[2])<1.4&&Math.hypot(t.now.x-n[0],t.now.y-n[1])<e)return!0;return!1},jg=n=>{for(let e of Ot.values())if(e.now&&n(e.now.x,e.now.y,e.now.z))return!0;return!1},Er=n=>{Yi?.readyState===1&&Yi.send(JSON.stringify(n))},Kg=n=>{for(let e of Ot.values())if(e.spot===n)return!0;return!1},B_=n=>Er({t:"lift",k:n}),z_=(n,e)=>Er({t:"door",i:n,on:e}),H_=n=>Er({t:"chat",text:n});function G_(n){if(yt=n,yt.cam.layers.enable(cf),yt.cam.layers.enable(Ay),!!U_){document.body.classList.add("online"),yt.sc.add(O_);try{Sr=bi("#name").value=localStorage.getItem("name")??""}catch{}zA=(new URLSearchParams(location.search).get("room")??"").toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,30),Dy({send:Er,id:()=>on?.id??0,sound:()=>qi.ctx&&qi.master?{ctx:qi.ctx,out:qi.master}:null,people:()=>[...Ot.values()].filter(e=>e.now).map(e=>({id:e.id,mic:e.mic,far:GA(e)})),ear:e=>{let t=Ot.get(e);return t?.now?(zg.set(t.now.x,t.now.z+1.6,-t.now.y).applyMatrix4(yt.cam.matrixWorldInverse),{x:zg.x,y:zg.y,z:zg.z,level:Math.abs(t.now.z-yt.me().z)<2.4}):null}}),b_({send:Er,say:yt.say,box:bi("#shake"),cam:yt.cam,touch:yt.touch,wall:yt.wall,me:yt.me,id:()=>Sn==="on"?on.id:0,all:()=>Ot.values()}),bi("#name").addEventListener("change",Vg),bi("#name").addEventListener("input",()=>{clearTimeout(D_),D_=setTimeout(Vg,700),_f()}),_f(),Ny()?(bi("#mic").onclick=e=>{dc(!ha.on),e.detail&&bi("#mic").blur()},ck()):bi("#mic").remove()}}var HA=n=>yt.warm(n).catch(()=>{}),GA=n=>{let e=yt.me();return Math.hypot(n.now.x-e.x,n.now.y-e.y,(n.now.z-e.z)*2.2)};function _f(){let n=bi("#name").value.trim(),e=n||on?.name,t=bi("#iam");if(bi("#log").classList.toggle("saved",!!n&&n===Sr),!e||!n&&Sr){t.textContent="Without a login you get a random name";return}let i=document.createElement("b");i.textContent=e,t.replaceChildren("You are ",i)}var L_=null,D_=0;function Vg(){clearTimeout(D_);let n=bi("#name").value.trim();if(n!==Sr){Sr=n;try{localStorage.setItem("name",n)}catch{}}Sn==="on"&&L_!==Sr&&(L_=Sr,Er({t:"name",name:Sr})),_f()}var $i=null,N_=null,F_=0;try{let n=JSON.parse(localStorage.getItem("character"));Number.isInteger(n?.look)&&n.look>=0&&n.look<ay&&($i={look:n.look,style:$a(n.style)})}catch{}var VA={look:Math.floor(Math.random()*ay),style:null},V_=()=>$i??on??VA,W_=()=>{let{look:n,style:e}=$i??on??($i=VA);return{look:n,style:e??null}};function q_(n,e){$i={look:n,style:$a(e)};try{localStorage.setItem("character",JSON.stringify($i))}catch{}clearTimeout(F_),F_=setTimeout(WA,500)}function WA(){if(clearTimeout(F_),Sn!=="on")return;Object.assign(on,$i),Xn?.wear(on.look,on.style);let n=JSON.stringify($i);n!==N_&&(N_=n,Er({t:"look",...$i}))}function X_(){U_&&(Vg(),Sn==="off"&&Wg())}function Wg(){clearTimeout(TA),Sn="wait";let n=(zA||"campus")+(vf>1?"-"+vf:""),e=Yi=new WebSocket(location.origin.replace(/^http/,"ws")+"/ws?room="+n);e.binaryType="arraybuffer",I_=performance.now(),e.onopen=()=>{L_=Sr;let t=$i??on;N_=$i&&JSON.stringify($i),Er({t:"hello",key:nk,name:Sr||on?.name,look:t?.look,style:t?.style})},e.onmessage=t=>{e===Yi&&(I_=performance.now(),typeof t.data!="string"?rk(t.data):t.data!=="pong"&&sk(JSON.parse(t.data)))},e.onclose=t=>{if(e!==Yi)return;Yi=null;let i=Sn;Sn="wait";for(let s of[...Ot.keys()])qA(s);if(Uy(),y_(),i==="on"&&(fa?.lost(),yt.change()),t.code===4001&&vf<20)return vf++,Wg();Gg>3&&(vf=1),TA=setTimeout(Wg,Math.min(3e4,1e3*2**Gg++)*(.7+Math.random()*.6)),Jg()}}setInterval(()=>{Yi?.readyState===1&&(performance.now()-I_>15e4?Yi.close():Yi.send("ping"))},25e3);document.addEventListener("visibilitychange",()=>{document.hidden?(Hg=ha.on,Hg&&dc(!1)):(Hg&&dc(!0),Hg=!1,Sn==="wait"&&!Yi&&(Gg=0,Wg()))});var Hg=!1;function sk(n){let e=Ot.get(n.id);if(n.t==="welcome"){Gg=0,Sn="on",zs=null,P_="",on={id:n.id,look:n.look,style:$a(n.style),name:n.name};for(let t of n.people)IA(t);PA(n.lift);for(let t of Ot.values())t.now=jA(t,0);Xn&&(yt.sc.remove(Xn.root),Xn.free()),Xn=new oc(on.look,n.name,!0,HA,on.style),yt.sc.add(Xn.root),yt.change(),yt.place((t,i)=>jg((s,r)=>Math.hypot(s-t,r-i)<1)),ha.on&&Er({t:"mic",on:!0}),Vg(),$i&&WA(),ao.clear();for(let[t,i,s]of n.cars??[])ao.set(t,{by:i,r:s});fa?.sync(n.cars??[],!n.people.length),CA(n.disco)}else if(n.t==="park")ao.delete(n.i),fa?.park(n);else if(n.t==="car"){for(let t of n.c){let i=ao.get(t[0]);i?i.r=t:ao.set(t[0],{by:0,r:t})}fa?.news(n)}else if(n.t==="seat"){let t=ao.get(n.i);t?t.by=n.by:ao.set(n.i,{by:n.by,r:null}),fa?.seat(n)}else if(n.t==="hit")fa?.hit(n);else if(n.t==="noise")fa?.noise(n);else if(n.t==="join")IA(n.p),yf(n.p.name+" joined");else if(n.t==="leave")e&&(yf(e.name+" left"),qA(n.id));else if(n.t==="name")e?e.name=n.name:n.id===on?.id&&(on.name=n.name,_f(),yf("You are now "+n.name));else if(n.t==="mic")e&&(e.mic=n.on);else if(n.t==="look")e&&(e.look=n.look,e.style=$a(n.style),e.body.wear(e.look,e.style));else if(n.t==="shake")v_(n);else if(n.t==="disco")CA(n.s);else if(n.t==="lift")PA(n.s);else if(n.t==="door"){let t=yt.dyn[n.i];t?.man&&!t.lock&&(t.on=n.on)}else if(n.t==="chat"){let t=n.id===on?.id,i=t?on?.look:e?.look;yt.chat?.({id:n.id,name:n.name,text:n.text,own:t,color:Number.isInteger(i)?`hsl(${30+Math.round(i*111)%300} 72% 72%)`:""})}else n.t==="rtc"?Ot.has(n.from)&&ky(n):n.t==="ice"&&Oy(n.servers)}var RA=!1,CA=n=>{n&&(j_(n.t),RA||yf("Disco! The stage is on floor 3",7)),RA=!!n,yt.disco?.(n??null)},PA=n=>{j_(n.t),JT(yt.L,n,(yt.last()-n.t-zs)/1e3)};function IA(n){if(Ot.has(n.id))return;let e=$a(n.style),t={...n,style:e,body:new oc(n.look,n.name,!1,HA,e),buf:[],now:null};t.body.root.visible=!1,O_.add(t.body.root),Ot.set(t.id,t),n.at&&t.buf.push(XA(n.at,-1e9))}function qA(n){let e=Ot.get(n);e&&(vr(n),e.spot&&gf(e.spot),O_.remove(e.body.root),e.body.free(),Ot.delete(n))}var XA=([n,e,t,i,s,r],a)=>({t:a,x:n,y:e,z:t,yaw:i/1e4,pitch:s/80,f:r});function j_(n){let e=performance.now()-n;zs===null||Math.abs(e-zs)>5e3||e<zs?zs=e:zs+=(e-zs)*.01}function rk(n){let e=new DataView(n),t=e.getUint32(0,!0);j_(t);for(let i=4;i+18<=n.byteLength;i+=18){let s=Ot.get(e.getUint16(i,!0));if(!s)continue;let r=XA([e.getFloat32(i+2,!0),e.getFloat32(i+6,!0),e.getFloat32(i+10,!0),e.getInt16(i+14,!0),e.getInt8(i+16),e.getUint8(i+17)],t),a=s.buf.at(-1);a&&t-a.t>260&&s.buf.push({...a,t:t-kA}),s.buf.push(r),s.buf.length>40&&s.buf.shift()}}var ak=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,LA=n=>n.f&R_?yt.L.z+n.z:n.z;function jA(n,e){let t=n.buf;if(!t.length)return null;for(;t.length>1&&t[1].t<=e;)t.shift();let i=t[0],s=t[1],r=s&&s.t>i.t?Math.max(0,Math.min(1,(e-i.t)/(s.t-i.t))):0;s&&Math.hypot(s.x-i.x,s.y-i.y)>4&&(r=r<1?0:1);let a=s??i,o=LA(i),c=r>.5?a:i;return{x:i.x+(a.x-i.x)*r,y:i.y+(a.y-i.y)*r,z:o+(LA(a)-o)*r,yaw:ak(i.yaw,a.yaw,r),pitch:i.pitch+(a.pitch-i.pitch)*r,f:c.f,ground:!!(c.f&UA),wet:!!(c.f&OA)}}function ok(n,e,t){let i=e.f&C_?n.spot&&Math.hypot(n.spot.x-e.x,n.spot.y-e.y)<.3&&Math.abs(n.spot.z-e.z)<.5?n.spot:hc(e.x,e.y,e.z):null,s=!!(e.f&BA);return n.spot&&n.spot!==i&&gf(n.spot),n.spot=i,i&&(s?r_(i,e.x,e.y,e.yaw):gf(i),t.sit&&n.id<on.id&&hc(t.x,t.y,t.z)===i&&yt.up()),e.f&C_?{h:i?.h??.475,yaw:s?e.yaw:i?.yaw??null,desk:s}:null}var E_=0;function au(n){if(!U_||Sn==="off")return;let e=performance.now(),t=yt.me();if(Sn==="on"){if(e-EA>=kA){let i=(t.ground?UA:0)|(t.wet?OA:0)|(t.cab?R_:0)|(t.open?SA:0)|(t.sit?C_:0)|(t.desk?BA:0),s=t.cab?t.z-yt.L.z:t.z,r=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw)),a=[t.x.toFixed(2),t.y.toFixed(2),s.toFixed(2),r.toFixed(2),t.pitch.toFixed(2),i].join();if(a!==P_&&Yi?.readyState===1){P_=a,EA=e;let o=new DataView(new ArrayBuffer(16));o.setFloat32(0,t.x,!0),o.setFloat32(4,t.y,!0),o.setFloat32(8,s,!0),o.setInt16(12,Math.round(r*1e4),!0),o.setInt8(14,Math.round(t.pitch*80)),o.setUint8(15,i),Yi.send(o.buffer)}}S_(Xn);for(let i of Ot.values()){let s=i.now=jA(i,e-(zs??0)-ik);if(i.body.root.visible=!!s,!s)continue;i.body.say(i.name,i.mic&&io(i.id));let r=fa?.of(i.id);if(i.drives=!!r,r){let a=r.o.position;s.x=a.x,s.y=-a.z,s.z=a.y,i.body.ride(n,r,yt.cam)}else s.seat=ok(i,s,t),i.body.pose(n,s,yt.cam)&&Tv(s.x,s.y,s.z,i.body.sp>4.4,s.f&R_?"stepscab":s.f&SA?"out":"stepsin")}if(Xn){let i=!t.cab&&(!!Xn.hand||Xn.arm>.02);Xn.alone(i),Xn.root.visible=t.cab||i,t.cab||i?Xn.pose(n,t,null):(Xn.arm=0,Xn.last=Xn.turn=null)}}zy(n),E_+=n,E_>.12&&(E_=0,Jg())}var K_=()=>ys()?[...Ot.values()].filter(n=>n.now).map(n=>[n.now.x,n.now.y,n.now.z,dg(n.look)]):[],T_="",su=0,A_=!1;async function dc(n){T_="";try{await Fy(n),n&&window.watch?.("voice_on")}catch(e){T_=e?.name==="NotFoundError"?"No microphone found":e?.name==="NotAllowedError"?"The browser blocks the microphone. Allow it next to the address of this page.":"The microphone does not start",yf(T_,7)}Jg()}function ck(){let n=t=>t.code==="KeyV"&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&t.target.tagName!=="INPUT";addEventListener("keydown",t=>{!n(t)||t.repeat||!ys()||(su=t.timeStamp||1,A_=ha.on,A_||dc(!0))});let e=t=>{if(!su)return;let i=t-su>350;su=0,(A_||i)&&dc(!1)};addEventListener("keyup",t=>{t.code==="KeyV"&&e(t.timeStamp)}),addEventListener("blur",()=>{su&&(su=0,dc(!1))})}function yf(n,e=4){ru.push([n,performance.now()+e*1e3]),ru.length>3&&ru.shift()}var lk=(n,e)=>{let t=document.createElement("div");return t.textContent=n,t.className=e,t},DA="";function Jg(){let n=performance.now(),e=Ot.size,t=ha.on;ru=ru.filter(c=>c[1]>n);let i=[[Sn==="on"?e?e+1+" people here":"You are the first one here":"Playing alone. Looking for the others.","n"],...io()?[["You","t"]]:[],...[...Ot.values()].filter(c=>c.mic&&io(c.id)).slice(0,5).map(c=>[c.name,"t"]),...ru.map(c=>[c[0],"told"])],s=JSON.stringify(i);s!==DA&&(DA=s,bi("#who").replaceChildren(...i.map(c=>lk(...c))));let r=bi("#mic");r&&(r.classList.toggle("off",!t),r.classList.toggle("talk",io()),r.setAttribute("aria-pressed",String(t)),r.setAttribute("aria-label",t?"Turn the microphone off":"Turn the microphone on")),bi("#n").textContent=Sn==="on"?e+1:"";let a=JSON.stringify([on?.name,Sn,[...Ot.values()].map(c=>[c.id,c.name,ha.hushed.has(c.id)])]),o=bi("#here");if(a!==AA){AA=a,_f(),o.hidden=Sn!=="on";let c=document.activeElement?.dataset?.id;k_.clear(),o.replaceChildren(...o.hidden?[]:[FA(0,on.name),...[...Ot.values()].map(l=>FA(l.id,l.name))]),c&&o.querySelector(`[data-id="${c}"]`)?.focus()}for(let[c,l]of k_){let u=Ot.get(c),h=u?u.now?Math.round(GA(u))+" m":"":"You",f=u?!!u.mic&&io(c):io();l.far.textContent!==h&&(l.far.textContent=h),l.bars.hidden===f&&(l.bars.hidden=!f)}}var k_=new Map,NA=(n,e)=>`<svg class="i ${e}" aria-hidden="true"><use href="#i-${n}"/></svg>`;function FA(n,e){let t=document.createElement("div"),i=n&&ha.hushed.has(n);if(t.className="row p"+(i?" mute":""),t.innerHTML='<span></span><div class="bars" hidden><i></i><i></i><i></i></div><small></small>',t.firstChild.textContent=e,k_.set(n,{bars:t.children[1],far:t.children[2]}),n){let s=document.createElement("button");s.type="button",s.dataset.id=n,s.setAttribute("aria-pressed",String(!i)),s.setAttribute("aria-label","Hear "+e),s.title=i?"Unmute":"Mute",s.innerHTML=NA("snd","yes")+NA("sndoff","no"),s.onclick=()=>{By(n,!i),Jg()},t.append(s)}return t}var uk={get state(){return Sn},get me(){return on},get body(){return Xn},all:Ot,voice:Hy,talk:dc,get ws(){return Yi}};var r1={};Ln(r1,{close:()=>co,init:()=>s1,key:()=>i1,on:()=>gc,open:()=>$g,panel:()=>t1,push:()=>n1});var pc=n=>document.querySelector(n),Sf=document.body.classList,hk=50,_s=null,Tr=null,xi=null,J_=null,cn=null,mc=null,Y_=null,vi=!1,da=!1,si=!1,$_=!1,Z_=0,wf=0,gc=()=>si;function Q_(){if(!mc||!cn)return;let n=cn.value.trim().length>0;J_.classList.toggle("has",n),mc.disabled=!n}function e1(){Y_&&(Y_.textContent=wf?wf>99?"99+":String(wf):"")}function oo(){xi&&(xi.scrollTop=xi.scrollHeight)}function KA(){vi||(clearTimeout(Z_),Tr?.classList.remove("dim"),!si&&xi?.children.length&&(Z_=setTimeout(()=>{si||Tr?.classList.add("dim")},12e3)))}function t1(n){da=!!n,Sf.toggle("chat-panel",vi&&da),da?(wf=0,e1(),oo(),requestAnimationFrame(()=>{da&&oo()})):vi&&si&&co(!1)}function $g(n=!0){if(!_s||!cn)return!1;if(vi)return da?(si||(si=!0,_s.stop(),Sf.add("chatting"),Tr.classList.add("open"),oo()),n&&document.activeElement!==cn&&cn.focus({preventScroll:!0}),!0):!1;if(!si){if(!_s.can())return document.activeElement===cn&&cn.blur(),!1;si=!0,$_=_s.free(),_s.stop(),Sf.add("chatting"),Tr.classList.add("open"),clearTimeout(Z_),Tr.classList.remove("dim"),oo()}return n&&document.activeElement!==cn&&cn.focus({preventScroll:!0}),!0}function co(n=!0){if(!si)return!1;si=!1;let e=$_;return $_=!1,Sf.remove("chatting"),Tr.classList.remove("open"),document.activeElement===cn&&cn.blur(),vi||(oo(),requestAnimationFrame(()=>{si||oo()})),!vi&&n&&e&&_s.lock(),KA(),!0}function fk(n){if(!xi)return;let e=document.createElement("div");e.className="m sys",e.textContent=n,JA(e,!0)}function JA(n,e){let i=!(vi?da:si)||xi.scrollHeight-xi.scrollTop-xi.clientHeight<28;for(xi.append(n);xi.children.length>hk;)xi.firstChild.remove();Tr.classList.add("filled"),(i||e)&&oo(),KA()}function n1({name:n,text:e,own:t,color:i}){if(!xi||!e)return;let s=document.createElement("div");s.className="m"+(t?" own":"");let r=document.createElement("b");r.textContent=n,!t&&i&&(r.style.color=i);let a=document.createElement("span");a.textContent=e,s.append(r," ",a),JA(s,!!t),vi&&!da&&!t&&(wf++,e1())}function YA(){let n=cn.value.trim();n&&(_s.live()?(_s.send(n),cn.value="",Q_()):fk("Not connected yet")),vi||co(!0)}function i1(n){return!_s||!cn?!1:si||n.target===cn?n.isComposing?!0:n.key==="Enter"||n.code==="NumpadEnter"?(n.preventDefault(),n.stopPropagation(),YA(),!0):(n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),co(!0),vi&&da&&_s.esc?.()),!0):!vi&&(n.key==="Enter"||n.code==="NumpadEnter")&&!n.repeat&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.isComposing?!_s.can()||n.target?.closest?.("input,textarea,select,button,a")?!1:(n.preventDefault(),n.stopPropagation(),$g(!0),!0):!1}function s1(n){if(_s=n,Tr=pc("#chat"),xi=pc("#chat-log"),J_=pc("#chat-bar"),cn=pc("#chat-in"),mc=pc("#chat-send"),Y_=pc("#chat-n"),!(!Tr||!cn)){if(vi=Sf.contains("touch"),vi){let e=pc("#mchat");e&&e.append(Tr),cn.placeholder="Write a message"}if(typeof ResizeObserver<"u"){let e=!0;new ResizeObserver(()=>{let t=xi.clientHeight>0;t&&(!vi&&!si||vi&&da&&e)&&oo(),e=!t}).observe(xi)}cn.addEventListener("focus",()=>{si||$g(!1)}),cn.addEventListener("blur",()=>{si&&co(!1)}),cn.addEventListener("input",Q_),mc.addEventListener("pointerdown",e=>e.preventDefault()),mc.onclick=()=>YA(),J_.addEventListener("pointerdown",e=>{e.target===cn||e.target===mc||mc.contains(e.target)||(e.preventDefault(),$g(!0))}),Q_(),e1()}}var d1={};Ln(d1,{done:()=>e0,esc:()=>Ef,hide:()=>Ms,init:()=>f1,panel:()=>Ar,pause:()=>h1,peek:()=>Qg,side:()=>c1,walk:()=>u1});var a1=n=>document.querySelector(n),Zi=document.body.classList,bc=null,En="",Qi=0,ZA=!1,o1="Start walking",Zg=0,Qg=()=>Qi>0,c1=()=>En!=="";function Ar(n){if(En=n===En?"":n,Zi.toggle("open",!!En),En)for(let e of document.querySelectorAll("#side section"))e.hidden=e.id!==En;for(let e of document.querySelectorAll("[data-t]"))e.setAttribute("aria-expanded",String(e.dataset.t===En));bc.shows(En)}var l1=n=>a1("#go span").textContent=n;function $A(n){Zi.contains("online")&&(Qi||(ZA=bc.free()),Qi=n,Zi.add("peek"),Zi.remove("tip"),En!=="people"&&Ar("people"),l1("Save"))}function Ms(n=!0){Qi&&(Qi=0,Zi.remove("peek"),En&&Ar(En),document.activeElement?.blur?.(),l1(o1),n&&ZA&&bc.lock())}function e0(){return Qi?(Ms(),!0):!1}function Ef(){return Qi?(Ms(),!0):En?(Ar(En),!0):!1}function u1(){En&&Ar(En),clearTimeout(Zg),Zi.contains("begun")||(Zi.add("begun"),Zi.contains("online")&&!Zi.contains("touch")&&(Zg=setTimeout(()=>{Zi.contains("walking")&&!Qi&&(Zi.add("tip"),Zg=setTimeout(()=>Zi.remove("tip"),6e3))},2200)))}function h1(){Ms(!1),clearTimeout(Zg),Zi.remove("tip"),o1="Keep walking",l1(o1)}function f1(n){bc=n;for(let t of document.querySelectorAll("[data-t]"))t.onclick=i=>{let s=t.dataset.t;bc.walking()&&s==="people"?Qi?Ms():$A(2):(Ms(!1),s==="look"&&En!==s&&bc.rest(),Ar(s)),i.detail&&t.blur()};addEventListener("keydown",t=>{t.key!=="Tab"||!bc.walking()||t.altKey||t.ctrlKey||t.metaKey||(t.preventDefault(),t.repeat||(Qi===2?Ms():$A(1)))}),addEventListener("keyup",t=>{t.key==="Tab"&&Qi===1&&(document.activeElement===a1("#name")?Qi=2:Ms())}),addEventListener("blur",()=>{Qi===1&&Ms(!1)}),a1("#in").addEventListener("pointerdown",()=>{En&&En!=="look"&&Ar(En)});let e=window.visualViewport;if(e)for(let t of["resize","scroll"])e.addEventListener(t,()=>document.body.style.setProperty("--kb",Math.max(0,innerHeight-e.height-e.offsetTop).toFixed(0)+"px"))}var _1={};Ln(_1,{clear:()=>i0,debug:()=>bk,draw:()=>b1,init:()=>y1,on:()=>Cf,panel:()=>v1,prime:()=>g1,studio:()=>i2});var cu=n=>document.querySelector(n),Tn=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),n==="button"&&(i.type="button"),i},dk=[["cast","Person"],["skin","Skin"],["hair","Head"],["wear","Clothes"]],p1=new Map,es=0,Hs=null,pa="cast",Fi=null,xc=!1,Rr=null,Cf=()=>xc,t2=n=>window.requestIdleCallback?requestIdleCallback(n,{timeout:250}):setTimeout(n,30),n2=()=>navigator.connection?.saveData;function g1(){!document.body.classList.contains("online")||n2()||t2(()=>{if(xc||document.body.classList.contains("begun"))return;let{look:n,style:e}=V_();Ry(),yy(n,e).then(()=>{document.body.classList.contains("begun")||a2()},()=>{})})}var Tf=0;function i0(){Tf++,vy(new Set)}function Rf(n){let e=++Tf,t=[],i=new Set;if(xc&&!n2())if(pa==="cast"){let r=ji.cast.map((a,o)=>(es+o+1)%ji.cast.length).slice(0,-1);n!==void 0&&n!==es&&r.unshift(...r.splice(r.indexOf(n),1));for(let a of r){let o=p1.get(a)??null;i.size<3?(i.add($l(a,o)),t.push(()=>yy(a,o))):t.push(()=>kT(a,o))}}else for(let r of pa==="wear"?["tops","legs","shoes"]:pa==="hair"?["hats","hair"]:[])for(let a of ji[r])a.id!=="bald"&&a.id!=="none"&&t.push(()=>xy(r+"_"+a.id));if(vy(i),!t.length)return;let s=()=>t2(async()=>{if(!(e!==Tf||!t.length||document.hidden)){try{await t.shift()()}catch{}e===Tf&&t.length&&s()}});Fi.ready.then(()=>{e===Tf&&Fi?.mesh&&(s(),s())})}function i2(){let n=new er,e=new Fs("#fff4e6",1.9),t=new Fs("#cfe6ff",1.3),i=new Fs("#dff0ff",.5);e.position.set(-1.4,2,2.4),t.position.set(1.6,1.8,-2.4),i.position.set(2.5,.4,1.5),n.add(new Lo("#f2f6ff","#7d8a80",1.75),e,t,i);for(let s of n.children)s.layers.enable(ac);return n}var ma=null;function s2(){if(ma)return ma;let n=i2(),e=new nn(18,1,.1,40),t=new rt;e.layers.enable(ac),n.add(t);let i=new Ke(new Vn(2,2),new bt({depthTest:!1,depthWrite:!1,uniforms:{mid:{value:new xe},ratio:{value:1}},vertexShader:"varying vec2 p; void main(){p=position.xy; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 p; uniform vec2 mid; uniform float ratio; float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);} void main(){vec2 d=(p-mid)*vec2(ratio,1.); vec3 c=mix(vec3(.225,.36,.29),vec3(.03,.05,.04),smoothstep(0.,1.45,length(d*vec2(1.,.72)))); gl_FragColor=vec4(c+(n(gl_FragCoord.xy)-.5)/170.,1.);}"}));return i.frustumCulled=!1,i.renderOrder=-9,n.add(i),ma={sc:n,cam:e,spin:t,wall:i,turn:.38,goal:.38,y:null,span:2}}var pk={cast:[.49,1.14],wear:[.49,1.14],skin:[.84,.5],hair:[.9,.34]};function b1(n,e){let t=s2(),i=innerWidth,s=innerHeight,r=cu("#side"),a=i>s,o=a?[0,s<520?10:40,i-r.offsetWidth-28,s-(s<520?84:150)]:[0,70,i,s-r.offsetHeight-22],c=Math.max(80,o[2]-o[0]),l=Math.max(80,o[3]-o[1]);if(Fi){let[f,d]=pk[pa],p=t.y===null?1:1-Math.exp(-e*7),x=Fi.height;t.y=(t.y??0)+(f*x-(t.y??0))*p,t.span+=(Math.max(d*x,d*x*.62*l/c)-t.span)*p,t.turn+=(t.goal-t.turn)*(1-Math.exp(-e*14)),t.spin.rotation.y=Math.PI+t.turn,Fi.pose(e,{x:0,y:0,z:0,yaw:0,pitch:0,ground:!0,wet:!1},null),Fi.blob.visible=!0}let u=t.cam;u.aspect=c/l,u.position.set(0,(t.y??.9)+t.span*.05,t.span/2/Math.tan(u.fov*Math.PI/360)),u.lookAt(0,t.y??.9,0),u.setViewOffset(c,l,-o[0],-o[1],i,s),t.wall.material.uniforms.mid.value.set((o[0]+o[2])/i-1,1-(o[1]+o[3])/s),t.wall.material.uniforms.ratio.value=i/s;let h=n.toneMapping;n.toneMapping=Ai,n.render(t.sc,u),n.toneMapping=h}var Af=()=>ec(es,Hs),t0=n=>{Hs=$a({...Af(),...n}),x1()};function x1(){q_(es,Hs),r2();for(let n of Rr)n()}function r2(){let n=Fi;n&&n.wear(es,Hs).then(()=>{Fi===n&&(cu("#look .oops").hidden=!!n.wish)})}function n0(n=!1){let e=(n?2.55:.38)-ma.turn;ma.goal=ma.turn+Math.atan2(Math.sin(e),Math.cos(e))}function mk(n){n0(),p1.set(es,Hs),es=n,Hs=p1.get(n)??null,x1(),Rf()}var m1=(n,e)=>n.setAttribute("aria-pressed",String(e));function QA(n,e,t,i){let s=Tn("div","cards");return ji[e].forEach((r,a)=>{let o=Tn("button","card"),c=Tn("i"),[l,u]=lT(e,a),h=r.name??`Person ${a+1}`;if(c.style.backgroundSize=`${aa.wide*100}% ${Math.ceil(cy/aa.wide)*100}%`,c.style.backgroundPosition=`${l/(aa.wide-1)*100}% ${u/(Math.ceil(cy/aa.wide)-1)*100}%`,o.append(c),o.title=h,o.setAttribute("aria-label",h),o.onclick=()=>i(r,a),e==="cast"){let f;o.onpointerenter=d=>{d.pointerType==="mouse"&&(f=setTimeout(()=>{xc&&pa==="cast"&&es!==a&&Rf(a)},70))},o.onpointerleave=()=>clearTimeout(f),o.onfocus=()=>{o.matches(":focus-visible")&&es!==a&&Rf(a)}}Rr.push(()=>m1(o,t(r,a))),s.append(o)}),n.append(s),s}function ou(n,e,t,i,{plain:s="Original",when:r=()=>!0}={}){let a=Tn("div","paint"),o=Tn("h3","",e),c=Tn("div","dots");a.append(o,c);let l=(p,x,m="")=>{let g=Tn("button","dot "+m);return g.title=p,g.setAttribute("aria-label",p),x&&(g.style.background=x),c.append(g),g},u=s&&l(s,"","own");u&&(u.onclick=()=>t0({[t]:void 0}));let h=i.map(p=>[p,l(p,p)]);for(let[p,x]of h)x.onclick=()=>t0({[t]:p});let f=Tn("label","dot any"),d=Tn("input");d.type="color",f.title="Any colour",d.setAttribute("aria-label","Any colour"),f.append(d),c.append(f),n.append(a),d.oninput=()=>t0({[t]:d.value}),Rr.push(()=>{let p=Af(),x=p[t];a.hidden=!r(p),u&&m1(u,!x);let m=!1;for(let[v,M]of h)m1(M,v===x),m||=v===x;let g=!!x&&!m;f.classList.toggle("set",g),f.style.background=g?x:"",x&&document.activeElement!==d&&(d.value=x)})}function gk(){Rr=[];let n=cu("#look"),e=Tn("div","tabs"),t={};e.setAttribute("role","tablist"),n.append(Tn("h2","","Your character"),e);for(let[f,d]of dk){let p=Tn("button","",d),x=t[f]=Tn("div","page");p.id="tab-"+f,x.id="page-"+f,p.setAttribute("role","tab"),p.setAttribute("aria-controls",x.id),x.setAttribute("role","tabpanel"),x.setAttribute("aria-labelledby",p.id),p.onclick=()=>{pa!==f&&(n0(),pa=f,Rf());for(let m of Rr)m()},Rr.push(()=>{let m=pa===f;p.setAttribute("aria-selected",String(m)),p.tabIndex=m?0:-1,x.hidden=!m}),e.append(p),n.append(x)}let i=ji.colours,s=(f,d,p,x)=>QA(t[f],p,m=>Af()[d]===m.id,m=>{n0(m.back),t0({[d]:m.id,...!x||Af()[d]===m.id?{}:{[x]:void 0}})});QA(t.cast,"cast",(f,d)=>es===d,(f,d)=>mk(d)),ou(t.skin,"Skin colour","skin",i.skin,{plain:"Own skin colour"});let r=(f,d)=>t[f].append(Tn("h3","",d)),a=Tn("p","","This outfit is one piece. Choose another top, and you can change the legs.");r("hair","Hat"),s("hair","hat","hats","hatc"),ou(t.hair,"Colour of the hat","hatc",i.cloth,{when:f=>f.hat!=="none"}),r("hair","Hair"),s("hair","hair","hair"),ou(t.hair,"Hair colour","hairc",i.hair,{plain:"",when:f=>f.hair!=="bald"}),r("wear","Top"),s("wear","top","tops","topc"),ou(t.wear,"Colour of the top","topc",i.cloth),r("wear","Legs"),t.wear.append(a);let o=s("wear","legs","legs","legsc");ou(t.wear,"Colour of the legs","legsc",i.cloth,{when:f=>!oa("top",f.top).whole}),Rr.push(()=>{a.hidden=!oa("top",Af().top).whole,o.hidden=!a.hidden}),r("wear","Shoes"),s("wear","shoes","shoes","shoesc"),ou(t.wear,"Colour of the shoes","shoesc",i.cloth);let c=Tn("p","oops","These clothes did not arrive. Check your connection and choose them again."),l=Tn("div","end"),u=Tn("button","","Reset"),h=Tn("button","go","Done");c.hidden=!0,c.setAttribute("role","alert"),u.onclick=()=>{n0(),Hs=null,x1()},Rr.push(()=>u.disabled=!Hs),h.onclick=()=>o2(),l.append(u,h),n.append(c,l),n.addEventListener("keydown",f=>{let d=f.target;if(d.tagName==="INPUT"){f.key!=="Escape"&&f.stopPropagation();return}if(!/^(Arrow|Home|End)/.test(f.key)){(f.key===" "||f.key==="Enter")&&f.stopPropagation();return}f.stopPropagation(),f.preventDefault();let p=[...d.parentNode.children].filter(M=>M.tagName==="BUTTON"),x=p.indexOf(d),m=d.classList.contains("card")?4:1,g=f.key==="Home"?0:f.key==="End"?p.length-1:x+{ArrowRight:1,ArrowLeft:-1,ArrowDown:m,ArrowUp:-m}[f.key],v=p[g];v&&(v.focus(),(d.role==="tab"||d.getAttribute("role")==="tab")&&v.click())})}var e2=null;function a2(){e2??=xt("people:thumbs:pic").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"image/avif"}));cu("#look").style.setProperty("--thumbs",`url(${e})`);for(let t of document.querySelectorAll("#look .card i"))t.textContent=""}).catch(()=>{e2=null;for(let n of document.querySelectorAll("#look .card i"))n.textContent=n.parentNode.title})}function v1(n){if(n===xc)return;if(xc=n,document.body.classList.toggle("dressing",n),!n){i0(),Fi.root.removeFromParent(),Fi.free(),Fi=null;return}({look:es,style:Hs}=W_()),Rr||gk(),a2();let e=s2();e.y=null,e.turn=e.goal=.38,Fi=new oc(es,"",!0,null,Hs),e.spin.add(Fi.root),r2(),Rf();for(let t of Rr)t();cu("#tab-"+pa).focus({preventScroll:!0})}var o2=()=>{};function y1(n){o2=n;let e=cu("#in"),t=null;e.addEventListener("pointerdown",i=>{xc&&(t=i.clientX,e.setPointerCapture(i.pointerId))}),e.addEventListener("pointermove",i=>{t===null||!ma||(ma.goal+=(i.clientX-t)*.011,t=i.clientX)});for(let i of["pointerup","pointercancel"])e.addEventListener(i,()=>t=null)}var bk={get look(){return es},get style(){return Hs},get me(){return Fi},get set(){return ma}};var V1={};Ln(V1,{ITEMS:()=>yi,active:()=>z1,aim:()=>k1,aimed:()=>Pr,buy:()=>m0,close:()=>va,count:()=>vc,find:()=>F1,follow:()=>b0,hint:()=>U1,key:()=>H1,machines:()=>p0,models:()=>N1,move:()=>uu,open:()=>fu,pressed:()=>G1,say:()=>ho,setup:()=>D1,shown:()=>An,step:()=>kf,toggle:()=>Ok,use:()=>M2,using:()=>g0});var s0={items:{betop:{name:"Be Top",price:2,kind:"eat"},king:{name:"King Chocolat Cookies",price:2,kind:"eat"},eyoo:{name:"Eyoo Cream Up",price:2,kind:"eat"},capri:{name:"Capri Choco",price:2,kind:"eat"},genova:{name:"Genova Autentico",price:2,kind:"eat"},bono:{name:"Bono Cover",price:2,kind:"eat"},cola:{name:"Coca-Cola",price:4,kind:"drink"},zero:{name:"Coca-Cola Zero",price:4,kind:"drink"},fanta:{name:"Fanta",price:4,kind:"drink"},sprite:{name:"Sprite",price:4,kind:"drink"},hawai:{name:"Hawai",price:4,kind:"drink"},poms:{name:"Pom's",price:4,kind:"drink"},pulpy:{name:"Cappy Pulpy",price:4,kind:"drink"},ciel:{name:"Ciel water",price:2,kind:"drink"},espresso:{name:"Espresso",price:1,kind:"coffee",top:"#a8672f",fill:.45,sec:2.2},double:{name:"Double espresso",price:1,kind:"coffee",top:"#9a5a28",fill:.7,sec:3.2},macchiato:{name:"Macchiato",price:1,kind:"coffee",top:"#d9b288",fill:.55,sec:2.6},cappuccino:{name:"Cappuccino",price:1,kind:"coffee",top:"#f1e2cb",fill:.92,sec:3.6},chococino:{name:"Chocolate cappuccino",price:1,kind:"coffee",top:"#c99a72",fill:.92,sec:3.8},mocaccino:{name:"Mocaccino",price:1,kind:"coffee",top:"#8d5a3a",fill:.9,sec:3.6},lattemacchiato:{name:"Latte macchiato",price:1,kind:"coffee",top:"#ecd9bd",fill:.92,sec:3.8},milk:{name:"Hot milk",price:1,kind:"coffee",top:"#fbf7ee",fill:.9,sec:3.2},decaf:{name:"Decaf coffee",price:1,kind:"coffee",top:"#a56a36",fill:.55,sec:2.4},decafmacchiato:{name:"Decaf macchiato",price:1,kind:"coffee",top:"#dcb991",fill:.6,sec:2.7},decafcappuccino:{name:"Decaf cappuccino",price:1,kind:"coffee",top:"#f3e6d2",fill:.92,sec:3.6},barley:{name:"Barley coffee",price:1,kind:"coffee",top:"#7a4a26",fill:.7,sec:2.8},barleymacchiato:{name:"Barley macchiato",price:1,kind:"coffee",top:"#cba57c",fill:.72,sec:3},ginseng:{name:"Ginseng coffee",price:1,kind:"coffee",top:"#c79a68",fill:.75,sec:3},tea:{name:"Lemon tea",price:1,kind:"coffee",top:"#c9822f",fill:.9,sec:3.2},water:{name:"Hot water",price:1,kind:"coffee",top:"#cfdcdd",fill:.9,sec:2.8}},coffees:[["espresso","double","macchiato","cappuccino","chococino","mocaccino","lattemacchiato","milk"],["decaf","decafmacchiato","decafcappuccino","barley","barleymacchiato","ginseng","tea","water"]],machines:{coffee:{kind:"coffee",x:.328,cols:[-.0605,.1085],rows:[1.33,1.283,1.236,1.189,1.142,1.095,1.048,1.001],w:.161,h:.043,niche:[-.076,.124,.7,.93]},coffeeart:{kind:"coffee",x:.327,cols:[-.1385,.0081],rows:[1.2603,1.2172,1.1749,1.1332,1.0908,1.0484,1.0067,.9657],w:.143,h:.0365,niche:[-.148,.042,.693,.916]},snack:{kind:"snack",x:.352,from:-.265,to:.265,tray:.24,rows:[[1.6,.19,["betop","king","eyoo","capri","bono"]],[1.39,.2,["eyoo","genova","capri","bono","betop"]],[1.17,.2,["betop","king","eyoo","capri","genova","bono"]],[.935,.225,["cola","zero","fanta","sprite","hawai","poms"]],[.7,.225,["pulpy","ciel","cola","fanta","sprite","ciel"]],[.465,.225,["ciel","hawai","poms","pulpy","zero","cola"]]]},snackc:{kind:"snack",x:.352,from:-.3,to:.16,tray:.24,rows:[[1.6,.19,["genova","bono","capri","king","eyoo"]],[1.39,.2,["bono","capri","betop","genova","king"]],[1.17,.2,["king","eyoo","bono","betop","capri"]],[.935,.225,["cola","zero","fanta","sprite","ciel"]],[.7,.225,["hawai","poms","pulpy","cola","ciel"]],[.465,.225,["ciel","sprite","zero","fanta","hawai"]]]}}};var M1={betop:{cell:[.01042,.01562,.3099,.15234],long:"x",size:[.19,.058],line:[[0,.4429],[.0109,.5],[.987,.5],[1,.4429]]},king:{cell:[.01042,.19531,.3099,.33691],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},eyoo:{cell:[.01042,.375,.3099,.5166],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},capri:{cell:[.33854,.01562,.63802,.21191],long:"x",size:[.165,.072],line:[[0,.5],[.0609,.494],[.137,.4243],[.187,.4048],[.4109,.4036],[.8109,.4191],[.837,.4289],[.887,.4767],[.9609,.4981],[1,.4995]]},genova:{cell:[.83984,.01562,.97982,.46484],long:"y",size:[.165,.077],line:[[0,.5],[.0609,.4998],[.1109,.4265],[.137,.4049],[.487,.3814],[.737,.3965],[.837,.3941],[.887,.4174],[.9609,.4972],[1,.5]]},bono:{cell:[.33854,.24414,.63802,.3877],long:"x",size:[.175,.056],line:[[0,.4988],[.0609,.4718],[.087,.4307],[.1109,.3754],[.137,.3546],[.537,.3776],[.8109,.381],[.887,.4071],[.9609,.4864],[1,.4992]]},cola:{cell:[.01562,.52344,.09896,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},zero:{cell:[.11719,.52344,.20052,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},ciel:{cell:[.21875,.52344,.30339,.97266],long:"y",size:[.21,.0593],line:[[0,.2361],[.0609,.2422],[.087,.2035],[.1109,.2313],[.137,.2819],[.1609,.3562],[.2109,.4583],[.237,.4861],[.2609,.5],[.5109,.496],[.587,.474],[.737,.4531],[.787,.4531],[.837,.4778],[.9109,.4843],[.9609,.4548],[.987,.4118],[1,.3669]]},pulpy:{cell:[.32161,.52344,.38932,.97266],long:"y",size:[.2,.0452],line:[[0,.3422],[.0109,.3536],[.137,.359],[.1609,.415],[.187,.4605],[.237,.4949],[.9609,.5],[1,.4728]]},fanta:{cell:[.40755,.52344,.48698,.97266],long:"y",size:[.21,.0557],line:[[0,.2289],[.0609,.241],[.087,.1995],[.1109,.2144],[.1609,.3801],[.187,.4381],[.2109,.473],[.287,.5],[.5109,.5],[.6109,.4499],[.6609,.401],[.687,.3863],[.737,.4002],[.8109,.4609],[.887,.4917],[.937,.4913],[.9609,.4599],[.987,.4006],[1,.3517]]},sprite:{cell:[.50521,.52344,.58594,.97266],long:"y",size:[.21,.0566],line:[[0,.2266],[.087,.2309],[.1109,.2065],[.1609,.2518],[.287,.4502],[.337,.5],[.6609,.4922],[.9109,.4909],[.9609,.4721],[.987,.4315],[1,.3954]]},hawai:{cell:[.60417,.52344,.67188,.97266],long:"y",size:[.21,.0475],line:[[0,.2108],[.037,.2176],[.0609,.1306],[.137,.1468],[.187,.2494],[.237,.3766],[.2609,.4205],[.3609,.4755],[.637,.5],[.9609,.5],[.987,.4611],[1,.4252]]},poms:{cell:[.6901,.52344,.76302,.97266],long:"y",size:[.2,.0487],line:[[0,.2512],[.0109,.2622],[.087,.2622],[.1109,.2277],[.1609,.2946],[.187,.3347],[.3609,.4721],[.437,.4872],[.6109,.4963],[.9109,.4559],[.9609,.3996],[1,.2925]]},tag2:{cell:[.8958333333333334,.546875,.9791666666666666,.6015625]},tag4:{cell:[.8958333333333334,.634765625,.9791666666666666,.689453125]}};var c0={};Ln(c0,{KEY:()=>r0,MAX:()=>_k,START:()=>yk,balance:()=>If,can:()=>T1,earn:()=>wk,money:()=>lo,on:()=>o0,pay:()=>A1,refuse:()=>C1,show:()=>R1});var yk=20,r0="wallet",_k=1e6,c2=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e6,E1=n=>{if(!c2(n)||!n)throw new RangeError(`a price must be a whole number of dirhams above 0, not ${n}`);return n},Gs=20,w1=!0,S1=new Set;function Mk(){try{let n=JSON.parse(localStorage.getItem(r0))?.balance;return c2(n)?n:null}catch{return null}}var a0=()=>(w1&&(Gs=Mk()??Gs),Gs);function l2(n,e,t){Gs=n;try{localStorage.setItem(r0,JSON.stringify({balance:n})),w1=!0}catch{w1=!1}u2(e,t)}var u2=(n,e="")=>{for(let t of[...S1])try{t({balance:Gs,change:n,what:e})}catch(i){console.error(i)}};a0();var If=()=>Gs,T1=n=>Gs>=E1(n),lo=n=>`${n} DH`;function A1(n,e){return E1(n),a0()<n?!1:(l2(Gs-n,-n,e),!0)}function wk(n,e){return E1(n),l2(Math.min(1e6,a0()+n),n,e),Gs}function o0(n){return S1.add(n),()=>S1.delete(n)}globalThis.addEventListener?.("storage",n=>{if(n.key!==r0)return;let e=Gs;a0()!==e&&u2(0)});var Pf=null,h2=n=>{Pf&&(Pf.classList.remove("pop","no"),Pf.offsetWidth,Pf.classList.add(n))};function R1(n){Pf=n;let e=()=>{n.querySelector("b").textContent=lo(Gs)};e(),o0(({change:t})=>{e(),t&&h2("pop")})}var C1=()=>h2("no");var yi=s0.items,ts=n=>document.querySelector(n),f2=2.3,g2=(n,e,t)=>Math.max(e,Math.min(t,n)),Df=n=>(n=g2(n,0,1),n*n*(3-2*n)),ba,u0,L1,P1=!1,hu=null,Cr=null,p0=[],uo=[],Nf=[],Pr=null,xa={},I1=!0,Sk=(n,e)=>Number.isInteger(n)&&n>0?Math.min(n,e):0;function h0(){if(!I1)return;let n;try{n=JSON.parse(localStorage.getItem("bag"))}catch{return}if(n){xa={};for(let e in yi){let t=Sk(n.items?.[e],999);t&&(xa[e]=t)}}}function b2(){try{localStorage.setItem("bag",JSON.stringify({items:xa})),I1=!0}catch{I1=!1}}var vc=n=>n?Math.max(0,(xa[n]||0)-uo.filter(e=>e.id===n).length):Object.keys(xa).reduce((e,t)=>e+vc(t),0);function D1(n){({sc:ba,cam:u0,hooks:L1,touch:P1}=n),h0();for(let[t,,i,s,r,a]of n.inst){let o=s0.machines[t];if(!o)continue;let c=new rt;c.position.set(i,r,-s),c.rotation.y=a*Math.PI/180,c.updateMatrixWorld(!0),ba.add(c);let l=[];if(o.kind==="coffee")s0.coffees.forEach((u,h)=>u.forEach((f,d)=>l.push({id:f,y:o.cols[h],z:o.rows[d],w:o.w,h:o.h})));else for(let[u,h,f]of o.rows){let d=(o.to-o.from)/f.length;f.forEach((p,x)=>l.push({id:p,y:o.from+(x+.5)*d,z:u+h/2,w:d,h,floor:u}))}p0.push({n:t,d:o,at:c,x:i,y:s,z:r,slots:l,back:c.matrixWorld.clone().invert(),work:null})}let e=new $t({color:"#ffffff",toneMapped:!1,fog:!1});ga=new rt;for(let t=0;t<4;t++)ga.add(new Ke(new Gi(1,1,1),e));ga.visible=!1,ba.add(ga),o0(()=>{An&&d0()}),addEventListener("storage",t=>{t.key==="bag"&&(h0(),f0(),An&&d0())}),ts("#bag").onclick=()=>fu(),ts("#inv .x").onclick=()=>va(),ts("#inv").addEventListener("pointerdown",t=>{t.target.id==="inv"&&va()}),f0()}var x2=null,N1=n=>{hu=n,n["T|snack"].traverse(e=>{/^img:items/.test(e.material?.name)&&(x2=e.material)})},ga=null,ws=new I,Lf=new I;function F1(n,e,t){let i=null;if(!hu)return null;for(let s of p0){if(Math.abs(t-s.z)>1.2||Math.hypot(n.x-s.at.position.x,n.z-s.at.position.z)>f2+1||(ws.copy(n).applyMatrix4(s.back),Lf.copy(e).transformDirection(s.back),Lf.x>-.05))continue;let r=(s.d.x-ws.x)/Lf.x;if(r<0||r>f2)continue;let a=-(ws.z+Lf.z*r),o=ws.y+Lf.y*r,c=s.slots.find(l=>Math.abs(a-l.y)<l.w/2&&Math.abs(o-l.z)<l.h/2);c&&(!i||r<i.d)&&(i={m:s,s:c,d:r})}return i}function k1(n){if(Pr=n,ga.visible=!!n,!n)return;let{m:e,s:t}=n,i=.004,s=t.w/2-i,r=t.h/2-i,a=e.d.x+.008;ga.position.copy(e.at.position),ga.quaternion.copy(e.at.quaternion),ga.children.forEach((o,c)=>{let l=c<2,u=c%2?1:-1;o.position.set(a,t.z+(l?0:u*r),-(t.y+(l?u*s:0))),o.scale.set(.002,l?r*2+i:i,l?i:s*2+i)}),ga.children[0].material.color.set(e.work?"#ffb020":"#ffffff")}function U1(n,e,t){if(Pr){let{m:s,s:r}=Pr,a=yi[r.id];return s.work?`Your ${yi[s.work].name.toLowerCase()} is on its way`:T1(a.price)?(P1?"Tap here":"Press E or click")+` to buy ${a.name}, ${lo(a.price)}`:`${a.name} costs ${lo(a.price)}, you have ${lo(If())}`}let i=hu&&p0.find(s=>Math.abs(n-s.z)<1.2&&Ek(s,e,t));return i?(P1?"Look at or tap ":"Look at ")+(i.d.kind==="coffee"?"a coffee button":"a snack or a drink")+" to buy it":""}var Ek=(n,e,t)=>(ws.set(e,n.z,-t).applyMatrix4(n.back),ws.x>.3&&ws.x<1.7&&Math.abs(ws.z)<.7),lu=(n,e,t,i)=>(ws.set(e,i,-t).applyMatrix4(n.at.matrixWorld),[ws.x,-ws.z,ws.y]),O1=n=>(n.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.frustumCulled=!1)}),n),v2=n=>{let e=hu["T|item_"+n].clone();return e.position.set(0,0,0),O1(new rt().add(e))};function m0(n=Pr){if(!n||!hu)return!1;let{m:e,s:t}=n,i=yi[t.id];if(e.work)return!0;let s=lu(e,e.d.x,t.y,t.z);return A1(i.price,i.name)?(h0(),xa[t.id]=(xa[t.id]||0)+1,b2(),Xi("coin",s),window.watch("item_bought",{item:i.name,price:i.price,kind:i.kind}),i.kind==="coffee"?Ak(e,t,i):Tk(e,t),!0):(Xi("refuse",s),C1(),ho(`Not enough money. You have ${lo(If())}`),!0)}function Tk(n,e){let t=v2(e.id);t.traverse(c=>{c.isMesh&&(c.material=x2)});let i=M1[e.id],s=e.w>.25,r=i.size[0];!s&&i.long==="x"&&(t.children[0].rotation.x=Math.PI/2),s&&t.scale.setScalar(1.3);let o=e.floor+(s?.107:r/2);t.position.set(.27,o,-e.y),n.at.add(t),Xi("spiral",lu(n,.3,e.y,o)),uo.push({o:t,m:n,id:e.id,t:0,z:o,v:0,phase:"push"})}function Ak(n,e,t){let[i,s,r]=n.d.niche,a=(i+s)/2,o=y2(e.id,0);o.position.set(.24,r+.012+.05,-a),n.at.add(o),n.work=e.id;let c=[-1,1].map(l=>{let u=new Ke(new Vr(.0022,.0018,1,8),new Dn({color:"#4a2412",roughness:.15}));return u.position.set(.24,0,-a+l*.014),u.visible=!1,n.at.add(u),u});uo.push({o,m:n,id:e.id,t:0,phase:"brew",sec:t.sec,fill:t.fill,pipes:c,base:r+.012,y:a,done:{}})}var B1={h:.086,r0:.026,r1:.037},Rk=new Dn({color:"#f6f1e6",roughness:.75}),Ck=new Dn({color:"#7a4a2b",roughness:.9});function y2(n,e){let t=new rt,{h:i,r0:s,r1:r}=B1,a=(l,u)=>new xe(l,u),o=l=>s+(r-s)*l/i;t.add(new Ke(new ml([a(1e-4,.003),a(s-.002,.003),a(r-.0012,i),a(r+.0016,i+8e-4),a(r+.0016,i-.002),a(r,i-.0025),a(s,0),a(1e-4,0)].reverse(),32),Rk)),t.add(new Ke(new ml([a(o(i*.24)+9e-4,i*.24),a(o(i*.72)+9e-4,i*.72)],32),Ck));let c=new Ke(new pl(1,32),new Dn({color:yi[n].top,roughness:.3}));c.rotation.x=-Math.PI/2,t.add(c);for(let l of t.children)l!==c&&(l.material.side=pt);return t.userData.level=l=>{let u=.006+(i-.014)*l;c.position.y=u,c.scale.setScalar(o(u)-.0014),c.visible=l>.02},t.userData.level(e),O1(t)}function Pk(n){ba.remove(n.o),f0(!0),ho(`${yi[n.id].name} is in your bag`),An&&d0()}var Ik=(n,e=.7)=>new Dn({color:n,roughness:e,side:pt}),Lk={},_2=(n,e)=>Lk[n]??=Ik(n,e);function d2(n,e){let t=new rt,i=(o,c,l,u=0,h=0,f=0)=>{let d=new Ke(o,_2(c,l));return d.position.set(u,h,f),t.add(d),d},s=Math.PI*2*e,r=Math.PI*.5,a=(o,c,l,u)=>i(new Vr(o,o,c,Math.max(6,Math.round(40*e)),1,!1,r,s),l,.8,0,0,u).rotation.x=Math.PI/2;if(n==="eyoo")a(.027,.005,"#1d1512",-.0065),a(.0255,.006,"#f8f4ec",0),a(.027,.005,"#1d1512",.0065);else if(n==="king"){a(.032,.01,"#c78a45",0);for(let o=0;o<16;o++){let c=o*.618%1,l=r+c*Math.PI*2,u=.028*Math.sqrt((o+.5)/16);c<e-.03&&i(new Wr(.0032,8,6),"#3a1c0e",.4,Math.sin(l)*u,-Math.cos(l)*u,.005)}}else if(n==="betop"){let o=i(new th(.02,.0105,14,Math.max(6,Math.round(36*e)),s),"#4a2212",.28);if(o.rotation.z=r,e<1)for(let c of[r,r+s])i(new pl(.0088,14),"#d99a4c",.8,Math.cos(c)*.02,Math.sin(c)*.02,0).rotation.set(Math.PI/2,c+(c===r?Math.PI:0),0,"ZXY")}else{let o=.085*e,c=-.0425+o/2,l={capri:.03,genova:.034,bono:.024}[n],u=n!=="capri",h=n==="genova"?5:7;for(let f=0;f<h;f++){let d=-l/2+(f+.5)*l/h,p=f%2;i(new Gi(o-(u?.002:0),l/h,.026),p?"#4a2616":n==="genova"?"#eec95f":"#e0b36d",.85,c,d,0)}if(u){for(let f of[-1,1])i(new Gi(o,.003,.032),"#5a2b16",.3,c,f*(l/2+.0015),0);for(let f of[-1,1])i(new Gi(o,l+.006,.003),"#5a2b16",.3,c,0,f*.0145);i(new Gi(.003,l+.006,.032),"#5a2b16",.3,-.0425,0,0)}}return t.rotation.set(.3,/eyoo|king|betop/.test(n)?.35:-.6,.1),O1(t)}var Dk=(n,e)=>{for(let t=0;t<9;t++){let i=new Ke(new Gi(.003,.003,.003),_2(n,.8));i.scale.setScalar(.5+Math.random()),i.position.copy(e),ba.add(i),Nf.push({m:i,t:0,v:new I((Math.random()-.5)*.5,Math.random()*.35,(Math.random()-.5)*.5)})}},g0=()=>Cr?.id??null,z1=()=>!!(Cr||uo.length||Nf.length);function M2(n){let e=yi[n];if(h0(),!vc(n)||!hu)return!1;if(Cr)return ho(`Finish your ${yi[Cr.id].name} first`),!1;--xa[n]<=0&&delete xa[n],b2(),f0(),va();let t=new rt,i=e.kind==="coffee"?y2(n,e.fill):v2(n);return e.kind==="coffee"?i.position.y=-B1.h/2:i.rotation.y=-Math.PI/2,t.add(i),ba.add(t),Cr={id:n,i:e,g:t,o:i,t:0,n:0,mouth:0,tilt:0},!0}var Nk={eyoo:"#1d1512",king:"#c78a45",betop:"#4a2212",capri:"#e0b36d",genova:"#eec95f",bono:"#46200f"};function Fk(n){let e=Cr,t=e.t;e.t+=n;let i=c=>t<c&&e.t>=c,s=e.i.kind==="eat",r=s?[1.5,2.15,2.8]:[1.1,1.75,2.4],a=s?3.2:3.3;s?(i(.55)&&Xi("wrapper"),i(1)&&(e.g.remove(e.o),e.o=d2(e.id,1),e.g.add(e.o))):e.i.kind==="drink"&&i(.55)&&Xi("cap");for(let c of r)i(c)&&(e.n++,s?(Xi("bite"),e.g.remove(e.o),Dk(Nk[e.id],e.g.position),e.n<3&&(e.o=d2(e.id,1-e.n/3),e.g.add(e.o))):(Xi("gulp"),e.i.kind==="coffee"&&e.o.userData.level(e.i.fill*(1-e.n/3))));let o=0;for(let c of r)o=Math.max(o,1-Math.abs(e.t-c)/.34);o=Df(o),e.mouth+=(o-e.mouth)*(1-Math.exp(-n*14)),s||(e.tilt+=((e.t>r[0]-.4&&e.t<r[2]+.3?.55+.5*o:0)-e.tilt)*(1-Math.exp(-n*9))),e.t>=a&&(ba.remove(e.g),Cr=null,ho(`${e.i.name}, finished. Bsaha!`))}function kf(n){for(let e of[...uo]){e.t+=n;let t=e.o.position;if(e.phase==="push")t.x=.27+.062*Df(e.t/.6),e.t>.6&&(e.phase="fall");else if(e.phase==="fall")e.v+=9.8*n,t.y-=e.v*n,e.o.rotation.z-=n*1.1,t.y<.3&&(Xi("drop",lu(e.m,.4,-t.z,.2)),e.phase="tray",e.t=0,e.o.visible=!1);else if(e.phase==="tray")e.t>.4&&(t.set(e.m.d.x+.05,e.m.d.tray,t.z),e.o.rotation.z=0,e.o.visible=!0,p2(e));else if(e.phase==="brew"){let i=e.done,s=(e.t-.55)/e.sec;t.y=e.base+.05*(1-Math.min(1,(e.t/.22)**2)),e.t>.22&&!i.a&&(i.a=1,Xi("cup",lu(e.m,.3,e.y,e.base))),s>=0&&!i.b&&(i.b=1,Xi("pour",lu(e.m,.3,e.y,e.base+.1),e.sec));let r=e.fill*g2(s,0,1),a=e.m.d.niche[3]-.06,o=e.base+.006+(B1.h-.014)*r;e.o.userData.level(r);for(let c of e.pipes)c.visible=s>0&&s<1,c.scale.y=a-o,c.position.y=(a+o)/2,c.scale.x=c.scale.z=.85+.3*Math.random();s>=1&&!i.c&&(i.c=1,Xi("ready",lu(e.m,.3,e.y,e.base))),e.t>.55+e.sec+.55&&(e.pipes.forEach(c=>{e.m.at.remove(c),c.geometry.dispose()}),e.m.work=null,p2(e))}else e.phase==="take"&&e.t>=.55&&(uo.splice(uo.indexOf(e),1),Pk(e))}for(let e of[...Nf])e.t+=n,e.v.y-=9.8*n,e.m.position.addScaledVector(e.v,n),e.t>.7&&(ba.remove(e.m),Nf.splice(Nf.indexOf(e),1));Cr&&Fk(n)}function p2(n){n.phase="take",n.t=0,ba.attach(n.o),n.from=n.o.position.clone(),n.k=n.o.scale.x}var l0=new I;function b0(){for(let n of uo)if(n.phase==="take"){let e=Df(n.t/.55);l0.set(.16,-.26,-.42).applyMatrix4(u0.matrixWorld),n.o.position.lerpVectors(n.from,l0,e),n.o.position.y+=.08*Math.sin(e*Math.PI),n.o.scale.setScalar(n.k*(1-.45*e))}if(Cr){let n=Cr,e=Df(n.t/.35)*(1-(n.i.kind==="eat"?0:Df((n.t-2.95)/.35))),t=n.mouth,i=n.i.kind!=="eat";l0.set(.11-.09*t,-.42+.31*e+(i?-.035:.02)*t,-.36+.12*t).applyMatrix4(u0.matrixWorld),n.g.position.copy(l0),n.g.quaternion.copy(u0.quaternion),i&&n.g.rotateX(n.tilt)}}var An=!1,Ff=null,m2=0;function f0(n){let e=vc(),t=ts("#bag"),i=ts("#bag i");i.textContent=e>99?"99+":e,i.hidden=!e,t.setAttribute("aria-label",`Open your bag. ${e===1?"1 thing":e+" things"} inside`),n&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"))}function ho(n){let e=ts("#note");e.textContent=n,e.classList.add("on"),clearTimeout(m2),m2=setTimeout(()=>e.classList.remove("on"),2600)}var kk=n=>`<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true"><path d="M13 14h34l-5 40a3 3 0 0 1-3 2.6H21a3 3 0 0 1-3-2.6z" fill="#f6f1e6" stroke="#d8cdb8"/><path d="M14.7 25h30.600l-2.200 18H16.900z" fill="#7a4a2b"/><ellipse cx="30" cy="14" rx="17.5" ry="5.5" fill="#fffaf0" stroke="#d8cdb8"/><ellipse cx="30" cy="14.6" rx="14.8" ry="3.9" fill="${n}"/></svg>`;function Uk(n){let e=document.createElement("span");if(e.className="pic",yi[n].kind==="coffee")return e.innerHTML=kk(yi[n].top),e;let[t,i,s,r]=M1[n].cell,a=(s-t)*1536,o=(r-i)*1024,c=Math.min(84/a,84/o),l=document.createElement("span");return Object.assign(l.style,{width:a*c+"px",height:o*c+"px",backgroundSize:`${1536*c}px ${1024*c}px`,backgroundPosition:`${-t*1536*c}px ${-i*1024*c}px`}),Ff&&(l.style.backgroundImage=`url(${Ff})`),l.className="cut",e.append(l),e}function d0(){let n=ts("#inv ul"),e=Object.keys(yi).filter(vc),t=document.activeElement?.dataset?.id;n.replaceChildren(...e.map(i=>{let s=yi[i],r=document.createElement("li"),a=document.createElement("b"),o=document.createElement("button");a.textContent=s.name;let c=document.createElement("small");return c.textContent="\xD7 "+vc(i),o.type="button",o.textContent=s.kind==="eat"?"Eat":"Drink",o.setAttribute("aria-label",`${o.textContent} ${s.name}, you have ${vc(i)}`),o.dataset.id=i,o.onclick=()=>M2(i),r.append(Uk(i),a,c,o),r})),ts("#inv .none").hidden=!!e.length,ts("#inv .sum").textContent=`You have ${lo(If())} in your wallet.`,t&&n.querySelector(`[data-id=${t}]`)?.focus()}function fu(){An||!L1.open()||(An=!0,ts("#inv").hidden=!1,document.body.classList.add("bagged"),d0(),(ts("#inv li button")??ts("#inv .x")).focus({preventScroll:!0}),Ff||xt("items").then(n=>{Ff=URL.createObjectURL(new Blob([n],{type:"image/avif"})),An&&document.querySelectorAll("#inv .cut").forEach(e=>e.style.backgroundImage=`url(${Ff})`)}).catch(n=>console.warn("no product pictures",n)))}function va(){An&&(An=!1,ts("#inv").hidden=!0,document.body.classList.remove("bagged"),document.activeElement?.blur?.(),L1.close())}var Ok=()=>An?va():fu();function H1(n){return An?(!n.repeat&&(n.code==="Escape"||n.code==="KeyI")?va():/^Arrow/.test(n.code)?(uu(/Left|Up/.test(n.code)?-1:1),n.preventDefault()):n.code==="Tab"&&(uu(n.shiftKey?-1:1),n.preventDefault()),!0):!1}function uu(n){let e=[...document.querySelectorAll("#inv button")],t=e.indexOf(document.activeElement);e[(t+n+e.length)%e.length]?.focus()}var G1=()=>document.activeElement?.closest?.("#inv")&&document.activeElement.click();var Wf={};Ln(Wf,{S:()=>Sc,alive:()=>M0,init:()=>rM,mine:()=>iM,news:()=>tM,pools:()=>nU,shade:()=>Vf,update:()=>aM});var eM=118,Bk=32,W1=.5,_c=Bk*240/eM,Bf=[[22.4,7.8,4.05,.45],[35,7.8,14.25,.3]],w2=12.6,jn={x:40.1,y:7.8,z:13.5,w:5.5,h:1.8,px:[1280,720]},J1=jn.h*16/9,y0=Math.PI*2,Hf=(n,e,t)=>Math.max(e,Math.min(t,n)),mu=n=>n*n*(3-2*n),Ws=new Float32Array(36),D2={value:1};Ci.physical.uniforms.uDJ={value:Ws};var Y1=Fe;Y1.lights_physical_pars_fragment+=`
uniform vec4 uDJ[9]; float djKeep=0.;
vec3 djHue(float h){return pow(clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.),vec3(1.6));}
vec3 disco(vec3 P,vec3 N,float far){
  float top=P.y<-.3?-.9:P.y<4.95?${Bf[0][2].toFixed(2)}:P.y<8.25?7.7:P.y<11.5?10.95:P.y<14.8?${Bf[1][2].toFixed(2)}:19.;
  vec2 c0=vec2(${Bf[0][0].toFixed(1)},${(-Bf[0][1]).toFixed(1)}); vec3 d=P-vec3(c0+${w2.toFixed(1)}*floor((P.xz-c0)/${w2.toFixed(1)}+.5),top).xzy; float L=max(length(d),.05); d/=L;
  float face=.42+.58*clamp(dot(N,-d),0.,1.), near=1./(1.+L*L*.028); vec3 sum=vec3(0.);
  // the spots of the mirror ball: rows from pole to pole, each turning a little differently
  float lat=asin(clamp(d.y,-1.,1.))/3.14159*17., row=floor(lat), n=max(3.,floor(30.*cos((row+.5)/17.*3.14159))), lon=(atan(d.z,d.x)/6.28318+uDJ[0].y*(mod(row,2.)<.5?1.:.86))*n;
  float id=mod(floor(lon),n), h=fract(sin(id*12.99+row*78.23)*43758.5), q=length(vec2(fract(lon)-.5,fract(lat)-.5)), soft=.1+min(.4,far*.012);
  sum+=mix(vec3(1.),djHue(h),.72)*(1.-smoothstep(.2-soft*.5,.2+soft,q))*(.55+.45*h)*(2.1+.5*uDJ[0].z);
  for(int i=0;i<4;i++){float a=dot(d,uDJ[1+i].xyz); sum+=uDJ[5+i].rgb*(smoothstep(.87,.985,a)*3.2+smoothstep(-.3,1.,a)*.2);}
  return sum*face*near;}
`;Y1.opaque_fragment=`#ifdef STANDARD
if(uDJ[0].x>0.){vec3 djP=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz, djN=(vec4(normal,0.)*viewMatrix).xyz, glow=totalEmissiveRadiance;
  outgoingLight=mix(outgoingLight,max(outgoingLight-glow,0.)*vec3(.06,.05,.10)+glow/(1.+2.*glow)+reflectedLight.indirectSpecular*djKeep+diffuseColor.rgb*disco(djP,djN,length(vViewPosition)),uDJ[0].x);}
#endif
`+Y1.opaque_fragment;function zk(n){n.traverse(e=>{let t=e.material;!t?.isShaderMaterial||t.uniforms.tDiffuse||t.uniforms.uDim||t.userData.disco||(t.uniforms.uDim=D2,t.fragmentShader=`uniform float uDim;
`+t.fragmentShader.replace(/\}\s*$/,"gl_FragColor.rgb*=uDim;}"))})}var ki=null,wc=null,pu=null,It=null,Vs=0,fo=null,$1=[],q1=0,X1=1,du=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Hk=n=>((n+2**31)%2**32+2**32)%2**32-2**31,N2=(n=It)=>n.own?performance.now()-n.t:Hk(ki.net.now()-n.t),ya=()=>(It.since+N2())/1e3,Gk=()=>It&&It.song+"|"+Math.round((It.t-It.since)/250);function tM(n){wc=n&&typeof n=="object"?{...n,song:/^[\w-]{11}$/.test(n.song??"")?n.song:null}:null,nM()}function nM(){pu===!!wc&&(pu=null),It=pu===null?wc:pu?It?.own?It:{own:!0,song:null,bpm:eM,first:0,vol:70,t:performance.now(),since:0,left:null}:null}function iM(n){pu=n,nM()}var S2=null,_0=null,_i=null,Mc=null,E2=0;function j1(n=.5){if(!_i)return;let e=_i.context.currentTime;Mc.gain.cancelScheduledValues(e),Mc.gain.setTargetAtTime(0,e,n/4),_i.stop(e+n),_i=null}function Vk(n,e){let t=ki.sound.ctx,i=ki.sound.master;if(!n||!t||!i)return j1(1.2);if(t.state!=="running")return j1(.05);if(!_0){S2??=xt("audio/disco").then(a=>t.decodeAudioData(a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength))).then(a=>{_0=a},a=>{console.warn("no disco music",a),setTimeout(()=>{S2=null},2e4)});return}let s=t.currentTime,r=((ya()+.05)%_c+_c)%_c;if(_i){let a=Math.abs((s+.05-E2)%_c-r);a=Math.min(a,_c-a),a>.09&&j1(.15)}_i||(_i=t.createBufferSource(),_i.buffer=_0,_i.loop=!0,_i.loopStart=W1,_i.loopEnd=W1+_c,Mc=t.createGain(),Mc.gain.value=0,_i.connect(Mc),Mc.connect(i),_i.start(s+.05,W1+r),E2=s+.05-r),Mc.gain.setTargetAtTime(e*.75,s,.15)}var T2=null;var Lt=null,Wk=()=>T2??=new Promise((n,e)=>{if(window.YT?.Player)return n();let t=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{t?.(),n()};let i=document.createElement("script");i.src="https://www.youtube.com/iframe_api",i.onerror=()=>e(new Error("YouTube does not answer")),document.head.append(i),setTimeout(i.onerror,12e3)}).catch(n=>{throw T2=null,n}),Rn=null,Gf=()=>performance.now()/1e3;function F2(){if(Lt){Lt=null;try{Rn?.p?.pauseVideo()}catch{}Rn&&(Rn.box.style.visibility="hidden")}}function qk(){try{Rn?.p?.destroy()}catch{}Rn?.box.remove(),Rn=null}var A2=n=>{n.cue=Gf(),n.p.cueVideoById(n.song)};function Xk(n){F2();let e=Lt={k:n,song:It.song,cue:0,p:null,ready:!1,state:-1,asked:0,tries:0,silent:!!Rn?.silent,bad:!1,tired:!1,met:!1,vol:-1,mute:null,sought:0,stuck:0,loose:!1,heard:Gf()};if(Rn){e.p=Rn.p,Rn.box.style.visibility="",Rn.ready&&(e.ready=!0,A2(e));return}let t=Rn={p:null,ready:!1,silent:!1,box:document.createElement("div")},i=document.createElement("iframe");t.box.id="tv",Object.assign(t.box.style,{position:"fixed",left:0,top:0,width:jn.px[0]+"px",height:jn.px[1]+"px",transformOrigin:"0 0",pointerEvents:"none",background:"#000"}),Object.assign(i,{title:"The video on the stage screen",allow:"autoplay; encrypted-media",referrerPolicy:"strict-origin-when-cross-origin",tabIndex:-1}),i.style.cssText="width:100%;height:100%;border:0;display:block",i.src=`https://www.youtube-nocookie.com/embed/${e.song}?`+new URLSearchParams({enablejsapi:1,controls:0,playsinline:1,disablekb:1,fs:0,rel:0,iv_load_policy:3,...location.protocol==="file:"?{}:{origin:location.origin}}),t.box.append(i),ki.R.domElement.before(t.box);let s=a=>{Rn===t&&Lt&&!Lt.bad&&(Lt.bad=!0,console.warn("no video",a?.data??a))},r=a=>{Rn===t&&!t.ready&&(s(a),qk())};Wk().then(()=>{Rn===t&&(t.p=new window.YT.Player(i,{host:"https://www.youtube-nocookie.com",events:{onReady:()=>{t.ready=!0;let a=Lt;a&&(a.p=t.p,a.ready=!0,a.song!==e.song&&A2(a))},onAutoplayBlocked:()=>Z1(),onError:s,onStateChange:a=>{let o=Lt,c=o?.state;!o||o.cue&&a.data!==5||(o.cue=0,o.state=a.data,(a.data===-1&&c===3||a.data===2)&&o.asked&&!o.loose&&Gf()-o.asked<4&&Z1())}}}),setTimeout(()=>r("no answer"),15e3))}).catch(r)}function Z1(){let n=Lt;!n?.ready||n.silent||n.bad||(n.silent=Rn.silent=n.mute=!0,n.asked=Gf(),n.p.mute(),n.p.playVideo())}function jk(){let n=Lt;!n?.ready||!n.silent&&!n.tired||ki.sound.quiet||ya()<0||navigator.userActivation?.isActive===!1||(n.silent=Rn.silent=n.mute=n.bad=n.tired=!1,n.tries=0,n.asked=Gf(),n.p.unMute(),n.p.playVideo())}var yc=null;function Kk(){let n=!!(Lt&&(Lt.silent||Lt.tired)&&!ki.sound.quiet&&ya()>=0&&document.body.classList.contains("walking"));if(!yc){if(!n)return;yc=document.createElement("div"),yc.id="dj",yc.textContent=matchMedia("(pointer:coarse)").matches?"Tap to hear the DJ":"Click to hear the DJ",yc.style.cssText="position:fixed;left:50%;top:62%;transform:translateX(-50%);padding:9px 16px;border-radius:99px;background:#0a130ee0;color:#fff;font-size:15px;white-space:nowrap;pointer-events:none;z-index:2",document.body.append(yc)}yc.hidden=!n}function Jk(n){let e=Lt,t=e.p,i=performance.now()/1e3,s=ya();if(!e.ready||e.bad)return;if(e.cue){if(i-e.cue<5)return;e.cue=0}let r=e.silent||ki.sound.quiet;r!==e.mute&&(e.mute=r,r?t.mute():t.unMute());let a=e.met?Math.round(n*100):0;if(a!==e.vol&&(e.vol=a,t.setVolume(a)),s<0)return;let o=t.getDuration?.()||0,c=t.getVideoData?.()?.isLive,l=o&&!c?s%o:s,u=()=>{e.sought=i,c||t.seekTo(l,!0)};if(e.state===3&&e.sought&&!e.loose){if(e.stuck||=i,i-e.stuck>7){e.loose=e.met=!0,e.asked=i,t.loadVideoById(e.song);return}}else e.stuck=0;if(e.state===1){e.tries=0;let h=c||!o?0:Math.abs(t.getCurrentTime()-l);e.loose||Math.min(h,o-h)<(e.sought?3:1.2)||e.sought&&i-e.asked>9?e.met=!0:i-e.sought>6&&u();return}if(!(e.state===3&&i-e.asked<12||e.asked&&i-e.asked<4)){if(e.tries&&!e.silent)return Z1();if(e.tries>4){e.bad=e.tired=!0;return}e.tries++,e.asked=i,t.playVideo()}}function Yk(){let n=Lt,e=performance.now()/1e3;return n?n.bad||n.silent?!0:((ki.sound.quiet||ya()<0||n.ready&&n.state===1&&n.met&&!n.p.isMuted?.())&&(n.heard=e),e-n.heard>2.5):!1}var R2=new Se,C2=new Se,K1=new I;function $k(){if(!Lt||!Rn)return;let{cam:n}=ki,e=innerWidth,t=innerHeight,[i,s]=jn.px,r=Rn.box.style;if(K1.setFromMatrixPosition(n.matrixWorld),K1.x>jn.x-.05||K1.x<jn.x-60){r.transform="scale(.25)";return}C2.set(0,0,0,jn.x,0,-jn.h/s,0,jn.z+jn.h/2,J1/i,0,0,-jn.y-J1/2,0,0,0,1),R2.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(C2);let a=R2.elements,o=[];for(let c of[0,4,8,12]){let l=a[c],u=a[c+1],h=a[c+3];o.push(c===8?0:(l+h)*e/2,c===8?0:(h-u)*t/2,c===8?1:0,c===8?0:h)}r.transform=`matrix3d(${o.map(c=>+c.toPrecision(9)).join()})`}var Q1={value:0},sM={value:0},zf={value:0},k2={value:0},Zk={value:Ws};function Qk(){fo=new rt,fo.visible=!1;let n=a=>{let o=new bt(a);return o.userData.disco=!0,o},e=n({uniforms:{uDJ:Zk,uOn:zf},vertexShader:"varying vec2 vU; varying vec3 vW; varying mat3 vM; void main(){vU=uv; vM=mat3(modelMatrix); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec4 uDJ[9]; uniform float uOn; varying vec2 vU; varying vec3 vW; varying mat3 vM; void main(){vec2 k=vec2(36.,20.), c=(floor(vU*k)+.5)/k, f=abs(fract(vU*k)-.5); float a=c.x*6.28318, b=c.y*3.14159; vec3 N=normalize(vM*vec3(-cos(a)*sin(b),cos(b),sin(a)*sin(b))), r=reflect(normalize(vW-cameraPosition),N); float h=fract(sin(dot(floor(vU*k),vec2(12.99,78.23)))*43758.5);
     vec3 o=vec3(.10,.11,.15)*(.4+h)+vec3(.35,.38,.45)*pow(max(0.,r.y*.5+.5),3.); for(int i=0;i<4;i++)o+=uDJ[5+i].rgb*pow(max(0.,dot(r,normalize(uDJ[1+i].xyz*vec3(1.,-.6,1.)))),14.)*1.6; o+=pow(max(0.,sin(h*40.+uDJ[0].y*90.)),24.)*.9; gl_FragColor=vec4(o*(1.-smoothstep(.40,.5,max(f.x,f.y))*.75)*(.3+.7*uOn),1.);}`}),t=n({transparent:!0,depthWrite:!1,side:pt,blending:Zr,uniforms:{c:{value:new ce},uOn:zf},vertexShader:"varying float vL; varying vec3 vN,vV; void main(){vL=uv.y; vec4 m=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=-m.xyz; gl_Position=projectionMatrix*m;}",fragmentShader:"uniform vec3 c; uniform float uOn; varying float vL; varying vec3 vN,vV; void main(){float e=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(c*uOn,.34*e*e*vL*vL*smoothstep(.2,1.2,length(vV)));}"}),i=new Qu(1.05,9,28,1,!0).translate(0,-4.5,0),s=new $t({color:"#15171c"});$1=[];for(let[a,o,c,l]of Bf){let u=new rt,h=new Ke(new Wr(l,36,20),e),f=new Ke(new Vr(.012,.012,1.2,6).translate(0,l+.6,0),s);u.position.set(a,c,-o),u.add(h,f),u.userData.ball=h;for(let d=0;d<4;d++){let p=t.clone();p.userData.disco=!0,p.uniforms.uOn=zf;let x=new Ke(i,p);x.renderOrder=4,x.userData.i=d,u.add(x),$1.push(x)}fo.add(u)}let r=new Ke(new Vn(jn.w,jn.h),n({blending:$r,uniforms:{uB:sM,uT:Q1,uOn:zf,uHole:k2},vertexShader:"varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uB,uT,uOn,uHole; varying vec2 vU; void main(){float x=abs(vU.x-.5)*${jn.w.toFixed(2)}; if(uHole>.5&&x<${(J1/2).toFixed(3)}){gl_FragColor=vec4(0.); return;}
     float i=floor(x*9.), h=fract(sin(i*91.7)*4375.5), w=.18+.5*h*(.55+.45*cos(6.28318*uB))+.24*(.5+.5*sin(uT*(1.1+2.*h)+i)), y=abs(vU.y-.5)*2., k=step(y,w)*step(.16,fract(x*9.))*step(.25,fract(vU.y*28.)); vec3 c=.55+.45*cos(6.28318*(vec3(0.,.33,.67)+x*.16+uT*.03)); gl_FragColor=vec4((c*k*(1.-y*.5)+vec3(.012,.012,.03))*uOn,1.);}`}));r.rotation.y=-Math.PI/2,r.position.set(jn.x,jn.z,-jn.y),fo.add(r),fo.traverse(a=>{a.frustumCulled=!1}),ki.sc.add(fo)}function rM(n){ki=n;for(let e of["touchend","click","keydown"])addEventListener(e,jk,{capture:!0,passive:!0});zk(n.sc),Qk(),n.sc.updateMatrixWorld(!0)}var Uf=new I,eU=new I(0,-1,0),Of=new ce,P2=0,I2=0,L2=0;function aM(){if(!ki)return;let n=performance.now(),e=Math.min(1,(n-L2)/1e3);L2=n,wc?.left!=null&&N2(wc)>wc.left&&(wc=null,nM());let t=!!It&&ya()>=0,i=It?ya()+(It.early??0)/1e3:-1;if(to.for=i>=0?i:null,!t&&!Vs&&!Lt&&!_i&&!It)return;Vs=Hf(Vs+(t?e/2.2:-e/1.8),0,1);let s=t?ya():Q1.value+e;Q1.value=s;let r=It?.bpm??eM,a=(s-(It?.first??0))*r/60,o=r>150?.5:1,c=du?.3:1;sM.value=du?s*.2:a*o;let l=du?0:Math.pow(.5+.5*Math.cos(a*o*y0),2);Ws[1]=s*.022*c%50,Ws[2]=l,Ws[3]=du?1:0,to.on=du?0:mu(Vs),to.beat=a;for(let p=0;p<4;p++){let x=p*y0/4+s*.31*c*(p%2?-1:1),m=-.62-.34*Math.sin(s*.47*c+p*1.7);Uf.set(Math.cos(x)*Math.cos(m),Math.sin(m),Math.sin(x)*Math.cos(m)),Ws.set([Uf.x,Uf.y,Uf.z,0],4+p*4);let g=s/(du?16:480/r),v=(p*.27+(Math.floor(g)+mu(Hf(g%1*4,0,1)))*.19)%1;Of.setHSL(v,1,.5);let M=.72+.28*l;Ws.set([Of.r*M,Of.g*M,Of.b*M,1],20+p*4);for(let _ of $1)_.userData.i===p&&(_.quaternion.setFromUnitVectors(eU,Uf),_.material.uniforms.c.value.copy(Of))}zf.value=mu(Vs),fo.visible=Vs>0;for(let p of fo.children)p.userData.ball&&(p.userData.ball.rotation.y=-Ws[1]*y0);let u=ki.cam.position;X1+=((u.x>25.2&&u.y>11.4&&u.y<15?1:.55)-X1)*(1-Math.exp(-e*2)),q1+=((It?It.vol/100:0)-q1)*(1-Math.exp(-e*(It?6:2.4)));let h=Hf(q1*X1*(It?1:Vs),0,1),f=Gk();if(It?.song?Lt?.k!==f&&Xk(f):Lt&&(It||Vs===0)&&F2(),k2.value=Lt&&Lt.state>0&&Lt.state<4&&!Lt.bad?1:0,(P2+=e)<.1)return;P2=0,Lt&&It?Jk(h):Lt?.ready&&Lt.p.setVolume(Math.round(h*100)),Kk();let d=!!It&&Yk();Vk(t&&(!It.song||d),h)}var x0=n=>.28+1.5*Math.pow(.5+.5*Math.cos(n*y0),2),v0=n=>Math.floor(n)+mu(Hf((n-Math.floor(n))*4,0,1)),tU=[(n,e,t)=>[v0(t/4)*.19+n*.05,x0(t-n*.25)],(n,e,t)=>[(n%2?.93:.53)+v0(t/4)*.13,x0(t+n%2/2)],(n,e,t)=>[v0(t)*.382,x0(t)],(n,e,t)=>{let i=Math.abs(n-(e-1)/2);return[i*.07-v0(t/2)*.17,x0(t-i*.18)]}];function nU(n,e){let t=sM.value;if(Ws[3])return[t*.12+n*.05,1];let i=t/8,s=Math.floor(i),r=mu(Hf((i-s)*16,0,1)),a=l=>tU[(l%4+4)%4](n,e,t),[o,c]=a(s);return[o,r<1?a(s-1)[1]*(1-r)+c*r:c]}function Vf(n){if(!ki)return;let e=n*mu(Vs);e===0&&I2===0||(I2=e,Ws[0]=e,D2.value=1-.66*e*(.1+.9*vt.sun),hv(e),n&&$k())}var M0=()=>Vs>0,Sc={get on(){return Vs},get show(){return It},get apart(){return pu!==null},get film(){return Lt},get loop(){return!!_i},get buf(){return _0},get at(){return It?ya():null},D:Ws,LEN:_c};var hM={};Ln(hM,{flip:()=>cM,init:()=>lM,key:()=>uM});var U2={KeyN:"night",KeyB:"disco"},iU={night:"Night",disco:"Disco"},O2={},B2={},w0={},z2=null,oM=!1,H2=()=>({night:Nl()??av(),disco:!!Sc.show}),sU=()=>({night:Nl()!==null||ov(),disco:Sc.apart});function S0(){let n=H2(),e=sU();for(let t in w0)if(n[t]!==O2[t]||e[t]!==B2[t]){O2[t]=n[t],B2[t]=e[t];let i=w0[t];i.setAttribute("aria-pressed",String(n[t])),i.classList.toggle("own",e[t]),i.dataset.tip=iU[t]+(n[t]?" on":" off")+(e[t]?", only for you":"")}}function cM(n){w0[n]&&(n==="disco"?iM(!Sc.show):rU(!H2().night),S0())}async function rU(n){if(Lm(n),!oM){oM=!0;try{let e;do e=Nl(),await z2();while(e!==Nl());rv(e)}finally{Lm(null),oM=!1,S0()}}}function lM(n,e){z2=e;for(let t of n.querySelectorAll("button"))w0[t.dataset.v]=t,t.onclick=i=>{cM(t.dataset.v),i.detail&&t.blur()};S0(),setInterval(S0,250)}var uM=n=>U2[n]?(cM(U2[n]),!0):!1;var Dt=null,St=n=>document.querySelector(n),Qe=new hm({antialias:!0,canvas:St("#c"),powerPreference:"high-performance"}),Ic=Math.PI/180,$e=new er;$e.fog=new Xu(0,150,560);var _e=new nn(72,1,.09,720);_e.rotation.order="YXZ";Fe.tonemapping_pars_fragment=Fe.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );","color = agxDefaultContrastApprox( color ); color = pow( max( vec3( 0. ), color ), vec3( 1.22 ) ); color = max( vec3( 0. ), mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, 1.32 ) );");Qe.toneMapping=uh;Qe.toneMappingExposure=1.5;Qe.shadowMap.enabled=!0;Qe.shadowMap.type=No;Qe.shadowMap.autoUpdate=!1;uv($e);var Mi=new Fs(new ce(1,.93,.82),5.5);Mi.position.set(-18,48,52);Mi.target.position.set(20,4,-6);$e.add(Mi,Mi.target);Mi.castShadow=!0;Mi.shadow.mapSize.set(4096,4096);Object.assign(Mi.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130});Mi.shadow.bias=-6e-4;Mi.shadow.normalBias=.04;var Kf=Math.min(devicePixelRatio,2),MM=()=>{let n=innerWidth,e=innerHeight;Qe.setPixelRatio(Kf),Qe.setSize(n,e,!1),_e.aspect=n/e,!Ji()&&!Dt?.busy()&&(_e.fov=n<e?84:72),_e.updateProjectionMatrix()};addEventListener("resize",MM);MM();var Ea=new _m,F0=1.7,Jn=.28,Ve=new Oo(new I,new I,Jn),ht=new I,Yn=0,is=0,Cn=!1,Ta=!1,wM=window.AWAY,wa=wM?[169.9,-321.9,0,-179,4]:[21.5,-59,0,1,4];function k0([n,e,t,i,s=0]){Ve.start.set(n,t+Jn+.02,-e),Ve.end.set(n,t+F0-Jn+.02,-e),ht.set(0,0,0),Yn=i*Ic,is=s*Ic}var Kn={},Ca={x:0,y:0},Si=()=>Ve.start.x,Bn=()=>-Ve.start.z,Pn=()=>Ve.start.y-Jn,Q2=n=>{Ve.start.y+=n,Ve.end.y+=n},Es=[],eR=n=>n*n*(3-2*n),Ie={...jT(),err:0},Ac=[],cd=[[],[],[],[],[]],ld=[],tR=()=>Math.abs(_e.position.x-Pt)<1.25&&_e.position.z<-14.62&&_e.position.z>-17.2&&Math.abs(_e.position.y-Ie.z-1.5)<1,Xs=()=>Math.abs(Si()-Pt)<1.25&&Bn()>14.62&&Bn()<17.2&&Math.abs(Pn()-Ie.z)<.6,aU=()=>Cy(Ie,Si(),Bn(),Pn())||jg((n,e,t)=>Cy(Ie,n,e,t)),nR=()=>Xs()||Math.abs(Si()-Pt)>1.9||Bn()<11.7||Bn()>14.7?-1:cc.findIndex(n=>Math.abs(n-Pn())<.5);function Su(n){KT(Ie,n),B_(n)}function iR(n){n.on=!n.on&&!n.lock,n.lock||z_(Es.indexOf(n),n.on)}function Jf(n){let e=Xs(),t=Ie.z;if(Ie.err){let s=Math.abs(Ie.err)<.002?Ie.err:Ie.err*(1-Math.exp(-n*6));Ie.z+=s,Ie.err-=s}Py(Ie,n,aU),e&&Ie.z!==t&&Q2(Ie.z-t);let i=eR(Ie.door);for(let s of Ac)s.position.y=Ie.z;for(let s of ld)s.o.position.set(s.d[0]*i,Ie.z,0),s.box=[s.b[0]+s.d[0]*i,s.b[1],Ie.z,s.b[3]+s.d[0]*i,s.b[4],Ie.z+2.1];cd.forEach((s,r)=>{let a=r===Ie.at&&Ie.go===null?i:0;for(let o of s)o.o.position.set(o.d[0]*a,0,-o.d[1]*a),o.box=[o.b[0]+o.d[0]*a,o.b[1],o.b[2],o.b[3]+o.d[0]*a,o.b[4],o.b[5]]})}function P0(n){let e=Si(),t=Bn(),i=Pn();for(let s of Es){let r=Math.hypot(e-s.c[0],t-s.c[1]),a=Math.abs(i-s.c[2])<1.4;s.man&&s.on&&(r>5||!a)&&!Xg(s.c,5)&&(s.on=!1);let o=s.r+(s.t>0?.25:0),c=s.hold||(s.man?s.on:r<o&&a||Xg(s.c,o)),l=Math.max(0,Math.min(1,s.t+(c?1:-1)*n/(s.k==="swing"?.55:.6)));if(l===s.t)continue;s.t=l;let u=eR(l);s.k==="swing"?s.o.rotation.y=s.a*Ic*u:s.o.position.set(s.d[0]*u,0,-s.d[1]*u)}}function E0(n,e=.34){let t=Pn(),i=Si(),s=Bn();if(t>=n[5]-.001&&t>n[5]+.03||t+F0<=n[2])return;let r=Math.max(n[0],Math.min(i,n[3])),a=Math.max(n[1],Math.min(s,n[4])),o=i-r,c=s-a,l=Math.hypot(o,c);if(!(l>=Jn)){if(t>=n[5]-e){l<Jn*.8&&ht.y<=0&&(Q2(n[5]-t),Cn=!0);return}if(l>1e-5){let u=(Jn-l)/l;Ve.translate(new I(o*u,0,-c*u))}else{let u=[[i-n[0],-1,0],[n[3]-i,1,0],[s-n[1],0,-1],[n[4]-s,0,1]].sort((h,f)=>h[0]-f[0])[0];Ve.translate(new I(u[1]*(u[0]+Jn),0,-u[2]*(u[0]+Jn)))}}}function oU(){let n=Ie.z,e=n+2.3;return[[Pt-1.2,14.6,n-.4,Pt+1.2,17.09,n+.012],[Pt-1.25,14.7,n,Pt-1.16,17.1,e],[Pt+1.16,14.7,n,Pt+1.25,17.1,e],[Pt-1.2,17.04,n,Pt+1.2,17.14,e],[Pt-1.2,14.7,n,Pt-.55,14.81,e],[Pt+.55,14.7,n,Pt+1.2,14.81,e]]}var G2=4.05,yu=0,gu=0,bu=0,Ui=null,qf=0,xM=0,T0=0,jf={splash:0,land:0,jump:0,steps:0};function U0(){iu()||(Mr()?fc():yu=.14)}function sR(n,e,t,i){Jf(n),P0(n);let s=Ui!==null?.5:1,r=(i?6.2:3.1)*s,a=Math.sin(Yn),o=Math.cos(Yn),c=(e*o-t*a)*r,l=(-e*a-t*o)*r,u=!Cn&&gu<=0,h=1-Math.exp(-(u?2.5:12)*n);ht.x+=(c-ht.x)*h,ht.z+=(l-ht.z)*h,gu=Cn?.1:gu-n,yu-=n,yu>0&&gu>0?(ht.y=G2,yu=gu=0,Cn=!1,jf.jump++,Rv(Ui!==null)):ht.y=Cn?-1.5:ht.y-14*n,Ui!==null&&ht.y<-1&&(ht.y+=(-1-ht.y)*(1-Math.exp(-9*n))),ht.y<0&&!Cn&&(bu=-ht.y);let f=Ve.start.x,d=Ve.start.z,p=Cn;if(Ve.translate(new I(ht.x*n,ht.y*n,ht.z*n)),Cn=!1,Math.abs(Si()-Pt)<2.2&&Bn()>13.8&&Bn()<17.6){for(let v of oU())E0(v);for(let v of ld)E0(v.box,0);for(let v of cd)for(let M of v)E0(M.box,0)}for(let v of Es)v.t<.35&&Math.abs(v.c[0]-Si())<2.5&&Math.abs(v.c[1]-Bn())<2.5&&E0(v.b,0);for(let v=0;v<3;v++){let M=Ea.capsuleIntersect(Ve);if(!M||M.depth<1e-6)break;if(M.normal.y>.45)ht.y<=.5&&(Cn=!0),Ve.translate(new I(0,M.depth/M.normal.y,0));else{Ve.translate(M.normal.clone().multiplyScalar(M.depth));let _=ht.dot(M.normal);_<0&&ht.addScaledVector(M.normal,-_)}}{let v=Dt?.block(Ve.start.x,Pn(),Ve.start.z,Jn);v&&Ve.translate(new I(v[0],0,v[1]))}Cn&&!p&&bu>2.2&&(T0-=Math.min(.9,bu*.13),Ui===null&&(jf.land++,Cv(Math.min(1,bu/6)))),Cn&&(bu=0);let x=Pn()<.1?Yo(Ve.start.x,Ve.start.z):null,m=x!==null&&Pn()<x-.02?x:null,g=Math.hypot(ht.x,ht.z);if(m!==null&&Ui===null){let v=Math.max(1.1,Math.max(-ht.y,bu)+g*.25);jf.splash++,cg(Ve.start.x,x,Ve.start.z,v,ht.x,ht.z),Vm(Math.min(1,v/5))}Ui=m,Ui!==null?(Cn&&Kv(n,Ve.start.x,Ui,Ve.start.z,ht.x,ht.z)&&(jf.steps++,Wm(Math.min(1,g/2.4))),qf=Cn&&Math.hypot(e,t)>.5&&Math.hypot(Ve.start.x-f,Ve.start.z-d)<r*n*.35?qf+n:0,qf>.22&&(qf=0,ht.y=G2,Cn=!1,gu=0)):qf=0,T0+=(-xM*170-T0*20)*n,xM+=T0*n,Ve.start.y<-20&&k0(wa)}var Rc=[[],[],[],[]],SM=[],L0="",rR=-3.5,aR=n=>n<-1.2;function oR(n){return aR(n)?4:n<4.6?0:n<8?1:n<11.2?2:3}function EM(n,e,t){let i=t<-.7&&e<34;for(let c of SM)c.visible=i||t<4&&(e>19||Math.abs(n-Pt)<3.2&&e>9);let s=!i&&(e<4.2&&t<4||n<-7||n>46||e>20.5||e<-3.5),r=n>19.3&&n<25.4&&e>11.4&&t>-2.6,a=oR(t),o=s||r?"all":""+a;o!==L0&&(L0=o,Rc.forEach((c,l)=>{for(let u of c)u.visible=o==="all"||l===a}))}function cU(n,e,t){for(let i of Es)i.stall&&(i.o.visible=Math.abs(t-1.6-i.c[2])<1.6&&n>19.4&&n<25.3&&e<9&&n<Pt==i.c[0]<Pt)}function TM(n){return aR(n)?"Parking":n<2?"Ground floor":n<4.6?"Upper deck level":n<8.3?"Floor 1":n<11.6?"Floor 2":n<15?"Floor 3":"Roof"}var O0=document.createElement("canvas");O0.width=128;O0.height=64;var Ec=O0.getContext("2d"),AM=new ir(O0);AM.colorSpace=Mt;var V2="";function lU(){let n=0,e=9;cc.forEach((i,s)=>{let r=Math.abs(i-Ie.z);r<e&&(e=r,n=s)});let t=(Ie.go===null?"":Ie.go>Ie.at||cc[Ie.go]>Ie.z?"\u25B2 ":"\u25BC ")+(n===4?"P":n||"G");t!==V2&&(V2=t,Ec.fillStyle="#0a0a0a",Ec.fillRect(0,0,128,64),Ec.fillStyle="#ff5a3c",Ec.font="bold 46px sans-serif",Ec.textAlign="center",Ec.textBaseline="middle",Ec.fillText(t,64,35),AM.needsUpdate=!0)}var Ma=null,fM=0,W2=0,D0="",vM={t:performance.now()},cR=()=>{if(Lc?.p.k==="door")return Lc.p.d;let n=null,e=1.7;for(let t of Es)if(t.man&&Math.abs(Pn()-t.c[2])<1){let i=Math.hypot(Si()-t.c[0],Bn()-t.c[1])*(t.stall?1.6:1);i<e&&(e=i,n=t)}return n};function uU(){let n=Xs(),e=nR(),t=(uc()||mf())&&Lc?.p.k!=="door"?null:cR(),i=n?"":U1(Pn(),Si(),Bn()),s=n||t||i||mf()?null:Dt?.near(Ve.start.x,Pn(),Ve.start.z),r=Ug()||iu()?"":Mr()?uc()?"walk":"up":i&&(Pr||!t)?"shop"+i:s?"car"+s.name:n?Ie.used||Lc?"":"cab":t?t.lock?"locked":t.on?"":"door":e>=0?"call"+(Ie.at===e&&Ie.go===null&&Ie.door>.5?"open":Ie.go===e||Ie.q.includes(e)?"wait":""):"";if(r===D0)return;D0=r;let a=St("#hint");a.hidden=!r,a.textContent=r==="up"||r==="walk"?wi?"Tap here to stand up":r==="up"?"Press E to stand up":"Walk to stand up":r.startsWith("shop")?r.slice(4):s?(wi?"Tap here to ":"Press E to ")+(s.r.s.legs||s.r.s.two?"ride the ":"drive the ")+s.name:r==="cab"?wi?"Tap a button on the steel panel beside the door":"Click a button on the steel panel beside the door":r==="door"?wi?"Tap here to open the door":"Press E or click the door to open it":r==="locked"?"This door is locked":r==="callopen"?"The elevator is here. Walk in.":r==="callwait"?"The elevator is on its way":wi?"Tap here to call the elevator":"Press E to call the elevator"}function B0(){if(xf())return;if(Xs())return Eu(0,0);if(Pr)return m0();if(Lc?.p.k!=="door"&&(Pg(0,0)||Dg(0,0)))return;if(Mr())return fc();let n=cR();if(n){iR(n);return}let e=Dt?.near(Ve.start.x,Pn(),Ve.start.z);if(e){hR(e);return}let t=nR();t>=0&&Su(t)}var q2={};function A0(n){let e={x:0,y:0,run:!1},t=null;try{t=[...navigator.getGamepads?.()||[]].find(d=>d&&d.connected&&d.axes.length>=2)}catch{}if(!t)return e;let i=d=>{let p=Math.abs(d||0);return p<.16?0:Math.sign(d)*(p-.16)/.84},s=d=>!!t.buttons[d]?.pressed,r=d=>{let p=s(d),x=p&&!q2[d];return q2[d]=p,x};if(e.x=i(t.axes[0]),e.y=-i(t.axes[1]),ai())return[0,9].map(r).some(Boolean)&&Ra(),e;if(Ji()){let[d,p]=[0,1].map(r);return Zy(d,p),e}if(Dt?.busy()&&!ai()){let d=y=>t.buttons[y]?.value??0,[p,x,m,g,v,M]=[0,1,2,3,9,10].map(r),_=i(t.axes[2]),w=i(t.axes[3]);return(_||w)&&Dt.look(_*n*3,w*n*2),v&&go(),{...e,x:i(t.axes[0]),go:d(7),stop:d(6),hand:s(0)||s(5),full:s(2)||s(4),leave:g,cam:r(12)||r(11),reset:r(13),horn:M||x,cross:p,square:m}}if(An){let d=[0,1,3,12,13,14,15].map(r);return d[1]||d[2]?va():d[0]?G1():d[3]||d[5]?uu(-1):(d[4]||d[6])&&uu(1),{x:0,y:0,run:!1}}let a=i(t.axes[2]),o=i(t.axes[3]);(a||o)&&_M(a*Math.abs(a)*n*2.9,o*Math.abs(o)*n*2.1,1),e.run=s(6)||s(7)||s(10);let c=r(0),l=r(1),u=r(2),h=r(3),f=r(9);if(!St("#in").hidden)(c||f)&&Ra();else{if(f)return go(),e;if(c&&U0(),h)return fu(),e;if(l&&Og())return e;if(l||u){if(xf()||Eu(0,0))return e;B0()}}return(e.x||e.y)&&Ra(),e}var dM=(n,e)=>{if(ys()){let t=Math.min(20,n)-e+(Ie.debt??0);for(Ie.debt=0;t>0;t-=.05)Jf(Math.min(t,.05))}};function X2(n){if(n<.5&&(fM+=n,++W2===50)){if(fM/50>.036&&(Kf>.7||_u.refl)){let e=document.body.classList;_u.refl?_u.refl=!1:e.contains("plain")?(Kf=Math.max(.65,Kf*.82),MM()):e.add("plain")}fM=0,W2=0}}var yM=0;function lR(n){requestAnimationFrame(lR);let e=n??performance.now(),t=Math.max(0,e-vM.t)/1e3,i=yM=Math.min(.1,t);if(vM.t=e,!!Ta){if(qy()||HU(i),aM(),M0()?C0=!0:C0&&(C0=!1,Sa=!0),ai()&&!ys()){A0(i),au(i),(Sa||Cf()||C0)&&(Sa=!1,nd());return}if(Ji()){A0(i),Jf(i),dM(t,i),P0(i),au(i);let s=jy(),r=z1();r&&kf(i),Dt?.idle(i),($y(i)||Sa||r||M0())&&(Sa=!1,_e.updateMatrixWorld(),b0(),td()),Gh(i,{cam:_e,L:Ie,zone:Kt,pos:s,ground:!0,cab:!1,wet:!1,gust:jl(_e.position.x,_e.position.z)});return}if(Dt?.busy()){if(window.T.pause)return;let s=A0(i);Jf(i),dM(t,i),P0(i),Dt.tick(i,ai()?{hand:!0}:gc()?{}:s),kf(i),Dt.busy()&&uR(),au(i),td(),Gh(i,{cam:_e,L:Ie,zone:Kt,pos:window.T.pos(),ground:!1,cab:!1,wet:!1,gust:jl(_e.position.x,_e.position.z)}),X2(t),Pa&&J2(t);return}if(Dt?.idle(i),!window.T.pause){let s=A0(i),r=(Kn.KeyD||Kn.ArrowRight?1:0)-(Kn.KeyA||Kn.ArrowLeft?1:0)+Ca.x+s.x,a=(Kn.KeyW||Kn.ArrowUp?1:0)-(Kn.KeyS||Kn.ArrowDown?1:0)+Ca.y+s.y;(ai()||An||gc())&&(r=a=0);{let l=w_(Yn,is,i);l&&({x:r,y:a,yaw:Yn,pitch:is}=l)}let o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let c=Math.max(1,Math.ceil(i/.012));if(Mr())Jf(i),P0(i),u_(i,o>.4);else for(let l=0;l<c;l++)sR(i/c,r,a,Kn.ShiftLeft||Kn.ShiftRight||s.run);dM(t,i);{let l=!ai()&&Cn&&Ui===null&&!Xs()&&!An&&!gc();o_(l),Jy(l&&(!Mr()||Lg()),n_()),__(l&&!Mr(),!!Lc||!!Pr||uc()),(uc()||Ug())&&i_(),c_()}kf(i),PU(),uU(),Gh(i,{cam:_e,L:Ie,zone:Kt,pos:window.T.pos(),ground:Cn,cab:Xs(),wet:Ui!==null,gust:jl(_e.position.x,_e.position.z)}),au(i),X2(t),Pa&&J2(t)}nd()}}function uR(){PM.value=Dt.view===2?1.5:5.4;let[n,e,t]=Dt.where();Ve.start.set(n,t+Jn+.02,-e),Ve.end.set(n,t+F0-Jn+.02,-e),ht.set(0,0,0),Yn=Dt.yaw(),is=0,Cn=!0,Ui=null}function hR(n){if(g0())return ho(`Finish your ${yi[g0()].name} first`);if(Dt.enter(n)){ud(),St("#hint").hidden=!0,D0="-";for(let e of DM)e.visible=!1}}function hU([n,e,t],i){PM.value=0,k0([n,-t,e,i/Ic,-6]),_e.fov=innerWidth<innerHeight?84:72,_e.updateProjectionMatrix(),Ma=null,D0="-",Cn=!0,ud()}var fU=(n,e)=>[...Es.filter(t=>t.t<.6&&Math.abs(t.c[0]-n)<6&&Math.abs(t.c[1]+e)<6).map(t=>[t.b[0],-t.b[4],t.b[2],t.b[3],-t.b[1],t.b[5]]),...Math.abs(n-Pt)<6&&e<-9&&e>-20?[[Pt-1.2,-14.8,-4,Pt+1.2,-14.45,16]]:[]];async function dU(){let[n,e]=await Promise.all([xt("drive"),xt("rides").then(ur)]),t=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),i=await import(t).finally(()=>URL.revokeObjectURL(t)),s=[];$e.traverse(c=>{let l=/(o_soil|o_hearth|o_turf|lawn|o_gravel)/.exec(c.material?.name||""),u=/^0_Yard/.test(c.name);(l||u)&&c.isMesh&&!c.isInstancedMesh&&s.push([c,l?{o_soil:1,o_hearth:1,o_gravel:3}[l[1]]??2:0,u])}),s.sort((c,l)=>c[2]-l[2]||c[1]-l[1]);let r=(c,l,u,h,f,d)=>{let p=new Oo(new I(c,l+Jn+.06,u),new I(c,l+F0-Jn,u),Jn),x=Ea.capsuleIntersect(p);return(!x||x.depth<.03||x.normal.y>.7)&&!Ea.blocked(new I(h,f+1,d),new I(c,l+1,u))},a=new rt,o=await i.open({net:Mf,X:{BufferAttribute:Ye,BufferGeometry:ct,CanvasTexture:ir,Color:ce,Group:rt,Matrix4:Se,Mesh:Ke,MeshBasicMaterial:$t,MeshStandardMaterial:Dn,PlaneGeometry:Vn,Points:ps,Quaternion:Xt,ShaderMaterial:bt,Vector2:xe,Vector3:I,SRGBColorSpace:Mt,AdditiveBlending:Zr},bytes:e,clip:c=>xt("audio/"+c),sound:Gl,sc:a,cam:_e,R:Qe,solid:Ea,soft:s,keys:Kn,mv:Ca,free:r,out:hU,floor:rR,water:Yo,boxes:fU,zone:()=>Kt,dark:()=>vt.lamps>.5,darkForAll:()=>cv()>.5,air:()=>.12+.88*vt.sun,deep:()=>!!SM[0]?.visible,calm_:matchMedia("(prefers-reduced-motion: reduce)").matches,told:(c,l)=>Yf(c,l,c+l.vehicle),splash:(c,l,u,h,f)=>{let d=Yo(c,l);d!==null&&(cg(c,d,l,u,h,f),Vm(Math.min(1,u/6)))}});await H0(),await Nc(a),$e.add(a),Dt=o,G0(["park"])}var RM=null;async function pU(){let n=await xt("cats"),e=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),t=await import(e).finally(()=>URL.revokeObjectURL(e)),i=()=>{let r=Dt?.busy()?[]:[[Si(),Bn(),Pn(),.62,1.3]];if(ys())for(let a of qg())a.now&&r.push([a.now.x,a.now.y,a.now.z,.62,1.3]);for(let a of Dt?.all??[])if(a===Dt.me||Dt.fleet.driven(a)){let[o,c,l]=a.r.at;r.push([o,-l,c,2.6,4])}return r},s=await t.open({X:{Bone:Ds,BufferAttribute:Ye,BufferGeometry:ct,CanvasTexture:ir,Group:rt,Matrix4:Se,Mesh:Ke,MeshBasicMaterial:$t,MeshStandardMaterial:Dn,PlaneGeometry:Vn,Quaternion:Xt,Skeleton:Hr,SkinnedMesh:zr,Sphere:kt,Texture:zt,Vector3:I,SRGBColorSpace:Mt},R:Qe,files:qa,cam:_e,solid:Ea,near:i,breathe:H0});await Nc(s.root),$e.add(s.root),RM=s}var{watch:z0,watchError:Aa}=window,j2=new Set,Yf=(n,e,t=n)=>{j2.has(t)||(j2.add(t),z0(n,e))},R0=0,K2=0,mU=()=>{try{let n=Qe.getContext(),e=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"unknown"}};function J2(n){if(Ie.go!==null&&Xs())Yf("elevator_ridden");else{let t=TM(Pn());Yf("level_reached",{level:t},t)}Ui!==null&&Yf("pool_entered"),n<.5&&R0<30&&(R0+=n,K2++,R0>=30&&z0("frame_rate",{fps:Math.round(K2/R0),sharpness:Kf,reflections:_u.refl}))}Qe.domElement.addEventListener("webglcontextlost",()=>z0("graphics_lost"));var _u={refl:!0},Lc=null,CM=[["cab",22.35,15.7,1.5,(n,e,t)=>tR()],["park",21,8.6,-1.8,(n,e,t)=>t<-.35&&e<20.6],["tunnel",16,27,-1.8,(n,e,t)=>t<-.2&&e>=20.6&&e<33],["out",28.6,-34,2.6,(n,e,t)=>e<4.2&&t<4.6||n<-7||n>46||e>20.6],["hall",21.5,8.9,1.9,(n,e,t)=>t<4.6&&n>14.7&&n<30.2&&e<11.2],["lobby",22.3,12.6,1.5,(n,e,t)=>t<4.6&&n>19.4&&n<25.3],["cantine",4,9.6,1.9,(n,e,t)=>t<4.6&&n<=14.7&&!(t>2.4&&e>12.7)],["deck",0,16.2,4.4,(n,e,t)=>t<4.6&&n<=14.7],["nurse",38,8.5,1.9,(n,e,t)=>t<4.6],...[5.3,8.55,11.8].flatMap((n,e)=>[["w"+e,20.4,1.4,n+1.7,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<4.5],["l"+e,22.35,7.6,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<12],["s"+e,22.35,13.2,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3],["a"+e,e<2?9:8,e<2?5.6:14.6,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5&&!(e===2&&i<12.4)],["c"+e,9,8.8,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5],["b"+e,35.5,e<2?10.6:12.4,n+1.7,(t,i,s)=>s<n+2.4]]),["s3",22.35,13.2,16.6,(n,e,t)=>n>19.4&&n<25.3&&e>11.85&&t<17.8],["roof",22,-20,20,()=>!0]],ns={},fR=new Rl(Qe),Kt="",pM=1.5,gU={park:1.35,tunnel:1.25,out:.85,b2:.85,s3:1.3},Cc=new Lo("#fff","#bdb6aa",1.3);Cc.visible=!1;$e.add(Cc);function dR(n){Vf(0);let e=n[0],t=$e.fog,i=t.near,s=t.far,r=$e.environment,a=$e.userData.sky.material.color,o=e==="out"||e==="roof",c=vt.sun;Fm(!0),qv(),t.near=1e7,t.far=2e7,$e.environment=null,Cc.visible=!0,Cc.intensity=o?0:e[0]==="w"?2.3:1.3,o&&a.setRGB(1,1-.18*c,1-.37*c),qs&&(qs.visible=!1),ri.on.value=0,Rc.forEach((l,u)=>{for(let h of l)h.visible=o||u===oR(n[3]-1.6)}),ed(Qe.shadowMap.needsUpdate?"all":"far"),ns[e]=fR.fromScene($e,0,.1,800,{size:256,position:new I(n[1],n[3]+(e==="cab"?Ie.z:0),-n[2])}).texture,Cc.visible=!1,Fm(!1),a.set("#fff"),t.near=i,t.far=s,$e.environment=r,L0="x"}function bU(){let n=_e.position.x,e=-_e.position.z,t=_e.position.y,i=CM.find(a=>a[4](n,e,t)),s=1+(vt.open-1)*(1-Sc.on),r=gU[i[0]]??(i[0]==="roof"?.85:/^s\d/.test(i[0])?2.5:1.5);{let a=i[0]==="out"||i[0]==="roof"?r*(e>-2.4&&t<4.6&&n>-2&&n<44&&e<4.3?1+(s-1)*.12:s):i[0]==="tunnel"?r*(1+s)/2:r;pM+=(a-pM)*(T.pause?1:.05)}Qe.toneMappingExposure=pM,Dm(Mi,i[0]==="out"||i[0]==="roof"||i[0]==="tunnel"?8:5.5),$e.environmentIntensity=i[0]==="out"||i[0]==="roof"?1-.65*(1-vt.sun)*Math.min(1,Math.max(0,-vt.e/11)):1,i[0]!==Kt&&(Kt=i[0],ns[Kt]||dR(i),$e.environment=ns[Kt])}var ri={on:{value:0},tex:{value:null},mat:{value:new Se},y:{value:0}},Tc=new Jt(512,512,{type:fn,generateMipmaps:!0,minFilter:ms});ri.tex.value=Tc.texture;var pR=new fs(new Uint8Array([0,0,0,255]),1,1);pR.needsUpdate=!0;var dn=new nn,Xf=new Gn,_a=new We,Y2=new We,NB=new I,xU=[rR,0,2.75,5.3,8.55,11.8],mM=null,vU=()=>mM?.n===Rc.flat().length?mM.A:(mM={A:[...Rc.flat(),...Es.map(n=>n.o),...cd.flat().map(n=>n.o),...ld.map(n=>n.o),...Ac],n:Rc.flat().length}).A,mR=[];function yU(){ri.on.value=0;let n=Kt==="out"||Kt==="roof";if(!_u.refl||Kt[0]==="s"||!Ta)return;let e=-9;if(n){gR(_e);let l=1e9;for(let u of mR){let h=u.b.distanceToPoint(_e.position);h<l&&_e.position.y>u.y+.1&&IM.intersectsBox(u.b)&&(l=h,e=u.y-.004)}if(l===1e9)return}else for(let l of xU)_e.position.y>l+.4&&(e=l);if(e<-8)return;let t=Math.min(1024,Qe.domElement.width>>1),i=Math.min(1024,Qe.domElement.height>>1);(Tc.width!==t||Tc.height!==i)&&Tc.setSize(t,i),e+=.004,dn.copy(_e),dn.matrixAutoUpdate=!1;let s=new Se().set(1,0,0,0,0,-1,0,2*e,0,0,1,0,0,0,0,1);_e.updateMatrixWorld();let r=new Se().makeScale(1,-1,1);dn.matrixWorld.multiplyMatrices(s,_e.matrixWorld).multiply(r),dn.matrixWorldInverse.copy(dn.matrixWorld).invert(),dn.matrixWorld.decompose(dn.position,dn.quaternion,dn.scale),dn.matrix.copy(dn.matrixWorld),dn.matrixWorldAutoUpdate=!1,dn.projectionMatrix.copy(_e.projectionMatrix),ri.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(_e.projectionMatrix).multiply(new Se().copy(dn.matrixWorldInverse)),ri.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(_e.projectionMatrix).multiply(dn.matrixWorldInverse),Xf.setComponents(0,1,0,-e).applyMatrix4(dn.matrixWorldInverse),_a.set(Xf.normal.x,Xf.normal.y,Xf.normal.z,Xf.constant);let a=dn.projectionMatrix.elements;Y2.set((Math.sign(_a.x)+a[8])/a[0],(Math.sign(_a.y)+a[9])/a[5],-1,(1+a[10])/a[14]),_a.multiplyScalar(2/_a.dot(Y2)),a[2]=_a.x,a[6]=_a.y,a[10]=_a.z+1-.003,a[14]=_a.w,dn.projectionMatrixInverse.copy(dn.projectionMatrix).invert();let o=qs&&qs.visible;qs&&(qs.visible=!1),ri.tex.value=pR;let c=n?vU().filter(l=>l.visible):[];for(let l of c)l.visible=!1;ed("mirror"),Qe.setRenderTarget(Tc),Qe.clear(),Qe.render($e,dn),Qe.setRenderTarget(null);for(let l of c)l.visible=!0;ri.tex.value=Tc.texture,qs&&(qs.visible=o),ri.y.value=e,ri.on.value=1}$v(Qe,$e,_e);Xv(ri);var _U=n=>{n.roughness=1,n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=.08; reflectedLight.directSpecular*=.2; reflectedLight.indirectDiffuse*=vec3(1.75,1.55,1.3);`)},n.customProgramCacheKey=()=>"matte"},PM={value:0};function MU(n){n.onBeforeCompile=e=>{e.uniforms.uNear=PM,e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Fe.normal_fragment_begin.replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
   {vec3 L=directionalLights[0].direction; float b=pow(clamp(dot(-geometryViewDir,L)*.5+.5,0.,1.),3.); float sh=clamp(length(reflectedLight.directDiffuse)*2.,.35,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*directionalLights[0].color*(.03+.13*b)*sh*vColorK; reflectedLight.directDiffuse*=.5; reflectedLight.indirectDiffuse*=vec3(1.3,1.25,1.05); reflectedLight.indirectSpecular*=.06*vColorK; reflectedLight.directSpecular*=.12; }
   #endif`).replace("void main() {",`uniform float uNear;
void main() {
 if(uNear>0.&&length(vViewPosition)<uNear*(.7+.3*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.0058))))))discard;
 float vColorK=1.;
 #ifdef USE_COLOR
 vColorK=vColor.r;
 #endif
`)},n.customProgramCacheKey=()=>"leaf"}var wU=Fe.lights_fragment_begin.replace("NUM_DIR_LIGHTS > 0","0 > 0").replace("NUM_HEMI_LIGHTS > 0","0 > 0").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_HEMI_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"");function SU(n,e,t,i){n=n.clone(),n.lightMap=na("light:"+e),n.lightMapIntensity=t[0]*Math.PI;let s=e==="park"?jt.park:/^[0-3]$/.test(e)?jt.inside:jt.outside,r=na("night:"+e),a=new I(...t[1]).multiplyScalar(Math.PI),o=n.name==="o_rusth"&&e==="site"?[km,km.code]:/^img:o_win/.test(n.name)?[Ho,Ho.strip]:n.name==="o_pane"?[Ho,Ho.pane]:null;return n.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`);let l=Fe.lights_fragment_maps.replace("irradiance += getIBLIrradiance( geometryNormal );","if(uDay.r>0.)irradiance+=uDay*getIBLIrradiance(geometryNormal);").replace("lightMapTexel.rgb * lightMapIntensity;","vec3(0.); if(uDay.r>0.)lightMapIrradiance=lightMapTexel.rgb*lightMapIntensity*uDay; if(uDay.r<1.){vec3 n=texture2D(uNight,vLightMapUv).rgb*uRange; lightMapIrradiance+=n.r*uWarm+n.g*uWhite+n.b*uAir;}");l+=`
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance*=smoothstep(0.,.55,dot(lightMapIrradiance,vec3(.33))*uGain);
  ${i?`if(uOn>.5&&abs(vW.y-uY)<.03){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w+(normal.xy-nonPerturbedNormal.xy)*.05; float d=length(vW-cameraPosition), l=1.2+${i.toFixed(2)}*3.; vec3 c=textureLod(uR,u,l).rgb*.4; float e=.0035*(1.+${i.toFixed(2)}*6.); c+=.15*(textureLod(uR,u+vec2(e,0.),l).rgb+textureLod(uR,u-vec2(e,0.),l).rgb+textureLod(uR,u+vec2(0.,e*1.6),l).rgb+textureLod(uR,u-vec2(0.,e*1.6),l).rgb); radiance=min(c,vec3(6.)); djKeep=1.;}`:""}
#endif`,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uOn,uY,uGain; uniform mat4 uM; uniform sampler2D uR,uNight; uniform vec3 uDay,uWarm,uWhite,uAir,uRange;
`+(o?o[0].head:"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(o?o[1]:"")).replace("#include <lights_fragment_begin>",wU).replace("#include <lights_fragment_maps>",l),Object.assign(c.uniforms,{uOn:ri.on,uY:ri.y,uM:ri.mat,uR:ri.tex,uNight:{value:r},uRange:{value:a},uDay:s.day,uWarm:s.warm,uWhite:s.white,uAir:s.air,uGain:jt.gain},o?.[0].uniforms)},n.customProgramCacheKey=()=>"b"+(i||0)+(o?o[1].length:""),n}var EU={p_floor:.34,floor:.25,floorB:.3,tile:.45,terrazzo:.22,tealfl:.25,yline:.25,navyline:.25,yellow:0,black:0},TU={palm:[4.5,48,24,6],tree:[2,34,40,2.4],o_tree:[3.6,42,34,6],o_weep:[3.6,42,20,6],hbush:[.4,16,120,1.4],hrose:[.3,16,80,1.2],hgrass:[.4,14,120,1.4]},$f=[],IM=new nr,AU=new Se,gM=new kt,RU=.7,CU=13,gR=n=>IM.setFromProjectionMatrix(AU.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse.copy(n.matrixWorld).invert()));function ed(n,e=_e){gR(e);let t=e.position,i=n==="mirror",s=e.isPerspectiveCamera?Qe.domElement.height*e.projectionMatrix.elements[5]/(i?4:2):1e6;i&&(n=!1);for(let r of $f){let a=r.now;a[0]=a[1]=a[2]=0;for(let o=0;o<r.m.length;o++){if(!r.on[o].visible)continue;let c=r.p[o],l;if(n)l=n==="far"&&r.tier[2]?2:r.tier[1]?1:0;else{if(gM.center.set(c[0],c[1],c[2]),gM.radius=c[3],!IM.intersectsSphere(gM))continue;let h=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),f=c[3]*s/Math.max(h,.01);if(c[4]&&f<RU)continue;l=r.tier[2]&&f<CU?2:r.tier[1]&&(i||h>=r.d||a[0]>=r.cap)?1:0}let u=r.want[l];u[a[l]]!==o&&(u[a[l]]=o,r.dirty[l]=Math.min(r.dirty[l],a[l])),a[l]++}for(let o=0;o<3;o++){let c=r.tier[o];if(!c)continue;let l=r.dirty[o],u=a[o];for(let h of c)h.visible=u>0,h.count=u;if(l<u){for(let h of c)for(let[f,d,p]of[[h.instanceMatrix,r.m,16],[h.instanceColor,r.c,3]])if(f){for(let x=l;x<u;x++)d[r.want[o][x]].toArray(f.array,x*p);f.addUpdateRange(l*p,(u-l)*p),f.needsUpdate=!0}}r.dirty[o]=1e9}}}var qs=null;function td(){if(Vf(0),Cf())return b1(Qe,yM);_e.updateMatrixWorld(),$e.userData.sky.position.copy(_e.position),cU(_e.position.x,-_e.position.z,_e.position.y),Ta&&bU(),EM(_e.position.x,-_e.position.z,_e.position.y-1.6),Ta&&(dv(performance.now()/1e3%7200,LR),iy(),Vf(1),Qv(performance.now()/1e3,Ve.start.x,Pn(),Ve.start.z),RM?.tick(window.T.pause?0:yM,ys()?Mf.time()/1e3:null,to),qs&&(qs.visible=Math.abs(_e.position.x-Pt)<4&&_e.position.z>-17.1&&_e.position.z<-9&&Math.abs(_e.position.y-Ie.z-1.6)<1.4&&Ie.door>0||tR()),yU(),ed()),lU(),Qe.render($e,_e),Ta&&(sy(Si(),Bn(),Pn(),Yn),fy(Si(),Bn(),Yn))}function nd(){let n=Ve.end.y+Jn-.1;Ma=Ma===null||Math.abs(Ma-n)>.6||Ie.go!==null&&Xs()?n:Ma+(n-Ma)*.35,Mr()?(h_(_e.position),Ma=null):_e.position.set(Ve.start.x,Ma+Math.max(-.22,Math.min(.05,xM)),Ve.start.z),_e.rotation.set(is,Yn,0),_e.updateMatrixWorld(),b0(),td()}var Pa=!1,Sa=!1,C0=!1,Zf=!1,ai=()=>Pa&&!St("#in").hidden,Ra=()=>{Ta&&!St("#in").hidden&&(St("#in").hidden=!0,Yf("walk_started",{touch:wi}),Pa||i0(),Pa=!0,u1(),document.body.classList.add("walking"),document.activeElement?.blur?.(),Vh(!1),X_())},bR=()=>{for(let n in Kn)Kn[n]=!1;for(let n in Dc)delete Dc[n];sd=null,Ca.x=Ca.y=0,NM.style.transform="",ht.set(0,0,0)},ud=()=>{Ms(!1),co(!1),bR()},go=()=>{!Pa||ai()||Ji()||(va(),ud(),document.body.classList.remove("walking"),M_(),h1(),St("#in").hidden=!1,St("#go").focus({preventScroll:!0}),Vh(!ys()),document.pointerLockElement&&document.exitPointerLock())};addEventListener("resize",()=>Sa=!0);var _M=(n,e,t)=>{if(Dt?.busy())return Dt.look(n*t,e*t);Yn-=n*t,is=Math.max(-1.45,Math.min(1.45,is-e*t))};addEventListener("keydown",n=>{if(H1(n)||i1(n))return;if(n.target.tagName==="INPUT"){n.key==="Enter"?St("#go").click():n.key==="Escape"&&(St("#in").hidden&&Ms(),n.target.blur());return}if(n.code==="Space"&&n.target.tagName==="BUTTON"&&!St("#in").hidden||(Kn[n.code]=!0,/Arrow|Space/.test(n.code)&&n.preventDefault(),n.repeat||!Ta))return;if(n.code==="Escape"){Ef()||go();return}if(!ai()&&Dt?.busy()&&Dt.key(n.code)||ai()&&/^(KeyE|KeyG|KeyP|Digit|Numpad)/.test(n.code))return;n.code==="Space"&&(St("#in").hidden?U0():I0()),!St("#in").hidden&&/^(Key[WASD]|Arrow)/.test(n.code)&&I0(),n.code==="KeyE"&&B0(),n.code==="KeyX"&&!ai()&&Og(),!n.ctrlKey&&!n.metaKey&&!n.altKey&&uM(n.code),n.code==="KeyI"&&fu(),n.code==="KeyC"&&!n.ctrlKey&&!n.metaKey&&!Ji()&&document.body.classList.contains("online")&&(Cf()?I0():(go(),Ar("look")));let e=/^(?:Digit|Numpad)([0-3])$/.exec(n.code);e&&Xs()&&(Ie.used=!0,Su(+e[1])),/^Key[GP]$/.test(n.code)&&Xs()&&(Ie.used=!0,Su(n.code==="KeyP"?4:0))});addEventListener("keyup",n=>Kn[n.code]=!1);addEventListener("blur",()=>{for(let n in Kn)Kn[n]=!1});var Oi=Qe.domElement,Dc={},wi=matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",wi);var Mu=new Yr,wu=[];function LM(n,e){Mu.setFromCamera(new xe(n,e),_e),Mu.far=2.6;let t=Mu.intersectObjects(wu.map(r=>r.o),!0)[0];if(!t)return null;let i=null,s=t.object;for(;s&&!i;)i=wu.find(r=>r.o===s),s=s.parent;return{p:i,f:i.k==="panel"?vR[Math.max(0,Math.min(4,Math.floor((Ie.z+1.86-t.point.y)/.216)))]:0}}var xR=(n,e)=>(Mu.setFromCamera(new xe(n,e),_e),F1(Mu.ray.origin,Mu.ray.direction,Pn())),vR=[3,2,1,0,4];function Eu(n,e){if(Dt?.busy())return!1;let t=LM(n,e);return t?(t.p.k==="call"?Su(t.p.fl):t.p.k==="door"?iR(t.p.d):(Ie.used=!0,Su(t.f)),!0):m0(xR(n,e))||Pg(n,e)||Dg(n,e)}var DM=[];function PU(){let n=wi?null:LM(document.pointerLockElement===Oi?0:xu[0],document.pointerLockElement===Oi?0:xu[1]);Lc=n;let e=wi||document.pointerLockElement===Oi||!yR;k1(n||An?null:xR(e?0:xu[0],e?0:xu[1])),St("#x").classList.toggle("on",!!n||!!Pr||uc()||mf()),DM.forEach((t,i)=>{let s=Ie.go===i||Ie.q.includes(i)||Ie.at===i&&Ie.go===null&&Ie.door>.05,r=n&&n.p.k==="panel"&&n.f===i;t.visible=s||r,t.material.color.set(s?"#ffb020":"#ffffff"),t.position.y=Ie.z+1.86-.108-.216*vR.indexOf(i)})}var xu=[0,0],yR=!1;Oi.addEventListener("pointerdown",n=>{if(!(Ji()||co()||e0()||Ef())){if(Ra(),n.pointerType!=="mouse")try{Oi.setPointerCapture(n.pointerId)}catch{}Dc[n.pointerId]=[n.clientX,n.clientY,n.clientX,n.clientY],n.pointerType==="mouse"&&(document.pointerLockElement===Oi?Eu(0,0):Eu(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2)||Tu())}});Oi.addEventListener("pointermove",n=>{if(yR=n.pointerType==="mouse",xu[0]=n.clientX/innerWidth*2-1,xu[1]=1-n.clientY/innerHeight*2,Ji())return;if(document.pointerLockElement===Oi)return Zf&&_M(n.movementX,n.movementY,.0022);let e=Dc[n.pointerId];e&&(_M(n.clientX-e[0],n.clientY-e[1],.0045),e[0]=n.clientX,e[1]=n.clientY)});Oi.addEventListener("pointerup",n=>{let e=Dc[n.pointerId];e&&n.pointerType!=="mouse"&&Math.hypot(n.clientX-e[2],n.clientY-e[3])<8&&Eu(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),delete Dc[n.pointerId]});Oi.addEventListener("pointercancel",n=>delete Dc[n.pointerId]);var id=St("#st"),NM=St("#nb"),sd=null,_R=n=>{let e=id.getBoundingClientRect(),t=(n.clientX-e.left-e.width/2)/(e.width/2),i=(n.clientY-e.top-e.height/2)/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),Ca.x=t,Ca.y=-i,NM.style.transform=`translate(${t*32}px,${i*32}px)`};id.addEventListener("pointerdown",n=>{Ra(),sd=n.pointerId,id.setPointerCapture(sd),_R(n)});id.addEventListener("pointermove",n=>{n.pointerId===sd&&_R(n)});for(let n of["pointerup","pointercancel"])id.addEventListener(n,()=>{sd=null,Ca.x=Ca.y=0,NM.style.transform=""});St("#hint").onclick=()=>Mr()?fc():B0();var IU={open(){return!Ta||Ji()||Dt?.busy()?!1:(Ra(),ud(),Zf=!1,document.pointerLockElement&&document.exitPointerLock(),!0)},close(){FM&&Tu()}},rd=St("#jump");rd.addEventListener("pointerdown",n=>{n.preventDefault(),Ra(),U0(),rd.classList.add("on")});for(let n of["pointerup","pointercancel","pointerleave"])rd.addEventListener(n,()=>rd.classList.remove("on"));rd.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===Oi;if(n&&!wR()){Pc=++ER,Zf=!0,document.exitPointerLock();return}if(!n){let e=Pc;Pc=0,Zf&&!e&&go()}Zf=n,n&&(FM=!0)});var FM=!1,MR=0,wR=()=>Pa&&!ai()&&!Ji()&&!Qg()&&!An&&!gc(),SR=()=>{if(wR()&&document.pointerLockElement!==Oi)try{let n=Pc;Oi.requestPointerLock()?.then?.(()=>{Pc===n&&(Pc=0)},()=>{})}catch{}},Tu=()=>{wi||(MR=6,SR())},I0=()=>{Ra(),Tu()};document.addEventListener("pointerlockerror",()=>{MR-- >0&&setTimeout(SR,300)});St("#go").onclick=()=>{e0()||I0()};St("#pause").onclick=go;var Pc=0,ER=0,TR=()=>{let n=document.pointerLockElement===Oi;return n&&(Pc=++ER,document.exitPointerLock()),n};f1({walking:()=>Pa&&!ai()&&!Ji()&&!An&&!gc(),free:TR,lock:Tu,rest:go,shows:n=>{v1(n==="look"),t1(n==="mchat"),Sa=!0}});s1({can:()=>Pa&&!ai()&&!Ji()&&!An&&!Qg()&&!c1()&&document.body.classList.contains("online"),stop:bR,free:TR,lock:Tu,esc:Ef,send:H_,live:ys});y1(()=>Ar("look"));var vu=window.LOAD,H0=()=>new Promise(n=>{let e=0,t=()=>{e++||n()};requestAnimationFrame(()=>setTimeout(t,0)),setTimeout(t,60)}),po=async(n,e)=>{vu.set(n,e),await H0()},LU=n=>{vu.fail("The campus did not load. Reload the page, or update your browser."),Aa(n),console.error(n)},kM=n=>new pm().setMeshoptDecoder(mE).parseAsync(n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),""),Ss=(n,e)=>n.traverse(t=>t.isMesh&&e(t)),DU=Math.min(8,Qe.capabilities.getMaxAnisotropy()),$2=new Set;function UM(n){n.traverse(e=>{if(!e.isMesh||$2.has(e.material))return;let t=e.material,i=t.userData.pic;if($2.add(t),i&&(i.map&&(t.map=na(i.map),t.map.anisotropy=DU),i.emissive&&(t.emissiveMap=na(i.emissive)),i.normal)){t.normalMap=na(i.normal,!0);let s=i.bump??1;t.normalScale.set(s,-s)}if(t.transparent&&(t.depthWrite=!1,t.map&&(t.polygonOffset=!0,t.polygonOffsetFactor=-2)),t.side=t.transparent?pt:Ti,/^(img|leaf)/.test(t.name)&&(t.side=pt),/^(steelD|tealfl|yline|navyline|lgrey|black|lblue|sofab|teal|grey|p_(line|yel|teal|dark))$/.test(t.name)&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4),t.name==="lamp"&&(t.emissiveIntensity=5),t.name==="frost"&&(t.opacity=.2,t.roughness=.12),t.name==="lawn"&&t.color.set("#b9ad8c"),t.name==="glow"&&(t.emissiveIntensity=2.2),t.name.startsWith("img:imac")&&(t.emissiveIntensity=.75),/^(leaf|img:yleaf)/.test(t.name)&&(t.side=pt),/^img:o_win/.test(t.name)&&(t.roughness=.14),/^(img:o_(bark|palm):|bark$|o_(boot|core|white|cream|cream2|sand)$)/.test(t.name)&&_U(t),/^img:(foli|fan|fandry|o_frond|o_leaf|o_shade|o_weep):/.test(t.name)&&(MU(t),t.transparent=!1,t.depthWrite=!0,t.alphaTest=.38,t.alphaToCoverage=!0,t.side=pt,t.roughness=.75),/^img:spray/.test(t.name)&&(t.side=pt,t.depthWrite=!1,t.emissive.set("#fff"),t.emissiveIntensity=.35),t.name==="o_pane"){let{pane:s,house:r,head:a,uniforms:o}=Ho;t.onBeforeCompile=c=>{Object.assign(c.uniforms,o),c.fragmentShader=c.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
`+a).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r+s)},t.customProgramCacheKey=()=>"house"}})}var bM=new Map;function AR(n,e){let t=n.userData.atlas;t&&e[t]&&Ss(n,i=>{if(!i.geometry.attributes.uv1)return;let s=i.material.name,r=t+s;bM.has(r)||bM.set(r,SU(i.material,t,e[t],EU[s])),i.material=bM.get(r)})}function RR(n,e,t){Ss(e,s=>{let r=s.material.transparent;s.castShadow=!r,s.receiveShadow=!r});let i=/^(\d)_(\w+)\|/.exec(n);i&&i[2]==="Stuff"&&Rc[+i[1]].push(e),/^5_/.test(n)&&SM.push(e),(/\|(o_)?water$/.test(n)||/^(o_)?water$/.test(e.material?.name))&&Ss(e,s=>{s.material=/o_water/.test(n+s.material.name)?ef:Qh;let r=new sn().setFromObject(s);mR.push({b:r,y:r.max.y}),jv(s,r.max.y)}),AR(e,t)}async function NU(n){let[e]=await Promise.all([xt("park").then(ur).then(kM),...n.park.filter(OM).map(async t=>{await Ih(t,await xt(t)),ad.add(t)})]);UM(e.scene);for(let t of e.scene.children)RR(t.name,t,n.light);e.scene.updateMatrixWorld(!0),zM(e.scene),await Nc(e.scene),$e.add(e.scene),EM(_e.position.x,-_e.position.z,_e.position.y-1.6),G0(["park","tunnel"])}var ad=new Set,OM=n=>n.startsWith("night:")?Nm():!n.startsWith("light:")||lv();async function CR(n){let e=new DataView(n.buffer,n.byteOffset).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(n.subarray(4,4+e)));await Promise.all(Object.entries(t).map(([i,[s,r]])=>ad.has(i)||Ih(i,n.subarray(4+e+s,4+e+s+r))))}var N0=null,Qf=!1;async function BM(){if(!N0||Qf)return;let n=Object.keys(N0.light).flatMap(e=>["light:"+e,"night:"+e]).filter(e=>OM(e)&&!ad.has(e));if(n.length){Qf=!0;try{n.some(e=>e[0]==="n")&&await CR(await xt("dusk")),await Mm(Qe,n);for(let e of n)ad.add(e);od.push(()=>{fg(),LR()})}finally{Qf=!1}}}setInterval(()=>BM().catch(Aa),2e3);lM(St("#view"),async()=>{for(;!N0||Qf;)await new Promise(n=>setTimeout(n,100));try{await BM()}catch(n){Aa(n)}Sa=!0;for(let n of[1200,3e3])setTimeout(()=>Sa=!0,n)});async function FU(){if(window.FILES&&location.protocol==="file:")return vu.fail("This page needs a server. Run npx wrangler dev and open the address it prints.");let n=Nm()&&xt("dusk").then(CR).catch(Aa),e=await xt("core",h=>vu.set(.6*h,"Bringing in the campus"));await po(.62,"Opening the model");let t=await ur(e),i=new DataView(t.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+i))),r=([h,f])=>t.subarray(4+i+h,4+i+h+f),a=s.data;ev(s.files),await po(.69,"Reading the walls and rooms");let[o]=await Promise.all([kM(r(s.shell)),...Object.entries(s.small).map(([h,f])=>Ih(h,r(f))),n]);await po(.79,"Raising the building");let c={};for(let h of o.scene.children)c[h.name]=h;UM(o.scene);let l=c.COLLIDER;l.removeFromParent();let u=new rt;u.add(l),Ea.fromGraphNode(u),await po(.84,vt.sun?"Letting the daylight in":"Switching on the lamps");for(let h in c){let f=c[h];if(h!=="COLLIDER"){if(h.startsWith("T|")){f.removeFromParent();continue}RR(h,f,s.light)}}for(let h of a.dyn){let f=c[h.n];if(!f)continue;let d={...h,o:f,t:0};if(Ss(f,p=>{p.castShadow=!1}),h.k==="cab")Ac.push(f);else if(h.k==="cabpanel")Ac.push(f),wu.push({o:f,k:"panel"});else if(h.k==="mirror"){f.visible=!1;let p=new Lh(new Vn(2.2,1.22),{textureWidth:1024,textureHeight:568,clipBias:.003,color:15331054});{let m=p.getReflectionCamera(_e).layers;m.enable(cf),m.enable(ac)}p.position.set(Pt,1.61,-17.035);let x=new rt;x.add(p),$e.add(x),qs=p,Ac.push(x)}else h.k==="cabind"||h.k==="ind"?(h.k==="cabind"&&Ac.push(f),Ss(f,p=>{p.material=new $t({map:AM,side:pt,toneMapped:!1});let x=p.geometry.attributes.uv;for(let m=0;m<x.count;m++)x.setY(m,1-x.getY(m))})):h.k==="cabdoor"?ld.push(d):h.k==="call"?wu.push({o:f,k:"call",fl:h.fl}):h.g?cd[+h.g.slice(4)].push(d):(Es.push(d),h.man&&wu.push({o:f,k:"door",d}))}for(let[h,f,d]of[["tree",2.3,1.35],["palm",6.3,1.7],["o_tree",4.4,2.9],["o_weep",4.2,2.8],["o_orch",1.8,1.3],["o_shrub",.1,.75],["o_hedge",.3,.9],["o_bush",.2,.85],["o_bushf",.2,.8],["o_bushg",.5,1.05],["o_thuja",.4,.5]].flatMap(p=>[p,[p[0]+"~lo",p[1],p[2]]]).filter(p=>c["T|"+p[0]]))Ss(c["T|"+h],p=>{if(!/^img:(o_|fan)/.test(p.material.name))return;let x=p.geometry,m=x.attributes.position,g=new Float32Array(m.count*3),v=new Float32Array(m.count*3),M=new I;for(let _=0;_<m.count;_++){M.fromBufferAttribute(m,_),M.y-=f;let w=M.length();if(M.normalize(),h.startsWith("palm")&&M.set(M.x*.6,Math.max(M.y,0)+.5,M.z*.6).normalize(),!h.startsWith("palm")){let b=x.attributes.normal,S=b.getX(_)*M.x+b.getY(_)*M.y+b.getZ(_)*M.z<0?-.55:.55;M.set(M.x+b.getX(_)*S,M.y+b.getY(_)*S+.3,M.z+b.getZ(_)*S).normalize()}g.set([M.x,M.y,M.z],_*3);let y=h.startsWith("palm")?.45+.55*Math.min(1,w/1.7):(.42+.58*Math.min(1,Math.max(0,(w/d-.35)/.6)))*(.8+.2*M.y);v.set([y,y,y],_*3)}x.setAttribute("normal",new Ye(g,3)),x.setAttribute("color",new Ye(v,3)),p.material.vertexColors=!0});for(let h of Jv)for(let f of[h,h+"~lo"])Ss(c["T|"+f]??new rt,d=>Yv(d,f));await po(.89,"Planting the trees"),$e.add(PR(c,a.inst)),Dv(a,Es,St("#snd")),R1(St("#wallet")),D1({sc:$e,cam:_e,touch:wi,inst:a.inst,hooks:IU});for(let h=0;h<5;h++){let f=new Ke(new eh(.073,.084,40),new $t({color:"#ffb020",side:pt,toneMapped:!1}));f.position.set(Pt+.86,0,-14.822),f.rotation.y=Math.PI,f.visible=!1,$e.add(f),DM.push(f)}if(fv(a.lamps,$e),await po(.93,"Filling the pools"),$e.add(o.scene),$e.updateMatrixWorld(!0),zM(o.scene),Zv(),await po(.95,"Drawing the first picture"),wM)try{await IR(a,s,h=>vu.set(.95+.03*h,"Walking over to the student residence"))}catch(h){Aa(h),console.error(h)}Wv(Wf),rM({sc:$e,cam:_e,R:Qe,net:Mf,sound:qi}),await Nc($e),ed("all"),Qe.shadowMap.needsUpdate=!0,k0(wa),EM(0,-30,0),G_({sc:$e,cam:_e,L:Ie,dyn:Es,warm:Nc,up:()=>{ro(),fc()},me:()=>{let h=Xy()??Ng(Yn,is),f=Kt==="out"||Kt==="roof";return h?{...h,ground:!0,wet:!1,cab:!1,open:f}:{x:Si(),y:Bn(),z:Pn(),yaw:Yn,pitch:is,ground:Cn,wet:Ui!==null,cab:Xs(),open:f}},place:kU,last:()=>vM.t,change:()=>{ai()&&Vh(!ys())},chat:n1,disco:tM,say:ho,touch:wi,wall:(h,f)=>Ea.blocked(h,f)}),ny({R:Qe,sc:$e,dots:K_,lod:ed,U:ri,level:TM,day:h=>mv(()=>{let f=Mi.intensity,d=Mi.color.clone();Dm(Mi,Kt==="out"||Kt==="roof"?8:5.5);try{h()}finally{Mi.intensity=f,Mi.color.copy(d)}}),sky:$e.userData.sky,canvas:St("#map"),outside:()=>Kt==="out"||Kt==="roof"||!Kt}),hy(St("#way"),{people:()=>ys()?[...qg()].filter(h=>h.now):[],reach:hg}),Ta=!0,nd(),await po(.99,"Drawing the first picture"),nd(),await H0(),vu.done(),St("#go").disabled=!1,window.T.ready=!0,g1(),z0("campus_loaded",{seconds:Math.round(performance.now()/100)/10,touch:wi,gpu:mU()}),zU(a,s).catch(h=>{Aa(h),console.error(h)})}function kU(n){let e=Si(),t=Bn();if(!(Math.hypot(e-wa[0],t-wa[1])>1))for(let i=0;i<33;i++){let s=i%11,r=(s+1>>1)*(s%2?1:-1)*1.2,a=Math.floor(i/11)*1.2;if(!n(wa[0]+r,wa[1]-a)){i&&(Ve.start.x+=wa[0]+r-e,Ve.end.x=Ve.start.x,Ve.start.z=Ve.end.z=a-wa[1]);return}}}var zM=n=>{let e=new Set([...Es,...ld,...cd.flat()].map(t=>t.o).concat(Ac));n.traverse(t=>{!e.has(t)&&t!==n&&(t.matrixAutoUpdate=!1)})},UU=fR.fromScene(new er,0,.1,10,{size:256}).texture;async function Nc(n){let e=$e.environment,t=Qe.toneMapping;$e.environment=null,Cc.visible=!0,Qe.toneMapping=Ai,Qe.setRenderTarget(Tc),Qe.compile(n,_e,$e),$e.environment=e??UU,Cc.visible=!1,Qe.toneMapping=t,Qe.compile(n,_e,$e),Qe.setRenderTarget(null);let i=Qe.compileAsync(n,_e,$e);$e.environment=e,await Promise.race([i,new Promise(s=>setTimeout(s,8e3))])}var OU=[0,1,2,3].map(n=>{let e={visible:!0};return Rc[n].push(e),e}),BU={visible:!0};function PR(n,e){let t=new rt,i={};for(let l of e)n["T|"+l[0]]&&(i[l[0]]??=[]).push(l);let s=new Xt,r=new I(0,1,0),a=new I(1,1,1),o=new sn,c=new kt;for(let l in i){let u=i[l],h=TU[l],f=u.map(_=>new Se().compose(new I(_[2],_[4],-_[3]),s.setFromAxisAngle(r,_[5]*Ic),a.setScalar(_[6]??1))),d=(_,w,y)=>{if(!_)return null;let b=[];return Ss(_,S=>{if(/^o?_?jet$/.test(l)&&/spray/.test(S.material.name))return;let D=new Co(S.geometry,S.material,w),R=S.material.transparent;D.castShadow=y&&!R&&!/^(o_house|tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(l),D.receiveShadow=!R,D.frustumCulled=D.matrixAutoUpdate=!1,D.instanceMatrix.setUsage(_h),h&&D.setColorAt(0,a),t.add(D),b.push(D)}),b},p=n["T|"+l+"~lo"],x=p?Math.min(u.length,h?h[2]:70):u.length,m=[d(n["T|"+l],p?x:u.length,!p),d(p,u.length,!0),d(n["T|"+l+"~far"],u.length,!1)];o.makeEmpty(),Ss(n["T|"+l],_=>{_.geometry.computeBoundingBox(),o.union(_.geometry.boundingBox)}),o.getBoundingSphere(c);let g=/^(o_|tree|palm)/.test(l)?1.25:1,v=/^(o_|tree|palm|jet)/.test(l),M={name:l,tier:m,on:u.map(_=>OU[_[1]]??BU),cap:x,m:f,d:h?h[1]:l==="imac"?4.2:5,now:[0,0,0],dirty:[1e9,1e9,1e9],want:[0,1,2].map(()=>new Int32Array(u.length).fill(-1)),p:f.map((_,w)=>{let y=u[w][6]??1;if(h)return[u[w][2],u[w][4]+h[0]*y+.5,-u[w][3],h[3]];let b=c.center.clone().applyMatrix4(_);return[b.x,b.y,b.z,c.radius*y*g,!v&&u[w][1]<4]}),c:h&&u.map((_,w)=>{let y=w*.618%1,b=w*.755%1;return new ce(.84+.3*y,.9+.2*b,.82+.25*y*b)})};$f.push(M),(l==="jet"||l==="o_jet")&&(l==="jet"?rg(u,"pool",.95,1.9,ag,.1):rg(u,"rill",.35,.25,Math.round(ag*.22),.05))}return t}async function IR(n,e,t){let i=await kM(await ur(await xt("furn",t))),s={};UM(i.scene);for(let c of i.scene.children)s[c.name]=c;for(let c of["T|snack","T|snackc"])Ss(s[c],l=>{/^img:items/.test(l.material.name)&&(l.material=l.material.clone(),l.material.emissive.set("#fff"),l.material.emissiveMap=l.material.map,l.material.emissiveIntensity=.85)});let r=new rt;for(let c in s)if(!c.startsWith("T|")){let l=s[c];Ss(l,u=>{u.castShadow=!1,u.receiveShadow=!u.material.transparent}),AR(l,e.light),l.userData.atlas==="yard"&&Ss(l,u=>Object.assign(u.material,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8})),r.add(l)}r.updateMatrixWorld(!0),zM(r),await Nc(r),$e.add(r);let a=PR(s,n.inst);for(let c of $f)for(let l of c.tier)if(l)for(let u of l)u.visible=!1;await Nc(a),$e.add(a),N1(s),L0="x",G0();let o=matchMedia("(prefers-reduced-motion: reduce)").matches;s_({cam:_e,lods:$f,inst:n.inst,solid:Ea,popup:St("#perch"),touch:wi,still:o,taken:Kg,sound:Hl,calm:()=>{yu=0,ht.set(0,0,0)},turn:(c,l)=>{Yn=c,is=l},free:()=>{yu=0,ht.set(0,0,0),Ma=null}}),Ky({cam:_e,lods:$f,inst:n.inst,model:s["T|imac"],solid:Ea,popup:St("#sit"),touch:wi,calm:ud,still:o,seated:(c,l,u)=>Lg()&&f_()===hc(c,l,u)?Ng(Yn,is):null,taken:(c,l,u)=>{let h=hc(c,l,u);return!!h&&Kg(h)},lock:()=>{FM&&Tu()}}),window.T.furnished=!0}async function zU(n,e){let t=NU(e).catch(r=>{Aa(r),console.error(r)});window.T.furnished||await IR(n,e),t.then(dU).catch(r=>{Aa(r),console.error(r)}).finally(()=>window.T.garage=!0).then(pU).catch(r=>{Aa(r),console.error(r)});let i=["light:yard","light:home"],s=(wM?[...i,...e.order.filter(r=>!i.includes(r))]:e.order).flatMap(r=>r.startsWith("light:")?[r,r.replace("light","night")]:[r]).filter(OM);await Mm(Qe,s);for(let r of s)ad.add(r);t.then(()=>N0=e),od.push(()=>{fg(),G0()},()=>{window.T.full=!0})}function LR(){for(let n in ns)n!==Kt&&(ns[n].dispose(),delete ns[n]);od.push(()=>{ns[Kt]?.dispose(),delete ns[Kt],Kt=""})}function G0(n){for(let e in ns)(!n||n.includes(e))&&(ns[e].dispose(),delete ns[e]);(!n||n.includes(Kt))&&(Kt=""),n||(Qe.shadowMap.needsUpdate=!0)}var od=[],mo=0,Z2=[0,0,0,0];function HU(n){let e=[Si(),Bn(),Yn,is],t=!ai()&&e.some((r,a)=>Math.abs(r-Z2[a])>.002);if(Z2=e,mo=t?Math.min(mo,0)-n:Math.max(mo,0)+n,od.length){(mo>.4||mo<-6)&&(mo=0,od.shift()());return}if(mo<.6||!window.T.full||window.T.pause)return;let i=_e.position,s=CM.filter(r=>r[0]!=="cab").map(r=>[Math.hypot(r[1]-i.x,(r[3]-i.y)*2,r[2]+i.z),r]).sort((r,a)=>r[0]-a[0]).slice(0,4).find(([r,a])=>r<30&&!ns[a[0]]);s&&(mo=0,dR(s[1]))}var GU=()=>document.readyState==="loading"?new Promise(n=>addEventListener("DOMContentLoaded",n,{once:!0})):Promise.resolve();GU().then(FU).catch(LU);window.T={clock:n=>(pv(n),BM()),sky:Fh,get turning(){return Qf},get drive(){return Dt},get cats(){return RM},greet:Bg,getIn:hR,follow:uR,render:td,seat:Qy,chair:Fg,sound:qi,lookAt:(n,e,t)=>{let i=_e.position;Yn=Math.atan2(-(n-i.x),-(t-i.z)),is=Math.atan2(e-i.y,Math.hypot(n-i.x,t-i.z))},sc:$e,cam:_e,press:wu,Q:_u,U:ri,ZONES:CM,envs:ns,pick:LM,click:Eu,act:B0,put:k0,step:sR,draw:nd,jump:U0,ev:jf,nature:ey,map:ry,way:dy,crowd:Yg,chat:r1,closet:_1,menu:d1,vend:V1,wallet:c0,disco:Wf,view:hM,wet:()=>Ui,level:()=>TM(Pn()),START:wa,L:Ie,call:Su,dyn:Es,R:Qe,pause:!1,go:Ra,stop:go,paused:ai,aim:(n,e)=>{Yn=Math.atan2(-(n-Ve.start.x),e+Ve.start.z)},pos:()=>[Ve.start.x,-Ve.start.z,Ve.start.y-Jn],view:(n,e,t,i,s)=>{_e.position.set(n,t,-e),_e.rotation.set(s*Ic,i*Ic,0),td()}};lR();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
