(()=>{var PT=Object.defineProperty;var oi=(n,e)=>{for(var t in e)PT(n,t,{get:e[t],enumerable:!0})};var CM=0,s0=1,PM=2;var to=1,IM=2,Fc=3,ui=0,hn=1,gt=2,no=0,Uc=1,mu=2,r0=3,a0=4,kc=5;var Er=100,LM=101,DM=102,NM=103,FM=104,gu=200,oa=201,UM=202,kM=203,o0=204,c0=205,OM=206,BM=207,zM=208,HM=209,GM=210,VM=211,WM=212,qM=213,XM=214,Vf=0,Wf=1,qf=2,mc=3,Xf=4,Kf=5,jf=6,Yf=7,l0=0,KM=1,jM=2,hi=0,u0=1,h0=2,f0=3,d0=4,p0=5,bu=6,m0=7,qg="attached",YM="detached",g0=300,Tr=301,ca=302,xu=303,vu=304,Ts=1e3,qi=1001,gc=1002,ft=1003,Oc=1004;var yu=1005;var Bt=1006,dd=1007;var Yi=1008;var fi=1009,b0=1010,x0=1011,Bc=1012,pd=1013,ps=1014,wn=1015,Sn=1016,md=1017,gd=1018,io=1020,v0=35902,y0=35899,_0=1021,M0=1022,Hn=1023,As=1026,Us=1027,bd=1028,xd=1029,la=1030,vd=1031;var yd=1033,_u=33776,Mu=33777,wu=33778,Su=33779,_d=35840,Md=35841,wd=35842,Sd=35843,Ed=36196,Td=37492,Ad=37496,Rd=37488,Cd=37489,Eu=37490,Pd=37491,Id=37808,Ld=37809,Dd=37810,Nd=37811,Fd=37812,Ud=37813,kd=37814,Od=37815,Bd=37816,zd=37817,Hd=37818,Gd=37819,Vd=37820,Wd=37821,qd=36492,Xd=36494,Kd=36495,jd=36283,Yd=36284,Tu=36285,Jd=36286;var Wa=2300,qa=2301,Hf=2302,Xg=2303,Kg=2400,jg=2401,Yg=2402,JM=2500;var w0=0,Au=1,zc=2,$M=3200;var $d=0,ZM=1,Ar="",xt="srgb",Jn="srgb-linear",Yl="linear",pt="srgb";var Gf=7680;var QM=519,e1=512,t1=513,n1=514,S0=515,i1=516,s1=517,E0=518,T0=519,A0=35044,Ru=35048;var Cu="300 es",Xi=2e3,bc=2001;function IT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var LT={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(LT.Float16Array=Float16Array);function DT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r1(){let n=xc("canvas");return n.style.display="block",n}var F_={},vc=null;function Jl(...n){let e="THREE."+n.shift();vc?vc("log",e,...n):console.log(e,...n)}function a1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ce(...n){n=a1(n);let e="THREE."+n.shift();if(vc)vc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=a1(n);let e="THREE."+n.shift();if(vc)vc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ki(...n){let e=n.join(" ");e in F_||(F_[e]=!0,Ce(...n))}function o1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var c1={[Vf]:Vf,[qf]:jf,[Xf]:Xf,[mc]:Kf,[Wf]:Wf,[jf]:qf,[Yf]:Yf,[Kf]:mc},Rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],U_=1234567,Kl=Math.PI/180,Xa=180/Math.PI;function ks(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function R0(n,e){return(n%e+e)%e}function NT(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function FT(n,e,t){return n!==e?(t-n)/(e-n):0}function jl(n,e,t){return(1-t)*n+t*e}function UT(n,e,t,i){return jl(n,e,1-Math.exp(-t*i))}function kT(n,e=1){return e-Math.abs(R0(n,e*2)-e)}function OT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function BT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function HT(n,e){return n+Math.random()*(e-n)}function GT(n){return n*(.5-Math.random())}function VT(n){n!==void 0&&(U_=n);let e=U_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function WT(n){return n*Kl}function qT(n){return n*Xa}function XT(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function KT(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Pu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function jT(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*d,o*l);break;case"YXY":n.set(c*d,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*d,o*u,o*l);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function C0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Zd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function P0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Zd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Qd={DEG2RAD:Kl,RAD2DEG:Xa,generateUUID:ks,clamp:We,euclideanModulo:R0,mapLinear:NT,inverseLerp:FT,lerp:jl,damp:UT,pingpong:kT,smoothstep:OT,smootherstep:BT,randInt:zT,randFloat:HT,randFloatSpread:GT,seededRandom:VT,degToRad:WT,radToDeg:qT,isPowerOfTwo:XT,ceilPowerOfTwo:KT,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:jT,normalize:P0,denormalize:C0},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,c=c*g+f*o,l=l*g+d*o,u=u*g+p*o,h=h*g+x*o}else{c=c*g+f*o,l=l*g+d*o,u=u*g+p*o,h=h*g+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-o*d,e[t+2]=l*p+u*d+o*f-c*h,e[t+3]=u*p-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(k_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(k_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bg.copy(this).projectOnVector(e),this.sub(bg)}reflect(e){return this.sub(bg.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bg=new L,k_=new on,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],v=s[1],S=s[4],M=s[7],_=s[2],y=s[5],b=s[8];return r[0]=a*x+o*v+c*_,r[3]=a*m+o*S+c*y,r[6]=a*g+o*M+c*b,r[1]=l*x+u*v+h*_,r[4]=l*m+u*S+h*y,r[7]=l*g+u*M+h*b,r[2]=f*x+d*v+p*_,r[5]=f*m+d*S+p*y,r[8]=f*g+d*M+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,p=t*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xg.makeScale(e,t)),this}rotate(e){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xg.makeRotation(-e)),this}translate(e,t){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xg.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xg=new qe,O_=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B_=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function YT(){let n={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=pc(s.r),s.g=pc(s.g),s.b=pc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ar?Yl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jn]:{primaries:e,whitePoint:i,transfer:Yl,toXYZ:O_,fromXYZ:B_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:O_,fromXYZ:B_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),n}var $e=YT();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jo,Jf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{jo===void 0&&(jo=xc("canvas")),jo.width=e.width,jo.height=e.height;let s=jo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=jo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},JT=0,yc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:JT++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vg(s[a].image)):r.push(vg(s[a]))}else r=vg(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function vg(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var $T=0,yg=new L,zt=class n extends Rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=Bt,a=Yi,o=Hn,c=fi,l=n.DEFAULT_ANISOTROPY,u=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=ks(),this.name="",this.source=new yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yg).x}get height(){return this.source.getSize(yg).y}get depth(){return this.source.getSize(yg).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==g0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=g0;zt.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=We(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(d+1)/2,_=(g+1)/2,y=(u+f)/4,b=(h+x)/4,w=(p+m)/4;return S>M&&S>_?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=y/i,r=b/i):M>_?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=w/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=b/r,s=w/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$f=class extends Rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends $f{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$l=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zf=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ie=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m)}set(e,t,i,s,r,a,o,c,l,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Yo.setFromMatrixColumn(e,0).length(),r=1/Yo.setFromMatrixColumn(e,1).length(),a=1/Yo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f-x*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ZT,e,QT)}lookAt(e,t,i){let s=this.elements;return Si.subVectors(e,t),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),$r.crossVectors(i,Si),$r.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),$r.crossVectors(i,Si)),$r.normalize(),of.crossVectors(Si,$r),s[0]=$r.x,s[4]=of.x,s[8]=Si.x,s[1]=$r.y,s[5]=of.y,s[9]=Si.y,s[2]=$r.z,s[6]=of.z,s[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],S=i[7],M=i[11],_=i[15],y=s[0],b=s[4],w=s[8],P=s[12],R=s[1],F=s[5],D=s[9],I=s[13],k=s[2],z=s[6],B=s[10],H=s[14],$=s[3],q=s[7],Q=s[11],me=s[15];return r[0]=a*y+o*R+c*k+l*$,r[4]=a*b+o*F+c*z+l*q,r[8]=a*w+o*D+c*B+l*Q,r[12]=a*P+o*I+c*H+l*me,r[1]=u*y+h*R+f*k+d*$,r[5]=u*b+h*F+f*z+d*q,r[9]=u*w+h*D+f*B+d*Q,r[13]=u*P+h*I+f*H+d*me,r[2]=p*y+x*R+m*k+g*$,r[6]=p*b+x*F+m*z+g*q,r[10]=p*w+x*D+m*B+g*Q,r[14]=p*P+x*I+m*H+g*me,r[3]=v*y+S*R+M*k+_*$,r[7]=v*b+S*F+M*z+_*q,r[11]=v*w+S*D+M*B+_*Q,r[15]=v*P+S*I+M*H+_*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=c*d-l*f,S=o*d-l*h,M=o*f-c*h,_=a*d-l*u,y=a*f-c*u,b=a*h-o*u;return t*(x*v-m*S+g*M)-i*(p*v-m*_+g*y)+s*(p*S-x*_+g*b)-r*(p*M-x*y+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-i*a,S=t*c-s*a,M=t*l-r*a,_=i*c-s*o,y=i*l-r*o,b=s*l-r*c,w=u*x-h*p,P=u*m-f*p,R=u*g-d*p,F=h*m-f*x,D=h*g-d*x,I=f*g-d*m,k=v*I-S*D+M*F+_*R-y*P+b*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/k;return e[0]=(o*I-c*D+l*F)*z,e[1]=(s*D-i*I-r*F)*z,e[2]=(x*b-m*y+g*_)*z,e[3]=(f*y-h*b-d*_)*z,e[4]=(c*R-a*I-l*P)*z,e[5]=(t*I-s*R+r*P)*z,e[6]=(m*M-p*b-g*S)*z,e[7]=(u*b-f*M+d*S)*z,e[8]=(a*D-o*R+l*w)*z,e[9]=(i*R-t*D-r*w)*z,e[10]=(p*y-x*M+g*v)*z,e[11]=(h*M-u*y-d*v)*z,e[12]=(o*P-a*F-c*w)*z,e[13]=(t*F-i*P+s*w)*z,e[14]=(x*S-p*_-m*v)*z,e[15]=(u*_-h*S+f*v)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,p=r*h,x=a*u,m=a*h,g=o*h,v=c*l,S=c*u,M=c*h,_=i.x,y=i.y,b=i.z;return s[0]=(1-(x+g))*_,s[1]=(d+M)*_,s[2]=(p-S)*_,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(f+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+S)*b,s[9]=(m-v)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Yo.set(s[0],s[1],s[2]).length(),o=Yo.set(s[4],s[5],s[6]).length(),c=Yo.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cs.copy(this);let l=1/a,u=1/o,h=1/c;return cs.elements[0]*=l,cs.elements[1]*=l,cs.elements[2]*=l,cs.elements[4]*=u,cs.elements[5]*=u,cs.elements[6]*=u,cs.elements[8]*=h,cs.elements[9]*=h,cs.elements[10]*=h,t.setFromRotationMatrix(cs),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Xi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Xi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===bc)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Xi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===bc)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yo=new L,cs=new Ie,ZT=new L(0,0,0),QT=new L(1,1,1),$r=new L,of=new L,Si=new L,z_=new Ie,H_=new on,gr=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return z_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(z_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return H_.setFromEuler(this),this.setFromQuaternion(H_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},eA=0,G_=new L,Jo=new on,cr=new Ie,cf=new L,Nl=new L,tA=new L,nA=new on,V_=new L(1,0,0),W_=new L(0,1,0),q_=new L(0,0,1),X_={type:"added"},iA={type:"removed"},$o={type:"childadded",child:null},_g={type:"childremoved",child:null},Mg=!0,wg=!0,Gt=class n extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eA++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new gr,i=new on,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new qe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Mg,this.matrixWorldAutoUpdate=wg,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jo.setFromAxisAngle(e,t),this.quaternion.multiply(Jo),this}rotateOnWorldAxis(e,t){return Jo.setFromAxisAngle(e,t),this.quaternion.premultiply(Jo),this}rotateX(e){return this.rotateOnAxis(V_,e)}rotateY(e){return this.rotateOnAxis(W_,e)}rotateZ(e){return this.rotateOnAxis(q_,e)}translateOnAxis(e,t){return G_.copy(e).applyQuaternion(this.quaternion),this.position.add(G_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(V_,e)}translateY(e){return this.translateOnAxis(W_,e)}translateZ(e){return this.translateOnAxis(q_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cf.copy(e):cf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(Nl,cf,this.up):cr.lookAt(cf,Nl,this.up),this.quaternion.setFromRotationMatrix(cr),s&&(cr.extractRotation(s.matrixWorld),Jo.setFromRotationMatrix(cr),this.quaternion.premultiply(Jo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(X_),$o.child=e,this.dispatchEvent($o),$o.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iA),_g.child=e,this.dispatchEvent(_g),_g.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(X_),$o.child=e,this.dispatchEvent($o),$o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,e,tA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,nA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mg}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mg=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wg}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wg=e}};Gt.DEFAULT_UP=new L(0,1,0);var lt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sA={type:"move"},_c=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sA)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},l1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Sg(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=R0(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sg(a,r,e+1/3),this.g=Sg(a,r,e),this.b=Sg(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function i(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let i=l1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=pc(e.r),this.g=pc(e.g),this.b=pc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return $e.workingToColorSpace(zn.copy(this),e),Math.round(We(zn.r*255,0,255))*65536+Math.round(We(zn.g*255,0,255))*256+Math.round(We(zn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(zn.copy(this),t);let i=zn.r,s=zn.g,r=zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=xt){$e.workingToColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,s=zn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Ba),ls.s===0&&(ls.h=Ba.h),Ba.s===0&&(Ba.h=ls.h);let i=jl(ls.h,Ba.h,t),s=jl(ls.s,Ba.s,t),r=jl(ls.l,Ba.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Me;Me.NAMES=l1;var Zl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cs=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},us=new L,lr=new L,Eg=new L,ur=new L,Zo=new L,Qo=new L,K_=new L,Tg=new L,Ag=new L,Rg=new L,Cg=new Ve,Pg=new Ve,Ig=new Ve,ia=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),us.subVectors(e,t),s.cross(us);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){us.subVectors(s,t),lr.subVectors(i,t),Eg.subVectors(e,t);let a=us.dot(us),o=us.dot(lr),c=us.dot(Eg),l=lr.dot(lr),u=lr.dot(Eg),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,p=(a*u-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ur)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ur.x),c.addScaledVector(a,ur.y),c.addScaledVector(o,ur.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Cg.setScalar(0),Pg.setScalar(0),Ig.setScalar(0),Cg.fromBufferAttribute(e,t),Pg.fromBufferAttribute(e,i),Ig.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cg,r.x),a.addScaledVector(Pg,r.y),a.addScaledVector(Ig,r.z),a}static isFrontFacing(e,t,i,s){return us.subVectors(i,t),lr.subVectors(e,t),us.cross(lr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return us.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),us.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Zo.subVectors(s,i),Qo.subVectors(r,i),Tg.subVectors(e,i);let c=Zo.dot(Tg),l=Qo.dot(Tg);if(c<=0&&l<=0)return t.copy(i);Ag.subVectors(e,s);let u=Zo.dot(Ag),h=Qo.dot(Ag);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Zo,a);Rg.subVectors(e,r);let d=Zo.dot(Rg),p=Qo.dot(Rg);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Qo,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return K_.subVectors(r,s),o=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(K_,o);let g=1/(m+x+f);return a=x*g,o=f*g,t.copy(i).addScaledVector(Zo,a).addScaledVector(Qo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hs):hs.fromBufferAttribute(r,a),hs.applyMatrix4(e.matrixWorld),this.expandByPoint(hs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lf.copy(i.boundingBox)),lf.applyMatrix4(e.matrixWorld),this.union(lf)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hs),hs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fl),uf.subVectors(this.max,Fl),ec.subVectors(e.a,Fl),tc.subVectors(e.b,Fl),nc.subVectors(e.c,Fl),!Lg(rA,ec,tc,nc,uf)))return!1;Zr.subVectors(tc,ec),Qr.subVectors(nc,tc),za.subVectors(ec,nc);let t=[0,-Zr.z,Zr.y,0,-Qr.z,Qr.y,0,-za.z,za.y,Zr.z,0,-Zr.x,Qr.z,0,-Qr.x,za.z,0,-za.x,-Zr.y,Zr.x,0,-Qr.y,Qr.x,0,-za.y,za.x,0];return Lg(t,ec,tc,nc,uf)?(hf.crossVectors(Zr,Qr),t=[hf.x,hf.y,hf.z],Lg(t,ec,tc,nc,uf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hr=[new L,new L,new L,new L,new L,new L,new L,new L],hs=new L,lf=new Jt,ec=new L,tc=new L,nc=new L,Zr=new L,Qr=new L,za=new L,Fl=new L,uf=new L,hf=new L,Ha=new L,rA=[1,0,0,0,1,0,0,0,1];function Lg(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ha.fromArray(n,r);let o=s.x*Math.abs(Ha.x)+s.y*Math.abs(Ha.y)+s.z*Math.abs(Ha.z),c=e.dot(Ha),l=t.dot(Ha),u=i.dot(Ha);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var an=new L,ff=new xe,aA=0,nt=class extends Rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=A0,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?Zd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ff.fromBufferAttribute(this,t),ff.applyMatrix3(e),this.setXY(t,ff.x,ff.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):C0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):P0(e,this.array)}};var Mc=class extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wc=class extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},oA=new Jt,Ul=new L,Dg=new L,Lt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):oA.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ul.subVectors(e,this.center);let t=Ul.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ul,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ul.copy(e.center).add(Dg)),this.expandByPoint(Ul.copy(e.center).sub(Dg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cA=0,Wi=new Ie,Ng=new Gt,ic=new L,Ei=new Jt,kl=new Jt,ws=new L,df=new L,pf=new L,dt=class n extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cA++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(IT(e)?wc:Mc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,i){return Wi.makeTranslation(e,t,i),this.applyMatrix4(Wi),this}scale(e,t,i){return Wi.makeScale(e,t,i),this.applyMatrix4(Wi),this}lookAt(e){return Ng.lookAt(e),Ng.updateMatrix(),this.applyMatrix4(Ng.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ic).negate(),this.translate(ic.x,ic.y,ic.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(df.addVectors(this.boundingBox.min,Ei.min),pf.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(df),this.boundingBox.expandByPoint(pf)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];kl.setFromBufferAttribute(o),this.morphTargetsRelative?(df.addVectors(Ei.min,kl.min),pf.addVectors(Ei.max,kl.max),Ei.expandByPoint(df),Ei.expandByPoint(pf)):(Ei.expandByPoint(kl.min),Ei.expandByPoint(kl.max))}Ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ws.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ws));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ws.fromBufferAttribute(o,l),c&&(ic.fromBufferAttribute(e,l),ws.add(ic)),s=Math.max(s,i.distanceToSquared(ws))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new L,c[P]=new L;let u=new L,h=new L,f=new L,d=new xe,p=new xe,x=new xe,m=new L,g=new L;function v(P,R,F){l[P]=l[R]=l[F]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,F),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(D),o[P].add(m),o[R].add(m),o[F].add(m),c[P].add(g),c[R].add(g),c[F].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,R=S.length;P<R;++P){let F=S[P],D=F.start,I=F.count;for(let k=D,z=Math.min(e.count,D+I);k<z;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new L,_=new L,y=new L,b=new L;function w(P){y.fromBufferAttribute(s,P),b.copy(y);let R=o[P];M.copy(R),M.sub(y.multiplyScalar(y.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),_.crossVectors(b,R);let D=_.dot(c[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,R=i.count;P<R;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ws.fromBufferAttribute(e,t),ws.normalize(),e.setXYZ(t,ws.x,ws.y,ws.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new nt(f,u,h)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ka=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=A0,this.updateRanges=[],this.version=0,this.uuid=ks()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=j_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=j_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function j_(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ks()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Yn=new L,sa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Zd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Jl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Jl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):C0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):P0(e,this.data.array)}},Fg=new L,lA=new L,uA=new qe,Cn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fg.subVectors(i,t).cross(lA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Fg),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||uA.getNormalMatrix(e),s=this.coplanarPoint(Fg).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hA=0,$n=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hA++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Uc,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=o0,this.blendDst=c0,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=mc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=QM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gf,this.stencilZFail=Gf,this.stencilZPass=Gf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sc=class extends $n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sc,Ol=new L,rc=new L,ac=new L,oc=new xe,Bl=new xe,u1=new Ie,mf=new L,zl=new L,gf=new L,Y_=new xe,Ug=new xe,J_=new xe,Ql=class extends Gt{constructor(e=new Sc){if(super(),this.isSprite=!0,this.type="Sprite",sc===void 0){sc=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ka(t,5);sc.setIndex([0,1,2,0,2,3]),sc.setAttribute("position",new sa(i,3,0,!1)),sc.setAttribute("uv",new sa(i,2,3,!1))}this.geometry=sc,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rc.setFromMatrixScale(this.matrixWorld),u1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ac.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rc.multiplyScalar(-ac.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;bf(mf.set(-.5,-.5,0),ac,a,rc,s,r),bf(zl.set(.5,-.5,0),ac,a,rc,s,r),bf(gf.set(.5,.5,0),ac,a,rc,s,r),Y_.set(0,0),Ug.set(1,0),J_.set(1,1);let o=e.ray.intersectTriangle(mf,zl,gf,!1,Ol);if(o===null&&(bf(zl.set(-.5,.5,0),ac,a,rc,s,r),Ug.set(0,1),o=e.ray.intersectTriangle(mf,gf,zl,!1,Ol),o===null))return;let c=e.ray.origin.distanceTo(Ol);c<e.near||c>e.far||t.push({distance:c,point:Ol.clone(),uv:ia.getInterpolation(Ol,mf,zl,gf,Y_,Ug,J_,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function bf(n,e,t,i,s,r){oc.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Bl.x=r*oc.x-s*oc.y,Bl.y=s*oc.x+r*oc.y):Bl.copy(oc),n.copy(e),n.x+=Bl.x,n.y+=Bl.y,n.applyMatrix4(u1)}var fr=new L,kg=new L,xf=new L,vf=new L,Ps=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){kg.copy(e).add(t).multiplyScalar(.5),xf.copy(t).sub(e).normalize(),vf.copy(this.origin).sub(kg);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xf),o=vf.dot(this.direction),c=-vf.dot(xf),l=vf.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*c-o,f=a*o-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kg).addScaledVector(xf,f),d}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);let i=fr.dot(this.direction),s=fr.dot(fr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,v=i.y-a.y,S=i.z-a.z,M=Math.abs(c),_=Math.abs(l),y=Math.abs(u),b,w,P,R,F,D,I,k,z,B,H,$;if(M>=_&&M>=y?(P=c,D=h,z=p,$=g,c>=0?(b=l,w=u,R=f,F=d,I=x,k=m,B=v,H=S):(b=u,w=l,R=d,F=f,I=m,k=x,B=S,H=v)):_>=y?(P=l,D=f,z=x,$=v,l>=0?(b=u,w=c,R=d,F=h,I=m,k=p,B=S,H=g):(b=c,w=u,R=h,F=d,I=p,k=m,B=g,H=S)):(P=u,D=d,z=m,$=S,u>=0?(b=c,w=l,R=h,F=f,I=p,k=x,B=g,H=v):(b=l,w=c,R=f,F=h,I=x,k=p,B=v,H=g)),P===0)return null;let q=b/P,Q=w/P,me=1/P,ae=R-q*D,Te=F-Q*D,K=I-q*z,he=k-Q*z,fe=B-q*$,Pe=H-Q*$,de=fe*he-Pe*K,je=ae*Pe-Te*fe,sn=K*Te-he*ae;if(s){if(de<0||je<0||sn<0)return null}else if((de<0||je<0||sn<0)&&(de>0||je>0||sn>0))return null;let ke=de+je+sn;if(ke===0)return null;let mt=me*(de*D+je*z+sn*$);return(ke>0?mt<0:mt>0)?null:this.at(mt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=l0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$_=new Ie,Ga=new Ps,yf=new Lt,Z_=new L,_f=new L,Mf=new L,wf=new L,Q_=new L,eM=new L,tM=new L,Sf=new xe,Ef=new xe,Tf=new xe,Og=new Ve,Af=new Ve,nM=new L,Rf=new L,it=class extends Gt{constructor(e=new dt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Af.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(Og.fromBufferAttribute(a[l],t),o?Af.addScaledVector(Og,h):Af.addScaledVector(Og.sub(i),h))}i.add(Af)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yf.copy(i.boundingSphere),yf.applyMatrix4(r),Ga.copy(e.ray).recast(e.near),!(yf.containsPoint(Ga.origin)===!1&&(Ga.intersectSphere(yf,Z_)===null||Ga.origin.distanceToSquared(Z_)>(e.far-e.near)**2))&&($_.copy(r).invert(),Ga.copy(e.ray).applyMatrix4($_),!(i.boundingBox!==null&&Ga.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ga)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,_=S;M<_;M+=3){let y=o.getX(M),b=o.getX(M+1),w=o.getX(M+2);s=Cf(this,g,e,i,l,u,h,y,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Cf(this,a,e,i,l,u,h,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,_=S;M<_;M+=3){let y=M,b=M+1,w=M+2;s=Cf(this,g,e,i,l,u,h,y,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,S=m+1,M=m+2;s=Cf(this,a,e,i,l,u,h,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fA(n,e,t,i,s,r,a,o){let c;if(e.side===hn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ui,o),c===null)return null;Rf.copy(o),Rf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Rf);return l<t.near||l>t.far?null:{distance:l,point:Rf.clone(),object:n}}function Cf(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,_f),n.getVertexAttribute("position",c,Mf),n.getVertexAttribute("position",l,wf);let u=fA(n,e,t,i,_f,Mf,wf,nM);if(u){let h=new L;ia.getBarycoord(nM,_f,Mf,wf,h),s&&(n.getVertexAttribute("uv",o,Sf),n.getVertexAttribute("uv",c,Ef),n.getVertexAttribute("uv",l,Tf),u.uv=new xe().addScaledVector(Sf,h.x).addScaledVector(Ef,h.y).addScaledVector(Tf,h.z)),r&&(n.getVertexAttribute("uv1",o,Sf),n.getVertexAttribute("uv1",c,Ef),n.getVertexAttribute("uv1",l,Tf),u.uv1=new xe().addScaledVector(Sf,h.x).addScaledVector(Ef,h.y).addScaledVector(Tf,h.z)),a&&(n.getVertexAttribute("normal",o,Q_),n.getVertexAttribute("normal",c,eM),n.getVertexAttribute("normal",l,tM),u.normal=new L().addScaledVector(Q_,h.x).addScaledVector(eM,h.y).addScaledVector(tM,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};ia.getNormal(_f,Mf,wf,f.normal),u.face=f,u.barycoord=h}return u}var Hl=new Ve,iM=new Ve,sM=new Ve,rM=new Ve,Gl=new Ve,Pf=new L,Bg=new Lt,aM=new Ie,zg=new Ps,ja=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qg,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pf),this.boundingBox.expandByPoint(Pf)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Lt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pf),this.boundingSphere.expandByPoint(Pf)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bg.copy(this.boundingSphere),Bg.applyMatrix4(s),e.ray.intersectsSphere(Bg)!==!1&&(aM.copy(s).invert(),zg.copy(e.ray).applyMatrix4(aM),!(this.boundingBox!==null&&zg.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zg)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Gl.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Gl),i.x=Gl.x,i.y=Gl.y,i.z=Gl.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ve,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===YM?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;iM.fromBufferAttribute(s.attributes.skinIndex,e),sM.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Hl.copy(t),t.set(0,0,0,0)):(Hl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sM.getComponent(r);if(a!==0){let o=iM.getComponent(r);rM.copy(Hl).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(rM,a)}}return t.isVector4&&(t.w=Hl.w),t.applyMatrix4(this.bindMatrixInverse)}},ra=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends zt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=ft,u=ft,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oM=new Ie,dA=new Ie,Ya=class n{constructor(e=[],t=[]){this.uuid=ks(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ie;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:dA;oM.multiplyMatrices(o,t[r]),oM.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Is(t,e,e,Hn,wn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new ra),this.bones.push(a),this.boneInverses.push(new Ie().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ji=class extends nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cc=new Ie,cM=new Ie,If=[],lM=new Jt,pA=new Ie,Vl=new it,Wl=new Lt,Ja=class extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pA)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cc),lM.copy(e.boundingBox).applyMatrix4(cc),this.boundingBox.union(lM)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cc),Wl.copy(e.boundingSphere).applyMatrix4(cc),this.boundingSphere.union(Wl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Vl.geometry=this.geometry,Vl.material=this.material,Vl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(i),e.ray.intersectsSphere(Wl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cc),cM.multiplyMatrices(i,cc),Vl.matrixWorld=cM,Vl.raycast(e,If);for(let a=0,o=If.length;a<o;a++){let c=If[a];c.instanceId=r,c.object=this,t.push(c)}If.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,bd,wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Va=new Lt,mA=new xe(.5,.5),Lf=new L,Ls=class{constructor(e=new Cn,t=new Cn,i=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],_=r[15];if(s[0].setComponents(l-a,d-u,g-p,_-v).normalize(),s[1].setComponents(l+a,d+u,g+p,_+v).normalize(),s[2].setComponents(l+o,d+h,g+x,_+S).normalize(),s[3].setComponents(l-o,d-h,g-x,_-S).normalize(),i)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,g-m,_-M).normalize();else if(s[4].setComponents(l-c,d-f,g-m,_-M).normalize(),t===Xi)s[5].setComponents(l+c,d+f,g+m,_+M).normalize();else if(t===bc)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Va.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Va.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Va)}intersectsSprite(e){Va.center.set(0,0,0);let t=mA.distanceTo(e.center);return Va.radius=.7071067811865476+t,Va.applyMatrix4(e.matrixWorld),this.intersectsSphere(Va)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Lf.x=s.normal.x>0?e.max.x:e.min.x,Lf.y=s.normal.y>0?e.max.y:e.min.y,Lf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uM=new Ie,Qf=class n{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];uM.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ls),i[s].setFromProjectionMatrix(uM,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ls),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ec=class extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ed=new L,td=new L,hM=new Ie,ql=new Ps,Df=new Lt,Hg=new L,fM=new L,$a=class extends Gt{constructor(e=new dt,t=new Ec){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ed.fromBufferAttribute(t,s-1),td.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ed.distanceTo(td);e.setAttribute("lineDistance",new ot(i,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Df.copy(i.boundingSphere),Df.applyMatrix4(s),Df.radius+=r,e.ray.intersectsSphere(Df)===!1)return;hM.copy(s).invert(),ql.copy(e.ray).applyMatrix4(hM);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=u.getX(x),v=u.getX(x+1),S=Nf(this,e,ql,c,g,v,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Nf(this,e,ql,c,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=Nf(this,e,ql,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Nf(this,e,ql,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nf(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(ed.fromBufferAttribute(o,s),td.fromBufferAttribute(o,r),t.distanceSqToSegment(ed,td,Hg,fM)>i)return;Hg.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Hg);if(!(l<e.near||l>e.far))return{distance:l,point:fM.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var dM=new L,pM=new L,eu=class extends $a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)dM.fromBufferAttribute(t,s),pM.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dM.distanceTo(pM);e.setAttribute("lineDistance",new ot(i,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tu=class extends $a{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Tc=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mM=new Ie,Jg=new Ps,Ff=new Lt,Uf=new L,Ds=class extends Gt{constructor(e=new dt,t=new Tc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ff.copy(i.boundingSphere),Ff.applyMatrix4(s),Ff.radius+=r,e.ray.intersectsSphere(Ff)===!1)return;mM.copy(s).invert(),Jg.copy(e.ray).applyMatrix4(mM);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=l.getX(p);Uf.fromBufferAttribute(h,m),gM(Uf,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Uf.fromBufferAttribute(h,p),gM(Uf,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gM(n,e,t,i,s,r,a){let o=Jg.distanceSqToPoint(n);if(o<t){let c=new L;Jg.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var nu=class extends zt{constructor(e=[],t=Tr,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends zt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xr=class extends zt{constructor(e,t,i=ps,s,r,a,o=ft,c=ft,l,u=As,h=1){if(u!==As&&u!==Us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},iu=class extends xr{constructor(e,t=ps,i=Tr,s,r,a=ft,o=ft,c,l=As){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},su=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class n extends dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function p(x,m,g,v,S,M,_,y,b,w,P){let R=M/b,F=_/w,D=M/2,I=_/2,k=y/2,z=b+1,B=w+1,H=0,$=0,q=new L;for(let Q=0;Q<B;Q++){let me=Q*F-I;for(let ae=0;ae<z;ae++){let Te=ae*R-D;q[x]=Te*v,q[m]=me*S,q[g]=k,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=y>0?1:-1,u.push(q.x,q.y,q.z),h.push(ae/b),h.push(1-Q/w),H+=1}}for(let Q=0;Q<w;Q++)for(let me=0;me<b;me++){let ae=f+me+z*Q,Te=f+me+z*(Q+1),K=f+(me+1)+z*(Q+1),he=f+(me+1)+z*Q;c.push(ae,Te,he),c.push(Te,K,he),$+=6}o.addGroup(d,$,P),d+=$,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ac=class n extends dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,u=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rc=class n extends dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){let M=new L,_=new L,y=0,b=(t-e)/i;for(let w=0;w<=r;w++){let P=[],R=w/r,F=R*(t-e)+e;for(let D=0;D<=s;D++){let I=D/s,k=I*c+o,z=Math.sin(k),B=Math.cos(k);_.x=F*z,_.y=-R*i+m,_.z=F*B,h.push(_.x,_.y,_.z),M.set(z,b,B).normalize(),f.push(M.x,M.y,M.z),d.push(I,1-R),P.push(p++)}x.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let R=x[P][w],F=x[P+1][w],D=x[P+1][w+1],I=x[P][w+1];(e>0||P!==0)&&(u.push(R,F,I),y+=3),(t>0||P!==r-1)&&(u.push(F,D,I),y+=3)}l.addGroup(g,y,0),g+=y}function S(M){let _=p,y=new xe,b=new L,w=0,P=M===!0?e:t,R=M===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let F=p;for(let D=0;D<=s;D++){let k=D/s*c+o,z=Math.cos(k),B=Math.sin(k);b.x=P*B,b.y=m*R,b.z=P*z,h.push(b.x,b.y,b.z),f.push(0,R,0),y.x=z*.5+.5,y.y=B*.5*R+.5,d.push(y.x,y.y),p++}for(let D=0;D<s;D++){let I=_+D,k=F+D;M===!0?u.push(k,k+1,I):u.push(k+1,k,I),w+=3}l.addGroup(g,w,M===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Cc=class n extends dt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=We(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new L,f=new xe,d=new L,p=new L,x=new L,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let S=i+v*u*s,M=Math.sin(S),_=Math.cos(S);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*M,h.y=e[y].y,h.z=e[y].x*_,a.push(h.x,h.y,h.z),f.x=v/t,f.y=y/(e.length-1),o.push(f.x,f.y);let b=c[3*y+0]*M,w=c[3*y+1],P=c[3*y+0]*_;l.push(b,w,P)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let M=S+v*e.length,_=M,y=M+e.length,b=M+e.length+1,w=M+1;r.push(_,y,w),r.push(b,w,y)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ci=class n extends dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*f-a;for(let S=0;S<l;S++){let M=S*h-r;p.push(M,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let S=v+l*g,M=v+l*(g+1),_=v+1+l*(g+1),y=v+1+l*g;d.push(S,M,y),d.push(M,_,y)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ru=class n extends dt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new L,p=new xe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,S=v,M=v+i+1,_=v+i+2,y=v+1;o.push(S,M,y),o.push(M,_,y)}}this.setIndex(o),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Za=class n extends dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new L,f=new L,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],S=g/i,M=a+S*o,_=e*Math.cos(M),y=Math.sqrt(e*e-_*_),b=0;g===0&&a===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let P=w/t,R=s+P*r;h.x=-y*Math.cos(R),h.y=_,h.z=y*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(P+b,1-S),v.push(l++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let S=u[g][v+1],M=u[g][v],_=u[g+1][v],y=u[g+1][v+1];(g!==0||a>0)&&d.push(S,M,y),(g!==i-1||c<Math.PI)&&d.push(M,_,y)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var au=class n extends dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new L,d=new L,p=new L;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,M=(s+1)*x+m;c.push(g,v,M),c.push(v,S,M)}this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function so(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(bM(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(bM(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=so(n[t]);for(let s in i)e[s]=i[s]}return e}function bM(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gA(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function I0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var ep={clone:so,merge:Gn},bA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bA,this.fragmentShader=xA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=gA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Me().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nd=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends Pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var id=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$M,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sd=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ta(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function vA(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function xM(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function yA(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rd=class extends Ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kg,endingEnd:Kg}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jg:r=e,o=2*t-i;break;case Yg:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case jg:a=e,c=2*i-t;break;case Yg:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let _=0;_!==o;++_)r[_]=g*a[u+_]+v*a[l+_]+S*a[c+_]+M*a[h+_];return r}},ad=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},od=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cd=class extends Ns{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*f+p*2,v=h[g],S=h[g+1],M=e*f+p*2,_=u[M],y=u[M+1],b=MA(i,t,v,_,s);r[p]=h1(b,x,S,y,m)}return r}};function h1(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _A(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function MA(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=h1(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=_A(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xl(e.settings)&&(i.settings={inTangents:ta(e.settings.inTangents,Array),outTangents:ta(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wa:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Hf:t=this.InterpolantFactoryMethodSmooth;break;case Xg:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ce("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Hf;case this.InterpolantFactoryMethodBezier:return Xg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xl(this.settings)&&(vM(this.settings.inTangents,e),vM(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xl(this.settings)&&(yM(this.settings.inTangents,e),yM(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Fe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&DT(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hf,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vM(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yM(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=qa;var vr=class extends li{constructor(e,t,i){super(e,t,i)}};vr.prototype.ValueTypeName="bool";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=Wa;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};ou.prototype.ValueTypeName="color";var yr=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};yr.prototype.ValueTypeName="number";var ld=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)on.slerpFlat(r,0,a,l-o,a,l,c);return r}},_r=class extends li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends li{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Wa;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};aa.prototype.ValueTypeName="vector";var cu=class{constructor(e="",t=-1,i=[],s=JM){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ks(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(SA(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(li.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=vA(c);c=xM(c,1,u),l=xM(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new yr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wA(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yr;case"vector":case"vector2":case"vector3":case"vector4":return aa;case"color":return ou;case"quaternion":return _r;case"bool":case"boolean":return vr;case"string":return Mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function SA(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wA(n.type);if(n.times===void 0){let i=[],s=[];yA(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Xl(n.settings)&&(t.settings={inTangents:ta(n.settings.inTangents,Float32Array),outTangents:ta(n.settings.outTangents,Float32Array)}),t}var Es={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(_M(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!_M(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function _M(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ud=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},f1=new ud,Fs=class{constructor(e){this.manager=e!==void 0?e:f1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr={},$g=class extends Error{constructor(e,t){super(e),this.response=t}},Pc=class extends Fs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Es.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(dr[e]!==void 0){dr[e].push({onLoad:t,onProgress:i,onError:s});return}dr[e]=[],dr[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=dr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){h.read().then(({done:S,value:M})=>{if(S)g.close();else{x+=M.byteLength;let _=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let y=0,b=u.length;y<b;y++){let w=u[y];w.onProgress&&w.onProgress(_)}g.enqueue(M),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new $g(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Es.add(`file:${e}`,l);let u=dr[e];delete dr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=dr[e];if(u===void 0)throw this.manager.itemError(e),l;delete dr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var lc=new WeakMap,hd=class extends Fs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Es.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=lc.get(a);h===void 0&&(h=[],lc.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=xc("img");function c(){u(),t&&t(this);let h=lc.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}lc.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Es.remove(`image:${e}`);let f=lc.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}lc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Es.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var lu=class extends Fs{constructor(e){super(e)}load(e,t,i,s){let r=new zt,a=new hd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Qa=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eo=class extends Qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gg=new Ie,MM=new L,wM=new L,Ic=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;MM.setFromMatrixPosition(e.matrixWorld),t.position.copy(MM),wM.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wM),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gg,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===bc||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Gg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kf=new L,Of=new on,Ss=new L,uu=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kf,Of,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kf,Of,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(kf,Of,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kf,Of,Ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ea=new L,SM=new xe,EM=new xe,Yt=class extends uu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ea.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ea.x,ea.y).multiplyScalar(-e/ea.z),ea.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ea.x,ea.y).multiplyScalar(-e/ea.z)}getViewSize(e,t){return this.getViewBounds(e,SM,EM),t.subVectors(EM,SM)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zg=class extends Ic{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Xa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},hu=class extends Qa{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Zg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qg=class extends Ic{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},fu=class extends Qa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fs=class extends uu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},e0=class extends Ic{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new e0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Lc=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vg=new WeakMap,du=class extends Fs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Es.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Vg.has(a)===!0?(s&&s(Vg.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Es.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Vg.set(c,l),Es.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Es.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var uc=-90,hc=1,Dc=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(uc,hc,e,t);s.layers=this.layers,this.add(s);let r=new Yt(uc,hc,e,t);r.layers=this.layers,this.add(r);let a=new Yt(uc,hc,e,t);a.layers=this.layers,this.add(a);let o=new Yt(uc,hc,e,t);o.layers=this.layers,this.add(o);let c=new Yt(uc,hc,e,t);c.layers=this.layers,this.add(c);let l=new Yt(uc,hc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fd=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var L0="\\[\\]\\.:\\/",EA=new RegExp("["+L0+"]","g"),D0="[^"+L0+"]",TA="[^"+L0.replace("\\.","")+"]",AA=/((?:WC+[\/:])*)/.source.replace("WC",D0),RA=/(WCOD+)?/.source.replace("WCOD",TA),CA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",D0),PA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",D0),IA=new RegExp("^"+AA+RA+CA+PA+"$"),LA=["material","materials","bones","map"],Bf=["__proto__","constructor","prototype"],t0=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(EA,"")}static parseTrackName(e){let t=IA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);LA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bf.includes(i)||Bf.includes(t.objectIndex)||Bf.includes(s)||Bf.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=t0;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $D=new Float32Array(1);var TM=new Ie,Sr=class{constructor(e,t,i=0,s=1/0){this.ray=new Ps(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return TM.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(TM),this}intersectObject(e,t=!0,i=[]){return n0(e,this,i,t),i.sort(AM),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)n0(e[s],this,i,t);return i.sort(AM),i}};function AM(n,e){return n.distance-e.distance}function n0(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)n0(r[a],e,t,!0)}}var i0=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var RM=new L,zf=new L,fc=new L,dc=new L,Wg=new L,DA=new L,NA=new L,Nc=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){RM.subVectors(e,this.start),zf.subVectors(this.end,this.start);let i=zf.dot(zf);if(i===0)return 0;let r=zf.dot(RM)/i;return t&&(r=We(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=DA,i=NA){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;fc.subVectors(l,o),dc.subVectors(u,c),Wg.subVectors(o,c);let h=fc.dot(fc),f=dc.dot(dc),d=dc.dot(Wg);if(h<=s&&f<=s)return t.copy(o),i.copy(c),t.distanceToSquared(i);if(h<=s)r=0,a=d/f,a=We(a,0,1);else{let p=fc.dot(Wg);if(f<=s)a=0,r=We(-p/h,0,1);else{let x=fc.dot(dc),m=h*f-x*x;m!==0?r=We((x*d-p*f)/m,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=We(-p/h,0,1)):a>1&&(a=1,r=We((x-p)/h,0,1))}}return t.copy(o).addScaledVector(fc,r),i.copy(c).addScaledVector(dc,a),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var pr=FA();function FA(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function UA(n){Math.abs(n)>65504&&Ce("DataUtils.toHalfFloat(): Value out of range."),n=We(n,-65504,65504),pr.floatView[0]=n;let e=pr.uint32View[0],t=e>>23&511;return pr.baseTable[t]+((e&8388607)>>pr.shiftTable[t])}function kA(n){let e=n>>10;return pr.uint32View[0]=pr.mantissaTable[pr.offsetTable[e]+(n&1023)]+pr.exponentTable[e],pr.floatView[0]}var pu=class{static toHalfFloat(e){return UA(e)}static fromHalfFloat(e){return kA(e)}};function N0(n,e,t,i){let s=OA(i);switch(t){case _0:return n*e;case bd:return n*e/s.components*s.byteLength;case xd:return n*e/s.components*s.byteLength;case la:return n*e*2/s.components*s.byteLength;case vd:return n*e*2/s.components*s.byteLength;case M0:return n*e*3/s.components*s.byteLength;case Hn:return n*e*4/s.components*s.byteLength;case yd:return n*e*4/s.components*s.byteLength;case _u:case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wu:case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:case Sd:return Math.max(n,16)*Math.max(e,8)/4;case _d:case wd:return Math.max(n,8)*Math.max(e,8)/2;case Ed:case Td:case Rd:case Cd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ad:case Eu:case Pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Id:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Od:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qd:case Xd:case Kd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jd:case Yd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tu:case Jd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function OA(n){switch(n){case fi:case b0:return{byteLength:1,components:1};case Bc:case x0:case Sn:return{byteLength:2,components:1};case md:case gd:return{byteLength:2,components:4};case ps:case pd:case wn:return{byteLength:4,components:1};case v0:case y0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function N1(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zA(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var HA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GA=`#ifdef USE_ALPHAHASH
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
#endif`,VA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KA=`#ifdef USE_AOMAP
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
#endif`,jA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YA=`#ifdef USE_BATCHING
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
#endif`,JA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$A=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eR=`#ifdef USE_IRIDESCENCE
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
#endif`,tR=`#ifdef USE_BUMPMAP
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
#endif`,nR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,aR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uR=`#define PI 3.141592653589793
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
} // validated`,hR=`vec3 transformedNormal = objectNormal;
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
#endif`,fR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gR="gl_FragColor = linearToOutputTexel( gl_FragColor );",bR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xR=`#ifdef USE_ENVMAP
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
#endif`,vR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yR=`#ifdef USE_ENVMAP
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
#endif`,_R=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MR=`#ifdef USE_ENVMAP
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
#endif`,wR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ER=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AR=`#ifdef USE_GRADIENTMAP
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
}`,RR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IR=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,LR=`#ifdef USE_ANISOTROPY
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
#endif`,DR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kR=`PhysicalMaterial material;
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
#endif`,OR=`uniform sampler2D dfgLUT;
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
}`,BR=`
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
#endif`,zR=`#if defined( RE_IndirectDiffuse )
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
#endif`,HR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,VR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JR=`#if defined( USE_POINTS_UV )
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
#endif`,$R=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e2=`#if defined( USE_MORPHCOLORS )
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
#endif`,t2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n2=`#ifdef USE_MORPHTARGETS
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
#endif`,i2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l2=`#ifdef USE_NORMALMAP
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
#endif`,u2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E2=`float getShadowMask() {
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
}`,T2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A2=`#ifdef USE_SKINNING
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
#endif`,R2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C2=`#ifdef USE_SKINNING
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
#endif`,P2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N2=`#ifdef USE_TRANSMISSION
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
#endif`,F2=`#ifdef USE_TRANSMISSION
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H2=`uniform sampler2D t2D;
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V2=`uniform float backgroundBlurriness;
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
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X2=`#include <common>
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
}`,K2=`#if DEPTH_PACKING == 3200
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
}`,j2=`#define DISTANCE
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
}`,Y2=`#define DISTANCE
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
}`,J2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z2=`uniform float scale;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,e3=`#include <common>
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
}`,t3=`uniform vec3 diffuse;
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
}`,n3=`#define LAMBERT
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
}`,i3=`#define LAMBERT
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
}`,s3=`#define MATCAP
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
}`,r3=`#define MATCAP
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
}`,a3=`#define NORMAL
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
}`,o3=`#define NORMAL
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
}`,c3=`#define PHONG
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
}`,l3=`#define PHONG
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
}`,u3=`#define STANDARD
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
}`,h3=`#define STANDARD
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
}`,f3=`#define TOON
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
}`,d3=`#define TOON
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
}`,p3=`uniform float size;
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
}`,m3=`uniform vec3 diffuse;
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
}`,g3=`#include <common>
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
}`,b3=`uniform vec3 color;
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
}`,x3=`uniform float rotation;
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
}`,v3=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:HA,alphahash_pars_fragment:GA,alphamap_fragment:VA,alphamap_pars_fragment:WA,alphatest_fragment:qA,alphatest_pars_fragment:XA,aomap_fragment:KA,aomap_pars_fragment:jA,batching_pars_vertex:YA,batching_vertex:JA,begin_vertex:$A,beginnormal_vertex:ZA,bsdfs:QA,iridescence_fragment:eR,bumpmap_pars_fragment:tR,clipping_planes_fragment:nR,clipping_planes_pars_fragment:iR,clipping_planes_pars_vertex:sR,clipping_planes_vertex:rR,color_fragment:aR,color_pars_fragment:oR,color_pars_vertex:cR,color_vertex:lR,common:uR,defaultnormal_vertex:hR,displacementmap_pars_vertex:fR,displacementmap_vertex:dR,emissivemap_fragment:pR,emissivemap_pars_fragment:mR,colorspace_fragment:gR,colorspace_pars_fragment:bR,envmap_fragment:xR,envmap_common_pars_fragment:vR,envmap_pars_fragment:yR,envmap_pars_vertex:_R,envmap_physical_pars_fragment:LR,envmap_vertex:MR,fog_vertex:wR,fog_pars_vertex:SR,fog_fragment:ER,fog_pars_fragment:TR,gradientmap_pars_fragment:AR,lightmap_pars_fragment:RR,lights_lambert_fragment:CR,lights_lambert_pars_fragment:PR,lights_pars_begin:IR,lights_toon_fragment:DR,lights_toon_pars_fragment:NR,lights_phong_fragment:FR,lights_phong_pars_fragment:UR,lights_physical_fragment:kR,lights_physical_pars_fragment:OR,lights_fragment_begin:BR,lights_fragment_maps:zR,lights_fragment_end:HR,lightprobes_pars_fragment:GR,logdepthbuf_fragment:VR,logdepthbuf_pars_fragment:WR,logdepthbuf_pars_vertex:qR,logdepthbuf_vertex:XR,map_fragment:KR,map_pars_fragment:jR,map_particle_fragment:YR,map_particle_pars_fragment:JR,metalnessmap_fragment:$R,metalnessmap_pars_fragment:ZR,morphinstance_vertex:QR,morphcolor_vertex:e2,morphnormal_vertex:t2,morphtarget_pars_vertex:n2,morphtarget_vertex:i2,normal_fragment_begin:s2,normal_fragment_maps:r2,normal_pars_fragment:a2,normal_pars_vertex:o2,normal_vertex:c2,normalmap_pars_fragment:l2,clearcoat_normal_fragment_begin:u2,clearcoat_normal_fragment_maps:h2,clearcoat_pars_fragment:f2,iridescence_pars_fragment:d2,opaque_fragment:p2,packing:m2,premultiplied_alpha_fragment:g2,project_vertex:b2,dithering_fragment:x2,dithering_pars_fragment:v2,roughnessmap_fragment:y2,roughnessmap_pars_fragment:_2,shadowmap_pars_fragment:M2,shadowmap_pars_vertex:w2,shadowmap_vertex:S2,shadowmask_pars_fragment:E2,skinbase_vertex:T2,skinning_pars_vertex:A2,skinning_vertex:R2,skinnormal_vertex:C2,specularmap_fragment:P2,specularmap_pars_fragment:I2,tonemapping_fragment:L2,tonemapping_pars_fragment:D2,transmission_fragment:N2,transmission_pars_fragment:F2,uv_pars_fragment:U2,uv_pars_vertex:k2,uv_vertex:O2,worldpos_vertex:B2,background_vert:z2,background_frag:H2,backgroundCube_vert:G2,backgroundCube_frag:V2,cube_vert:W2,cube_frag:q2,depth_vert:X2,depth_frag:K2,distance_vert:j2,distance_frag:Y2,equirect_vert:J2,equirect_frag:$2,linedashed_vert:Z2,linedashed_frag:Q2,meshbasic_vert:e3,meshbasic_frag:t3,meshlambert_vert:n3,meshlambert_frag:i3,meshmatcap_vert:s3,meshmatcap_frag:r3,meshnormal_vert:a3,meshnormal_frag:o3,meshphong_vert:c3,meshphong_frag:l3,meshphysical_vert:u3,meshphysical_frag:h3,meshtoon_vert:f3,meshtoon_frag:d3,points_vert:p3,points_frag:m3,shadow_vert:g3,shadow_frag:b3,sprite_vert:x3,sprite_frag:v3},Du=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new nu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:so(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:no});r.uniforms.tEquirect.value=t;let a=new it(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Bt),new Dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ip=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dc(1,10,null),this._boxMesh=new it(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Tr||e.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=p1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=d1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sp(n,e,t){return new Du(n,{minFilter:Yi,generateMipmaps:e,type:Sn,colorSpace:Jn,depthBuffer:t})}function Vc(n,e,t){return new Dt({name:n,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:hn,blending:no,depthTest:!1,depthWrite:!1})}function d1(n){return Vc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p1(n){return Vc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var y3=256,m1=256,_3=512,k0=class{constructor(e){this._cubeMapGenerator=new ip(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pu(6/r),16),y3),o=Math.min(2*a,m1),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sp(a,!1,!1),i.texture.minFilter=Bt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=M3());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Tr||e.mapping===ca?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Pu(s),m1),_3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function M3(){return Vc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Bs={basic:{uniforms:Gn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Gn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Gn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Gn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Gn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Me(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Gn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Gn([ve.points,ve.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Gn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Gn([ve.common,ve.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Gn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Gn([ve.sprite,ve.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Gn([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Gn([ve.lights,ve.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Bs.physical={uniforms:Gn([Bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var tp={r:0,b:0,g:0},w3=new Ie,F1=new qe;F1.set(-1,0,0,0,1,0,0,0,1);function S3(n,e,t,i,s,r){let a=new Me(0),o=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,p=null;function x(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let b=y.mapping;(b===Tr||b===ca||b===xu||b===vu)&&_.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(_):y=e.get(y)}return y}function m(_){let y=_.background,b=d.get(_);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(_,b));let w=_.backgroundBlurriness;if(b.texture!==y||b.version!==y.pmremVersion||b.blurriness!==w){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new k0(n)),b.renderTarget=p.fromTexture(y,w,b.renderTarget),b.texture!==y&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),y.addEventListener("dispose",b.onTextureDispose),b.texture=y),b.version=y.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function g(_){let y=!1,b=x(_);b===null?S(a,o):b&&b.isColor&&(S(b,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,y){let b=x(y);b&&b.isCubeTexture?(l===void 0&&(l=new it(new Ti(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:so(Bs.backgroundCube.uniforms),vertexShader:Bs.backgroundCube.vertexShader,fragmentShader:Bs.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(w3.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(F1),l.material.toneMapped=$e.getTransfer(b.colorSpace)!==pt,(u!==b||h!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new it(new ci(2,2),new Dt({name:"BackgroundMaterial",uniforms:so(Bs.background.uniforms),vertexShader:Bs.background.vertexShader,fragmentShader:Bs.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=$e.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function S(_,y){_.getRGB(tp,I0(n)),t.buffers.color.setClear(tp.r,tp.g,tp.b,y,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,S(a,o)},render:g,addToRenderList:v,dispose:M}}function E3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(F,D,I,k,z){let B=!1,H=h(F,k,I,D);r!==H&&(r=H,l(r.object)),B=d(F,k,I,z),B&&p(F,k,I,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(F,D,I,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function h(F,D,I,k){let z=k.wireframe===!0,B=i[D.id];B===void 0&&(B={},i[D.id]=B);let H=F.isInstancedMesh===!0?F.id:0,$=B[H];$===void 0&&($={},B[H]=$);let q=$[I.id];q===void 0&&(q={},$[I.id]=q);let Q=q[z];return Q===void 0&&(Q=f(c()),q[z]=Q),Q}function f(F){let D=[],I=[],k=[];for(let z=0;z<t;z++)D[z]=0,I[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:k,object:F,attributes:{},index:null}}function d(F,D,I,k){let z=r.attributes,B=D.attributes,H=0,$=I.getAttributes();for(let q in $)if($[q].location>=0){let me=z[q],ae=B[q];if(ae===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ae=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ae=F.instanceColor)),me===void 0||me.attribute!==ae||ae&&me.data!==ae.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function p(F,D,I,k){let z={},B=D.attributes,H=0,$=I.getAttributes();for(let q in $)if($[q].location>=0){let me=B[q];me===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(me=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(me=F.instanceColor));let ae={};ae.attribute=me,me&&me.data&&(ae.data=me.data),z[q]=ae,H++}r.attributes=z,r.attributesNum=H,r.index=k}function x(){let F=r.newAttributes;for(let D=0,I=F.length;D<I;D++)F[D]=0}function m(F){g(F,0)}function g(F,D){let I=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;I[F]=1,k[F]===0&&(n.enableVertexAttribArray(F),k[F]=1),z[F]!==D&&(n.vertexAttribDivisor(F,D),z[F]=D)}function v(){let F=r.newAttributes,D=r.enabledAttributes;for(let I=0,k=D.length;I<k;I++)D[I]!==F[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function S(F,D,I,k,z,B,H){H===!0?n.vertexAttribIPointer(F,D,I,z,B):n.vertexAttribPointer(F,D,I,k,z,B)}function M(F,D,I,k){x();let z=k.attributes,B=I.getAttributes(),H=D.defaultAttributeValues;for(let $ in B){let q=B[$];if(q.location>=0){let Q=z[$];if(Q===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let me=Q.normalized,ae=Q.itemSize,Te=e.get(Q);if(Te===void 0)continue;let K=Te.buffer,he=Te.type,fe=Te.bytesPerElement,Pe=he===n.INT||he===n.UNSIGNED_INT||Q.gpuType===pd;if(Q.isInterleavedBufferAttribute){let de=Q.data,je=de.isInterleavedBuffer===!0?de.stride:de.itemSize,sn=Q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let ke=0;ke<q.locationSize;ke++)g(q.location+ke,de.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ke=0;ke<q.locationSize;ke++)m(q.location+ke);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ke=0;ke<q.locationSize;ke++)S(q.location+ke,ae/q.locationSize,he,me,je*fe,(sn+ae/q.locationSize*ke)*fe,Pe)}else{if(Q.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)g(q.location+de,Q.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<q.locationSize;de++)m(q.location+de);n.bindBuffer(n.ARRAY_BUFFER,K);for(let de=0;de<q.locationSize;de++)S(q.location+de,ae/q.locationSize,he,me,ae*fe,ae/q.locationSize*de*fe,Pe)}}else if(H!==void 0){let me=H[$];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(q.location,me);break;case 3:n.vertexAttrib3fv(q.location,me);break;case 4:n.vertexAttrib4fv(q.location,me);break;default:n.vertexAttrib1fv(q.location,me)}}}}v()}function _(){P();for(let F in i){let D=i[F];for(let I in D){let k=D[I];for(let z in k){let B=k[z];for(let H in B)u(B[H].object),delete B[H];delete k[z]}}delete i[F]}}function y(F){if(i[F.id]===void 0)return;let D=i[F.id];for(let I in D){let k=D[I];for(let z in k){let B=k[z];for(let H in B)u(B[H].object),delete B[H];delete k[z]}}delete i[F.id]}function b(F){for(let D in i){let I=i[D];for(let k in I){let z=I[k];if(z[F.id]===void 0)continue;let B=z[F.id];for(let H in B)u(B[H].object),delete B[H];delete z[F.id]}}}function w(F){for(let D in i){let I=i[D],k=F.isInstancedMesh===!0?F.id:0,z=I[k];if(z!==void 0){for(let B in z){let H=z[B];for(let $ in H)u(H[$].object),delete H[$];delete z[B]}delete I[k],Object.keys(I).length===0&&delete i[D]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function T3(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function A3(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Hn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==fi&&b!==wn&&!w&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ce("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:_,samples:y}}function R3(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Cn,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,S=v*4,M=g.clippingState||null;c.value=M,M=u(p,f,S,d);for(let _=0;_!==S;++_)M[_]=t[_];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==x;++S,M+=4)a.copy(h[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var g1=256,C3=3,P3=20,U1=256,k1=16,I3=3,L3=new L,D3=new Me,Gc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ip(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=L3}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(D3));let m=new Dc(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g1,Pu(e))}_fromTexture(e,t){e.mapping===Tr||e.mapping===ca?this._setSize(e.image.length===0?g1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=sp(e,!1,!1),i=Math.log2(e)-C3;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sp(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N3(),this._integrationMaterial=F3());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/k1);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-I3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(U1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function N3(){return Vc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${U1}u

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
	`)}function F3(){return Vc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:k1}},`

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
	`)}function U3(){return Vc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P3}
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
	`)}function k3(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xu||d===vu)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Du(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===xu||d===vu,x=d===Tr||d===ca;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Gc(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Gc(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===xu?f.mapping=Tr:d===vu&&(f.mapping=ca),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function O3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ki("WebGLRenderer: "+i+" extension not supported."),s}}}function B3(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?wc:Mc,M=new S(Math.ceil(v/3)*6,1),_=M.array;if(x!==null){let b=x.array;g=x.version;for(let w=0,P=0;w<v;w+=3){let R=b[w+0],F=b[w+1],D=b[w+2];_[P++]=R,_[P++]=F,_[P++]=F,_[P++]=D,_[P++]=D,_[P++]=R}}else{g=m.version;for(let b=0,w=0;b<v;b+=3){let P=b+0,R=b+1,F=b+2;_[w++]=P,_[w++]=R,_[w++]=R,_[w++]=F,_[w++]=F,_[w++]=P}}M.version=g;let y=r.get(p);y&&e.remove(y),r.set(p,M)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function z3(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function H3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function G3(n,e,t){let i=new WeakMap,s=new Ve;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let P=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,_=1;M>e.maxTextureSize&&(_=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*_*4*h),b=new $l(y,M,_,h);b.type=wn,b.needsUpdate=!0;let w=S*4;for(let R=0;R<h;R++){let F=m[R],D=g[R],I=v[R],k=M*_*4*R;for(let z=0;z<F.count;z++){let B=z*w;d===!0&&(s.fromBufferAttribute(F,z),y[k+B+0]=s.x,y[k+B+1]=s.y,y[k+B+2]=s.z,y[k+B+3]=0),p===!0&&(s.fromBufferAttribute(D,z),y[k+B+4]=s.x,y[k+B+5]=s.y,y[k+B+6]=s.z,y[k+B+7]=0),x===!0&&(s.fromBufferAttribute(I,z),y[k+B+8]=s.x,y[k+B+9]=s.y,y[k+B+10]=s.z,y[k+B+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:b,size:new xe(M,_)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function V3(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var W3={[u0]:"LINEAR_TONE_MAPPING",[h0]:"REINHARD_TONE_MAPPING",[f0]:"CINEON_TONE_MAPPING",[d0]:"ACES_FILMIC_TONE_MAPPING",[bu]:"AGX_TONE_MAPPING",[m0]:"NEUTRAL_TONE_MAPPING",[p0]:"CUSTOM_TONE_MAPPING"};function q3(n,e,t,i,s,r){let a=new Ht(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new dt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new nd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new it(u,h),d=new fs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,S=[],M=!1,_=performance.now();this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),c!==null&&c.setSize(y,b);for(let w=0;w<S.length;w++){let P=S[w];P.setSize&&P.setSize(y,b)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let b=a.width,w=a.height;S.length>0&&o===null&&(o=new Ht(b,w,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new Ht(b,w,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new xr(b,w),r===!0&&(l.format=Us,l.type=io)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<S.length;R++){let F=S[R];F.setSize&&F.setSize(b,w),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(y,b){if(m||y.toneMapping===hi&&S.length===0)return!1;if(v=b,b!==null){let w=b.width,P=b.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return M===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,m=!0;let b=performance.now(),w=(b-_)/1e3;_=b;let P=a,R=o;for(let F=0;F<S.length;F++){let D=S[F];D.enabled!==!1&&(D.render(y,R,P,w),D.needsSwap!==!1&&(P=R,R=R===o?c:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,h.defines={},$e.getTransfer(p)===pt&&(h.defines.SRGB_TRANSFER="");let F=W3[x];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(v),y.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var O1=new zt,B1=new xr(1,1),z1=new iu(1),H1=new $l,G1=new Zf,V1=new nu,b1=[],x1=[],v1=new Float32Array(16),y1=new Float32Array(9),_1=new Float32Array(4);function Wc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=b1[s];if(r===void 0&&(r=new Float32Array(s),b1[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ap(n,e){let t=x1[e];t===void 0&&(t=new Int32Array(e),x1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function j3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function Y3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function J3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;_1.set(i),n.uniformMatrix2fv(this.addr,!1,_1),dn(t,i)}}function $3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;y1.set(i),n.uniformMatrix3fv(this.addr,!1,y1),dn(t,i)}}function Z3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;v1.set(i),n.uniformMatrix4fv(this.addr,!1,v1),dn(t,i)}}function Q3(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function eC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function tC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function nC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function iC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function rC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function aC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function op(n){return n.version===0&&(n.compareFunction=T0,n.needsUpdate=!0),n}function oC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=op(B1):r=O1,t.setTexture2D(e||r,s)}function cC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||G1,s)}function lC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=op(z1):r=V1,t.setTextureCube(e||r,s)}function uC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||H1,s)}function hC(n){switch(n){case 5126:return X3;case 35664:return K3;case 35665:return j3;case 35666:return Y3;case 35674:return J3;case 35675:return $3;case 35676:return Z3;case 5124:case 35670:return Q3;case 35667:case 35671:return eC;case 35668:case 35672:return tC;case 35669:case 35673:return nC;case 5125:return iC;case 36294:return sC;case 36295:return rC;case 36296:return aC;case 35678:case 36198:case 36298:case 36306:case 35682:return oC;case 35679:case 36299:case 36307:return cC;case 35680:case 36300:case 36308:case 36293:return lC;case 36289:case 36303:case 36311:case 36292:return uC}}function fC(n,e){n.uniform1fv(this.addr,e)}function dC(n,e){let t=Wc(e,this.size,2);n.uniform2fv(this.addr,t)}function pC(n,e){let t=Wc(e,this.size,3);n.uniform3fv(this.addr,t)}function mC(n,e){let t=Wc(e,this.size,4);n.uniform4fv(this.addr,t)}function gC(n,e){let t=Wc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bC(n,e){let t=Wc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xC(n,e){let t=Wc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vC(n,e){n.uniform1iv(this.addr,e)}function yC(n,e){n.uniform2iv(this.addr,e)}function _C(n,e){n.uniform3iv(this.addr,e)}function MC(n,e){n.uniform4iv(this.addr,e)}function wC(n,e){n.uniform1uiv(this.addr,e)}function SC(n,e){n.uniform2uiv(this.addr,e)}function EC(n,e){n.uniform3uiv(this.addr,e)}function TC(n,e){n.uniform4uiv(this.addr,e)}function AC(n,e,t){let i=this.cache,s=e.length,r=ap(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=op(B1):a=O1;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function RC(n,e,t){let i=this.cache,s=e.length,r=ap(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||G1,r[a])}function CC(n,e,t){let i=this.cache,s=e.length,r=ap(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=op(z1):a=V1;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function PC(n,e,t){let i=this.cache,s=e.length,r=ap(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||H1,r[a])}function IC(n){switch(n){case 5126:return fC;case 35664:return dC;case 35665:return pC;case 35666:return mC;case 35674:return gC;case 35675:return bC;case 35676:return xC;case 5124:case 35670:return vC;case 35667:case 35671:return yC;case 35668:case 35672:return _C;case 35669:case 35673:return MC;case 5125:return wC;case 36294:return SC;case 36295:return EC;case 36296:return TC;case 35678:case 36198:case 36298:case 36306:case 35682:return AC;case 35679:case 36299:case 36307:return RC;case 35680:case 36300:case 36308:case 36293:return CC;case 36289:case 36303:case 36311:case 36292:return PC}}var O0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hC(t.type)}},B0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=IC(t.type)}},z0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},F0=/(\w+)(\])?(\[|\.)?/g;function M1(n,e){n.seq.push(e),n.map[e.id]=e}function LC(n,e,t){let i=n.name,s=i.length;for(F0.lastIndex=0;;){let r=F0.exec(i),a=F0.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){M1(t,l===void 0?new O0(o,n,e):new B0(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new z0(o),M1(t,h)),t=h}}}var Hc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);LC(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function w1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var DC=37297,NC=0;function FC(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var S1=new qe;function UC(n){$e._getMatrix(S1,$e.workingColorSpace,n);let e=`mat3( ${S1.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Yl:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function E1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+FC(n.getShaderSource(e),o)}else return r}function kC(n,e){let t=UC(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var OC={[u0]:"Linear",[h0]:"Reinhard",[f0]:"Cineon",[d0]:"ACESFilmic",[bu]:"AgX",[m0]:"Neutral",[p0]:"Custom"};function BC(n,e){let t=OC[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var np=new L;function zC(){$e.getLuminanceCoefficients(np);let n=np.x.toFixed(4),e=np.y.toFixed(4),t=np.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HC(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lu).join(`
`)}function GC(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function VC(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Lu(n){return n!==""}function T1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function A1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var WC=/^[ \t]*#include +<([\w\d./]+)>/gm;function H0(n){return n.replace(WC,qC)}function qC(n,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return H0(t)}var XC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R1(n){return n.replace(XC,KC)}function KC(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function C1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var jC={[to]:"SHADOWMAP_TYPE_PCF",[Fc]:"SHADOWMAP_TYPE_VSM"};function YC(n){return jC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JC={[ca]:"ENVMAP_MODE_REFRACTION"};function $C(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":JC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ZC={[l0]:"ENVMAP_BLENDING_MULTIPLY",[KM]:"ENVMAP_BLENDING_MIX",[jM]:"ENVMAP_BLENDING_ADD"};function QC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ZC[n.combine]||"ENVMAP_BLENDING_NONE"}function eP(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=YC(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$C(t),h=QC(t),f=HC(t),d=GC(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Lu).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Lu).join(`
`),m.length>0&&(m+=`
`)):(x=[C1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lu).join(`
`),m=[C1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==hi?BC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,kC("linearToOutputTexel",t.outputColorSpace),zC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lu).join(`
`)),a=H0(a),a=T1(a,t),a=A1(a,t),o=H0(o),o=T1(o,t),o=A1(o,t),a=R1(a),o=R1(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,M=w1(s,s.VERTEX_SHADER,v),_=w1(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,_),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(_)||"",k=F.trim(),z=D.trim(),B=I.trim(),H=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,_);else{let q=E1(s,M,"vertex"),Q=E1(s,_,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+q+`
`+Q)}else k!==""?Ce("WebGLProgram: Program Info Log:",k):(z===""||B==="")&&($=!1);$&&(R.diagnostics={runnable:H,programLog:k,vertexShader:{log:z,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(M),s.deleteShader(_),b=new Hc(s,p),w=VC(s,p)}let b;this.getUniforms=function(){return b===void 0&&y(this),b};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,DC)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NC++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=_,this}var tP=0,G0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new V0(e),t.set(e,i)),i}},V0=class{constructor(e){this.id=tP++,this.code=e,this.usedTimes=0}};function nP(n){return n===la||n===Eu||n===Tu}function iP(n,e,t,i,s,r){let a=new na,o=new G0,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,w,P,R,F,D){let I=R.fog,k=F.geometry,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||z,B),$=f[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Ce("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,me=Q!==void 0?Q.length:0,ae=0;k.morphAttributes.position!==void 0&&(ae=1),k.morphAttributes.normal!==void 0&&(ae=2),k.morphAttributes.color!==void 0&&(ae=3);let Te,K,he,fe;if($){let be=Bs[$];Te=be.vertexShader,K=be.fragmentShader}else{Te=b.vertexShader,K=b.fragmentShader;let be=o.getVertexShaderStage(b),Je=o.getFragmentShaderStage(b);o.update(b,be,Je),he=be.id,fe=Je.id}let Pe=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),je=F.isInstancedMesh===!0,sn=F.isBatchedMesh===!0,ke=!!b.map,mt=!!b.matcap,Ft=!!H,rt=Ft&&H.isPMREMTexture===!0,An=!!b.aoMap,Kt=!!b.lightMap,zi=!!b.bumpMap&&b.wireframe===!1,Ut=!!b.normalMap,rs=!!b.displacementMap,Rn=!!b.emissiveMap,wi=!!b.metalnessMap,Hi=!!b.roughnessMap,Gi=b.anisotropy>0,O=b.clearcoat>0,Vi=b.diffuseRoughness>0,kt=b.dispersion>0,Ot=b.retroreflectivity>0,oe=b.iridescence>0,ln=b.sheen>0,Oe=b.transmission>0,Ke=Gi&&!!b.anisotropyMap,C=O&&!!b.clearcoatMap,E=O&&!!b.clearcoatNormalMap,G=O&&!!b.clearcoatRoughnessMap,ee=Vi&&!!b.diffuseRoughnessMap,Z=oe&&!!b.iridescenceMap,se=oe&&!!b.iridescenceThicknessMap,ce=ln&&!!b.sheenColorMap,Y=ln&&!!b.sheenRoughnessMap,J=!!b.specularMap,re=!!b.specularColorMap,we=!!b.specularIntensityMap,N=Oe&&!!b.transmissionMap,j=Oe&&!!b.thicknessMap,te=!!b.gradientMap,ie=!!b.alphaMap,pe=b.alphaTest>0,ge=!!b.alphaHash,Be=!!b.extensions,ne=hi;b.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Ye=rt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Re={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Te,fragmentShader:K,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:sn,batchingColor:sn&&F._colorsTexture!==null,instancing:je,instancingColor:je&&F.instanceColor!==null,instancingMorph:je&&F.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:mt,envMap:Ft,envMapMode:Ft&&H.mapping,envMapPMREM:rt,envMapMaxLod:rt?Ye.length-1:null,envMapSize:rt?Ye[0].width:null,aoMap:An,lightMap:Kt,bumpMap:zi,normalMap:Ut,displacementMap:rs,emissiveMap:Rn,normalMapObjectSpace:Ut&&b.normalMapType===ZM,normalMapTangentSpace:Ut&&b.normalMapType===$d,packedNormalMap:Ut&&b.normalMapType===$d&&nP(b.normalMap.format),metalnessMap:wi,roughnessMap:Hi,anisotropy:Gi,anisotropyMap:Ke,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Vi,diffuseRoughnessMap:ee,dispersion:kt,retroreflection:Ot,iridescence:oe,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:ln,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:J,specularColorMap:re,specularIntensityMap:we,transmission:Oe,transmissionMap:N,thicknessMap:j,gradientMap:te,opaque:b.transparent===!1&&b.blending===Uc&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:pe,alphaHash:ge,combine:b.combine,mapUv:ke&&d(b.map.channel),aoMapUv:An&&d(b.aoMap.channel),lightMapUv:Kt&&d(b.lightMap.channel),bumpMapUv:zi&&d(b.bumpMap.channel),normalMapUv:Ut&&d(b.normalMap.channel),displacementMapUv:rs&&d(b.displacementMap.channel),emissiveMapUv:Rn&&d(b.emissiveMap.channel),metalnessMapUv:wi&&d(b.metalnessMap.channel),roughnessMapUv:Hi&&d(b.roughnessMap.channel),anisotropyMapUv:Ke&&d(b.anisotropyMap.channel),clearcoatMapUv:C&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(b.sheenRoughnessMap.channel),specularMapUv:J&&d(b.specularMap.channel),specularColorMapUv:re&&d(b.specularColorMap.channel),specularIntensityMapUv:we&&d(b.specularIntensityMap.channel),transmissionMapUv:N&&d(b.transmissionMap.channel),thicknessMapUv:j&&d(b.thicknessMap.channel),alphaMapUv:ie&&d(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ut||Gi),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(ke||ie),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&Ut===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:Rn&&b.emissiveMap.isVideoTexture===!0&&$e.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gt,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||sn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)w.push(P),w.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(m(w,b),g(w,b)),w.push(b.customProgramCacheKey),w.join()}function m(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function g(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let w=f[b.type],P;if(w){let R=Bs[w];P=ep.clone(R.uniforms)}else P=b.uniforms;return P}function S(b,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new eP(n,w,b,s),l.push(P),u.set(w,P)),P}function M(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function _(b){o.remove(b)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:_,programs:l,dispose:y}}function sP(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function rP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function P1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function I1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function c(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(f,d,p,x,m,g);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(f,d,p,x,m,g){let v=o(f,d,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||rP),i.length>1&&i.sort(d||P1),s.length>1&&s.sort(d||P1)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function aP(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new I1,n.set(i,[a])):s>=r.length?(a=new I1,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function oP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Me};break;case"SpotLight":t={position:new L,direction:new L,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function cP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lP=0;function uP(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hP(n){let e=new oP,t=cP(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Ie,a=new Ie;function o(l){let u=0,h=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,S=0,M=0,_=0,y=0,b=0,w=0,P=0;l.sort(uP);for(let F=0,D=l.length;F<D;F++){let I=l[F],k=I.color,z=I.intensity,B=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===la?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*z,h+=k.g*z,f+=k.b*z;else if(I.isSunLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=H;let me=q.getViewportCount();for(let ae=0;ae<me;ae++)i.sunShadowMatrix[x+ae]=q.getMatrix(ae),i.sunShadowCascade[x+ae]=q._cascadeData[ae];x+=me,p++}i.sun[d]=$,d++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=I.shadow.matrix,_++}i.directional[m]=$,m++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(k).multiplyScalar(z),$.distance=B,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[v]=$;let q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,q.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[v]=q.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=H,b++}v++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(k).multiplyScalar(z),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=$,S++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=$,g++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(z),$.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[M]=$,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==b||R.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=b,R.numSpotMaps=w,i.version=lP++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let M=l[v];if(M.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(M.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function L1(n){let e=new hP(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function fP(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new L1(n),e.set(s,[o])):r>=a.length?(o=new L1(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pP=`uniform sampler2D shadow_pass;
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
}`,mP=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],gP=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],D1=new Ie,Iu=new L,U0=new L;function bP(n,e,t){let i=new Ls,s=new xe,r=new xe,a=new Ve,o=new id,c=new sd,l={},u=t.maxTextureSize,h={[ui]:hn,[hn]:ui,[gt]:gt},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:dP,fragmentShader:pP}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new it(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let g=this.type;this.render=function(y,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===IM&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),D=n.state;D.setBlending(no),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&b.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=y.length;k<z;k++){let B=y[k],H=B.shadow;if(H===void 0){Ce("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Fc){if(B.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ht(s.x,s.y,{format:la,type:Sn,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new xr(s.x,s.y,wn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=As,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ft,H.map.depthTexture.magFilter=ft}else B.isPointLight?(H.map=new Du(s.x),H.map.depthTexture=new iu(s.x,ps)):(H.map=new Ht(s.x,s.y),H.map.depthTexture=new xr(s.x,s.y,ps)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=As,this.type===to?(H.map.depthTexture.compareFunction=q?E0:S0,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ft,H.map.depthTexture.magFilter=ft);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();B.isPointLight!==!0&&H.updateMatrices(B,w);let me=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let ae=0;ae<Q;ae++){let Te=H.getCamera(ae);if(B.isPointLight){let K=H.camera,he=H.matrix,fe=B.distance||K.far;fe!==K.far&&(K.far=fe,K.updateProjectionMatrix()),Iu.setFromMatrixPosition(B.matrixWorld),K.position.copy(Iu),U0.copy(K.position),U0.add(mP[ae]),K.up.copy(gP[ae]),K.lookAt(U0),K.updateMatrixWorld(),he.makeTranslation(-Iu.x,-Iu.y,-Iu.z),D1.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(D1,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(ae);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}i=H.getFrustum(ae),M(b,w,Te,B,me,this.type)}H.isPointLightShadow!==!0&&this.type===Fc&&v(H,w),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,F)};function v(y,b){let w=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ht(s.x,s.y,{format:la,type:Sn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(b,null,w,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(b,null,w,d,x,null)}function S(y,b,w,P){let R=null,F=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(F!==void 0)R=F;else if(R=w.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=R.uuid,I=b.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let z=k[I];z===void 0&&(z=R.clone(),k[I]=z,b.addEventListener("dispose",_)),R=z}if(R.visible=b.visible,R.wireframe=b.wireframe,P===Fc?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:h[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=w}return R}function M(y,b,w,P,R,F){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&F===Fc)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let k=e.update(y),z=y.material;if(Array.isArray(z)){let B=k.groups;for(let H=0,$=B.length;H<$;H++){let q=B[H],Q=z[q.materialIndex];if(Q&&Q.visible){let me=S(y,Q,P,F);y.onBeforeShadow(n,y,b,w,k,me,q),n.renderBufferDirect(w,null,k,me,y,q),y.onAfterShadow(n,y,b,w,k,me,q)}}}else if(z.visible){let B=S(y,z,P,F);y.onBeforeShadow(n,y,b,w,k,B,null),n.renderBufferDirect(w,null,k,B,y,null),y.onAfterShadow(n,y,b,w,k,B,null)}}let I=y.children;for(let k=0,z=I.length;k<z;k++)M(I[k],b,w,P,R,F)}function _(y){y.target.removeEventListener("dispose",_);for(let w in l){let P=l[w],R=y.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function xP(n,e){function t(){let N=!1,j=new Ve,te=null,ie=new Ve(0,0,0,0);return{setMask:function(pe){te!==pe&&!N&&(n.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){N=pe},setClear:function(pe,ge,Be,ne,Ye){Ye===!0&&(pe*=ne,ge*=ne,Be*=ne),j.set(pe,ge,Be,ne),ie.equals(j)===!1&&(n.clearColor(pe,ge,Be,ne),ie.copy(j))},reset:function(){N=!1,te=null,ie.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,te=null,ie=null,pe=null;return{setReversed:function(ge){if(j!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),j=ge;let ne=pe;pe=null,this.setClear(ne)}},getReversed:function(){return j},setTest:function(ge){ge?de(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(ge){te!==ge&&!N&&(n.depthMask(ge),te=ge)},setFunc:function(ge){if(j&&(ge=c1[ge]),ie!==ge){switch(ge){case Vf:n.depthFunc(n.NEVER);break;case Wf:n.depthFunc(n.ALWAYS);break;case qf:n.depthFunc(n.LESS);break;case mc:n.depthFunc(n.LEQUAL);break;case Xf:n.depthFunc(n.EQUAL);break;case Kf:n.depthFunc(n.GEQUAL);break;case jf:n.depthFunc(n.GREATER);break;case Yf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=ge}},setLocked:function(ge){N=ge},setClear:function(ge){pe!==ge&&(pe=ge,j&&(ge=1-ge),n.clearDepth(ge))},reset:function(){N=!1,te=null,ie=null,pe=null,j=!1}}}function s(){let N=!1,j=null,te=null,ie=null,pe=null,ge=null,Be=null,ne=null,Ye=null;return{setTest:function(Re){N||(Re?de(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function(Re){j!==Re&&!N&&(n.stencilMask(Re),j=Re)},setFunc:function(Re,be,Je){(te!==Re||ie!==be||pe!==Je)&&(n.stencilFunc(Re,be,Je),te=Re,ie=be,pe=Je)},setOp:function(Re,be,Je){(ge!==Re||Be!==be||ne!==Je)&&(n.stencilOp(Re,be,Je),ge=Re,Be=be,ne=Je)},setLocked:function(Re){N=Re},setClear:function(Re){Ye!==Re&&(n.clearStencil(Re),Ye=Re)},reset:function(){N=!1,j=null,te=null,ie=null,pe=null,ge=null,Be=null,ne=null,Ye=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,M=null,_=null,y=null,b=null,w=new Me(0,0,0),P=0,R=!1,F=null,D=null,I=null,k=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=$>=2);let Q=null,me={},ae=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),K=new Ve().fromArray(ae),he=new Ve().fromArray(Te);function fe(N,j,te,ie){let pe=new Uint8Array(4),ge=n.createTexture();n.bindTexture(N,ge),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<te;Be++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(j+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return ge}let Pe={};Pe[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(mc),Ut(!1),rs(s0),de(n.CULL_FACE),Kt(no);function de(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function je(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function sn(N,j){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===j&&f[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),f[n.DRAW_FRAMEBUFFER]=j,f[n.READ_FRAMEBUFFER]=j,!0):f[N]===j?!1:(n.bindFramebuffer(N,j),f[N]=j,!0)}function ke(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function mt(N,j){let te=p,ie=!1;if(N){te=d.get(j),te===void 0&&(te=[],d.set(j,te));let pe=N.textures;if(te.length!==pe.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Be=pe.length;ge<Be;ge++)te[ge]=n.COLOR_ATTACHMENT0+ge;te.length=pe.length,ie=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ie=!0);ie&&n.drawBuffers(te)}function Ft(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let rt={[Er]:n.FUNC_ADD,[LM]:n.FUNC_SUBTRACT,[DM]:n.FUNC_REVERSE_SUBTRACT};rt[NM]=n.MIN,rt[FM]=n.MAX;let An={[gu]:n.ZERO,[oa]:n.ONE,[UM]:n.SRC_COLOR,[o0]:n.SRC_ALPHA,[GM]:n.SRC_ALPHA_SATURATE,[zM]:n.DST_COLOR,[OM]:n.DST_ALPHA,[kM]:n.ONE_MINUS_SRC_COLOR,[c0]:n.ONE_MINUS_SRC_ALPHA,[HM]:n.ONE_MINUS_DST_COLOR,[BM]:n.ONE_MINUS_DST_ALPHA,[VM]:n.CONSTANT_COLOR,[WM]:n.ONE_MINUS_CONSTANT_COLOR,[qM]:n.CONSTANT_ALPHA,[XM]:n.ONE_MINUS_CONSTANT_ALPHA};function Kt(N,j,te,ie,pe,ge,Be,ne,Ye,Re){if(N===no){m===!0&&(je(n.BLEND),m=!1);return}if(m===!1&&(de(n.BLEND),m=!0),N!==kc){if(N!==g||Re!==R){if((v!==Er||_!==Er)&&(n.blendEquation(n.FUNC_ADD),v=Er,_=Er),Re)switch(N){case Uc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.ONE,n.ONE);break;case r0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case a0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",N);break}else switch(N){case Uc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case r0:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a0:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",N);break}S=null,M=null,y=null,b=null,w.set(0,0,0),P=0,g=N,R=Re}return}pe=pe||j,ge=ge||te,Be=Be||ie,(j!==v||pe!==_)&&(n.blendEquationSeparate(rt[j],rt[pe]),v=j,_=pe),(te!==S||ie!==M||ge!==y||Be!==b)&&(n.blendFuncSeparate(An[te],An[ie],An[ge],An[Be]),S=te,M=ie,y=ge,b=Be),(ne.equals(w)===!1||Ye!==P)&&(n.blendColor(ne.r,ne.g,ne.b,Ye),w.copy(ne),P=Ye),g=N,R=!1}function zi(N,j){N.side===gt?je(n.CULL_FACE):de(n.CULL_FACE);let te=N.side===hn;j&&(te=!te),Ut(te),N.blending===Uc&&N.transparent===!1?Kt(no):Kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ie=N.stencilWrite;o.setTest(ie),ie&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),wi(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function rs(N){N!==CM?(de(n.CULL_FACE),N!==D&&(N===s0?n.cullFace(n.BACK):N===PM?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),D=N}function Rn(N){N!==I&&(H&&n.lineWidth(N),I=N)}function wi(N,j,te){N?(de(n.POLYGON_OFFSET_FILL),(k!==j||z!==te)&&(k=j,z=te,a.getReversed()&&(j=-j,te=-te),n.polygonOffset(j,te))):je(n.POLYGON_OFFSET_FILL)}function Hi(N){N?de(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function Gi(N){N===void 0&&(N=n.TEXTURE0+B-1),Q!==N&&(n.activeTexture(N),Q=N)}function O(N,j,te){te===void 0&&(Q===null?te=n.TEXTURE0+B-1:te=Q);let ie=me[te];ie===void 0&&(ie={type:void 0,texture:void 0},me[te]=ie),(ie.type!==N||ie.texture!==j)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(N,j||Pe[N]),ie.type=N,ie.texture=j)}function Vi(){let N=me[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function kt(){try{n.compressedTexImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function Ot(){try{n.compressedTexImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function oe(){try{n.texSubImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function ln(){try{n.texSubImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function G(){try{n.texImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function ee(){try{n.texImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function Z(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function se(N,j){h[N]!==j&&(n.pixelStorei(N,j),h[N]=j)}function ce(N){K.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function Y(N){he.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function J(N,j){let te=l.get(j);te===void 0&&(te=new WeakMap,l.set(j,te));let ie=te.get(N);ie===void 0&&(ie=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,ie,ie),te.set(N,ie))}function re(N,j,te){let pe=l.get(j).get(N);c[pe]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,te),c[pe]=te)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,me={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,M=null,_=null,y=null,b=null,w=new Me(0,0,0),P=0,R=!1,F=null,D=null,I=null,k=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:je,bindFramebuffer:sn,getBoundFramebuffer:ke,drawBuffers:mt,useProgram:Ft,setBlending:Kt,setMaterial:zi,setFlipSided:Ut,setCullFace:rs,setLineWidth:Rn,setPolygonOffset:wi,setScissorTest:Hi,activeTexture:Gi,bindTexture:O,unbindTexture:Vi,compressedTexImage2D:kt,compressedTexImage3D:Ot,texImage2D:G,texImage3D:ee,pixelStorei:se,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:re,texStorage2D:C,texStorage3D:E,texSubImage2D:oe,texSubImage3D:ln,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ke,scissor:ce,viewport:Y,reset:we}}function vP(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):xc("canvas")}function v(C,E,G){let ee=1,Z=Ke(C);if((Z.width>G||Z.height>G)&&(ee=G/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(ee*Z.width),ce=Math.floor(ee*Z.height);f===void 0&&(f=g(se,ce));let Y=E?g(se,ce):f;return Y.width=se,Y.height=ce,Y.getContext("2d").drawImage(C,0,0,se,ce),Ce("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+ce+")."),Y}else return"data"in C&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function S(C){return C.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,E,G,ee,Z,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ce;ee&&(ce=e.get("EXT_texture_norm16"),ce||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),G===n.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),G===n.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),G===n.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let J=se?Yl:$e.getTransfer(Z);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=J===pt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),G===n.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,E){let G;return C?E===null||E===ps||E===io?G=n.DEPTH24_STENCIL8:E===wn?G=n.DEPTH32F_STENCIL8:E===Bc&&(G=n.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ps||E===io?G=n.DEPTH_COMPONENT24:E===wn?G=n.DEPTH_COMPONENT32F:E===Bc&&(G=n.DEPTH_COMPONENT16),G}function w(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==ft&&C.minFilter!==Bt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),x.register(C,E,E)}function R(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function F(C){I(C.target)}function D(C){k(C.target)}function I(C){C.removeEventListener("dispose",F),R(C),B(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function k(C){C.removeEventListener("dispose",D),R(C),$(C)}function z(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):I(E))}p.clear(),h.clear()}function B(C){let E=i.get(C);if(E.__webglInit===void 0)return;let G=C.source,ee=d.get(G);if(ee){let Z=ee[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(C),Object.keys(ee).length===0&&d.delete(G)}i.remove(C)}function H(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let G=C.source,ee=d.get(G);delete ee[E.__cacheKey],a.memory.textures--}function $(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&I(G),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let se=0;se<E.__webglFramebuffer[Z].length;se++)n.deleteFramebuffer(E.__webglFramebuffer[Z][se]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=C.textures;for(let Z=0,se=ee.length;Z<se;Z++){let ce=i.get(ee[Z]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(ee[Z])}i.remove(C)}let q=0;function Q(){q=0}function me(){return q}function ae(C){q=C}function Te(){let C=q;return C>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function K(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function he(C,E){let G=i.get(C);if(C.isVideoTexture&&ln(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ee=C.image;if(ee===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function fe(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Kt(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Pe(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Kt(G,C,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function de(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){zi(G,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let je={[Ts]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},sn={[ft]:n.NEAREST,[Oc]:n.NEAREST_MIPMAP_NEAREST,[yu]:n.NEAREST_MIPMAP_LINEAR,[Bt]:n.LINEAR,[dd]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},ke={[e1]:n.NEVER,[T0]:n.ALWAYS,[t1]:n.LESS,[S0]:n.LEQUAL,[n1]:n.EQUAL,[E0]:n.GEQUAL,[i1]:n.GREATER,[s1]:n.NOTEQUAL};function mt(C,E){let G=E.magFilter,ee=E.minFilter;if(E.type===wn&&E.format!==As&&E.format!==Us&&e.has("OES_texture_float_linear")===!1&&((G!==ft||ee!==ft&&ee!==Oc)&&Ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ft,ee=ee!==ft&&ee!==Bt&&E.mipmaps.length>0?Oc:ft),n.texParameteri(C,n.TEXTURE_WRAP_S,je[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,je[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,je[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,sn[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,sn[ee]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ft||E.minFilter!==yu&&E.minFilter!==Yi||E.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ft(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",F),P(E));let ee=E.source,Z=d.get(ee);Z===void 0&&(Z={},d.set(ee,Z));let se=K(E);if(se!==C.__cacheKey){Z[se]===void 0&&(Z[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Z[se].usedTimes++;let ce=Z[C.__cacheKey];ce!==void 0&&(Z[C.__cacheKey].usedTimes--,ce.usedTimes===0&&H(E)),C.__cacheKey=se,C.__webglTexture=Z[se].texture}return G}function rt(C,E,G){return Math.floor(Math.floor(C/G)/E)}function An(C,E,G,ee){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,ee,E.data);else{se.sort((we,N)=>we.start-N.start);let ce=0;for(let we=1;we<se.length;we++){let N=se[ce],j=se[we],te=N.start+N.count,ie=rt(j.start,E.width,4),pe=rt(N.start,E.width,4);j.start<=te+1&&ie===pe&&rt(j.start+j.count-1,E.width,4)===ie?N.count=Math.max(N.count,j.start+j.count-N.start):(++ce,se[ce]=j)}se.length=ce+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let we=0,N=se.length;we<N;we++){let j=se[we],te=Math.floor(j.start/4),ie=Math.ceil(j.count/4),pe=te%E.width,ge=Math.floor(te/E.width),Be=ie,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,pe,ge,Be,ne,G,ee,E.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function Kt(C,E,G){let ee=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=n.TEXTURE_3D);let Z=Ft(C,E),se=E.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+G);let ce=i.get(se);if(se.version!==ce.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ne=$e.getPrimaries($e.workingColorSpace),Ye=E.colorSpace===Ar?null:$e.getPrimaries(E.colorSpace),Re=E.colorSpace===Ar||ne===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let J=v(E.image,!1,s.maxTextureSize);J=Oe(E,J);let re=r.convert(E.format,E.colorSpace),we=r.convert(E.type),N=y(E.internalFormat,re,we,E.normalized,E.colorSpace,E.isVideoTexture);mt(ee,E);let j,te=E.mipmaps,ie=E.isVideoTexture!==!0,pe=ce.__version===void 0||Z===!0,ge=se.dataReady,Be=w(E,J);if(E.isDepthTexture)N=b(E.format===Us,E.type),pe&&(ie?t.texStorage2D(n.TEXTURE_2D,1,N,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,N,J.width,J.height,0,re,we,null));else if(E.isDataTexture)if(te.length>0){ie&&pe&&t.texStorage2D(n.TEXTURE_2D,Be,N,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)j=te[ne],ie?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,j.width,j.height,re,we,j.data):t.texImage2D(n.TEXTURE_2D,ne,N,j.width,j.height,0,re,we,j.data);E.generateMipmaps=!1}else ie?(pe&&t.texStorage2D(n.TEXTURE_2D,Be,N,J.width,J.height),ge&&An(E,J,re,we)):t.texImage2D(n.TEXTURE_2D,0,N,J.width,J.height,0,re,we,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,N,te[0].width,te[0].height,J.depth);for(let ne=0,Ye=te.length;ne<Ye;ne++)if(j=te[ne],E.format!==Hn)if(re!==null)if(ie){if(ge)if(E.layerUpdates.size>0){let Re=N0(j.width,j.height,E.format,E.type);for(let be of E.layerUpdates){let Je=j.data.subarray(be*Re/j.data.BYTES_PER_ELEMENT,(be+1)*Re/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,be,j.width,j.height,1,re,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,J.depth,re,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,N,j.width,j.height,J.depth,0,j.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,J.depth,re,we,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,N,j.width,j.height,J.depth,0,re,we,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&pe&&t.texStorage2D(n.TEXTURE_2D,Be,N,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)j=te[ne],E.format!==Hn?re!==null?ie?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,j.width,j.height,re,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,N,j.width,j.height,0,j.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,j.width,j.height,re,we,j.data):t.texImage2D(n.TEXTURE_2D,ne,N,j.width,j.height,0,re,we,j.data)}else if(E.isDataArrayTexture)if(ie){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,N,J.width,J.height,J.depth),ge)if(E.layerUpdates.size>0){let ne=N0(J.width,J.height,E.format,E.type);for(let Ye of E.layerUpdates){let Re=J.data.subarray(Ye*ne/J.data.BYTES_PER_ELEMENT,(Ye+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,J.width,J.height,1,re,we,Re)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,re,we,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,J.width,J.height,J.depth,0,re,we,J.data);else if(E.isData3DTexture)ie?(pe&&t.texStorage3D(n.TEXTURE_3D,Be,N,J.width,J.height,J.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,re,we,J.data)):t.texImage3D(n.TEXTURE_3D,0,N,J.width,J.height,J.depth,0,re,we,J.data);else if(E.isFramebufferTexture){if(pe)if(ie)t.texStorage2D(n.TEXTURE_2D,Be,N,J.width,J.height);else{let ne=J.width,Ye=J.height;for(let Re=0;Re<Be;Re++)t.texImage2D(n.TEXTURE_2D,Re,N,ne,Ye,0,re,we,null),ne>>=1,Ye>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),h.add(E),ne.onpaint=Je=>{let rn=Je.changedElements;for(let as of h)rn.includes(as.image)&&(as.needsUpdate=!0)},ne.requestPaint();return}let Ye;try{Ye=ne.getElementImageDefaultSize(J)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ne.requestPaint();return}let Re=Math.ceil(Ye.width),be=Math.ceil(Ye.height);if(Re===0||be===0)return;(pe||C.__width!==Re||C.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,be,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Re,C.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Re,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&pe){let ne=Ke(te[0]);t.texStorage2D(n.TEXTURE_2D,Be,N,ne.width,ne.height)}for(let ne=0,Ye=te.length;ne<Ye;ne++)j=te[ne],ie?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re,we,j):t.texImage2D(n.TEXTURE_2D,ne,N,re,we,j);E.generateMipmaps=!1}else if(ie){if(pe){let ne=Ke(J);t.texStorage2D(n.TEXTURE_2D,Be,N,ne.width,ne.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,we,J)}else t.texImage2D(n.TEXTURE_2D,0,N,re,we,J);S(E)&&E.mipmapsAutoUpdate===!0&&M(ee),ce.__version=se.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function zi(C,E,G){if(E.image.length!==6)return;let ee=Ft(C,E),Z=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let se=i.get(Z);if(Z.version!==se.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let ce=$e.getPrimaries($e.workingColorSpace),Y=E.colorSpace===Ar?null:$e.getPrimaries(E.colorSpace),J=E.colorSpace===Ar||ce===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let re=E.isCompressedTexture||E.image[0].isCompressedTexture,we=E.image[0]&&E.image[0].isDataTexture,N=[];for(let be=0;be<6;be++)!re&&!we?N[be]=v(E.image[be],!0,s.maxCubemapSize):N[be]=we?E.image[be].image:E.image[be],N[be]=Oe(E,N[be]);let j=N[0],te=r.convert(E.format,E.colorSpace),ie=r.convert(E.type),pe=y(E.internalFormat,te,ie,E.normalized,E.colorSpace),ge=E.isVideoTexture!==!0,Be=se.__version===void 0||ee===!0,ne=Z.dataReady,Ye=w(E,j);mt(n.TEXTURE_CUBE_MAP,E);let Re;if(E.isDepthTexture){if(pe=b(E.format===Us,E.type),Be)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,j.width,j.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,j.width,j.height,0,te,ie,null)}else if(re){ge&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,pe,j.width,j.height);for(let be=0;be<6;be++){Re=N[be].mipmaps;for(let Je=0;Je<Re.length;Je++){let rn=Re[Je];E.format!==Hn?te!==null?ge?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,rn.width,rn.height,te,rn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,pe,rn.width,rn.height,0,rn.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,rn.width,rn.height,te,ie,rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,pe,rn.width,rn.height,0,te,ie,rn.data)}}}else{if(Re=E.mipmaps,ge&&Be){Re.length>0&&Ye++;let be=Ke(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,pe,be.width,be.height)}for(let be=0;be<6;be++)if(we){ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,N[be].width,N[be].height,te,ie,N[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,N[be].width,N[be].height,0,te,ie,N[be].data);for(let Je=0;Je<Re.length;Je++){let as=Re[Je].image[be].image;ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,as.width,as.height,te,ie,as.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,pe,as.width,as.height,0,te,ie,as.data)}}else{ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te,ie,N[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,te,ie,N[be]);for(let Je=0;Je<Re.length;Je++){let rn=Re[Je];ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,te,ie,rn.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,pe,te,ie,rn.image[be])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),se.__version=Z.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ut(C,E,G,ee,Z,se){let ce=r.convert(G.format,G.colorSpace),Y=r.convert(G.type),J=y(G.internalFormat,ce,Y,G.normalized,G.colorSpace),re=i.get(E),we=i.get(G);if(we.__renderTarget=E,!re.__hasExternalTextures){let N=Math.max(1,E.width>>se),j=Math.max(1,E.height>>se);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,J,N,j,E.depth,0,ce,Y,null):t.texImage2D(Z,se,J,N,j,0,ce,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Z,we.__webglTexture,0,Ot(E)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,Z,we.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rs(C,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let ee=E.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,se=b(E.stencilBuffer,Z),ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(E),se,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(E),se,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,se,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,C)}else{let ee=E.textures;for(let Z=0;Z<ee.length;Z++){let se=ee[Z],ce=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),J=y(se.internalFormat,ce,Y,se.normalized,se.colorSpace);oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(E),J,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(E),J,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,J,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rn(C,E,G){let ee=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(E.depthTexture);Z.__renderTarget=E;let se=ee?E.depthTexture.image[0]:E.depthTexture.image;(!Z.__webglTexture||se.width!==E.width||se.height!==E.height)&&(se.width=E.width,se.height=E.height,E.depthTexture.needsUpdate=!0),ee?de(E.depthTexture,0):he(E.depthTexture,0);let ce=Z.__webglTexture,Y=Ot(E),J=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,re=E.depthTexture.format===Us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===As)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,J,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,J,ce,0);else if(E.depthTexture.format===Us)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,J,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,J,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wi(C){let E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=ee}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ee=0;ee<6;ee++)Rn(E.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?Rn(E.__webglFramebuffer[0],C,0):Rn(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=n.createRenderbuffer(),rs(E.__webglDepthbuffer[ee],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),rs(E.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Hi(C,E,G){let ee=i.get(C);E!==void 0&&Ut(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&wi(C)}function Gi(C){let E=C.texture,G=i.get(C),ee=i.get(E);C.addEventListener("dispose",D),P(C);let Z=C.textures,se=C.isWebGLCubeRenderTarget===!0,ce=Z.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=E.version,a.memory.textures++),se){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[Y][J]=n.createFramebuffer()}else G.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)G.__webglFramebuffer[Y]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Y=0,J=Z.length;Y<J;Y++){let re=i.get(Z[Y]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];G.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let re=r.convert(J.format,J.colorSpace),we=r.convert(J.type),N=y(J.internalFormat,re,we,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),j=Ot(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),rs(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),mt(n.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Ut(G.__webglFramebuffer[Y][J],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Ut(G.__webglFramebuffer[Y],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,J=Z.length;Y<J;Y++){let re=Z[Y],we=i.get(re),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,we.__webglTexture),mt(N,re),Ut(G.__webglFramebuffer,C,re,n.COLOR_ATTACHMENT0+Y,N,0),S(re)&&M(N)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),mt(Y,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Ut(G.__webglFramebuffer[J],C,E,n.COLOR_ATTACHMENT0,Y,J);else Ut(G.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,Y,0);S(E)?M(Y):E.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&wi(C)}function O(C){let E=C.textures;for(let G=0,ee=E.length;G<ee;G++){let Z=E[G];if(S(Z)&&Z.mipmapsAutoUpdate===!0){let se=_(C),ce=i.get(Z).__webglTexture;t.bindTexture(se,ce),M(se),t.unbindTexture()}}}let Vi=[];function kt(C){if(C.samples>0){if(oe(C)===!1){let E=C.textures,G=C.width,ee=C.height,Z=n.COLOR_BUFFER_BIT,se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(C),Y=E.length>1;if(Y)for(let re=0;re<E.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let re=0;re<E.length;re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);let we=i.get(E[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,we,0)}n.blitFramebuffer(0,0,G,ee,0,0,G,ee,Z,n.NEAREST),c===!0&&(Vi.length=0,Vi.push(n.COLOR_ATTACHMENT0+re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Vi.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<E.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);let we=i.get(E[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,we,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ot(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ln(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Oe(C,E){let G=C.colorSpace,ee=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Jn&&G!==Ar&&($e.getTransfer(G)===pt?(ee!==Hn||Z!==fi)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",G)),E}function Ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Te,this.resetTextureUnits=Q,this.getTextureUnits=me,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=fe,this.setTexture3D=Pe,this.setTextureCube=de,this.rebindTextures=Hi,this.setupRenderTarget=Gi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=wi,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=oe,this.dispose=z}function yP(n,e){function t(i,s=Ar){let r,a=$e.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===md)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===v0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===y0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===b0)return n.BYTE;if(i===x0)return n.SHORT;if(i===Bc)return n.UNSIGNED_SHORT;if(i===pd)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===_0)return n.ALPHA;if(i===M0)return n.RGB;if(i===Hn)return n.RGBA;if(i===As)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===bd)return n.RED;if(i===xd)return n.RED_INTEGER;if(i===la)return n.RG;if(i===vd)return n.RG_INTEGER;if(i===yd)return n.RGBA_INTEGER;if(i===_u||i===Mu||i===wu||i===Su)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_u)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Su)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_u)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Su)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_d||i===Md||i===wd||i===Sd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_d)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Md)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ed||i===Td||i===Ad||i===Rd||i===Cd||i===Eu||i===Pd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ed||i===Td)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ad)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rd)return r.COMPRESSED_R11_EAC;if(i===Cd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eu)return r.COMPRESSED_RG11_EAC;if(i===Pd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Id||i===Ld||i===Dd||i===Nd||i===Fd||i===Ud||i===kd||i===Od||i===Bd||i===zd||i===Hd||i===Gd||i===Vd||i===Wd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Id)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ld)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ud)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Od)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qd||i===Xd||i===Kd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qd)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jd||i===Yd||i===Tu||i===Jd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var _P=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MP=`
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

}`,W0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dt({vertexShader:_P,fragmentShader:MP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},q0=class extends Rs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new W0,g={},v=t.getContextAttributes(),S=null,M=null,_=[],y=[],b=new xe,w=null,P=null,R=new Yt;R.viewport=new Ve;let F=new Yt;F.viewport=new Ve;let D=[R,F],I=new fd,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=_[K];return he===void 0&&(he=new _c,_[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=_[K];return he===void 0&&(he=new _c,_[K]=he),he.getGripSpace()},this.getHand=function(K){let he=_[K];return he===void 0&&(he=new _c,_[K]=he),he.getHandSpace()};function B(K){let he=y.indexOf(K.inputSource);if(he===-1)return;let fe=_[he];fe!==void 0&&(fe.update(K.inputSource,K.frame,l||a),fe.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let K=0;K<_.length;K++){let he=y[K];he!==null&&(y[K]=null,_[K].disconnect(he))}k=null,z=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(S),d=null,f=null,h=null,s=null,M=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Pe=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?Us:As,Pe=v.stencil?io:ps);let je={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ht(f.textureWidth,f.textureHeight,{format:Hn,type:fi,depthTexture:new xr(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ht(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(K){for(let he=0;he<K.removed.length;he++){let fe=K.removed[he],Pe=y.indexOf(fe);Pe>=0&&(y[Pe]=null,_[Pe].disconnect(fe))}for(let he=0;he<K.added.length;he++){let fe=K.added[he],Pe=y.indexOf(fe);if(Pe===-1){for(let je=0;je<_.length;je++)if(je>=y.length){y.push(fe),Pe=je;break}else if(y[je]===null){y[je]=fe,Pe=je;break}if(Pe===-1)break}let de=_[Pe];de&&de.connect(fe)}}function q(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let he=K.near,fe=K.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),I.near=F.near=R.near=he,I.far=F.far=R.far=fe,(k!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,z=I.far),I.layers.mask=K.layers.mask|6,R.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Pe=K.parent,de=I.cameras;q(I,Pe);for(let je=0;je<de.length;je++)q(de[je],Pe);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,I,Pe)};function Q(K,he,fe){fe===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(fe.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let me=null;function ae(K,he){if(u=he.getViewerPose(l||a),p=he,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Pe=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,Pe=!0);for(let ke=0;ke<fe.length;ke++){let mt=fe[ke],Ft=null;if(d!==null)Ft=d.getViewport(mt);else{let An=h.getViewSubImage(f,mt);Ft=An.viewport,ke===0&&(e.setRenderTargetTextures(M,An.colorTexture,An.depthStencilTexture),e.setRenderTarget(M))}let rt=D[ke];rt===void 0&&(rt=new Yt,rt.layers.enable(ke),rt.viewport=new Ve,D[ke]=rt),rt.matrix.fromArray(mt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(mt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),ke===0&&(I.matrix.copy(rt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pe===!0&&I.cameras.push(rt)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let ke=h.getDepthInformation(fe[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let ke=0;ke<fe.length;ke++){let mt=fe[ke].camera;if(mt){let Ft=g[mt];Ft||(Ft=new su,g[mt]=Ft);let rt=h.getCameraImage(mt);Ft.sourceTexture=rt}}}}for(let fe=0;fe<_.length;fe++){let Pe=y[fe],de=_[fe];Pe!==null&&de!==void 0&&de.update(Pe,he,l||a)}me&&me(K,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),p=null}let Te=new N1;Te.setAnimationLoop(ae),this.setAnimationLoop=function(K){me=K},this.dispose=function(){}}},wP=new Ie,W1=new qe;W1.set(-1,0,0,0,1,0,0,0,1);function SP(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,I0(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(wP.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(W1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function EP(n,e,t,i){let s={},r={};function a(v,S){let M=S.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(p(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",m));let _=S.program;i.updateUBOMapping(v,_);let y=e.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function c(v){let S=n.createBuffer(),M=v.__size,_=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,_),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],M=v.uniforms,_=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,b=M.length;y<b;y++){let w=M[y];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)u(w[P],y,P,_);else u(w,y,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,M,_){if(f(v,S,M,_)===!0){let y=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let P=0;P<b.length;P++){let R=b[P],F=x(R,!0);h(R,v.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function h(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,_){let y=v.value,b=S+"_"+M;if(Array.isArray(y)){_[b]===void 0&&(_[b]=[]);let w=_[b],P=!1;for(let R=0;R<y.length;R++)d(y[R],w,R)===!0&&(P=!0);return P}return d(y,_,b)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let _=S[M];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,_=16;for(let b=0,w=S.length;b<w;b++){let P=Array.isArray(S[b])?S[b]:[S[b]];for(let R=0,F=P.length;R<F;R++){let D=P[R],I=Array.isArray(D.value)?D.value:[D.value],k=Array.isArray(S[b])||Array.isArray(D.value),z=M;for(let H=0,$=I.length;H<$;H++){let q=I[H],Q=x(q,k),me=M%_,ae=me%Q.boundary,Te=me+ae;M+=ae,Te!==0&&_-Te<Q.storage&&(M+=_-Te),H===0&&(z=M),M+=Q.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((M-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let y=M%_;return y>0&&(M+=_-y),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var TP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Os=null;function AP(){return Os===null&&(Os=new Is(TP,16,16,la,Sn),Os.name="DFG_LUT",Os.minFilter=Bt,Os.magFilter=Bt,Os.wrapS=qi,Os.wrapT=qi,Os.generateMipmaps=!1,Os.needsUpdate=!0),Os}var rp=class{constructor(e={}){let{canvas:t=r1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=fi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([yd,vd,xd]),g=new Set([fi,ps,Bc,io,md,gd]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,y=null,b=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,D=null,I=null,k=null,z=null;this._outputColorSpace=xt;let B=0,H=0,$=null,q=-1,Q=null,me=new Ve,ae=new Ve,Te=null,K=new Me(0),he=0,fe=t.width,Pe=t.height,de=1,je=null,sn=null,ke=new Ve(0,0,fe,Pe),mt=new Ve(0,0,fe,Pe),Ft=!1,rt=new Ls,An=new Qf,Kt=!1,zi=!1,Ut=new Ie,rs=new L,Rn=new Ve,wi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Hi=!1;function Gi(){return $===null?de:1}let O=i;function Vi(A,U){return t.getContext(A,U)}let kt,Ot,oe,ln,Oe,Ke,C,E,G,ee,Z,se,ce,Y,J,re,we,N,j,te,ie,pe,ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let U="webgl2";if(O=Vi(U,A),O===null)throw Vi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Fe("WebGLRenderer: "+A.message),A}function Be(){kt=new O3(O),kt.init(),ie=new yP(O,kt),Ot=new A3(O,kt,e,ie),oe=new xP(O,kt),Ot.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),I=O.createFramebuffer(),k=O.createFramebuffer(),z=O.createFramebuffer(),ln=new H3(O),Oe=new sP,Ke=new vP(O,kt,oe,Oe,Ot,ie,ln),C=new k3(R),E=new zA(O),pe=new E3(O,E),G=new B3(O,E,ln,pe),ee=new V3(O,G,E,pe,ln),N=new G3(O,Ot,Ke),J=new R3(Oe),Z=new iP(R,C,kt,Ot,pe,J),se=new SP(R,Oe),ce=new aP,Y=new fP(kt),we=new S3(R,C,oe,ee,p,c),re=new bP(R,ee,Ot),ge=new EP(O,ln,Ot,oe),j=new T3(O,kt,ln),te=new z3(O,kt,ln),ln.programs=Z.programs,R.capabilities=Ot,R.extensions=kt,R.properties=Oe,R.renderLists=ce,R.shadowMap=re,R.state=oe,R.info=ln}x!==fi&&(P=new q3(x,t.width,t.height,o,s,r));let ne=new q0(R,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A===void 0||A===de||(de=A,this.setSize(fe,Pe,!1))},this.getSize=function(A){return A.set(fe,Pe)},this.setSize=function(A,U,X=!0){if(ne.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=A,Pe=U,t.width=Math.floor(A*de),t.height=Math.floor(U*de),X===!0&&(t.style.width=A+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(fe*de,Pe*de).floor()},this.setDrawingBufferSize=function(A,U,X){fe=A,Pe=U,de=X,t.width=Math.floor(A*X),t.height=Math.floor(U*X),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===fi){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy(ke)},this.setViewport=function(A,U,X,V){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,U,X,V),oe.viewport(me.copy(ke).multiplyScalar(Gi()).round())},this.getScissor=function(A){return A.copy(mt)},this.setScissor=function(A,U,X,V){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,U,X,V),oe.scissor(ae.copy(mt).multiplyScalar(Gi()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(A){oe.setScissorTest(Ft=A)},this.setOpaqueSort=function(A){je=A},this.setTransparentSort=function(A){sn=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,X=!0){let V=0;if(A){let W=!1;if($!==null){let le=$.texture.format;W=m.has(le)}if(W){let le=$.texture.type,Se=g.has(le),ue=we.getClearColor(),ye=we.getClearAlpha(),De=ue.r,He=ue.g,at=ue.b;Se?(v[0]=De,v[1]=He,v[2]=at,v[3]=ye,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=De,S[1]=He,S[2]=at,S[3]=ye,O.clearBufferiv(O.COLOR,0,S))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P!==null&&P.dispose(),we.dispose(),ce.dispose(),Y.dispose(),Ke.dispose(),Oe.dispose(),C.dispose(),ee.dispose(),G.dispose(),pe.dispose(),ge.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",E_),ne.removeEventListener("sessionend",T_),Ua.stop()};function Ye(A){A.preventDefault(),Jl("WebGLRenderer: Context Lost."),F=!0}function Re(){Jl("WebGLRenderer: Context Restored."),F=!1;let A=ln.autoReset,U=re.enabled,X=re.autoUpdate,V=re.needsUpdate,W=re.type;Be(),ln.autoReset=A,re.enabled=U,re.autoUpdate=X,re.needsUpdate=V,re.type=W}function be(A){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Je(A){let U=A.target;U.removeEventListener("dispose",Je),rn(U)}function rn(A){as(A),Oe.remove(A)}function as(A){let U=Oe.get(A).programs;U!==void 0&&(U.forEach(function(X){Z.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,X,V,W,le){U===null&&(U=wi);let Se=W.isMesh&&W.matrixWorld.determinantAffine()<0,ue=AT(A,U,X,V,W);oe.setMaterial(V,Se);let ye=X.index,De=1;if(V.wireframe===!0){if(ye=G.getWireframeAttribute(X),ye===void 0)return;De=2}let He=X.drawRange,at=X.attributes.position,Ae=He.start*De,tt=(He.start+He.count)*De;le!==null&&(Ae=Math.max(Ae,le.start*De),tt=Math.min(tt,(le.start+le.count)*De)),ye!==null?(Ae=Math.max(Ae,0),tt=Math.min(tt,ye.count)):at!=null&&(Ae=Math.max(Ae,0),tt=Math.min(tt,at.count));let jt=tt-Ae;if(jt<0||jt===1/0)return;pe.setup(W,V,ue,X,ye);let Rt,wt=j;if(ye!==null&&(Rt=E.get(ye),wt=te,wt.setIndex(Rt)),W.isMesh)V.wireframe===!0?(oe.setLineWidth(V.wireframeLinewidth*Gi()),wt.setMode(O.LINES)):wt.setMode(O.TRIANGLES);else if(W.isLine){let kn=V.linewidth;kn===void 0&&(kn=1),oe.setLineWidth(kn*Gi()),W.isLineSegments?wt.setMode(O.LINES):W.isLineLoop?wt.setMode(O.LINE_LOOP):wt.setMode(O.LINE_STRIP)}else W.isPoints?wt.setMode(O.POINTS):W.isSprite&&wt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let kn=W._multiDrawStarts,Ee=W._multiDrawCounts,jn=W._multiDrawCount,ht=ye?E.get(ye).bytesPerElement:1,ka=Oe.get(V).currentProgram.getUniforms();for(let On=0;On<jn;On++)ka.setValue(O,"_gl_DrawID",On),wt.render(kn[On]/ht,Ee[On])}else if(W.isInstancedMesh)wt.renderInstances(Ae,jt,W.count);else if(X.isInstancedBufferGeometry){let kn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,kn);wt.renderInstances(Ae,jt,Ee)}else wt.render(Ae,jt)};function S_(A,U,X,V){D!==null&&A.isNodeMaterial&&D.setObject(V,A),Kt===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===gt&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,Dl(A,U,V),A.side=ui,A.needsUpdate=!0,Dl(A,U,V),A.side=gt):Dl(A,U,V)}this.compile=function(A,U,X=null){X===null&&(X=A),D!==null&&D.renderStart(A,U,X),y=Y.get(X),y.init(U),w.push(y),X.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),A!==X&&A.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),zi=this.localClippingEnabled,Kt=J.init(this.clippingPlanes,zi),Kt===!0&&J.setGlobalState(this.clippingPlanes,U),D!==null&&re.render(y.state.shadowsArray,X,U);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let le=W.material;if(le)if(Array.isArray(le))for(let Se=0;Se<le.length;Se++){let ue=le[Se];S_(ue,X,U,W),V.add(ue)}else S_(le,X,U,W),V.add(le)}),y=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(A,U,X=null){let V=this.compile(A,U,X);return new Promise(W=>{function le(){if(V.forEach(function(Se){let ye=Oe.get(Se).currentProgram;(ye===void 0||ye.isReady())&&V.delete(Se)}),V.size===0){W(A);return}setTimeout(le,10)}kt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let mg=null;function ET(A){mg&&mg(A)}function E_(){Ua.stop()}function T_(){Ua.start()}let Ua=new N1;Ua.setAnimationLoop(ET),typeof self<"u"&&Ua.setContext(self),this.setAnimationLoop=function(A){mg=A,ne.setAnimationLoop(A),A===null?Ua.stop():Ua.start()},ne.addEventListener("sessionstart",E_),ne.addEventListener("sessionend",T_),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(A,U);let X=ne.enabled===!0&&ne.isPresenting===!0,V=P!==null&&($===null||X)&&P.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,$),y=Y.get(A,w.length),y.init(U),y.state.textureUnits=Ke.getTextureUnits(),w.push(y),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?An.setFromArrayCamera(U):rt.setFromProjectionMatrix(Ut,Xi,U.reversedDepth),zi=this.localClippingEnabled,Kt=J.init(this.clippingPlanes,zi),_=ce.get(A,b.length),_.init(),b.push(_),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Se=R.xr.getDepthSensingMesh();Se!==null&&gg(Se,U,-1/0,R.sortObjects)}gg(A,U,0,R.sortObjects),_.finish(),D!==null&&D.updateLights(y.state.lightsArray),R.sortObjects===!0&&_.sort(je,sn),Hi=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Hi&&we.addToRenderList(_,A),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&J.beginShadows();let W=y.state.shadowsArray;if(re.render(W,A,U),Kt===!0&&J.endShadows(),(V&&P.hasRenderPass())===!1){let Se=_.opaque,ue=_.transmissive;if(y.setupLights(),U.isArrayCamera){let ye=U.cameras;if(ue.length>0)for(let De=0,He=ye.length;De<He;De++){let at=ye[De];R_(Se,ue,A,at)}Hi&&we.render(A);for(let De=0,He=ye.length;De<He;De++){let at=ye[De];A_(_,A,at,at.viewport)}}else ue.length>0&&R_(Se,ue,A,U),Hi&&we.render(A),A_(_,A,U)}$!==null&&H===0&&(Ke.updateMultisampleRenderTarget($),Ke.updateRenderTargetMipmap($)),V&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),pe.resetDefaultState(),q=-1,Q=null,w.pop(),w.length>0?(y=w[w.length-1],Ke.setTextureUnits(y.state.textureUnits),Kt===!0&&J.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?_=b[b.length-1]:_=null,D!==null&&D.renderEnd()};function gg(A,U,X,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Se=U.isArrayCamera?An:rt;if(!A.frustumCulled||A.intersectsFrustum(Se)){V&&Rn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ut);let ue=ee.update(A),ye=A.material;ye.visible&&_.push(A,ue,ye,X,Rn.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Se=U.isArrayCamera?An:rt;if(!A.frustumCulled||A.intersectsFrustum(Se)){let ue=ee.update(A),ye=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rn.copy(A.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Rn.copy(ue.boundingSphere.center)),Rn.applyMatrix4(A.matrixWorld).applyMatrix4(Ut)),Array.isArray(ye)){let De=ue.groups;for(let He=0,at=De.length;He<at;He++){let Ae=De[He],tt=ye[Ae.materialIndex];tt&&tt.visible&&_.push(A,ue,tt,X,Rn.z,Ae,U)}}else ye.visible&&_.push(A,ue,ye,X,Rn.z,null,U)}}}let le=A.children;for(let Se=0,ue=le.length;Se<ue;Se++)gg(le[Se],U,X,V)}function A_(A,U,X,V){let{opaque:W,transmissive:le,transparent:Se}=A;y.setupLightsView(X),Kt===!0&&J.setGlobalState(R.clippingPlanes,X),V&&oe.viewport(me.copy(V)),W.length>0&&rf(W,U,X),le.length>0&&rf(le,U,X),Se.length>0&&rf(Se,U,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function R_(A,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Ae=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new Ht(1,1,{generateMipmaps:!0,type:Ae?Sn:fi,minFilter:Yi,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let le=y.state.transmissionRenderTarget[V.id],Se=V.viewport||me;le.setSize(Se.z*R.transmissionResolutionScale,Se.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),ye=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(le),R.getClearColor(K),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Hi&&we.render(X);let He=R.toneMapping;R.toneMapping=hi;let at=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),Kt===!0&&J.setGlobalState(R.clippingPlanes,V),rf(A,X,V),Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let tt=0,jt=U.length;tt<jt;tt++){let Rt=U[tt],{object:wt,geometry:kn,material:Ee,group:jn}=Rt;if(Ee.side===gt&&wt.layers.test(V.layers)){let ht=Ee.side;Ee.side=hn,Ee.needsUpdate=!0,C_(wt,X,V,kn,Ee,jn),Ee.side=ht,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le))}R.setRenderTarget(ue,ye,De),R.setClearColor(K,he),at!==void 0&&(V.viewport=at),R.toneMapping=He}function rf(A,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,le=A.length;W<le;W++){let Se=A[W],{object:ue,geometry:ye,group:De}=Se,He=Se.material;He.allowOverride===!0&&V!==null&&(He=V),ue.layers.test(X.layers)&&C_(ue,U,X,ye,He,De)}}function C_(A,U,X,V,W,le){D!==null&&W.isNodeMaterial&&D.setObject(A,W),A.onBeforeRender(R,U,X,V,W,le),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,U,X,V,A,le),W.transparent===!0&&W.side===gt&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,R.renderBufferDirect(X,U,V,W,A,le),W.side=ui,W.needsUpdate=!0,R.renderBufferDirect(X,U,V,W,A,le),W.side=gt):R.renderBufferDirect(X,U,V,W,A,le),A.onAfterRender(R,U,X,V,W,le)}function P_(A){let U=0;for(let X of A)X.texture!==null&&U++;return U}function Dl(A,U,X){U.isScene!==!0&&(U=wi);let V=Oe.get(A),W=y.state.lights,le=y.state.shadowsArray,Se=W.state.version,ue=Z.getParameters(A,W.state,le,U,X,y.state.lightProbeGridArray),ye=Z.getProgramCacheKey(ue),De=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,He),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",Je),De=new Map,V.programs=De,V.programVariants=new Map);let at=De.get(ye);if(at!==void 0){if(V.currentProgram===at&&V.lightsStateVersion===Se)return L_(A,ue),at}else ue.uniforms=Z.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,X,ue),A.onBeforeCompile(ue,R),at=Z.acquireProgram(ue,ye),De.set(ye,at),V.uniforms=ue.uniforms;let Ae=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ae.clippingPlanes=J.uniform),L_(A,ue),V.needsLights=CT(A),V.lightsStateVersion=Se,V.needsLights&&(Ae.ambientLightColor.value=W.state.ambient,Ae.sunLights.value=W.state.sun,Ae.sunLightShadows.value=W.state.sunShadow,Ae.directionalLights.value=W.state.directional,Ae.directionalLightShadows.value=W.state.directionalShadow,Ae.spotLights.value=W.state.spot,Ae.spotLightShadows.value=W.state.spotShadow,Ae.rectAreaLights.value=W.state.rectArea,Ae.ltc_1.value=W.state.rectAreaLTC1,Ae.ltc_2.value=W.state.rectAreaLTC2,Ae.pointLights.value=W.state.point,Ae.pointLightShadows.value=W.state.pointShadow,Ae.hemisphereLights.value=W.state.hemi,Ae.sunShadowMatrix.value=W.state.sunShadowMatrix,Ae.sunShadowCascade.value=W.state.sunShadowCascade,Ae.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ae.spotLightMatrix.value=W.state.spotLightMatrix,Ae.spotLightMap.value=W.state.spotLightMap,Ae.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=P_(y.state.lightProbeGridArray),V.currentProgram=at,V.uniformsList=null,at}function TT(A,U,X,V,W){let le=Oe.get(A),Se=le.currentProgram.id+","+V+","+W,ue=le.programVariants.get(Se);return ue===void 0?(ue=Dl(A,U,X),le.programVariants.set(Se,ue)):(le.currentProgram=ue,le.uniformsList=null,le.outputColorSpace=V,le.toneMapping=W),ue}function I_(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Hc.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function L_(A,U){let X=Oe.get(A);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function AT(A,U,X,V,W){U.isScene!==!0&&(U=wi),Ke.resetTextureUnits();let le=U.fog,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,ue=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:$e.workingColorSpace,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=C.get(V.envMap||Se,ye),He=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,jt=!!X.morphAttributes.color,Rt=hi;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Rt=R.toneMapping);let wt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kn=wt!==void 0?wt.length:0,Ee=Oe.get(V),jn=y.state.lights;if(Kt===!0&&(zi===!0||A!==Q)){let It=A===Q&&V.id===q;J.setState(V,A,It)}let ht=!1,ka=!1;V.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==jn.state.version||W.isBatchedMesh&&Ee.batching===!1||!W.isBatchedMesh&&Ee.batching===!0||W.isBatchedMesh&&Ee.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ee.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ee.instancing===!1||!W.isInstancedMesh&&Ee.instancing===!0||W.isSkinnedMesh&&Ee.skinning===!1||!W.isSkinnedMesh&&Ee.skinning===!0||W.isInstancedMesh&&Ee.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ee.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ee.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ee.instancingMorph===!1&&W.morphTexture!==null||Ee.envMap!==De||V.fog===!0&&Ee.fog!==le||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==J.numPlanes||Ee.numIntersection!==J.numIntersection)||Ee.vertexAlphas!==He||Ee.vertexTangents!==at||Ee.morphTargets!==Ae||Ee.morphNormals!==tt||Ee.morphColors!==jt||Ee.morphTargetsCount!==kn||Ee.numLightProbeGrids!==P_(y.state.lightProbeGridArray)?ht=!0:(Ee.outputColorSpace!==ue||Ee.toneMapping!==Rt)&&(ka=!0):(ht=!0,Ee.__version=V.version);let On=Ee.currentProgram;(ht===!0||ka===!0)&&(On=ka===!0?TT(V,U,W,ue,Rt):Dl(V,U,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,On,Ee));let af=!1,Jr=!1,Oa=!1,ct=On.getUniforms(),Mn=Ee.uniforms;if(oe.useProgram(On.program)&&(af=!0,Jr=!0,Oa=!0),V.id!==q&&(q=V.id,Jr=!0),af||Q!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ct.setValue(O,"projectionMatrix",A.projectionMatrix),ct.setValue(O,"viewMatrix",A.matrixWorldInverse);let un=ct.map.cameraPosition;un!==void 0&&un.setValue(O,rs.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&ct.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ct.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,Jr=!0,Oa=!0)}if(Ee.needsLights&&(jn.state.sunShadowMap.length>0&&ct.setValue(O,"sunShadowMap",jn.state.sunShadowMap,Ke),jn.state.directionalShadowMap.length>0&&ct.setValue(O,"directionalShadowMap",jn.state.directionalShadowMap,Ke),jn.state.spotShadowMap.length>0&&ct.setValue(O,"spotShadowMap",jn.state.spotShadowMap,Ke),jn.state.pointShadowMap.length>0&&ct.setValue(O,"pointShadowMap",jn.state.pointShadowMap,Ke)),W.isSkinnedMesh){ct.setOptional(O,W,"bindMatrix"),ct.setOptional(O,W,"bindMatrixInverse");let It=W.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ct.setValue(O,"boneTexture",It.boneTexture,Ke))}W.isBatchedMesh&&(ct.setOptional(O,W,"batchingTexture"),ct.setValue(O,"batchingTexture",W._matricesTexture,Ke),ct.setOptional(O,W,"batchingIdTexture"),ct.setValue(O,"batchingIdTexture",W._indirectTexture,Ke),ct.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ct.setValue(O,"batchingColorTexture",W._colorsTexture,Ke));let os=X.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&N.update(W,X,On),(Jr||Ee.receiveShadow!==W.receiveShadow)&&(Ee.receiveShadow=W.receiveShadow,ct.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Mn.envMapIntensity.value=U.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=AP()),Jr){if(ct.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&RT(Mn,Oa),le&&V.fog===!0&&se.refreshFogUniforms(Mn,le),se.refreshMaterialUniforms(Mn,V,de,Pe,y.state.transmissionRenderTarget[A.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let It=M,un=0;for(let Ms of y.state.lightProbeGridArray)Ms.texture!==null&&(It.textures[un]=Ms.texture,It.min[un]=Ms.boundingBox.min,It.max[un]=Ms.boundingBox.max,It.resolution[un]=Ms.resolution,It.intensity[un]=Ms.intensity,un++);for(let Ms in It)It[Ms].length=un;Mn.probesSH.value=It.textures,Mn.probesMin.value=It.min,Mn.probesMax.value=It.max,Mn.probesResolution.value=It.resolution,Mn.probesIntensity.value=It.intensity}Hc.upload(O,I_(Ee),Mn,Ke)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Hc.upload(O,I_(Ee),Mn,Ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ct.setValue(O,"center",W.center),ct.setValue(O,"modelViewMatrix",W.modelViewMatrix),ct.setValue(O,"normalMatrix",W.normalMatrix),ct.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let It=V.uniformsGroups;for(let un=0,Ms=It.length;un<Ms;un++){let N_=It[un];ge.update(N_,On),ge.bind(N_,On)}}return On}function RT(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function CT(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,U,X){let V=Oe.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=U,Oe.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let X=Oe.get(A);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,X=0){$=A,B=U,H=X;let V=null,W=!1,le=!1;if(A){let ue=Oe.get(A);if(ue.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(O.FRAMEBUFFER,ue.__webglFramebuffer),me.copy(A.viewport),ae.copy(A.scissor),Te=A.scissorTest,oe.viewport(me),oe.scissor(ae),oe.setScissorTest(Te),q=-1;return}else if(ue.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(ue.__hasExternalTextures)Ke.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(ue.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}let ye=A.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(le=!0);let De=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[U])?V=De[U][X]:V=De[U],W=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?V=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[X]:V=De,me.copy(A.viewport),ae.copy(A.scissor),Te=A.scissorTest}else me.copy(ke).multiplyScalar(de).round(),ae.copy(mt).multiplyScalar(de).round(),Te=Ft;if(X!==0&&(V=I),oe.bindFramebuffer(O.FRAMEBUFFER,V)&&oe.drawBuffers(A,V),oe.viewport(me),oe.scissor(ae),oe.setScissorTest(Te),W){let ue=Oe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,X)}else if(le){let ue=U;for(let ye=0;ye<A.textures.length;ye++){let De=Oe.get(A.textures[ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ye,De.__webglTexture,X,ue)}}else if(A!==null&&X!==0){let ue=Oe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,X)}q=-1};function D_(A){let U=Oe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ot.textureFormatReadable(A.format),U.__typeReadable=Ot.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,X,V,W,le,Se,ue=0){if(!(A&&A.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),Array.isArray(ye)&&(ye=ye[0]),ye){let De=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,ye);try{let He=A.textures[ue],at=He.format,Ae=He.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let tt=D_(He);if(tt.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&X>=0&&X<=A.height-W&&O.readPixels(U,X,V,W,ie.convert(at),ie.convert(Ae),le)}finally{oe.bindFramebuffer(O.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,U,X,V,W,le,Se,ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=A.width-V&&X>=0&&X<=A.height-W){let De=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,ye);let He=A.textures[ue],at=He.format,Ae=He.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let tt=D_(He);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,jt),O.bufferData(O.PIXEL_PACK_BUFFER,le.byteLength,O.STREAM_READ),O.readPixels(U,X,V,W,ie.convert(at),ie.convert(Ae),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(O.READ_FRAMEBUFFER,De);let Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await o1(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,jt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,le),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(jt),O.deleteSync(Rt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,X=0){let V=Math.pow(2,-X),W=Math.floor(A.image.width*V),le=Math.floor(A.image.height*V),Se=U!==null?U.x:0,ue=U!==null?U.y:0;Ke.setTexture2D(A,0),oe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Se,ue,W,le),oe.unbindTexture()},this.copyTextureToTexture=function(A,U,X=null,V=null,W=0,le=0){let Se,ue,ye,De,He,at,Ae,tt,jt,Rt=A.isCompressedTexture?A.mipmaps[le]:A.image;if(X!==null)Se=X.max.x-X.min.x,ue=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,He=X.min.y,at=X.isBox3?X.min.z:0;else{let ct=Math.pow(2,-W);Se=Math.floor(A.width*ct),ue=Math.floor(A.height*ct),A.isDataArrayTexture?ye=Rt.depth:A.isData3DTexture?ye=Math.floor(Rt.depth*ct):ye=1,De=0,He=0,at=0}V!==null?(Ae=V.x,tt=V.y,jt=V.z):(Ae=0,tt=0,jt=0);let wt=ie.convert(U.format),kn=ie.convert(U.type),Ee;U.isData3DTexture?(Ke.setTexture3D(U,0),Ee=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ke.setTexture2DArray(U,0),Ee=O.TEXTURE_2D_ARRAY):(Ke.setTexture2D(U,0),Ee=O.TEXTURE_2D),oe.activeTexture(O.TEXTURE0),oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let jn=oe.getParameter(O.UNPACK_ROW_LENGTH),ht=oe.getParameter(O.UNPACK_IMAGE_HEIGHT),ka=oe.getParameter(O.UNPACK_SKIP_PIXELS),On=oe.getParameter(O.UNPACK_SKIP_ROWS),af=oe.getParameter(O.UNPACK_SKIP_IMAGES);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,De),oe.pixelStorei(O.UNPACK_SKIP_ROWS,He),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,at);let Jr=A.isDataArrayTexture||A.isData3DTexture,Oa=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ct=Oe.get(A),Mn=Oe.get(U),os=Oe.get(ct.__renderTarget),It=Oe.get(Mn.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,os.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let un=0;un<ye;un++)Jr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,W,at+un),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,le,jt+un)),O.blitFramebuffer(De,He,De+Se,He+ue,Ae,tt,Ae+Se,tt+ue,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Oe.has(A)){let ct=Oe.get(A),Mn=Oe.get(U);oe.bindFramebuffer(O.READ_FRAMEBUFFER,k),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let os=0;os<ye;os++)Jr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.__webglTexture,W,at+os):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,W),Oa?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mn.__webglTexture,le,jt+os):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mn.__webglTexture,le),W!==0?O.blitFramebuffer(De,He,De+Se,He+ue,Ae,tt,Ae+Se,tt+ue,O.COLOR_BUFFER_BIT,O.NEAREST):Oa?O.copyTexSubImage3D(Ee,le,Ae,tt,jt+os,De,He,Se,ue):O.copyTexSubImage2D(Ee,le,Ae,tt,De,He,Se,ue);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Oa?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ee,le,Ae,tt,jt,Se,ue,ye,wt,kn,Rt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,le,Ae,tt,jt,Rt.width,Rt.height,ye,wt,Rt.data):O.texSubImage3D(Ee,le,Ae,tt,jt,Se,ue,ye,wt,kn,Rt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,le,Ae,tt,Se,ue,wt,kn,Rt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,le,Ae,tt,Rt.width,Rt.height,wt,Rt.data):O.texSubImage2D(O.TEXTURE_2D,le,Ae,tt,Se,ue,wt,kn,Rt);oe.pixelStorei(O.UNPACK_ROW_LENGTH,jn),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ht),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,ka),oe.pixelStorei(O.UNPACK_SKIP_ROWS,On),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,af),le===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ee),oe.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){B=0,H=0,$=null,oe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var RP=new Float64Array(1),XU=new Int32Array(RP.buffer);function X0(n,e){if(e===w0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===zc||e===Au){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===zc)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function q1(n){let e=new Map,t=new Map,i=n.clone();return X1(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function X1(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)X1(n.children[i],e.children[i],t)}var cp=class extends Fs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Q0(t)}),this.register(function(t){return new eb(t)}),this.register(function(t){return new tb(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new hb(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new ib(t)}),this.register(function(t){return new sb(t)}),this.register(function(t){return new rb(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new ob(t)}),this.register(function(t){return new nb(t)}),this.register(function(t){return new lb(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new lp(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lp(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new db(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=wr.extractUrlBase(e);a=wr.resolveURL(l,this.path)}else a=wr.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Pc(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$1){try{a[Ze.KHR_BINARY_GLTF]=new pb(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new _b(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ze.KHR_MATERIALS_UNLIT:a[h]=new $0;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[h]=new mb(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[h]=new gb;break;case Ze.KHR_MESH_QUANTIZATION:a[h]=new bb;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function CP(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Vt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},J0=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Me(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Jn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ds(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new fu(u),l.distance=h;break;case"spot":l=new hu(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),zs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},$0=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,i){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Jn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(s)}},Z0=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Q0=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(r,r)}return Promise.all(s)}},eb=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},tb=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},nb=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},ib=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Jn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,xt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},sb=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},rb=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],Jn),Promise.all(s)}},ab=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ob=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],Jn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,xt)),Promise.all(s)}},cb=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},lb=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},ub=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hb=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},fb=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},lp=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},db=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==$i.TRIANGLES&&l.mode!==$i.TRIANGLE_STRIP&&l.mode!==$i.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let p of h){let x=new Ie,m=new L,g=new on,v=new L(1,1,1),S=new Ja(p.geometry,p.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),S.setMatrixAt(_,x.compose(m,g,v));let M=null;for(let _ in c)if(_==="_COLOR_0"){let y=c[_];S.instanceColor=new ji(y.array,y.itemSize,y.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(M===null){let b=S.geometry;M=new dt,M.name=b.name;for(let w in b.attributes)M.setAttribute(w,b.attributes[w]);for(let w in b.morphAttributes)M.morphAttributes[w]=b.morphAttributes[w];b.index!==null&&M.setIndex(b.index),M.morphTargetsRelative=b.morphTargetsRelative;for(let w of b.groups)M.addGroup(w.start,w.count,w.materialIndex);b.boundingBox!==null&&(M.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(M.boundingSphere=b.boundingSphere.clone()),M.drawRange.start=b.drawRange.start,M.drawRange.count=b.drawRange.count,M.userData=Object.assign({},b.userData),S.geometry=M}let y=c[_];M.setAttribute(_,new ji(y.array,y.itemSize,y.normalized))}Gt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},$1="glTF",Nu=12,K1={JSON:1313821514,BIN:5130562},pb=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Nu),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Nu,r=new DataView(e,Nu),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===K1.JSON){let l=new Uint8Array(e,Nu+a,o);this.content=i.decode(l)}else if(c===K1.BIN){let l=Nu+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mb=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=vb[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=vb[u]||u.toLowerCase();if(a[u]!==void 0){let f=i.accessors[e.attributes[u]],d=qc[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}h(d)},o,l,Jn,f)})})}},gb=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bb=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},up=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,p=e*l,x=p-l,m=-2*d+3*f,g=d-f,v=1-m,S=g-f+h;for(let M=0;M!==o;M++){let _=a[x+M+o],y=a[x+M+c]*u,b=a[p+M+o],w=a[p+M]*u;r[M]=v*_+S*y+m*b+g*w}return r}},PP=new on,xb=class extends up{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return PP.fromArray(r).normalize().toArray(r),r}},$i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qc={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},j1={9728:ft,9729:Bt,9984:Oc,9985:dd,9986:yu,9987:Yi},Y1={33071:qi,33648:gc,10497:Ts},K0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vb={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ua={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},IP={CUBICSPLINE:void 0,LINEAR:qa,STEP:Wa},j0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function LP(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Pn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),n.DefaultMaterial}function ro(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function zs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function DP(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function NP(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function FP(n){let e,t=n.extensions&&n.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Y0(t.attributes):e=n.indices+":"+Y0(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Y0(n.targets[i]);return e}function Y0(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function yb(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function UP(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var kP=new Ie,_b=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new CP,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new lu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new du(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pc(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return ro(r,o,s),zs(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(wr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=K0[s.type],o=qc[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new nt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=K0[s.type],l=qc[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==h){let g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(v);S||(x=new l(o,g*d,s.count*d/u),S=new Ka(x,d/u),t.cache.add(v,S)),m=new sa(S,c,f%d/u,p)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),m=new nt(x,c,p);if(s.sparse!==void 0){let g=K0.SCALAR,v=qc[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,_=new v(a[1],S,s.sparse.count*g),y=new l(a[2],M,s.sparse.count*c);o!==null&&(m=new nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,w=_.length;b<w;b++){let P=_[b];if(m.setX(P,y[b*c]),c>=2&&m.setY(P,y[b*c+1]),c>=3&&m.setZ(P,y[b*c+2]),c>=4&&m.setW(P,y[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=j1[f.magFilter]||Bt,u.minFilter=j1[f.minFilter]||Yi,u.wrapS=Y1[f.wrapS]||Ts,u.wrapT=Y1[f.wrapT]||Ts,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ft&&u.minFilter!==Bt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new zt(m);g.needsUpdate=!0,d(g)}),t.load(wr.resolveURL(f,r.path),x,void 0,p)})})}let h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),zs(f,a),f.userData.mimeType=a.mimeType||UP(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Tc,$n.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Ec,$n.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Pn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ze.KHR_MATERIALS_UNLIT]){let h=s[Ze.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Jn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,xt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=gt);let u=r.alphaMode||j0.OPAQUE;if(u===j0.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===j0.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==tn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==tn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==tn){let h=r.emissiveFactor;o.emissive=new Me().setRGB(h[0],h[1],h[2],Jn)}return r.emissiveTexture!==void 0&&a!==tn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,xt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),zs(h,r),t.associations.set(h,{materials:e}),r.extensions&&ro(s,h,r),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return J1(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=FP(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=J1(new dt,l,t),l.mode===$i.TRIANGLE_STRIP?f=f.then(d=>X0(d,Au)):l.mode===$i.TRIANGLE_FAN&&(f=f.then(d=>X0(d,zc))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?LP(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=a[d],g,v=l[d];if(m.mode===$i.TRIANGLES||m.mode===$i.TRIANGLE_STRIP||m.mode===$i.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&M?new ja(x,v):new it(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===$i.LINES)g=new eu(x,v);else if(m.mode===$i.LINE_STRIP)g=new $a(x,v);else if(m.mode===$i.LINE_LOOP)g=new tu(x,v);else if(m.mode===$i.POINTS)g=new Ds(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&NP(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),zs(g,r),m.extensions&&ro(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ro(s,h[0],r),h[0];let f=new lt;r.extensions&&ro(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Yt(Qd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new fs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),zs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Ie;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ya(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let S=0,M=f.length;S<M;S++){let _=f[S],y=d[S],b=p[S],w=x[S],P=m[S];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let R=i._createAnimationTracks(_,y,b,w,P);if(R)for(let F=0;F<R.length;F++)g.push(R[F])}let v=new cu(r,void 0,g);return zs(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,kP)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new L().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new ra:l.length>1?u=new lt:l.length===1?u=l[0]:u=new Gt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),zs(u,r),r.extensions&&ro(i,u,r),r.matrix!==void 0){let h=new Ie;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new lt;i.name&&(r.name=s.createUniqueName(i.name)),zs(r,i),i.extensions&&ro(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(q1(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof $n||f instanceof zt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}ua[r.path]===ua.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(ua[r.path]){case ua.weights:u=yr;break;case ua.rotation:u=_r;break;case ua.translation:case ua.scale:u=aa;break;default:i.itemSize===1?u=yr:u=aa;break}let h=s.interpolation!==void 0?IP[s.interpolation]:qa,f=this._getArrayFromAccessor(i);for(let d=0,p=c.length;d<p;d++){let x=new u(c[d]+"."+ua[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=yb(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof _r?xb:up;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function OP(n,e,t){let i=e.attributes,s=new Jt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let u=yb(qc[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=yb(qc[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Lt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function J1(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=vb[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return $e.workingColorSpace!==Jn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),zs(n,e),OP(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?DP(n,e.targets,t):n})}var Z1=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),S=0;S<g.length;++S){var M=g.charCodeAt(S);v[S]=M>96?M-97:M>64?M-39:M+4}for(var _=0,S=0;S<g.length;++S)v[_++]=v[S]<60?i[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,_)}function c(g,v,S,M,_,y,b){var w=g.exports.sbrk,P=M+3&-4,R=w(P*_),F=w(y.length),D=new Uint8Array(g.exports.memory.buffer);D.set(y,F);var I=v(R,M,_,F,y.length);if(I==0&&b&&b(R,P,_),S.set(D.subarray(R,R+M*_)),w(R-w(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(S){var M=S.data;v.pending-=M.count,v.requests[M.id][M.action](M.value),delete v.requests[M.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([v],{type:"text/javascript"}),M=URL.createObjectURL(S),_=h.length;_<g;++_)h[_]=d(M);for(var _=g;_<h.length;++_)h[_].object.postMessage({});h.length=g,URL.revokeObjectURL(M)}function x(g,v,S,M,_){for(var y=h[0],b=1;b<h.length;++b)h[b].pending<y.pending&&(y=h[b]);return new Promise(function(w,P){var R=new Uint8Array(S),F=++f;y.pending+=g,y.requests[F]={resolve:w,reject:P},y.object.postMessage({id:F,count:g,size:v,source:R,mode:M,filter:_},[R.buffer])})}function m(g){var v=g.data;self.ready.then(function(S){if(!v.id)return self.close();try{var M=new Uint8Array(v.count*v.size);c(S,S.exports[v.mode],M,v.count,v.size,v.source,S.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,S,M,_){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,S,M,r.exports[l[_]])},decodeIndexBuffer:function(g,v,S,M){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,S,M)},decodeIndexSequence:function(g,v,S,M){c(r,r.exports.meshopt_decodeIndexSequence,g,v,S,M)},decodeGltfBuffer:function(g,v,S,M,_,y){c(r,r.exports[u[_]],g,v,S,M,r.exports[l[y]])},decodeGltfBufferAsync:function(g,v,S,M,_){return h.length>0?x(g,v,S,u[M],l[_]):a.then(function(){var y=new Uint8Array(g*v);return c(r,r.exports[u[M]],y,g,v,S,r.exports[l[_]]),y})}}})();var ao=class{constructor(e=new L(0,0,0),t=new L(0,1,0),i=1){this.start=e,this.end=t,this.radius=i}clone(){return new this.constructor().copy(this)}set(e,t,i){return this.start.copy(e),this.end.copy(t),this.radius=i,this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this.radius=e.radius,this}getCenter(e){return e.copy(this.end).add(this.start).multiplyScalar(.5)}translate(e){return this.start.add(e),this.end.add(e),this}intersectsBox(e){return Mb(this.start.x,this.start.y,this.end.x,this.end.y,e.min.x,e.max.x,e.min.y,e.max.y,this.radius)&&Mb(this.start.x,this.start.z,this.end.x,this.end.z,e.min.x,e.max.x,e.min.z,e.max.z,this.radius)&&Mb(this.start.y,this.start.z,this.end.y,this.end.z,e.min.y,e.max.y,e.min.z,e.max.z,this.radius)}};function Mb(n,e,t,i,s,r,a,o,c){return(s-n<c||s-t<c)&&(n-r<c||t-r<c)&&(a-e<c||a-i<c)&&(e-o<c||i-o<c)}var ms=new L,Fu=new L,hp=new L,Uu=new L,Qn=new Cn,wb=new Nc,BP=new Nc,fp=new Jt,dp=new Lt,ku=new ao,Q1=new L,zP=new L,HP=new L,GP=new L,ew=1e-10;function VP(n,e,t=null,i=null){let s=zP.copy(n.end).sub(n.start),r=HP.copy(e.end).sub(e.start),a=GP.copy(e.start).sub(n.start),o=s.dot(r),c=s.dot(s),l=r.dot(r),u=r.dot(a),h=s.dot(a),f,d,p=c*l-o*o;if(Math.abs(p)<ew){let x=-u/l,m=(o-u)/l;f=Math.abs(x-.5)<Math.abs(m-.5)?0:1}else f=(h*l-u*o)/p;f=Math.max(0,Math.min(1,f)),d=(f*o-u)/l,(d<0||d>1)&&(d=Math.max(0,Math.min(1,d)),c>ew&&(f=Math.max(0,Math.min(1,(d*o+h)/c)))),t&&t.copy(s).multiplyScalar(f).add(n.start),i&&i.copy(r).multiplyScalar(d).add(e.start)}var pp=class n{constructor(e){this.box=e,this.bounds=new Jt,this.layers=new na,this.trianglesPerLeaf=8,this.maxLevel=16,this.subTrees=[],this.triangles=[]}addTriangle(e){return this.bounds.min.x=Math.min(this.bounds.min.x,e.a.x,e.b.x,e.c.x),this.bounds.min.y=Math.min(this.bounds.min.y,e.a.y,e.b.y,e.c.y),this.bounds.min.z=Math.min(this.bounds.min.z,e.a.z,e.b.z,e.c.z),this.bounds.max.x=Math.max(this.bounds.max.x,e.a.x,e.b.x,e.c.x),this.bounds.max.y=Math.max(this.bounds.max.y,e.a.y,e.b.y,e.c.y),this.bounds.max.z=Math.max(this.bounds.max.z,e.a.z,e.b.z,e.c.z),this.triangles.push(e),this}calcBox(){return this.box=this.bounds.clone(),this.box.min.x-=.01,this.box.min.y-=.01,this.box.min.z-=.01,this}split(e){if(!this.box)return;let t=[],i=Fu.copy(this.box.max).sub(this.box.min).multiplyScalar(.5);for(let r=0;r<2;r++)for(let a=0;a<2;a++)for(let o=0;o<2;o++){let c=new Jt,l=ms.set(r,a,o);c.min.copy(this.box.min).add(l.multiply(i)),c.max.copy(c.min).add(i);let u=new n(c);u.trianglesPerLeaf=this.trianglesPerLeaf,u.maxLevel=this.maxLevel,t.push(u)}let s;for(;s=this.triangles.pop();)for(let r=0;r<t.length;r++)t[r].box.intersectsTriangle(s)&&t[r].triangles.push(s);for(let r=0;r<t.length;r++){let a=t[r].triangles.length;a>this.trianglesPerLeaf&&e<this.maxLevel&&t[r].split(e+1),a!==0&&this.subTrees.push(t[r])}return this}build(){return this.calcBox(),this.split(0),this}getRayTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getRayTriangles(e,t)}}triangleCapsuleIntersect(e,t){t.getPlane(Qn);let i=Qn.distanceToPoint(e.start)-e.radius,s=Qn.distanceToPoint(e.end)-e.radius;if(i>0&&s>0||i<-e.radius&&s<-e.radius)return!1;let r=Math.abs(i/(Math.abs(i)+Math.abs(s))),a=ms.copy(e.start).lerp(e.end,r);if(t.containsPoint(a))return{normal:Qn.normal.clone(),point:a.clone(),depth:Math.abs(Math.min(i,s))};let o=e.radius*e.radius,c=wb.set(e.start,e.end),l=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let u=0;u<l.length;u++){let h=BP.set(l[u][0],l[u][1]);if(VP(c,h,hp,Uu),hp.distanceToSquared(Uu)<o)return{normal:hp.clone().sub(Uu).normalize(),point:Uu.clone(),depth:e.radius-hp.distanceTo(Uu)}}return!1}triangleBoxIntersect(e,t){if(Math.max(t.a.x,t.b.x,t.c.x)<e.min.x||Math.min(t.a.x,t.b.x,t.c.x)>e.max.x||Math.max(t.a.y,t.b.y,t.c.y)<e.min.y||Math.min(t.a.y,t.b.y,t.c.y)>e.max.y||Math.max(t.a.z,t.b.z,t.c.z)<e.min.z||Math.min(t.a.z,t.b.z,t.c.z)>e.max.z||!e.intersectsTriangle(t))return!1;t.getPlane(Qn),ms.x=Qn.normal.x>0?e.min.x:e.max.x,ms.y=Qn.normal.y>0?e.min.y:e.max.y,ms.z=Qn.normal.z>0?e.min.z:e.max.z;let i=Qn.distanceToPoint(ms),s={depth:-i,normal:Qn.normal.clone(),point:ms.clone()};return s.point.addScaledVector(s.normal,-i),s}triangleSphereIntersect(e,t){if(t.getPlane(Qn),!e.intersectsPlane(Qn))return!1;let i=e.radius*e.radius,s=Qn.projectPoint(e.center,ms);if(t.containsPoint(e.center))return{normal:Qn.normal.clone(),point:s.clone(),depth:Math.abs(Qn.distanceToSphere(e))};let r=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let a=0;a<r.length;a++){wb.set(r[a][0],r[a][1]),wb.closestPointToPoint(s,!0,Fu);let o=Fu.distanceToSquared(e.center);if(o<i)return{normal:e.center.clone().sub(Fu).normalize(),point:Fu.clone(),depth:e.radius-Math.sqrt(o)}}return!1}getSphereTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getSphereTriangles(e,t)}}getBoxTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getBoxTriangles(e,t)}}getCapsuleTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getCapsuleTriangles(e,t)}}boxIntersect(e){fp.copy(e);let t=[],i,s=!1;this.getBoxTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleBoxIntersect(fp,t[r]))&&(s=!0,fp.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=fp.getCenter(Q1).sub(e.getCenter(ms)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}sphereIntersect(e){dp.copy(e);let t=[],i,s=!1;this.getSphereTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleSphereIntersect(dp,t[r]))&&(s=!0,dp.center.add(i.normal.multiplyScalar(i.depth)));if(s){let r=dp.center.clone().sub(e.center),a=r.length();return{normal:r.normalize(),depth:a}}return!1}capsuleIntersect(e){ku.copy(e);let t=[],i,s=!1;this.getCapsuleTriangles(ku,t);for(let r=0;r<t.length;r++)(i=this.triangleCapsuleIntersect(ku,t[r]))&&(s=!0,ku.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=ku.getCenter(Q1).sub(e.getCenter(ms)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}rayIntersect(e){let t=[],i,s,r=1e100;this.getRayTriangles(e,t);for(let a=0;a<t.length;a++){let o=e.intersectTriangle(t[a].a,t[a].b,t[a].c,!0,ms);if(o){let c=o.sub(e.origin).length();r>c&&(s=o.clone().add(e.origin),r=c,i=t[a])}}return r<1e100?{distance:r,triangle:i,position:s}:!1}fromGraphNode(e){return e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(t.isMesh===!0&&this.layers.test(t.layers)){let i,s=!1;t.geometry.index!==null?(s=!0,i=t.geometry.toNonIndexed()):i=t.geometry;let r=i.getAttribute("position");for(let a=0;a<r.count;a+=3){let o=new L().fromBufferAttribute(r,a),c=new L().fromBufferAttribute(r,a+1),l=new L().fromBufferAttribute(r,a+2);o.applyMatrix4(t.matrixWorld),c.applyMatrix4(t.matrixWorld),l.applyMatrix4(t.matrixWorld),this.addTriangle(new ia(o,c,l))}s&&i.dispose()}}),this.build(),this}clear(){return this.box=null,this.bounds.makeEmpty(),this.subTrees.length=0,this.triangles.length=0,this}};var WP=6,Sb=new Ps,tw=new L,mp=class extends pp{build(){let e=this.triangles,t=e.length,i=new Float64Array(t*6),s=this.ids=Uint32Array.from({length:t},(o,c)=>c),r=[];e.forEach(({a:o,b:c,c:l},u)=>{i.set([Math.min(o.x,c.x,l.x),Math.min(o.y,c.y,l.y),Math.min(o.z,c.z,l.z),Math.max(o.x,c.x,l.x),Math.max(o.y,c.y,l.y),Math.max(o.z,c.z,l.z)],u*6)});let a=(o,c)=>{let l=r.length/9,u=[1e9,1e9,1e9,-1e9,-1e9,-1e9],h=[1e9,1e9,1e9,-1e9,-1e9,-1e9];r.push(0,0,0,0,0,0,0,0,0);for(let p=o;p<c;p++){let x=s[p]*6;for(let m=0;m<3;m++){u[m]=Math.min(u[m],i[x+m]),u[m+3]=Math.max(u[m+3],i[x+m+3]);let g=i[x+m]+i[x+m+3];h[m]=Math.min(h[m],g),h[m+3]=Math.max(h[m+3],g)}}let f=o,d=0;if(c-o<=WP)f=o,d=c-o;else{let p=0;for(let m of[1,2])h[m+3]-h[m]>h[p+3]-h[p]&&(p=m);s.subarray(o,c).sort((m,g)=>i[m*6+p]+i[m*6+p+3]-i[g*6+p]-i[g*6+p+3]||m-g);let x=o+c>>1;f=a(o,x),d=-a(x,c)}return r.splice(l*9,9,...u,f,d,0),l};return t&&a(0,t),this.nodes=Float64Array.from(r),this.boxes=i,this.stack=[],this}getCapsuleTriangles(e,t){let i=this.nodes;if(!i.length)return;let s=e.radius,r=e.start,a=e.end,o=Math.min(r.x,a.x)-s,c=Math.min(r.y,a.y)-s,l=Math.min(r.z,a.z)-s,u=Math.max(r.x,a.x)+s,h=Math.max(r.y,a.y)+s,f=Math.max(r.z,a.z)+s,d=this.boxes,p=this.stack,x=[];for(p.push(0);p.length;){let m=p.pop()*9;if(i[m]>u||i[m+3]<o||i[m+1]>h||i[m+4]<c||i[m+2]>f||i[m+5]<l)continue;let g=i[m+6],v=i[m+7];if(v<0){p.push(g,-v);continue}for(let S=g;S<g+v;S++){let M=this.ids[S],_=M*6;d[_]<=u&&d[_+3]>=o&&d[_+1]<=h&&d[_+4]>=c&&d[_+2]<=f&&d[_+5]>=l&&x.push(M)}}x.sort((m,g)=>m-g);for(let m of x)t.push(this.triangles[m])}blocked(e,t){let i=[];this.getCapsuleTriangles({start:e,end:t,radius:0},i);let s=e.distanceTo(t);return Sb.origin.copy(e),Sb.direction.subVectors(t,e).normalize(),i.some(r=>Sb.intersectTriangle(r.a,r.b,r.c,!1,tw)&&tw.distanceTo(e)<s)}};var nw=globalThis.createImageBitmap?.bind(globalThis),Eb=window.FILES||{},sw=n=>{Eb={...Eb,...n}},qP=n=>new Promise(e=>setTimeout(e,n));async function Wt(n,e){let t=document.querySelector(`script.pack[data-n="${n}"]`);if(t){let r=atob(t.textContent),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a}let[i,s]=Eb[n];for(let r=0;;r++)try{let a=await fetch(i);if(!a.ok)throw new Error(i+" "+a.status);if(!e||!a.body)return new Uint8Array(await a.arrayBuffer());let o=[],c=a.body.getReader(),l=0;for(;;){let{done:h,value:f}=await c.read();if(h)break;o.push(f),l+=f.length,e(Math.min(1,l/s))}let u=new Uint8Array(l);l=0;for(let h of o)u.set(h,l),l+=h.length;return u}catch(a){if(r===3)throw a;await qP(500*2**r)}}var Rr=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function gp(n){let e=new Blob([n],{type:"image/avif"});if(nw)try{return await nw(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}let t=new Image;t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}return t}var iw=new Map,Xc=null;function XP(){if(!Xc){Xc=document.createElement("canvas"),Xc.width=Xc.height=1;let n=Xc.getContext("2d");n.fillStyle="rgb(128,128,255)",n.fillRect(0,0,1,1)}return Xc}function oo(n,e=!1){let t=iw.get(n);return t||(t=new zt(e?XP():void 0),t.name=n,t.flipY=!1,n.startsWith("light:")?(t.channel=1,t.generateMipmaps=!1,t.minFilter=Bt):t.wrapS=t.wrapT=Ts,e?t.needsUpdate=!0:t.colorSpace=xt,iw.set(n,t)),t}var Tb=async(n,e)=>{let t=oo(n);t.image=await gp(e),t.needsUpdate=!0};function KP(n,e,t){e.dispose(),e.image=t,e.needsUpdate=!0,n.initTexture(e),t.close?.()}async function rw(n,e){let t=[],i=0,s=!0,r=()=>{},a=async()=>{for(;i<e.length;){let l=e[i++];try{t.push([l,await gp(await Wt(l))])}catch(u){console.warn("no picture "+l,u)}r()}},c=(async()=>{let l=performance.now();for(;s||t.length;){if(!t.length){await new Promise(f=>r=f);continue}await new Promise(f=>{let d=setTimeout(f,200);requestAnimationFrame(()=>{clearTimeout(d),f()})});let u=performance.now(),h=Math.max(4,Math.min(60,(u-l)*.1));l=u;do{let[f,d]=t.shift();KP(n,oo(f),d)}while(t.length&&performance.now()-u<h)}})();await Promise.all(Array.from({length:6},a)),s=!1,r(),await c}var Bu=class n extends it{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Me(t.color):new Me(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Cn,h=new L,f=new L,d=new L,p=new Ie,x=new L(0,0,-1),m=new Ve,g=new L,v=new L,S=new Ve,M=new Ie,_=new Ht(r,a,{samples:l,type:Sn}),y=new Dt({name:c.name!==void 0?c.name:"unspecified",uniforms:ep.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});y.uniforms.tDiffuse.value=_.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(b,w,P){let R=this.getReflectionCamera(P);if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(P.matrixWorld),p.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),p.extractRotation(P.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(f,x),v.reflect(h).negate(),v.add(f),R.position.copy(g),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(h),R.lookAt(v),R.far=P.far,R.updateMatrixWorld(),R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=R.projectionMatrix;R.isOrthographicCamera?(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-P.far,S.w=1):(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-1,S.w=(1+D.elements[10])/D.elements[14]),m.multiplyScalar(2/m.dot(S)),D.elements[2]=m.x,D.elements[6]=m.y,R.isOrthographicCamera?(D.elements[10]=m.z-o,D.elements[14]=m.w-1):(D.elements[10]=m.z+1-o,D.elements[14]=m.w),i.visible=!1;let I=b.getRenderTarget(),k=b.xr.enabled,z=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(_),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(w,R),b.xr.enabled=k,b.shadowMap.autoUpdate=z,b.setRenderTarget(I);let B=P.viewport;B!==void 0&&b.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=()=>{super.dispose(),_.dispose(),i.material.dispose()},this.getReflectionCamera=function(b){let w=this._reflectionCameras.get(b);return w===void 0&&(w=b.clone(),this._reflectionCameras.set(b,w)),w}}};Bu.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Qc={};oi(Qc,{S:()=>Zi,chime:()=>zb,hop:()=>Ob,kit:()=>lI,land:()=>Bb,rest:()=>Ku,setup:()=>Vb,sit:()=>Zc,slosh:()=>Sp,splash:()=>wp,toggle:()=>qu,treat:()=>Ci,update:()=>Xu,walker:()=>Ub});var dw=["stepsout","stepsrun","stepsgrass","stepsin","stepscab","dooropen","doorshut","slideopen","slideshut","cubicleopen","cubicleshut","liftopen","liftshut","bulbul"],jP=["fountain","leaves","wind","air","ride"],YP={bulbul:4,stepsin:.5,stepsout:.5,stepsrun:.5,stepsgrass:.5,stepscab:.5},ha=32e3,vp=Math.PI*2,Hu=(n,e,t)=>Math.max(e,Math.min(t,n)),Ct=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Ne=null,lo,_p,Jc,Gu,Ri=!1,co=null,da={},$t={},Hs={jets:[],trees:[],hums:[],racks:[],macs:[]},Cb=[],fa=null,bp=null,Kc=0,$c=1,Pb=0,aw={},ow=new WeakMap,jc=.5,ei={door:0,dir:0,go:null,want:[],hold:0},xp=0;try{Ri=localStorage.getItem("muted")==="1"}catch{}var Ib=n=>{let e=new Float32Array(n);for(let t=0;t<n;t++)e[t]=Math.random()*2-1;return e};function pw(n,e){let t=1-Math.exp(-vp*e/ha),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]=i;return n}function JP(n,e){let t=1-Math.exp(-vp*e/ha),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]-=i;return n}function mw(n,e){let t=0;for(let s of n)t+=s*s;let i=e/Math.sqrt(t/n.length||1);for(let s=0;s<n.length;s++)n[s]*=i;return n}function Lb(n,e=.5,t=ha){let i=Math.floor(e*t),s=n.length-i,r=n.slice(0,s);for(let a=0;a<i;a++){let o=a/i;r[a]=n[a]*Math.sqrt(o)+n[s+a]*Math.sqrt(1-o)}return r}function gw(){let n=t=>Math.floor((t+.5)*ha);return{fan:(t=>[Lb(t()),Lb(t())])(()=>{let t=mw(pw(JP(Ib(n(5)),350),1900),.1);for(let i=0;i<t.length;i++)t[i]+=.018*Math.sin(vp*236*i/ha)+.01*Math.sin(vp*472*i/ha);return t}),noise:[Ib(ha*2)]}}function $P(){co??=gw();for(let n in co){let e=da[n]=Ne.createBuffer(co[n].length,co[n][0].length,ha);co[n].forEach((t,i)=>e.copyToChannel(t,i))}co=null}var di=(n,e)=>{let t=Ne.createGain();return t.gain.value=n,e&&t.connect(e),t},Mp=(n,e,t,i)=>{let s=Ne.createBiquadFilter();return s.type=n,s.frequency.value=e,s.Q.value=t,i&&s.connect(i),s},Ai=(n,e,t=.12)=>n.setTargetAtTime(e,Ne.currentTime,t);function bw(n,e,t=18e3){let i=Ne.createBufferSource();i.buffer=da[n],i.loop=!0;let s=Ne.createChannelSplitter(2),r=Ne.createChannelMerger(2),a=di(0),o=di(0),c=Mp("lowpass",t,.3,e);return i.connect(s),s.connect(a,0),s.connect(o,1),a.connect(r,0,0),o.connect(r,0,1),r.connect(c),i.start(0,Ct(4)),{speed:i.playbackRate,l:a.gain,r:o.gain,f:c.frequency,set(l,u=l,h=.12){Ai(this.l,l,h),Ai(this.r,u,h)}}}var cw=(n,e=Wt("audio/"+n))=>Promise.resolve(e).then(t=>new Promise((i,s)=>{Ne.decodeAudioData(t.slice().buffer,i,s)?.catch?.(()=>{})})).catch(t=>console.warn("no "+n,t));async function ZP(){for(let n of dw)cw(n).then(e=>{e&&(da[n]=e)});for(let n of jP){let e=await cw(n);if(!e)continue;let t=Math.floor(.06*e.sampleRate),i=[0,1].map(r=>Lb(e.getChannelData(Math.min(r,e.numberOfChannels-1)).slice(t,-t),1.5,e.sampleRate)),s=da[n]=Ne.createBuffer(2,i[0].length,e.sampleRate);i.forEach((r,a)=>s.copyToChannel(r,a)),$t[n]=bw(n,n==="air"||n==="ride"?Jc:_p)}}function QP(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ne=new n({latencyHint:"interactive"}),$P();let e=Ne.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=8,e.attack.value=.004,e.release.value=.2,e.connect(Ne.destination),lo=di(Ri?0:.9,e),$t.outGain=di(1,lo),_p=Mp("lowpass",18e3,.3,$t.outGain),Jc=di(1,lo);let t=Ne.sampleRate,i=Ne.createBuffer(2,Math.floor(1.5*t),t);for(let r=0;r<2;r++){let a=pw(Ib(i.length),3800);for(let o=0;o<a.length;o++)a[o]*=Math.exp(-o/t*4.6)*Math.min(1,o/200);i.copyToChannel(mw(a,.05),r)}let s=Ne.createConvolver();s.buffer=i,Gu=di(0),Gu.connect(s),s.connect(lo),$t.fan=bw("fan",Jc),ZP(),$t.hum=di(0,Jc);for(let[r,a]of[[50,.5],[100,.35],[150,.12],[200,.06]]){let o=Ne.createOscillator();o.frequency.value=r,o.connect(di(a,$t.hum)),o.start()}Pb=Ne.currentTime+1.5}var lw=.28,uw=.09,Ue={x:0,y:0,z:0,rx:1,ry:0};function Nb(n,e,t,i){let s=n-Ue.x,r=e-Ue.y,a=t-Ue.z,o=Math.hypot(s,r,a),c=1/(1+(o/i)**2)**.75,l=o<.05?0:Hu((s*Ue.rx+r*Ue.ry)/o,-1,1)*Math.min(1,o/1.5)*.85;return[c,l,o]}function Yc(n,e,t=1){let i=0,s=0,r=1e9;for(let o of n){let[c,l,u]=Nb(o[0],o[1],o[2],e),h=c*c;i+=h*(1-l)/2,s+=h*(1+l)/2,u<r&&(r=u)}i=Math.sqrt(i*2),s=Math.sqrt(s*2);let a=t/Math.max(t,i,s);return[i*a,s*a,r]}var Fb=()=>Ne&&Ne.state==="running"&&!Ri;function Vn(n,e,t,i,s=2.5,r=!1,a=.5){if(!Fb())return null;let[o,c,l]=Nb(n,e,t,s);if(Math.abs(t-Ue.z)>2.6&&!r&&(o*=.3),o*=i,o<.004)return null;let u=Ne.createStereoPanner?Ne.createStereoPanner():di(1);u.pan&&(u.pan.value=c);let h=Mp("lowpass",Hu(16e3-l*450,1500,16e3),.3,di(o,u));return u.connect(r?_p:Jc),r||u.connect(di(a,Gu)),h}function Et(n,e,t,{type:i="bandpass",f:s=1e3,f1:r=s,q:a=1,v:o=.5,att:c=.005,rel:l=t*.6}){let u=Ne.createBufferSource();u.buffer=da.noise;let h=Mp(i,s,a,n),f=di(0);u.connect(f),f.connect(h),h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(r,e+t),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(o,e+c),f.gain.setValueAtTime(o,Math.max(e+c,e+t-l)),f.gain.exponentialRampToValueAtTime(1e-4,e+t),u.start(e,Ct(1.5)*.6),u.stop(e+t+.02)}function vt(n,e,t,{f:i=440,f1:s=i,v:r=.3,type:a="sine",att:o=.003,hold:c=0}){let l=Ne.createOscillator(),u=di(0,n);l.type=a,l.connect(u),l.frequency.setValueAtTime(i,e),s!==i&&l.frequency.exponentialRampToValueAtTime(s,e+t),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+o),c&&u.gain.setValueAtTime(r,e+o+c),u.gain.exponentialRampToValueAtTime(1e-4,e+t),l.start(e),l.stop(e+t+.02)}function Cr(n,e,{v:t=1,rate:i=1,skip:s=0,t:r=Ne.currentTime}={}){let a=da[e];if(!a||!n)return null;let o=YP[e],c=Ne.createBufferSource(),l=di(0,n),u=a.duration-s;if(o){let h=Math.round(a.duration/o),f=Math.floor(Ct(h));f===aw[e]&&(f=(f+1)%h),aw[e]=f,s=f*o,u=o-.01}return c.buffer=a,c.playbackRate.value=i,c.connect(l),l.gain.setValueAtTime(s&&!o?0:t,r),s&&!o&&l.gain.linearRampToValueAtTime(t,r+.07),c.start(r,s,u),l}function xw(n,e){let t=ow.get(n);t&&Ai(t.gain,0,.04),e&&ow.set(n,e)}var zu=[],pi=n=>{Zi.log[n]=(Zi.log[n]||0)+1};function eI(n,e){let t=Ne?Ne.currentTime:0;for(;zu.length&&t-zu[0][0]>.12;)zu.shift();return zu.some(i=>i[3]===e&&Math.hypot(i[1]-n.c[0],i[2]-n.c[1])<2.2)?!0:(zu.push([t,n.c[0],n.c[1],e]),!1)}function Ab(n,e){if(eI(n,e))return;let t=n.b[5]-n.b[2],i=t<1.3,s=Vn(n.c[0],n.c[1],n.c[2]+1,i?1.7:n.k==="slide"?1.5:e==="shut"?.8:1.1,2.6);if(!s)return;let r=Ne.currentTime;if(pi(e),n.k==="slide"){if(i){e==="open"&&vt(s,r,.12,{f:1870,v:.1,hold:.06}),e!=="shut"?(Et(s,r,.42,{f:900,f1:1500,q:2.5,v:.22,att:.03}),vt(s,r,.42,{f:210,f1:330,v:.05,type:"triangle",att:.04,hold:.2})):vt(s,r,.07,{f:170,f1:90,v:.3});return}if(e==="shut")return;xw(n,Cr(s,e==="open"?"slideopen":"slideshut",{v:.42,skip:.42}));return}if(i){e==="open"&&(Et(s,r,.04,{f:2900,q:3,v:.5}),vt(s,r+.02,.3,{f:640,f1:780,v:.04,type:"triangle",att:.08})),e==="shut"&&(Et(s,r,.05,{f:2300,q:3,v:.7}),vt(s,r,.35,{f:1240,v:.08}),vt(s,r,.25,{f:2015,v:.05}));return}e!=="close"&&Cr(s,(n.stall?"cubicle":"door")+e,{v:e==="open"?.55:.85,rate:Ct(.95,1.05)})}var Vu=22.35,tI=15.2;function Rb(n,e){let t=Vn(Vu,14.65,n+1.1,.85,3);t&&(pi("lift "+e),e!=="shut"&&xw(ei,Cr(t,e==="open"?"liftopen":"liftshut",{v:.48,skip:.15})))}function nI(n){let e=Vn(Vu,14.4,n+2.2,.85,4,!1,.9);if(!e)return;let t=Ne.currentTime;pi("ding"),[[1318.5,0],[1046.5,.34]].forEach(([i,s])=>{vt(e,t+s,1.3,{f:i,v:.34}),vt(e,t+s,.8,{f:i*2.01,v:.09}),vt(e,t+s,.35,{f:i*3.98,v:.04})})}function iI(n,e){let t=e?Vn(Ue.x+Ue.rx*.3,Ue.y+Ue.ry*.3,Ue.z,.4):Vn(Vu+.85,14.4,n+1.1,.5);if(!t)return;let i=Ne.currentTime;pi("button"),Et(t,i,.018,{f:3200,q:2,v:.5}),vt(t,i+.012,.11,{f:988,v:.3,hold:.05})}function sI(n,e,t){let i=Ne.currentTime,s=$c*.12,r=(e?1:.68)*Ct(.8,1.12),a=Vn(Ue.x+Ue.rx*s,Ue.y+Ue.ry*s,t+.9,r*(n==="stone"||n==="grass"?.42:.75),3,n==="stone"||n==="grass",.75);if($c=-$c,!a)return;pi("step");let o=n==="grass"?"stepsgrass":n==="metal"?"stepscab":n==="tile"?"stepsin":e?"stepsrun":"stepsout";Cr(a,o,{v:{stepsin:1,stepsout:1.1,stepsrun:.85,stepsgrass:.6,stepscab:.8}[o],rate:Ct(.94,1.06)*(e&&o!=="stepsrun"?1.12:1)})}function Ub(n,e,t,i,s){let r=s==="out",a=Vn(n,e,t+.1,i?.85:.5,2.2,r,.6);a&&(pi("walker"),Cr(a,r?i?"stepsrun":"stepsout":s,{v:.9,rate:Ct(.92,1.08)}))}function kb(n,e,t,i,s){for(let r=0;r<t;r++){let a=Ct(380,1500),o=Ct(.03,.11),c=e+.04+i*Math.pow(Math.random(),1.5);vt(n,c,o,{f:a,f1:a*Ct(1.15,1.6),v:s*Ct(.3,1)*(600/(a+300)),att:.004})}}function wp(n){let e=Vn(Ue.x,Ue.y,Ue.z-1.4,1,3,!0);if(!e)return;let t=Ne.currentTime,i=.35+.65*n;pi("splash"),vt(e,t,.28,{f:120,f1:55,v:.55*n}),Et(e,t,.38*i+.1,{type:"lowpass",f:1500,f1:260,q:.5,v:.95*i,att:.008}),Et(e,t+.02,.75*i+.15,{f:3400,f1:1300,q:.6,v:.5*i,att:.03}),Et(e,t+.16,.55*i+.1,{f:2300,f1:900,q:.7,v:.32*i,att:.09}),kb(e,t+.05,Math.round(8+22*n),.9*i,.2),Et(e,t+.42,.8*i,{type:"highpass",f:4200,f1:2600,q:.5,v:.1*i,att:.12})}function Sp(n){let e=$c*.15,t=Vn(Ue.x+Ue.rx*e,Ue.y+Ue.ry*e,Ue.z-1.4,1,3,!0);if($c=-$c,!t)return;let i=Ne.currentTime,s=(.3+.7*n)*Ct(.8,1.15);pi("slosh"),Et(t,i,.3,{type:"lowpass",f:Ct(700,1e3),f1:320,q:.6,v:.42*s,att:.05}),Et(t,i+.05,.34,{f:Ct(1700,2500),f1:1100,q:.8,v:.17*s,att:.08}),kb(t,i+.06,3+Math.round(5*n),.3,.12*s)}var Wu="out",Db=()=>Wu==="out"?"stepsout":Wu==="cab"?"stepscab":"stepsin";function Ob(n){if(n)return Sp(.8);let e=Vn(Ue.x,Ue.y,Ue.z-1.4,.4,3,Wu==="out",.5);e&&(pi("jump"),Cr(e,Db(),{v:.55,rate:1.15}))}function Bb(n){let e=Vn(Ue.x,Ue.y,Ue.z-1.5,.75,3,Wu==="out",.8);if(!e)return;let t=Ne.currentTime;pi("land"),vt(e,t,.13,{f:105,f1:48,v:.5*n}),Cr(e,Db(),{v:.9+.5*n,rate:.88}),Cr(e,Db(),{v:.6,rate:.95,t:t+.035})}function Zc(n){let e=Vn(Ue.x,Ue.y,Ue.z-.8,.6,3,!1,.4);if(!e)return;let t=Ne.currentTime;pi("sit"),Et(e,t,.3,{type:"lowpass",f:n?700:420,f1:n?240:620,q:.5,v:.5,att:.05}),vt(e,t+.05,.16,{f:n?150:190,f1:n?95:240,v:.12,type:"triangle",att:.03}),Et(e,t+.3,.5,{f:900,f1:600,q:2,v:.09,att:.12})}function zb(){let n=Vn(Ue.x,Ue.y,Ue.z,.3,3,!1,.3);if(!n)return;let e=Ne.currentTime;pi("login"),[392,587.3,784].forEach((t,i)=>vt(n,e+i*.07,.9,{f:t,v:.16,att:.012}))}var rI=(n,e)=>n?Vn(n[0],n[1],n[2],e,2):Vn(Ue.x+Ue.rx*.1,Ue.y+Ue.ry*.1,Ue.z-.15,e,2,!1,.25),aI={coin(n,e){Et(n,e,.018,{f:3200,q:2,v:.5}),vt(n,e+.01,.1,{f:988,v:.25,hold:.05});for(let[t,i]of[[.16,3100],[.21,4150],[.33,2750]])vt(n,e+t,.2,{f:i,v:.13}),vt(n,e+t,.12,{f:i*1.47,v:.07});Et(n,e+.42,.07,{f:900,q:1,v:.4})},spiral(n,e){Et(n,e,.55,{f:420,f1:520,q:3,v:.35,att:.05}),vt(n,e,.55,{f:92,f1:98,v:.12,type:"sawtooth",att:.05,hold:.4})},drop(n,e){vt(n,e,.16,{f:130,f1:55,v:.8}),Et(n,e,.12,{f:620,f1:300,q:.8,v:.9}),Et(n,e+.13,.08,{f:800,f1:400,q:.8,v:.4}),vt(n,e+.02,.25,{f:310,v:.08,type:"triangle"})},cup(n,e){Et(n,e,.05,{f:1500,q:1.2,v:.7}),Et(n,e+.09,.04,{f:1200,q:1.2,v:.35})},pour(n,e,t){vt(n,e,t,{f:112,f1:118,v:.09,type:"sawtooth",att:.1,hold:t-.3}),Et(n,e+.25,t-.25,{f:900,f1:1900,q:1.3,v:.32,att:.2,rel:.25}),kb(n,e+.3,Math.round(t*9),t-.5,.05)},refuse(n,e){for(let t of[0,.17])vt(n,e+t,.11,{f:196,v:.16,type:"square",hold:.06})},ready(n,e){vt(n,e,.5,{f:1568,v:.2}),vt(n,e+.14,.6,{f:2093,v:.2})},wrapper(n,e){for(let t=0;t<9;t++)Et(n,e+t*.035+Ct(.02),Ct(.02,.06),{f:Ct(3200,7500),q:1.4,v:Ct(.15,.5)})},bite(n,e){for(let t=0;t<7;t++)Et(n,e+Ct(.12),Ct(.015,.04),{f:Ct(900,3400),q:1.8,v:Ct(.4,.9)});for(let t=0;t<5;t++)Et(n,e+.22+t*.09,.05,{f:Ct(600,1400),q:1.2,v:.18})},cap(n,e){Et(n,e,.03,{f:2400,q:2,v:.7}),Et(n,e+.03,.5,{type:"highpass",f:5200,f1:3800,q:.5,v:.3,att:.01})},gulp(n,e){vt(n,e,.1,{f:190,f1:330,v:.4,att:.02}),Et(n,e+.02,.08,{type:"lowpass",f:700,f1:350,q:.7,v:.35}),vt(n,e+.12,.07,{f:260,f1:160,v:.2,att:.01})}};function Ci(n,e,t){let i=rI(e,n==="pour"?.5:.7);i&&(pi(n),aI[n](i,Ne.currentTime,t))}function oI(){let n=Hs.trees.length?Hs.trees[Math.floor(Ct(Hs.trees.length))]:null;if(!n)return;let e=Vn(n[0],n[1],n[2],.5,13,!0);e&&Cr(e,"bulbul",{v:.3,rate:Ct(.95,1.04)})&&pi("bird")}function cI(n){let e=n[0];return n==="out"||n==="roof"?{open:1,cut:18e3,wet:0,air:0}:n==="park"?{open:.08,cut:600,wet:.75,air:.4}:n==="tunnel"?{open:.45,cut:3e3,wet:.8,air:.1}:n==="cab"?{open:.03,cut:350,wet:.12,air:.5}:n==="hall"?{open:.32,cut:1500,wet:.5,air:.3}:n==="cantine"||n==="nurse"?{open:.26,cut:1200,wet:.32,air:.35}:e==="s"||n==="lobby"?{open:.07,cut:600,wet:.8,air:.16}:e==="w"?{open:.05,cut:500,wet:.65,air:.3}:n==="deck"?{open:.12,cut:900,wet:.35,air:.35}:{open:.14,cut:900,wet:.3,air:.4}}function Xu(n,e){Wu=e.zone==="out"||e.zone==="roof"?"out":e.cab?"cab":"in";let t=e.cam.position,i=e.cam.matrixWorld.elements;Ue.x=t.x,Ue.y=-t.z,Ue.z=t.y;{let y=Math.hypot(i[0],i[2])||1;Ue.rx=i[0]/y,Ue.ry=-i[2]/y}let s=Fb();for(let y of Cb){let b=y.d.t,w=Math.sign(b-y.t);s&&(w>0&&y.dir<=0?Ab(y.d,"open"):w<0&&y.dir>=0&&Ab(y.d,"close"),b===0&&y.t>0&&Ab(y.d,"shut")),(w||b===0||b===1)&&(y.dir=b===0||b===1?0:w),y.t=b}let r=e.L,a=Math.sign(r.door-ei.door),o=r.go===null?[...r.q]:[r.go,...r.q];s&&(a>0&&ei.dir<=0?Rb(r.z,"open"):a<0&&ei.dir>=0&&Rb(r.z,"close"),r.door===0&&ei.door>0&&Rb(r.z,"shut"),r.go===null&&ei.go!==null&&nI(r.z),(o.some(y=>!ei.want.includes(y))||r.go===null&&ei.go===null&&r.hold>ei.hold+.01)&&iI(e.pos[2],e.cab||Math.hypot(Ue.x-Vu,Ue.y-14)<3)),ei.dir=r.door===0||r.door===1?0:a||ei.dir,ei.door=r.door,ei.go=r.go,ei.want=o,ei.hold=r.hold;let c=e.pos;if(bp){let y=Math.hypot(c[0]-bp[0],c[1]-bp[1]),b=e.zone==="out"||e.zone==="roof";if(e.wet)Kc=0;else if(y<1.2&&e.ground){Kc+=y,y<5e-4*n*60&&(Kc=.6);let w=y/Math.max(n,.001)>4.4;Kc>(w?1.6:.95)&&(Kc=0,s&&sI(e.cab?"metal":b?e.zone==="out"&&c[2]>.07&&c[2]<.16?"grass":"stone":"tile",w,c[2]))}else y>=1.2&&(Kc=0)}if(bp=[...c],xp+=n,!s||xp<.045)return;n=xp,xp=0;let l=cI(e.zone),u=l.open,h=l.cut;if(u<1&&c[2]<2){for(let y of Cb)if(y.t>0&&Math.abs(y.d.c[1]-4.33)<.4&&y.d.c[2]<1){let b=y.t/(1+(Math.hypot(Ue.x-y.d.c[0],Ue.y-y.d.c[1])/2.5)**2);u=Math.max(u,l.open+(.85-l.open)*b),h=Math.max(h,l.cut+9e3*b)}}if(Ai($t.outGain.gain,u,.18),Ai(_p.frequency,h,.18),Ai(Gu.gain,l.wet,.2),jc+=(e.gust-jc)*(1-Math.exp(-n/.5)),$t.fountain){let y=Yc(Hs.jets,2.6,1.1),b=Yc(Hs.jets,7,1.2);$t.fountain.set(y[0]*lw+b[0]*uw,y[1]*lw+b[1]*uw,.15),Ai($t.fountain.f,Hu(14e3-y[2]*450,2500,14e3))}let f=Yc(Hs.trees,3.4,1.5),d=.22+.95*jc;$t.leaves?.set(f[0]*d*.35,f[1]*d*.35,.25);let p=Hu(Ue.z/16,0,1),x=(.1+.34*jc)*(.55+1.1*p);$t.wind&&($t.wind.set(x*1.6,x*1.6*(.8+.4*jc),.4),Ai($t.wind.f,700+2500*jc+800*p,.5)),Ne.currentTime>Pb&&(Pb=Ne.currentTime+Ct(7,20),u>.1&&oI());let m=y=>y.filter(b=>Math.abs(b[2]-c[2])<2.4),g=Yc(m(Hs.racks),1.8,1.5),v=Yc(m(Hs.hums),1.2,1),S=Yc(m(Hs.macs),1.1,1.2);$t.fan.set(g[0]*.2+S[0]*.02,g[1]*.2+S[1]*.02),Ai($t.hum.gain,Math.max(v[0],v[1])*.03),$t.air?.set(l.air*.4,l.air*.4,.3);let M=r.go===null?0:Hu(r.v/1.7,0,1),[_]=Nb(Vu,tI,r.z+1.2,e.cab?3:2.6);if($t.ride){let y=M?(.12+.5*M)*_*(e.cab?2.2:1.5):0;$t.ride.set(y,y,.1),Ai($t.ride.f,e.cab?6e3:420,.1),Ai($t.ride.speed,.8+.25*M,.1)}}function vw(){fa&&(fa.setAttribute("aria-pressed",String(!Ri)),fa.setAttribute("aria-label",Ri?"Turn the sound on":"Turn the sound off"),fa.classList.toggle("off",Ri))}var hw=0,yp=!1,fw=()=>Ri||yp||document.hidden;function Hb(){Ne&&(clearTimeout(hw),fw()?(Ai(lo.gain,0,.04),hw=setTimeout(()=>{fw()&&Ne.suspend().catch(()=>{})},300)):(Ne.resume().catch(()=>{}),Ai(lo.gain,.9,.08)))}function qu(){Ri=!Ri;try{localStorage.setItem("muted",Ri?"1":"0")}catch{}!Ne&&!Ri&&Gb(),Hb(),vw()}function Ku(n){yp===n&&(Ne||n)||(yp=n,n||Gb(),Hb())}function Gb(){if(!(Ri||yp)){if(!Ne)try{QP()}catch(n){console.warn("no sound",n),Ne=null;return}Ne&&Ne.state!=="running"&&!document.hidden&&Ne.resume().catch(()=>{})}}function Vb(n,e,t){let i=(s,r)=>n.inst.filter(a=>s.test(a[0])).map(a=>[a[2],a[3],a[4]+r]);Hs={jets:i(/^jet$/,.8),trees:[...i(/^(tree|o_tree|o_weep)$/,2.6),...i(/^palm$/,5)],hums:i(/^(fridge|snackc?|coffee(art)?|water)$/,1),racks:i(/^rack$/,1),macs:i(/^imac$/,1)},Cb=e.map(s=>({d:s,t:s.t,dir:0})),fa=t,vw(),fa.onclick=s=>{qu(),s.detail&&fa.blur()};for(let s of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(s,r=>{!Ne&&(r.target.closest?.("[data-t=look],#look,.dressing #in")||r.code==="KeyC")||r.composedPath().includes(fa)||Gb()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",Hb),addEventListener("keydown",s=>{s.repeat||s.ctrlKey||s.metaKey||s.altKey||/^(SELECT|INPUT)$/.test(s.target.tagName)||(s.key.toLowerCase()==="m"||s.code==="KeyM"&&s.key.charCodeAt(0)>127)&&qu()}),setTimeout(()=>{Ne||(co??=gw())},400)}var lI=()=>Ne&&{ctx:Ne,inn:Jc,wet:Gu,puff:Et,tone:vt,live:Fb,bufs:da},Zi={log:{},get muted(){return Ri},get ctx(){return Ne},get master(){return lo},get beds(){return $t},get pieces(){return dw.filter(n=>da[n]).length}};var ox={};oi(ox,{DROPS:()=>Gp,SUND:()=>$b,WIND:()=>Op,addWater:()=>ex,debug:()=>MI,fountains:()=>Hp,gust:()=>tl,init:()=>sx,materials:()=>Qb,plants:()=>nx,rillMat:()=>zp,splash:()=>Wp,start:()=>rx,tick:()=>ax,time:()=>pa,wade:()=>tx,waterAt:()=>xo,waterMat:()=>Bp,windy:()=>ix});var go=1/60,uo=9.81,ih=innerWidth<800,$b=new L(-38,44,58).normalize(),pa={value:0},Cp=.86,Pp=.51,Op=`
const vec2 WD=vec2(${Cp},${Pp});
float gustAt(vec2 p,float t){float s=dot(p,WD), c=dot(p,vec2(-WD.y,WD.x)), a=s*.055-t*.36; return smoothstep(-.75,.95,.5*sin(a+.35*sin(c*.045+t*.05))+.3*sin(a*2.3+c*.03+1.7)+.2*sin(a*4.7-c*.06+t*.13+.6));}
`;function tl(n,e,t=pa.value){let i=n*Cp+e*Pp,s=-n*Pp+e*Cp,r=i*.055-t*.36,a=.5*Math.sin(r+.35*Math.sin(s*.045+t*.05))+.3*Math.sin(r*2.3+s*.03+1.7)+.2*Math.sin(r*4.7-s*.06+t*.13+.6),o=Math.max(0,Math.min(1,(a+.75)/1.7));return o*o*(3-2*o)}var ww=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
`,qb="vec3(1.35,1.75,2.2)",Sw=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,mn,Zb,Ap,el=!1,yw=0,ju=0,Ip=new fs(-1,1,1,-1,0,1),Xb=new it(new ci(2,2));Xb.frustumCulled=!1;var _w=(n,e,t)=>{Xb.material=n,mn.setRenderTarget(e),t&&mn.clear(),mn.render(Xb,Ip)},pn=ih?320:512,bo=24,Gs=bo/pn,Vs={on:{value:0},tex:{value:null},c:{value:new xe(1e4,1e4)}},ho=[],Kb,th,Zu,Mw,jb,Lp,Dp,Np,fo=0,Yb=256,Ew=[],uI=[],hI="varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}";function fI(){let n={type:Sn,format:Hn,minFilter:Bt,magFilter:Bt,depthBuffer:!1};ho=[new Ht(pn,pn,n),new Ht(pn,pn,n)],Kb=new Ht(pn,pn,{depthBuffer:!1,minFilter:ft,magFilter:ft}),th=new Dt({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:null},uK:{value:Kb.texture},uShift:{value:new xe}},vertexShader:hI,fragmentShader:`uniform sampler2D uA,uK; uniform vec2 uShift; varying vec2 vU;
   void main(){ivec2 c=ivec2(gl_FragCoord.xy), s=ivec2(uShift); if(texelFetch(uK,c,0).r<.5){gl_FragColor=vec4(0.);return;}
    vec4 a=texelFetch(uA,clamp(c+s,ivec2(0),ivec2(${pn-1})),0); if(any(notEqual(clamp(c+s,ivec2(0),ivec2(${pn-1})),c+s)))a=vec4(0.);
    float sum=0., f=0.; for(int i=0;i<4;i++){ivec2 d=ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0), n=c+d; bool in_=n.x>=0&&n.y>=0&&n.x<${pn}&&n.y<${pn}&&texelFetch(uK,n,0).r>.5; vec4 b=in_?texelFetch(uA,clamp(n+s,ivec2(0),ivec2(${pn-1})),0):a; sum+=b.r; f+=b.b;}   // the edge of the pool throws waves back
    float v=a.g+(sum-4.*a.r)*${(1.1**2/Gs**2*go).toFixed(4)}; v*=.982; vec2 e=min(vU,1.-vU); v*=mix(.86,1.,smoothstep(0.,.06,min(e.x,e.y)));
    float h=(a.r+v*${go.toFixed(6)})*.998; gl_FragColor=vec4(clamp(h,-.25,.25),clamp(v,-4.,4.),min(1.6,mix(a.b,f*.25,.16)*.978),1.);}`});let e=Nt.w*Nt.h,t=new dt;t.setAttribute("position",new nt(new Float32Array(e*3),3));let i={transparent:!0,depthTest:!1,depthWrite:!1,blending:kc,blendSrc:oa,blendDst:oa,blendEquation:Er},s="varying vec3 vI; void main(){vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.)discard; float k=(1.-r)*(1.-r), m=k*(1.-4.*r); gl_FragColor=vec4(vI.x*m,vI.y*m,vI.z*k,0.);}";Zu=new Dt({...i,uniforms:{uP0:{value:null},uP1:{value:null},uV0:{value:null},uJ:{value:Nt.J},uC:Vs.c},vertexShader:`uniform sampler2D uP0,uP1,uV0,uJ; uniform vec2 uC; varying vec3 vI;
   void main(){ivec2 c=ivec2(gl_VertexID%${Nt.w},gl_VertexID/${Nt.w}); vec4 a=texelFetch(uP0,c,0), b=texelFetch(uP1,c,0), v=texelFetch(uV0,c,0), j=texelFetch(uJ,c,0); vec2 p=(j.xy+a.xz-uC)/${(bo/2).toFixed(1)}; vI=vec3(0.); gl_PointSize=1.;
    if(b.w<a.w&&a.y<.25&&max(abs(p.x),abs(p.y))<1.){float e=clamp(length(v.xyz)/5.,.1,1.3)*(v.w>.5?.35:1.); float f=fract(a.w*97.+v.x*31.); vI=vec3(0.,-.62*e/(.6+f),.022*e); gl_PointSize=${(.36/Gs).toFixed(2)}*(.45+.75*f); gl_Position=vec4(p,0.,1.);} else gl_Position=vec4(3.,3.,0.,1.);}`,fragmentShader:s}),jb=new Ds(t,Zu),jb.frustumCulled=!1;let r=new dt;Dp=new nt(new Float32Array(Yb*3),3),Np=new nt(new Float32Array(Yb*3),3),r.setAttribute("position",Dp),r.setAttribute("aI",Np),Mw=new Dt({...i,uniforms:{uC:Vs.c},vertexShader:`attribute vec3 aI; uniform vec2 uC; varying vec3 vI; void main(){vI=aI; gl_PointSize=position.z*${(2/Gs).toFixed(2)}; gl_Position=vec4((position.xy-uC)/${(bo/2).toFixed(1)},0.,1.);}`,fragmentShader:s}),Lp=new Ds(r,Mw),Lp.frustumCulled=!1}function mo(n,e,t,i,s,r=0){fo>=Yb||(Dp.setXYZ(fo,n,e,t),Np.setXYZ(fo,i,s,r),fo++)}var dI=new Dt({side:gt,depthTest:!1,depthWrite:!1,uniforms:{uC:Vs.c},vertexShader:`uniform vec2 uC; void main(){vec3 w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=vec4((w.xz-uC)/${(bo/2).toFixed(1)},0.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),Tw=new Cs,Yu=new L;function pI(){Ap.getWorldDirection(Yu);let n=Math.hypot(Yu.x,Yu.z)||1,e=Ap.position.x+Yu.x/n*6,t=Ap.position.z+Yu.z/n*6,i=Vs.c.value;if(th.uniforms.uShift.value.set(0,0),Math.hypot(e-i.x,t-i.y)<2.5)return;let s=Math.round(e/Gs)*Gs,r=Math.round(t/Gs)*Gs;th.uniforms.uShift.value.set(Math.max(-9999,Math.min(9999,Math.round((s-i.x)/Gs))),Math.max(-9999,Math.min(9999,Math.round((r-i.y)/Gs)))),i.set(s,r),mn.setRenderTarget(Kb),mn.clear(),mn.render(Tw,Ip)}var Fp=24,Aw=()=>({value:Array.from({length:Fp},()=>new Ve(0,0,0,0))}),Rw=Aw(),Cw=Aw(),Bp,zp;function Qb(n){let e={uOn:n.on,uM:n.mat,uR:n.tex,uT:pa,uS:{value:$b},uSim:Vs.tex,uSimOn:Vs.on,uC:Vs.c},t=i=>new Dt({uniforms:{...e,uJ:i},vertexShader:"varying vec3 vW; void main(){vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW; uniform float uOn,uT,uSimOn; uniform mat4 uM; uniform sampler2D uR,uSim; uniform vec3 uS; uniform vec2 uC; uniform vec4 uJ[${Fp}];
  ${Op}${ww}
  // slope of the surface: small wind waves, each layer turned and moving on its own. layers that are too fine to see from here become roughness
  vec2 waves(vec2 p,float px,float g0,out float rough){vec2 g=vec2(0.); rough=0.; float k=1.9,a=.052; mat2 m=mat2(.8,.6,-.6,.8); vec2 q=p; mat2 M=mat2(1.); for(int i=0;i<5;i++){float fi=float(i), w=1.-smoothstep(.12,.5,px*k); if(w>0.){vec3 n=nd(q*k+vec2(uT*(.75+.30*fi),uT*.27*(fi+1.))*(mod(fi,2.)<.5?-1.:1.)); g+=(n.yz*M)*a*w;} rough+=a*a*(1.-w*w); q=m*q; M=m*M; k*=2.05; a*=1.02;} float s=.45+.95*g0; rough*=s*s; return g*s;}
  float tile(vec2 p){vec2 f=abs(fract(p*3.3)-.5); float w=fwidth(p.x)*3.3+fwidth(p.y)*3.3; return 1.-smoothstep(.478-w,.478+w,max(f.x,f.y))*clamp(1.-w*2.,0.,1.);}
  float caus(vec2 p){vec2 w=vec2(nd(p*1.7+uT*.2).x,nd(p*1.7-uT*.23+9.).x)*.9; float a=nd(p*3.6+w+uT*.45).x*.7+nd(p*7.1-w).x*.3, b=nd(p*4.3-w-uT*.4+7.).x*.7+nd(p*8.3+w+3.).x*.3; return pow(1.-abs(a-b)*1.5,5.);}
  float wt(vec2 p){vec2 e=abs(p-uC)/${bo.toFixed(1)}; return uSimOn*smoothstep(.49,.40,max(e.x,e.y));}
  vec4 sim(vec2 p){return texture2D(uSim,(p-uC)/${bo.toFixed(1)}+.5);}
  void main(){vec3 V=normalize(cameraPosition-vW); float d=length(cameraPosition-vW); vec2 p=vW.xz; float px=d*.0016/max(V.y,.06), g0=gustAt(p,uT), rough; vec2 g=waves(p,px,g0,rough); float foam=0., lens=0.;
   float near=wt(p); if(near>0.){float e=max(${Gs.toFixed(4)},px*.7); vec4 s0=sim(p); float a=sim(p+vec2(e,0.)).r,b=sim(p-vec2(e,0.)).r,c=sim(p+vec2(0.,e)).r,f=sim(p-vec2(0.,e)).r; g+=vec2(a-b,c-f)/(2.*e)*near; foam=s0.b*near; lens=(4.*s0.r-a-b-c-f)/(e*e)*near;}
   // fountains outside the square: rings from a formula, uneven like the real ones
   if(near<1.)for(int i=0;i<${Fp};i++){vec4 j=uJ[i]; if(j.w<.01)continue; vec2 o=p-j.xy; float q=length(o); if(q>6.)continue; vec2 n=o/max(q,.001); float u=nd(p*1.9+j.z+uT*.6).x, A=.16*(1.-near)*min(1.,j.w)*exp(-q*.75)*smoothstep(.05,.5,q)*(.3+1.2*u); g+=n*A*(cos(q*17.-uT*13.+j.z+u*5.)+.6*cos(q*9.-uT*8.+u*4.)); foam=max(foam,(1.-near)*min(1.,j.w)*exp(-q*q/(.10+.12*j.w))*.9);}
   vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(V,N),.02), sg=sqrt(rough); vec3 r=reflect(-V,N); r.y=abs(r.y)+sg*.7;
   vec3 c=mix(${qb},vec3(.13,.36,1.15),pow(clamp(r.y,0.,1.),.6)); if(uOn>.5){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w, k=N.xz*vec2(.20,.42)*(1.+4./(1.+d*.2)); u=clamp(u+k+vec2(0.,sg*.10),.002,.998); c=mix(c,textureLod(uR,u,clamp(sg*18.,0.,3.)).rgb,.86);}
   float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
   // the floor, seen through moving water. waves gather the sunlight into bright lines
   vec3 t=refract(-V,N,.752); float dep=.40/max(-t.y,.2); vec2 fl=p+t.xz*dep; float w=tile(fl); vec3 bed=mix(vec3(.030,.075,.10),mix(vec3(.030,.125,.215),vec3(.048,.170,.275),h1(floor(fl*3.3))),w); bed*=.58+.55*caus(fl)+clamp(lens*.035,-.3,1.3); vec3 ab=exp(-vec3(1.6,.55,.30)*dep*1.35); vec3 deep=bed*ab*1.6+vec3(.006,.030,.055);
   c=mix(deep,c,clamp(F,0.,1.)); vec3 H=normalize(V+uS); float nh=max(dot(N,H),0.), sh=mix(900.,120.,clamp(sg*9.,0.,1.)); c+=vec3(9.,8.3,7.2)*pow(nh,sh)*(.2+F*3.)*2.*sh/900.+vec3(1.,.93,.8)*pow(nh,90.)*.07;
   // foam is made of bubbles: thick foam covers, thin foam breaks up into lace
   if(foam>.01){float b=nd(p*13.+g*.5+uT*.15).x*.55+nd(p*31.-uT*.2).x*.45, m1=smoothstep(b*1.1,b*1.1+.55,min(foam,.95)); c=mix(c,vec3(1.35,1.55,1.70)*(.62+.40*max(0.,dot(N,uS)))*(.72+.5*b),clamp(m1*.85+foam*.16,0.,.84));}
   float fg=smoothstep(150.,560.,d); c=mix(c,${qb},fg); gl_FragColor=vec4(c,1.);${Sw}}`});Bp=t(Rw),zp=t(Cw)}function ex(n,e){uI.push(n);let t=n.geometry.attributes.position,i=n.geometry.index,s=new L,r=o=>(s.fromBufferAttribute(t,i?i.getX(o):o).applyMatrix4(n.matrixWorld),[s.x,s.z]);for(let o=0,c=i?i.count:t.count;o<c;o+=3)Ew.push([r(o),r(o+1),r(o+2),e]);let a=new it(n.geometry,dI);a.matrixAutoUpdate=!1,a.matrix.copy(n.matrixWorld),a.frustumCulled=!1,Tw.add(a)}function xo(n,e){for(let[t,i,s,r]of Ew){let a=(u,h)=>(h[0]-u[0])*(e-u[1])-(h[1]-u[1])*(n-u[0]),o=a(t,i),c=a(i,s),l=a(s,t);if(o>=0&&c>=0&&l>=0||o<=0&&c<=0&&l<=0)return r}return null}var Nt={w:192,h:1,n:0,J:null,K:null},Up=[],nh=[],Jb,Ju;function Hp(n,e,t,i,s,r){let a=e==="rill"?Cw:Rw;n.slice(0,Fp).forEach((o,c)=>{let l=t+i*((c*.618+.13)%1);a.value[c].set(o[2],-o[3],c*2.1,l),Up.push({x:o[2],z:-o[3],y:o[4],h:l,n:s,nozzle:r,seed:c*2.1+(e==="rill"?50:0)})})}var Gp=ih?450:1300,mI=`
uniform sampler2D uP,uV,uJ,uK; uniform float uT; uniform vec4 uMe; uniform float uDt;
layout(location=0) out highp vec4 oP; layout(location=1) out highp vec4 oV;
${Op}
vec4 rnd(vec2 p,float t){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099)+fract(t*vec4(.731,.417,.913,.559))); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx);}
void main(){ivec2 c=ivec2(gl_FragCoord.xy); vec4 P=texelFetch(uP,c,0), V=texelFetch(uV,c,0), J=texelFetch(uJ,c,0), K=texelFetch(uK,c,0);
 if(J.z<.01){oP=vec4(0.);oV=vec4(0.);return;}
 float dt=uDt, h=J.z; bool mist=K.y>.95, core=K.y<.66; vec4 r=rnd(gl_FragCoord.xy,uT); vec4 r2=rnd(gl_FragCoord.yx+71.,uT*1.37+3.);
 // air: big drops hardly notice it, the closed column shields itself on the way up, mist goes where the wind goes
 float gu=gustAt(J.xy,uT); vec3 air=vec3(WD.x,0.,WD.y)*(.35+2.6*gu)*(.35+.4*clamp(P.y,0.,1.6)); vec3 q=V.xyz-air; float k=mist?2.4:core?(V.y>0.?.018:.10):mix(.07,.17,K.z); V.xyz-=(vec3(0.,${uo},0.)*(mist?.45:1.)+k*length(q)*q)*dt; vec3 at=P.xyz+V.xyz*dt; float age=P.w+dt;
 // you stand in the way: drops bounce off
 vec2 o=J.xy+at.xz-uMe.xz; float y=K.w+at.y-uMe.y, l=length(o); if(l<.30&&y>0.&&y<1.75&&uMe.w>.5){vec2 n=o/max(l,.01); at.xz+=n*(.31-l); float in_=dot(V.xz,n); V.xz+=n*(max(0.,-in_)*1.4+.5*r.x); V.y*=.55; V.xz+=(r.yz-.5)*.8;}
 bool down=at.y<0.&&V.y<0., gone=mist&&age>.8+1.3*K.z;
 if(!down&&!gone){oP=vec4(at,age);oV=V;return;}
 if(down&&!mist&&V.w<.5&&r.x<.38){   // a drop that lands throws up a few small ones
  float a=6.2832*r.y, s=.15+.75*r.z*r.z, e=min(1.,length(V.xyz)/5.); oV=vec4(cos(a)*s,(.5+1.7*r.w)*e,sin(a)*s,1.); oP=vec4(at.x,.004,at.z,0.); return;}
 // a new drop leaves the nozzle. the pressure is never quite steady, and drops that leave together share the same push
 float v0=sqrt(${(2*uo).toFixed(2)}*h)*(1.+.035*h), tt=uT-dt*r.w, z=J.w, pu=1.+.055*sin(tt*3.1+z*3.)+.045*sin(tt*7.7+z)+.035*sin(tt*19.+z*5.); vec2 sway=vec2(sin(tt*6.3+z)+.6*sin(tt*13.7+z*2.),cos(tt*5.6+z*2.)+.6*sin(tt*16.1+z))*.0085;
 float a=6.2832*r.x, sp=core?.030*sqrt(-log(max(r.y,.02))):.03+.105*r.y*r.y; float v=v0*pu*(core?mix(.70,1.,pow(r2.x,.55)):mix(.72,1.05,r2.x)); if(mist){v*=.8;sp=.05+.07*r.y;}
 oV=vec4((cos(a)*sp+sway.x)*v0,v,(sin(a)*sp+sway.y)*v0,0.); vec2 at0=vec2(cos(a),sin(a))*r2.y*.016*min(1.,h+.3); oP=vec4(vec3(at0.x,K.x,at0.y)+oV.xyz*dt*r.w,dt*r.w*.5);}`;function gI(){let n=Up.reduce((f,d)=>f+d.n,0);Nt.n=n,Nt.h=Math.ceil(n/Nt.w);let e=Nt.w*Nt.h,t=new Float32Array(e*4),i=new Float32Array(e*4),s=new Float32Array(e*4),r=new Float32Array(e*4),a=1,o=0,c=()=>(a=a*16807%2147483647)/2147483647;for(let f of Up)for(let d=0;d<f.n;d++,o++){t.set([f.x,f.z,f.h,f.seed],o*4),i.set([f.nozzle,c(),c(),f.y],o*4);let p=Math.sqrt(2*uo*f.h)*(.7+.3*c()),x=c()*2*p/uo;s.set([(c()-.5)*.1*x,Math.max(.01,p*x-uo/2*x*x),(c()-.5)*.1*x,x],o*4),r.set([0,p-uo*x,0,0],o*4)}let l=f=>{let d=new Is(f,Nt.w,Nt.h,Hn,wn);return d.needsUpdate=!0,d};Nt.J=l(t),Nt.K=l(i);let u={count:2,type:mn.extensions.has("EXT_color_buffer_float")?wn:Sn,format:Hn,minFilter:ft,magFilter:ft,depthBuffer:!1};nh=[new Ht(Nt.w,Nt.h,u),new Ht(Nt.w,Nt.h,u)],Jb=new Dt({glslVersion:Cu,depthTest:!1,depthWrite:!1,uniforms:{uP:{value:l(s)},uV:{value:l(r)},uJ:{value:Nt.J},uK:{value:Nt.K},uT:{value:0},uDt:{value:go},uMe:{value:new Ve}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:mI});let h=new Lc;h.setAttribute("position",new nt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),h.setIndex([0,1,2,0,2,3]),h.instanceCount=n,Ju=new it(h,new Dt({transparent:!0,depthWrite:!1,side:gt,uniforms:{uP:{value:null},uV:{value:null},uJ:{value:Nt.J},uK:{value:Nt.K},uLate:{value:0},uS:{value:$b}},vertexShader:`uniform sampler2D uP,uV,uJ,uK; uniform float uLate; uniform vec3 uS; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){ivec2 c=ivec2(gl_InstanceID%${Nt.w},gl_InstanceID/${Nt.w}); vec4 P=texelFetch(uP,c,0),V=texelFetch(uV,c,0),J=texelFetch(uJ,c,0),K=texelFetch(uK,c,0); bool mist=K.y>.95, core=K.y<.66, bit=V.w>.5; float h=J.z, age=P.w;
    vec3 rel=P.xyz+V.xyz*uLate; rel.y=max(rel.y,.003); vec3 w=vec3(J.x,K.w,J.y)+rel; vec4 mv=viewMatrix*vec4(w,1.); vec3 vv=(viewMatrix*vec4(V.xyz,0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x);
    float big=min(1.,.30+h*.45), s, len, a; vK=bit?0.:core?1.:mist?2.:0.;
    if(mist){s=(.09+.20*age)*big*(.6+.8*K.z); len=1.; a=.055*smoothstep(0.,.12,age)*(1.-smoothstep(.5,.8+1.3*K.z,age));}
    else if(core&&!bit){float up=clamp(rel.y/h,0.,1.); s=mix(.020,.050,smoothstep(0.,.5,up))*big*(.55+.9*K.z); if(V.y<0.)s*=.72; len=1.+min(sl*.017/s,5.); a=V.y>0.?.62:.50;}
    else {s=(bit?mix(.0035,.008,K.z):mix(.005,.0125,K.z*K.z))*(.55+.45*big); len=1.+min(sl*.010/s,7.); a=.92;}
    float px=-mv.z*.00085; if(s<px){a*=max(.25,s/px); s=px;} a*=smoothstep(.12,.5,-mv.z);
    mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vB=K.z; vA=a; vD=-mv.z; vL=.5+.5*dot(normalize(rel.xz+vec2(.0001)),normalize(uS.xz))*smoothstep(0.,.03,length(rel.xz)); gl_Position=projectionMatrix*mv;}`,fragmentShader:Pw})),Ju.frustumCulled=!1,Ju.renderOrder=3,Zb.add(Ju)}var Pw=`varying vec2 vU; varying float vA,vK,vB,vD,vL; ${ww}
 void main(){float r=dot(vU,vU); if(r>1.)discard; float a; vec3 c;
  if(vK>1.5){a=vA*(1.-r)*(1.-r); c=vec3(1.5,1.68,1.85);}
  else if(vK>.5){float n=nd(vU*vec2(1.7,2.3)+vB*91.).x; a=vA*smoothstep(1.05,.25,r+(n-.5)*1.1); c=mix(vec3(.60,.80,1.02),vec3(1.95,1.95,1.93),smoothstep(.1,.95,vL*.62+n*.45+vU.y*.08));}
  else {a=vA*smoothstep(1.,.45,r); float g=length(vU-vec2(-.3,.35)); c=mix(vec3(1.25,1.45,1.65),vec3(.50,.72,.95),smoothstep(.75,.0,r)*.75)+vec3(2.6,2.5,2.3)*smoothstep(.42,.05,g);}
  c=mix(c,${qb},smoothstep(150.,560.,vD)); gl_FragColor=vec4(c,a);${Sw}}`,kp=ih?900:2200,Vp=Array.from({length:kp},()=>({t:9,life:0})),Wb=0,Qu,eh,po,Iw=new Ve(0,-99,0,0);function bI(){let n=new Lc;n.setAttribute("position",new nt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),Qu=new ji(new Float32Array(kp*4),4),eh=new ji(new Float32Array(kp*4),4);for(let e of[Qu,eh])e.setUsage(Ru);n.setAttribute("aP",Qu),n.setAttribute("aV",eh),n.instanceCount=0,po=new it(n,new Dt({transparent:!0,depthWrite:!1,side:gt,vertexShader:`attribute vec4 aP,aV; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec3 vv=(viewMatrix*vec4(aV.xyz,0.)).xyz; float sl=length(vv.xy), s=aP.w, k=floor(aV.w), a=fract(aV.w); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x); float px=-mv.z*.00085; if(s<px){a*=max(.3,s/px);s=px;} a*=k<.5?smoothstep(.10,.55,-mv.z):smoothstep(.45,1.5,-mv.z); float len=k>1.5?1.:1.+min(sl*(k>.5?.016:.012)/s,8.); mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vA=a; vK=k; vB=fract(aP.w*977.); vL=.65; vD=-mv.z; gl_Position=projectionMatrix*mv;}`,fragmentShader:Pw})),po.frustumCulled=!1,po.renderOrder=3,Zb.add(po)}var yt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);function Rp(n,e,t,i,s,r,a,o,c=0){let l=Vp[Wb];Wb=(Wb+1)%kp,Object.assign(l,{x:n,y:e,z:t,vx:i,vy:s,vz:r,s:a,kind:o,t:-c,life:o===2?yt(.5,1.1):3,wy:xo(n,t)??-.02})}function Wp(n,e,t,i,s=0,r=0){let a=Math.min(1,i/5),o=Math.round((ih?.45:1)*(60+1150*a)),c=yt(6.28),l=.26+.1*a;mo(n,t,.7,-.15*a-.02,-2.2*a,.35+.6*a);for(let u=0;u<10;u++){let h=u*.628+c;mo(n+Math.cos(h)*.5,t+Math.sin(h)*.5,.22,.045*a,.5*a,.5*a)}$u.push([.17,()=>mo(n,t,.5,.07*a,2.9*a,.6*a)]);for(let u=0;u<o;u++){let h=yt(6.283),f=1+.45*Math.cos(h*7+c)+.25*Math.cos(h*12+c*2),d=yt(),p=(1.1+4.3*a)*(.22+.78*d*d**.4)*(.6+.4*f),x=(.5+1.5*a)*(.35+.75*yt())*(1.1-.35*d),m=l*yt(.75,1.2),g=u%2&&d<.8&&a>.12?1:0;Rp(n+Math.cos(h)*m,e+.01,t+Math.sin(h)*m,Math.cos(h)*x+s*.35,p*(g?.85:1),Math.sin(h)*x+r*.35,g?yt(.005,.018):.0014+.004*Math.random()**2.5,g,yt(.1))}for(let u=0;u<o*.22;u++){let h=yt(6.283),f=yt(.09);Rp(n+Math.cos(h)*f,e+.02,t+Math.sin(h)*f,yt(-.35,.35)+s*.2,yt(1.2,2.2+3*a),yt(-.35,.35)+r*.2,u%2?yt(.002,.006):yt(.012,.034),u%2?0:1,yt(.17,.28))}for(let u=0;u<46*a;u++){let h=yt(6.283);Rp(n+Math.cos(h)*.3,e+.1,t+Math.sin(h)*.3,Math.cos(h)*yt(.3,1),yt(.8,2.6),Math.sin(h)*yt(.3,1),yt(.1,.26),2,yt(.12))}}var $u=[],Ep=0,Tp=1;function tx(n,e,t,i,s,r){let a=Math.hypot(s,r);if(a<.15)return Ep=.3,!1;let o=Math.min(1,a/2.2),c=s/a,l=r/a;for(let f of[-1,1])mo(e+c*.24-l*f*.13,i+l*.24+c*f*.13,.17,0,1.9*o*n*60*.1,.035*o),mo(e-c*.18-l*f*.12,i-l*.18+c*f*.12,.16,0,-1.7*o*n*60*.1,.02*o);if(Ep+=a*n,Ep<.62)return!1;Ep=0,Tp=-Tp;let u=e+c*.3-l*Tp*.13,h=i+l*.3+c*Tp*.13;mo(u,h,.24,-.012,-.5*o,.35*o);for(let f=0;f<(ih?20:48)*o;f++){let d=yt(6.283),p=yt(.3,1);Rp(u+Math.cos(d)*.1,t+.01,h+Math.sin(d)*.1,Math.cos(d)*p*.8+c*p*1.3*o,yt(.5,1.9)*o,Math.sin(d)*p*.8+l*p*1.3*o,f%4?yt(.0018,.0055):yt(.008,.02),f%4?0:1,yt(.05))}return!0}function xI(n){for(let e=$u.length-1;e>=0;e--)($u[e][0]-=n)<=0&&($u[e][1](),$u.splice(e,1));for(let e of Vp){if(e.t>=e.life||(e.t+=n,e.t<0))continue;let t=.35+2.6*tl(e.x,e.z),i=e.kind===2?2.2:e.kind?.05:.11,s=e.vx-Cp*t*.6,r=e.vz-Pp*t*.6,a=Math.hypot(s,e.vy,r)*i;e.vx-=s*a*n,e.vy-=(uo*(e.kind===2?.35:1)+e.vy*a)*n,e.vz-=r*a*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<e.wy&&e.vy<0&&(xo(e.x,e.z)!==null&&e.kind!==2&&mo(e.x,e.z,e.kind?.1:.07,0,e.kind?-.45:-.28,e.kind?.16:.05),e.life=0)}}function vI(n){let e=0;for(let t of Vp)t.t>=t.life||t.t<0||(Qu.setXYZW(e,t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n,t.kind===2?t.s*(1+t.t*1.5):t.s),eh.setXYZW(e,t.vx,t.vy,t.vz,t.kind+(t.kind===2?.12*(1-t.t/t.life):t.kind?.62:.85)),e++);po.geometry.instanceCount=e,po.visible=e>0,e&&(Qu.needsUpdate=eh.needsUpdate=!0)}var Lw={palm:[6.6,.34,.34,.3,0,2],tree:[2.9,.085,.85,.055,.34,0],o_tree:[6.2,.2,.46,.15,.36,0],o_weep:[5.6,.17,.42,.13,.2,1],o_orch:[2.8,.08,.8,.06,.34,0],o_shrub:[.75,.035,1.3,.02,.3,0],o_bush:[.95,.03,1.2,.018,.28,0],o_bushf:[.8,.03,1.2,.018,.28,0],o_bushg:[1.5,.05,1,.025,.28,0],o_thuja:[1,.035,1.5,.01,.16,0]},nx=Object.keys(Lw),yI=`${Op}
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
}`;function _I(n){let e=n.index,t=n.attributes.position,i=t.count,s=new Int32Array(i).map((c,l)=>l),r=c=>{for(;s[c]!==c;)c=s[c]=s[s[c]];return c};for(let c=0;c<e.count;c+=3){let l=r(e.getX(c));s[r(e.getX(c+1))]=l,s[r(e.getX(c+2))]=l}let a=new Float32Array(i*4),o=new Float32Array(i*4);for(let c=0;c<i;c++){let l=r(c)*4;a[l]+=t.getX(c),a[l+1]+=t.getY(c),a[l+2]+=t.getZ(c),a[l+3]++}for(let c=0;c<i;c++){let l=r(c)*4,u=a[l+3],h=Math.sin((a[l]*12.99+a[l+1]*78.23+a[l+2]*37.72)/u)*43758.5;o.set([a[l]/u,a[l+1]/u,a[l+2]/u,h-Math.floor(h)],c*4)}n.setAttribute("aCard",new nt(o,4))}function ix(n,e){let t=Lw[e.replace("~lo","")];if(!t)return;let i=n.material,s=i.clone(),r=i.onBeforeCompile,a=i.customProgramCacheKey(),o=t[5]!==2&&/^img:o_(leaf|shade|weep|flora)/.test(i.name);o&&_I(n.geometry),o&&(s.defines={...s.defines,USE_CARD:""});let c={value:new Ve(...t)},l={value:new xe(t[4],t[5])};s.onBeforeCompile=(u,h)=>{r.call(s,u,h),Object.assign(u.uniforms,{uT:pa,uTree:c,uLeaf:l}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+yI).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 swayed=position; sway(swayed,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=swayed;")},s.customProgramCacheKey=()=>a+"wind"+(o?1:0),n.material=s}function sx(n,e,t){mn=n,Zb=e,Ap=t}function rx(){if(bI(),el=Up.length>0&&(mn.extensions.has("EXT_color_buffer_float")||mn.extensions.has("EXT_color_buffer_half_float")),el&&(gI(),fI(),Vs.on.value=1),pa.value=1,el)for(let n=0;n<70;n++)Dw()}function Dw(){let n=mn.autoClear,e=mn.getRenderTarget();if(mn.autoClear=!1,pa.value=(pa.value+go)%7200,el){let t=Jb.uniforms,[i,s]=nh;t.uT.value=pa.value,t.uMe.value.copy(Iw),_w(Jb,s),Zu.uniforms.uP0.value=t.uP.value,Zu.uniforms.uV0.value=t.uV.value,t.uP.value=s.textures[0],t.uV.value=s.textures[1],Zu.uniforms.uP1.value=s.textures[0],nh=[s,i],pI(),th.uniforms.uA.value=ho[0].texture,_w(th,ho[1]),ho.reverse(),mn.setRenderTarget(ho[0]),mn.render(jb,Ip),fo&&(Lp.geometry.setDrawRange(0,fo),Dp.needsUpdate=Np.needsUpdate=!0,mn.render(Lp,Ip))}fo=0,xI(go),mn.setRenderTarget(e),mn.autoClear=n}function ax(n,e,t,i){let s=Math.min(.07,Math.max(0,n-yw));yw=n,Iw.set(e,t,i,1),ju+=s;let r=0;for(;ju>=go&&r++<5;)ju-=go,Dw();if(el){Vs.tex.value=ho[0].texture;let a=Ju.material.uniforms;a.uP.value=nh[0].textures[0],a.uV.value=nh[0].textures[1],a.uLate.value=ju}po&&vI(ju)}var MI={get ok(){return el},get drops(){return Nt.n},get bits(){return Vp.filter(n=>n.t<n.life).length},read(){let n=new Float32Array(pn*pn*4),e=new Uint16Array(pn*pn*4);mn.readRenderTargetPixels(ho[0],0,0,pn,pn,e);for(let t=0;t<e.length;t++)n[t]=pu.fromHalfFloat(e[t]);return n},SIM:pn,SIZE:bo,centre:Vs.c.value};var dx={};oi(dx,{again:()=>fx,debug:()=>EI,init:()=>lx,paint:()=>ux,reach:()=>Kp,show:()=>hx});var Ws=48,wI=640,qp={x0:-8.5,x1:48.5,y0:-4,y1:22},kw=[0,2.75,5.3,8.55,11.8,-3.5],_o=new Map,ma=new fs,cx="#24303a",SI=new tn({color:cx,side:hn,toneMapped:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-400}),mi=null,Ow,yo,Bw=[0,0,0],Xp=0,vo=0,Nw="",Fw=0;function lx(n){mi=n,yo=mi.canvas,Ow=yo.getContext("2d")}var zw=n=>{let e=0;return n<-1.2?5:(kw.forEach((t,i)=>{i<5&&n>t-1.2&&(e=i)}),e)};function Uw(n,e,t,i,s,r,a,o,c){let{R:l,sc:u}=mi,h=l.getDrawingBufferSize(new xe),f=l.getPixelRatio(),d=Math.min((i-e)/(s-t)*wI*(c?1.1:1),h.x),p=Math.floor(Math.min(d,h.y*(i-e)/(s-t))),x=Math.floor(p*(s-t)/(i-e));Object.assign(ma,{left:-(i-e)/2,right:(i-e)/2,top:(s-t)/2,bottom:-(s-t)/2,near:a,far:o}),ma.position.set((e+i)/2,r,-(t+s)/2),ma.rotation.set(-Math.PI/2,0,0),ma.updateProjectionMatrix(),ma.updateMatrixWorld();let{near:m,far:g}=u.fog,v=l.toneMappingExposure,S=mi.U.on.value,M=l.autoClear,_=l.getClearColor(new Me),y=mi.sky;u.fog.near=1e7,u.fog.far=2e7,mi.U.on.value=0,y.visible=!1,l.toneMappingExposure=c?1.25:.8,l.setClearColor(cx),mi.lod(!1,ma),l.setViewport(0,0,p/f,x/f),l.setScissor(0,0,p/f,x/f),l.setScissorTest(!0),l.clear(),l.autoClear=!1,l.render(u,ma),c&&(u.overrideMaterial=SI,l.render(u,ma),u.overrideMaterial=null);let b=document.createElement("canvas");b.width=p,b.height=x,b.getContext("2d").drawImage(l.domElement,0,l.domElement.height-x,p,x,0,0,p,x),l.setScissorTest(!1),l.setViewport(0,0,h.x/f,h.y/f),l.autoClear=M,l.setClearColor(_),l.toneMappingExposure=v,y.visible=!0,mi.U.on.value=S,u.fog.near=m,u.fog.far=g,_o.set(n,{c:b,x0:e,y0:t,x1:i,y1:s})}function ux(){if(!mi)return;let[n,e,t]=Bw,i=mi.outside();if(Xp--,!i){let c=zw(t),l="f"+c;_o.has(l)||(Uw(l,qp.x0,qp.y0,qp.x1,qp.y1,kw[c]+2.15,.01,c===1?5.2:2.6,!0),Xp=20);return}let s=null,r=46,a=Math.floor(n/Ws),o=Math.floor(e/Ws);for(let c=a-1;c<=a+1;c++)for(let l=o-1;l<=o+1;l++){if(_o.has(c+","+l))continue;let u=Math.hypot(Math.max(c*Ws-n,0,n-(c+1)*Ws),Math.max(l*Ws-e,0,e-(l+1)*Ws));u<r&&(r=u,s=[c,l])}s&&(r===0||Xp<=0)&&(Uw(s.join(),s[0]*Ws,s[1]*Ws,(s[0]+1)*Ws,(s[1]+1)*Ws,95,1,130,!1),Xp=8)}function hx(n,e,t,i){Bw=[n,e,t];let s=performance.now();if(!mi||s-Fw<30)return;Fw=s;let r=mi.outside(),a=zw(t),o=yo.clientWidth;if(!o)return;let c=Math.min(devicePixelRatio||1,2),l=Math.round(o*c);yo.width!==l&&(yo.width=yo.height=l);let u=r?27:10.5;vo=vo?vo+(u-vo)*.12:u;let h=l/2/vo,f=Ow;f.setTransform(1,0,0,1,0,0),f.fillStyle=cx,f.fillRect(0,0,l,l),f.imageSmoothingQuality="high",f.translate(l/2,l/2),f.rotate(i),f.scale(h,h);let d=M=>f.drawImage(M.c,M.x0-n,-(M.y1-e),M.x1-M.x0+.05,M.y1-M.y0+.05),p=vo*1.02;for(let[M,_]of _o)M[0]!=="f"&&_.x1>n-p&&_.x0<n+p&&_.y1>e-p&&_.y0<e+p&&d(_);if(!r){f.fillStyle="rgba(20,28,36,.62)",f.fillRect(-p*2,-p*2,p*4,p*4);let M=_o.get("f"+a);M&&d(M)}for(let[M,_,y,b]of mi.dots?.()??[])Math.hypot(M-n,_-e)>Kp()||(f.globalAlpha=Math.abs(y-t)>2.2?.4:1,f.beginPath(),f.arc(M-n,e-_,4.2*l/132/h,0,7),f.fillStyle=b,f.fill(),f.lineWidth=1.6*l/132/h,f.strokeStyle="#fff",f.stroke());f.globalAlpha=1,f.setTransform(1,0,0,1,l/2,l/2);let x=l/132,m=i+Math.PI/2-.119,g=l/2-9*x;f.fillStyle="#fff",f.font=`700 ${10.5*x}px system-ui,sans-serif`,f.textAlign="center",f.textBaseline="middle",f.lineWidth=3*x,f.strokeStyle="rgba(16,24,32,.75)",f.strokeText("N",Math.sin(m)*g,-Math.cos(m)*g),f.fillText("N",Math.sin(m)*g,-Math.cos(m)*g);let v=f.createRadialGradient(0,0,0,0,0,34*x);v.addColorStop(0,"rgba(255,255,255,.75)"),v.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=v,f.beginPath(),f.moveTo(0,0),f.arc(0,0,34*x,-Math.PI/2-.62,-Math.PI/2+.62),f.fill(),f.beginPath(),f.arc(0,0,5.2*x,0,7),f.fillStyle="#e5482d",f.fill(),f.lineWidth=2*x,f.strokeStyle="#fff",f.stroke();let S="Map. You are "+(r&&t<2?"outside":"on: "+mi.level(t));S!==Nw&&(Nw=S,yo.setAttribute("aria-label",S))}var Kp=()=>vo*.94;function fx(){_o.clear()}var EI={tiles:_o};var _x={};oi(_x,{init:()=>vx,show:()=>yx});var Pi={tops:[{id:"tee",name:"T-shirt",src:"male_casualsuit04",print:1,colour:"#26282c"},{id:"fit",on:"f",name:"Fitted T-shirt",src:"female_casualsuit01",print:1,colour:"#c9d6cf"},{id:"long",name:"Long sleeves",src:"male_casualsuit02",print:1,colour:"#3f6b57"},{id:"hoodie",back:1,name:"Staff hoodie",src:"male_casualsuit02",own:1,colour0:"#26282c"},{id:"check",name:"Check shirt",src:"male_casualsuit03",own:1,gray:"dye"},{id:"blouse",on:"f",name:"Blouse",src:"female_elegantsuit01",colour:"#e8e2d4"},{id:"field",name:"Field jacket",src:"male_casualsuit05",own:1,gray:"solid"},{id:"suit",name:"Suit jacket",src:"male_elegantsuit01",own:1,gray:"solid",key:1},{id:"dinner",name:"Dinner jacket",src:"toigo_suit_with_dinner_jacket",own:1,gray:"solid",key:1},{id:"double",on:"f",name:"Double breasted",src:"toigo_female_double-breasted_suit",own:1,gray:"solid",key:1},{id:"blazer",on:"f",name:"Fitted blazer",src:"toigo_female_suit",own:1,gray:"solid",key:1},{id:"shirt",name:"Shirt and jeans",src:"male_casualsuit01",own:1,gray:"dye",whole:1},{id:"overall",name:"Overalls",src:"male_worksuit01",own:1,gray:"dye",whole:1},{id:"robe",on:"f",name:"Robe",src:"mindfront_kimono",own:1,gray:"dye",whole:1},{id:"dress",on:"f",name:"Long dress",src:"aethelraed_flapper_dress",own:1,gray:"solid",whole:1},{id:"midi",on:"f",name:"Midi dress",src:"toigo_halter_dress_midi",own:1,gray:"solid",whole:1}],legs:[{id:"jeans",name:"Jeans",src:"male_casualsuit04",own:1,gray:"dye"},{id:"leggings",name:"Leggings",src:"female_sportsuit01",colour:"#2e3138"},{id:"pleat",name:"Suit trousers",src:"male_elegantsuit01",own:1,gray:"solid"},{id:"skirt",on:"f",name:"Skirt",src:"female_elegantsuit01",own:1,gray:"solid"},{id:"pencil",on:"f",name:"Pencil skirt",src:"toigo_female_suit",own:1,gray:"solid"}],shoes:[{id:"s1",name:"Brown leather shoes",src:"shoes01",own:1},{id:"s2",name:"Camouflage trainers",src:"shoes02",own:1},{id:"s3",name:"Black shoes",src:"shoes03",own:1},{id:"s4",name:"Black shoes with socks",src:"shoes04",own:1},{id:"s5",name:"Striped trainers",src:"shoes05",own:1},{id:"s6",name:"Blue trainers",src:"shoes06",own:1}],hair:[{id:"bald",name:"No hair",src:""},{id:"crop",on:"m",name:"Cropped",src:"short04"},{id:"short",on:"m",name:"Short",src:"short01"},{id:"fringe",on:"m",name:"Short fringe",src:"short02"},{id:"swept",name:"Swept",src:"short03"},{id:"slick",on:"m",name:"Slicked back",src:"culturalibre_hair_02"},{id:"tousled",on:"m",name:"Tousled",src:"culturalibre_hair_05"},{id:"afro",name:"Afro",src:"afro01"},{id:"bob",on:"f",name:"Bob",src:"bob02"},{id:"layers",on:"f",name:"Layered bob",src:"bob01"},{id:"blunt",on:"f",name:"Blunt bob",src:"toigo_blunt_bob"},{id:"bangs",on:"f",name:"Bob with fringe",src:"toigo_blunt_bob_with_bangs"},{id:"angled",on:"f",name:"Angled bob",src:"toigo_inverted_bob"},{id:"curl",on:"f",name:"Curled bob",src:"toigo_curled_under_bob_with_bangs"},{id:"pony",on:"f",back:1,name:"Ponytail",src:"ponytail01"},{id:"braid",on:"f",back:1,name:"Braid",src:"braid01"},{id:"twin",on:"f",back:1,name:"Two braids",src:"elvs_double_mh_braid"},{id:"crown",on:"f",back:1,name:"Braided bun",src:"elvs_reverse_french_braid_bun"},{id:"bun",on:"f",back:1,name:"Low bun",src:"rehmanpolanski_hair_bun_brown"},{id:"wavy",on:"f",name:"Long",src:"long01"},{id:"sleek",on:"f",name:"Long and straight",src:"culturalibre_hair_01"}],eyes:[{id:"darkbrown",name:"Dark brown",src:"darkbrown"},{id:"blackbrown",name:"Black brown",src:"blackbrown"},{id:"brown",name:"Brown",src:"brown"},{id:"brownlight",name:"Light brown",src:"brownlight"},{id:"green",name:"Green",src:"green"},{id:"bluegreen",name:"Blue green",src:"bluegreen"},{id:"grey",name:"Grey",src:"grey"},{id:"lightblue",name:"Light blue",src:"lightblue"},{id:"blue",name:"Blue",src:"blue"},{id:"deepblue",name:"Violet",src:"deepblue"},{id:"ice",name:"Pale green",src:"ice"}],colours:{cloth:["#f2f2ee","#c9c1b2","#8d9196","#26282c","#7c1f2b","#c0392f","#d8712f","#d8a13c","#a3de83","#3f6b57","#4f9a94","#7fb2d6","#33507a","#1d2747","#6a4a86","#d79aa8","#7b4a3a"],hair:["#1c1614","#2a2220","#3a2419","#5b3a26","#8a6844","#c49a5c","#e4cf9c","#a4553a","#77716c","#d6d3ce","#33507a","#4f9a94","#6a4a86","#c04f7a"],skin:["#eac3aa","#ddae8c","#c99672","#b97f58","#95603f","#74462d","#55321f","#3b241a"]},cast:[{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"fringe",eyes:"brown",topc:"#26282c",hairc:"#2a2220",beard:.5,print:1},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"sleek",eyes:"brownlight",topc:"#7b4a57",legsc:"#8b8782",hairc:"#3a2419"},{sex:"m",top:"tee",legs:"jeans",shoes:"s3",hair:"short",eyes:"darkbrown",topc:"#d8a13c",hairc:"#1c1614",beard:.35},{sex:"f",top:"fit",legs:"jeans",shoes:"s4",hair:"pony",eyes:"green",topc:"#c9d6cf",hairc:"#4a3022"},{sex:"m",top:"tee",legs:"jeans",shoes:"s2",hair:"tousled",eyes:"darkbrown",topc:"#e6e3dc",hairc:"#2a2220",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"afro",eyes:"darkbrown",topc:"#e8e2d4",legsc:"#3a3d44",hairc:"#241a17"},{sex:"m",top:"shirt",legs:"jeans",shoes:"s5",hair:"crop",eyes:"brownlight",hairc:"#8a6844",beard:.3},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"crown",eyes:"darkbrown",topc:"#cfc4b0",legsc:"#2e3138",hairc:"#241a17",glasses:1},{sex:"m",top:"check",legs:"jeans",shoes:"s1",hair:"crop",eyes:"darkbrown",hairc:"#2a2220",beard:.75},{sex:"f",top:"blazer",legs:"pencil",shoes:"s6",hair:"wavy",eyes:"brown",hairc:"#3a2419"},{sex:"m",top:"suit",legs:"pleat",shoes:"s3",hair:"slick",eyes:"brown",hairc:"#77716c",beard:.4},{sex:"f",top:"fit",legs:"jeans",shoes:"s2",hair:"braid",eyes:"darkbrown",topc:"#b5483f",hairc:"#201715"},{sex:"m",top:"field",legs:"jeans",shoes:"s4",hair:"short",eyes:"darkbrown",hairc:"#1d1614"},{sex:"f",top:"fit",legs:"jeans",shoes:"s5",hair:"bob",eyes:"blue",topc:"#33507a",legsc:"#4a4a50",hairc:"#a4553a"},{sex:"m",top:"overall",legs:"jeans",shoes:"s3",hair:"fringe",eyes:"brown",hairc:"#4a423d",beard:.9},{sex:"f",top:"long",legs:"jeans",shoes:"s6",hair:"angled",eyes:"darkbrown",topc:"#3c5a52",legsc:"#c9c1b2",hairc:"#2a2220"},{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"crop",eyes:"blue",topc:"#3f6b57",hairc:"#4b3527",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"bun",eyes:"darkbrown",topc:"#4f9a94",hairc:"#1f1715"},{sex:"m",top:"tee",legs:"jeans",shoes:"s4",hair:"tousled",eyes:"darkbrown",topc:"#8f3f3a",hairc:"#1d1a1a"},{sex:"f",top:"fit",legs:"jeans",shoes:"s1",hair:"bangs",eyes:"darkbrown",topc:"#e0c9c9",hairc:"#1e1a1c"}]};var px=Pi.cast.length,jp=n=>`hsl(${30+Math.round(n*111)%300} 72% 46%)`,AI=["top","legs","shoes","hair"],RI=["topc","legsc","shoesc","hairc","skin"],CI={top:"tops",legs:"legs",shoes:"shoes",hair:"hair",eyes:"eyes"},PI={top:"tee",legs:"jeans",shoes:"s1",hair:"crop"},II=["eyes","beard","glasses","print"],mx=n=>Pi[CI[n]],Ir=(n,e)=>mx(n).find(t=>t.id===e);function ga(n){if(!n||typeof n!="object")return null;let e={};for(let t of AI)Ir(t,n[t])&&(e[t]=n[t]);for(let t of RI)typeof n[t]=="string"&&/^#[0-9a-f]{6}$/i.test(n[t])&&(e[t]=n[t].toLowerCase());return Object.keys(e).length?e:null}var Mo=(n,e)=>{let t=Pi.cast[n]??Pi.cast[0],i={...PI,...e??t};for(let s of II)i[s]=t[s];return i},Pr={wide:10,w:144,h:160,parts:["cast","tops","legs","shoes","hair"]},Hw=(n,e)=>{for(let t of Pr.parts){if(t===n)return[e%Pr.wide,Math.floor(e/Pr.wide)];e+=Pi[t].length}},gx=Pr.parts.reduce((n,e)=>n+Pi[e].length,0);var bx={school:{at:[22,-3],say:"The school is this way",here:[[-20,-66],[60,-66],[60,30],[-20,30]]},dorms:{at:[165,-345],say:"The student residence is this way",here:[[103,-226],[103,-218],[116,-212],[172,-216],[228,-223],[213,-326],[250,-337],[241,-396],[213,-390],[192,-558],[76,-540],[97,-459],[114,-337],[119,-284]]}},Gw=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[a,o]=t[s],[c,l]=t[r];o>e!=l>e&&n<(c-a)*(e-o)/(l-o)+a&&(i=!i)}return i},LI=matchMedia("(prefers-reduced-motion: reduce)"),nl=n=>Math.atan2(Math.sin(n),Math.cos(n)),ah=n=>(nl(n)*180/Math.PI).toFixed(1),$p=(n,e)=>{n.was!==e&&n.setAttribute("transform",n.was=e)},Jp,Ww,qw,Xw,xx={},sh="",wo=0,Vw=0,Yp=new Map;function vx(n,e={}){Jp=n,xx=e,Ww=n.querySelector(".pin"),qw=n.querySelector(".icon"),Xw=n.querySelector(".others")}var DI=.245,NI=.085,FI=.14,UI=[.15,.2],kI=[.3,.38];function OI(n){n.sort((r,a)=>r.dir-a.dir);let e=0,t=-1;n.forEach((r,a)=>{let o=n[(a||n.length)-1],c=a?r.dir-o.dir:r.dir-o.dir+Math.PI*2;c>t&&(t=c,e=a)});let i=[],s=null;for(let r=0;r<n.length;r++){let a=n[(e+r)%n.length],o=s?.at(-1),c=o&&rh.get(a.id)!==void 0&&rh.get(a.id)===rh.get(o.id)?1:0;s&&nl(a.dir-o.dir)<UI[c]&&nl(a.dir-s[0].dir)<kI[c]?s.push(a):i.push(s=[a])}return rh.clear(),i.map(r=>{let a=Math.min(...r.map(o=>o.id));for(let o of r)rh.set(o.id,a);return{key:a,n:r.length,look:r[0].look,true:Math.atan2(r.reduce((o,c)=>o+Math.sin(c.dir),0),r.reduce((o,c)=>o+Math.cos(c.dir),0))}})}var rh=new Map;function BI(){let n=document.createElementNS("http://www.w3.org/2000/svg","g");return n.innerHTML='<g class="size"><path stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><text text-anchor="middle" dy=".36em" fill="#fff"/></g>',Xw.append(n),{g:n,path:n.querySelector("path"),text:n.querySelector("text"),side:0,at:null,was:""}}function zI(n,e,t,i){let s=xx.reach?.()??0,r={1:[],[-1]:[]},a=[],o=new Set;for(let c of xx.people?.()??[]){let l=c.now.x-n,u=c.now.y-e;Math.hypot(l,u)>s&&a.push({id:c.id,look:c.look,dir:Math.atan2(l,u)})}for(let c of OI(a)){let l=Yp.get(c.key);l||Yp.set(c.key,l=BI()),o.add(c.key),l.true=c.true,l.half=c.n>1?FI:NI;let u=c.n+"|"+c.look;if(l.was!==u){l.was=u;let f=c.n>1;l.path.setAttribute("d",f?"M0-16.5 7.2-5.4A9 9 0 1 1-7.2-5.4Z":"M0-12 4.9-3.5A6 6 0 1 1-4.9-3.5Z"),l.path.setAttribute("fill",f?"#16201b":jp(c.look)),l.text.textContent=f?c.n:"",l.g.dataset.n=c.n}let h=nl(l.true-wo);(!l.side||Math.abs(h)>.43)&&(l.side=h<0?-1:1),l.off=h*l.side,r[l.side].push(l)}for(let[c,l]of Yp)o.has(c)||(l.g.remove(),Yp.delete(c));for(let c of[1,-1]){let l=DI;for(let u of r[c].sort((h,f)=>h.off-f.off)){let h=Math.max(u.off,l+u.half),f=wo+h*c;l=h+u.half,u.at=u.at===null?f:u.at+nl(f-u.at)*i,$p(u.g,`rotate(${ah(u.at+t)}) translate(0 -70) rotate(${ah(u.true-u.at)})`),$p(u.text,`rotate(${ah(-u.true-t)})`)}}}function yx(n,e,t){if(!Jp)return;let i=performance.now(),s=Math.min(.1,(i-Vw)/1e3);Vw=i;let r=Gw(n,e,bx.school.here)?"dorms":Gw(n,e,bx.dorms.here)?"school":sh||"school",a=bx[r],o=Math.atan2(a.at[0]-n,a.at[1]-e),c=!sh,l=LI.matches?1:1-Math.exp(-s*7);r!==sh&&(sh=r,Jp.dataset.to=sh,Jp.setAttribute("aria-label",a.say)),wo=c?o:wo+nl(o-wo)*l,$p(Ww,`rotate(${ah(wo+t)}) translate(0 -64)`),$p(qw,`rotate(${ah(-wo-t)})`),zI(n,e,t,l)}var Lm={};oi(Lm,{call:()=>Kv,chat:()=>Yv,debug:()=>BL,door:()=>jv,dots:()=>ty,enter:()=>ey,init:()=>Jv,live:()=>tr,near:()=>Rm,net:()=>Vv,people:()=>Xv,preview:()=>$v,self:()=>Zv,sits:()=>Pm,some:()=>Cm,update:()=>pl,wear:()=>Qv});var HI={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array},So=new Map,Qp=(n,e)=>(So.has(n)||So.set(n,e().catch(t=>{throw So.delete(n),t})),So.get(n)),em=n=>Qp(n,async()=>{let e=await Rr(await Wt("people:"+n)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s={h:i},r=4+t;for(let[a,o,c,l]of i.arrays){let u=HI[o],h=c*u.BYTES_PER_ELEMENT,f=new Uint8Array(l*h);for(let d=0;d<h;d++)for(let p=0;p<l;p++)f[p*h+d]=e[r+d*l+p];r+=l*h,s[a]=new u(f.buffer)}return s}),wx=n=>Qp("avif:"+n,()=>Wt("people:"+n+":pic")),GI=n=>Qp("pic:"+n,async()=>{let e=new zt(await gp(await wx(n)));return e.colorSpace=xt,e.flipY=!1,e.anisotropy=4,e.needsUpdate=!0,e}).catch(e=>{throw So.delete("avif:"+n),e}),Zp=new Map,ch=new Set,VI=n=>{Zp.set(n,(Zp.get(n)??0)+1),ch.delete(n)},Kw=n=>{let e=Zp.get(n)-1;if(Zp.set(n,e),!e)for(ch.add(n);ch.size>12;){let[t]=ch;ch.delete(t),So.get("pic:"+t)?.then(i=>{i.dispose(),i.image?.close?.()},()=>{}),So.delete("pic:"+t)}},Yw=(n,e)=>{for(let t=e;t<n.length;t++)n[t]+=n[t-e];return n},Jw=()=>em("base").then(n=>(n.sum??=Yw(n.mean,3),n)),$w=n=>Qp("body:"+n,async()=>{let[e,t]=await Promise.all([Jw(),em("body_"+n)]),i=Yw(t.pos,3),s=new Float32Array(i.length);for(let r=0;r<i.length;r++)s[r]=(e.sum[r]+i[r])*e.h.step;return{P:s,h:t.h}});function Mx(n,e,t){let i=new Float32Array(n.length);for(let s=0;s<e.length;s+=3){let r=t[e[s]]*3,a=t[e[s+1]]*3,o=t[e[s+2]]*3,c=n[a]-n[r],l=n[a+1]-n[r+1],u=n[a+2]-n[r+2],h=n[o]-n[r],f=n[o+1]-n[r+1],d=n[o+2]-n[r+2],p=l*d-u*f,x=u*h-c*d,m=c*f-l*h;for(let g of[r,a,o])i[g]+=p,i[g+1]+=x,i[g+2]+=m}return i}function WI(n,e){let t=n.ref.length/3,i=new Float32Array(t*3),s=n.h.wide,r=n.h.off,a=[0,1,2].map(o=>{let c=n.h.scale?.[o];return n.h.scale?c?Math.abs(e[c[0]*3+o]-e[c[1]*3+o])/c[2]:.1:1});for(let o=0;o<t;o++){let c=n.w[o*2]*s,l=n.w[o*2+1]*s,u=1-c-l,h=n.ref[o*3]*3,f=n.ref[o*3+1]*3,d=n.ref[o*3+2]*3;for(let p=0;p<3;p++)i[o*3+p]=e[h+p]*c+e[f+p]*l+e[d+p]*u+n.off[o*3+p]*r*a[p]}return i}function jw({X:n,g:e},t,i,s,r=()=>!0){let a=e.src,o=Mx(n,e.idx.subarray(0,e.h.lod[0]),a),c=[],l=9,u=-9;for(let p=0;p<t.length/3;p++)r(p)&&(l=Math.min(l,t[p*3+1]),u=Math.max(u,t[p*3+1]));let h=(p,x)=>{if(p[1]<l-.03||p[1]>u+.03)return;let m=Math.hypot(...x)||1;c.push(...p,x[0]/m,x[1]/m,x[2]/m)},f=(p,x)=>[p[x*3],p[x*3+1],p[x*3+2]];for(let p=0;p<n.length/3;p++)h(f(n,p),f(o,p));for(let p=0;p<e.h.lod[0];p+=3){let x=[0,1,2].map(g=>a[e.idx[p+g]]),m=g=>[0,1,2].map(v=>x.reduce((S,M)=>S+g[M*3+v],0)/3);h(m(n),m(o))}let d=new Float32Array(c);for(let p=0;p<t.length/3;p++){if(!r(p))continue;let x=p*3,m=t[x],g=t[x+1],v=t[x+2],S=i[x],M=i[x+1],_=i[x+2],y=.0036,b=-1;for(let F=0;F<d.length;F+=6){let D=m-d[F],I=g-d[F+1],k=v-d[F+2],z=D*D+I*I+k*k;z>.0036||S*d[F+3]+M*d[F+4]+_*d[F+5]<=0||z<y&&(y=z,b=F)}if(b<0)continue;let w=(m-d[b])*d[b+3]+(g-d[b+1])*d[b+4]+(v-d[b+2])*d[b+5],P=Math.sqrt(Math.max(0,y-w*w)),R=Math.min(0,-s-w)*(1-Math.min(1,Math.max(0,(P-.012)/.04)));for(let F=0;F<3;F++)t[x+F]+=d[b+3+F]*R}}var qI={skin:"vec4 t=texture2D(map,vMapUv); vec3 c=t.rgb*tone; c=mix(c,hair*.53,clamp((1.-t.a)/.6*beard,0.,1.)*.92); c=mix(c,hair*.61,vZone*.9); diffuseColor.rgb*=c;",cloth:"vec4 t=texture2D(map,vec2(vMapUv.x,two>.5?vMapUv.y*.497+.0015:vMapUv.y)), g=two>.5?texture2D(map,vec2(vMapUv.x,vMapUv.y*.497+.5015)):t; vec4 dye=vZone>.5?vec4(1.,1.,1.,0.):dyeA; vec3 c=mix(t.rgb,min(vec3(1.),g.rgb*1.64)*dye.rgb,two>.5?dye.a*smoothstep(.5,.9,g.a):1.); c=mix(c,print.rgb,two>.5?0.:clamp((1.-t.a)/.6,0.,1.)*print.a); diffuseColor.rgb*=c;",hair:"vec4 t=texture2D(map,vMapUv); diffuseColor*=vec4(t.rgb*hair,t.a);",eyes:"diffuseColor.rgb*=texture2D(map,vMapUv*vec2(.25,.3333)+eye).rgb;"};function XI(n,e,t=0){let i=new Pn({map:e,roughness:n==="eyes"?.3:.78,side:n==="skin"||n==="eyes"?ui:gt}),s=()=>({value:new Me(1,1,1)}),r=i.userData.u={tone:s(),hair:s(),beard:{value:0},dyeA:{value:new Ve},print:{value:new Ve},two:{value:t},eye:{value:new xe}};return n==="hair"&&Object.assign(i,{alphaTest:.42,alphaToCoverage:!0,blending:kc,blendSrc:oa,blendDst:gu,blendSrcAlpha:gu,blendDstAlpha:oa}),i.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float zone; varying float vZone;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vZone=zone;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vZone; uniform vec3 tone,hair; uniform float beard,two; uniform vec4 dyeA,print; uniform vec2 eye;`).replace("#include <map_fragment>",qI[n])},i.customProgramCacheKey=()=>"wear-"+n,i}var qs=new Me,oh=(n,e)=>{e?(qs.set(e),n.set(qs.r,qs.g,qs.b,1)):n.set(1,1,1,0)};function lh(n,e,t){let i=Mo(e,t),s=n.parts,r=(l,u)=>i[u]??Ir(l,i[l])?.colour,a=Math.max(0,mx("eyes").findIndex(l=>l.id===i.eyes));{let l=s.skin.userData.u;if(l.beard.value=i.beard??0,i.skin){qs.set(n.h.skin);let[u,h,f]=qs.toArray();qs.set(i.skin),l.tone.value.setRGB(Math.min(6,qs.r/u),Math.min(6,qs.g/h),Math.min(6,qs.b/f))}else l.tone.value.setRGB(1,1,1)}let o=i.hairc??"#2a2220";for(let l of["skin","hair"])s[l]&&s[l].userData.u.hair.value.set(o);s.eyes.userData.u.eye.value.set(a%4*.25,Math.floor(a/4)/3),oh(s.top.userData.u.dyeA.value,r("top","topc")),s.legs&&oh(s.legs.userData.u.dyeA.value,r("legs","legsc")),oh(s.shoes.userData.u.dyeA.value,i.shoesc),s.glasses&&oh(s.glasses.userData.u.dyeA.value,"#22201f");let c=s.top.userData.u.print.value;oh(c,"#f2f2ee"),c.w=i.print?1:0}var il=(n,e)=>{let t=Mo(n,e),i=Ir("top",t.top).whole;return[n,t.top,i?"":t.legs,t.shoes,t.hair,t.glasses?1:0].join()},KI=new Set([5,9,17,12,13,20,21]);function Zw(n,e,t){return[["skin","base","body_"+n],["eyes","eyes","eyes"],["top","tops_"+e.top],...t?[]:[["legs","legs_"+e.legs]],["shoes","shoes_"+e.shoes],...e.hair==="bald"?[]:[["hair","hair_"+e.hair]],...e.glasses?[["glasses","glasses"]]:[]]}function Sx(n){return Promise.all([em(n),wx(n)])}function Qw(n,e){let t=Mo(n,e);return Promise.all(Zw(n,t,Ir("top",t.top).whole).map(([i,s,r=s])=>i==="skin"?Promise.all([$w(n),wx(r)]):Sx(s)))}var Lr=new Map;function Ex(n){for(let[e,t]of Lr)n.has(e)||(Lr.delete(e),t.then(i=>i?.free(),()=>{}))}function Tx(n,e){let t=il(n,e);if(!Lr.has(t)){let i=tS(n,e);Lr.set(t,i),i.catch(()=>{Lr.get(t)===i&&Lr.delete(t)})}return Lr.get(t)}async function eS(n,e,t){let i=il(n,e),s=Lr.get(i);if(!s)return tS(n,e,t);Lr.delete(i);let r=await s;return lh(r,n,e),r}async function tS(n,e,t){let i=Mo(n,e),s=Ir("top",i.top).whole,r=Zw(n,i,s),a=r.map(([,o,c=o])=>c);a.forEach(VI);try{return await jI(n,i,e,s,r,()=>a.forEach(Kw),t)}catch(o){throw a.forEach(Kw),o}}async function jI(n,e,t,i,s,r,a){let[o,...c]=await Promise.all([$w(n),...s.map(async([D,I,k=I])=>{let[z,B]=await Promise.all([D==="skin"?Jw():em(I),GI(k)]);return{k:D,g:z,map:B}})]),l=o.P,u=c[0].g.h.skin;if(a?.())return r(),null;let h=new Uint8Array(u),f=new Uint8Array(u);for(let{g:D}of c){if(D.hide)for(let I=0;I<u;I++)h[I]|=D.hide[I];if(D.scalp)for(let I=0;I<u;I++)f[I]=Math.max(f[I],D.scalp[I])}let d=0;for(let D of c)D.X=D.k==="skin"?l:WI(D.g,l),D.at=d,d+=D.g.src.length;{let D=ae=>c.find(Te=>Te.k===ae),I=D("top"),k=D("legs"),z=c[0],B=ae=>Mx(ae.X,ae.g.idx.subarray(0,ae.g.h.lod[0]),ae.g.src);k&&jw(I,k.X,B(k),.006),z.X=l.slice(0,u*3);let{idx:H,src:$,si:q,h:Q}=z.g,me=new Uint8Array(u);for(let ae=0;ae<Q.lod[0];ae+=3){let Te=[0,1,2].map(K=>$[H[ae+K]]);if(!Te.every(K=>h[K]))for(let K of Te)KI.has(q[K*4])||(me[K]=1)}jw(I,z.X,B(z),.007,ae=>me[ae])}let p=9;for(let D of c)if(D.k==="legs"||D.k==="top"&&i)for(let I=1;I<D.X.length;I+=3)p=Math.min(p,D.X[I]);let x=new Float32Array(d*3),m=new Int8Array(d*3),g=new Uint16Array(d*2),v=new Uint8Array(d*4),S=new Uint8Array(d*4),M=new Uint8Array(d),_=[[],[],[]],y=[[],[],[]],b={},w=[];c.forEach(({k:D,g:I,map:k,X:z,at:B},H)=>{let $=I.src.length,q=Mx(z,I.idx.subarray(0,I.h.lod[0]),I.src);for(let Te=0;Te<$;Te++){let K=I.src[Te],he=127/(Math.hypot(q[K*3],q[K*3+1],q[K*3+2])||1);for(let fe=0;fe<3;fe++)x[(B+Te)*3+fe]=z[K*3+fe],m[(B+Te)*3+fe]=Math.round(q[K*3+fe]*he);for(let fe=0;fe<4;fe++)v[(B+Te)*4+fe]=I.si[K*4+fe],S[(B+Te)*4+fe]=I.sw[K*4+fe];M[B+Te]=D==="skin"?f[K]:I.zone?.[Te]?255:0}g.set(I.uv,B*2);let Q=D==="shoes"&&p<.16?p+.022:null,me=D==="skin"?Te=>h[I.src[Te[0]]]&&h[I.src[Te[1]]]&&h[I.src[Te[2]]]:Q===null?()=>!1:Te=>Math.min(...Te.map(K=>z[I.src[K]*3+1]))>=Q,ae=0;I.h.lod.forEach((Te,K)=>{let he=_[K],fe=he.length;for(let Pe=ae;Pe<ae+Te;Pe+=3){let de=[I.idx[Pe],I.idx[Pe+1],I.idx[Pe+2]];me(de)||he.push(de[0]+B,de[1]+B,de[2]+B)}ae+=Te,y[K].push([fe,he.length-fe,H])}),w.push(b[D]=XI(D==="skin"||D==="eyes"||D==="hair"?D:"cloth",k,I.h.own??0))});let P={position:new nt(x,3),normal:new nt(m,3,!0),uv:new nt(g,2,!0),skinIndex:new nt(v,4),skinWeight:new nt(S,4,!0),zone:new nt(M,1,!0)},R=_.map((D,I)=>{let k=new dt;for(let z in P)k.setAttribute(z,P[z]);k.setIndex(new nt(new Uint16Array(D),1));for(let z of y[I])z[1]&&k.addGroup(...z);return k.boundingSphere=new Lt(new L(0,o.h.height/2,0),o.h.height*.75),k}),F={h:o.h,lod:R,parts:b,materials:w,free(){for(let D of R)D.dispose();for(let D of w)D.dispose();r()}};return lh(F,n,t),F}var uh=2,Eo=3,Dx=4,In=(n,e,t)=>new L(n,e,t),Ii=()=>new on,va=In(0,1,0),xa=In(1,0,0),sm=In(0,0,1);var YI=1,iS=2,JI=3,tm=4,sl=(n,e,t)=>n+(e-n)*t,Ax=n=>n-Math.PI*2*Math.round(n/(Math.PI*2)),Xs=(n,e,t)=>Math.max(e,Math.min(t,n)),Rx=(n,e,t)=>{let i=Xs((t-n)/(e-n),0,1);return i*i*(3-2*i)},sS=null,oS=()=>sS??=Wt("people:moves").then(Rr).then(n=>JSON.parse(new TextDecoder().decode(n))).catch(n=>{throw sS=null,n}),Nx=()=>oS().catch(()=>{}),Cx=new Map,$I=async(n,e)=>{let t=await oS();return Cx.has(n)||Cx.set(n,ZI(e,t)),Cx.get(n)},rS={LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"};function ZI(n,e){let t=Object.fromEntries(e.bones.map((_,y)=>[_[0],y])),i=e.bones.map(_=>_[1]),s=n.joints.map(_=>In(..._)),r=s.map((_,y)=>i[y]<0?_.clone():_.clone().sub(s[i[y]])),a=e.bones.map(([_])=>rS[_]?s[t[rS[_]]].clone().sub(s[t[_]]).normalize():null);a[t.LeftHand]=a[t.LeftForeArm],a[t.RightHand]=a[t.RightForeArm];let o=(_,y)=>Ii().setFromUnitVectors(a[t[_]],y.clone().normalize()),c=s[t.LeftUpLeg].y-s[t.LeftFoot].y,l=_=>Math.min(...["Left","Right"].flatMap(y=>{let b=In(0,0,0),w=[t[y+"UpLeg"],t[y+"Leg"],t[y+"Foot"],t[y+"ToeBase"]],P=_[t.Hips];for(let R of w)b.add(r[R].clone().applyQuaternion(P)),P=_[R],R===w[2]&&(b.foot=b.y-s[R].y);return[b.foot,b.y-s[w[3]].y]})),u=_=>{let y=a[t[_+"Foot"]],b=Math.atan2(y.x,y.z);return Ii().setFromAxisAngle(va,Xs(b,-.1,.1)-b)},h=_=>{let y=s[t[_+"UpLeg"]],b=s[t[_+"Foot"]],w=_==="Left"?1:-1,P=Math.atan2((b.x-y.x)*w,y.y-b.y);return Ii().setFromAxisAngle(sm,w*(P-Xs(P,.07,.113)))},f=_=>(e.bones.forEach(([y],b)=>{_[b]??=_[i[b]]?.clone()??Ii()}),_),d=_=>{let y=_.bones.length,b=_.rot.length/y/4,w=[],P=_.bones.map(B=>{let H=_.dir[B],$=/^(Left|Right)(.*)/.exec(B),q=H&&a[t[B]]?o(B,In(...H)):Ii();return q.premultiply(Ii().fromArray(_.bias[B]??[0,0,0,1])),$?.[2]==="Foot"&&!H&&q.premultiply(u($[1])),/Leg$/.test(B)&&q.premultiply(h($[1])),q});for(let B=0;B<b;B++){let H=[];_.bones.forEach(($,q)=>{H[t[$]]=Ii().fromArray(_.rot,(B*y+q)*4).normalize().multiply(P[q])}),w.push({W:f(H),hips:In(..._.hips.slice(B*3,B*3+3)).multiplyScalar(c)})}let R=w.map(B=>B.hips.y+l(B.W)).sort((B,H)=>B-H)[1];for(let B of w)B.hips.y-=R;let F=w.reduce((B,H)=>B+H.hips.x,0)/b,D=w.reduce((B,H)=>B+H.hips.z,0)/b;for(let B of w)B.hips.x-=F,B.hips.z-=D;let I=0,k=0,z=(B,H)=>a[t[H]].clone().applyQuaternion(B[t[H]]).z;for(let B=0;B<b-1;B++){let H=z(w[B].W,"LeftUpLeg")-z(w[B].W,"RightUpLeg"),$=B/(b-1)*2*Math.PI;I+=H*Math.cos($),k+=H*Math.sin($)}return{frames:w,start:Math.atan2(k,I)/(2*Math.PI),stride:Math.hypot(..._.travel)*c,sec:_.sec}},p=_=>{let y=[];for(let b in _)for(let[w,P]of[["Left",1],["Right",-1]]){let R=Array.isArray(_[b][0])?_[b][P>0?0:1]:_[b];y[t[w+b]]=o(w+b,In(R[0]*P,R[1],R[2]))}for(let b of["Left","Right"]){let w=u(b);_.Foot&&w.premultiply(y[t[b+"Foot"]].clone().multiply(Ii())),y[t[b+"Foot"]]=_.Foot?y[t[b+"Foot"]]:Ii().setFromAxisAngle(va,b==="Left"?.09:-.09).multiply(w)}return f(y),{W:y,hips:In(0,-l(y),0)}},x=p({Shoulder:[.985,-.17,-.02],Arm:[.17,-.98,-.05],ForeArm:[.1,-.97,.2],Hand:[.03,-.975,.22],UpLeg:[.055,-1,.03],Leg:[.045,-1,-.035]}),m=p({Shoulder:[.98,-.1,.05],Arm:[.42,-.88,.12],ForeArm:[.3,-.62,.72],Hand:[.2,-.7,.68],UpLeg:[[.08,-.96,.28],[.1,-.74,.67]],Leg:[[.05,-.93,-.36],[.05,-.8,-.6]],Foot:[[.1,-.62,.78],[.1,-.5,.86]]});m.hips.y=x.hips.y;let g=p({Shoulder:[.97,-.12,.12],Arm:[.3,-.72,.62],ForeArm:[-.02,.12,.99],Hand:[-.1,.05,.99],UpLeg:[.1,.06,.99],Leg:[.03,-.62,.78],Foot:[.08,-.35,.93]});g.hips.set(0,0,0);let v=new Map,S=s[t.LeftLeg].distanceTo(s[t.LeftUpLeg]);return{id:t,up:i,rest:r,axis:a,sit:g,seated:(_,y)=>{let b=_.toFixed(2)+y;if(v.has(b))return v.get(b);let w=_+.09,P=F=>p({Shoulder:[.985,-.15,.05],...y?{Arm:[.2,-.86,.46],ForeArm:[-.14,.02,.99],Hand:[-.05,-.06,1]}:{Arm:[.2,-.93,.3],ForeArm:[-.12,-.42,.9],Hand:[-.08,-.25,.96]},UpLeg:[.13,-F,Math.sqrt(1-F*F)],Leg:[.02,-1,.04]}),R=P(Xs((w-P(0).hips.y)/S,-.35,.45));return R.hips.set(0,w,0),v.set(b,R),R},walk:d(e.moves.walk),run:d(e.moves.run),idle:x,air:m,legs:c}}var Px=null;function QI(){if(Px)return Px;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"rgba(0,0,0,.5)"),t.addColorStop(.5,"rgba(0,0,0,.22)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new tn({map:new br(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),s=new ci(.85,.85);return s.rotateX(-Math.PI/2),Px=[s,i]}function eL(n,e,t){let i=n.userData.c,s=i.getContext("2d"),r="600 44px Quicksand,system-ui,sans-serif";s.font=r;let a=Math.min(620,Math.ceil(s.measureText(e).width)+56+(t?46:0));i.width=a,i.height=76,s.font=r,s.fillStyle=t?"#a3de83":"rgba(6,9,7,.72)",s.beginPath(),s.roundRect(0,0,a,76,38),s.fill(),s.fillStyle=t?"#0a1406":"#fff",s.textBaseline="middle";let o=28;t&&([[0,16],[12,34],[24,22]].forEach(([l,u])=>{s.beginPath(),s.roundRect(o+l,38-u/2,7,u,3.5),s.fill()}),o+=46),s.fillText(e,o,40,a-o-26),n.userData.ratio=a/76,n.material.map?.dispose();let c=n.material.map=new br(i);c.colorSpace=xt,n.material.needsUpdate=!0}var tL={m4:[-.37,.42,.12]},ti=In(0,0,0),Ix=Ii(),rm=Ii(),cS=Ii(),rl=In(0,0,0),Lx=In(0,0,0),ba=In(0,0,0),nm=In(0,0,0),im=In(0,0,0),aS=In(.2,-.04,1).normalize();function nL(n,e,t,i,s){let{rest:r,axis:a,up:o}=n.b,c=n.W,l=e.RightArm,u=e.RightForeArm,h=e.RightHand,f=n.height/1.75,d=s*n.lean;i.forEach((_,y)=>{t(_,xa,.09*d),t(_,va,.08*(y+1)*d)}),t(e.RightShoulder,va,.32*d);let p=[];for(let _=l;o[_]>=0;_=o[_])p.unshift(_);Lx.copy(rl);for(let _ of p)Lx.add(ti.copy(r[_]).applyQuaternion(c[o[_]]));let x=r[u].length(),m=r[h].length();ba.copy(n.to).addScaledVector(aS,-.085*f).sub(Lx),ba.x-=.018*f;let g=Xs(ba.length(),Math.abs(x-m)+.02,(x+m)*.995);ba.normalize(),nm.set(-.4,-1,-.2),nm.addScaledVector(ba,-nm.dot(ba)).normalize();let v=Xs((x*x+g*g-m*m)/(2*x*g),-1,1),S=Math.sqrt(1-v*v),M=(_,y,b)=>{rm.setFromUnitVectors(a[_],y).premultiply(cS.setFromAxisAngle(y,b)),c[_].slerp(rm,s)};im.copy(ba).multiplyScalar(v).addScaledVector(nm,S).normalize(),M(l,ti.copy(im),.1),im.multiplyScalar(-x).addScaledVector(ba,g).normalize(),M(u,ti.copy(im),.3),M(h,aS,.5)}function iL(n){let e=n.lod[0],t=new dt,i=e.index.array,s=e.attributes.skinIndex.array,r=e.attributes.skinWeight.array,a=new Set([n.id.RightArm,n.id.RightForeArm,n.id.RightHand]),o=[],c=l=>{let u=l*4;for(let h=1;h<4;h++)r[l*4+h]>r[u]&&(u=l*4+h);return a.has(s[u])};for(let l in e.attributes)t.setAttribute(l,e.attributes[l]);for(let l of e.groups){let u=o.length;for(let h=l.start;h<l.start+l.count;h+=3)c(i[h])&&c(i[h+1])&&c(i[h+2])&&o.push(i[h],i[h+1],i[h+2]);o.length>u&&t.addGroup(u,o.length-u,l.materialIndex)}return t.setIndex(new nt(new Uint16Array(o),1)),t.boundingSphere=e.boundingSphere,t}var To=class{constructor(e,t,i=!1,s=null,r=null){let a=this.root=new lt;this.prepare=s,this.self=i,this.gone=!1,this.height=1.75;let[o,c]=QI();if(this.blob=new it(o,c),this.blob.position.y=.02,a.add(this.blob),!i){let l=this.tag=new Ql(new Sc({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));l.userData.c=document.createElement("canvas"),a.add(l),this.say(t,!1)}this.t=Math.random()*60,this.odd=Math.random()*7,this.phase=0,this.w=[1,0,0,0,0],this.chair=null,this.turn=null,this.last=null,this.sp=0,this.look_=0,this.hand=null,this.arm=0,this.lean=0,this.to=In(0,0,0),this.solo=!1,this.layer(a),this.wear(e,r)}layer(e){e.traverse(t=>t.layers.set(this.self?Eo:uh))}wear(e,t){this.look=e,this.style=t;let i=il(e,t),s=this.wish;if(s?.key===i)return s.style=t,this.b?.key===i&&lh(this.b,e,t),this.ready;let r=this.wish={key:i,style:t};return Nx(),this.ready=eS(e,t,()=>this.gone||this.wish!==r).then(async a=>{if(!a)return;if(this.gone||this.wish!==r){a.free();return}let o;try{o=await $I(e,a.h)}catch(c){throw a.free(),c}return this.dress({...a,...o,key:i},e,r)}).catch(a=>{this.wish===r&&(this.wish=null),console.warn("no character "+e,a)})}async dress(e,t,i){let s=e.rest.map(c=>{let l=new ra;return l.position.copy(c),l});s.forEach((c,l)=>{e.up[l]>=0&&s[e.up[l]].add(c)});let r=new ja(e.lod[0],e.materials);r.boundingSphere=e.lod[0].boundingSphere.clone(),r.receiveShadow=!0,r.add(s[0]),r.updateMatrixWorld(!0),r.bind(new Ya(s)),r.rotation.y=Math.PI,this.layer(r);let a=()=>this.gone||this.wish!==i,o=()=>{r.skeleton.dispose(),e.free()};if(a())return o();if(this.prepare){let c=new lt;c.add(r),await this.prepare(c)}if(a())return o();lh(e,t,i.style),this.undress(),this.W=s.map(()=>Ii()),this.bones=s,this.height=e.h.height,this.b=e,this.mesh=r,this.root.add(r)}undress(){this.mesh&&(this.root.remove(this.mesh),this.mesh.skeleton.dispose(),this.b.free(),this.mesh=this.b=null)}say(e,t){this.name===e&&this.on===t||(this.name=e,this.on=t,eL(this.tag,e,t))}pose(e,t,i){this.seat&&(this.seat=!1,this.w=[1,0,0,0,0],this.mesh.position.set(0,0,0));let s=this.root,r=this.last,a=t.seat;a?(r?this.chair||(this.turning=!0):(this.w=[0,0,0,0,1],this.turn=a.yaw??t.yaw),this.chair=a):this.w[tm]<.004&&(this.chair=null);let o=0,c=0;r&&(o=t.x-r[0],c=t.y-r[1]);let l=Math.hypot(o,c),u=l>1.5;this.last=[t.x,t.y],s.position.set(t.x,t.z,-t.y);let h=u||e<=0?0:Math.min(8,l/e);this.sp=sl(this.sp,h,1-Math.exp(-e*11));let f=this.sp,d=f>.2,p=-Math.sin(t.yaw)*o+Math.cos(t.yaw)*c,x=Math.cos(t.yaw)*o+Math.sin(t.yaw)*c,m=p<-Math.abs(x)*.35,g=a?.yaw??this.hand?.face??t.yaw;(a&&a.yaw!==null||this.hand?.face!==void 0)&&(this.turning=!0),!a&&d&&!u&&l>1e-4&&(g-=Xs(Math.atan2(m?-x:x,Math.abs(p)),-1.05,1.05)),this.turn??=t.yaw;let v=Ax(g-this.turn);(!a&&d||Math.abs(Ax(g-this.turn))>.8)&&(this.turning=!0),this.turning&&(this.turn+=v*(1-Math.exp(-e*(d?9:5))),!d&&Math.abs(v)<.04&&(this.turning=!1)),s.rotation.set(0,this.turn,0),this.look_=sl(this.look_,Xs(Ax(t.yaw-this.turn),-1.25,1.25),1-Math.exp(-e*14)),this.t+=e;let S=this.w,M=1-Math.exp(-e*9),_=t.ground?0:1,y=a?0:1,b=Rx(.12,1,f),w=Rx(1.5,5.4,f);[(1-b)*(1-_)*y,b*(1-w)*(1-_)*y,b*w*(1-_)*y,_*y,1-y].forEach((D,I)=>S[I]=sl(S[I],D,I===JI?1-Math.exp(-e*13):a||S[tm]>.02?1-Math.exp(-e*7):M));{let D=this.hand,I=this.arm;if(this.arm=sl(I,D?1:0,1-Math.exp(-e*7)),this.lean=sl(this.lean,D&&!D.out?1:0,1-Math.exp(-e*7)),this.arm<.003&&!D&&(this.arm=0),D){if(D.out)ti.set(-.05,.62*this.height,.44*this.height/1.75);else{let k=D.x-t.x,z=t.y-D.y,B=Math.cos(this.turn),H=Math.sin(this.turn);ti.set(H*z-B*k,D.z-t.z,-H*k-B*z)}I<.02?this.to.copy(ti):this.to.lerp(ti,1-Math.exp(-e*16))}}this.blob.visible=!t.wet&&t.ground&&!this.self;let P=!i||(ti.copy(i.position).sub(s.position),!(Math.hypot(ti.x,ti.z)<.42&&ti.y>-.3&&ti.y<2.2)),R=i?ti.length():2,F=!1;if(this.b){let D=this.b,I=S[YI]+S[iS],k=I>.001?S[iS]/I:0,z=sl(D.walk.stride,D.run.stride,k),B=this.phase;!u&&t.ground&&(this.phase+=(m?-1:1)*l/z),F=d&&!a&&t.ground&&!t.wet&&!u&&Math.floor(B*2+.5)!==Math.floor(this.phase*2+.5),this.phase%=1e3,this.mesh.visible=P,P&&(this.mesh.geometry=this.solo?D.lod[3]??=iL(D):D.lod[R<9?0:R<28?1:2],this.move(D,S,t,R))}if(i){let D=this.tag;D.visible=R<45&&P;let I=Xs(R*.026,.115,.62);D.scale.set(I*D.userData.ratio,I,1),D.position.y=this.height+.1+I*.62-(this.b&&this.chair?S[tm]*(this.b.idle.hips.y-this.chair.h-.09):0)}return F}ride(e,t,i){let s=this.root,r=t.o,a=tL[t.kind];s.position.copy(r.position),s.quaternion.copy(r.quaternion),this.t+=e,this.sp=0,this.last=null,this.turn=null,this.look_=0,this.arm=0,this.blob.visible=!1;let o=ti.copy(i.position).sub(s.position).length();if(this.b){let u=this.mesh;u.visible=!!a&&o<40,u.visible&&(u.geometry=this.b.lod[o<9?1:2],u.position.set(...a),this.seat=!0,this.chair=null,this.w=[0,0,0,0,0],this.move(this.b,this.w,{pitch:0},o))}let c=this.tag;c.visible=o<90;let l=Xs(o*.026,.115,.9);c.scale.set(l*c.userData.ratio,l,1),c.position.y=(t.r.s.two?1.85:1.5)+.1+l*.62}move(e,t,i,s){let{W:r,bones:a}=this,o=e.id,c=a.length,l=this.t,u=0;rl.set(0,0,0);for(let P=0;P<c;P++)r[P].set(0,0,0,0);let h=(P,R)=>{for(let F=0;F<c;F++){let D=P.W[F],I=r[F],k=I.x*D.x+I.y*D.y+I.z*D.z+I.w*D.w<0?-R:R;I.x+=D.x*k,I.y+=D.y*k,I.z+=D.z*k,I.w+=D.w*k}rl.addScaledVector(P.hips,R),u+=R},f=(P,R)=>{if(R<.004)return;let F=P.frames.length-1,D=((this.phase+P.start)%1+1)%1*F,I=Math.min(F-1,Math.floor(D));D-=I,h(P.frames[I],R*(1-D)),h(P.frames[I+1],R*D)};t[0]>.004&&h(e.idle,t[0]),f(e.walk,t[1]),f(e.run,t[2]),t[3]>.004&&h(e.air,t[3]),this.seat&&h(e.sit,1);let d=this.chair?t[tm]:0;d>.004&&h(e.seated(this.chair.h,!!this.chair.desk),d),rl.multiplyScalar(1/u);for(let P of r)P.normalize();let p=t[0],x=this.odd,m=Math.sin(l*1.55+x),g=Math.sin(l*.43+x)+.5*Math.sin(l*.71+x*2),v=(P,R,F)=>r[P].premultiply(Ix.setFromAxisAngle(R,F)),S=[o.Spine,o.Spine1,o.Spine2],M=["Left","Right"].flatMap(P=>["Shoulder","Arm","ForeArm","Hand"].map(R=>o[P+R]));if(p>.02){rl.x+=g*.012*p;let P=-g*.0135*p;for(let R of["LeftUpLeg","LeftLeg","RightUpLeg","RightLeg"])v(o[R],sm,P);v(o.Hips,sm,g*.012*p);for(let R of[...S,...M])v(R,sm,-g*.006*p);v(o.Spine2,xa,-m*.011*p);for(let R of M)v(R,xa,m*.008*p);v(o.Head,va,Math.sin(l*.31+x*3)*.05*p),v(o.Head,xa,Math.sin(l*.47+x)*.02*p)}d>.02&&(v(o.Spine2,xa,-m*.011*d),v(o.Head,va,Math.sin(l*.31+x*3)*.05*d),this.chair.desk&&(v(o.LeftHand,xa,Math.sin(l*9+x)*.07*d),v(o.RightHand,xa,Math.sin(l*7.3+x*2)*.07*d)));let _=this.look_,y=[[o.Spine,.12],[o.Spine1,.26],[o.Spine2,.42],...M.map(P=>[P,.42*(1-d*.85)]),[o.Neck,.7],[o.Head,1]];if(Math.abs(_)>.003)for(let[P,R]of y)v(P,va,_*R);rm.setFromAxisAngle(va,_);let b=(P,R)=>{Ix.setFromAxisAngle(ti.copy(xa).applyQuaternion(rm),R),r[P].premultiply(Ix)},w=-i.pitch;b(o.Spine2,w*.1),b(o.Neck,w*.35),b(o.Head,w*.72+(this.on?Math.sin(l*8.3)*.022+Math.sin(l*5.1)*.018:0)),this.arm>.004&&!this.seat&&nL(this,o,v,S,Rx(0,1,this.arm)),a[0].position.copy(rl);for(let P=0;P<c;P++){let R=e.up[P];R<0?a[P].quaternion.copy(r[P]):a[P].quaternion.copy(cS.copy(r[R]).conjugate().multiply(r[P]))}}alone(e){e===this.solo||!this.mesh||(this.solo=e,this.mesh.layers.set(e?Dx:Eo))}free(){this.gone=!0,this.tag?.material.map.dispose(),this.tag?.material.dispose(),this.undress()}};var Ao=[0,5.3,8.55,11.8,-3.5],Tt=22.35,lS=(n=0)=>({z:Ao[n],at:n,v:0,door:0,hold:0,go:null,q:[]});function uS(n,e){if(n.go===null&&n.at===e){n.hold=3.2;return}!n.q.includes(e)&&n.go!==e&&n.q.push(e)}var Fx=(n,e,t,i)=>Math.abs(e-Tt)<.95&&t>14.15&&t<15.12&&Math.abs(i-n.z)<.6;function Ux(n,e,t){let i=0;if(n.go!==null){let s=Ao[n.go]-n.z,r=Math.sign(s),a=Math.abs(s);n.v=Math.min(1.7,n.v+1.1*e,Math.sqrt(2*a)+.04),i=Math.min(a,n.v*e)*r,n.z+=i,a-Math.abs(i)<1e-4&&(n.z=Ao[n.go],n.at=n.go,n.go=null,n.v=0,n.hold=3.2)}else{n.hold=Math.max(0,n.hold-e);let s=n.hold>0||n.door>0&&t();if(n.door=Math.max(0,Math.min(1,n.door+(s?1:-1)*e/.9)),!s&&n.door===0&&n.q.length){let r=n.q.shift();r===n.at?n.hold=3.2:n.go=r}}return i}function hS(n,e,t=0){if(t>0){for(e={...e,q:[...e.q]},t=Math.min(t,20);t>0;t-=.05)Ux(e,Math.min(t,.05),()=>!1);t=0}let i=Math.abs(e.z-n.z)<.12&&Math.abs(e.door-n.door)<.4,s=n.go===e.go||(n.go??n.at)===(e.go??e.at);!i||!s?(n.go=e.go,n.at=e.at,n.v=e.v,n.door=e.door,n.hold=e.hold,n.err=e.z-n.z,n.debt=t):n.go===null&&e.go===null&&(n.hold=Math.max(n.hold,e.hold)),n.q=e.q.filter(r=>r!==n.go&&!(r===n.at&&n.go===null))}var Kx={};oi(Kx,{S:()=>Nr,able:()=>zx,drop:()=>js,gotIce:()=>Wx,hear:()=>Gx,hush:()=>qx,init:()=>Bx,mic:()=>Hx,reset:()=>Vx,talking:()=>_a,update:()=>Xx});var mS=[{urls:"stun:stun.cloudflare.com:3478"}],Dr=null,gi=null,om=null,ya=!1,Ks=null,hh=null,gS=0,cm=null,bS=0,fS=null,ni=new Map,al=new Set,lm=new Map;function Bx(n){Dr=n}var Nr={get on(){return ya},links:ni,hushed:al},zx=()=>!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection);async function sL(){if(gi?.readyState!=="live"){om=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),gi=om.getAudioTracks()[0],gi.enabled=!1,Ks?.source.disconnect(),Ks=null;for(let n of ni.values())n.sender?.replaceTrack(gi).catch(()=>{})}}var am=!1;async function Hx(n){if(am=n,n)try{await(fS??=sL().finally(()=>fS=null))}catch(e){throw am=ya=!1,e}return am!==n?!1:(ya=n,bS=performance.now(),gi&&(gi.enabled=n),Dr.send({t:"mic",on:n}),!0)}function rL(){if(!(!gi||ya||am||performance.now()-bS<3e4)){gi.stop(),gi=null,om=null,Ks?.source.disconnect(),Ks=null;for(let n of ni.values())n.sender?.replaceTrack(null).catch(()=>{})}}function aL(){return hh&&performance.now()-gS<6*36e5?Promise.resolve(hh):new Promise(n=>{let e=cm;cm=t=>{e?.(t),n(t)},e||Dr.send({t:"ice"}),setTimeout(()=>n(hh??mS),3e3)})}var um=(n,e,t)=>Dr.send({t:"rtc",to:n.id,n:n.n,kind:e,data:t});function xS(n,e,t){js(n);let i={id:n,n:e,caller:t,pc:null,queue:[],near:performance.now(),level:0,loud:0};return ni.set(n,i),i}async function vS(n){let e=await aL();if(ni.get(n.id)!==n)return!1;let t=n.pc=new RTCPeerConnection({iceServers:e});return t.onicecandidate=i=>{i.candidate&&um(n,"ice",i.candidate.toJSON())},t.ontrack=i=>{n.stream=new MediaStream([i.track]);let s=n.audio=new Audio;s.muted=!0,s.srcObject=n.stream,s.play().catch(()=>{})},t.onconnectionstatechange=()=>{t.connectionState==="failed"&&(js(n.id),lm.set(n.id,performance.now()+6e3))},!0}async function oL(n){let e=xS(n,Math.floor(Math.random()*1e9),!0);try{if(!await vS(e))return;e.sender=e.pc.addTransceiver("audio",{direction:"sendrecv"}).sender,gi&&await e.sender.replaceTrack(gi),await e.pc.setLocalDescription(),um(e,"offer",e.pc.localDescription.sdp)}catch(t){Ox(e,t)}}var Ox=(n,e)=>{console.warn("voice",e),ni.get(n.id)===n&&(js(n.id),lm.set(n.id,performance.now()+6e3))};async function dS(n,e,t){await n.pc.setRemoteDescription({type:e,sdp:t}),n.open=!0;for(let i of n.queue.splice(0))await n.pc.addIceCandidate(i).catch(()=>{})}async function Gx({from:n,n:e,kind:t,data:i}){let s=ni.get(n);if(t==="offer"){if(typeof i!="string"||n>Dr.id())return;s=xS(n,e,!1);try{if(!await vS(s))return;await dS(s,"offer",i);let r=s.pc.getTransceivers()[0];r.direction="sendrecv",s.sender=r.sender,gi&&await s.sender.replaceTrack(gi),await s.pc.setLocalDescription(),um(s,"answer",s.pc.localDescription.sdp)}catch(r){Ox(s,r)}return}if(!(!s||s.n!==e)){if(t==="bye")return js(n);try{t==="answer"&&s.caller?await dS(s,"answer",i):t==="ice"&&(s.open?await s.pc.addIceCandidate(i).catch(()=>{}):s.queue.length<50&&s.queue.push(i))}catch(r){Ox(s,r)}}}function js(n,e=!1){let t=ni.get(n);t&&(ni.delete(n),e&&um(t,"bye"),t.node&&(t.node.source.disconnect(),t.node.gain.disconnect()),t.audio&&(t.audio.srcObject=null),t.pc?.close())}function Vx(){for(let n of[...ni.keys()])js(n);al.clear(),lm.clear()}function Wx(n){Array.isArray(n)&&n.length&&(hh=n,gS=performance.now()),cm?.(hh??mS),cm=null}var qx=(n,e)=>e?al.add(n):al.delete(n);function yS(n,e){let t=n.createAnalyser();return t.fftSize=512,e.connect(t),{a:t,b:new Float32Array(512)}}var pS=n=>{n.a.getFloatTimeDomainData(n.b);let e=0;for(let t of n.b)e+=t*t;return Math.sqrt(e/n.b.length)};function cL(n,{ctx:e,out:t}){let i=e.createMediaStreamSource(n.stream),s=e.createBiquadFilter(),r=e.createPanner(),a=e.createGain();s.type="lowpass",s.frequency.value=16e3,r.panningModel="HRTF",r.distanceModel="linear",r.refDistance=2,r.maxDistance=26,r.rolloffFactor=1,a.gain.value=0,i.connect(s),s.connect(r),r.connect(a),a.connect(t),n.node={source:i,dull:s,pan:r,gain:a,meter:yS(e,i)}}var kx=0;function Xx(n){let e=performance.now(),t=Dr.sound(),i=t?.ctx,s=i?.currentTime;if(gi&&i&&!Ks){let l=i.createMediaStreamSource(om);Ks={source:l,...yS(i,l),loud:0}}Ks&&ya&&pS(Ks)>.012&&(Ks.loud=e);for(let l of ni.values()){if(i&&l.stream&&!l.node&&cL(l,t),!l.node)continue;let u=Dr.ear(l.id),h=l.node;if(!u)continue;pS(h.meter)>.01&&(l.loud=e);let f=(d,p)=>d.setTargetAtTime(p,s,.05);f(h.pan.positionX,u.x),f(h.pan.positionY,u.y),f(h.pan.positionZ,u.z),f(h.gain.gain,al.has(l.id)?0:u.level?1.5:.6),f(h.dull.frequency,u.level?16e3:700)}if(kx+=n,kx<.4)return;kx=0,rL();let r=Dr.people(),a=Dr.id(),o=new Map(r.map(l=>[l.id,l]));for(let l of[...ni.values()]){let u=o.get(l.id);if(!u){js(l.id);continue}u.far<30&&(ya||u.mic)?l.near=e:l.caller&&e-l.near>15e3&&js(l.id,!0)}let c=10-[...ni.values()].filter(l=>l.caller).length;for(let l of r.filter(u=>u.id>a&&(ya||u.mic)&&u.far<22&&!ni.has(u.id)&&(lm.get(u.id)??0)<e).sort((u,h)=>u.far-h.far)){if(c--<=0)break;oL(l.id)}}var _a=n=>performance.now()-(n===void 0?Ks?.loud??-1e9:ni.get(n)?.loud||-1e9)<350&&(n===void 0?ya:!al.has(n));var bm={};oi(bm,{aim:()=>cv,aimed:()=>bh,all:()=>ML,at:()=>Po,back:()=>xh,body:()=>gm,click:()=>mm,current:()=>xv,drop:()=>lv,eye:()=>bv,look:()=>dv,on:()=>$s,over:()=>_L,paint:()=>pv,roll:()=>hv,setup:()=>uv,stand:()=>Io,start:()=>mv,still:()=>pm,tick:()=>gv});var rv={};oi(rv,{aimed:()=>Co,body:()=>Zx,busy:()=>Li,click:()=>fm,look:()=>tv,moving:()=>$x,now:()=>hL,pad:()=>sv,place:()=>ll,setup:()=>ev,stand:()=>wa,start:()=>nv,tick:()=>iv,where:()=>Qx});async function lL(){if(location.protocol!=="file:")try{let n=await fetch("/stars",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8e3)});if(n.ok)return(await n.json()).stars}catch{}}var fh=Math.PI/180,uL=1.9,Yx=.6,ph=(n,e,t)=>Math.max(e,Math.min(t,n)),_S=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,bt=null,ES=[],Ys=null,qt=null,gn="",ze=null,Qi=null,Ma=null,dh="",cl=null,Jx="",Li=()=>gn!=="",$x=()=>gn==="sit"||gn==="stand",Co=()=>qt!==null,hL=()=>gn;function Zx(){if(!gn)return null;let n=bt.cam.position,e=bt.cam.rotation;if(ze.t<ze.walk+.35)return bt.seated(ze.m.chair.x,-ze.m.chair.z,ze.floor)??{x:n.x,y:-n.z,z:ze.floor,yaw:e.y,pitch:e.x};let[t,i,s]=ze.chair(ze.t);return{x:t,y:-i,z:ze.floor,yaw:s-Math.PI/2,pitch:-.12,sit:!0,desk:!0}}var Qx=()=>[bt.cam.position.x,-bt.cam.position.z,ze.floor];function ev(n){bt=n;let e=new Jt;n.model.traverse(o=>{o.isMesh&&o.material.name.startsWith("img:imac")&&(o.geometry.computeBoundingBox(),e.copy(o.geometry.boundingBox))});let t=e.max.x-e.min.x,i=e.max.y-e.min.y;Ys={x:(e.min.x+e.max.x)/2,y:(e.min.y+e.max.y)/2,w:e.max.z-e.min.z,h:Math.hypot(t,i),tilt:Math.atan2(t,i)};let s={},r=[];for(let o of n.inst){let c=s[o[0]]=(s[o[0]]??-1)+1;/^(office|bluechair)$/.test(o[0])&&r.push({g:n.lods.find(l=>l.name===o[0]),k:c,x:o[2],z:-o[3],y:o[4],turn:o[5]*fh})}for(let[o,c,l,u,h,f]of n.inst){if(o!=="imac")continue;let d=Math.cos(f*fh),p=-Math.sin(f*fh),x=g=>Math.hypot(g.x-l-d*.8,g.z+u-p*.8),m=r.filter(g=>Math.abs(g.y+.77-h)<.2).sort((g,v)=>x(g)-x(v))[0];!m||x(m)>.45||ES.push({x:l,z:-u,y:h,fx:d,fz:p,turn:f*fh,floor:m.y,chair:m,eye:new L(l+d*Ys.x,h+Ys.y,-u+p*Ys.x),host:c===1||c===2?`e${c}r${1+Math.floor((18.04-l)/1.68)}p${1+Math.round(u/.69)}`:"imac"})}let a=bt.popup;a.firstChild.textContent=bt.touch?"Tap to log in":"Click to log in",a.onclick=()=>nv()}var Ro=new L,ol=new L,MS=new Sr,wS=new Lt(new L,.36);function tv(n=!0,e=0){if(!bt)return;let t=bt.cam.position,i=qt;bt.cam.getWorldDirection(Ro);let s=Math.hypot(Ro.x,Ro.z)||1,r=1e9;if(qt=null,n)for(let o of ES){let c=o.eye.x-t.x,l=o.eye.y-t.y,u=o.eye.z-t.z;if(Math.abs(l+.52)>.5)continue;let h=Math.hypot(c,u);if(h>uL||h<.3||-(c*o.fx+u*o.fz)<h*.3)continue;let f=(c*Ro.x+u*Ro.z)/h/s;if(f<.84||Math.abs(Math.atan2(l,h)-Math.asin(Ro.y))>.85)continue;let d=(1-f)*4+h*.3;d<r&&!bt.taken(o.chair.x,-o.chair.z,o.floor)&&(r=d,qt=o)}qt&&e&&ol.copy(qt.eye).sub(t).normalize().dot(Ro)<e&&(qt=null),qt&&bt.solid.blocked(t,ol.copy(qt.eye).setY(qt.eye.y+.17))&&(qt=null),qt&&!cl&&TS();let a=bt.popup;!!qt!=!!i&&a.classList.toggle("on",!!qt),qt&&(ol.set(qt.x,qt.y+.57,qt.z).project(bt.cam),a.style.transform=`translate(${ph((ol.x+1)/2*innerWidth,90,innerWidth-90).toFixed(1)}px,${ph((1-ol.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function fm(n,e){return!qt||gn||(n||e)&&(MS.setFromCamera(new xe(n,e),bt.cam),wS.center.copy(qt.eye),!MS.ray.intersectsSphere(wS))?!1:(nv(),!0)}function TS(){return cl=Promise.all([Wt("mac").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"text/javascript"}));return import(e).finally(()=>URL.revokeObjectURL(e))}),Wt("imac")]).catch(n=>{throw cl=null,n}),cl.catch(()=>{}),cl}function SS(n){let e=n[0].length,t=n.map((i,s)=>i.map((r,a)=>{if(!s||s===n.length-1||!a)return 0;let o=i[0]-n[s-1][0],c=n[s+1][0]-i[0],l=(r-n[s-1][a])/o,u=(n[s+1][a]-r)/c;return l*u>0?3*(o+c)/((2*c+o)/l+(c+2*o)/u):0}));return i=>{let s=0;for(;s<n.length-2&&i>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=a[0]-r[0],c=ph((i-r[0])/o,0,1),l=c*c,u=l*c,h=[];for(let f=1;f<e;f++)h.push((2*u-3*l+1)*r[f]+(u-2*l+c)*o*t[s][f]+(3*l-2*u)*a[f]+(u-l)*o*t[s+1][f]);return h}}function AS(){let n=innerWidth,e=innerHeight,t=Ys.w/Ys.h,i=n<760||e<480,s=i?Math.max(e,n/t):Math.min(e*.84,n*.94/t);return{small:i,w:s*t,h:s,fov:2*Math.atan(Ys.h*e/s/2/Yx)/fh}}function RS(){let n=ze.m,[e,t,i,s,r,a]=ze.from,o=n.chair,c=ze.walk,l=R=>[n.x+n.fx*R,n.z+n.fz*R],[u,h]=l(.82),[f,d]=l(.86),p=_S(s,Math.atan2(n.fx,n.fz)),x=(R,F,D)=>R+(F-R)*D,m=Math.cos(Ys.tilt)*Yx,g=Math.sin(Ys.tilt)*Yx;ze.cam=SS([[0,e,t,i,s,r,a],[c*.5,x(e,u,.5),t,x(i,h,.5),x(s,p,.4),x(r,-.45,.75),a],[c,u,t,h,x(s,p,.93),-.45,a],[c+.3,u,t-.02,h,p,-.47,a],[c+1.1,f,n.floor+1.17,d,p,-.2,a],[c+2,n.eye.x+n.fx*m,n.eye.y+g,n.eye.z+n.fz*m,p,-Ys.tilt,ze.frame.fov]]);let v=_S(o.turn,n.turn+Math.PI),S=Math.sign((e-n.x)*n.fz-(i-n.z)*n.fx)||1,[M,_]=l(1.02),[y,b]=l(.94),[w,P]=l(.76);ze.end=c+2,ze.chair=SS([[0,o.x,o.z,o.turn],[c*.35,o.x,o.z,o.turn],[c+.1,M,_,v+S*.8],[c+.35,M,_,v+S*.75],[c+1.1,y,b,v],[c+2,w,P,v]])}var vk=new Ie,fL=new on,dL=new L(0,1,0),pL=new L(1,1,1);function ll(n,e,t,i){n.g.m[n.k].compose(ol.set(e,n.y,t),fL.setFromAxisAngle(dL,i),pL);for(let s of n.g.want)for(let r=0;r<s.length;r++)s[r]===n.k&&(s[r]=-1)}function jx(n){let[e,t,i,s,r,a]=ze.cam(n),o=bt.cam,c=ph(Math.min(n,ze.walk-n)*4,0,1),l=n-ze.walk-1.05;o.position.set(e,t+(bt.still?0:-.022*c*Math.abs(Math.sin(n*5.2))-(l>0?.028*Math.exp(-l*6)*Math.sin(l*15):0)),i),o.rotation.set(r,s,0),o.fov!==a&&(o.fov=a,o.updateProjectionMatrix()),ll(ze.m.chair,...ze.chair(n))}function nv(){if(!qt||gn)return;let n=qt,e=bt.cam.position,t=bt.cam.rotation;bt.calm(),gn="sit",Jx=innerWidth+"x"+innerHeight,ze={m:n,floor:n.floor,from:[e.x,e.y,e.z,t.y,t.x,bt.cam.fov],walk:ph(Math.hypot(n.x+n.fx*.82-e.x,n.z+n.fz*.82-e.z)/1.4,.5,1.2),t:0,sat:!1,frame:AS()},RS(),qt=null,bt.popup.classList.remove("on"),document.body.classList.add("seated"),Qi=document.createElement("div"),Qi.id="mac",Qi.className="ph-no-capture",Qi.tabIndex=-1,document.body.append(Qi),Qi.focus({preventScroll:!0}),document.pointerLockElement&&document.exitPointerLock(),window.watch("computer_opened"),bt.still&&(ze.t=ze.end)}async function mL(){let n=ze,e=cl??TS(),t;try{t=await e}catch(i){console.warn("no Mac",i),ze===n&&wa();return}ze!==n||gn!=="use"||(dh=URL.createObjectURL(new Blob([t[1]],{type:"image/avif"})),Ma=t[0].open(Qi,{host:ze.m.host,stars:lL,wall:dh,touch:bt.touch,sound:{off:()=>Zi.muted,toggle:qu},chime:()=>{zb(),window.watch("computer_login")},leave:wa}),hm(),visualViewport?.addEventListener("resize",hm))}function hm(){if(!Ma)return;let n=ze.frame,e=window.visualViewport,t=n.small&&e?e.height:innerHeight;Ma.fit(n.small?{small:!0,x:0,y:e?e.offsetTop:0,w:innerWidth,h:t}:{small:!1,x:(innerWidth-n.w)/2,y:(innerHeight-n.h)/2,w:n.w,h:n.h})}function wa(){if(gn!=="sit"&&gn!=="use")return;gn="stand",visualViewport?.removeEventListener("resize",hm),Ma?.close(),Ma=null,dh&&URL.revokeObjectURL(dh),dh="";let n=Qi;Qi=null,n.style.pointerEvents="none",n.style.opacity=0,setTimeout(()=>n.remove(),260),ze.sat&&Zc(!1),bt.lock(),bt.still&&(ze.t=0)}function iv(n){let e=innerWidth+"x"+innerHeight,t=e!==Jx;if(t&&(Jx=e,ze.frame=AS(),RS(),hm()),gn==="use")return t&&jx(ze.end),t;if(gn==="sit")ze.t=Math.min(ze.end,ze.t+n),!ze.sat&&ze.t>ze.walk+1&&(ze.sat=!0,Zc(!0)),jx(ze.t),ze.t===ze.end&&(gn="use",mL());else if(ze.t=Math.max(0,ze.t-n*1.35),jx(ze.t),!ze.t){let i=ze.m.chair;ll(i,i.x,i.z,i.turn),gn="",bt.cam.fov=innerWidth<innerHeight?84:72,bt.cam.updateProjectionMatrix(),document.body.classList.remove("seated")}return!0}function sv(n,e){e?wa():n&&Ma?.guest()}for(let n of["keydown","keyup"])addEventListener(n,e=>{gn&&(!Qi||!Qi.contains(e.target)?(e.stopPropagation(),/^(Tab|Space|Arrow)/.test(e.code)&&gn!=="use"&&e.preventDefault(),e.code==="Escape"&&n==="keydown"&&!Ma?wa():Qi?.focus({preventScroll:!0})):(gn==="sit"||!Ma)&&(e.stopPropagation(),e.code==="Escape"&&n==="keydown"&&wa()))},!0);var gL=Math.PI/180,av=1.9,bL=.66,xL=1.12,ul=(n,e,t)=>Math.max(e,Math.min(t,n)),vL=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,dm=n=>n*n*(3-2*n),yL=[[/^(office|bluechair)$/,.52,0,"back"],[/^chair/,.475,-.05,"back"],[/^o_seat$/,.456,-.04,"back"],[/^spike$/,.61,.08,"back"],[/^armgrey$/,.4,0,"back"],[/^bean/,.5,.14,"back"],[/^stool$/,.74,0,"stool"],[/^bench$/,.46,0,"pouf",[[0,-.36],[0,.36]]],[/^gpouf$/,.39,0,"pouf",[[-.25,0],[.28,.05]]],[/^(cube|hex)/,.45,0,"pouf"],[/^wobble$/,.46,0,"pouf"]],En=null,gh=[],Wn=null,Qe=null,ov=0,$s=()=>Qe!==null,bh=()=>Wn!==null,_L=()=>Wn,cv=()=>ov,lv=()=>fv(null),ML=()=>gh,pm=()=>!!Qe&&Qe.turned&&!Qe.up;function uv(n){En=n;let e={};gh=[];for(let[i,,s,r,a,o,c=1]of n.inst){let l=e[i]=(e[i]??-1)+1,u=yL.find(x=>x[0].test(i));if(!u)continue;let h=o*gL,f=Math.cos(h),d=Math.sin(h),p=n.lods.find(x=>x.name===i);for(let[x,m]of u[4]??[[u[2],0]])gh.push({x:s+(x*f-m*d)*c,y:r+(x*d+m*f)*c,z:a,h:u[1]*c,off:u[2]*c,kind:u[3],yaw:u[3]==="back"?h-Math.PI/2:null,g:p,k:l,own:[s,-r,h],now:""})}let t=n.popup;t.firstChild.textContent=n.touch?"Tap to sit":"Click to sit",t.onclick=()=>mv()}function Po(n,e,t){let i=null,s=.45;for(let r of gh){if(Math.abs(r.z-t)>.5)continue;let a=Math.hypot(r.x-n,r.y-e);a<s&&(s=a,i=r)}return i}function hv(n,e,t,i){let s=e.toFixed(2)+t.toFixed(2)+i.toFixed(2);if(n.now===s)return;n.now=s;let r=i+Math.PI/2;ll({g:n.g,k:n.k,y:n.z},e-n.off*Math.cos(r),-(t-n.off*Math.sin(r)),r)}function xh(n){n.now&&(n.now="",ll({g:n.g,k:n.k,y:n.z},...n.own))}var Js=new L,mh=new L,CS=new Sr,PS=new Lt(new L,.42);function fv(n){!!n!=!!Wn&&En?.popup.classList.toggle("on",!!n),Wn=n}function dv(n=!0){if(!En)return;let e=En.cam.position;En.cam.getWorldDirection(Js);let t=null,i=1e9;if(ov=0,n&&!Qe){let s=Math.hypot(Js.x,Js.z)||1,r=Math.asin(Js.y);for(let a of gh){let o=a.x-e.x,c=-a.y-e.z,l=a.z+a.h+.1-e.y;if(Math.abs(o)>av||Math.abs(c)>av||Math.abs(l+1.05)>.65)continue;let u=Math.hypot(o,c);if(u>av)continue;let h=u<.3?1:(o*Js.x+c*Js.z)/u/s,f=Math.abs(Math.atan2(l,u)-r);if(h<.9||f>.45)continue;let d=Math.acos(ul((o*Js.x+l*Js.y+c*Js.z)/Math.hypot(u,l),-1,1))+u*.05;d<i&&!En.taken(a)&&(i=d,t=a)}}t&&En.solid.blocked(e,mh.set(t.x,t.z+t.h+.35,-t.y))&&(t=null),t&&(ov=mh.set(t.x,t.z+t.h+.1,-t.y).sub(e).normalize().dot(Js)),fv(t)}function pv(){Wn&&(mh.set(Wn.x,Wn.z+Wn.h+.5,-Wn.y).project(En.cam),En.popup.style.transform=`translate(${ul((mh.x+1)/2*innerWidth,80,innerWidth-80).toFixed(1)}px,${ul((1-mh.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function mm(n,e){return!Wn||Qe||(n||e)&&(CS.setFromCamera(new xe(n,e),En.cam),PS.center.set(Wn.x,Wn.z+Wn.h+.15,-Wn.y),!CS.ray.intersectsSphere(PS))?!1:(mv(),!0)}function mv(){if(!Wn||Qe)return;let n=Wn,e=En.cam,t=e.position,i=e.rotation.y,s=n.yaw??(n.kind==="stool"?i:Math.atan2(-(t.x-n.x),-t.z-n.y));Qe={s:n,t:En.still?1:0,up:!1,armed:!1,from:[t.x,t.y,t.z],yaw:i,pitch:e.rotation.x,to:vL(i,s),turned:!1},fv(null),En.calm(),En.sound(!0)}function Io(){!Qe||Qe.up||(Qe.up=!0,En.still&&(Qe.t=0),En.sound(!1))}function gv(n,e){if(!Qe)return;if(e?Qe.armed&&Io():Qe.armed=!0,Qe.up){Qe.t-=n/.6,Qe.t<=0&&(Qe=null,En.free());return}if(Qe.turned)return;Qe.t=Math.min(1,Qe.t+n/.8);let t=dm(Qe.t);En.turn(Qe.yaw+(Qe.to-Qe.yaw)*t,Qe.pitch+(-.1-Qe.pitch)*t),Qe.turned=Qe.t===1}function bv(n){let{s:e,from:t}=Qe,i=dm(ul(Qe.t,0,1)),s=dm(ul(Qe.t*1.5-.5,0,1));return n.set(t[0]+(e.x-t[0])*i,t[1]+(e.z+Math.max(xL,e.h+bL)-t[1])*s,t[2]+(-e.y-t[2])*i)}var xv=()=>Qe?.s;function gm(n,e){if(!Qe)return null;let{s:t,from:i}=Qe,s=dm(ul(Qe.t,0,1));return{x:i[0]+(t.x-i[0])*s,y:-i[2]+(t.y+i[2])*s,z:t.z,yaw:n,pitch:e,sit:!Qe.up&&Qe.t>.35}}var _m={};oi(_m,{act:()=>_h,aimed:()=>ym,busy:()=>hl,debug:()=>PL,init:()=>wv,kind:()=>RL,leave:()=>Rv,look:()=>Av,lost:()=>Tv,mine:()=>Sv,news:()=>Ev,no:()=>Mh,pull:()=>Cv,update:()=>Pv});var IS=(n,e,t,i)=>-Math.sin(n.yaw)*(e.x-n.x)+Math.cos(n.yaw)*(e.y-n.y)>=t*i,vv=(n,e,t=0)=>!!n&&!!e&&!((n.f|e.f)&18)&&Math.abs(n.z-e.z)<.6&&Math.hypot(n.x-e.x,n.y-e.y)<2+t,LS=(n,e,t=!1)=>{if(!vv(n,e,t?.7:0))return!1;let i=Math.hypot(n.x-e.x,n.y-e.y),s=t?.5:.77;return i>.2&&IS(n,e,i,s)&&IS(e,n,i,s)};var SL=.98,EL=.62,xm=(n,e,t)=>Math.max(e,Math.min(t,n)),TL=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,NS=n=>(n=xm(n,0,1),n*n*(3-2*n)),At=null,Sa=null,bi=[],Zs=[],Mv=new Map,Zt=null,_v=!1,FS="";function wv(n){At=n,Sa=At.popup;let[e,t]=Sa.querySelectorAll("button");e.onclick=()=>_h(),t.onclick=()=>Mh()}var gs=n=>{for(let e of At.all())if(e.id===n)return e;return null},yh=()=>performance.now(),vm=n=>n.now&&!n.drives?n.now:null,AL=()=>{let n=At.me();return{x:n.x,y:n.y,z:n.z,yaw:n.yaw,f:(n.wet?2:0)|(n.sit?16:0)}},ym=()=>Zt!==null,RL=()=>Zt?.kind??null,Sv=()=>Zs.find(n=>n.a===At?.id()||n.b===At?.id())??null,hl=()=>!!At&&!!Sv();function Ev(n){let e=At.id(),t={a:n.a,b:n.b,t:yh()},i=bi.length;bi=bi.filter(r=>r.a!==n.a||r.b!==n.b);let s=gs(n.a===e?n.b:n.a);n.s==="ask"?bi.push(t):n.s==="yes"?(Zs=Zs.filter(r=>![r.a,r.b].some(a=>a===n.a||a===n.b)),Zs.push(t)):n.s==="no"&&n.a===e&&s?(Mv.set(s.id,yh()),At.say(`${s.name} does not want to shake hands`)):n.s==="off"&&n.b===e&&s&&i>bi.length&&At.say(`${s.name} took the hand back`)}function Tv(){bi=[],Zs=[],Mv.clear()}var vh=new L,CL=new L;function Av(n,e){_v=!0;let t=null,i=At?.id();if(i&&n&&!hl()){let s=AL(),r=bi.find(o=>o.b===i&&vv(s,vm(gs(o.a)??{}),.7)),a=bi.find(o=>o.a===i);if(r)t={p:gs(r.a),kind:"answer"};else if(a&&gs(a.b))t={p:gs(a.b),kind:"wait"};else if(!e){let o=9;for(let c of At.all()){let l=vm(c);if(!l||!LS(s,l)||yh()-(Mv.get(c.id)??-1e9)<2e4||Zs.some(h=>h.a===c.id||h.b===c.id))continue;let u=Math.hypot(l.x-s.x,l.y-s.y);u<o&&!At.wall(CL.copy(At.cam.position),vh.set(l.x,l.z+1.3,-l.y))&&(o=u,t={p:c,kind:"ask"})}}}Zt=t,US()}function US(){if(!Sa)return;let n=Zt?Zt.kind+Zt.p.id+Zt.p.name:"";if(n!==FS&&(FS=n,Sa.classList.toggle("on",!!Zt),Zt)){let[s,r,a]=[Sa.querySelector("b"),...Sa.querySelectorAll("button")],o=Zt.kind,c=Zt.p.name;s.textContent=o==="answer"?`${c} wants to shake hands`:o==="wait"?`Waiting for ${c}`:"",s.hidden=o==="ask",r.hidden=o==="wait",a.hidden=o==="ask",r.firstChild.textContent=o==="ask"?"Shake hands":"Shake",a.firstChild.textContent=o==="wait"?"Cancel":"No"}if(!Zt)return;let e=Zt.p.now,t=Sa.offsetWidth/2+12;vh.set(e.x,e.z+Zt.p.body.height+.3,-e.y).project(At.cam);let i=vh.z>1;Sa.style.transform=`translate(${(i?innerWidth/2:xm((vh.x+1)/2*innerWidth,t,Math.max(t,innerWidth-t))).toFixed(1)}px,${(i?90:xm((1-vh.y)/2*innerHeight,90,innerHeight-90)).toFixed(1)}px) translate(-50%,-100%)`}function _h(){return hl()?!0:Zt?(Zt.kind!=="wait"&&At.send({t:"shake",to:Zt.p.id}),!0):!1}var Mh=()=>!Zt||Zt.kind==="ask"?!1:(At.send({t:"shake",to:Zt.p.id,no:!0}),!0);function Rv(){let n=bi.find(e=>e.a===At?.id());n&&At.send({t:"shake",to:n.b,no:!0})}function Cv(n,e,t){let i=At&&Sv();if(!i)return null;let s=gs(i.a===At.id()?i.b:i.a),r=s&&vm(s);if(!r)return null;let a=At.me(),o=r.x-a.x,c=r.y-a.y,l=Math.hypot(o,c)||1,u=yh()-i.t,h=l-SL,f=u<2700&&Math.abs(h)>.03?xm(h*1.3,-.3,.5):0,d=Math.cos(n),p=Math.sin(n),x=o/l*f,m=c/l*f,g={x:x*d+m*p,y:m*d-x*p,yaw:n,pitch:e};if(u<1500){let v=1-Math.exp(-t*7),S=TL(Math.atan2(-o,c),n);g.yaw=n+(S-n)*v,g.pitch=e+(-.3-e)*v}return g}function Pv(n){if(!At)return;let e=yh(),t=At.id();_v||(Zt=null,US()),_v=!1;for(let o of bi)e-o.t>=1e4&&o.a===t&&gs(o.b)&&At.say(`${gs(o.b).name} did not answer`);let i=o=>o===t||!!gs(o);bi=bi.filter(o=>e-o.t<1e4&&i(o.a)&&i(o.b)),Zs=Zs.filter(o=>e-o.t<3400&&i(o.a)&&i(o.b));let s=o=>o===t?n:gs(o)?.body,r=o=>o===t?At.me():vm(gs(o)),a=o=>o?.height??1.75;for(let o of At.all())o.body.hand=null;n&&(n.hand=null);for(let o of bi){let c=s(o.a);c&&r(o.a)&&(c.hand={out:!0})}for(let o of Zs){let c=r(o.a),l=r(o.b),u=(e-o.t)/1e3;if(!c||!l||u>3400/1e3-.45||Math.hypot(c.x-l.x,c.y-l.y)>2.9)continue;let h=s(o.a),f=s(o.b),d=Math.atan2(-(l.x-c.x),l.y-c.y),p=Math.sin((u-1)*Math.PI*2*2.1)*.04*NS((u-1)/.25)*NS((2.45-u)/.25),x={x:(c.x+l.x)/2,y:(c.y+l.y)/2,z:(c.z+l.z)/2+EL*(a(h)+a(f))/2+p};h&&(h.hand={...x,face:d}),f&&(f.hand={...x,face:d+Math.PI})}}var PL={get open(){return bi},get on(){return Zs},get over(){return Zt}};var Ea=new Map,IL=crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),Fr=null,Vv={send:n=>er(n),id:()=>bn==="on"?Qt.id:0,ids:()=>[...Pt.keys()],time:()=>_t.last()-(bs??0),now:()=>performance.now()-(bs??0),join(n){Fr=n,bn==="on"&&n.sync([...Ea].map(([e,t])=>[e,t.by,t.r]),!Pt.size)}},ii=n=>document.querySelector(n),LL=170,KS=95,jS=1,YS=2,Nv=4,kS=8,Fv=16,JS=32,Wv=/^https?:$/.test(location.protocol)&&"WebSocket"in window,Pt=new Map,qv=new lt,Mm=new L,_t=null,Di=null,bn="off",Qt=null,Ln=null,Qs="",$S="",wh=1,Em=0,bs=null,Uv="",OS=0,kv=0,BS=0,dl=[],zS="",tr=()=>bn==="on",Xv=()=>Pt.values(),Rm=(n,e)=>{for(let t of Pt.values())if(t.now&&Math.abs(t.now.z-n[2])<1.4&&Math.hypot(t.now.x-n[0],t.now.y-n[1])<e)return!0;return!1},Cm=n=>{for(let e of Pt.values())if(e.now&&n(e.now.x,e.now.y,e.now.z))return!0;return!1},er=n=>{Di?.readyState===1&&Di.send(JSON.stringify(n))},Pm=n=>{for(let e of Pt.values())if(e.spot===n)return!0;return!1},Kv=n=>er({t:"lift",k:n}),jv=(n,e)=>er({t:"door",i:n,on:e}),Yv=n=>er({t:"chat",text:n});function Jv(n){if(_t=n,_t.cam.layers.enable(uh),_t.cam.layers.enable(Dx),!!Wv){document.body.classList.add("online"),_t.sc.add(qv);try{Qs=ii("#name").value=localStorage.getItem("name")??""}catch{}$S=(new URLSearchParams(location.search).get("room")??"").toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,30),Bx({send:er,id:()=>Qt?.id??0,sound:()=>Zi.ctx&&Zi.master?{ctx:Zi.ctx,out:Zi.master}:null,people:()=>[...Pt.values()].filter(e=>e.now).map(e=>({id:e.id,mic:e.mic,far:QS(e)})),ear:e=>{let t=Pt.get(e);return t?.now?(Mm.set(t.now.x,t.now.z+1.6,-t.now.y).applyMatrix4(_t.cam.matrixWorldInverse),{x:Mm.x,y:Mm.y,z:Mm.z,level:Math.abs(t.now.z-_t.me().z)<2.4}):null}}),wv({send:er,say:_t.say,cam:_t.cam,popup:ii("#palm"),wall:_t.wall,me:_t.me,id:()=>bn==="on"?Qt.id:0,all:()=>Pt.values()}),ii("#name").addEventListener("change",Tm),ii("#name").addEventListener("input",()=>{clearTimeout(Bv),Bv=setTimeout(Tm,700),Sh()}),Sh(),zx()?(ii("#mic").onclick=e=>{Lo(!Nr.on),e.detail&&ii("#mic").blur()},kL()):ii("#mic").remove()}}var ZS=n=>_t.warm(n).catch(()=>{}),QS=n=>{let e=_t.me();return Math.hypot(n.now.x-e.x,n.now.y-e.y,(n.now.z-e.z)*2.2)};function Sh(){let n=ii("#name").value.trim(),e=n||Qt?.name,t=ii("#iam");if(ii("#log").classList.toggle("saved",!!n&&n===Qs),!e||!n&&Qs){t.textContent="Without a login you get a random name";return}let i=document.createElement("b");i.textContent=e,t.replaceChildren("You are ",i)}var Ov=null,Bv=0;function Tm(){clearTimeout(Bv);let n=ii("#name").value.trim();if(n!==Qs){Qs=n;try{localStorage.setItem("name",n)}catch{}}bn==="on"&&Ov!==Qs&&(Ov=Qs,er({t:"name",name:Qs})),Sh()}var Ni=null,zv=null,Hv=0;try{let n=JSON.parse(localStorage.getItem("character"));Number.isInteger(n?.look)&&n.look>=0&&n.look<px&&(Ni={look:n.look,style:ga(n.style)})}catch{}var eE={look:Math.floor(Math.random()*px),style:null},$v=()=>Ni??Qt??eE,Zv=()=>{let{look:n,style:e}=Ni??Qt??(Ni=eE);return{look:n,style:e??null}};function Qv(n,e){Ni={look:n,style:ga(e)};try{localStorage.setItem("character",JSON.stringify(Ni))}catch{}clearTimeout(Hv),Hv=setTimeout(tE,500)}function tE(){if(clearTimeout(Hv),bn!=="on")return;Object.assign(Qt,Ni),Ln?.wear(Qt.look,Qt.style);let n=JSON.stringify(Ni);n!==zv&&(zv=n,er({t:"look",...Ni}))}function ey(){Wv&&(Tm(),bn==="off"&&Am())}function Am(){clearTimeout(BS),bn="wait";let n=($S||"campus")+(wh>1?"-"+wh:""),e=Di=new WebSocket(location.origin.replace(/^http/,"ws")+"/ws?room="+n);e.binaryType="arraybuffer",kv=performance.now(),e.onopen=()=>{Ov=Qs;let t=Ni??Qt;zv=Ni&&JSON.stringify(Ni),er({t:"hello",key:IL,name:Qs||Qt?.name,look:t?.look,style:t?.style})},e.onmessage=t=>{e===Di&&(kv=performance.now(),typeof t.data!="string"?NL(t.data):t.data!=="pong"&&DL(JSON.parse(t.data)))},e.onclose=t=>{if(e!==Di)return;Di=null;let i=bn;bn="wait";for(let s of[...Pt.keys()])nE(s);if(Vx(),Tv(),i==="on"&&(Fr?.lost(),_t.change()),t.code===4001&&wh<20)return wh++,Am();Em>3&&(wh=1),BS=setTimeout(Am,Math.min(3e4,1e3*2**Em++)*(.7+Math.random()*.6)),Im()}}setInterval(()=>{Di?.readyState===1&&(performance.now()-kv>15e4?Di.close():Di.send("ping"))},25e3);document.addEventListener("visibilitychange",()=>{document.hidden?(wm=Nr.on,wm&&Lo(!1)):(wm&&Lo(!0),wm=!1,bn==="wait"&&!Di&&(Em=0,Am()))});var wm=!1;function DL(n){let e=Pt.get(n.id);if(n.t==="welcome"){Em=0,bn="on",bs=null,Uv="",Qt={id:n.id,look:n.look,style:ga(n.style),name:n.name};for(let t of n.people)GS(t);HS(n.lift);for(let t of Pt.values())t.now=rE(t,0);Ln&&(_t.sc.remove(Ln.root),Ln.free()),Ln=new To(Qt.look,n.name,!0,ZS,Qt.style),_t.sc.add(Ln.root),_t.change(),_t.place((t,i)=>Cm((s,r)=>Math.hypot(s-t,r-i)<1)),Nr.on&&er({t:"mic",on:!0}),Tm(),Ni&&tE(),Ea.clear();for(let[t,i,s]of n.cars??[])Ea.set(t,{by:i,r:s});Fr?.sync(n.cars??[],!n.people.length)}else if(n.t==="park")Ea.delete(n.i),Fr?.park(n);else if(n.t==="car"){for(let t of n.c){let i=Ea.get(t[0]);i?i.r=t:Ea.set(t[0],{by:0,r:t})}Fr?.news(n)}else if(n.t==="seat"){let t=Ea.get(n.i);t?t.by=n.by:Ea.set(n.i,{by:n.by,r:null}),Fr?.seat(n)}else if(n.t==="hit")Fr?.hit(n);else if(n.t==="noise")Fr?.noise(n);else if(n.t==="join")GS(n.p),Sm(n.p.name+" joined");else if(n.t==="leave")e&&(Sm(e.name+" left"),nE(n.id));else if(n.t==="name")e?e.name=n.name:n.id===Qt?.id&&(Qt.name=n.name,Sh(),Sm("You are now "+n.name));else if(n.t==="mic")e&&(e.mic=n.on);else if(n.t==="look")e&&(e.look=n.look,e.style=ga(n.style),e.body.wear(e.look,e.style));else if(n.t==="shake")Ev(n);else if(n.t==="lift")HS(n.s);else if(n.t==="door"){let t=_t.dyn[n.i];t?.man&&!t.lock&&(t.on=n.on)}else if(n.t==="chat"){let t=n.id===Qt?.id,i=t?Qt?.look:e?.look;_t.chat?.({id:n.id,name:n.name,text:n.text,own:t,color:Number.isInteger(i)?`hsl(${30+Math.round(i*111)%300} 72% 72%)`:""})}else n.t==="rtc"?Pt.has(n.from)&&Gx(n):n.t==="ice"&&Wx(n.servers)}var HS=n=>{sE(n.t),hS(_t.L,n,(_t.last()-n.t-bs)/1e3)};function GS(n){if(Pt.has(n.id))return;let e=ga(n.style),t={...n,style:e,body:new To(n.look,n.name,!1,ZS,e),buf:[],now:null};t.body.root.visible=!1,qv.add(t.body.root),Pt.set(t.id,t),n.at&&t.buf.push(iE(n.at,-1e9))}function nE(n){let e=Pt.get(n);e&&(js(n),e.spot&&xh(e.spot),qv.remove(e.body.root),e.body.free(),Pt.delete(n))}var iE=([n,e,t,i,s,r],a)=>({t:a,x:n,y:e,z:t,yaw:i/1e4,pitch:s/80,f:r});function sE(n){let e=performance.now()-n;bs===null||Math.abs(e-bs)>5e3||e<bs?bs=e:bs+=(e-bs)*.01}function NL(n){let e=new DataView(n),t=e.getUint32(0,!0);sE(t);for(let i=4;i+18<=n.byteLength;i+=18){let s=Pt.get(e.getUint16(i,!0));if(!s)continue;let r=iE([e.getFloat32(i+2,!0),e.getFloat32(i+6,!0),e.getFloat32(i+10,!0),e.getInt16(i+14,!0),e.getInt8(i+16),e.getUint8(i+17)],t),a=s.buf.at(-1);a&&t-a.t>260&&s.buf.push({...a,t:t-KS}),s.buf.push(r),s.buf.length>40&&s.buf.shift()}}var FL=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,VS=n=>n.f&Nv?_t.L.z+n.z:n.z;function rE(n,e){let t=n.buf;if(!t.length)return null;for(;t.length>1&&t[1].t<=e;)t.shift();let i=t[0],s=t[1],r=s&&s.t>i.t?Math.max(0,Math.min(1,(e-i.t)/(s.t-i.t))):0;s&&Math.hypot(s.x-i.x,s.y-i.y)>4&&(r=r<1?0:1);let a=s??i,o=VS(i),c=r>.5?a:i;return{x:i.x+(a.x-i.x)*r,y:i.y+(a.y-i.y)*r,z:o+(VS(a)-o)*r,yaw:FL(i.yaw,a.yaw,r),pitch:i.pitch+(a.pitch-i.pitch)*r,f:c.f,ground:!!(c.f&jS),wet:!!(c.f&YS)}}function UL(n,e,t){let i=e.f&Fv?n.spot&&Math.hypot(n.spot.x-e.x,n.spot.y-e.y)<.3&&Math.abs(n.spot.z-e.z)<.5?n.spot:Po(e.x,e.y,e.z):null,s=!!(e.f&JS);return n.spot&&n.spot!==i&&xh(n.spot),n.spot=i,i&&(s?hv(i,e.x,e.y,e.yaw):xh(i),t.sit&&n.id<Qt.id&&Po(t.x,t.y,t.z)===i&&_t.up()),e.f&Fv?{h:i?.h??.475,yaw:s?e.yaw:i?.yaw??null,desk:s}:null}var Iv=0;function pl(n){if(!Wv||bn==="off")return;let e=performance.now(),t=_t.me();if(bn==="on"){if(e-OS>=KS){let i=(t.ground?jS:0)|(t.wet?YS:0)|(t.cab?Nv:0)|(t.open?kS:0)|(t.sit?Fv:0)|(t.desk?JS:0),s=t.cab?t.z-_t.L.z:t.z,r=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw)),a=[t.x.toFixed(2),t.y.toFixed(2),s.toFixed(2),r.toFixed(2),t.pitch.toFixed(2),i].join();if(a!==Uv&&Di?.readyState===1){Uv=a,OS=e;let o=new DataView(new ArrayBuffer(16));o.setFloat32(0,t.x,!0),o.setFloat32(4,t.y,!0),o.setFloat32(8,s,!0),o.setInt16(12,Math.round(r*1e4),!0),o.setInt8(14,Math.round(t.pitch*80)),o.setUint8(15,i),Di.send(o.buffer)}}Pv(Ln);for(let i of Pt.values()){let s=i.now=rE(i,e-(bs??0)-LL);if(i.body.root.visible=!!s,!s)continue;i.body.say(i.name,i.mic&&_a(i.id));let r=Fr?.of(i.id);if(i.drives=!!r,r){let a=r.o.position;s.x=a.x,s.y=-a.z,s.z=a.y,i.body.ride(n,r,_t.cam)}else s.seat=UL(i,s,t),i.body.pose(n,s,_t.cam)&&Ub(s.x,s.y,s.z,i.body.sp>4.4,s.f&Nv?"stepscab":s.f&kS?"out":"stepsin")}if(Ln){let i=!t.cab&&(!!Ln.hand||Ln.arm>.02);Ln.alone(i),Ln.root.visible=t.cab||i,t.cab||i?Ln.pose(n,t,null):(Ln.arm=0,Ln.last=Ln.turn=null)}}Xx(n),Iv+=n,Iv>.12&&(Iv=0,Im())}var ty=()=>tr()?[...Pt.values()].filter(n=>n.now).map(n=>[n.now.x,n.now.y,n.now.z,jp(n.look)]):[],Lv="",fl=0,Dv=!1;async function Lo(n){Lv="";try{await Hx(n),n&&window.watch?.("voice_on")}catch(e){Lv=e?.name==="NotFoundError"?"No microphone found":e?.name==="NotAllowedError"?"The browser blocks the microphone. Allow it next to the address of this page.":"The microphone does not start",Sm(Lv,7)}Im()}function kL(){let n=t=>t.code==="KeyV"&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&t.target.tagName!=="INPUT";addEventListener("keydown",t=>{!n(t)||t.repeat||!tr()||(fl=t.timeStamp||1,Dv=Nr.on,Dv||Lo(!0))});let e=t=>{if(!fl)return;let i=t-fl>350;fl=0,(Dv||i)&&Lo(!1)};addEventListener("keyup",t=>{t.code==="KeyV"&&e(t.timeStamp)}),addEventListener("blur",()=>{fl&&(fl=0,Lo(!1))})}function Sm(n,e=4){dl.push([n,performance.now()+e*1e3]),dl.length>3&&dl.shift()}var OL=(n,e)=>{let t=document.createElement("div");return t.textContent=n,t.className=e,t},WS="";function Im(){let n=performance.now(),e=Pt.size,t=Nr.on;dl=dl.filter(c=>c[1]>n);let i=[[bn==="on"?e?e+1+" people here":"You are the first one here":"Playing alone. Looking for the others.","n"],..._a()?[["You","t"]]:[],...[...Pt.values()].filter(c=>c.mic&&_a(c.id)).slice(0,5).map(c=>[c.name,"t"]),...dl.map(c=>[c[0],"i"])],s=JSON.stringify(i);s!==WS&&(WS=s,ii("#who").replaceChildren(...i.map(c=>OL(...c))));let r=ii("#mic");r&&(r.classList.toggle("off",!t),r.classList.toggle("talk",_a()),r.setAttribute("aria-pressed",String(t)),r.setAttribute("aria-label",t?"Turn the microphone off":"Turn the microphone on")),ii("#n").textContent=bn==="on"?e+1:"";let a=JSON.stringify([Qt?.name,bn,[...Pt.values()].map(c=>[c.id,c.name,Nr.hushed.has(c.id)])]),o=ii("#here");if(a!==zS){zS=a,Sh(),o.hidden=bn!=="on";let c=document.activeElement?.dataset?.id;Gv.clear(),o.replaceChildren(...o.hidden?[]:[XS(0,Qt.name),...[...Pt.values()].map(l=>XS(l.id,l.name))]),c&&o.querySelector(`[data-id="${c}"]`)?.focus()}for(let[c,l]of Gv){let u=Pt.get(c),h=u?u.now?Math.round(QS(u))+" m":"":"You",f=u?!!u.mic&&_a(c):_a();l.far.textContent!==h&&(l.far.textContent=h),l.bars.hidden===f&&(l.bars.hidden=!f)}}var Gv=new Map,qS=(n,e)=>`<svg class="i ${e}" aria-hidden="true"><use href="#i-${n}"/></svg>`;function XS(n,e){let t=document.createElement("div"),i=n&&Nr.hushed.has(n);if(t.className="row p"+(i?" mute":""),t.innerHTML='<span></span><div class="bars" hidden><i></i><i></i><i></i></div><small></small>',t.firstChild.textContent=e,Gv.set(n,{bars:t.children[1],far:t.children[2]}),n){let s=document.createElement("button");s.type="button",s.dataset.id=n,s.setAttribute("aria-pressed",String(!i)),s.setAttribute("aria-label","Hear "+e),s.title=i?"Unmute":"Mute",s.innerHTML=qS("snd","yes")+qS("sndoff","no"),s.onclick=()=>{qx(n,!i),Im()},t.append(s)}return t}var BL={get state(){return bn},get me(){return Qt},get body(){return Ln},all:Pt,voice:Kx,talk:Lo,get ws(){return Di}};var fy={};oi(fy,{close:()=>Aa,init:()=>hy,key:()=>uy,on:()=>Fo,open:()=>Dm,panel:()=>cy,push:()=>ly});var Do=n=>document.querySelector(n),Th=document.body.classList,zL=50,es=null,nr=null,si=null,ny=null,en=null,No=null,iy=null,ri=!1,Ur=!1,qn=!1,sy=!1,ry=0,Eh=0,Fo=()=>qn;function ay(){if(!No||!en)return;let n=en.value.trim().length>0;ny.classList.toggle("has",n),No.disabled=!n}function oy(){iy&&(iy.textContent=Eh?Eh>99?"99+":String(Eh):"")}function Ta(){si&&(si.scrollTop=si.scrollHeight)}function aE(){ri||(clearTimeout(ry),nr?.classList.remove("dim"),!qn&&si?.children.length&&(ry=setTimeout(()=>{qn||nr?.classList.add("dim")},12e3)))}function cy(n){Ur=!!n,Th.toggle("chat-panel",ri&&Ur),Ur?(Eh=0,oy(),Ta(),requestAnimationFrame(()=>{Ur&&Ta()})):ri&&qn&&Aa(!1)}function Dm(n=!0){if(!es||!en)return!1;if(ri)return Ur?(qn||(qn=!0,es.stop(),Th.add("chatting"),nr.classList.add("open"),Ta()),n&&document.activeElement!==en&&en.focus({preventScroll:!0}),!0):!1;if(!qn){if(!es.can())return document.activeElement===en&&en.blur(),!1;qn=!0,sy=es.free(),es.stop(),Th.add("chatting"),nr.classList.add("open"),clearTimeout(ry),nr.classList.remove("dim"),Ta()}return n&&document.activeElement!==en&&en.focus({preventScroll:!0}),!0}function Aa(n=!0){if(!qn)return!1;qn=!1;let e=sy;return sy=!1,Th.remove("chatting"),nr.classList.remove("open"),document.activeElement===en&&en.blur(),ri||(Ta(),requestAnimationFrame(()=>{qn||Ta()})),!ri&&n&&e&&es.lock(),aE(),!0}function HL(n){if(!si)return;let e=document.createElement("div");e.className="m sys",e.textContent=n,oE(e,!0)}function oE(n,e){let i=!(ri?Ur:qn)||si.scrollHeight-si.scrollTop-si.clientHeight<28;for(si.append(n);si.children.length>zL;)si.firstChild.remove();nr.classList.add("filled"),(i||e)&&Ta(),aE()}function ly({name:n,text:e,own:t,color:i}){if(!si||!e)return;let s=document.createElement("div");s.className="m"+(t?" own":"");let r=document.createElement("b");r.textContent=n,!t&&i&&(r.style.color=i);let a=document.createElement("span");a.textContent=e,s.append(r," ",a),oE(s,!!t),ri&&!Ur&&!t&&(Eh++,oy())}function cE(){let n=en.value.trim();n&&(es.live()?(es.send(n),en.value="",ay()):HL("Not connected yet")),ri||Aa(!0)}function uy(n){return!es||!en?!1:qn||n.target===en?n.isComposing?!0:n.key==="Enter"||n.code==="NumpadEnter"?(n.preventDefault(),n.stopPropagation(),cE(),!0):(n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),Aa(!0),ri&&Ur&&es.esc?.()),!0):!ri&&(n.key==="Enter"||n.code==="NumpadEnter")&&!n.repeat&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.isComposing?!es.can()||n.target?.closest?.("input,textarea,select,button,a")?!1:(n.preventDefault(),n.stopPropagation(),Dm(!0),!0):!1}function hy(n){if(es=n,nr=Do("#chat"),si=Do("#chat-log"),ny=Do("#chat-bar"),en=Do("#chat-in"),No=Do("#chat-send"),iy=Do("#chat-n"),!(!nr||!en)){if(ri=Th.contains("touch"),ri){let e=Do("#mchat");e&&e.append(nr),en.placeholder="Write a message"}if(typeof ResizeObserver<"u"){let e=!0;new ResizeObserver(()=>{let t=si.clientHeight>0;t&&(!ri&&!qn||ri&&Ur&&e)&&Ta(),e=!t}).observe(si)}en.addEventListener("focus",()=>{qn||Dm(!1)}),en.addEventListener("blur",()=>{qn&&Aa(!1)}),en.addEventListener("input",ay),No.addEventListener("pointerdown",e=>e.preventDefault()),No.onclick=()=>cE(),ny.addEventListener("pointerdown",e=>{e.target===en||e.target===No||No.contains(e.target)||(e.preventDefault(),Dm(!0))}),ay(),oy()}}var yy={};oi(yy,{done:()=>Um,esc:()=>Ah,hide:()=>ts,init:()=>vy,panel:()=>ir,pause:()=>xy,peek:()=>Fm,side:()=>my,walk:()=>by});var dy=n=>document.querySelector(n),Fi=document.body.classList,Uo=null,xn="",Ui=0,uE=!1,py="Start walking",Nm=0,Fm=()=>Ui>0,my=()=>xn!=="";function ir(n){if(xn=n===xn?"":n,Fi.toggle("open",!!xn),xn)for(let e of document.querySelectorAll("#side section"))e.hidden=e.id!==xn;for(let e of document.querySelectorAll("[data-t]"))e.setAttribute("aria-expanded",String(e.dataset.t===xn));Uo.shows(xn)}var gy=n=>dy("#go span").textContent=n;function lE(n){Fi.contains("online")&&(Ui||(uE=Uo.free()),Ui=n,Fi.add("peek"),Fi.remove("tip"),xn!=="people"&&ir("people"),gy("Save"))}function ts(n=!0){Ui&&(Ui=0,Fi.remove("peek"),xn&&ir(xn),document.activeElement?.blur?.(),gy(py),n&&uE&&Uo.lock())}function Um(){return Ui?(ts(),!0):!1}function Ah(){return Ui?(ts(),!0):xn?(ir(xn),!0):!1}function by(){xn&&ir(xn),clearTimeout(Nm),Fi.contains("begun")||(Fi.add("begun"),Fi.contains("online")&&!Fi.contains("touch")&&(Nm=setTimeout(()=>{Fi.contains("walking")&&!Ui&&(Fi.add("tip"),Nm=setTimeout(()=>Fi.remove("tip"),6e3))},2200)))}function xy(){ts(!1),clearTimeout(Nm),Fi.remove("tip"),py="Keep walking",gy(py)}function vy(n){Uo=n;for(let t of document.querySelectorAll("[data-t]"))t.onclick=i=>{let s=t.dataset.t;Uo.walking()&&s==="people"?Ui?ts():lE(2):(ts(!1),s==="look"&&xn!==s&&Uo.rest(),ir(s)),i.detail&&t.blur()};addEventListener("keydown",t=>{t.key!=="Tab"||!Uo.walking()||t.altKey||t.ctrlKey||t.metaKey||(t.preventDefault(),t.repeat||(Ui===2?ts():lE(1)))}),addEventListener("keyup",t=>{t.key==="Tab"&&Ui===1&&(document.activeElement===dy("#name")?Ui=2:ts())}),addEventListener("blur",()=>{Ui===1&&ts(!1)}),dy("#in").addEventListener("pointerdown",()=>{xn&&xn!=="look"&&ir(xn)});let e=window.visualViewport;if(e)for(let t of["resize","scroll"])e.addEventListener(t,()=>document.body.style.setProperty("--kb",Math.max(0,innerHeight-e.height-e.offsetTop).toFixed(0)+"px"))}var Ry={};oi(Ry,{clear:()=>Bm,debug:()=>XL,draw:()=>Sy,init:()=>Ay,on:()=>Lh,panel:()=>Ty,prime:()=>wy,studio:()=>mE});var ml=n=>document.querySelector(n),vn=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),n==="button"&&(i.type="button"),i},GL=[["cast","Person"],["skin","Skin"],["hair","Hair"],["wear","Clothes"]],_y=new Map,ki=0,xs=null,kr="cast",xi=null,ko=!1,sr=null,Lh=()=>ko,dE=n=>window.requestIdleCallback?requestIdleCallback(n,{timeout:250}):setTimeout(n,30),pE=()=>navigator.connection?.saveData;function wy(){!document.body.classList.contains("online")||pE()||dE(()=>{if(ko||document.body.classList.contains("begun"))return;let{look:n,style:e}=$v();Nx(),Tx(n,e).then(()=>{document.body.classList.contains("begun")||xE()},()=>{})})}var Ch=0;function Bm(){Ch++,Ex(new Set)}function Ih(n){let e=++Ch,t=[],i=new Set;if(ko&&!pE())if(kr==="cast"){let r=Pi.cast.map((a,o)=>(ki+o+1)%Pi.cast.length).slice(0,-1);n!==void 0&&n!==ki&&r.unshift(...r.splice(r.indexOf(n),1));for(let a of r){let o=_y.get(a)??null;i.size<3?(i.add(il(a,o)),t.push(()=>Tx(a,o))):t.push(()=>Qw(a,o))}}else for(let r of kr==="wear"?["tops","legs","shoes"]:kr==="hair"?["hair"]:[])for(let a of Pi[r])a.id!=="bald"&&t.push(()=>Sx(r+"_"+a.id));if(Ex(i),!t.length)return;let s=()=>dE(async()=>{if(!(e!==Ch||!t.length||document.hidden)){try{await t.shift()()}catch{}e===Ch&&t.length&&s()}});xi.ready.then(()=>{e===Ch&&xi?.mesh&&(s(),s())})}function mE(){let n=new Cs,e=new ds("#fff4e6",1.9),t=new ds("#cfe6ff",1.3),i=new ds("#dff0ff",.5);e.position.set(-1.4,2,2.4),t.position.set(1.6,1.8,-2.4),i.position.set(2.5,.4,1.5),n.add(new eo("#f2f6ff","#7d8a80",1.75),e,t,i);for(let s of n.children)s.layers.enable(Eo);return n}var Or=null;function gE(){if(Or)return Or;let n=mE(),e=new Yt(18,1,.1,40),t=new lt;e.layers.enable(Eo),n.add(t);let i=new it(new ci(2,2),new Dt({depthTest:!1,depthWrite:!1,uniforms:{mid:{value:new xe},ratio:{value:1}},vertexShader:"varying vec2 p; void main(){p=position.xy; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 p; uniform vec2 mid; uniform float ratio; float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);} void main(){vec2 d=(p-mid)*vec2(ratio,1.); vec3 c=mix(vec3(.225,.36,.29),vec3(.03,.05,.04),smoothstep(0.,1.45,length(d*vec2(1.,.72)))); gl_FragColor=vec4(c+(n(gl_FragCoord.xy)-.5)/170.,1.);}"}));return i.frustumCulled=!1,i.renderOrder=-9,n.add(i),Or={sc:n,cam:e,spin:t,wall:i,turn:.38,goal:.38,y:null,span:2}}var VL={cast:[.49,1.14],wear:[.49,1.14],skin:[.84,.5],hair:[.9,.34]};function Sy(n,e){let t=gE(),i=innerWidth,s=innerHeight,r=ml("#side"),a=i>s,o=a?[0,s<520?10:40,i-r.offsetWidth-28,s-(s<520?84:150)]:[0,70,i,s-r.offsetHeight-22],c=Math.max(80,o[2]-o[0]),l=Math.max(80,o[3]-o[1]);if(xi){let[f,d]=VL[kr],p=t.y===null?1:1-Math.exp(-e*7),x=xi.height;t.y=(t.y??0)+(f*x-(t.y??0))*p,t.span+=(Math.max(d*x,d*x*.62*l/c)-t.span)*p,t.turn+=(t.goal-t.turn)*(1-Math.exp(-e*14)),t.spin.rotation.y=Math.PI+t.turn,xi.pose(e,{x:0,y:0,z:0,yaw:0,pitch:0,ground:!0,wet:!1},null),xi.blob.visible=!0}let u=t.cam;u.aspect=c/l,u.position.set(0,(t.y??.9)+t.span*.05,t.span/2/Math.tan(u.fov*Math.PI/360)),u.lookAt(0,t.y??.9,0),u.setViewOffset(c,l,-o[0],-o[1],i,s),t.wall.material.uniforms.mid.value.set((o[0]+o[2])/i-1,1-(o[1]+o[3])/s),t.wall.material.uniforms.ratio.value=i/s;let h=n.toneMapping;n.toneMapping=hi,n.render(t.sc,u),n.toneMapping=h}var Ph=()=>Mo(ki,xs),km=n=>{xs=ga({...Ph(),...n}),Ey()};function Ey(){Qv(ki,xs),bE();for(let n of sr)n()}function bE(){let n=xi;n&&n.wear(ki,xs).then(()=>{xi===n&&(ml("#look .oops").hidden=!!n.wish)})}function Om(n=!1){let e=(n?2.55:.38)-Or.turn;Or.goal=Or.turn+Math.atan2(Math.sin(e),Math.cos(e))}function WL(n){Om(),_y.set(ki,xs),ki=n,xs=_y.get(n)??null,Ey(),Ih()}var My=(n,e)=>n.setAttribute("aria-pressed",String(e));function hE(n,e,t,i){let s=vn("div","cards");return Pi[e].forEach((r,a)=>{let o=vn("button","card"),c=vn("i"),[l,u]=Hw(e,a),h=r.name??`Person ${a+1}`;if(c.style.backgroundSize=`${Pr.wide*100}% ${Math.ceil(gx/Pr.wide)*100}%`,c.style.backgroundPosition=`${l/(Pr.wide-1)*100}% ${u/(Math.ceil(gx/Pr.wide)-1)*100}%`,o.append(c),o.title=h,o.setAttribute("aria-label",h),o.onclick=()=>i(r,a),e==="cast"){let f;o.onpointerenter=d=>{d.pointerType==="mouse"&&(f=setTimeout(()=>{ko&&kr==="cast"&&ki!==a&&Ih(a)},70))},o.onpointerleave=()=>clearTimeout(f),o.onfocus=()=>{o.matches(":focus-visible")&&ki!==a&&Ih(a)}}sr.push(()=>My(o,t(r,a))),s.append(o)}),n.append(s),s}function Rh(n,e,t,i,{plain:s="Original",when:r=()=>!0}={}){let a=vn("div","paint"),o=vn("h3","",e),c=vn("div","dots");a.append(o,c);let l=(p,x,m="")=>{let g=vn("button","dot "+m);return g.title=p,g.setAttribute("aria-label",p),x&&(g.style.background=x),c.append(g),g},u=s&&l(s,"","own");u&&(u.onclick=()=>km({[t]:void 0}));let h=i.map(p=>[p,l(p,p)]);for(let[p,x]of h)x.onclick=()=>km({[t]:p});let f=vn("label","dot any"),d=vn("input");d.type="color",f.title="Any colour",d.setAttribute("aria-label","Any colour"),f.append(d),c.append(f),n.append(a),d.oninput=()=>km({[t]:d.value}),sr.push(()=>{let p=Ph(),x=p[t];a.hidden=!r(p),u&&My(u,!x);let m=!1;for(let[v,S]of h)My(S,v===x),m||=v===x;let g=!!x&&!m;f.classList.toggle("set",g),f.style.background=g?x:"",x&&document.activeElement!==d&&(d.value=x)})}function qL(){sr=[];let n=ml("#look"),e=vn("div","tabs"),t={};e.setAttribute("role","tablist"),n.append(vn("h2","","Your character"),e);for(let[f,d]of GL){let p=vn("button","",d),x=t[f]=vn("div","page");p.id="tab-"+f,x.id="page-"+f,p.setAttribute("role","tab"),p.setAttribute("aria-controls",x.id),x.setAttribute("role","tabpanel"),x.setAttribute("aria-labelledby",p.id),p.onclick=()=>{kr!==f&&(Om(),kr=f,Ih());for(let m of sr)m()},sr.push(()=>{let m=kr===f;p.setAttribute("aria-selected",String(m)),p.tabIndex=m?0:-1,x.hidden=!m}),e.append(p),n.append(x)}let i=Pi.colours,s=(f,d,p,x)=>hE(t[f],p,m=>Ph()[d]===m.id,m=>{Om(m.back),km({[d]:m.id,...d==="hair"||Ph()[d]===m.id?{}:{[x]:void 0}})});hE(t.cast,"cast",(f,d)=>ki===d,(f,d)=>WL(d)),Rh(t.skin,"Skin colour","skin",i.skin,{plain:"Own skin colour"}),s("hair","hair","hair"),Rh(t.hair,"Hair colour","hairc",i.hair,{plain:"",when:f=>f.hair!=="bald"});let r=f=>t.wear.append(vn("h3","",f)),a=vn("p","","This outfit is one piece. Choose another top, and you can change the legs.");r("Top"),s("wear","top","tops","topc"),Rh(t.wear,"Colour of the top","topc",i.cloth),r("Legs"),t.wear.append(a);let o=s("wear","legs","legs","legsc");Rh(t.wear,"Colour of the legs","legsc",i.cloth,{when:f=>!Ir("top",f.top).whole}),sr.push(()=>{a.hidden=!Ir("top",Ph().top).whole,o.hidden=!a.hidden}),r("Shoes"),s("wear","shoes","shoes","shoesc"),Rh(t.wear,"Colour of the shoes","shoesc",i.cloth);let c=vn("p","oops","These clothes did not arrive. Check your connection and choose them again."),l=vn("div","end"),u=vn("button","","Reset"),h=vn("button","go","Done");c.hidden=!0,c.setAttribute("role","alert"),u.onclick=()=>{Om(),xs=null,Ey()},sr.push(()=>u.disabled=!xs),h.onclick=()=>vE(),l.append(u,h),n.append(c,l),n.addEventListener("keydown",f=>{let d=f.target;if(d.tagName==="INPUT"){f.key!=="Escape"&&f.stopPropagation();return}if(!/^(Arrow|Home|End)/.test(f.key)){(f.key===" "||f.key==="Enter")&&f.stopPropagation();return}f.stopPropagation(),f.preventDefault();let p=[...d.parentNode.children].filter(S=>S.tagName==="BUTTON"),x=p.indexOf(d),m=d.classList.contains("card")?4:1,g=f.key==="Home"?0:f.key==="End"?p.length-1:x+{ArrowRight:1,ArrowLeft:-1,ArrowDown:m,ArrowUp:-m}[f.key],v=p[g];v&&(v.focus(),(d.role==="tab"||d.getAttribute("role")==="tab")&&v.click())})}var fE=null;function xE(){fE??=Wt("people:thumbs:pic").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"image/avif"}));ml("#look").style.setProperty("--thumbs",`url(${e})`);for(let t of document.querySelectorAll("#look .card i"))t.textContent=""}).catch(()=>{fE=null;for(let n of document.querySelectorAll("#look .card i"))n.textContent=n.parentNode.title})}function Ty(n){if(n===ko)return;if(ko=n,document.body.classList.toggle("dressing",n),!n){Bm(),xi.root.removeFromParent(),xi.free(),xi=null;return}({look:ki,style:xs}=Zv()),sr||qL(),xE();let e=gE();e.y=null,e.turn=e.goal=.38,xi=new To(ki,"",!0,null,xs),e.spin.add(xi.root),bE(),Ih();for(let t of sr)t();ml("#tab-"+kr).focus({preventScroll:!0})}var vE=()=>{};function Ay(n){vE=n;let e=ml("#in"),t=null;e.addEventListener("pointerdown",i=>{ko&&(t=i.clientX,e.setPointerCapture(i.pointerId))}),e.addEventListener("pointermove",i=>{t===null||!Or||(Or.goal+=(i.clientX-t)*.011,t=i.clientX)});for(let i of["pointerup","pointercancel"])e.addEventListener(i,()=>t=null)}var XL={get look(){return ki},get style(){return xs},get me(){return xi},get set(){return Or}};var Jy={};oi(Jy,{ITEMS:()=>ai,active:()=>Ky,aim:()=>Vy,aimed:()=>ar,buy:()=>$m,close:()=>Gr,count:()=>Oo,find:()=>Gy,follow:()=>Qm,hint:()=>Wy,key:()=>jy,machines:()=>Jm,models:()=>Hy,move:()=>bl,open:()=>vl,pressed:()=>Yy,say:()=>Pa,setup:()=>zy,shown:()=>yn,step:()=>Bh,toggle:()=>dD,use:()=>NE,using:()=>Zm});var zm={items:{betop:{name:"Be Top",price:2,kind:"eat"},king:{name:"King Chocolat Cookies",price:2,kind:"eat"},eyoo:{name:"Eyoo Cream Up",price:2,kind:"eat"},capri:{name:"Capri Choco",price:2,kind:"eat"},genova:{name:"Genova Autentico",price:2,kind:"eat"},bono:{name:"Bono Cover",price:2,kind:"eat"},cola:{name:"Coca-Cola",price:4,kind:"drink"},zero:{name:"Coca-Cola Zero",price:4,kind:"drink"},fanta:{name:"Fanta",price:4,kind:"drink"},sprite:{name:"Sprite",price:4,kind:"drink"},hawai:{name:"Hawai",price:4,kind:"drink"},poms:{name:"Pom's",price:4,kind:"drink"},pulpy:{name:"Cappy Pulpy",price:4,kind:"drink"},ciel:{name:"Ciel water",price:2,kind:"drink"},espresso:{name:"Espresso",price:1,kind:"coffee",top:"#a8672f",fill:.45,sec:2.2},double:{name:"Double espresso",price:1,kind:"coffee",top:"#9a5a28",fill:.7,sec:3.2},macchiato:{name:"Macchiato",price:1,kind:"coffee",top:"#d9b288",fill:.55,sec:2.6},cappuccino:{name:"Cappuccino",price:1,kind:"coffee",top:"#f1e2cb",fill:.92,sec:3.6},chococino:{name:"Chocolate cappuccino",price:1,kind:"coffee",top:"#c99a72",fill:.92,sec:3.8},mocaccino:{name:"Mocaccino",price:1,kind:"coffee",top:"#8d5a3a",fill:.9,sec:3.6},lattemacchiato:{name:"Latte macchiato",price:1,kind:"coffee",top:"#ecd9bd",fill:.92,sec:3.8},milk:{name:"Hot milk",price:1,kind:"coffee",top:"#fbf7ee",fill:.9,sec:3.2},decaf:{name:"Decaf coffee",price:1,kind:"coffee",top:"#a56a36",fill:.55,sec:2.4},decafmacchiato:{name:"Decaf macchiato",price:1,kind:"coffee",top:"#dcb991",fill:.6,sec:2.7},decafcappuccino:{name:"Decaf cappuccino",price:1,kind:"coffee",top:"#f3e6d2",fill:.92,sec:3.6},barley:{name:"Barley coffee",price:1,kind:"coffee",top:"#7a4a26",fill:.7,sec:2.8},barleymacchiato:{name:"Barley macchiato",price:1,kind:"coffee",top:"#cba57c",fill:.72,sec:3},ginseng:{name:"Ginseng coffee",price:1,kind:"coffee",top:"#c79a68",fill:.75,sec:3},tea:{name:"Lemon tea",price:1,kind:"coffee",top:"#c9822f",fill:.9,sec:3.2},water:{name:"Hot water",price:1,kind:"coffee",top:"#cfdcdd",fill:.9,sec:2.8}},coffees:[["espresso","double","macchiato","cappuccino","chococino","mocaccino","lattemacchiato","milk"],["decaf","decafmacchiato","decafcappuccino","barley","barleymacchiato","ginseng","tea","water"]],machines:{coffee:{kind:"coffee",x:.328,cols:[-.0605,.1085],rows:[1.33,1.283,1.236,1.189,1.142,1.095,1.048,1.001],w:.161,h:.043,niche:[-.076,.124,.7,.93]},coffeeart:{kind:"coffee",x:.327,cols:[-.1385,.0081],rows:[1.2603,1.2172,1.1749,1.1332,1.0908,1.0484,1.0067,.9657],w:.143,h:.0365,niche:[-.148,.042,.693,.916]},snack:{kind:"snack",x:.352,from:-.265,to:.265,tray:.24,rows:[[1.6,.19,["betop","king","eyoo","capri","bono"]],[1.39,.2,["eyoo","genova","capri","bono","betop"]],[1.17,.2,["betop","king","eyoo","capri","genova","bono"]],[.935,.225,["cola","zero","fanta","sprite","hawai","poms"]],[.7,.225,["pulpy","ciel","cola","fanta","sprite","ciel"]],[.465,.225,["ciel","hawai","poms","pulpy","zero","cola"]]]},snackc:{kind:"snack",x:.352,from:-.3,to:.16,tray:.24,rows:[[1.6,.19,["genova","bono","capri","king","eyoo"]],[1.39,.2,["bono","capri","betop","genova","king"]],[1.17,.2,["king","eyoo","bono","betop","capri"]],[.935,.225,["cola","zero","fanta","sprite","ciel"]],[.7,.225,["hawai","poms","pulpy","cola","ciel"]],[.465,.225,["ciel","sprite","zero","fanta","hawai"]]]}}};var Cy={betop:{cell:[.01042,.01562,.3099,.15234],long:"x",size:[.19,.058],line:[[0,.4429],[.0109,.5],[.987,.5],[1,.4429]]},king:{cell:[.01042,.19531,.3099,.33691],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},eyoo:{cell:[.01042,.375,.3099,.5166],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},capri:{cell:[.33854,.01562,.63802,.21191],long:"x",size:[.165,.072],line:[[0,.5],[.0609,.494],[.137,.4243],[.187,.4048],[.4109,.4036],[.8109,.4191],[.837,.4289],[.887,.4767],[.9609,.4981],[1,.4995]]},genova:{cell:[.83984,.01562,.97982,.46484],long:"y",size:[.165,.077],line:[[0,.5],[.0609,.4998],[.1109,.4265],[.137,.4049],[.487,.3814],[.737,.3965],[.837,.3941],[.887,.4174],[.9609,.4972],[1,.5]]},bono:{cell:[.33854,.24414,.63802,.3877],long:"x",size:[.175,.056],line:[[0,.4988],[.0609,.4718],[.087,.4307],[.1109,.3754],[.137,.3546],[.537,.3776],[.8109,.381],[.887,.4071],[.9609,.4864],[1,.4992]]},cola:{cell:[.01562,.52344,.09896,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},zero:{cell:[.11719,.52344,.20052,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},ciel:{cell:[.21875,.52344,.30339,.97266],long:"y",size:[.21,.0593],line:[[0,.2361],[.0609,.2422],[.087,.2035],[.1109,.2313],[.137,.2819],[.1609,.3562],[.2109,.4583],[.237,.4861],[.2609,.5],[.5109,.496],[.587,.474],[.737,.4531],[.787,.4531],[.837,.4778],[.9109,.4843],[.9609,.4548],[.987,.4118],[1,.3669]]},pulpy:{cell:[.32161,.52344,.38932,.97266],long:"y",size:[.2,.0452],line:[[0,.3422],[.0109,.3536],[.137,.359],[.1609,.415],[.187,.4605],[.237,.4949],[.9609,.5],[1,.4728]]},fanta:{cell:[.40755,.52344,.48698,.97266],long:"y",size:[.21,.0557],line:[[0,.2289],[.0609,.241],[.087,.1995],[.1109,.2144],[.1609,.3801],[.187,.4381],[.2109,.473],[.287,.5],[.5109,.5],[.6109,.4499],[.6609,.401],[.687,.3863],[.737,.4002],[.8109,.4609],[.887,.4917],[.937,.4913],[.9609,.4599],[.987,.4006],[1,.3517]]},sprite:{cell:[.50521,.52344,.58594,.97266],long:"y",size:[.21,.0566],line:[[0,.2266],[.087,.2309],[.1109,.2065],[.1609,.2518],[.287,.4502],[.337,.5],[.6609,.4922],[.9109,.4909],[.9609,.4721],[.987,.4315],[1,.3954]]},hawai:{cell:[.60417,.52344,.67188,.97266],long:"y",size:[.21,.0475],line:[[0,.2108],[.037,.2176],[.0609,.1306],[.137,.1468],[.187,.2494],[.237,.3766],[.2609,.4205],[.3609,.4755],[.637,.5],[.9609,.5],[.987,.4611],[1,.4252]]},poms:{cell:[.6901,.52344,.76302,.97266],long:"y",size:[.2,.0487],line:[[0,.2512],[.0109,.2622],[.087,.2622],[.1109,.2277],[.1609,.2946],[.187,.3347],[.3609,.4721],[.437,.4872],[.6109,.4963],[.9109,.4559],[.9609,.3996],[1,.2925]]},tag2:{cell:[.8958333333333334,.546875,.9791666666666666,.6015625]},tag4:{cell:[.8958333333333334,.634765625,.9791666666666666,.689453125]}};var Wm={};oi(Wm,{KEY:()=>Hm,MAX:()=>JL,START:()=>YL,balance:()=>Nh,can:()=>Dy,earn:()=>ZL,money:()=>Ra,on:()=>Vm,pay:()=>Ny,refuse:()=>Uy,show:()=>Fy});var YL=20,Hm="wallet",JL=1e6,yE=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e6,Ly=n=>{if(!yE(n)||!n)throw new RangeError(`a price must be a whole number of dirhams above 0, not ${n}`);return n},vs=20,Py=!0,Iy=new Set;function $L(){try{let n=JSON.parse(localStorage.getItem(Hm))?.balance;return yE(n)?n:null}catch{return null}}var Gm=()=>(Py&&(vs=$L()??vs),vs);function _E(n,e,t){vs=n;try{localStorage.setItem(Hm,JSON.stringify({balance:n})),Py=!0}catch{Py=!1}ME(e,t)}var ME=(n,e="")=>{for(let t of[...Iy])try{t({balance:vs,change:n,what:e})}catch(i){console.error(i)}};Gm();var Nh=()=>vs,Dy=n=>vs>=Ly(n),Ra=n=>`${n} DH`;function Ny(n,e){return Ly(n),Gm()<n?!1:(_E(vs-n,-n,e),!0)}function ZL(n,e){return Ly(n),_E(Math.min(1e6,Gm()+n),n,e),vs}function Vm(n){return Iy.add(n),()=>Iy.delete(n)}globalThis.addEventListener?.("storage",n=>{if(n.key!==Hm)return;let e=vs;Gm()!==e&&ME(0)});var Dh=null,wE=n=>{Dh&&(Dh.classList.remove("pop","no"),Dh.offsetWidth,Dh.classList.add(n))};function Fy(n){Dh=n;let e=()=>{n.querySelector("b").textContent=Ra(vs)};e(),Vm(({change:t})=>{e(),t&&wE("pop")})}var Uy=()=>wE("no");var ai=zm.items,Oi=n=>document.querySelector(n),SE=2.3,RE=(n,e,t)=>Math.max(e,Math.min(t,n)),Uh=n=>(n=RE(n,0,1),n*n*(3-2*n)),zr,Xm,By,ky=!1,xl=null,rr=null,Jm=[],Ca=[],kh=[],ar=null,Hr={},Oy=!0,QL=(n,e)=>Number.isInteger(n)&&n>0?Math.min(n,e):0;function Km(){if(!Oy)return;let n;try{n=JSON.parse(localStorage.getItem("bag"))}catch{return}if(n){Hr={};for(let e in ai){let t=QL(n.items?.[e],999);t&&(Hr[e]=t)}}}function CE(){try{localStorage.setItem("bag",JSON.stringify({items:Hr})),Oy=!0}catch{Oy=!1}}var Oo=n=>n?Math.max(0,(Hr[n]||0)-Ca.filter(e=>e.id===n).length):Object.keys(Hr).reduce((e,t)=>e+Oo(t),0);function zy(n){({sc:zr,cam:Xm,hooks:By,touch:ky}=n),Km();for(let[t,,i,s,r,a]of n.inst){let o=zm.machines[t];if(!o)continue;let c=new lt;c.position.set(i,r,-s),c.rotation.y=a*Math.PI/180,c.updateMatrixWorld(!0),zr.add(c);let l=[];if(o.kind==="coffee")zm.coffees.forEach((u,h)=>u.forEach((f,d)=>l.push({id:f,y:o.cols[h],z:o.rows[d],w:o.w,h:o.h})));else for(let[u,h,f]of o.rows){let d=(o.to-o.from)/f.length;f.forEach((p,x)=>l.push({id:p,y:o.from+(x+.5)*d,z:u+h/2,w:d,h,floor:u}))}Jm.push({n:t,d:o,at:c,x:i,y:s,z:r,slots:l,back:c.matrixWorld.clone().invert(),work:null})}let e=new tn({color:"#ffffff",toneMapped:!1,fog:!1});Br=new lt;for(let t=0;t<4;t++)Br.add(new it(new Ti(1,1,1),e));Br.visible=!1,zr.add(Br),Vm(()=>{yn&&Ym()}),addEventListener("storage",t=>{t.key==="bag"&&(Km(),jm(),yn&&Ym())}),Oi("#bag").onclick=()=>vl(),Oi("#inv .x").onclick=()=>Gr(),Oi("#inv").addEventListener("pointerdown",t=>{t.target.id==="inv"&&Gr()}),jm()}var PE=null,Hy=n=>{xl=n,n["T|snack"].traverse(e=>{/^img:items/.test(e.material?.name)&&(PE=e.material)})},Br=null,ns=new L,Fh=new L;function Gy(n,e,t){let i=null;if(!xl)return null;for(let s of Jm){if(Math.abs(t-s.z)>1.2||Math.hypot(n.x-s.at.position.x,n.z-s.at.position.z)>SE+1||(ns.copy(n).applyMatrix4(s.back),Fh.copy(e).transformDirection(s.back),Fh.x>-.05))continue;let r=(s.d.x-ns.x)/Fh.x;if(r<0||r>SE)continue;let a=-(ns.z+Fh.z*r),o=ns.y+Fh.y*r,c=s.slots.find(l=>Math.abs(a-l.y)<l.w/2&&Math.abs(o-l.z)<l.h/2);c&&(!i||r<i.d)&&(i={m:s,s:c,d:r})}return i}function Vy(n){if(ar=n,Br.visible=!!n,!n)return;let{m:e,s:t}=n,i=.004,s=t.w/2-i,r=t.h/2-i,a=e.d.x+.008;Br.position.copy(e.at.position),Br.quaternion.copy(e.at.quaternion),Br.children.forEach((o,c)=>{let l=c<2,u=c%2?1:-1;o.position.set(a,t.z+(l?0:u*r),-(t.y+(l?u*s:0))),o.scale.set(.002,l?r*2+i:i,l?i:s*2+i)}),Br.children[0].material.color.set(e.work?"#ffb020":"#ffffff")}function Wy(n,e,t){if(ar){let{m:s,s:r}=ar,a=ai[r.id];return s.work?`Your ${ai[s.work].name.toLowerCase()} is on its way`:Dy(a.price)?(ky?"Tap here":"Press E or click")+` to buy ${a.name}, ${Ra(a.price)}`:`${a.name} costs ${Ra(a.price)}, you have ${Ra(Nh())}`}let i=xl&&Jm.find(s=>Math.abs(n-s.z)<1.2&&eD(s,e,t));return i?(ky?"Look at or tap ":"Look at ")+(i.d.kind==="coffee"?"a coffee button":"a snack or a drink")+" to buy it":""}var eD=(n,e,t)=>(ns.set(e,n.z,-t).applyMatrix4(n.back),ns.x>.3&&ns.x<1.7&&Math.abs(ns.z)<.7),gl=(n,e,t,i)=>(ns.set(e,i,-t).applyMatrix4(n.at.matrixWorld),[ns.x,-ns.z,ns.y]),qy=n=>(n.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.frustumCulled=!1)}),n),IE=n=>{let e=xl["T|item_"+n].clone();return e.position.set(0,0,0),qy(new lt().add(e))};function $m(n=ar){if(!n||!xl)return!1;let{m:e,s:t}=n,i=ai[t.id];if(e.work)return!0;let s=gl(e,e.d.x,t.y,t.z);return Ny(i.price,i.name)?(Km(),Hr[t.id]=(Hr[t.id]||0)+1,CE(),Ci("coin",s),window.watch("item_bought",{item:i.name,price:i.price,kind:i.kind}),i.kind==="coffee"?nD(e,t,i):tD(e,t),!0):(Ci("refuse",s),Uy(),Pa(`Not enough money. You have ${Ra(Nh())}`),!0)}function tD(n,e){let t=IE(e.id);t.traverse(c=>{c.isMesh&&(c.material=PE)});let i=Cy[e.id],s=e.w>.25,r=i.size[0];!s&&i.long==="x"&&(t.children[0].rotation.x=Math.PI/2),s&&t.scale.setScalar(1.3);let o=e.floor+(s?.107:r/2);t.position.set(.27,o,-e.y),n.at.add(t),Ci("spiral",gl(n,.3,e.y,o)),Ca.push({o:t,m:n,id:e.id,t:0,z:o,v:0,phase:"push"})}function nD(n,e,t){let[i,s,r]=n.d.niche,a=(i+s)/2,o=LE(e.id,0);o.position.set(.24,r+.012+.05,-a),n.at.add(o),n.work=e.id;let c=[-1,1].map(l=>{let u=new it(new Rc(.0022,.0018,1,8),new Pn({color:"#4a2412",roughness:.15}));return u.position.set(.24,0,-a+l*.014),u.visible=!1,n.at.add(u),u});Ca.push({o,m:n,id:e.id,t:0,phase:"brew",sec:t.sec,fill:t.fill,pipes:c,base:r+.012,y:a,done:{}})}var Xy={h:.086,r0:.026,r1:.037},iD=new Pn({color:"#f6f1e6",roughness:.75}),sD=new Pn({color:"#7a4a2b",roughness:.9});function LE(n,e){let t=new lt,{h:i,r0:s,r1:r}=Xy,a=(l,u)=>new xe(l,u),o=l=>s+(r-s)*l/i;t.add(new it(new Cc([a(1e-4,.003),a(s-.002,.003),a(r-.0012,i),a(r+.0016,i+8e-4),a(r+.0016,i-.002),a(r,i-.0025),a(s,0),a(1e-4,0)].reverse(),32),iD)),t.add(new it(new Cc([a(o(i*.24)+9e-4,i*.24),a(o(i*.72)+9e-4,i*.72)],32),sD));let c=new it(new Ac(1,32),new Pn({color:ai[n].top,roughness:.3}));c.rotation.x=-Math.PI/2,t.add(c);for(let l of t.children)l!==c&&(l.material.side=gt);return t.userData.level=l=>{let u=.006+(i-.014)*l;c.position.y=u,c.scale.setScalar(o(u)-.0014),c.visible=l>.02},t.userData.level(e),qy(t)}function rD(n){zr.remove(n.o),jm(!0),Pa(`${ai[n.id].name} is in your bag`),yn&&Ym()}var aD=(n,e=.7)=>new Pn({color:n,roughness:e,side:gt}),oD={},DE=(n,e)=>oD[n]??=aD(n,e);function EE(n,e){let t=new lt,i=(o,c,l,u=0,h=0,f=0)=>{let d=new it(o,DE(c,l));return d.position.set(u,h,f),t.add(d),d},s=Math.PI*2*e,r=Math.PI*.5,a=(o,c,l,u)=>i(new Rc(o,o,c,Math.max(6,Math.round(40*e)),1,!1,r,s),l,.8,0,0,u).rotation.x=Math.PI/2;if(n==="eyoo")a(.027,.005,"#1d1512",-.0065),a(.0255,.006,"#f8f4ec",0),a(.027,.005,"#1d1512",.0065);else if(n==="king"){a(.032,.01,"#c78a45",0);for(let o=0;o<16;o++){let c=o*.618%1,l=r+c*Math.PI*2,u=.028*Math.sqrt((o+.5)/16);c<e-.03&&i(new Za(.0032,8,6),"#3a1c0e",.4,Math.sin(l)*u,-Math.cos(l)*u,.005)}}else if(n==="betop"){let o=i(new au(.02,.0105,14,Math.max(6,Math.round(36*e)),s),"#4a2212",.28);if(o.rotation.z=r,e<1)for(let c of[r,r+s])i(new Ac(.0088,14),"#d99a4c",.8,Math.cos(c)*.02,Math.sin(c)*.02,0).rotation.set(Math.PI/2,c+(c===r?Math.PI:0),0,"ZXY")}else{let o=.085*e,c=-.0425+o/2,l={capri:.03,genova:.034,bono:.024}[n],u=n!=="capri",h=n==="genova"?5:7;for(let f=0;f<h;f++){let d=-l/2+(f+.5)*l/h,p=f%2;i(new Ti(o-(u?.002:0),l/h,.026),p?"#4a2616":n==="genova"?"#eec95f":"#e0b36d",.85,c,d,0)}if(u){for(let f of[-1,1])i(new Ti(o,.003,.032),"#5a2b16",.3,c,f*(l/2+.0015),0);for(let f of[-1,1])i(new Ti(o,l+.006,.003),"#5a2b16",.3,c,0,f*.0145);i(new Ti(.003,l+.006,.032),"#5a2b16",.3,-.0425,0,0)}}return t.rotation.set(.3,/eyoo|king|betop/.test(n)?.35:-.6,.1),qy(t)}var cD=(n,e)=>{for(let t=0;t<9;t++){let i=new it(new Ti(.003,.003,.003),DE(n,.8));i.scale.setScalar(.5+Math.random()),i.position.copy(e),zr.add(i),kh.push({m:i,t:0,v:new L((Math.random()-.5)*.5,Math.random()*.35,(Math.random()-.5)*.5)})}},Zm=()=>rr?.id??null,Ky=()=>!!(rr||Ca.length||kh.length);function NE(n){let e=ai[n];if(Km(),!Oo(n)||!xl)return!1;if(rr)return Pa(`Finish your ${ai[rr.id].name} first`),!1;--Hr[n]<=0&&delete Hr[n],CE(),jm(),Gr();let t=new lt,i=e.kind==="coffee"?LE(n,e.fill):IE(n);return e.kind==="coffee"?i.position.y=-Xy.h/2:i.rotation.y=-Math.PI/2,t.add(i),zr.add(t),rr={id:n,i:e,g:t,o:i,t:0,n:0,mouth:0,tilt:0},!0}var lD={eyoo:"#1d1512",king:"#c78a45",betop:"#4a2212",capri:"#e0b36d",genova:"#eec95f",bono:"#46200f"};function uD(n){let e=rr,t=e.t;e.t+=n;let i=c=>t<c&&e.t>=c,s=e.i.kind==="eat",r=s?[1.5,2.15,2.8]:[1.1,1.75,2.4],a=s?3.2:3.3;s?(i(.55)&&Ci("wrapper"),i(1)&&(e.g.remove(e.o),e.o=EE(e.id,1),e.g.add(e.o))):e.i.kind==="drink"&&i(.55)&&Ci("cap");for(let c of r)i(c)&&(e.n++,s?(Ci("bite"),e.g.remove(e.o),cD(lD[e.id],e.g.position),e.n<3&&(e.o=EE(e.id,1-e.n/3),e.g.add(e.o))):(Ci("gulp"),e.i.kind==="coffee"&&e.o.userData.level(e.i.fill*(1-e.n/3))));let o=0;for(let c of r)o=Math.max(o,1-Math.abs(e.t-c)/.34);o=Uh(o),e.mouth+=(o-e.mouth)*(1-Math.exp(-n*14)),s||(e.tilt+=((e.t>r[0]-.4&&e.t<r[2]+.3?.55+.5*o:0)-e.tilt)*(1-Math.exp(-n*9))),e.t>=a&&(zr.remove(e.g),rr=null,Pa(`${e.i.name}, finished. Bsaha!`))}function Bh(n){for(let e of[...Ca]){e.t+=n;let t=e.o.position;if(e.phase==="push")t.x=.27+.062*Uh(e.t/.6),e.t>.6&&(e.phase="fall");else if(e.phase==="fall")e.v+=9.8*n,t.y-=e.v*n,e.o.rotation.z-=n*1.1,t.y<.3&&(Ci("drop",gl(e.m,.4,-t.z,.2)),e.phase="tray",e.t=0,e.o.visible=!1);else if(e.phase==="tray")e.t>.4&&(t.set(e.m.d.x+.05,e.m.d.tray,t.z),e.o.rotation.z=0,e.o.visible=!0,TE(e));else if(e.phase==="brew"){let i=e.done,s=(e.t-.55)/e.sec;t.y=e.base+.05*(1-Math.min(1,(e.t/.22)**2)),e.t>.22&&!i.a&&(i.a=1,Ci("cup",gl(e.m,.3,e.y,e.base))),s>=0&&!i.b&&(i.b=1,Ci("pour",gl(e.m,.3,e.y,e.base+.1),e.sec));let r=e.fill*RE(s,0,1),a=e.m.d.niche[3]-.06,o=e.base+.006+(Xy.h-.014)*r;e.o.userData.level(r);for(let c of e.pipes)c.visible=s>0&&s<1,c.scale.y=a-o,c.position.y=(a+o)/2,c.scale.x=c.scale.z=.85+.3*Math.random();s>=1&&!i.c&&(i.c=1,Ci("ready",gl(e.m,.3,e.y,e.base))),e.t>.55+e.sec+.55&&(e.pipes.forEach(c=>{e.m.at.remove(c),c.geometry.dispose()}),e.m.work=null,TE(e))}else e.phase==="take"&&e.t>=.55&&(Ca.splice(Ca.indexOf(e),1),rD(e))}for(let e of[...kh])e.t+=n,e.v.y-=9.8*n,e.m.position.addScaledVector(e.v,n),e.t>.7&&(zr.remove(e.m),kh.splice(kh.indexOf(e),1));rr&&uD(n)}function TE(n){n.phase="take",n.t=0,zr.attach(n.o),n.from=n.o.position.clone(),n.k=n.o.scale.x}var qm=new L;function Qm(){for(let n of Ca)if(n.phase==="take"){let e=Uh(n.t/.55);qm.set(.16,-.26,-.42).applyMatrix4(Xm.matrixWorld),n.o.position.lerpVectors(n.from,qm,e),n.o.position.y+=.08*Math.sin(e*Math.PI),n.o.scale.setScalar(n.k*(1-.45*e))}if(rr){let n=rr,e=Uh(n.t/.35)*(1-(n.i.kind==="eat"?0:Uh((n.t-2.95)/.35))),t=n.mouth,i=n.i.kind!=="eat";qm.set(.11-.09*t,-.42+.31*e+(i?-.035:.02)*t,-.36+.12*t).applyMatrix4(Xm.matrixWorld),n.g.position.copy(qm),n.g.quaternion.copy(Xm.quaternion),i&&n.g.rotateX(n.tilt)}}var yn=!1,Oh=null,AE=0;function jm(n){let e=Oo(),t=Oi("#bag"),i=Oi("#bag i");i.textContent=e>99?"99+":e,i.hidden=!e,t.setAttribute("aria-label",`Open your bag. ${e===1?"1 thing":e+" things"} inside`),n&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"))}function Pa(n){let e=Oi("#note");e.textContent=n,e.classList.add("on"),clearTimeout(AE),AE=setTimeout(()=>e.classList.remove("on"),2600)}var hD=n=>`<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true"><path d="M13 14h34l-5 40a3 3 0 0 1-3 2.6H21a3 3 0 0 1-3-2.6z" fill="#f6f1e6" stroke="#d8cdb8"/><path d="M14.7 25h30.600l-2.200 18H16.900z" fill="#7a4a2b"/><ellipse cx="30" cy="14" rx="17.5" ry="5.5" fill="#fffaf0" stroke="#d8cdb8"/><ellipse cx="30" cy="14.6" rx="14.8" ry="3.9" fill="${n}"/></svg>`;function fD(n){let e=document.createElement("span");if(e.className="pic",ai[n].kind==="coffee")return e.innerHTML=hD(ai[n].top),e;let[t,i,s,r]=Cy[n].cell,a=(s-t)*1536,o=(r-i)*1024,c=Math.min(84/a,84/o),l=document.createElement("span");return Object.assign(l.style,{width:a*c+"px",height:o*c+"px",backgroundSize:`${1536*c}px ${1024*c}px`,backgroundPosition:`${-t*1536*c}px ${-i*1024*c}px`}),Oh&&(l.style.backgroundImage=`url(${Oh})`),l.className="cut",e.append(l),e}function Ym(){let n=Oi("#inv ul"),e=Object.keys(ai).filter(Oo),t=document.activeElement?.dataset?.id;n.replaceChildren(...e.map(i=>{let s=ai[i],r=document.createElement("li"),a=document.createElement("b"),o=document.createElement("button");a.textContent=s.name;let c=document.createElement("small");return c.textContent="\xD7 "+Oo(i),o.type="button",o.textContent=s.kind==="eat"?"Eat":"Drink",o.setAttribute("aria-label",`${o.textContent} ${s.name}, you have ${Oo(i)}`),o.dataset.id=i,o.onclick=()=>NE(i),r.append(fD(i),a,c,o),r})),Oi("#inv .none").hidden=!!e.length,Oi("#inv .sum").textContent=`You have ${Ra(Nh())} in your wallet.`,t&&n.querySelector(`[data-id=${t}]`)?.focus()}function vl(){yn||!By.open()||(yn=!0,Oi("#inv").hidden=!1,document.body.classList.add("bagged"),Ym(),(Oi("#inv li button")??Oi("#inv .x")).focus({preventScroll:!0}),Oh||Wt("items").then(n=>{Oh=URL.createObjectURL(new Blob([n],{type:"image/avif"})),yn&&document.querySelectorAll("#inv .cut").forEach(e=>e.style.backgroundImage=`url(${Oh})`)}).catch(n=>console.warn("no product pictures",n)))}function Gr(){yn&&(yn=!1,Oi("#inv").hidden=!0,document.body.classList.remove("bagged"),document.activeElement?.blur?.(),By.close())}var dD=()=>yn?Gr():vl();function jy(n){return yn?(!n.repeat&&(n.code==="Escape"||n.code==="KeyI")?Gr():/^Arrow/.test(n.code)?(bl(/Left|Up/.test(n.code)?-1:1),n.preventDefault()):n.code==="Tab"&&(bl(n.shiftKey?-1:1),n.preventDefault()),!0):!1}function bl(n){let e=[...document.querySelectorAll("#inv button")],t=e.indexOf(document.activeElement);e[(t+n+e.length)%e.length]?.focus()}var Yy=()=>document.activeElement?.closest?.("#inv")&&document.activeElement.click();var Xt=null,Mt=n=>document.querySelector(n),st=new rp({antialias:!0,canvas:Mt("#c"),powerPreference:"high-performance"}),qo=Math.PI/180,et=new Cs;et.fog=new Zl(new Me("#c3d0da"),150,560);var _e=new Yt(72,1,.09,720);_e.rotation.order="YXZ";Xe.tonemapping_pars_fragment=Xe.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );","color = agxDefaultContrastApprox( color ); color = pow( max( vec3( 0. ), color ), vec3( 1.22 ) ); color = max( vec3( 0. ), mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, 1.32 ) );");st.toneMapping=bu;st.toneMappingExposure=1.5;st.shadowMap.enabled=!0;st.shadowMap.type=to;st.shadowMap.autoUpdate=!1;{let n=new Za(640,32,24),e=[],t=new Me(.13,.36,1.15),i=new Me(1.35,1.75,2.2),s=n.attributes.position;for(let a=0;a<s.count;a++){let o=i.clone().lerp(t,Math.pow(Math.max(0,s.getY(a)/640),.6));e.push(o.r,o.g,o.b)}n.setAttribute("color",new ot(e,3));let r=new it(n,new tn({vertexColors:!0,side:hn,fog:!1,depthWrite:!1}));r.renderOrder=-1,r.frustumCulled=!1,et.add(r),et.userData.sky=r}var or=new ds(new Me(1,.93,.82),5.5);or.position.set(-18,48,52);or.target.position.set(20,4,-6);et.add(or,or.target);or.castShadow=!0;or.shadow.mapSize.set(4096,4096);Object.assign(or.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130});or.shadow.bias=-6e-4;or.shadow.normalBias=.04;var Vh=Math.min(devicePixelRatio,2),o_=()=>{let n=innerWidth,e=innerHeight;st.setPixelRatio(Vh),st.setSize(n,e,!1),_e.aspect=n/e,!Li()&&!Xt?.busy()&&(_e.fov=n<e?84:72),_e.updateProjectionMatrix()};addEventListener("resize",o_);o_();var Da=new mp,cg=1.7,Nn=.28,Ge=new ao(new L,new L,Nn),ut=new L,Un=0,Bi=0,_n=!1,Xr=!1,c_=window.AWAY,qr=c_?[169.9,-321.9,0,-179,4]:[21.5,-59,0,1,4];function lg([n,e,t,i,s=0]){Ge.start.set(n,t+Nn+.02,-e),Ge.end.set(n,t+cg-Nn+.02,-e),ut.set(0,0,0),Un=i*qo,Bi=s*qo}var Dn={},jr={x:0,y:0},Mi=()=>Ge.start.x,Fn=()=>-Ge.start.z,Tn=()=>Ge.start.y-Nn,XE=n=>{Ge.start.y+=n,Ge.end.y+=n},ss=[],KE=n=>n*n*(3-2*n),Le={...lS(),err:0},Ho=[],tf=[[],[],[],[],[]],nf=[],jE=()=>Math.abs(_e.position.x-Tt)<1.25&&_e.position.z<-14.62&&_e.position.z>-17.2&&Math.abs(_e.position.y-Le.z-1.5)<1,_s=()=>Math.abs(Mi()-Tt)<1.25&&Fn()>14.62&&Fn()<17.2&&Math.abs(Tn()-Le.z)<.6,pD=()=>Fx(Le,Mi(),Fn(),Tn())||Cm((n,e,t)=>Fx(Le,n,e,t)),YE=()=>_s()||Math.abs(Mi()-Tt)>1.9||Fn()<11.7||Fn()>14.7?-1:Ao.findIndex(n=>Math.abs(n-Tn())<.5);function Cl(n){uS(Le,n),Kv(n)}function JE(n){n.on=!n.on&&!n.lock,n.lock||jv(ss.indexOf(n),n.on)}function Wh(n){let e=_s(),t=Le.z;if(Le.err){let s=Math.abs(Le.err)<.002?Le.err:Le.err*(1-Math.exp(-n*6));Le.z+=s,Le.err-=s}Ux(Le,n,pD),e&&Le.z!==t&&XE(Le.z-t);let i=KE(Le.door);for(let s of Ho)s.position.y=Le.z;for(let s of nf)s.o.position.set(s.d[0]*i,Le.z,0),s.box=[s.b[0]+s.d[0]*i,s.b[1],Le.z,s.b[3]+s.d[0]*i,s.b[4],Le.z+2.1];tf.forEach((s,r)=>{let a=r===Le.at&&Le.go===null?i:0;for(let o of s)o.o.position.set(o.d[0]*a,0,-o.d[1]*a),o.box=[o.b[0]+o.d[0]*a,o.b[1],o.b[2],o.b[3]+o.d[0]*a,o.b[4],o.b[5]]})}function sg(n){let e=Mi(),t=Fn(),i=Tn();for(let s of ss){let r=Math.hypot(e-s.c[0],t-s.c[1]),a=Math.abs(i-s.c[2])<1.4;s.man&&s.on&&(r>5||!a)&&!Rm(s.c,5)&&(s.on=!1);let o=s.r+(s.t>0?.25:0),c=s.hold||(s.man?s.on:r<o&&a||Rm(s.c,o)),l=Math.max(0,Math.min(1,s.t+(c?1:-1)*n/(s.k==="swing"?.55:.6)));if(l===s.t)continue;s.t=l;let u=KE(l);s.k==="swing"?s.o.rotation.y=s.a*qo*u:s.o.position.set(s.d[0]*u,0,-s.d[1]*u)}}function eg(n,e=.34){let t=Tn(),i=Mi(),s=Fn();if(t>=n[5]-.001&&t>n[5]+.03||t+cg<=n[2])return;let r=Math.max(n[0],Math.min(i,n[3])),a=Math.max(n[1],Math.min(s,n[4])),o=i-r,c=s-a,l=Math.hypot(o,c);if(!(l>=Nn)){if(t>=n[5]-e){l<Nn*.8&&ut.y<=0&&(XE(n[5]-t),_n=!0);return}if(l>1e-5){let u=(Nn-l)/l;Ge.translate(new L(o*u,0,-c*u))}else{let u=[[i-n[0],-1,0],[n[3]-i,1,0],[s-n[1],0,-1],[n[4]-s,0,1]].sort((h,f)=>h[0]-f[0])[0];Ge.translate(new L(u[1]*(u[0]+Nn),0,-u[2]*(u[0]+Nn)))}}}function mD(){let n=Le.z,e=n+2.3;return[[Tt-1.2,14.6,n-.4,Tt+1.2,17.09,n+.012],[Tt-1.25,14.7,n,Tt-1.16,17.1,e],[Tt+1.16,14.7,n,Tt+1.25,17.1,e],[Tt-1.2,17.04,n,Tt+1.2,17.14,e],[Tt-1.2,14.7,n,Tt-.55,14.81,e],[Tt+.55,14.7,n,Tt+1.2,14.81,e]]}var FE=4.05,El=0,yl=0,_l=0,vi=null,zh=0,i_=0,tg=0,Gh={splash:0,land:0,jump:0,steps:0};function ug(){hl()||($s()?Io():El=.14)}function $E(n,e,t,i){Wh(n),sg(n);let s=vi!==null?.5:1,r=(i?6.2:3.1)*s,a=Math.sin(Un),o=Math.cos(Un),c=(e*o-t*a)*r,l=(-e*a-t*o)*r,u=!_n&&yl<=0,h=1-Math.exp(-(u?2.5:12)*n);ut.x+=(c-ut.x)*h,ut.z+=(l-ut.z)*h,yl=_n?.1:yl-n,El-=n,El>0&&yl>0?(ut.y=FE,El=yl=0,_n=!1,Gh.jump++,Ob(vi!==null)):ut.y=_n?-1.5:ut.y-14*n,vi!==null&&ut.y<-1&&(ut.y+=(-1-ut.y)*(1-Math.exp(-9*n))),ut.y<0&&!_n&&(_l=-ut.y);let f=Ge.start.x,d=Ge.start.z,p=_n;if(Ge.translate(new L(ut.x*n,ut.y*n,ut.z*n)),_n=!1,Math.abs(Mi()-Tt)<2.2&&Fn()>13.8&&Fn()<17.6){for(let v of mD())eg(v);for(let v of nf)eg(v.box,0);for(let v of tf)for(let S of v)eg(S.box,0)}for(let v of ss)v.t<.35&&Math.abs(v.c[0]-Mi())<2.5&&Math.abs(v.c[1]-Fn())<2.5&&eg(v.b,0);for(let v=0;v<3;v++){let S=Da.capsuleIntersect(Ge);if(!S||S.depth<1e-6)break;if(S.normal.y>.45)ut.y<=.5&&(_n=!0),Ge.translate(new L(0,S.depth/S.normal.y,0));else{Ge.translate(S.normal.clone().multiplyScalar(S.depth));let M=ut.dot(S.normal);M<0&&ut.addScaledVector(S.normal,-M)}}{let v=Xt?.block(Ge.start.x,Tn(),Ge.start.z,Nn);v&&Ge.translate(new L(v[0],0,v[1]))}_n&&!p&&_l>2.2&&(tg-=Math.min(.9,_l*.13),vi===null&&(Gh.land++,Bb(Math.min(1,_l/6)))),_n&&(_l=0);let x=Tn()<.1?xo(Ge.start.x,Ge.start.z):null,m=x!==null&&Tn()<x-.02?x:null,g=Math.hypot(ut.x,ut.z);if(m!==null&&vi===null){let v=Math.max(1.1,Math.max(-ut.y,_l)+g*.25);Gh.splash++,Wp(Ge.start.x,x,Ge.start.z,v,ut.x,ut.z),wp(Math.min(1,v/5))}vi=m,vi!==null?(_n&&tx(n,Ge.start.x,vi,Ge.start.z,ut.x,ut.z)&&(Gh.steps++,Sp(Math.min(1,g/2.4))),zh=_n&&Math.hypot(e,t)>.5&&Math.hypot(Ge.start.x-f,Ge.start.z-d)<r*n*.35?zh+n:0,zh>.22&&(zh=0,ut.y=FE,_n=!1,yl=0)):zh=0,tg+=(-i_*170-tg*20)*n,i_+=tg*n,Ge.start.y<-20&&lg(qr)}var Go=[[],[],[],[]],l_=[],ag="",ZE=-3.5,QE=n=>n<-1.2;function eT(n){return QE(n)?4:n<4.6?0:n<8?1:n<11.2?2:3}function u_(n,e,t){let i=t<-.7&&e<34;for(let c of l_)c.visible=i||t<4&&(e>19||Math.abs(n-Tt)<3.2&&e>9);let s=!i&&(e<4.2&&t<4||n<-7||n>46||e>20.5||e<-3.5),r=n>19.3&&n<25.4&&e>11.4&&t>-2.6,a=eT(t),o=s||r?"all":""+a;o!==ag&&(ag=o,Go.forEach((c,l)=>{for(let u of c)u.visible=o==="all"||l===a}))}function gD(n,e,t){for(let i of ss)i.stall&&(i.o.visible=Math.abs(t-1.6-i.c[2])<1.6&&n>19.4&&n<25.3&&e<9&&n<Tt==i.c[0]<Tt)}function h_(n){return QE(n)?"Parking":n<2?"Ground floor":n<4.6?"Upper deck level":n<8.3?"Floor 1":n<11.6?"Floor 2":n<15?"Floor 3":"Roof"}var hg=document.createElement("canvas");hg.width=128;hg.height=64;var Bo=hg.getContext("2d"),f_=new br(hg);f_.colorSpace=xt;var UE="";function bD(){let n=0,e=9;Ao.forEach((i,s)=>{let r=Math.abs(i-Le.z);r<e&&(e=r,n=s)});let t=(Le.go===null?"":Le.go>Le.at||Ao[Le.go]>Le.z?"\u25B2 ":"\u25BC ")+(n===4?"P":n||"G");t!==UE&&(UE=t,Bo.fillStyle="#0a0a0a",Bo.fillRect(0,0,128,64),Bo.fillStyle="#ff5a3c",Bo.font="bold 46px sans-serif",Bo.textAlign="center",Bo.textBaseline="middle",Bo.fillText(t,64,35),f_.needsUpdate=!0)}var Wr=null,$y=0,kE=0,og="",s_={t:performance.now()},tT=()=>{if(Xo?.p.k==="door")return Xo.p.d;let n=null,e=1.7;for(let t of ss)if(t.man&&Math.abs(Tn()-t.c[2])<1){let i=Math.hypot(Mi()-t.c[0],Fn()-t.c[1])*(t.stall?1.6:1);i<e&&(e=i,n=t)}return n};function xD(){let n=_s(),e=YE(),t=(Co()||bh())&&Xo?.p.k!=="door"?null:tT(),i=n?"":Wy(Tn(),Mi(),Fn()),s=n||t||i||bh()?null:Xt?.near(Ge.start.x,Tn(),Ge.start.z),r=ym()||hl()?"":$s()?Co()?"walk":"up":i&&(ar||!t)?"shop"+i:s?"car"+s.name:n?Le.used||Xo?"":"cab":t?t.lock?"locked":t.on?"":"door":e>=0?"call"+(Le.at===e&&Le.go===null&&Le.door>.5?"open":Le.go===e||Le.q.includes(e)?"wait":""):"";if(r===og)return;og=r;let a=Mt("#hint");a.hidden=!r,a.textContent=r==="up"||r==="walk"?yi?"Tap here to stand up":r==="up"?"Press E to stand up":"Walk to stand up":r.startsWith("shop")?r.slice(4):s?(yi?"Tap here to ":"Press E to ")+(s.r.s.legs||s.r.s.two?"ride the ":"drive the ")+s.name:r==="cab"?yi?"Tap a button on the steel panel beside the door":"Click a button on the steel panel beside the door":r==="door"?yi?"Tap here to open the door":"Press E or click the door to open it":r==="locked"?"This door is locked":r==="callopen"?"The elevator is here. Walk in.":r==="callwait"?"The elevator is on its way":yi?"Tap here to call the elevator":"Press E to call the elevator"}function fg(){if(_h())return;if(_s())return Pl(0,0);if(ar)return $m();if(Xo?.p.k!=="door"&&(fm(0,0)||mm(0,0)))return;if($s())return Io();let n=tT();if(n){JE(n);return}let e=Xt?.near(Ge.start.x,Tn(),Ge.start.z);if(e){rT(e);return}let t=YE();t>=0&&Cl(t)}var OE={};function ng(n){let e={x:0,y:0,run:!1},t=null;try{t=[...navigator.getGamepads?.()||[]].find(d=>d&&d.connected&&d.axes.length>=2)}catch{}if(!t)return e;let i=d=>{let p=Math.abs(d||0);return p<.16?0:Math.sign(d)*(p-.16)/.84},s=d=>!!t.buttons[d]?.pressed,r=d=>{let p=s(d),x=p&&!OE[d];return OE[d]=p,x};if(e.x=i(t.axes[0]),e.y=-i(t.axes[1]),Kn())return[0,9].map(r).some(Boolean)&&Kr(),e;if(Li()){let[d,p]=[0,1].map(r);return sv(d,p),e}if(Xt?.busy()&&!Kn()){let d=y=>t.buttons[y]?.value??0,[p,x,m,g,v,S]=[0,1,2,3,9,10].map(r),M=i(t.axes[2]),_=i(t.axes[3]);return(M||_)&&Xt.look(M*n*3,_*n*2),v&&Fa(),{...e,x:i(t.axes[0]),go:d(7),stop:d(6),hand:s(0)||s(5),full:s(2)||s(4),leave:g,cam:r(12)||r(11),reset:r(13),horn:S||x,cross:p,square:m}}if(yn){let d=[0,1,3,12,13,14,15].map(r);return d[1]||d[2]?Gr():d[0]?Yy():d[3]||d[5]?bl(-1):(d[4]||d[6])&&bl(1),{x:0,y:0,run:!1}}let a=i(t.axes[2]),o=i(t.axes[3]);(a||o)&&r_(a*Math.abs(a)*n*2.9,o*Math.abs(o)*n*2.1,1),e.run=s(6)||s(7)||s(10);let c=r(0),l=r(1),u=r(2),h=r(3),f=r(9);if(!Mt("#in").hidden)(c||f)&&Kr();else{if(f)return Fa(),e;if(c&&ug(),h)return vl(),e;if(l&&Mh())return e;if(l||u){if(_h()||Pl(0,0))return e;fg()}}return(e.x||e.y)&&Kr(),e}var Zy=(n,e)=>{if(tr()){let t=Math.min(20,n)-e+(Le.debt??0);for(Le.debt=0;t>0;t-=.05)Wh(Math.min(t,.05))}};function BE(n){if(n<.5&&($y+=n,++kE===50)){if($y/50>.036&&(Vh>.7||Tl.refl)){let e=document.body.classList;Tl.refl?Tl.refl=!1:e.contains("plain")?(Vh=Math.max(.65,Vh*.82),o_()):e.add("plain")}$y=0,kE=0}}var nT=0;function iT(n){requestAnimationFrame(iT);let e=n??performance.now(),t=Math.max(0,e-s_.t)/1e3,i=nT=Math.min(.1,t);if(s_.t=e,!!Xr){if($x()||jD(i),Kn()&&!tr()){ng(i),pl(i),(Ml||Lh())&&(Ml=!1,$h());return}if(Li()){ng(i),Wh(i),Zy(t,i),sg(i),pl(i);let s=Qx(),r=Ky();r&&Bh(i),Xt?.idle(i),(iv(i)||Ml||r)&&(Ml=!1,_e.updateMatrixWorld(),Qm(),Jh()),Xu(i,{cam:_e,L:Le,zone:nn,pos:s,ground:!0,cab:!1,wet:!1,gust:tl(_e.position.x,_e.position.z)});return}if(Xt?.busy()){if(window.T.pause)return;let s=ng(i);Wh(i),Zy(t,i),sg(i),Xt.tick(i,Kn()?{hand:!0}:Fo()?{}:s),Bh(i),Xt.busy()&&sT(),pl(i),Jh(),Xu(i,{cam:_e,L:Le,zone:nn,pos:window.T.pos(),ground:!1,cab:!1,wet:!1,gust:tl(_e.position.x,_e.position.z)}),BE(t),Yr&&GE(t);return}if(Xt?.idle(i),!window.T.pause){let s=ng(i),r=(Dn.KeyD||Dn.ArrowRight?1:0)-(Dn.KeyA||Dn.ArrowLeft?1:0)+jr.x+s.x,a=(Dn.KeyW||Dn.ArrowUp?1:0)-(Dn.KeyS||Dn.ArrowDown?1:0)+jr.y+s.y;(Kn()||yn||Fo())&&(r=a=0);{let l=Cv(Un,Bi,i);l&&({x:r,y:a,yaw:Un,pitch:Bi}=l)}let o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let c=Math.max(1,Math.ceil(i/.012));if($s())Wh(i),sg(i),gv(i,o>.4);else for(let l=0;l<c;l++)$E(i/c,r,a,Dn.ShiftLeft||Dn.ShiftRight||s.run);Zy(t,i);{let l=!Kn()&&_n&&vi===null&&!_s()&&!yn&&!Fo();dv(l),tv(l&&(!$s()||pm()),cv()),Av(l&&!$s(),!!Xo||!!ar||Co()),(Co()||ym())&&lv(),pv()}Bh(i),kD(),xD(),Xu(i,{cam:_e,L:Le,zone:nn,pos:window.T.pos(),ground:_n,cab:_s(),wet:vi!==null,gust:tl(_e.position.x,_e.position.z)}),pl(i),BE(t),Yr&&GE(t)}$h()}}function sT(){p_.value=Xt.view===2?1.5:5.4;let[n,e,t]=Xt.where();Ge.start.set(n,t+Nn+.02,-e),Ge.end.set(n,t+cg-Nn+.02,-e),ut.set(0,0,0),Un=Xt.yaw(),Bi=0,_n=!0,vi=null}function rT(n){if(Zm())return Pa(`Finish your ${ai[Zm()].name} first`);if(Xt.enter(n)){sf(),Mt("#hint").hidden=!0,og="-";for(let e of b_)e.visible=!1}}function vD([n,e,t],i){p_.value=0,lg([n,-t,e,i/qo,-6]),_e.fov=innerWidth<innerHeight?84:72,_e.updateProjectionMatrix(),Wr=null,og="-",_n=!0,sf()}var yD=(n,e)=>[...ss.filter(t=>t.t<.6&&Math.abs(t.c[0]-n)<6&&Math.abs(t.c[1]+e)<6).map(t=>[t.b[0],-t.b[4],t.b[2],t.b[3],-t.b[1],t.b[5]]),...Math.abs(n-Tt)<6&&e<-9&&e>-20?[[Tt-1.2,-14.8,-4,Tt+1.2,-14.45,16]]:[]];async function _D(){let[n,e]=await Promise.all([Wt("drive"),Wt("rides").then(Rr)]),t=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),i=await import(t).finally(()=>URL.revokeObjectURL(t)),s=[];et.traverse(c=>{let l=/(o_soil|o_hearth|o_turf|lawn|o_gravel)/.exec(c.material?.name||""),u=/^0_Yard/.test(c.name);(l||u)&&c.isMesh&&!c.isInstancedMesh&&s.push([c,l?{o_soil:1,o_hearth:1,o_gravel:3}[l[1]]??2:0,u])}),s.sort((c,l)=>c[2]-l[2]||c[1]-l[1]);let r=(c,l,u,h,f,d)=>{let p=new ao(new L(c,l+Nn+.06,u),new L(c,l+cg-Nn,u),Nn),x=Da.capsuleIntersect(p);return(!x||x.depth<.03||x.normal.y>.7)&&!Da.blocked(new L(h,f+1,d),new L(c,l+1,u))},a=new lt,o=await i.open({net:Vv,X:{BufferAttribute:nt,BufferGeometry:dt,CanvasTexture:br,Color:Me,Group:lt,Matrix4:Ie,Mesh:it,MeshBasicMaterial:tn,MeshStandardMaterial:Pn,PlaneGeometry:ci,Points:Ds,Quaternion:on,ShaderMaterial:Dt,Vector2:xe,Vector3:L,SRGBColorSpace:xt,AdditiveBlending:mu},bytes:e,clip:c=>Wt("audio/"+c),sound:Qc,sc:a,cam:_e,R:st,solid:Da,soft:s,keys:Dn,mv:jr,free:r,out:vD,floor:ZE,water:xo,boxes:yD,zone:()=>nn,deep:()=>!!l_[0]?.visible,calm_:matchMedia("(prefers-reduced-motion: reduce)").matches,told:(c,l)=>qh(c,l,c+l.vehicle),splash:(c,l,u,h,f)=>{let d=xo(c,l);d!==null&&(Wp(c,d,l,u,h,f),wp(Math.min(1,u/6)))}});await y_(),await Il(a),et.add(a),Xt=o,pg(["park"])}var{watch:dg,watchError:jh}=window,zE=new Set,qh=(n,e,t=n)=>{zE.has(t)||(zE.add(t),dg(n,e))},ig=0,HE=0,MD=()=>{try{let n=st.getContext(),e=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"unknown"}};function GE(n){if(Le.go!==null&&_s())qh("elevator_ridden");else{let t=h_(Tn());qh("level_reached",{level:t},t)}vi!==null&&qh("pool_entered"),n<.5&&ig<30&&(ig+=n,HE++,ig>=30&&dg("frame_rate",{fps:Math.round(HE/ig),sharpness:Vh,reflections:Tl.refl}))}st.domElement.addEventListener("webglcontextlost",()=>dg("graphics_lost"));var Tl={refl:!0},Xo=null,d_=[["cab",22.35,15.7,1.5,(n,e,t)=>jE()],["park",21,8.6,-1.8,(n,e,t)=>t<-.35&&e<20.6],["tunnel",16,27,-1.8,(n,e,t)=>t<-.2&&e>=20.6&&e<33],["out",28.6,-34,2.6,(n,e,t)=>e<4.2&&t<4.6||n<-7||n>46||e>20.6],["hall",21.5,8.9,1.9,(n,e,t)=>t<4.6&&n>14.7&&n<30.2&&e<11.2],["lobby",22.3,12.6,1.5,(n,e,t)=>t<4.6&&n>19.4&&n<25.3],["cantine",4,9.6,1.9,(n,e,t)=>t<4.6&&n<=14.7&&!(t>2.4&&e>12.7)],["deck",0,16.2,4.4,(n,e,t)=>t<4.6&&n<=14.7],["nurse",38,8.5,1.9,(n,e,t)=>t<4.6],...[5.3,8.55,11.8].flatMap((n,e)=>[["w"+e,20.4,1.4,n+1.7,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<4.5],["l"+e,22.35,7.6,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<12],["s"+e,22.35,13.2,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3],["a"+e,e<2?9:8,e<2?5.6:14.6,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5&&!(e===2&&i<12.4)],["c"+e,9,8.8,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5],["b"+e,35.5,e<2?10.6:12.4,n+1.7,(t,i,s)=>s<n+2.4]]),["s3",22.35,13.2,16.6,(n,e,t)=>n>19.4&&n<25.3&&e>11.85&&t<17.8],["roof",22,-20,20,()=>!0]],Na={},aT=new Gc(st),nn="",Qy=1.5,wD={park:1.35,tunnel:1.25,out:.85,b2:.85,s3:1.3},Vo=new eo("#fff","#bdb6aa",1.3);Vo.visible=!1;et.add(Vo);function oT(n){let e=n[0],t=et.fog,i=t.near,s=t.far,r=et.environment,a=et.userData.sky.material.color,o=e==="out"||e==="roof";t.near=1e7,t.far=2e7,et.environment=null,Vo.visible=!0,Vo.intensity=o?0:e[0]==="w"?2.3:1.3,o&&a.setRGB(1,.82,.63),ys&&(ys.visible=!1),Xn.on.value=0,Go.forEach((c,l)=>{for(let u of c)u.visible=o||l===eT(n[3]-1.6)}),Yh(st.shadowMap.needsUpdate?"all":"far"),Na[e]=aT.fromScene(et,0,.1,800,{size:256,position:new L(n[1],n[3]+(e==="cab"?Le.z:0),-n[2])}).texture,Vo.visible=!1,a.set("#fff"),t.near=i,t.far=s,et.environment=r,ag="x"}function SD(){let n=_e.position.x,e=-_e.position.z,t=_e.position.y,i=d_.find(r=>r[4](n,e,t)),s=wD[i[0]]??(i[0]==="roof"?.85:/^s\d/.test(i[0])?2.5:1.5);Qy+=(s-Qy)*(T.pause?1:.05),st.toneMappingExposure=Qy,i[0]!==nn&&(nn=i[0],Na[nn]||oT(i),or.intensity=nn==="out"||nn==="roof"||nn==="tunnel"?8:5.5,et.environment=Na[nn])}var Xn={on:{value:0},tex:{value:null},mat:{value:new Ie},y:{value:0}},zo=new Ht(512,512,{type:Sn,generateMipmaps:!0,minFilter:Yi});Xn.tex.value=zo.texture;var cT=new Is(new Uint8Array([0,0,0,255]),1,1);cT.needsUpdate=!0;var cn=new Yt,Hh=new Cn,Vr=new Ve,VE=new Ve,Bk=new L,ED=[ZE,0,2.75,5.3,8.55,11.8],e_=null,TD=()=>e_?.n===Go.flat().length?e_.A:(e_={A:[...Go.flat(),...ss.map(n=>n.o),...tf.flat().map(n=>n.o),...nf.map(n=>n.o),...Ho],n:Go.flat().length}).A,lT=[];function AD(){Xn.on.value=0;let n=nn==="out"||nn==="roof";if(!Tl.refl||nn[0]==="s"||!Xr)return;let e=-9;if(n){uT(_e);let l=1e9;for(let u of lT){let h=u.b.distanceToPoint(_e.position);h<l&&_e.position.y>u.y+.1&&m_.intersectsBox(u.b)&&(l=h,e=u.y-.004)}if(l===1e9)return}else for(let l of ED)_e.position.y>l+.4&&(e=l);if(e<-8)return;let t=Math.min(1024,st.domElement.width>>1),i=Math.min(1024,st.domElement.height>>1);(zo.width!==t||zo.height!==i)&&zo.setSize(t,i),e+=.004,cn.copy(_e),cn.matrixAutoUpdate=!1;let s=new Ie().set(1,0,0,0,0,-1,0,2*e,0,0,1,0,0,0,0,1);_e.updateMatrixWorld();let r=new Ie().makeScale(1,-1,1);cn.matrixWorld.multiplyMatrices(s,_e.matrixWorld).multiply(r),cn.matrixWorldInverse.copy(cn.matrixWorld).invert(),cn.matrixWorld.decompose(cn.position,cn.quaternion,cn.scale),cn.matrix.copy(cn.matrixWorld),cn.matrixWorldAutoUpdate=!1,cn.projectionMatrix.copy(_e.projectionMatrix),Xn.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(_e.projectionMatrix).multiply(new Ie().copy(cn.matrixWorldInverse)),Xn.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(_e.projectionMatrix).multiply(cn.matrixWorldInverse),Hh.setComponents(0,1,0,-e).applyMatrix4(cn.matrixWorldInverse),Vr.set(Hh.normal.x,Hh.normal.y,Hh.normal.z,Hh.constant);let a=cn.projectionMatrix.elements;VE.set((Math.sign(Vr.x)+a[8])/a[0],(Math.sign(Vr.y)+a[9])/a[5],-1,(1+a[10])/a[14]),Vr.multiplyScalar(2/Vr.dot(VE)),a[2]=Vr.x,a[6]=Vr.y,a[10]=Vr.z+1-.003,a[14]=Vr.w,cn.projectionMatrixInverse.copy(cn.projectionMatrix).invert();let o=ys&&ys.visible;ys&&(ys.visible=!1),Xn.tex.value=cT;let c=n?TD().filter(l=>l.visible):[];for(let l of c)l.visible=!1;Yh("mirror"),st.setRenderTarget(zo),st.clear(),st.render(et,cn),st.setRenderTarget(null);for(let l of c)l.visible=!0;Xn.tex.value=zo.texture,ys&&(ys.visible=o),Xn.y.value=e,Xn.on.value=1}sx(st,et,_e);Qb(Xn);var RD=n=>{n.roughness=1,n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=.08; reflectedLight.directSpecular*=.2; reflectedLight.indirectDiffuse*=vec3(1.75,1.55,1.3);`)},n.customProgramCacheKey=()=>"matte"},p_={value:0};function CD(n){n.onBeforeCompile=e=>{e.uniforms.uNear=p_,e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Xe.normal_fragment_begin.replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
   {vec3 L=directionalLights[0].direction; float b=pow(clamp(dot(-geometryViewDir,L)*.5+.5,0.,1.),3.); float sh=clamp(length(reflectedLight.directDiffuse)*2.,.35,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*directionalLights[0].color*(.03+.13*b)*sh*vColorK; reflectedLight.directDiffuse*=.5; reflectedLight.indirectDiffuse*=vec3(1.3,1.25,1.05); reflectedLight.indirectSpecular*=.06*vColorK; reflectedLight.directSpecular*=.12; }
   #endif`).replace("void main() {",`uniform float uNear;
void main() {
 if(uNear>0.&&length(vViewPosition)<uNear*(.7+.3*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.0058))))))discard;
 float vColorK=1.;
 #ifdef USE_COLOR
 vColorK=vColor.r;
 #endif
`)},n.customProgramCacheKey=()=>"leaf"}var PD=Xe.lights_fragment_begin.replace("NUM_DIR_LIGHTS > 0","0 > 0").replace("NUM_HEMI_LIGHTS > 0","0 > 0").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_HEMI_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"");function ID(n,e,t,i){return n=n.clone(),n.lightMap=e,n.lightMapIntensity=t*Math.PI,n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`);let r=Xe.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","");r+=`
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance*=smoothstep(0.,.55,dot(lightMapTexel.rgb,vec3(.33))*lightMapIntensity);
  ${i?`if(uOn>.5&&abs(vW.y-uY)<.03){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w+(normal.xy-nonPerturbedNormal.xy)*.05; float d=length(vW-cameraPosition), l=1.2+${i.toFixed(2)}*3.; vec3 c=textureLod(uR,u,l).rgb*.4; float e=.0035*(1.+${i.toFixed(2)}*6.); c+=.15*(textureLod(uR,u+vec2(e,0.),l).rgb+textureLod(uR,u-vec2(e,0.),l).rgb+textureLod(uR,u+vec2(0.,e*1.6),l).rgb+textureLod(uR,u-vec2(0.,e*1.6),l).rgb); radiance=min(c,vec3(6.));}`:""}
#endif`,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uOn,uY; uniform mat4 uM; uniform sampler2D uR;`).replace("#include <lights_fragment_begin>",PD).replace("#include <lights_fragment_maps>",r),s.uniforms.uOn=Xn.on,s.uniforms.uY=Xn.y,s.uniforms.uM=Xn.mat,s.uniforms.uR=Xn.tex},n.customProgramCacheKey=()=>"b"+(i||0),n}var LD={p_floor:.34,floor:.25,floorB:.3,tile:.45,terrazzo:.22,tealfl:.25,yline:.25,navyline:.25,yellow:0,black:0},DD={palm:[4.5,48,24,6],tree:[2,34,40,2.4],o_tree:[3.6,42,34,6],o_weep:[3.6,42,20,6],hbush:[.4,16,120,1.4],hrose:[.3,16,80,1.2],hgrass:[.4,14,120,1.4]},Xh=[],m_=new Ls,ND=new Ie,t_=new Lt,FD=.7,UD=13,uT=n=>m_.setFromProjectionMatrix(ND.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse.copy(n.matrixWorld).invert()));function Yh(n,e=_e){uT(e);let t=e.position,i=n==="mirror",s=e.isPerspectiveCamera?st.domElement.height*e.projectionMatrix.elements[5]/(i?4:2):1e6;i&&(n=!1);for(let r of Xh){let a=r.now;a[0]=a[1]=a[2]=0;for(let o=0;o<r.m.length;o++){if(!r.on[o].visible)continue;let c=r.p[o],l;if(n)l=n==="far"&&r.tier[2]?2:r.tier[1]?1:0;else{if(t_.center.set(c[0],c[1],c[2]),t_.radius=c[3],!m_.intersectsSphere(t_))continue;let h=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),f=c[3]*s/Math.max(h,.01);if(c[4]&&f<FD)continue;l=r.tier[2]&&f<UD?2:r.tier[1]&&(i||h>=r.d||a[0]>=r.cap)?1:0}let u=r.want[l];u[a[l]]!==o&&(u[a[l]]=o,r.dirty[l]=Math.min(r.dirty[l],a[l])),a[l]++}for(let o=0;o<3;o++){let c=r.tier[o];if(!c)continue;let l=r.dirty[o],u=a[o];for(let h of c)h.visible=u>0,h.count=u;if(l<u){for(let h of c)for(let[f,d,p]of[[h.instanceMatrix,r.m,16],[h.instanceColor,r.c,3]])if(f){for(let x=l;x<u;x++)d[r.want[o][x]].toArray(f.array,x*p);f.addUpdateRange(l*p,(u-l)*p),f.needsUpdate=!0}}r.dirty[o]=1e9}}}var ys=null;function Jh(){if(Lh())return Sy(st,nT);_e.updateMatrixWorld(),et.userData.sky.position.copy(_e.position),gD(_e.position.x,-_e.position.z,_e.position.y),Xr&&SD(),u_(_e.position.x,-_e.position.z,_e.position.y-1.6),Xr&&(ux(),ax(performance.now()/1e3,Ge.start.x,Tn(),Ge.start.z),ys&&(ys.visible=Math.abs(_e.position.x-Tt)<4&&_e.position.z>-17.1&&_e.position.z<-9&&Math.abs(_e.position.y-Le.z-1.6)<1.4&&Le.door>0||jE()),AD(),Yh()),bD(),st.render(et,_e),Xr&&(hx(Mi(),Fn(),Tn(),Un),yx(Mi(),Fn(),Un))}function $h(){let n=Ge.end.y+Nn-.1;Wr=Wr===null||Math.abs(Wr-n)>.6||Le.go!==null&&_s()?n:Wr+(n-Wr)*.35,$s()?(bv(_e.position),Wr=null):_e.position.set(Ge.start.x,Wr+Math.max(-.22,Math.min(.05,i_)),Ge.start.z),_e.rotation.set(Bi,Un,0),_e.updateMatrixWorld(),Qm(),Jh()}var Yr=!1,Ml=!1,Kh=!1,Kn=()=>Yr&&!Mt("#in").hidden,Kr=()=>{Xr&&!Mt("#in").hidden&&(Mt("#in").hidden=!0,qh("walk_started",{touch:yi}),Yr||Bm(),Yr=!0,by(),document.body.classList.add("walking"),document.activeElement?.blur?.(),Ku(!1),ey())},hT=()=>{for(let n in Dn)Dn[n]=!1;for(let n in Ko)delete Ko[n];Qh=null,jr.x=jr.y=0,x_.style.transform="",ut.set(0,0,0)},sf=()=>{ts(!1),Aa(!1),hT()},Fa=()=>{!Yr||Kn()||Li()||(Gr(),sf(),document.body.classList.remove("walking"),Rv(),xy(),Mt("#in").hidden=!1,Mt("#go").focus({preventScroll:!0}),Ku(!tr()),document.pointerLockElement&&document.exitPointerLock())};addEventListener("resize",()=>Ml=!0);var r_=(n,e,t)=>{if(Xt?.busy())return Xt.look(n*t,e*t);Un-=n*t,Bi=Math.max(-1.45,Math.min(1.45,Bi-e*t))};addEventListener("keydown",n=>{if(jy(n)||uy(n))return;if(n.target.tagName==="INPUT"){n.key==="Enter"?Mt("#go").click():n.key==="Escape"&&(Mt("#in").hidden&&ts(),n.target.blur());return}if(n.code==="Space"&&n.target.tagName==="BUTTON"&&!Mt("#in").hidden||(Dn[n.code]=!0,/Arrow|Space/.test(n.code)&&n.preventDefault(),n.repeat||!Xr))return;if(n.code==="Escape"){Ah()||Fa();return}if(!Kn()&&Xt?.busy()&&Xt.key(n.code)||Kn()&&/^(KeyE|KeyG|KeyP|Digit|Numpad)/.test(n.code))return;n.code==="Space"&&(Mt("#in").hidden?ug():rg()),!Mt("#in").hidden&&/^(Key[WASD]|Arrow)/.test(n.code)&&rg(),n.code==="KeyE"&&fg(),n.code==="KeyX"&&!Kn()&&Mh(),n.code==="KeyI"&&vl(),n.code==="KeyC"&&!n.ctrlKey&&!n.metaKey&&!Li()&&document.body.classList.contains("online")&&(Lh()?rg():(Fa(),ir("look")));let e=/^(?:Digit|Numpad)([0-3])$/.exec(n.code);e&&_s()&&(Le.used=!0,Cl(+e[1])),/^Key[GP]$/.test(n.code)&&_s()&&(Le.used=!0,Cl(n.code==="KeyP"?4:0))});addEventListener("keyup",n=>Dn[n.code]=!1);addEventListener("blur",()=>{for(let n in Dn)Dn[n]=!1});var _i=st.domElement,Ko={},yi=matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",yi);var Al=new Sr,Rl=[];function g_(n,e){Al.setFromCamera(new xe(n,e),_e),Al.far=2.6;let t=Al.intersectObjects(Rl.map(r=>r.o),!0)[0];if(!t)return null;let i=null,s=t.object;for(;s&&!i;)i=Rl.find(r=>r.o===s),s=s.parent;return{p:i,f:i.k==="panel"?dT[Math.max(0,Math.min(4,Math.floor((Le.z+1.86-t.point.y)/.216)))]:0}}var fT=(n,e)=>(Al.setFromCamera(new xe(n,e),_e),Gy(Al.ray.origin,Al.ray.direction,Tn())),dT=[3,2,1,0,4];function Pl(n,e){if(Xt?.busy())return!1;let t=g_(n,e);return t?(t.p.k==="call"?Cl(t.p.fl):t.p.k==="door"?JE(t.p.d):(Le.used=!0,Cl(t.f)),!0):$m(fT(n,e))||fm(n,e)||mm(n,e)}var b_=[];function kD(){let n=yi?null:g_(document.pointerLockElement===_i?0:wl[0],document.pointerLockElement===_i?0:wl[1]);Xo=n;let e=yi||document.pointerLockElement===_i||!pT;Vy(n||yn?null:fT(e?0:wl[0],e?0:wl[1])),Mt("#x").classList.toggle("on",!!n||!!ar||Co()||bh()),b_.forEach((t,i)=>{let s=Le.go===i||Le.q.includes(i)||Le.at===i&&Le.go===null&&Le.door>.05,r=n&&n.p.k==="panel"&&n.f===i;t.visible=s||r,t.material.color.set(s?"#ffb020":"#ffffff"),t.position.y=Le.z+1.86-.108-.216*dT.indexOf(i)})}var wl=[0,0],pT=!1;_i.addEventListener("pointerdown",n=>{if(!(Li()||Aa()||Um()||Ah())){if(Kr(),n.pointerType!=="mouse")try{_i.setPointerCapture(n.pointerId)}catch{}Ko[n.pointerId]=[n.clientX,n.clientY,n.clientX,n.clientY],n.pointerType==="mouse"&&(document.pointerLockElement===_i?Pl(0,0):Pl(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2)||Ll())}});_i.addEventListener("pointermove",n=>{if(pT=n.pointerType==="mouse",wl[0]=n.clientX/innerWidth*2-1,wl[1]=1-n.clientY/innerHeight*2,Li())return;if(document.pointerLockElement===_i)return Kh&&r_(n.movementX,n.movementY,.0022);let e=Ko[n.pointerId];e&&(r_(n.clientX-e[0],n.clientY-e[1],.0045),e[0]=n.clientX,e[1]=n.clientY)});_i.addEventListener("pointerup",n=>{let e=Ko[n.pointerId];e&&n.pointerType!=="mouse"&&Math.hypot(n.clientX-e[2],n.clientY-e[3])<8&&Pl(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),delete Ko[n.pointerId]});_i.addEventListener("pointercancel",n=>delete Ko[n.pointerId]);var Zh=Mt("#st"),x_=Mt("#nb"),Qh=null,mT=n=>{let e=Zh.getBoundingClientRect(),t=(n.clientX-e.left-e.width/2)/(e.width/2),i=(n.clientY-e.top-e.height/2)/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),jr.x=t,jr.y=-i,x_.style.transform=`translate(${t*32}px,${i*32}px)`};Zh.addEventListener("pointerdown",n=>{Kr(),Qh=n.pointerId,Zh.setPointerCapture(Qh),mT(n)});Zh.addEventListener("pointermove",n=>{n.pointerId===Qh&&mT(n)});for(let n of["pointerup","pointercancel"])Zh.addEventListener(n,()=>{Qh=null,jr.x=jr.y=0,x_.style.transform=""});Mt("#hint").onclick=()=>$s()?Io():fg();var OD={open(){return!Xr||Li()||Xt?.busy()?!1:(Kr(),sf(),Kh=!1,document.pointerLockElement&&document.exitPointerLock(),!0)},close(){v_&&Ll()}},ef=Mt("#jump");ef.addEventListener("pointerdown",n=>{n.preventDefault(),Kr(),ug(),ef.classList.add("on")});for(let n of["pointerup","pointercancel","pointerleave"])ef.addEventListener(n,()=>ef.classList.remove("on"));ef.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===_i;if(n&&!bT()){Wo=++vT,Kh=!0,document.exitPointerLock();return}if(!n){let e=Wo;Wo=0,Kh&&!e&&Fa()}Kh=n,n&&(v_=!0)});var v_=!1,gT=0,bT=()=>Yr&&!Kn()&&!Li()&&!Fm()&&!yn&&!Fo(),xT=()=>{if(bT()&&document.pointerLockElement!==_i)try{let n=Wo;_i.requestPointerLock()?.then?.(()=>{Wo===n&&(Wo=0)},()=>{})}catch{}},Ll=()=>{yi||(gT=6,xT())},rg=()=>{Kr(),Ll()};document.addEventListener("pointerlockerror",()=>{gT-- >0&&setTimeout(xT,300)});Mt("#go").onclick=()=>{Um()||rg()};Mt("#pause").onclick=Fa;var Wo=0,vT=0,yT=()=>{let n=document.pointerLockElement===_i;return n&&(Wo=++vT,document.exitPointerLock()),n};vy({walking:()=>Yr&&!Kn()&&!Li()&&!yn&&!Fo(),free:yT,lock:Ll,rest:Fa,shows:n=>{Ty(n==="look"),cy(n==="mchat"),Ml=!0}});hy({can:()=>Yr&&!Kn()&&!Li()&&!yn&&!Fm()&&!my()&&document.body.classList.contains("online"),stop:hT,free:yT,lock:Ll,esc:Ah,send:Yv,live:tr});Ay(()=>ir("look"));var Sl=window.LOAD,y_=()=>new Promise(n=>{let e=0,t=()=>{e++||n()};requestAnimationFrame(()=>setTimeout(t,0)),setTimeout(t,60)}),Ia=async(n,e)=>{Sl.set(n,e),await y_()},BD=n=>{Sl.fail("The campus did not load. Reload the page, or update your browser."),jh(n),console.error(n)},__=n=>new cp().setMeshoptDecoder(Z1).parseAsync(n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),""),is=(n,e)=>n.traverse(t=>t.isMesh&&e(t)),zD=Math.min(8,st.capabilities.getMaxAnisotropy()),WE=new Set;function M_(n){n.traverse(e=>{if(!e.isMesh||WE.has(e.material))return;let t=e.material,i=t.userData.pic;if(WE.add(t),i&&(i.map&&(t.map=oo(i.map),t.map.anisotropy=zD),i.emissive&&(t.emissiveMap=oo(i.emissive)),i.normal)){t.normalMap=oo(i.normal,!0);let s=i.bump??1;t.normalScale.set(s,-s)}t.transparent&&(t.depthWrite=!1,t.map&&(t.polygonOffset=!0,t.polygonOffsetFactor=-2)),t.side=t.transparent?gt:ui,/^(img|leaf)/.test(t.name)&&(t.side=gt),/^(steelD|tealfl|yline|navyline|lgrey|black|lblue|sofab|teal|grey|p_(line|yel|teal|dark))$/.test(t.name)&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4),t.name==="lamp"&&(t.emissiveIntensity=5),t.name==="frost"&&(t.opacity=.2,t.roughness=.12),t.name==="lawn"&&t.color.set("#b9ad8c"),t.name==="glow"&&(t.emissiveIntensity=2.2),t.name.startsWith("img:imac")&&(t.emissiveIntensity=.75),/^(leaf|img:yleaf)/.test(t.name)&&(t.side=gt),/^img:o_win/.test(t.name)&&(t.roughness=.14),/^(img:o_(bark|palm):|bark$|o_(boot|core|white|cream|cream2|sand)$)/.test(t.name)&&RD(t),/^img:(foli|fan|fandry|o_frond|o_leaf|o_shade|o_weep):/.test(t.name)&&(CD(t),t.transparent=!1,t.depthWrite=!0,t.alphaTest=.38,t.alphaToCoverage=!0,t.side=gt,t.roughness=.75),/^img:spray/.test(t.name)&&(t.side=gt,t.depthWrite=!1,t.emissive.set("#fff"),t.emissiveIntensity=.35)})}var n_=new Map;function _T(n,e){let t=n.userData.atlas;t&&e[t]&&is(n,i=>{if(!i.geometry.attributes.uv1)return;let s=i.material.name,r=t+s;n_.has(r)||n_.set(r,ID(i.material,oo("light:"+t),e[t],LD[s])),i.material=n_.get(r)})}function MT(n,e,t){is(e,s=>{let r=s.material.transparent;s.castShadow=!r,s.receiveShadow=!r});let i=/^(\d)_(\w+)\|/.exec(n);i&&i[2]==="Stuff"&&Go[+i[1]].push(e),/^5_/.test(n)&&l_.push(e),(/\|(o_)?water$/.test(n)||/^(o_)?water$/.test(e.material?.name))&&is(e,s=>{s.material=/o_water/.test(n+s.material.name)?zp:Bp;let r=new Jt().setFromObject(s);lT.push({b:r,y:r.max.y}),ex(s,r.max.y)}),_T(e,t)}async function HD(n){let[e]=await Promise.all([Wt("park").then(Rr).then(__),...n.park.map(async t=>Tb(t,await Wt(t)))]);M_(e.scene);for(let t of e.scene.children)MT(t.name,t,n.light);e.scene.updateMatrixWorld(!0),w_(e.scene),await Il(e.scene),et.add(e.scene),u_(_e.position.x,-_e.position.z,_e.position.y-1.6),pg(["park","tunnel"])}async function GD(){if(window.FILES&&location.protocol==="file:")return Sl.fail("This page needs a server. Run npx wrangler dev and open the address it prints.");let n=await Wt("core",u=>Sl.set(.6*u,"Bringing in the campus"));await Ia(.62,"Opening the model");let e=await Rr(n),t=new DataView(e.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=([u,h])=>e.subarray(4+t+u,4+t+u+h),r=i.data;sw(i.files),await Ia(.69,"Reading the walls and rooms");let[a]=await Promise.all([__(s(i.shell)),...Object.entries(i.small).map(([u,h])=>Tb(u,s(h)))]);await Ia(.79,"Raising the building");let o={};for(let u of a.scene.children)o[u.name]=u;M_(a.scene);let c=o.COLLIDER;c.removeFromParent();let l=new lt;l.add(c),Da.fromGraphNode(l),await Ia(.84,"Letting the daylight in");for(let u in o){let h=o[u];if(u!=="COLLIDER"){if(u.startsWith("T|")){h.removeFromParent();continue}MT(u,h,i.light)}}for(let u of r.dyn){let h=o[u.n];if(!h)continue;let f={...u,o:h,t:0};if(is(h,d=>{d.castShadow=!1}),u.k==="cab")Ho.push(h);else if(u.k==="cabpanel")Ho.push(h),Rl.push({o:h,k:"panel"});else if(u.k==="mirror"){h.visible=!1;let d=new Bu(new ci(2.2,1.22),{textureWidth:1024,textureHeight:568,clipBias:.003,color:15331054});{let x=d.getReflectionCamera(_e).layers;x.enable(uh),x.enable(Eo)}d.position.set(Tt,1.61,-17.035);let p=new lt;p.add(d),et.add(p),ys=d,Ho.push(p)}else u.k==="cabind"||u.k==="ind"?(u.k==="cabind"&&Ho.push(h),is(h,d=>{d.material=new tn({map:f_,side:gt,toneMapped:!1});let p=d.geometry.attributes.uv;for(let x=0;x<p.count;x++)p.setY(x,1-p.getY(x))})):u.k==="cabdoor"?nf.push(f):u.k==="call"?Rl.push({o:h,k:"call",fl:u.fl}):u.g?tf[+u.g.slice(4)].push(f):(ss.push(f),u.man&&Rl.push({o:h,k:"door",d:f}))}for(let[u,h,f]of[["tree",2.3,1.35],["palm",6.3,1.7],["o_tree",4.4,2.9],["o_weep",4.2,2.8],["o_orch",1.8,1.3],["o_shrub",.1,.75],["o_hedge",.3,.9],["o_bush",.2,.85],["o_bushf",.2,.8],["o_bushg",.5,1.05],["o_thuja",.4,.5]].flatMap(d=>[d,[d[0]+"~lo",d[1],d[2]]]).filter(d=>o["T|"+d[0]]))is(o["T|"+u],d=>{if(!/^img:(o_|fan)/.test(d.material.name))return;let p=d.geometry,x=p.attributes.position,m=new Float32Array(x.count*3),g=new Float32Array(x.count*3),v=new L;for(let S=0;S<x.count;S++){v.fromBufferAttribute(x,S),v.y-=h;let M=v.length();if(v.normalize(),u.startsWith("palm")&&v.set(v.x*.6,Math.max(v.y,0)+.5,v.z*.6).normalize(),!u.startsWith("palm")){let y=p.attributes.normal,b=y.getX(S)*v.x+y.getY(S)*v.y+y.getZ(S)*v.z<0?-.55:.55;v.set(v.x+y.getX(S)*b,v.y+y.getY(S)*b+.3,v.z+y.getZ(S)*b).normalize()}m.set([v.x,v.y,v.z],S*3);let _=u.startsWith("palm")?.45+.55*Math.min(1,M/1.7):(.42+.58*Math.min(1,Math.max(0,(M/f-.35)/.6)))*(.8+.2*v.y);g.set([_,_,_],S*3)}p.setAttribute("normal",new nt(m,3)),p.setAttribute("color",new nt(g,3)),d.material.vertexColors=!0});for(let u of nx)for(let h of[u,u+"~lo"])is(o["T|"+h]??new lt,f=>ix(f,h));await Ia(.89,"Planting the trees"),et.add(wT(o,r.inst)),Vb(r,ss,Mt("#snd")),Fy(Mt("#wallet")),zy({sc:et,cam:_e,touch:yi,inst:r.inst,hooks:OD});for(let u=0;u<5;u++){let h=new it(new ru(.073,.084,40),new tn({color:"#ffb020",side:gt,toneMapped:!1}));h.position.set(Tt+.86,0,-14.822),h.rotation.y=Math.PI,h.visible=!1,et.add(h),b_.push(h)}if(await Ia(.93,"Filling the pools"),et.add(a.scene),et.updateMatrixWorld(!0),w_(a.scene),rx(),await Ia(.95,"Drawing the first picture"),c_)try{await ST(r,i,u=>Sl.set(.95+.03*u,"Walking over to the student residence"))}catch(u){jh(u),console.error(u)}await Il(et),Yh("all"),st.shadowMap.needsUpdate=!0,lg(qr),u_(0,-30,0),Jv({sc:et,cam:_e,L:Le,dyn:ss,warm:Il,up:()=>{wa(),Io()},me:()=>{let u=Zx()??gm(Un,Bi),h=nn==="out"||nn==="roof";return u?{...u,ground:!0,wet:!1,cab:!1,open:h}:{x:Mi(),y:Fn(),z:Tn(),yaw:Un,pitch:Bi,ground:_n,wet:vi!==null,cab:_s(),open:h}},place:VD,last:()=>s_.t,change:()=>{Kn()&&Ku(!tr())},chat:ly,say:Pa,wall:(u,h)=>Da.blocked(u,h)}),lx({R:st,sc:et,dots:ty,lod:Yh,U:Xn,level:h_,sky:et.userData.sky,canvas:Mt("#map"),outside:()=>nn==="out"||nn==="roof"||!nn}),vx(Mt("#way"),{people:()=>tr()?[...Xv()].filter(u=>u.now):[],reach:Kp}),Xr=!0,$h(),await Ia(.99,"Drawing the first picture"),$h(),await y_(),Sl.done(),Mt("#go").disabled=!1,window.T.ready=!0,wy(),dg("campus_loaded",{seconds:Math.round(performance.now()/100)/10,touch:yi,gpu:MD()}),KD(r,i).catch(u=>{jh(u),console.error(u)})}function VD(n){let e=Mi(),t=Fn();if(!(Math.hypot(e-qr[0],t-qr[1])>1))for(let i=0;i<33;i++){let s=i%11,r=(s+1>>1)*(s%2?1:-1)*1.2,a=Math.floor(i/11)*1.2;if(!n(qr[0]+r,qr[1]-a)){i&&(Ge.start.x+=qr[0]+r-e,Ge.end.x=Ge.start.x,Ge.start.z=Ge.end.z=a-qr[1]);return}}}var w_=n=>{let e=new Set([...ss,...nf,...tf.flat()].map(t=>t.o).concat(Ho));n.traverse(t=>{!e.has(t)&&t!==n&&(t.matrixAutoUpdate=!1)})},WD=aT.fromScene(new Cs,0,.1,10,{size:256}).texture;async function Il(n){let e=et.environment,t=st.toneMapping;et.environment=null,Vo.visible=!0,st.toneMapping=hi,st.setRenderTarget(zo),st.compile(n,_e,et),et.environment=e??WD,Vo.visible=!1,st.toneMapping=t,st.compile(n,_e,et),st.setRenderTarget(null);let i=st.compileAsync(n,_e,et);et.environment=e,await Promise.race([i,new Promise(s=>setTimeout(s,8e3))])}var qD=[0,1,2,3].map(n=>{let e={visible:!0};return Go[n].push(e),e}),XD={visible:!0};function wT(n,e){let t=new lt,i={};for(let l of e)n["T|"+l[0]]&&(i[l[0]]??=[]).push(l);let s=new on,r=new L(0,1,0),a=new L(1,1,1),o=new Jt,c=new Lt;for(let l in i){let u=i[l],h=DD[l],f=u.map(M=>new Ie().compose(new L(M[2],M[4],-M[3]),s.setFromAxisAngle(r,M[5]*qo),a.setScalar(M[6]??1))),d=(M,_,y)=>{if(!M)return null;let b=[];return is(M,w=>{if(/^o?_?jet$/.test(l)&&/spray/.test(w.material.name))return;let P=new Ja(w.geometry,w.material,_),R=w.material.transparent;P.castShadow=y&&!R&&!/^(o_house|tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(l),P.receiveShadow=!R,P.frustumCulled=P.matrixAutoUpdate=!1,P.instanceMatrix.setUsage(Ru),h&&P.setColorAt(0,a),t.add(P),b.push(P)}),b},p=n["T|"+l+"~lo"],x=p?Math.min(u.length,h?h[2]:70):u.length,m=[d(n["T|"+l],p?x:u.length,!p),d(p,u.length,!0),d(n["T|"+l+"~far"],u.length,!1)];o.makeEmpty(),is(n["T|"+l],M=>{M.geometry.computeBoundingBox(),o.union(M.geometry.boundingBox)}),o.getBoundingSphere(c);let g=/^(o_|tree|palm)/.test(l)?1.25:1,v=/^(o_|tree|palm|jet)/.test(l),S={name:l,tier:m,on:u.map(M=>qD[M[1]]??XD),cap:x,m:f,d:h?h[1]:l==="imac"?4.2:5,now:[0,0,0],dirty:[1e9,1e9,1e9],want:[0,1,2].map(()=>new Int32Array(u.length).fill(-1)),p:f.map((M,_)=>{let y=u[_][6]??1;if(h)return[u[_][2],u[_][4]+h[0]*y+.5,-u[_][3],h[3]];let b=c.center.clone().applyMatrix4(M);return[b.x,b.y,b.z,c.radius*y*g,!v&&u[_][1]<4]}),c:h&&u.map((M,_)=>{let y=_*.618%1,b=_*.755%1;return new Me(.84+.3*y,.9+.2*b,.82+.25*y*b)})};Xh.push(S),(l==="jet"||l==="o_jet")&&(l==="jet"?Hp(u,"pool",.95,1.9,Gp,.1):Hp(u,"rill",.35,.25,Math.round(Gp*.22),.05))}return t}async function ST(n,e,t){let i=await __(await Rr(await Wt("furn",t))),s={};M_(i.scene);for(let c of i.scene.children)s[c.name]=c;for(let c of["T|snack","T|snackc"])is(s[c],l=>{/^img:items/.test(l.material.name)&&(l.material=l.material.clone(),l.material.emissive.set("#fff"),l.material.emissiveMap=l.material.map,l.material.emissiveIntensity=.85)});let r=new lt;for(let c in s)if(!c.startsWith("T|")){let l=s[c];is(l,u=>{u.castShadow=!1,u.receiveShadow=!u.material.transparent}),_T(l,e.light),l.userData.atlas==="yard"&&is(l,u=>Object.assign(u.material,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8})),r.add(l)}r.updateMatrixWorld(!0),w_(r),await Il(r),et.add(r);let a=wT(s,n.inst);for(let c of Xh)for(let l of c.tier)if(l)for(let u of l)u.visible=!1;await Il(a),et.add(a),Hy(s),ag="x",pg();let o=matchMedia("(prefers-reduced-motion: reduce)").matches;uv({cam:_e,lods:Xh,inst:n.inst,solid:Da,popup:Mt("#perch"),touch:yi,still:o,taken:Pm,sound:Zc,calm:()=>{El=0,ut.set(0,0,0)},turn:(c,l)=>{Un=c,Bi=l},free:()=>{El=0,ut.set(0,0,0),Wr=null}}),ev({cam:_e,lods:Xh,inst:n.inst,model:s["T|imac"],solid:Da,popup:Mt("#sit"),touch:yi,calm:sf,still:o,seated:(c,l,u)=>pm()&&xv()===Po(c,l,u)?gm(Un,Bi):null,taken:(c,l,u)=>{let h=Po(c,l,u);return!!h&&Pm(h)},lock:()=>{v_&&Ll()}}),window.T.furnished=!0}async function KD(n,e){let t=HD(e).catch(s=>{jh(s),console.error(s)});window.T.furnished||await ST(n,e),t.then(_D).catch(s=>{jh(s),console.error(s)}).finally(()=>window.T.garage=!0);let i=["light:yard","light:home"];await rw(st,c_?[...i,...e.order.filter(s=>!i.includes(s))]:e.order),a_.push(()=>{fx(),pg()},()=>{window.T.full=!0})}function pg(n){for(let e in Na)(!n||n.includes(e))&&(Na[e].dispose(),delete Na[e]);(!n||n.includes(nn))&&(nn=""),n||(st.shadowMap.needsUpdate=!0)}var a_=[],La=0,qE=[0,0,0,0];function jD(n){let e=[Mi(),Fn(),Un,Bi],t=!Kn()&&e.some((r,a)=>Math.abs(r-qE[a])>.002);if(qE=e,La=t?Math.min(La,0)-n:Math.max(La,0)+n,a_.length){(La>.4||La<-6)&&(La=0,a_.shift()());return}if(La<.6||!window.T.full||window.T.pause)return;let i=_e.position,s=d_.filter(r=>r[0]!=="cab").map(r=>[Math.hypot(r[1]-i.x,(r[3]-i.y)*2,r[2]+i.z),r]).sort((r,a)=>r[0]-a[0]).slice(0,4).find(([r,a])=>r<30&&!Na[a[0]]);s&&(La=0,oT(s[1]))}var YD=()=>document.readyState==="loading"?new Promise(n=>addEventListener("DOMContentLoaded",n,{once:!0})):Promise.resolve();YD().then(GD).catch(BD);window.T={get drive(){return Xt},greet:_m,getIn:rT,follow:sT,render:Jh,seat:rv,chair:bm,sound:Zi,lookAt:(n,e,t)=>{let i=_e.position;Un=Math.atan2(-(n-i.x),-(t-i.z)),Bi=Math.atan2(e-i.y,Math.hypot(n-i.x,t-i.z))},sc:et,cam:_e,press:Rl,Q:Tl,U:Xn,ZONES:d_,envs:Na,pick:g_,click:Pl,act:fg,put:lg,step:$E,draw:$h,jump:ug,ev:Gh,nature:ox,map:dx,way:_x,crowd:Lm,chat:fy,closet:Ry,menu:yy,vend:Jy,wallet:Wm,wet:()=>vi,level:()=>h_(Tn()),START:qr,L:Le,call:Cl,dyn:ss,R:st,pause:!1,go:Kr,stop:Fa,paused:Kn,aim:(n,e)=>{Un=Math.atan2(-(n-Ge.start.x),e+Ge.start.z)},pos:()=>[Ge.start.x,-Ge.start.z,Ge.start.y-Nn],view:(n,e,t,i,s)=>{_e.position.set(n,t,-e),_e.rotation.set(s*qo,i*qo,0),Jh()}};iT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
