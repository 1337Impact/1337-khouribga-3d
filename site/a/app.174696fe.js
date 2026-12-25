(()=>{var HT=Object.defineProperty;var ci=(n,e)=>{for(var t in e)HT(n,t,{get:e[t],enumerable:!0})};var FM=0,p0=1,UM=2;var Qa=1,kM=2,Uc=3,hi=0,fn=1,bt=2,eo=0,kc=1,to=2,m0=3,g0=4,Oc=5;var Mr=100,OM=101,BM=102,zM=103,HM=104,vu=200,la=201,GM=202,VM=203,b0=204,x0=205,WM=206,qM=207,XM=208,jM=209,KM=210,YM=211,JM=212,$M=213,ZM=214,jf=0,Kf=1,Yf=2,gc=3,Jf=4,$f=5,Zf=6,Qf=7,v0=0,QM=1,e1=2,fi=0,y0=1,_0=2,M0=3,w0=4,S0=5,yu=6,E0=7,t0="attached",t1="detached",T0=300,wr=301,ua=302,_u=303,Mu=304,Is=1e3,qi=1001,bc=1002,ft=1003,Bc=1004;var wu=1005;var Ct=1006,bd=1007;var $i=1008;var di=1009,A0=1010,R0=1011,zc=1012,xd=1013,xs=1014,Sn=1015,cn=1016,vd=1017,yd=1018,no=1020,C0=35902,P0=35899,I0=1021,L0=1022,En=1023,Ls=1026,Bs=1027,_d=1028,Md=1029,ha=1030,wd=1031;var Sd=1033,Su=33776,Eu=33777,Tu=33778,Au=33779,Ed=35840,Td=35841,Ad=35842,Rd=35843,Cd=36196,Pd=37492,Id=37496,Ld=37488,Dd=37489,Ru=37490,Nd=37491,Fd=37808,Ud=37809,kd=37810,Od=37811,Bd=37812,zd=37813,Hd=37814,Gd=37815,Vd=37816,Wd=37817,qd=37818,Xd=37819,jd=37820,Kd=37821,Yd=36492,Jd=36494,$d=36495,Zd=36283,Qd=36284,Cu=36285,ep=36286;var Ha=2300,Ga=2301,qf=2302,n0=2303,i0=2400,s0=2401,r0=2402,n1=2500;var D0=0,Pu=1,Hc=2,i1=3200;var tp=0,s1=1,Sr="",vt="srgb",Kn="srgb-linear",eu="linear",pt="srgb";var Xf=7680;var r1=519,a1=512,o1=513,c1=514,N0=515,l1=516,u1=517,F0=518,U0=519,k0=35044,Iu=35048;var Lu="300 es",Xi=2e3,xc=2001;function GT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var VT={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(VT.Float16Array=Float16Array);function WT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h1(){let n=vc("canvas");return n.style.display="block",n}var H_={},yc=null;function tu(...n){let e="THREE."+n.shift();yc?yc("log",e,...n):console.log(e,...n)}function f1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ce(...n){n=f1(n);let e="THREE."+n.shift();if(yc)yc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=f1(n);let e="THREE."+n.shift();if(yc)yc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ji(...n){let e=n.join(" ");e in H_||(H_[e]=!0,Ce(...n))}function d1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var p1={[jf]:jf,[Yf]:Zf,[Jf]:Jf,[gc]:$f,[Kf]:Kf,[Zf]:Yf,[Qf]:Qf,[$f]:gc},Ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],G_=1234567,Zl=Math.PI/180,Va=180/Math.PI;function zs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function O0(n,e){return(n%e+e)%e}function qT(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function XT(n,e,t){return n!==e?(t-n)/(e-n):0}function Ql(n,e,t){return(1-t)*n+t*e}function jT(n,e,t,i){return Ql(n,e,1-Math.exp(-t*i))}function KT(n,e=1){return e-Math.abs(O0(n,e*2)-e)}function YT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function JT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $T(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ZT(n,e){return n+Math.random()*(e-n)}function QT(n){return n*(.5-Math.random())}function eA(n){n!==void 0&&(G_=n);let e=G_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tA(n){return n*Zl}function nA(n){return n*Va}function iA(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function sA(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Du(n){return Math.pow(2,Math.floor(Math.log2(n)))}function rA(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),h=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*f,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*f,o*l);break;case"ZXZ":n.set(c*f,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*d,o*l);break;case"YXY":n.set(c*d,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*d,o*u,o*l);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function np(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=np(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function z0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=np(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ip={DEG2RAD:Zl,RAD2DEG:Va,generateUUID:zs,clamp:qe,euclideanModulo:O0,mapLinear:qT,inverseLerp:XT,lerp:Ql,damp:jT,pingpong:KT,smoothstep:YT,smootherstep:JT,randInt:$T,randFloat:ZT,randFloatSpread:QT,seededRandom:eA,degToRad:tA,radToDeg:nA,isPowerOfTwo:iA,ceilPowerOfTwo:sA,floorPowerOfTwo:Du,setQuaternionFromProperEuler:rA,normalize:z0,denormalize:B0},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==h||l!==d||u!==p){let m=c*h+l*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,c=c*g+h*o,l=l*g+d*o,u=u*g+p*o,f=f*g+x*o}else{c=c*g+h*o,l=l*g+d*o,u=u*g+p*o,f=f*g+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=v,l*=v,u*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-o*d,e[t+2]=l*p+u*d+o*h-c*f,e[t+3]=u*p-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),f=o(r/2),h=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(V_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(V_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*u,this.y=i+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ag.copy(this).projectOnVector(e),this.sub(Ag)}reflect(e){return this.sub(Ag.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ag=new L,V_=new an,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],v=s[1],S=s[4],_=s[7],M=s[2],y=s[5],b=s[8];return r[0]=a*x+o*v+c*M,r[3]=a*m+o*S+c*y,r[6]=a*g+o*_+c*b,r[1]=l*x+u*v+f*M,r[4]=l*m+u*S+f*y,r[7]=l*g+u*_+f*b,r[2]=h*x+d*v+p*M,r[5]=h*m+d*S+p*y,r[8]=h*g+d*_+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,d=l*r-a*c,p=t*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rg.makeScale(e,t)),this}rotate(e){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rg.makeRotation(-e)),this}translate(e,t){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rg.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rg=new Xe,W_=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q_=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function aA(){let n={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=mc(s.r),s.g=mc(s.g),s.b=mc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sr?eu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kn]:{primaries:e,whitePoint:i,transfer:eu,toXYZ:W_,fromXYZ:q_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:W_,fromXYZ:q_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),n}var Ze=aA();function fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yo,ed=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yo===void 0&&(Yo=vc("canvas")),Yo.width=e.width,Yo.height=e.height;let s=Yo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fr(t[i]/255)*255):t[i]=fr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oA=0,_c=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oA++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cg(s[a].image)):r.push(Cg(s[a]))}else r=Cg(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Cg(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ed.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var cA=0,Pg=new L,Gt=class n extends Ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=Ct,a=$i,o=En,c=di,l=n.DEFAULT_ANISOTROPY,u=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cA++}),this.uuid=zs(),this.name="",this.source=new _c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pg).x}get height(){return this.source.getSize(Pg).y}get depth(){return this.source.getSize(Pg).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==T0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Is:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Is:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=T0;Gt.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=qe(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(d+1)/2,M=(g+1)/2,y=(u+h)/4,b=(f+x)/4,w=(p+m)/4;return S>_&&S>M?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=y/i,r=b/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=y/s,r=w/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=b/r,s=w/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},td=class extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _c(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends td{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nu=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nd=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ie=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,f,h,d,p,x,m)}set(e,t,i,s,r,a,o,c,l,u,f,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Jo.setFromMatrixColumn(e,0).length(),r=1/Jo.setFromMatrixColumn(e,1).length(),a=1/Jo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lA,e,uA)}lookAt(e,t,i){let s=this.elements;return Si.subVectors(e,t),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Qr.crossVectors(i,Si),Qr.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Qr.crossVectors(i,Si)),Qr.normalize(),hf.crossVectors(Si,Qr),s[0]=Qr.x,s[4]=hf.x,s[8]=Si.x,s[1]=Qr.y,s[5]=hf.y,s[9]=Si.y,s[2]=Qr.z,s[6]=hf.z,s[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],S=i[7],_=i[11],M=i[15],y=s[0],b=s[4],w=s[8],P=s[12],R=s[1],F=s[5],D=s[9],I=s[13],O=s[2],z=s[6],B=s[10],H=s[14],$=s[3],q=s[7],Q=s[11],ge=s[15];return r[0]=a*y+o*R+c*O+l*$,r[4]=a*b+o*F+c*z+l*q,r[8]=a*w+o*D+c*B+l*Q,r[12]=a*P+o*I+c*H+l*ge,r[1]=u*y+f*R+h*O+d*$,r[5]=u*b+f*F+h*z+d*q,r[9]=u*w+f*D+h*B+d*Q,r[13]=u*P+f*I+h*H+d*ge,r[2]=p*y+x*R+m*O+g*$,r[6]=p*b+x*F+m*z+g*q,r[10]=p*w+x*D+m*B+g*Q,r[14]=p*P+x*I+m*H+g*ge,r[3]=v*y+S*R+_*O+M*$,r[7]=v*b+S*F+_*z+M*q,r[11]=v*w+S*D+_*B+M*Q,r[15]=v*P+S*I+_*H+M*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=c*d-l*h,S=o*d-l*f,_=o*h-c*f,M=a*d-l*u,y=a*h-c*u,b=a*f-o*u;return t*(x*v-m*S+g*_)-i*(p*v-m*M+g*y)+s*(p*S-x*M+g*b)-r*(p*_-x*y+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-i*a,S=t*c-s*a,_=t*l-r*a,M=i*c-s*o,y=i*l-r*o,b=s*l-r*c,w=u*x-f*p,P=u*m-h*p,R=u*g-d*p,F=f*m-h*x,D=f*g-d*x,I=h*g-d*m,O=v*I-S*D+_*F+M*R-y*P+b*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(o*I-c*D+l*F)*z,e[1]=(s*D-i*I-r*F)*z,e[2]=(x*b-m*y+g*M)*z,e[3]=(h*y-f*b-d*M)*z,e[4]=(c*R-a*I-l*P)*z,e[5]=(t*I-s*R+r*P)*z,e[6]=(m*_-p*b-g*S)*z,e[7]=(u*b-h*_+d*S)*z,e[8]=(a*D-o*R+l*w)*z,e[9]=(i*R-t*D-r*w)*z,e[10]=(p*y-x*_+g*v)*z,e[11]=(f*_-u*y-d*v)*z,e[12]=(o*P-a*F-c*w)*z,e[13]=(t*F-i*P+s*w)*z,e[14]=(x*S-p*M-m*v)*z,e[15]=(u*M-f*S+h*v)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,d=r*u,p=r*f,x=a*u,m=a*f,g=o*f,v=c*l,S=c*u,_=c*f,M=i.x,y=i.y,b=i.z;return s[0]=(1-(x+g))*M,s[1]=(d+_)*M,s[2]=(p-S)*M,s[3]=0,s[4]=(d-_)*y,s[5]=(1-(h+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+S)*b,s[9]=(m-v)*b,s[10]=(1-(h+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Jo.set(s[0],s[1],s[2]).length(),o=Jo.set(s[4],s[5],s[6]).length(),c=Jo.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fs.copy(this);let l=1/a,u=1/o,f=1/c;return fs.elements[0]*=l,fs.elements[1]*=l,fs.elements[2]*=l,fs.elements[4]*=u,fs.elements[5]*=u,fs.elements[6]*=u,fs.elements[8]*=f,fs.elements[9]*=f,fs.elements[10]*=f,t.setFromRotationMatrix(fs),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Xi,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Xi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xc)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xi,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Xi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===xc)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Jo=new L,fs=new Ie,lA=new L(0,0,0),uA=new L(1,1,1),Qr=new L,hf=new L,Si=new L,X_=new Ie,j_=new an,dr=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return X_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(X_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return j_.setFromEuler(this),this.setFromQuaternion(j_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hA=0,K_=new L,$o=new an,rr=new Ie,ff=new L,Bl=new L,fA=new L,dA=new an,Y_=new L(1,0,0),J_=new L(0,1,0),$_=new L(0,0,1),Z_={type:"added"},pA={type:"removed"},Zo={type:"childadded",child:null},Ig={type:"childremoved",child:null},Lg=!0,Dg=!0,Wt=class n extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hA++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new dr,i=new an,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Xe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Lg,this.matrixWorldAutoUpdate=Dg,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $o.setFromAxisAngle(e,t),this.quaternion.multiply($o),this}rotateOnWorldAxis(e,t){return $o.setFromAxisAngle(e,t),this.quaternion.premultiply($o),this}rotateX(e){return this.rotateOnAxis(Y_,e)}rotateY(e){return this.rotateOnAxis(J_,e)}rotateZ(e){return this.rotateOnAxis($_,e)}translateOnAxis(e,t){return K_.copy(e).applyQuaternion(this.quaternion),this.position.add(K_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Y_,e)}translateY(e){return this.translateOnAxis(J_,e)}translateZ(e){return this.translateOnAxis($_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ff.copy(e):ff.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(Bl,ff,this.up):rr.lookAt(ff,Bl,this.up),this.quaternion.setFromRotationMatrix(rr),s&&(rr.extractRotation(s.matrixWorld),$o.setFromRotationMatrix(rr),this.quaternion.premultiply($o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Z_),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pA),Ig.child=e,this.dispatchEvent(Ig),Ig.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Z_),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,e,fA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,dA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lg}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lg=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dg}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dg=e}};Wt.DEFAULT_UP=new L(0,1,0);var ct=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mA={type:"move"},Mc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mA)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},m1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Ng(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=O0(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ng(a,r,e+1/3),this.g=Ng(a,r,e),this.b=Ng(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function i(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let i=m1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=mc(e.r),this.g=mc(e.g),this.b=mc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Ze.workingToColorSpace(zn.copy(this),e),Math.round(qe(zn.r*255,0,255))*65536+Math.round(qe(zn.g*255,0,255))*256+Math.round(qe(zn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(zn.copy(this),t);let i=zn.r,s=zn.g,r=zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=vt){Ze.workingToColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,s=zn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(Ua),ds.s===0&&(ds.h=Ua.h),Ua.s===0&&(Ua.h=ds.h);let i=Ql(ds.h,Ua.h,t),s=Ql(ds.s,Ua.s,t),r=Ql(ds.l,Ua.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new me;me.NAMES=m1;var iu=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ns=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ps=new L,ar=new L,Fg=new L,or=new L,Qo=new L,ec=new L,Q_=new L,Ug=new L,kg=new L,Og=new L,Bg=new We,zg=new We,Hg=new We,ra=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ps.subVectors(e,t),s.cross(ps);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ps.subVectors(s,t),ar.subVectors(i,t),Fg.subVectors(e,t);let a=ps.dot(ps),o=ps.dot(ar),c=ps.dot(Fg),l=ar.dot(ar),u=ar.dot(Fg),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,or)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,or.x),c.addScaledVector(a,or.y),c.addScaledVector(o,or.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Bg.setScalar(0),zg.setScalar(0),Hg.setScalar(0),Bg.fromBufferAttribute(e,t),zg.fromBufferAttribute(e,i),Hg.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bg,r.x),a.addScaledVector(zg,r.y),a.addScaledVector(Hg,r.z),a}static isFrontFacing(e,t,i,s){return ps.subVectors(i,t),ar.subVectors(e,t),ps.cross(ar).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ps.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),ps.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Qo.subVectors(s,i),ec.subVectors(r,i),Ug.subVectors(e,i);let c=Qo.dot(Ug),l=ec.dot(Ug);if(c<=0&&l<=0)return t.copy(i);kg.subVectors(e,s);let u=Qo.dot(kg),f=ec.dot(kg);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Qo,a);Og.subVectors(e,r);let d=Qo.dot(Og),p=ec.dot(Og);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(ec,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Q_.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Q_,o);let g=1/(m+x+h);return a=x*g,o=h*g,t.copy(i).addScaledVector(Qo,a).addScaledVector(ec,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ms.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ms.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ms.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ms):ms.fromBufferAttribute(r,a),ms.applyMatrix4(e.matrixWorld),this.expandByPoint(ms);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),df.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),df.copy(i.boundingBox)),df.applyMatrix4(e.matrixWorld),this.union(df)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ms),ms.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zl),pf.subVectors(this.max,zl),tc.subVectors(e.a,zl),nc.subVectors(e.b,zl),ic.subVectors(e.c,zl),!Gg(gA,tc,nc,ic,pf)))return!1;ea.subVectors(nc,tc),ta.subVectors(ic,nc),ka.subVectors(tc,ic);let t=[0,-ea.z,ea.y,0,-ta.z,ta.y,0,-ka.z,ka.y,ea.z,0,-ea.x,ta.z,0,-ta.x,ka.z,0,-ka.x,-ea.y,ea.x,0,-ta.y,ta.x,0,-ka.y,ka.x,0];return Gg(t,tc,nc,ic,pf)?(mf.crossVectors(ea,ta),t=[mf.x,mf.y,mf.z],Gg(t,tc,nc,ic,pf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ms).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ms).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new L,new L,new L,new L,new L,new L,new L,new L],ms=new L,df=new Zt,tc=new L,nc=new L,ic=new L,ea=new L,ta=new L,ka=new L,zl=new L,pf=new L,mf=new L,Oa=new L,gA=[1,0,0,0,1,0,0,0,1];function Gg(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Oa.fromArray(n,r);let o=s.x*Math.abs(Oa.x)+s.y*Math.abs(Oa.y)+s.z*Math.abs(Oa.z),c=e.dot(Oa),l=t.dot(Oa),u=i.dot(Oa);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var rn=new L,gf=new ve,bA=0,Qe=class extends Ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=k0,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?np(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gf.fromBufferAttribute(this,t),gf.applyMatrix3(e),this.setXY(t,gf.x,gf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):B0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):z0(e,this.array)}};var wc=class extends Qe{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sc=class extends Qe{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends Qe{constructor(e,t,i){super(new Float32Array(e),t,i)}},xA=new Zt,Hl=new L,Vg=new L,Dt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xA.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hl.subVectors(e,this.center);let t=Hl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Hl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hl.copy(e.center).add(Vg)),this.expandByPoint(Hl.copy(e.center).sub(Vg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vA=0,Wi=new Ie,Wg=new Wt,sc=new L,Ei=new Zt,Gl=new Zt,Rs=new L,bf=new L,xf=new L,dt=class n extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vA++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(GT(e)?Sc:wc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,i){return Wi.makeTranslation(e,t,i),this.applyMatrix4(Wi),this}scale(e,t,i){return Wi.makeScale(e,t,i),this.applyMatrix4(Wi),this}lookAt(e){return Wg.lookAt(e),Wg.updateMatrix(),this.applyMatrix4(Wg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sc).negate(),this.translate(sc.x,sc.y,sc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(bf.addVectors(this.boundingBox.min,Ei.min),xf.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(bf),this.boundingBox.expandByPoint(xf)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gl.setFromBufferAttribute(o),this.morphTargetsRelative?(bf.addVectors(Ei.min,Gl.min),xf.addVectors(Ei.max,Gl.max),Ei.expandByPoint(bf),Ei.expandByPoint(xf)):(Ei.expandByPoint(Gl.min),Ei.expandByPoint(Gl.max))}Ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Rs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Rs.fromBufferAttribute(o,l),c&&(sc.fromBufferAttribute(e,l),Rs.add(sc)),s=Math.max(s,i.distanceToSquared(Rs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new L,c[P]=new L;let u=new L,f=new L,h=new L,d=new ve,p=new ve,x=new ve,m=new L,g=new L;function v(P,R,F){l[P]=l[R]=l[F]=1,u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,F),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,F),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(D),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(D),o[P].add(m),o[R].add(m),o[F].add(m),c[P].add(g),c[R].add(g),c[F].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,R=S.length;P<R;++P){let F=S[P],D=F.start,I=F.count;for(let O=D,z=Math.min(e.count,D+I);O<z;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new L,M=new L,y=new L,b=new L;function w(P){y.fromBufferAttribute(s,P),b.copy(y);let R=o[P];_.copy(R),_.sub(y.multiplyScalar(y.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),M.crossVectors(b,R);let D=M.dot(c[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,D)}for(let P=0,R=i.count;P<R;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,f=new L;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rs.fromBufferAttribute(e,t),Rs.normalize(),e.setXYZ(t,Rs.x,Rs.y,Rs.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let g=0;g<u;g++)h[p++]=l[d++]}return new Qe(h,u,f)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=k0,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=eM(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=eM(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function eM(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var jn=new L,aa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?np(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){tu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):B0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):z0(e,this.data.array)}},qg=new L,yA=new L,_A=new Xe,In=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qg.subVectors(i,t).cross(yA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(qg),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_A.getNormalMatrix(e),s=this.coplanarPoint(qg).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},MA=0,Yn=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:MA++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=kc,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=b0,this.blendDst=x0,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=gc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xf,this.stencilZFail=Xf,this.stencilZPass=Xf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new In().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ec=class extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rc,Vl=new L,ac=new L,oc=new L,cc=new ve,Wl=new ve,g1=new Ie,vf=new L,ql=new L,yf=new L,tM=new ve,Xg=new ve,nM=new ve,su=class extends Wt{constructor(e=new Ec){if(super(),this.isSprite=!0,this.type="Sprite",rc===void 0){rc=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wa(t,5);rc.setIndex([0,1,2,0,2,3]),rc.setAttribute("position",new aa(i,3,0,!1)),rc.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=rc,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ac.setFromMatrixScale(this.matrixWorld),g1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ac.multiplyScalar(-oc.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;_f(vf.set(-.5,-.5,0),oc,a,ac,s,r),_f(ql.set(.5,-.5,0),oc,a,ac,s,r),_f(yf.set(.5,.5,0),oc,a,ac,s,r),tM.set(0,0),Xg.set(1,0),nM.set(1,1);let o=e.ray.intersectTriangle(vf,ql,yf,!1,Vl);if(o===null&&(_f(ql.set(-.5,.5,0),oc,a,ac,s,r),Xg.set(0,1),o=e.ray.intersectTriangle(vf,yf,ql,!1,Vl),o===null))return;let c=e.ray.origin.distanceTo(Vl);c<e.near||c>e.far||t.push({distance:c,point:Vl.clone(),uv:ra.getInterpolation(Vl,vf,ql,yf,tM,Xg,nM,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _f(n,e,t,i,s,r){cc.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wl.x=r*cc.x-s*cc.y,Wl.y=s*cc.x+r*cc.y):Wl.copy(cc),n.copy(e),n.x+=Wl.x,n.y+=Wl.y,n.applyMatrix4(g1)}var lr=new L,jg=new L,Mf=new L,wf=new L,Fs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,t),lr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jg.copy(e).add(t).multiplyScalar(.5),Mf.copy(t).sub(e).normalize(),wf.copy(this.origin).sub(jg);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mf),o=wf.dot(this.direction),c=-wf.dot(Mf),l=wf.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*c-o,h=a*o-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jg).addScaledVector(Mf,h),d}intersectSphere(e,t){if(e.radius<0)return null;lr.subVectors(e.center,this.origin);let i=lr.dot(this.direction),s=lr.dot(lr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,v=i.y-a.y,S=i.z-a.z,_=Math.abs(c),M=Math.abs(l),y=Math.abs(u),b,w,P,R,F,D,I,O,z,B,H,$;if(_>=M&&_>=y?(P=c,D=f,z=p,$=g,c>=0?(b=l,w=u,R=h,F=d,I=x,O=m,B=v,H=S):(b=u,w=l,R=d,F=h,I=m,O=x,B=S,H=v)):M>=y?(P=l,D=h,z=x,$=v,l>=0?(b=u,w=c,R=d,F=f,I=m,O=p,B=S,H=g):(b=c,w=u,R=f,F=d,I=p,O=m,B=g,H=S)):(P=u,D=d,z=m,$=S,u>=0?(b=c,w=l,R=f,F=h,I=p,O=x,B=g,H=v):(b=l,w=c,R=h,F=f,I=x,O=p,B=v,H=g)),P===0)return null;let q=b/P,Q=w/P,ge=1/P,ae=R-q*D,Te=F-Q*D,j=I-q*z,he=O-Q*z,fe=B-q*$,Pe=H-Q*$,de=fe*he-Pe*j,Ke=ae*Pe-Te*fe,nn=j*Te-he*ae;if(s){if(de<0||Ke<0||nn<0)return null}else if((de<0||Ke<0||nn<0)&&(de>0||Ke>0||nn>0))return null;let ke=de+Ke+nn;if(ke===0)return null;let gt=ge*(de*D+Ke*z+nn*$);return(ke>0?gt<0:gt>0)?null:this.at(gt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=v0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},iM=new Ie,Ba=new Fs,Sf=new Dt,sM=new L,Ef=new L,Tf=new L,Af=new L,rM=new L,aM=new L,oM=new L,Rf=new ve,Cf=new ve,Pf=new ve,Kg=new We,If=new We,cM=new L,Lf=new L,et=class extends Wt{constructor(e=new dt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){If.setScalar(0);for(let l=0,u=a.length;l<u;l++){let f=c[l];f!==0&&(Kg.fromBufferAttribute(a[l],t),o?If.addScaledVector(Kg,f):If.addScaledVector(Kg.sub(i),f))}i.add(If)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sf.copy(i.boundingSphere),Sf.applyMatrix4(r),Ba.copy(e.ray).recast(e.near),!(Sf.containsPoint(Ba.origin)===!1&&(Ba.intersectSphere(Sf,sM)===null||Ba.origin.distanceToSquared(sM)>(e.far-e.near)**2))&&(iM.copy(r).invert(),Ba.copy(e.ray).applyMatrix4(iM),!(i.boundingBox!==null&&Ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ba)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,M=S;_<M;_+=3){let y=o.getX(_),b=o.getX(_+1),w=o.getX(_+2);s=Df(this,g,e,i,l,u,f,y,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=Df(this,a,e,i,l,u,f,v,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,M=S;_<M;_+=3){let y=_,b=_+1,w=_+2;s=Df(this,g,e,i,l,u,f,y,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,S=m+1,_=m+2;s=Df(this,a,e,i,l,u,f,v,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wA(n,e,t,i,s,r,a,o){let c;if(e.side===fn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===hi,o),c===null)return null;Lf.copy(o),Lf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Lf);return l<t.near||l>t.far?null:{distance:l,point:Lf.clone(),object:n}}function Df(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Ef),n.getVertexAttribute("position",c,Tf),n.getVertexAttribute("position",l,Af);let u=wA(n,e,t,i,Ef,Tf,Af,cM);if(u){let f=new L;ra.getBarycoord(cM,Ef,Tf,Af,f),s&&(n.getVertexAttribute("uv",o,Rf),n.getVertexAttribute("uv",c,Cf),n.getVertexAttribute("uv",l,Pf),u.uv=new ve().addScaledVector(Rf,f.x).addScaledVector(Cf,f.y).addScaledVector(Pf,f.z)),r&&(n.getVertexAttribute("uv1",o,Rf),n.getVertexAttribute("uv1",c,Cf),n.getVertexAttribute("uv1",l,Pf),u.uv1=new ve().addScaledVector(Rf,f.x).addScaledVector(Cf,f.y).addScaledVector(Pf,f.z)),a&&(n.getVertexAttribute("normal",o,rM),n.getVertexAttribute("normal",c,aM),n.getVertexAttribute("normal",l,oM),u.normal=new L().addScaledVector(rM,f.x).addScaledVector(aM,f.y).addScaledVector(oM,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new L,materialIndex:0};ra.getNormal(Ef,Tf,Af,h.normal),u.face=h,u.barycoord=f}return u}var Xl=new We,lM=new We,uM=new We,hM=new We,jl=new We,Nf=new L,Yg=new Dt,fM=new Ie,Jg=new Fs,qa=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=t0,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Nf),this.boundingBox.expandByPoint(Nf)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Nf),this.boundingSphere.expandByPoint(Nf)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yg.copy(this.boundingSphere),Yg.applyMatrix4(s),e.ray.intersectsSphere(Yg)!==!1&&(fM.copy(s).invert(),Jg.copy(e.ray).applyMatrix4(fM),!(this.boundingBox!==null&&Jg.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jg)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(jl.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,jl),i.x=jl.x,i.y=jl.y,i.z=jl.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===t0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t1?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;lM.fromBufferAttribute(s.attributes.skinIndex,e),uM.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xl.copy(t),t.set(0,0,0,0)):(Xl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=uM.getComponent(r);if(a!==0){let o=lM.getComponent(r);hM.copy(Xl).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(hM,a)}}return t.isVector4&&(t.w=Xl.w),t.applyMatrix4(this.bindMatrixInverse)}},oa=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends Gt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=ft,u=ft,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dM=new Ie,SA=new Ie,Xa=class n{constructor(e=[],t=[]){this.uuid=zs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ie;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:SA;dM.multiplyMatrices(o,t[r]),dM.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ki(t,e,e,En,Sn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new oa),this.bones.push(a),this.boneInverses.push(new Ie().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Yi=class extends Qe{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lc=new Ie,pM=new Ie,Ff=[],mM=new Zt,EA=new Ie,Kl=new et,Yl=new Dt,ja=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,EA)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lc),mM.copy(e.boundingBox).applyMatrix4(lc),this.boundingBox.union(mM)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lc),Yl.copy(e.boundingSphere).applyMatrix4(lc),this.boundingSphere.union(Yl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kl.geometry=this.geometry,Kl.material=this.material,Kl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yl.copy(this.boundingSphere),Yl.applyMatrix4(i),e.ray.intersectsSphere(Yl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lc),pM.multiplyMatrices(i,lc),Kl.matrixWorld=pM,Kl.raycast(e,Ff);for(let a=0,o=Ff.length;a<o;a++){let c=Ff[a];c.instanceId=r,c.object=this,t.push(c)}Ff.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,_d,Sn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},za=new Dt,TA=new ve(.5,.5),Uf=new L,Us=class{constructor(e=new In,t=new In,i=new In,s=new In,r=new In,a=new In){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-a,d-u,g-p,M-v).normalize(),s[1].setComponents(l+a,d+u,g+p,M+v).normalize(),s[2].setComponents(l+o,d+f,g+x,M+S).normalize(),s[3].setComponents(l-o,d-f,g-x,M-S).normalize(),i)s[4].setComponents(c,h,m,_).normalize(),s[5].setComponents(l-c,d-h,g-m,M-_).normalize();else if(s[4].setComponents(l-c,d-h,g-m,M-_).normalize(),t===Xi)s[5].setComponents(l+c,d+h,g+m,M+_).normalize();else if(t===xc)s[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),za.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),za.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(za)}intersectsSprite(e){za.center.set(0,0,0);let t=TA.distanceTo(e.center);return za.radius=.7071067811865476+t,za.applyMatrix4(e.matrixWorld),this.intersectsSphere(za)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Uf.x=s.normal.x>0?e.max.x:e.min.x,Uf.y=s.normal.y>0?e.max.y:e.min.y,Uf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gM=new Ie,id=class n{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gM.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Us),i[s].setFromProjectionMatrix(gM,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Tc=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sd=new L,rd=new L,bM=new Ie,Jl=new Fs,kf=new Dt,$g=new L,xM=new L,Ka=class extends Wt{constructor(e=new dt,t=new Tc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)sd.fromBufferAttribute(t,s-1),rd.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=sd.distanceTo(rd);e.setAttribute("lineDistance",new lt(i,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kf.copy(i.boundingSphere),kf.applyMatrix4(s),kf.radius+=r,e.ray.intersectsSphere(kf)===!1)return;bM.copy(s).invert(),Jl.copy(e.ray).applyMatrix4(bM);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=u.getX(x),v=u.getX(x+1),S=Of(this,e,Jl,c,g,v,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Of(this,e,Jl,c,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=Of(this,e,Jl,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Of(this,e,Jl,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Of(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(sd.fromBufferAttribute(o,s),rd.fromBufferAttribute(o,r),t.distanceSqToSegment(sd,rd,$g,xM)>i)return;$g.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo($g);if(!(l<e.near||l>e.far))return{distance:l,point:xM.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var vM=new L,yM=new L,ru=class extends Ka{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)vM.fromBufferAttribute(t,s),yM.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vM.distanceTo(yM);e.setAttribute("lineDistance",new lt(i,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},au=class extends Ka{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ac=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_M=new Ie,a0=new Fs,Bf=new Dt,zf=new L,Ji=class extends Wt{constructor(e=new dt,t=new Ac){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bf.copy(i.boundingSphere),Bf.applyMatrix4(s),Bf.radius+=r,e.ray.intersectsSphere(Bf)===!1)return;_M.copy(s).invert(),a0.copy(e.ray).applyMatrix4(_M);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let m=l.getX(p);zf.fromBufferAttribute(f,m),MM(zf,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)zf.fromBufferAttribute(f,p),MM(zf,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function MM(n,e,t,i,s,r,a){let o=a0.distanceSqToPoint(n);if(o<t){let c=new L;a0.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ou=class extends Gt{constructor(e=[],t=wr,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pr=class extends Gt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mr=class extends Gt{constructor(e,t,i=xs,s,r,a,o=ft,c=ft,l,u=Ls,f=1){if(u!==Ls&&u!==Bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _c(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cu=class extends mr{constructor(e,t=xs,i=wr,s,r,a=ft,o=ft,c,l=Ls){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lu=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class n extends dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function p(x,m,g,v,S,_,M,y,b,w,P){let R=_/b,F=M/w,D=_/2,I=M/2,O=y/2,z=b+1,B=w+1,H=0,$=0,q=new L;for(let Q=0;Q<B;Q++){let ge=Q*F-I;for(let ae=0;ae<z;ae++){let Te=ae*R-D;q[x]=Te*v,q[m]=ge*S,q[g]=O,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=y>0?1:-1,u.push(q.x,q.y,q.z),f.push(ae/b),f.push(1-Q/w),H+=1}}for(let Q=0;Q<w;Q++)for(let ge=0;ge<b;ge++){let ae=h+ge+z*Q,Te=h+ge+z*(Q+1),j=h+(ge+1)+z*(Q+1),he=h+(ge+1)+z*Q;c.push(ae,Te,he),c.push(Te,j,he),$+=6}o.addGroup(d,$,P),d+=$,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rc=class n extends dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,u=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=i+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cc=class n extends dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function v(){let _=new L,M=new L,y=0,b=(t-e)/i;for(let w=0;w<=r;w++){let P=[],R=w/r,F=R*(t-e)+e;for(let D=0;D<=s;D++){let I=D/s,O=I*c+o,z=Math.sin(O),B=Math.cos(O);M.x=F*z,M.y=-R*i+m,M.z=F*B,f.push(M.x,M.y,M.z),_.set(z,b,B).normalize(),h.push(_.x,_.y,_.z),d.push(I,1-R),P.push(p++)}x.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let R=x[P][w],F=x[P+1][w],D=x[P+1][w+1],I=x[P][w+1];(e>0||P!==0)&&(u.push(R,F,I),y+=3),(t>0||P!==r-1)&&(u.push(F,D,I),y+=3)}l.addGroup(g,y,0),g+=y}function S(_){let M=p,y=new ve,b=new L,w=0,P=_===!0?e:t,R=_===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*R,0),h.push(0,R,0),d.push(.5,.5),p++;let F=p;for(let D=0;D<=s;D++){let O=D/s*c+o,z=Math.cos(O),B=Math.sin(O);b.x=P*B,b.y=m*R,b.z=P*z,f.push(b.x,b.y,b.z),h.push(0,R,0),y.x=z*.5+.5,y.y=B*.5*R+.5,d.push(y.x,y.y),p++}for(let D=0;D<s;D++){let I=M+D,O=F+D;_===!0?u.push(O,O+1,I):u.push(O+1,O,I),w+=3}l.addGroup(g,w,_===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pc=class n extends dt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,f=new L,h=new ve,d=new L,p=new L,x=new L,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let S=i+v*u*s,_=Math.sin(S),M=Math.cos(S);for(let y=0;y<=e.length-1;y++){f.x=e[y].x*_,f.y=e[y].y,f.z=e[y].x*M,a.push(f.x,f.y,f.z),h.x=v/t,h.y=y/(e.length-1),o.push(h.x,h.y);let b=c[3*y+0]*_,w=c[3*y+1],P=c[3*y+0]*M;l.push(b,w,P)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let _=S+v*e.length,M=_,y=_+e.length,b=_+e.length+1,w=_+1;r.push(M,y,w),r.push(b,w,y)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var li=class n extends dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*h-a;for(let S=0;S<l;S++){let _=S*f-r;p.push(_,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let S=v+l*g,_=v+l*(g+1),M=v+1+l*(g+1),y=v+1+l*g;d.push(S,_,y),d.push(_,M,y)}this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},uu=class n extends dt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new L,p=new ve;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,S=v,_=v+i+1,M=v+i+2,y=v+1;o.push(S,_,y),o.push(_,M,y)}}this.setIndex(o),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ya=class n extends dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new L,h=new L,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],S=g/i,_=a+S*o,M=e*Math.cos(_),y=Math.sqrt(e*e-M*M),b=0;g===0&&a===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let P=w/t,R=s+P*r;f.x=-y*Math.cos(R),f.y=M,f.z=y*Math.sin(R),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(P+b,1-S),v.push(l++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let S=u[g][v+1],_=u[g][v],M=u[g+1][v],y=u[g+1][v+1];(g!==0||a>0)&&d.push(S,_,y),(g!==i-1||c<Math.PI)&&d.push(_,M,y)}this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hu=class n extends dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new L,d=new L,p=new L;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,_=(s+1)*x+m;c.push(g,v,_),c.push(v,S,_)}this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function io(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(wM(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wM(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=io(n[t]);for(let s in i)e[s]=i[s]}return e}function wM(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function AA(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function H0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var sp={clone:io,merge:Hn},RA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RA,this.fragmentShader=CA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=AA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(s.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ad=class extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tp,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jn=class extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var od=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cd=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ia(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $l(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function PA(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function SM(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function IA(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ld=class extends ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:i0,endingEnd:i0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case s0:r=e,o=2*t-i;break;case r0:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case s0:a=e,c=2*i-t;break;case r0:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let M=0;M!==o;++M)r[M]=g*a[u+M]+v*a[l+M]+S*a[c+M]+_*a[f+M];return r}},ud=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},hd=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fd=class extends ks{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*h+p*2,v=f[g],S=f[g+1],_=e*h+p*2,M=u[_],y=u[_+1],b=DA(i,t,v,M,s);r[p]=b1(b,x,S,y,m)}return r}};function b1(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function LA(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function DA(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=b1(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=LA(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ui=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),$l(e.settings)&&(i.settings={inTangents:ia(e.settings.inTangents,Array),outTangents:ia(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case qf:t=this.InterpolantFactoryMethodSmooth;break;case n0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ce("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return qf;case this.InterpolantFactoryMethodBezier:return n0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;$l(this.settings)&&(EM(this.settings.inTangents,e),EM(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;$l(this.settings)&&(TM(this.settings.inTangents,e),TM(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Fe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&WT(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qf,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,$l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function EM(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function TM(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Ga;var gr=class extends ui{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Ha;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};fu.prototype.ValueTypeName="color";var br=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};br.prototype.ValueTypeName="number";var dd=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},xr=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new dd(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends ui{constructor(e,t,i){super(e,t,i)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=Ha;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};ca.prototype.ValueTypeName="vector";var du=class{constructor(e="",t=-1,i=[],s=n1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=zs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(FA(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(ui.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=PA(c);c=SM(c,1,u),l=SM(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new br(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function NA(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return br;case"vector":case"vector2":case"vector3":case"vector4":return ca;case"color":return fu;case"quaternion":return xr;case"bool":case"boolean":return gr;case"string":return vr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function FA(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=NA(n.type);if(n.times===void 0){let i=[],s=[];IA(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),$l(n.settings)&&(t.settings={inTangents:ia(n.settings.inTangents,Float32Array),outTangents:ia(n.settings.outTangents,Float32Array)}),t}var Ps={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(AM(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!AM(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function AM(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pd=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},x1=new pd,Os=class{constructor(e){this.manager=e!==void 0?e:x1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur={},o0=class extends Error{constructor(e,t){super(e),this.response=t}},Ic=class extends Os{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ps.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ur[e]!==void 0){ur[e].push({onLoad:t,onProgress:i,onError:s});return}ur[e]=[],ur[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ur[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){f.read().then(({done:S,value:_})=>{if(S)g.close();else{x+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let y=0,b=u.length;y<b;y++){let w=u[y];w.onProgress&&w.onProgress(M)}g.enqueue(_),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new o0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ps.add(`file:${e}`,l);let u=ur[e];delete ur[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=ur[e];if(u===void 0)throw this.manager.itemError(e),l;delete ur[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var uc=new WeakMap,md=class extends Os{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ps.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=uc.get(a);f===void 0&&(f=[],uc.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=vc("img");function c(){u(),t&&t(this);let f=uc.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}uc.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Ps.remove(`image:${e}`);let h=uc.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}uc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ps.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var pu=class extends Os{constructor(e){super(e)}load(e,t,i,s){let r=new Gt,a=new md(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ja=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$a=class extends Ja{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zg=new Ie,RM=new L,CM=new L,Lc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;RM.setFromMatrixPosition(e.matrixWorld),t.position.copy(RM),CM.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(CM),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Zg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Zg,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===xc||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Zg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hf=new L,Gf=new an,Cs=new L,mu=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hf,Gf,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hf,Gf,Cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Hf,Gf,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hf,Gf,Cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},na=new L,PM=new ve,IM=new ve,$t=class extends mu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){na.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(na.x,na.y).multiplyScalar(-e/na.z),na.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(na.x,na.y).multiplyScalar(-e/na.z)}getViewSize(e,t){return this.getViewBounds(e,PM,IM),t.subVectors(IM,PM)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},c0=class extends Lc{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Va*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gu=class extends Ja{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new c0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},l0=class extends Lc{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},bu=class extends Ja{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new l0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends mu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},u0=class extends Lc{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new u0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Dc=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qg=new WeakMap,xu=class extends Os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ps.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Qg.has(a)===!0?(s&&s(Qg.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ps.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Qg.set(c,l),Ps.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ps.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hc=-90,fc=1,Nc=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(hc,fc,e,t);s.layers=this.layers,this.add(s);let r=new $t(hc,fc,e,t);r.layers=this.layers,this.add(r);let a=new $t(hc,fc,e,t);a.layers=this.layers,this.add(a);let o=new $t(hc,fc,e,t);o.layers=this.layers,this.add(o);let c=new $t(hc,fc,e,t);c.layers=this.layers,this.add(c);let l=new $t(hc,fc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},gd=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var G0="\\[\\]\\.:\\/",UA=new RegExp("["+G0+"]","g"),V0="[^"+G0+"]",kA="[^"+G0.replace("\\.","")+"]",OA=/((?:WC+[\/:])*)/.source.replace("WC",V0),BA=/(WCOD+)?/.source.replace("WCOD",kA),zA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",V0),HA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",V0),GA=new RegExp("^"+OA+BA+zA+HA+"$"),VA=["material","materials","bones","map"],Vf=["__proto__","constructor","prototype"],h0=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(UA,"")}static parseTrackName(e){let t=GA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);VA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vf.includes(i)||Vf.includes(t.objectIndex)||Vf.includes(s)||Vf.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=h0;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lN=new Float32Array(1);var LM=new Ie,_r=class{constructor(e,t,i=0,s=1/0){this.ray=new Fs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return LM.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(LM),this}intersectObject(e,t=!0,i=[]){return f0(e,this,i,t),i.sort(DM),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)f0(e[s],this,i,t);return i.sort(DM),i}};function DM(n,e){return n.distance-e.distance}function f0(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)f0(r[a],e,t,!0)}}var d0=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var NM=new L,Wf=new L,dc=new L,pc=new L,e0=new L,WA=new L,qA=new L,Fc=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){NM.subVectors(e,this.start),Wf.subVectors(this.end,this.start);let i=Wf.dot(Wf);if(i===0)return 0;let r=Wf.dot(NM)/i;return t&&(r=qe(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=WA,i=qA){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;dc.subVectors(l,o),pc.subVectors(u,c),e0.subVectors(o,c);let f=dc.dot(dc),h=pc.dot(pc),d=pc.dot(e0);if(f<=s&&h<=s)return t.copy(o),i.copy(c),t.distanceToSquared(i);if(f<=s)r=0,a=d/h,a=qe(a,0,1);else{let p=dc.dot(e0);if(h<=s)a=0,r=qe(-p/f,0,1);else{let x=dc.dot(pc),m=f*h-x*x;m!==0?r=qe((x*d-p*h)/m,0,1):r=0,a=(x*r+d)/h,a<0?(a=0,r=qe(-p/f,0,1)):a>1&&(a=1,r=qe((x-p)/f,0,1))}}return t.copy(o).addScaledVector(dc,r),i.copy(c).addScaledVector(pc,a),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var hr=XA();function XA(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function jA(n){Math.abs(n)>65504&&Ce("DataUtils.toHalfFloat(): Value out of range."),n=qe(n,-65504,65504),hr.floatView[0]=n;let e=hr.uint32View[0],t=e>>23&511;return hr.baseTable[t]+((e&8388607)>>hr.shiftTable[t])}function KA(n){let e=n>>10;return hr.uint32View[0]=hr.mantissaTable[hr.offsetTable[e]+(n&1023)]+hr.exponentTable[e],hr.floatView[0]}var Za=class{static toHalfFloat(e){return jA(e)}static fromHalfFloat(e){return KA(e)}};function W0(n,e,t,i){let s=YA(i);switch(t){case I0:return n*e;case _d:return n*e/s.components*s.byteLength;case Md:return n*e/s.components*s.byteLength;case ha:return n*e*2/s.components*s.byteLength;case wd:return n*e*2/s.components*s.byteLength;case L0:return n*e*3/s.components*s.byteLength;case En:return n*e*4/s.components*s.byteLength;case Sd:return n*e*4/s.components*s.byteLength;case Su:case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tu:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Td:case Rd:return Math.max(n,16)*Math.max(e,8)/4;case Ed:case Ad:return Math.max(n,8)*Math.max(e,8)/2;case Cd:case Pd:case Ld:case Dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Id:case Ru:case Nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Od:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yd:case Jd:case $d:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zd:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cu:case ep:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YA(n){switch(n){case di:case A0:return{byteLength:1,components:1};case zc:case R0:case cn:return{byteLength:2,components:1};case vd:case yd:return{byteLength:2,components:4};case xs:case xd:case Sn:return{byteLength:4,components:1};case C0:case P0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function z1(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $A(n){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let f=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var ZA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QA=`#ifdef USE_ALPHAHASH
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
#endif`,e2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s2=`#ifdef USE_AOMAP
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
#endif`,r2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a2=`#ifdef USE_BATCHING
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
#endif`,o2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h2=`#ifdef USE_IRIDESCENCE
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
#endif`,f2=`#ifdef USE_BUMPMAP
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
#endif`,d2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_2=`#define PI 3.141592653589793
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
} // validated`,M2=`vec3 transformedNormal = objectNormal;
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
#endif`,w2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A2="gl_FragColor = linearToOutputTexel( gl_FragColor );",R2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C2=`#ifdef USE_ENVMAP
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
#endif`,P2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,I2=`#ifdef USE_ENVMAP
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
#endif`,L2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D2=`#ifdef USE_ENVMAP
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
#endif`,N2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O2=`#ifdef USE_GRADIENTMAP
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
}`,B2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V2=`#ifdef USE_ANISOTROPY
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
#endif`,W2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K2=`PhysicalMaterial material;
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
#endif`,Y2=`uniform sampler2D dfgLUT;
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
}`,J2=`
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
#endif`,$2=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oR=`#if defined( USE_POINTS_UV )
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
#endif`,cR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hR=`#if defined( USE_MORPHCOLORS )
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
#endif`,fR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dR=`#ifdef USE_MORPHTARGETS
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
#endif`,pR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yR=`#ifdef USE_NORMALMAP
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
#endif`,_R=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ER=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,AR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,UR=`float getShadowMask() {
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
}`,kR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OR=`#ifdef USE_SKINNING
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
#endif`,BR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zR=`#ifdef USE_SKINNING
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
#endif`,HR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qR=`#ifdef USE_TRANSMISSION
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
#endif`,XR=`#ifdef USE_TRANSMISSION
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
#endif`,jR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$R=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZR=`uniform sampler2D t2D;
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
}`,QR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e3=`uniform float backgroundBlurriness;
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
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i3=`#include <common>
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
}`,s3=`#if DEPTH_PACKING == 3200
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
}`,r3=`#define DISTANCE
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
}`,a3=`#define DISTANCE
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
}`,o3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l3=`uniform float scale;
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
}`,u3=`uniform vec3 diffuse;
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
}`,h3=`#include <common>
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
}`,f3=`uniform vec3 diffuse;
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
}`,d3=`#define LAMBERT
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
}`,p3=`#define LAMBERT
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
}`,m3=`#define MATCAP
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
}`,g3=`#define MATCAP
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
}`,b3=`#define NORMAL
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
}`,x3=`#define NORMAL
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
}`,v3=`#define PHONG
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
}`,y3=`#define PHONG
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
}`,_3=`#define STANDARD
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
}`,M3=`#define STANDARD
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
}`,w3=`#define TOON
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
}`,S3=`#define TOON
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
}`,E3=`uniform float size;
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
}`,T3=`uniform vec3 diffuse;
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
}`,A3=`#include <common>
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
}`,R3=`uniform vec3 color;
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
}`,C3=`uniform float rotation;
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
}`,P3=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:ZA,alphahash_pars_fragment:QA,alphamap_fragment:e2,alphamap_pars_fragment:t2,alphatest_fragment:n2,alphatest_pars_fragment:i2,aomap_fragment:s2,aomap_pars_fragment:r2,batching_pars_vertex:a2,batching_vertex:o2,begin_vertex:c2,beginnormal_vertex:l2,bsdfs:u2,iridescence_fragment:h2,bumpmap_pars_fragment:f2,clipping_planes_fragment:d2,clipping_planes_pars_fragment:p2,clipping_planes_pars_vertex:m2,clipping_planes_vertex:g2,color_fragment:b2,color_pars_fragment:x2,color_pars_vertex:v2,color_vertex:y2,common:_2,defaultnormal_vertex:M2,displacementmap_pars_vertex:w2,displacementmap_vertex:S2,emissivemap_fragment:E2,emissivemap_pars_fragment:T2,colorspace_fragment:A2,colorspace_pars_fragment:R2,envmap_fragment:C2,envmap_common_pars_fragment:P2,envmap_pars_fragment:I2,envmap_pars_vertex:L2,envmap_physical_pars_fragment:V2,envmap_vertex:D2,fog_vertex:N2,fog_pars_vertex:F2,fog_fragment:U2,fog_pars_fragment:k2,gradientmap_pars_fragment:O2,lightmap_pars_fragment:B2,lights_lambert_fragment:z2,lights_lambert_pars_fragment:H2,lights_pars_begin:G2,lights_toon_fragment:W2,lights_toon_pars_fragment:q2,lights_phong_fragment:X2,lights_phong_pars_fragment:j2,lights_physical_fragment:K2,lights_physical_pars_fragment:Y2,lights_fragment_begin:J2,lights_fragment_maps:$2,lights_fragment_end:Z2,lightprobes_pars_fragment:Q2,logdepthbuf_fragment:eR,logdepthbuf_pars_fragment:tR,logdepthbuf_pars_vertex:nR,logdepthbuf_vertex:iR,map_fragment:sR,map_pars_fragment:rR,map_particle_fragment:aR,map_particle_pars_fragment:oR,metalnessmap_fragment:cR,metalnessmap_pars_fragment:lR,morphinstance_vertex:uR,morphcolor_vertex:hR,morphnormal_vertex:fR,morphtarget_pars_vertex:dR,morphtarget_vertex:pR,normal_fragment_begin:mR,normal_fragment_maps:gR,normal_pars_fragment:bR,normal_pars_vertex:xR,normal_vertex:vR,normalmap_pars_fragment:yR,clearcoat_normal_fragment_begin:_R,clearcoat_normal_fragment_maps:MR,clearcoat_pars_fragment:wR,iridescence_pars_fragment:SR,opaque_fragment:ER,packing:TR,premultiplied_alpha_fragment:AR,project_vertex:RR,dithering_fragment:CR,dithering_pars_fragment:PR,roughnessmap_fragment:IR,roughnessmap_pars_fragment:LR,shadowmap_pars_fragment:DR,shadowmap_pars_vertex:NR,shadowmap_vertex:FR,shadowmask_pars_fragment:UR,skinbase_vertex:kR,skinning_pars_vertex:OR,skinning_vertex:BR,skinnormal_vertex:zR,specularmap_fragment:HR,specularmap_pars_fragment:GR,tonemapping_fragment:VR,tonemapping_pars_fragment:WR,transmission_fragment:qR,transmission_pars_fragment:XR,uv_pars_fragment:jR,uv_pars_vertex:KR,uv_vertex:YR,worldpos_vertex:JR,background_vert:$R,background_frag:ZR,backgroundCube_vert:QR,backgroundCube_frag:e3,cube_vert:t3,cube_frag:n3,depth_vert:i3,depth_frag:s3,distance_vert:r3,distance_frag:a3,equirect_vert:o3,equirect_frag:c3,linedashed_vert:l3,linedashed_frag:u3,meshbasic_vert:h3,meshbasic_frag:f3,meshlambert_vert:d3,meshlambert_frag:p3,meshmatcap_vert:m3,meshmatcap_frag:g3,meshnormal_vert:b3,meshnormal_frag:x3,meshphong_vert:v3,meshphong_frag:y3,meshphysical_vert:_3,meshphysical_frag:M3,meshtoon_vert:w3,meshtoon_frag:S3,points_vert:E3,points_frag:T3,shadow_vert:A3,shadow_frag:R3,sprite_vert:C3,sprite_frag:P3},Uu=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ou(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:eo});r.uniforms.tEquirect.value=t;let a=new et(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=Ct),new Nc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},op=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Nc(1,10,null),this._boxMesh=new et(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===wr||e.mapping===ua?(this._cubemapMaterial===null&&(this._cubemapMaterial=y1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cp(n,e,t){return new Uu(n,{minFilter:$i,generateMipmaps:e,type:cn,colorSpace:Kn,depthBuffer:t})}function Wc(n,e,t){return new yt({name:n,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:fn,blending:eo,depthTest:!1,depthWrite:!1})}function v1(n){return Wc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function y1(n){return Wc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var I3=256,_1=256,L3=512,j0=class{constructor(e){this._cubeMapGenerator=new op(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Du(6/r),16),I3),o=Math.min(2*a,_1),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=cp(a,!1,!1),i.texture.minFilter=Ct);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=D3());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wr||e.mapping===ua?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Du(s),_1),L3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function D3(){return Wc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Zi={basic:{uniforms:Hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Hn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Hn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new me(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Hn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Hn([ye.points,ye.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Hn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Hn([ye.common,ye.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Hn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Hn([ye.sprite,ye.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Hn([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Hn([ye.lights,ye.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Zi.physical={uniforms:Hn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var rp={r:0,b:0,g:0},N3=new Ie,H1=new Xe;H1.set(-1,0,0,0,1,0,0,0,1);function F3(n,e,t,i,s,r){let a=new me(0),o=s===!0?0:1,c,l,u=null,f=0,h=null,d=new WeakMap,p=null;function x(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let b=y.mapping;(b===wr||b===ua||b===_u||b===Mu)&&M.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(M):y=e.get(y)}return y}function m(M){let y=M.background,b=d.get(M);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(M,b));let w=M.backgroundBlurriness;if(b.texture!==y||b.version!==y.pmremVersion||b.blurriness!==w){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new j0(n)),b.renderTarget=p.fromTexture(y,w,b.renderTarget),b.texture!==y&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),y.addEventListener("dispose",b.onTextureDispose),b.texture=y),b.version=y.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function g(M){let y=!1,b=x(M);b===null?S(a,o):b&&b.isColor&&(S(b,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,y){let b=x(y);b&&b.isCubeTexture?(l===void 0&&(l=new et(new Ti(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:io(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(N3.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(H1),l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==pt,(u!==b||f!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new et(new li(2,2),new yt({name:"BackgroundMaterial",uniforms:io(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function S(M,y){M.getRGB(rp,H0(n)),t.buffers.color.setClear(rp.r,rp.g,rp.b,y,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,S(a,o)},render:g,addToRenderList:v,dispose:_}}function U3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,D,I,O,z){let B=!1,H=f(F,O,I,D);r!==H&&(r=H,l(r.object)),B=d(F,O,I,z),B&&p(F,O,I,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(F,D,I,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function f(F,D,I,O){let z=O.wireframe===!0,B=i[D.id];B===void 0&&(B={},i[D.id]=B);let H=F.isInstancedMesh===!0?F.id:0,$=B[H];$===void 0&&($={},B[H]=$);let q=$[I.id];q===void 0&&(q={},$[I.id]=q);let Q=q[z];return Q===void 0&&(Q=h(c()),q[z]=Q),Q}function h(F){let D=[],I=[],O=[];for(let z=0;z<t;z++)D[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:F,attributes:{},index:null}}function d(F,D,I,O){let z=r.attributes,B=D.attributes,H=0,$=I.getAttributes();for(let q in $)if($[q].location>=0){let ge=z[q],ae=B[q];if(ae===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ae=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ae=F.instanceColor)),ge===void 0||ge.attribute!==ae||ae&&ge.data!==ae.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function p(F,D,I,O){let z={},B=D.attributes,H=0,$=I.getAttributes();for(let q in $)if($[q].location>=0){let ge=B[q];ge===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor));let ae={};ae.attribute=ge,ge&&ge.data&&(ae.data=ge.data),z[q]=ae,H++}r.attributes=z,r.attributesNum=H,r.index=O}function x(){let F=r.newAttributes;for(let D=0,I=F.length;D<I;D++)F[D]=0}function m(F){g(F,0)}function g(F,D){let I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[F]=1,O[F]===0&&(n.enableVertexAttribArray(F),O[F]=1),z[F]!==D&&(n.vertexAttribDivisor(F,D),z[F]=D)}function v(){let F=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==F[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function S(F,D,I,O,z,B,H){H===!0?n.vertexAttribIPointer(F,D,I,z,B):n.vertexAttribPointer(F,D,I,O,z,B)}function _(F,D,I,O){x();let z=O.attributes,B=I.getAttributes(),H=D.defaultAttributeValues;for(let $ in B){let q=B[$];if(q.location>=0){let Q=z[$];if(Q===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let ge=Q.normalized,ae=Q.itemSize,Te=e.get(Q);if(Te===void 0)continue;let j=Te.buffer,he=Te.type,fe=Te.bytesPerElement,Pe=he===n.INT||he===n.UNSIGNED_INT||Q.gpuType===xd;if(Q.isInterleavedBufferAttribute){let de=Q.data,Ke=de.isInterleavedBuffer===!0?de.stride:de.itemSize,nn=Q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let ke=0;ke<q.locationSize;ke++)g(q.location+ke,de.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ke=0;ke<q.locationSize;ke++)m(q.location+ke);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ke=0;ke<q.locationSize;ke++)S(q.location+ke,ae/q.locationSize,he,ge,Ke*fe,(nn+ae/q.locationSize*ke)*fe,Pe)}else{if(Q.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)g(q.location+de,Q.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<q.locationSize;de++)m(q.location+de);n.bindBuffer(n.ARRAY_BUFFER,j);for(let de=0;de<q.locationSize;de++)S(q.location+de,ae/q.locationSize,he,ge,ae*fe,ae/q.locationSize*de*fe,Pe)}}else if(H!==void 0){let ge=H[$];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(q.location,ge);break;case 3:n.vertexAttrib3fv(q.location,ge);break;case 4:n.vertexAttrib4fv(q.location,ge);break;default:n.vertexAttrib1fv(q.location,ge)}}}}v()}function M(){P();for(let F in i){let D=i[F];for(let I in D){let O=D[I];for(let z in O){let B=O[z];for(let H in B)u(B[H].object),delete B[H];delete O[z]}}delete i[F]}}function y(F){if(i[F.id]===void 0)return;let D=i[F.id];for(let I in D){let O=D[I];for(let z in O){let B=O[z];for(let H in B)u(B[H].object),delete B[H];delete O[z]}}delete i[F.id]}function b(F){for(let D in i){let I=i[D];for(let O in I){let z=I[O];if(z[F.id]===void 0)continue;let B=z[F.id];for(let H in B)u(B[H].object),delete B[H];delete z[F.id]}}}function w(F){for(let D in i){let I=i[D],O=F.isInstancedMesh===!0?F.id:0,z=I[O];if(z!==void 0){for(let B in z){let H=z[B];for(let $ in H)u(H[$].object),delete H[$];delete z[B]}delete I[O],Object.keys(I).length===0&&delete i[D]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function k3(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O3(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==En&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==di&&b!==Sn&&!w&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ce("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:M,samples:y}}function B3(n){let e=this,t=null,i=0,s=!1,r=!1,a=new In,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,S=v*4,_=g.clippingState||null;c.value=_,_=u(p,h,S,d);for(let M=0;M!==S;++M)_[M]=t[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,_=d;S!==x;++S,_+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var M1=256,z3=3,H3=20,G1=256,V1=16,G3=3,V3=new L,W3=new me,Vc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new op(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=V3}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(W3));let m=new Nc(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(M1,Du(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===ua?this._setSize(e.image.length===0?M1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=cp(e,!1,!1),i=Math.log2(e)-z3;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cp(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q3(),this._integrationMaterial=X3());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/V1);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-G3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(G1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=j3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function q3(){return Wc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G1}u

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
	`)}function X3(){return Wc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V1}},`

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
	`)}function j3(){return Wc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H3}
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
	`)}function K3(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===_u||d===Mu)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Uu(p.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===_u||d===Mu,x=d===wr||d===ua;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Vc(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Vc(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===_u?h.mapping=wr:d===Mu&&(h.mapping=ua),h}function c(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Y3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ji("WebGLRenderer: "+i+" extension not supported."),s}}}function J3(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?Sc:wc,_=new S(Math.ceil(v/3)*6,1),M=_.array;if(x!==null){let b=x.array;g=x.version;for(let w=0,P=0;w<v;w+=3){let R=b[w+0],F=b[w+1],D=b[w+2];M[P++]=R,M[P++]=F,M[P++]=F,M[P++]=D,M[P++]=D,M[P++]=R}}else{g=m.version;for(let b=0,w=0;b<v;b+=3){let P=b+0,R=b+1,F=b+2;M[w++]=P,M[w++]=R,M[w++]=R,M[w++]=F,M[w++]=F,M[w++]=P}}_.version=g;let y=r.get(p);y&&e.remove(y),r.set(p,_)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function $3(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function l(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Z3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Q3(n,e,t){let i=new WeakMap,s=new We;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let P=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let _=o.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*M*4*f),b=new nu(y,_,M,f);b.type=Sn,b.needsUpdate=!0;let w=S*4;for(let R=0;R<f;R++){let F=m[R],D=g[R],I=v[R],O=_*M*4*R;for(let z=0;z<F.count;z++){let B=z*w;d===!0&&(s.fromBufferAttribute(F,z),y[O+B+0]=s.x,y[O+B+1]=s.y,y[O+B+2]=s.z,y[O+B+3]=0),p===!0&&(s.fromBufferAttribute(D,z),y[O+B+4]=s.x,y[O+B+5]=s.y,y[O+B+6]=s.z,y[O+B+7]=0),x===!0&&(s.fromBufferAttribute(I,z),y[O+B+8]=s.x,y[O+B+9]=s.y,y[O+B+10]=s.z,y[O+B+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:b,size:new ve(_,M)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function eC(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var tC={[y0]:"LINEAR_TONE_MAPPING",[_0]:"REINHARD_TONE_MAPPING",[M0]:"CINEON_TONE_MAPPING",[w0]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[E0]:"NEUTRAL_TONE_MAPPING",[S0]:"CUSTOM_TONE_MAPPING"};function nC(n,e,t,i,s,r){let a=new Vt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new dt;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));let f=new ad({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new et(u,f),d=new gs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,S=[],_=!1,M=performance.now();this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),c!==null&&c.setSize(y,b);for(let w=0;w<S.length;w++){let P=S[w];P.setSize&&P.setSize(y,b)}},this.setEffects=function(y){S=y,_=S.length>0&&S[0].isRenderPass===!0;let b=a.width,w=a.height;S.length>0&&o===null&&(o=new Vt(b,w,{type:cn,depthBuffer:!1,stencilBuffer:!1}),c=new Vt(b,w,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new mr(b,w),r===!0&&(l.format=Bs,l.type=no)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<S.length;R++){let F=S[R];F.setSize&&F.setSize(b,w),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(y,b){if(m||y.toneMapping===fi&&S.length===0)return!1;if(v=b,b!==null){let w=b.width,P=b.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return _===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=fi,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=g,m=!0;let b=performance.now(),w=(b-M)/1e3;M=b;let P=a,R=o;for(let F=0;F<S.length;F++){let D=S[F];D.enabled!==!1&&(D.render(y,R,P,w),D.needsSwap!==!1&&(P=R,R=R===o?c:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,f.defines={},Ze.getTransfer(p)===pt&&(f.defines.SRGB_TRANSFER="");let F=tC[x];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(v),y.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var W1=new Gt,q1=new mr(1,1),X1=new cu(1),j1=new nu,K1=new nd,Y1=new ou,w1=[],S1=[],E1=new Float32Array(16),T1=new Float32Array(9),A1=new Float32Array(4);function qc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=w1[s];if(r===void 0&&(r=new Float32Array(s),w1[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function up(n,e){let t=S1[e];t===void 0&&(t=new Int32Array(e),S1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function iC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function rC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function aC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function oC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;A1.set(i),n.uniformMatrix2fv(this.addr,!1,A1),pn(t,i)}}function cC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;T1.set(i),n.uniformMatrix3fv(this.addr,!1,T1),pn(t,i)}}function lC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;E1.set(i),n.uniformMatrix4fv(this.addr,!1,E1),pn(t,i)}}function uC(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function fC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function dC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function pC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function gC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function bC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function hp(n){return n.version===0&&(n.compareFunction=U0,n.needsUpdate=!0),n}function xC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hp(q1):r=W1,t.setTexture2D(e||r,s)}function vC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||K1,s)}function yC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hp(X1):r=Y1,t.setTextureCube(e||r,s)}function _C(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||j1,s)}function MC(n){switch(n){case 5126:return iC;case 35664:return sC;case 35665:return rC;case 35666:return aC;case 35674:return oC;case 35675:return cC;case 35676:return lC;case 5124:case 35670:return uC;case 35667:case 35671:return hC;case 35668:case 35672:return fC;case 35669:case 35673:return dC;case 5125:return pC;case 36294:return mC;case 36295:return gC;case 36296:return bC;case 35678:case 36198:case 36298:case 36306:case 35682:return xC;case 35679:case 36299:case 36307:return vC;case 35680:case 36300:case 36308:case 36293:return yC;case 36289:case 36303:case 36311:case 36292:return _C}}function wC(n,e){n.uniform1fv(this.addr,e)}function SC(n,e){let t=qc(e,this.size,2);n.uniform2fv(this.addr,t)}function EC(n,e){let t=qc(e,this.size,3);n.uniform3fv(this.addr,t)}function TC(n,e){let t=qc(e,this.size,4);n.uniform4fv(this.addr,t)}function AC(n,e){let t=qc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function RC(n,e){let t=qc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function CC(n,e){let t=qc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function PC(n,e){n.uniform1iv(this.addr,e)}function IC(n,e){n.uniform2iv(this.addr,e)}function LC(n,e){n.uniform3iv(this.addr,e)}function DC(n,e){n.uniform4iv(this.addr,e)}function NC(n,e){n.uniform1uiv(this.addr,e)}function FC(n,e){n.uniform2uiv(this.addr,e)}function UC(n,e){n.uniform3uiv(this.addr,e)}function kC(n,e){n.uniform4uiv(this.addr,e)}function OC(n,e,t){let i=this.cache,s=e.length,r=up(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hp(q1):a=W1;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function BC(n,e,t){let i=this.cache,s=e.length,r=up(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||K1,r[a])}function zC(n,e,t){let i=this.cache,s=e.length,r=up(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hp(X1):a=Y1;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function HC(n,e,t){let i=this.cache,s=e.length,r=up(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||j1,r[a])}function GC(n){switch(n){case 5126:return wC;case 35664:return SC;case 35665:return EC;case 35666:return TC;case 35674:return AC;case 35675:return RC;case 35676:return CC;case 5124:case 35670:return PC;case 35667:case 35671:return IC;case 35668:case 35672:return LC;case 35669:case 35673:return DC;case 5125:return NC;case 36294:return FC;case 36295:return UC;case 36296:return kC;case 35678:case 36198:case 36298:case 36306:case 35682:return OC;case 35679:case 36299:case 36307:return BC;case 35680:case 36300:case 36308:case 36293:return zC;case 36289:case 36303:case 36311:case 36292:return HC}}var K0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=MC(t.type)}},Y0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GC(t.type)}},J0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},q0=/(\w+)(\])?(\[|\.)?/g;function R1(n,e){n.seq.push(e),n.map[e.id]=e}function VC(n,e,t){let i=n.name,s=i.length;for(q0.lastIndex=0;;){let r=q0.exec(i),a=q0.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){R1(t,l===void 0?new K0(o,n,e):new Y0(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new J0(o),R1(t,f)),t=f}}}var Gc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);VC(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function C1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var WC=37297,qC=0;function XC(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var P1=new Xe;function jC(n){Ze._getMatrix(P1,Ze.workingColorSpace,n);let e=`mat3( ${P1.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case eu:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function I1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+XC(n.getShaderSource(e),o)}else return r}function KC(n,e){let t=jC(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var YC={[y0]:"Linear",[_0]:"Reinhard",[M0]:"Cineon",[w0]:"ACESFilmic",[yu]:"AgX",[E0]:"Neutral",[S0]:"Custom"};function JC(n,e){let t=YC[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ap=new L;function $C(){Ze.getLuminanceCoefficients(ap);let n=ap.x.toFixed(4),e=ap.y.toFixed(4),t=ap.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZC(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fu).join(`
`)}function QC(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eP(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Fu(n){return n!==""}function L1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function D1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tP=/^[ \t]*#include +<([\w\d./]+)>/gm;function $0(n){return n.replace(tP,nP)}function nP(n,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $0(t)}var iP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N1(n){return n.replace(iP,sP)}function sP(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var rP={[Qa]:"SHADOWMAP_TYPE_PCF",[Uc]:"SHADOWMAP_TYPE_VSM"};function aP(n){return rP[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oP={[ua]:"ENVMAP_MODE_REFRACTION"};function cP(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":oP[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lP={[v0]:"ENVMAP_BLENDING_MULTIPLY",[QM]:"ENVMAP_BLENDING_MIX",[e1]:"ENVMAP_BLENDING_ADD"};function uP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lP[n.combine]||"ENVMAP_BLENDING_NONE"}function hP(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=aP(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cP(t),f=uP(t),h=ZC(t),d=QC(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fu).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fu).join(`
`),m.length>0&&(m+=`
`)):(x=[F1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fu).join(`
`),m=[F1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==fi?JC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,KC("linearToOutputTexel",t.outputColorSpace),$C(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fu).join(`
`)),a=$0(a),a=L1(a,t),a=D1(a,t),o=$0(o),o=L1(o,t),o=D1(o,t),a=N1(a),o=N1(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,_=C1(s,s.VERTEX_SHADER,v),M=C1(s,s.FRAGMENT_SHADER,S);s.attachShader(p,_),s.attachShader(p,M),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(M)||"",O=F.trim(),z=D.trim(),B=I.trim(),H=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,M);else{let q=I1(s,_,"vertex"),Q=I1(s,M,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+q+`
`+Q)}else O!==""?Ce("WebGLProgram: Program Info Log:",O):(z===""||B==="")&&($=!1);$&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(_),s.deleteShader(M),b=new Gc(s,p),w=eP(s,p)}let b;this.getUniforms=function(){return b===void 0&&y(this),b};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,WC)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qC++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=M,this}var fP=0,Z0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Q0(e),t.set(e,i)),i}},Q0=class{constructor(e){this.id=fP++,this.code=e,this.usedTimes=0}};function dP(n){return n===ha||n===Ru||n===Cu}function pP(n,e,t,i,s,r){let a=new sa,o=new Z0,c=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,w,P,R,F,D){let I=R.fog,O=F.geometry,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||z,B),$=h[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Ce("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=Q!==void 0?Q.length:0,ae=0;O.morphAttributes.position!==void 0&&(ae=1),O.morphAttributes.normal!==void 0&&(ae=2),O.morphAttributes.color!==void 0&&(ae=3);let Te,j,he,fe;if($){let xe=Zi[$];Te=xe.vertexShader,j=xe.fragmentShader}else{Te=b.vertexShader,j=b.fragmentShader;let xe=o.getVertexShaderStage(b),Je=o.getFragmentShaderStage(b);o.update(b,xe,Je),he=xe.id,fe=Je.id}let Pe=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Ke=F.isInstancedMesh===!0,nn=F.isBatchedMesh===!0,ke=!!b.map,gt=!!b.matcap,kt=!!H,rt=kt&&H.isPMREMTexture===!0,Cn=!!b.aoMap,Yt=!!b.lightMap,zi=!!b.bumpMap&&b.wireframe===!1,Ot=!!b.normalMap,ls=!!b.displacementMap,Pn=!!b.emissiveMap,wi=!!b.metalnessMap,Hi=!!b.roughnessMap,Gi=b.anisotropy>0,k=b.clearcoat>0,Vi=b.diffuseRoughness>0,Bt=b.dispersion>0,zt=b.retroreflectivity>0,oe=b.iridescence>0,un=b.sheen>0,Oe=b.transmission>0,je=Gi&&!!b.anisotropyMap,C=k&&!!b.clearcoatMap,E=k&&!!b.clearcoatNormalMap,G=k&&!!b.clearcoatRoughnessMap,ee=Vi&&!!b.diffuseRoughnessMap,Z=oe&&!!b.iridescenceMap,se=oe&&!!b.iridescenceThicknessMap,ce=un&&!!b.sheenColorMap,Y=un&&!!b.sheenRoughnessMap,J=!!b.specularMap,re=!!b.specularColorMap,we=!!b.specularIntensityMap,N=Oe&&!!b.transmissionMap,K=Oe&&!!b.thicknessMap,te=!!b.gradientMap,ie=!!b.alphaMap,pe=b.alphaTest>0,be=!!b.alphaHash,Be=!!b.extensions,ne=fi;b.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Ye=rt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Re={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Te,fragmentShader:j,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:nn,batchingColor:nn&&F._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&F.instanceColor!==null,instancingMorph:Ke&&F.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:gt,envMap:kt,envMapMode:kt&&H.mapping,envMapPMREM:rt,envMapMaxLod:rt?Ye.length-1:null,envMapSize:rt?Ye[0].width:null,aoMap:Cn,lightMap:Yt,bumpMap:zi,normalMap:Ot,displacementMap:ls,emissiveMap:Pn,normalMapObjectSpace:Ot&&b.normalMapType===s1,normalMapTangentSpace:Ot&&b.normalMapType===tp,packedNormalMap:Ot&&b.normalMapType===tp&&dP(b.normalMap.format),metalnessMap:wi,roughnessMap:Hi,anisotropy:Gi,anisotropyMap:je,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Vi,diffuseRoughnessMap:ee,dispersion:Bt,retroreflection:zt,iridescence:oe,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:un,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:J,specularColorMap:re,specularIntensityMap:we,transmission:Oe,transmissionMap:N,thicknessMap:K,gradientMap:te,opaque:b.transparent===!1&&b.blending===kc&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:pe,alphaHash:be,combine:b.combine,mapUv:ke&&d(b.map.channel),aoMapUv:Cn&&d(b.aoMap.channel),lightMapUv:Yt&&d(b.lightMap.channel),bumpMapUv:zi&&d(b.bumpMap.channel),normalMapUv:Ot&&d(b.normalMap.channel),displacementMapUv:ls&&d(b.displacementMap.channel),emissiveMapUv:Pn&&d(b.emissiveMap.channel),metalnessMapUv:wi&&d(b.metalnessMap.channel),roughnessMapUv:Hi&&d(b.roughnessMap.channel),anisotropyMapUv:je&&d(b.anisotropyMap.channel),clearcoatMapUv:C&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(b.sheenRoughnessMap.channel),specularMapUv:J&&d(b.specularMap.channel),specularColorMapUv:re&&d(b.specularColorMap.channel),specularIntensityMapUv:we&&d(b.specularIntensityMap.channel),transmissionMapUv:N&&d(b.transmissionMap.channel),thicknessMapUv:K&&d(b.thicknessMap.channel),alphaMapUv:ie&&d(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ot||Gi),vertexNormals:!!O.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(ke||ie),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||O.attributes.normal===void 0&&Ot===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&Ze.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:Pn&&b.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bt,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||nn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)w.push(P),w.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(m(w,b),g(w,b)),w.push(b.customProgramCacheKey),w.join()}function m(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function g(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let w=h[b.type],P;if(w){let R=Zi[w];P=sp.clone(R.uniforms)}else P=b.uniforms;return P}function S(b,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new hP(n,w,b,s),l.push(P),u.set(w,P)),P}function _(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:M,programs:l,dispose:y}}function mP(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function gP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function U1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function k1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function c(h,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(h,d,p,x,m,g);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(h,d,p,x,m,g){let v=o(h,d,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||gP),i.length>1&&i.sort(d||U1),s.length>1&&s.sort(d||U1)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function bP(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new k1,n.set(i,[a])):s>=r.length?(a=new k1,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new me};break;case"SpotLight":t={position:new L,direction:new L,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function vP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yP=0;function _P(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function MP(n){let e=new xP,t=vP(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Ie,a=new Ie;function o(l){let u=0,f=0,h=0,d=0,p=0,x=0,m=0,g=0,v=0,S=0,_=0,M=0,y=0,b=0,w=0,P=0;l.sort(_P);for(let F=0,D=l.length;F<D;F++){let I=l[F],O=I.color,z=I.intensity,B=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ha?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=O.r*z,f+=O.g*z,h+=O.b*z;else if(I.isSunLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=H;let ge=q.getViewportCount();for(let ae=0;ae<ge;ae++)i.sunShadowMatrix[x+ae]=q.getMatrix(ae),i.sunShadowCascade[x+ae]=q._cascadeData[ae];x+=ge,p++}i.sun[d]=$,d++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=I.shadow.matrix,M++}i.directional[m]=$,m++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(O).multiplyScalar(z),$.distance=B,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[v]=$;let q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,q.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[v]=q.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=H,b++}v++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(O).multiplyScalar(z),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=$,S++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=$,g++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(z),$.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[_]=$,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==M||R.numPointShadows!==y||R.numSpotShadows!==b||R.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=M,R.numPointShadows=y,R.numSpotShadows=b,R.numSpotMaps=w,i.version=yP++)}function c(l,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let _=l[v];if(_.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(_.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function O1(n){let e=new MP(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function wP(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new O1(n),e.set(s,[o])):r>=a.length?(o=new O1(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var SP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EP=`uniform sampler2D shadow_pass;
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
}`,TP=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],AP=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],B1=new Ie,Nu=new L,X0=new L;function RP(n,e,t){let i=new Us,s=new ve,r=new ve,a=new We,o=new od,c=new cd,l={},u=t.maxTextureSize,f={[hi]:fn,[fn]:hi,[bt]:bt},h=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:SP,fragmentShader:EP}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let g=this.type;this.render=function(y,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===kM&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),D=n.state;D.setBlending(eo),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&b.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=y.length;O<z;O++){let B=y[O],H=B.shadow;if(H===void 0){Ce("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Uc){if(B.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Vt(s.x,s.y,{format:ha,type:cn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new mr(s.x,s.y,Sn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=Ls,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ft,H.map.depthTexture.magFilter=ft}else B.isPointLight?(H.map=new Uu(s.x),H.map.depthTexture=new cu(s.x,xs)):(H.map=new Vt(s.x,s.y),H.map.depthTexture=new mr(s.x,s.y,xs)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=Ls,this.type===Qa?(H.map.depthTexture.compareFunction=q?F0:N0,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ft,H.map.depthTexture.magFilter=ft);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();B.isPointLight!==!0&&H.updateMatrices(B,w);let ge=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let ae=0;ae<Q;ae++){let Te=H.getCamera(ae);if(B.isPointLight){let j=H.camera,he=H.matrix,fe=B.distance||j.far;fe!==j.far&&(j.far=fe,j.updateProjectionMatrix()),Nu.setFromMatrixPosition(B.matrixWorld),j.position.copy(Nu),X0.copy(j.position),X0.add(TP[ae]),j.up.copy(AP[ae]),j.lookAt(X0),j.updateMatrixWorld(),he.makeTranslation(-Nu.x,-Nu.y,-Nu.z),B1.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(B1,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(H.map),n.clear());let j=H.getViewport(ae);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),D.viewport(a)}i=H.getFrustum(ae),_(b,w,Te,B,ge,this.type)}H.isPointLightShadow!==!0&&this.type===Uc&&v(H,w),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,F)};function v(y,b){let w=e.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Vt(s.x,s.y,{format:ha,type:cn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(b,null,w,h,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(b,null,w,d,x,null)}function S(y,b,w,P){let R=null,F=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(F!==void 0)R=F;else if(R=w.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=R.uuid,I=b.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let z=O[I];z===void 0&&(z=R.clone(),O[I]=z,b.addEventListener("dispose",M)),R=z}if(R.visible=b.visible,R.wireframe=b.wireframe,P===Uc?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:f[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=w}return R}function _(y,b,w,P,R,F){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&F===Uc)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let O=e.update(y),z=y.material;if(Array.isArray(z)){let B=O.groups;for(let H=0,$=B.length;H<$;H++){let q=B[H],Q=z[q.materialIndex];if(Q&&Q.visible){let ge=S(y,Q,P,F);y.onBeforeShadow(n,y,b,w,O,ge,q),n.renderBufferDirect(w,null,O,ge,y,q),y.onAfterShadow(n,y,b,w,O,ge,q)}}}else if(z.visible){let B=S(y,z,P,F);y.onBeforeShadow(n,y,b,w,O,B,null),n.renderBufferDirect(w,null,O,B,y,null),y.onAfterShadow(n,y,b,w,O,B,null)}}let I=y.children;for(let O=0,z=I.length;O<z;O++)_(I[O],b,w,P,R,F)}function M(y){y.target.removeEventListener("dispose",M);for(let w in l){let P=l[w],R=y.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function CP(n,e){function t(){let N=!1,K=new We,te=null,ie=new We(0,0,0,0);return{setMask:function(pe){te!==pe&&!N&&(n.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){N=pe},setClear:function(pe,be,Be,ne,Ye){Ye===!0&&(pe*=ne,be*=ne,Be*=ne),K.set(pe,be,Be,ne),ie.equals(K)===!1&&(n.clearColor(pe,be,Be,ne),ie.copy(K))},reset:function(){N=!1,te=null,ie.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,te=null,ie=null,pe=null;return{setReversed:function(be){if(K!==be){let Be=e.get("EXT_clip_control");be?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),K=be;let ne=pe;pe=null,this.setClear(ne)}},getReversed:function(){return K},setTest:function(be){be?de(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(be){te!==be&&!N&&(n.depthMask(be),te=be)},setFunc:function(be){if(K&&(be=p1[be]),ie!==be){switch(be){case jf:n.depthFunc(n.NEVER);break;case Kf:n.depthFunc(n.ALWAYS);break;case Yf:n.depthFunc(n.LESS);break;case gc:n.depthFunc(n.LEQUAL);break;case Jf:n.depthFunc(n.EQUAL);break;case $f:n.depthFunc(n.GEQUAL);break;case Zf:n.depthFunc(n.GREATER);break;case Qf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=be}},setLocked:function(be){N=be},setClear:function(be){pe!==be&&(pe=be,K&&(be=1-be),n.clearDepth(be))},reset:function(){N=!1,te=null,ie=null,pe=null,K=!1}}}function s(){let N=!1,K=null,te=null,ie=null,pe=null,be=null,Be=null,ne=null,Ye=null;return{setTest:function(Re){N||(Re?de(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(Re){K!==Re&&!N&&(n.stencilMask(Re),K=Re)},setFunc:function(Re,xe,Je){(te!==Re||ie!==xe||pe!==Je)&&(n.stencilFunc(Re,xe,Je),te=Re,ie=xe,pe=Je)},setOp:function(Re,xe,Je){(be!==Re||Be!==xe||ne!==Je)&&(n.stencilOp(Re,xe,Je),be=Re,Be=xe,ne=Je)},setLocked:function(Re){N=Re},setClear:function(Re){Ye!==Re&&(n.clearStencil(Re),Ye=Re)},reset:function(){N=!1,K=null,te=null,ie=null,pe=null,be=null,Be=null,ne=null,Ye=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,_=null,M=null,y=null,b=null,w=new me(0,0,0),P=0,R=!1,F=null,D=null,I=null,O=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=$>=2);let Q=null,ge={},ae=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),j=new We().fromArray(ae),he=new We().fromArray(Te);function fe(N,K,te,ie){let pe=new Uint8Array(4),be=n.createTexture();n.bindTexture(N,be),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<te;Be++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(K+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return be}let Pe={};Pe[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(gc),Ot(!1),ls(p0),de(n.CULL_FACE),Yt(eo);function de(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Ke(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function nn(N,K){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===K&&h[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),h[n.DRAW_FRAMEBUFFER]=K,h[n.READ_FRAMEBUFFER]=K,!0):h[N]===K?!1:(n.bindFramebuffer(N,K),h[N]=K,!0)}function ke(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function gt(N,K){let te=p,ie=!1;if(N){te=d.get(K),te===void 0&&(te=[],d.set(K,te));let pe=N.textures;if(te.length!==pe.length||te[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Be=pe.length;be<Be;be++)te[be]=n.COLOR_ATTACHMENT0+be;te.length=pe.length,ie=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ie=!0);ie&&n.drawBuffers(te)}function kt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let rt={[Mr]:n.FUNC_ADD,[OM]:n.FUNC_SUBTRACT,[BM]:n.FUNC_REVERSE_SUBTRACT};rt[zM]=n.MIN,rt[HM]=n.MAX;let Cn={[vu]:n.ZERO,[la]:n.ONE,[GM]:n.SRC_COLOR,[b0]:n.SRC_ALPHA,[KM]:n.SRC_ALPHA_SATURATE,[XM]:n.DST_COLOR,[WM]:n.DST_ALPHA,[VM]:n.ONE_MINUS_SRC_COLOR,[x0]:n.ONE_MINUS_SRC_ALPHA,[jM]:n.ONE_MINUS_DST_COLOR,[qM]:n.ONE_MINUS_DST_ALPHA,[YM]:n.CONSTANT_COLOR,[JM]:n.ONE_MINUS_CONSTANT_COLOR,[$M]:n.CONSTANT_ALPHA,[ZM]:n.ONE_MINUS_CONSTANT_ALPHA};function Yt(N,K,te,ie,pe,be,Be,ne,Ye,Re){if(N===eo){m===!0&&(Ke(n.BLEND),m=!1);return}if(m===!1&&(de(n.BLEND),m=!0),N!==Oc){if(N!==g||Re!==R){if((v!==Mr||M!==Mr)&&(n.blendEquation(n.FUNC_ADD),v=Mr,M=Mr),Re)switch(N){case kc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFunc(n.ONE,n.ONE);break;case m0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case g0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",N);break}else switch(N){case kc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case m0:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case g0:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",N);break}S=null,_=null,y=null,b=null,w.set(0,0,0),P=0,g=N,R=Re}return}pe=pe||K,be=be||te,Be=Be||ie,(K!==v||pe!==M)&&(n.blendEquationSeparate(rt[K],rt[pe]),v=K,M=pe),(te!==S||ie!==_||be!==y||Be!==b)&&(n.blendFuncSeparate(Cn[te],Cn[ie],Cn[be],Cn[Be]),S=te,_=ie,y=be,b=Be),(ne.equals(w)===!1||Ye!==P)&&(n.blendColor(ne.r,ne.g,ne.b,Ye),w.copy(ne),P=Ye),g=N,R=!1}function zi(N,K){N.side===bt?Ke(n.CULL_FACE):de(n.CULL_FACE);let te=N.side===fn;K&&(te=!te),Ot(te),N.blending===kc&&N.transparent===!1?Yt(eo):Yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ie=N.stencilWrite;o.setTest(ie),ie&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),wi(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function ls(N){N!==FM?(de(n.CULL_FACE),N!==D&&(N===p0?n.cullFace(n.BACK):N===UM?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),D=N}function Pn(N){N!==I&&(H&&n.lineWidth(N),I=N)}function wi(N,K,te){N?(de(n.POLYGON_OFFSET_FILL),(O!==K||z!==te)&&(O=K,z=te,a.getReversed()&&(K=-K,te=-te),n.polygonOffset(K,te))):Ke(n.POLYGON_OFFSET_FILL)}function Hi(N){N?de(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function Gi(N){N===void 0&&(N=n.TEXTURE0+B-1),Q!==N&&(n.activeTexture(N),Q=N)}function k(N,K,te){te===void 0&&(Q===null?te=n.TEXTURE0+B-1:te=Q);let ie=ge[te];ie===void 0&&(ie={type:void 0,texture:void 0},ge[te]=ie),(ie.type!==N||ie.texture!==K)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(N,K||Pe[N]),ie.type=N,ie.texture=K)}function Vi(){let N=ge[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Bt(){try{n.compressedTexImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function oe(){try{n.texSubImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function un(){try{n.texSubImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function G(){try{n.texImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function ee(){try{n.texImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function Z(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function se(N,K){f[N]!==K&&(n.pixelStorei(N,K),f[N]=K)}function ce(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function Y(N){he.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function J(N,K){let te=l.get(K);te===void 0&&(te=new WeakMap,l.set(K,te));let ie=te.get(N);ie===void 0&&(ie=n.getUniformBlockIndex(K,N.name),n.uniformBlockBinding(K,ie,ie),te.set(N,ie))}function re(N,K,te){let pe=l.get(K).get(N);c[pe]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,te),c[pe]=te)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,ge={},h={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,_=null,M=null,y=null,b=null,w=new me(0,0,0),P=0,R=!1,F=null,D=null,I=null,O=null,z=null,j.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ke,bindFramebuffer:nn,getBoundFramebuffer:ke,drawBuffers:gt,useProgram:kt,setBlending:Yt,setMaterial:zi,setFlipSided:Ot,setCullFace:ls,setLineWidth:Pn,setPolygonOffset:wi,setScissorTest:Hi,activeTexture:Gi,bindTexture:k,unbindTexture:Vi,compressedTexImage2D:Bt,compressedTexImage3D:zt,texImage2D:G,texImage3D:ee,pixelStorei:se,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:re,texStorage2D:C,texStorage3D:E,texSubImage2D:oe,texSubImage3D:un,compressedTexSubImage2D:Oe,compressedTexSubImage3D:je,scissor:ce,viewport:Y,reset:we}}function PP(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):vc("canvas")}function v(C,E,G){let ee=1,Z=je(C);if((Z.width>G||Z.height>G)&&(ee=G/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(ee*Z.width),ce=Math.floor(ee*Z.height);h===void 0&&(h=g(se,ce));let Y=E?g(se,ce):h;return Y.width=se,Y.height=ce,Y.getContext("2d").drawImage(C,0,0,se,ce),Ce("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+ce+")."),Y}else return"data"in C&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function S(C){return C.type===Sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,E,G,ee,Z,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ce;ee&&(ce=e.get("EXT_texture_norm16"),ce||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),G===n.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),G===n.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),G===n.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let J=se?eu:Ze.getTransfer(Z);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=J===pt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),G===n.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,E){let G;return C?E===null||E===xs||E===no?G=n.DEPTH24_STENCIL8:E===Sn?G=n.DEPTH32F_STENCIL8:E===zc&&(G=n.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xs||E===no?G=n.DEPTH_COMPONENT24:E===Sn?G=n.DEPTH_COMPONENT32F:E===zc&&(G=n.DEPTH_COMPONENT16),G}function w(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==ft&&C.minFilter!==Ct?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),x.register(C,E,E)}function R(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function F(C){I(C.target)}function D(C){O(C.target)}function I(C){C.removeEventListener("dispose",F),R(C),B(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",D),R(C),$(C)}function z(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):I(E))}p.clear(),f.clear()}function B(C){let E=i.get(C);if(E.__webglInit===void 0)return;let G=C.source,ee=d.get(G);if(ee){let Z=ee[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(C),Object.keys(ee).length===0&&d.delete(G)}i.remove(C)}function H(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let G=C.source,ee=d.get(G);delete ee[E.__cacheKey],a.memory.textures--}function $(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&I(G),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let se=0;se<E.__webglFramebuffer[Z].length;se++)n.deleteFramebuffer(E.__webglFramebuffer[Z][se]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=C.textures;for(let Z=0,se=ee.length;Z<se;Z++){let ce=i.get(ee[Z]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(ee[Z])}i.remove(C)}let q=0;function Q(){q=0}function ge(){return q}function ae(C){q=C}function Te(){let C=q;return C>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function j(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function he(C,E){let G=i.get(C);if(C.isVideoTexture&&un(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ee=C.image;if(ee===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function fe(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Yt(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Pe(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Yt(G,C,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function de(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){zi(G,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let Ke={[Is]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},nn={[ft]:n.NEAREST,[Bc]:n.NEAREST_MIPMAP_NEAREST,[wu]:n.NEAREST_MIPMAP_LINEAR,[Ct]:n.LINEAR,[bd]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},ke={[a1]:n.NEVER,[U0]:n.ALWAYS,[o1]:n.LESS,[N0]:n.LEQUAL,[c1]:n.EQUAL,[F0]:n.GEQUAL,[l1]:n.GREATER,[u1]:n.NOTEQUAL};function gt(C,E){let G=E.magFilter,ee=E.minFilter;if(E.type===Sn&&E.format!==Ls&&E.format!==Bs&&e.has("OES_texture_float_linear")===!1&&((G!==ft||ee!==ft&&ee!==Bc)&&ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ft,ee=ee!==ft&&ee!==Ct&&E.mipmaps.length>0?Bc:ft),n.texParameteri(C,n.TEXTURE_WRAP_S,Ke[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ke[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ke[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,nn[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,nn[ee]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ft||E.minFilter!==wu&&E.minFilter!==$i||E.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function kt(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",F),P(E));let ee=E.source,Z=d.get(ee);Z===void 0&&(Z={},d.set(ee,Z));let se=j(E);if(se!==C.__cacheKey){Z[se]===void 0&&(Z[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Z[se].usedTimes++;let ce=Z[C.__cacheKey];ce!==void 0&&(Z[C.__cacheKey].usedTimes--,ce.usedTimes===0&&H(E)),C.__cacheKey=se,C.__webglTexture=Z[se].texture}return G}function rt(C,E,G){return Math.floor(Math.floor(C/G)/E)}function Cn(C,E,G,ee){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,ee,E.data);else{se.sort((we,N)=>we.start-N.start);let ce=0;for(let we=1;we<se.length;we++){let N=se[ce],K=se[we],te=N.start+N.count,ie=rt(K.start,E.width,4),pe=rt(N.start,E.width,4);K.start<=te+1&&ie===pe&&rt(K.start+K.count-1,E.width,4)===ie?N.count=Math.max(N.count,K.start+K.count-N.start):(++ce,se[ce]=K)}se.length=ce+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let we=0,N=se.length;we<N;we++){let K=se[we],te=Math.floor(K.start/4),ie=Math.ceil(K.count/4),pe=te%E.width,be=Math.floor(te/E.width),Be=ie,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,pe,be,Be,ne,G,ee,E.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function Yt(C,E,G){let ee=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=n.TEXTURE_3D);let Z=kt(C,E),se=E.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+G);let ce=i.get(se);if(se.version!==ce.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ne=Ze.getPrimaries(Ze.workingColorSpace),Ye=E.colorSpace===Sr?null:Ze.getPrimaries(E.colorSpace),Re=E.colorSpace===Sr||ne===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let J=v(E.image,!1,s.maxTextureSize);J=Oe(E,J);let re=r.convert(E.format,E.colorSpace),we=r.convert(E.type),N=y(E.internalFormat,re,we,E.normalized,E.colorSpace,E.isVideoTexture);gt(ee,E);let K,te=E.mipmaps,ie=E.isVideoTexture!==!0,pe=ce.__version===void 0||Z===!0,be=se.dataReady,Be=w(E,J);if(E.isDepthTexture)N=b(E.format===Bs,E.type),pe&&(ie?t.texStorage2D(n.TEXTURE_2D,1,N,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,N,J.width,J.height,0,re,we,null));else if(E.isDataTexture)if(te.length>0){ie&&pe&&t.texStorage2D(n.TEXTURE_2D,Be,N,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)K=te[ne],ie?be&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,re,we,K.data):t.texImage2D(n.TEXTURE_2D,ne,N,K.width,K.height,0,re,we,K.data);E.generateMipmaps=!1}else ie?(pe&&t.texStorage2D(n.TEXTURE_2D,Be,N,J.width,J.height),be&&Cn(E,J,re,we)):t.texImage2D(n.TEXTURE_2D,0,N,J.width,J.height,0,re,we,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,N,te[0].width,te[0].height,J.depth);for(let ne=0,Ye=te.length;ne<Ye;ne++)if(K=te[ne],E.format!==En)if(re!==null)if(ie){if(be)if(E.layerUpdates.size>0){let Re=W0(K.width,K.height,E.format,E.type);for(let xe of E.layerUpdates){let Je=K.data.subarray(xe*Re/K.data.BYTES_PER_ELEMENT,(xe+1)*Re/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,xe,K.width,K.height,1,re,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,J.depth,re,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,N,K.width,K.height,J.depth,0,K.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,J.depth,re,we,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,N,K.width,K.height,J.depth,0,re,we,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&pe&&t.texStorage2D(n.TEXTURE_2D,Be,N,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)K=te[ne],E.format!==En?re!==null?ie?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,re,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,N,K.width,K.height,0,K.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?be&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,re,we,K.data):t.texImage2D(n.TEXTURE_2D,ne,N,K.width,K.height,0,re,we,K.data)}else if(E.isDataArrayTexture)if(ie){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,N,J.width,J.height,J.depth),be)if(E.layerUpdates.size>0){let ne=W0(J.width,J.height,E.format,E.type);for(let Ye of E.layerUpdates){let Re=J.data.subarray(Ye*ne/J.data.BYTES_PER_ELEMENT,(Ye+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,J.width,J.height,1,re,we,Re)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,re,we,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,J.width,J.height,J.depth,0,re,we,J.data);else if(E.isData3DTexture)ie?(pe&&t.texStorage3D(n.TEXTURE_3D,Be,N,J.width,J.height,J.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,re,we,J.data)):t.texImage3D(n.TEXTURE_3D,0,N,J.width,J.height,J.depth,0,re,we,J.data);else if(E.isFramebufferTexture){if(pe)if(ie)t.texStorage2D(n.TEXTURE_2D,Be,N,J.width,J.height);else{let ne=J.width,Ye=J.height;for(let Re=0;Re<Be;Re++)t.texImage2D(n.TEXTURE_2D,Re,N,ne,Ye,0,re,we,null),ne>>=1,Ye>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),f.add(E),ne.onpaint=Je=>{let sn=Je.changedElements;for(let us of f)sn.includes(us.image)&&(us.needsUpdate=!0)},ne.requestPaint();return}let Ye;try{Ye=ne.getElementImageDefaultSize(J)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ne.requestPaint();return}let Re=Math.ceil(Ye.width),xe=Math.ceil(Ye.height);if(Re===0||xe===0)return;(pe||C.__width!==Re||C.__height!==xe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,xe,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Re,C.__height=xe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Re,height:xe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&pe){let ne=je(te[0]);t.texStorage2D(n.TEXTURE_2D,Be,N,ne.width,ne.height)}for(let ne=0,Ye=te.length;ne<Ye;ne++)K=te[ne],ie?be&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re,we,K):t.texImage2D(n.TEXTURE_2D,ne,N,re,we,K);E.generateMipmaps=!1}else if(ie){if(pe){let ne=je(J);t.texStorage2D(n.TEXTURE_2D,Be,N,ne.width,ne.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,we,J)}else t.texImage2D(n.TEXTURE_2D,0,N,re,we,J);S(E)&&E.mipmapsAutoUpdate===!0&&_(ee),ce.__version=se.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function zi(C,E,G){if(E.image.length!==6)return;let ee=kt(C,E),Z=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let se=i.get(Z);if(Z.version!==se.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let ce=Ze.getPrimaries(Ze.workingColorSpace),Y=E.colorSpace===Sr?null:Ze.getPrimaries(E.colorSpace),J=E.colorSpace===Sr||ce===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let re=E.isCompressedTexture||E.image[0].isCompressedTexture,we=E.image[0]&&E.image[0].isDataTexture,N=[];for(let xe=0;xe<6;xe++)!re&&!we?N[xe]=v(E.image[xe],!0,s.maxCubemapSize):N[xe]=we?E.image[xe].image:E.image[xe],N[xe]=Oe(E,N[xe]);let K=N[0],te=r.convert(E.format,E.colorSpace),ie=r.convert(E.type),pe=y(E.internalFormat,te,ie,E.normalized,E.colorSpace),be=E.isVideoTexture!==!0,Be=se.__version===void 0||ee===!0,ne=Z.dataReady,Ye=w(E,K);gt(n.TEXTURE_CUBE_MAP,E);let Re;if(E.isDepthTexture){if(pe=b(E.format===Bs,E.type),Be)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,K.width,K.height,0,te,ie,null)}else if(re){be&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,pe,K.width,K.height);for(let xe=0;xe<6;xe++){Re=N[xe].mipmaps;for(let Je=0;Je<Re.length;Je++){let sn=Re[Je];E.format!==En?te!==null?be?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,sn.width,sn.height,te,sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,pe,sn.width,sn.height,0,sn.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,sn.width,sn.height,te,ie,sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,pe,sn.width,sn.height,0,te,ie,sn.data)}}}else{if(Re=E.mipmaps,be&&Be){Re.length>0&&Ye++;let xe=je(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,pe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(we){be?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,N[xe].width,N[xe].height,te,ie,N[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,N[xe].width,N[xe].height,0,te,ie,N[xe].data);for(let Je=0;Je<Re.length;Je++){let us=Re[Je].image[xe].image;be?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,us.width,us.height,te,ie,us.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,pe,us.width,us.height,0,te,ie,us.data)}}else{be?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,te,ie,N[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,te,ie,N[xe]);for(let Je=0;Je<Re.length;Je++){let sn=Re[Je];be?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,te,ie,sn.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,pe,te,ie,sn.image[xe])}}}S(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),se.__version=Z.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ot(C,E,G,ee,Z,se){let ce=r.convert(G.format,G.colorSpace),Y=r.convert(G.type),J=y(G.internalFormat,ce,Y,G.normalized,G.colorSpace),re=i.get(E),we=i.get(G);if(we.__renderTarget=E,!re.__hasExternalTextures){let N=Math.max(1,E.width>>se),K=Math.max(1,E.height>>se);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,J,N,K,E.depth,0,ce,Y,null):t.texImage2D(Z,se,J,N,K,0,ce,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Z,we.__webglTexture,0,zt(E)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,Z,we.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ls(C,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let ee=E.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,se=b(E.stencilBuffer,Z),ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(E),se,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(E),se,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,se,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,C)}else{let ee=E.textures;for(let Z=0;Z<ee.length;Z++){let se=ee[Z],ce=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),J=y(se.internalFormat,ce,Y,se.normalized,se.colorSpace);oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(E),J,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(E),J,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,J,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pn(C,E,G){let ee=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(E.depthTexture);Z.__renderTarget=E;let se=ee?E.depthTexture.image[0]:E.depthTexture.image;(!Z.__webglTexture||se.width!==E.width||se.height!==E.height)&&(se.width=E.width,se.height=E.height,E.depthTexture.needsUpdate=!0),ee?de(E.depthTexture,0):he(E.depthTexture,0);let ce=Z.__webglTexture,Y=zt(E),J=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,re=E.depthTexture.format===Bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ls)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,J,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,J,ce,0);else if(E.depthTexture.format===Bs)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,J,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,J,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wi(C){let E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=ee}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ee=0;ee<6;ee++)Pn(E.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?Pn(E.__webglFramebuffer[0],C,0):Pn(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=n.createRenderbuffer(),ls(E.__webglDepthbuffer[ee],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ls(E.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Hi(C,E,G){let ee=i.get(C);E!==void 0&&Ot(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&wi(C)}function Gi(C){let E=C.texture,G=i.get(C),ee=i.get(E);C.addEventListener("dispose",D),P(C);let Z=C.textures,se=C.isWebGLCubeRenderTarget===!0,ce=Z.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=E.version,a.memory.textures++),se){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[Y][J]=n.createFramebuffer()}else G.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)G.__webglFramebuffer[Y]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Y=0,J=Z.length;Y<J;Y++){let re=i.get(Z[Y]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];G.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let re=r.convert(J.format,J.colorSpace),we=r.convert(J.type),N=y(J.internalFormat,re,we,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),K=zt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ls(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),gt(n.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Ot(G.__webglFramebuffer[Y][J],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Ot(G.__webglFramebuffer[Y],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,J=Z.length;Y<J;Y++){let re=Z[Y],we=i.get(re),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,we.__webglTexture),gt(N,re),Ot(G.__webglFramebuffer,C,re,n.COLOR_ATTACHMENT0+Y,N,0),S(re)&&_(N)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),gt(Y,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Ot(G.__webglFramebuffer[J],C,E,n.COLOR_ATTACHMENT0,Y,J);else Ot(G.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,Y,0);S(E)?_(Y):E.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&wi(C)}function k(C){let E=C.textures;for(let G=0,ee=E.length;G<ee;G++){let Z=E[G];if(S(Z)&&Z.mipmapsAutoUpdate===!0){let se=M(C),ce=i.get(Z).__webglTexture;t.bindTexture(se,ce),_(se),t.unbindTexture()}}}let Vi=[];function Bt(C){if(C.samples>0){if(oe(C)===!1){let E=C.textures,G=C.width,ee=C.height,Z=n.COLOR_BUFFER_BIT,se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(C),Y=E.length>1;if(Y)for(let re=0;re<E.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let re=0;re<E.length;re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);let we=i.get(E[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,we,0)}n.blitFramebuffer(0,0,G,ee,0,0,G,ee,Z,n.NEAREST),c===!0&&(Vi.length=0,Vi.push(n.COLOR_ATTACHMENT0+re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Vi.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<E.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);let we=i.get(E[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,we,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function zt(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function un(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Oe(C,E){let G=C.colorSpace,ee=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Kn&&G!==Sr&&(Ze.getTransfer(G)===pt?(ee!==En||Z!==di)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",G)),E}function je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Te,this.resetTextureUnits=Q,this.getTextureUnits=ge,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=fe,this.setTexture3D=Pe,this.setTextureCube=de,this.rebindTextures=Hi,this.setupRenderTarget=Gi,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=wi,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=oe,this.dispose=z}function IP(n,e){function t(i,s=Sr){let r,a=Ze.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===vd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===C0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===P0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===A0)return n.BYTE;if(i===R0)return n.SHORT;if(i===zc)return n.UNSIGNED_SHORT;if(i===xd)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===cn)return n.HALF_FLOAT;if(i===I0)return n.ALPHA;if(i===L0)return n.RGB;if(i===En)return n.RGBA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Bs)return n.DEPTH_STENCIL;if(i===_d)return n.RED;if(i===Md)return n.RED_INTEGER;if(i===ha)return n.RG;if(i===wd)return n.RG_INTEGER;if(i===Sd)return n.RGBA_INTEGER;if(i===Su||i===Eu||i===Tu||i===Au)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Su)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Au)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Su)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Au)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ed||i===Td||i===Ad||i===Rd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ed)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Td)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ad)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cd||i===Pd||i===Id||i===Ld||i===Dd||i===Ru||i===Nd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cd||i===Pd)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Id)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ld)return r.COMPRESSED_R11_EAC;if(i===Dd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ru)return r.COMPRESSED_RG11_EAC;if(i===Nd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fd||i===Ud||i===kd||i===Od||i===Bd||i===zd||i===Hd||i===Gd||i===Vd||i===Wd||i===qd||i===Xd||i===jd||i===Kd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ud)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Od)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kd)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yd||i===Jd||i===$d)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yd)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$d)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zd||i===Qd||i===Cu||i===ep)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ep)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var LP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DP=`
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

}`,eb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yt({vertexShader:LP,fragmentShader:DP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tb=class extends Ds{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new eb,g={},v=t.getContextAttributes(),S=null,_=null,M=[],y=[],b=new ve,w=null,P=null,R=new $t;R.viewport=new We;let F=new $t;F.viewport=new We;let D=[R,F],I=new gd,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=M[j];return he===void 0&&(he=new Mc,M[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=M[j];return he===void 0&&(he=new Mc,M[j]=he),he.getGripSpace()},this.getHand=function(j){let he=M[j];return he===void 0&&(he=new Mc,M[j]=he),he.getHandSpace()};function B(j){let he=y.indexOf(j.inputSource);if(he===-1)return;let fe=M[he];fe!==void 0&&(fe.update(j.inputSource,j.frame,l||a),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let j=0;j<M.length;j++){let he=y[j];he!==null&&(y[j]=null,M[j].disconnect(he))}O=null,z=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(S),d=null,h=null,f=null,s=null,_=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Pe=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?Bs:Ls,Pe=v.stencil?no:xs);let Ke={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Vt(h.textureWidth,h.textureHeight,{format:En,type:di,depthTexture:new mr(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Vt(d.framebufferWidth,d.framebufferHeight,{format:En,type:di,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(j){for(let he=0;he<j.removed.length;he++){let fe=j.removed[he],Pe=y.indexOf(fe);Pe>=0&&(y[Pe]=null,M[Pe].disconnect(fe))}for(let he=0;he<j.added.length;he++){let fe=j.added[he],Pe=y.indexOf(fe);if(Pe===-1){for(let Ke=0;Ke<M.length;Ke++)if(Ke>=y.length){y.push(fe),Pe=Ke;break}else if(y[Ke]===null){y[Ke]=fe,Pe=Ke;break}if(Pe===-1)break}let de=M[Pe];de&&de.connect(fe)}}function q(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let he=j.near,fe=j.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),I.near=F.near=R.near=he,I.far=F.far=R.far=fe,(O!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=j.layers.mask|6,R.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Pe=j.parent,de=I.cameras;q(I,Pe);for(let Ke=0;Ke<de.length;Ke++)q(de[Ke],Pe);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,I,Pe)};function Q(j,he,fe){fe===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Va*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(j){return g[j]};let ge=null;function ae(j,he){if(u=he.getViewerPose(l||a),p=he,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Pe=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,Pe=!0);for(let ke=0;ke<fe.length;ke++){let gt=fe[ke],kt=null;if(d!==null)kt=d.getViewport(gt);else{let Cn=f.getViewSubImage(h,gt);kt=Cn.viewport,ke===0&&(e.setRenderTargetTextures(_,Cn.colorTexture,Cn.depthStencilTexture),e.setRenderTarget(_))}let rt=D[ke];rt===void 0&&(rt=new $t,rt.layers.enable(ke),rt.viewport=new We,D[ke]=rt),rt.matrix.fromArray(gt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(gt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(kt.x,kt.y,kt.width,kt.height),ke===0&&(I.matrix.copy(rt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pe===!0&&I.cameras.push(rt)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let ke=f.getDepthInformation(fe[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let ke=0;ke<fe.length;ke++){let gt=fe[ke].camera;if(gt){let kt=g[gt];kt||(kt=new lu,g[gt]=kt);let rt=f.getCameraImage(gt);kt.sourceTexture=rt}}}}for(let fe=0;fe<M.length;fe++){let Pe=y[fe],de=M[fe];Pe!==null&&de!==void 0&&de.update(Pe,he,l||a)}ge&&ge(j,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),p=null}let Te=new z1;Te.setAnimationLoop(ae),this.setAnimationLoop=function(j){ge=j},this.dispose=function(){}}},NP=new Ie,J1=new Xe;J1.set(-1,0,0,0,1,0,0,0,1);function FP(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,H0(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,_=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(NP.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(J1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function UP(n,e,t,i){let s={},r={};function a(v,S){let _=S.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,S){let _=s[v.id];_===void 0&&(p(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));let M=S.program;i.updateUBOMapping(v,M);let y=e.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function c(v){let S=n.createBuffer(),_=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,M),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],_=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,b=_.length;y<b;y++){let w=_[y];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)u(w[P],y,P,M);else u(w,y,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,_,M){if(h(v,S,_,M)===!0){let y=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let P=0;P<b.length;P++){let R=b[P],F=x(R,!0);f(R,v.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function f(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function h(v,S,_,M){let y=v.value,b=S+"_"+_;if(Array.isArray(y)){M[b]===void 0&&(M[b]=[]);let w=M[b],P=!1;for(let R=0;R<y.length;R++)d(y[R],w,R)===!0&&(P=!0);return P}return d(y,M,b)}function d(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let M=S[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let S=v.uniforms,_=0,M=16;for(let b=0,w=S.length;b<w;b++){let P=Array.isArray(S[b])?S[b]:[S[b]];for(let R=0,F=P.length;R<F;R++){let D=P[R],I=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(S[b])||Array.isArray(D.value),z=_;for(let H=0,$=I.length;H<$;H++){let q=I[H],Q=x(q,O),ge=_%M,ae=ge%Q.boundary,Te=ge+ae;_+=ae,Te!==0&&M-Te<Q.storage&&(_+=M-Te),H===0&&(z=_),_+=Q.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((_-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let y=_%M;return y>0&&(_+=M-y),v.__size=_,v.__cache={},this}function x(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var kP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hs=null;function OP(){return Hs===null&&(Hs=new Ki(kP,16,16,ha,cn),Hs.name="DFG_LUT",Hs.minFilter=Ct,Hs.magFilter=Ct,Hs.wrapS=qi,Hs.wrapT=qi,Hs.generateMipmaps=!1,Hs.needsUpdate=!0),Hs}var lp=class{constructor(e={}){let{canvas:t=h1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=di}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Sd,wd,Md]),g=new Set([di,xs,zc,no,vd,yd]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,y=null,b=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,D=null,I=null,O=null,z=null;this._outputColorSpace=vt;let B=0,H=0,$=null,q=-1,Q=null,ge=new We,ae=new We,Te=null,j=new me(0),he=0,fe=t.width,Pe=t.height,de=1,Ke=null,nn=null,ke=new We(0,0,fe,Pe),gt=new We(0,0,fe,Pe),kt=!1,rt=new Us,Cn=new id,Yt=!1,zi=!1,Ot=new Ie,ls=new L,Pn=new We,wi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Hi=!1;function Gi(){return $===null?de:1}let k=i;function Vi(A,U){return t.getContext(A,U)}let Bt,zt,oe,un,Oe,je,C,E,G,ee,Z,se,ce,Y,J,re,we,N,K,te,ie,pe,be;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",xe,!1),k===null){let U="webgl2";if(k=Vi(U,A),k===null)throw Vi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Fe("WebGLRenderer: "+A.message),A}function Be(){Bt=new Y3(k),Bt.init(),ie=new IP(k,Bt),zt=new O3(k,Bt,e,ie),oe=new CP(k,Bt),zt.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),I=k.createFramebuffer(),O=k.createFramebuffer(),z=k.createFramebuffer(),un=new Z3(k),Oe=new mP,je=new PP(k,Bt,oe,Oe,zt,ie,un),C=new K3(R),E=new $A(k),pe=new U3(k,E),G=new J3(k,E,un,pe),ee=new eC(k,G,E,pe,un),N=new Q3(k,zt,je),J=new B3(Oe),Z=new pP(R,C,Bt,zt,pe,J),se=new FP(R,Oe),ce=new bP,Y=new wP(Bt),we=new F3(R,C,oe,ee,p,c),re=new RP(R,ee,zt),be=new UP(k,un,zt,oe),K=new k3(k,Bt,un),te=new $3(k,Bt,un),un.programs=Z.programs,R.capabilities=zt,R.extensions=Bt,R.properties=Oe,R.renderLists=ce,R.shadowMap=re,R.state=oe,R.info=un}x!==di&&(P=new nC(x,t.width,t.height,o,s,r));let ne=new tb(R,k);this.xr=ne,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A===void 0||A===de||(de=A,this.setSize(fe,Pe,!1))},this.getSize=function(A){return A.set(fe,Pe)},this.setSize=function(A,U,X=!0){if(ne.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=A,Pe=U,t.width=Math.floor(A*de),t.height=Math.floor(U*de),X===!0&&(t.style.width=A+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(fe*de,Pe*de).floor()},this.setDrawingBufferSize=function(A,U,X){fe=A,Pe=U,de=X,t.width=Math.floor(A*X),t.height=Math.floor(U*X),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===di){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ge)},this.getViewport=function(A){return A.copy(ke)},this.setViewport=function(A,U,X,V){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,U,X,V),oe.viewport(ge.copy(ke).multiplyScalar(Gi()).round())},this.getScissor=function(A){return A.copy(gt)},this.setScissor=function(A,U,X,V){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,U,X,V),oe.scissor(ae.copy(gt).multiplyScalar(Gi()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(A){oe.setScissorTest(kt=A)},this.setOpaqueSort=function(A){Ke=A},this.setTransparentSort=function(A){nn=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,X=!0){let V=0;if(A){let W=!1;if($!==null){let le=$.texture.format;W=m.has(le)}if(W){let le=$.texture.type,Se=g.has(le),ue=we.getClearColor(),_e=we.getClearAlpha(),De=ue.r,He=ue.g,at=ue.b;Se?(v[0]=De,v[1]=He,v[2]=at,v[3]=_e,k.clearBufferuiv(k.COLOR,0,v)):(S[0]=De,S[1]=He,S[2]=at,S[3]=_e,k.clearBufferiv(k.COLOR,0,S))}else V|=k.COLOR_BUFFER_BIT}U&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P!==null&&P.dispose(),we.dispose(),ce.dispose(),Y.dispose(),je.dispose(),Oe.dispose(),C.dispose(),ee.dispose(),G.dispose(),pe.dispose(),be.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",I_),ne.removeEventListener("sessionend",L_),Da.stop()};function Ye(A){A.preventDefault(),tu("WebGLRenderer: Context Lost."),F=!0}function Re(){tu("WebGLRenderer: Context Restored."),F=!1;let A=un.autoReset,U=re.enabled,X=re.autoUpdate,V=re.needsUpdate,W=re.type;Be(),un.autoReset=A,re.enabled=U,re.autoUpdate=X,re.needsUpdate=V,re.type=W}function xe(A){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Je(A){let U=A.target;U.removeEventListener("dispose",Je),sn(U)}function sn(A){us(A),Oe.remove(A)}function us(A){let U=Oe.get(A).programs;U!==void 0&&(U.forEach(function(X){Z.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,X,V,W,le){U===null&&(U=wi);let Se=W.isMesh&&W.matrixWorld.determinantAffine()<0,ue=OT(A,U,X,V,W);oe.setMaterial(V,Se);let _e=X.index,De=1;if(V.wireframe===!0){if(_e=G.getWireframeAttribute(X),_e===void 0)return;De=2}let He=X.drawRange,at=X.attributes.position,Ae=He.start*De,st=(He.start+He.count)*De;le!==null&&(Ae=Math.max(Ae,le.start*De),st=Math.min(st,(le.start+le.count)*De)),_e!==null?(Ae=Math.max(Ae,0),st=Math.min(st,_e.count)):at!=null&&(Ae=Math.max(Ae,0),st=Math.min(st,at.count));let Jt=st-Ae;if(Jt<0||Jt===1/0)return;pe.setup(W,V,ue,X,_e);let Rt,St=K;if(_e!==null&&(Rt=E.get(_e),St=te,St.setIndex(Rt)),W.isMesh)V.wireframe===!0?(oe.setLineWidth(V.wireframeLinewidth*Gi()),St.setMode(k.LINES)):St.setMode(k.TRIANGLES);else if(W.isLine){let kn=V.linewidth;kn===void 0&&(kn=1),oe.setLineWidth(kn*Gi()),W.isLineSegments?St.setMode(k.LINES):W.isLineLoop?St.setMode(k.LINE_LOOP):St.setMode(k.LINE_STRIP)}else W.isPoints?St.setMode(k.POINTS):W.isSprite&&St.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))St.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let kn=W._multiDrawStarts,Ee=W._multiDrawCounts,Xn=W._multiDrawCount,ht=_e?E.get(_e).bytesPerElement:1,Na=Oe.get(V).currentProgram.getUniforms();for(let On=0;On<Xn;On++)Na.setValue(k,"_gl_DrawID",On),St.render(kn[On]/ht,Ee[On])}else if(W.isInstancedMesh)St.renderInstances(Ae,Jt,W.count);else if(X.isInstancedBufferGeometry){let kn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,kn);St.renderInstances(Ae,Jt,Ee)}else St.render(Ae,Jt)};function P_(A,U,X,V){D!==null&&A.isNodeMaterial&&D.setObject(V,A),Yt===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===bt&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Ol(A,U,V),A.side=hi,A.needsUpdate=!0,Ol(A,U,V),A.side=bt):Ol(A,U,V)}this.compile=function(A,U,X=null){X===null&&(X=A),D!==null&&D.renderStart(A,U,X),y=Y.get(X),y.init(U),w.push(y),X.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),A!==X&&A.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),zi=this.localClippingEnabled,Yt=J.init(this.clippingPlanes,zi),Yt===!0&&J.setGlobalState(this.clippingPlanes,U),D!==null&&re.render(y.state.shadowsArray,X,U);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let le=W.material;if(le)if(Array.isArray(le))for(let Se=0;Se<le.length;Se++){let ue=le[Se];P_(ue,X,U,W),V.add(ue)}else P_(le,X,U,W),V.add(le)}),y=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(A,U,X=null){let V=this.compile(A,U,X);return new Promise(W=>{function le(){if(V.forEach(function(Se){let _e=Oe.get(Se).currentProgram;(_e===void 0||_e.isReady())&&V.delete(Se)}),V.size===0){W(A);return}setTimeout(le,10)}Bt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Eg=null;function UT(A){Eg&&Eg(A)}function I_(){Da.stop()}function L_(){Da.start()}let Da=new z1;Da.setAnimationLoop(UT),typeof self<"u"&&Da.setContext(self),this.setAnimationLoop=function(A){Eg=A,ne.setAnimationLoop(A),A===null?Da.stop():Da.start()},ne.addEventListener("sessionstart",I_),ne.addEventListener("sessionend",L_),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(A,U);let X=ne.enabled===!0&&ne.isPresenting===!0,V=P!==null&&($===null||X)&&P.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,$),y=Y.get(A,w.length),y.init(U),y.state.textureUnits=je.getTextureUnits(),w.push(y),Ot.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Cn.setFromArrayCamera(U):rt.setFromProjectionMatrix(Ot,Xi,U.reversedDepth),zi=this.localClippingEnabled,Yt=J.init(this.clippingPlanes,zi),M=ce.get(A,b.length),M.init(),b.push(M),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Se=R.xr.getDepthSensingMesh();Se!==null&&Tg(Se,U,-1/0,R.sortObjects)}Tg(A,U,0,R.sortObjects),M.finish(),D!==null&&D.updateLights(y.state.lightsArray),R.sortObjects===!0&&M.sort(Ke,nn),Hi=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Hi&&we.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Yt===!0&&J.beginShadows();let W=y.state.shadowsArray;if(re.render(W,A,U),Yt===!0&&J.endShadows(),(V&&P.hasRenderPass())===!1){let Se=M.opaque,ue=M.transmissive;if(y.setupLights(),U.isArrayCamera){let _e=U.cameras;if(ue.length>0)for(let De=0,He=_e.length;De<He;De++){let at=_e[De];N_(Se,ue,A,at)}Hi&&we.render(A);for(let De=0,He=_e.length;De<He;De++){let at=_e[De];D_(M,A,at,at.viewport)}}else ue.length>0&&N_(Se,ue,A,U),Hi&&we.render(A),D_(M,A,U)}$!==null&&H===0&&(je.updateMultisampleRenderTarget($),je.updateRenderTargetMipmap($)),V&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),pe.resetDefaultState(),q=-1,Q=null,w.pop(),w.length>0?(y=w[w.length-1],je.setTextureUnits(y.state.textureUnits),Yt===!0&&J.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,D!==null&&D.renderEnd()};function Tg(A,U,X,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Se=U.isArrayCamera?Cn:rt;if(!A.frustumCulled||A.intersectsFrustum(Se)){V&&Pn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ot);let ue=ee.update(A),_e=A.material;_e.visible&&M.push(A,ue,_e,X,Pn.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Se=U.isArrayCamera?Cn:rt;if(!A.frustumCulled||A.intersectsFrustum(Se)){let ue=ee.update(A),_e=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pn.copy(A.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Pn.copy(ue.boundingSphere.center)),Pn.applyMatrix4(A.matrixWorld).applyMatrix4(Ot)),Array.isArray(_e)){let De=ue.groups;for(let He=0,at=De.length;He<at;He++){let Ae=De[He],st=_e[Ae.materialIndex];st&&st.visible&&M.push(A,ue,st,X,Pn.z,Ae,U)}}else _e.visible&&M.push(A,ue,_e,X,Pn.z,null,U)}}}let le=A.children;for(let Se=0,ue=le.length;Se<ue;Se++)Tg(le[Se],U,X,V)}function D_(A,U,X,V){let{opaque:W,transmissive:le,transparent:Se}=A;y.setupLightsView(X),Yt===!0&&J.setGlobalState(R.clippingPlanes,X),V&&oe.viewport(ge.copy(V)),W.length>0&&lf(W,U,X),le.length>0&&lf(le,U,X),Se.length>0&&lf(Se,U,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function N_(A,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Ae=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new Vt(1,1,{generateMipmaps:!0,type:Ae?cn:di,minFilter:$i,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let le=y.state.transmissionRenderTarget[V.id],Se=V.viewport||ge;le.setSize(Se.z*R.transmissionResolutionScale,Se.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),_e=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(le),R.getClearColor(j),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Hi&&we.render(X);let He=R.toneMapping;R.toneMapping=fi;let at=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),Yt===!0&&J.setGlobalState(R.clippingPlanes,V),lf(A,X,V),je.updateMultisampleRenderTarget(le),je.updateRenderTargetMipmap(le),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let st=0,Jt=U.length;st<Jt;st++){let Rt=U[st],{object:St,geometry:kn,material:Ee,group:Xn}=Rt;if(Ee.side===bt&&St.layers.test(V.layers)){let ht=Ee.side;Ee.side=fn,Ee.needsUpdate=!0,F_(St,X,V,kn,Ee,Xn),Ee.side=ht,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(je.updateMultisampleRenderTarget(le),je.updateRenderTargetMipmap(le))}R.setRenderTarget(ue,_e,De),R.setClearColor(j,he),at!==void 0&&(V.viewport=at),R.toneMapping=He}function lf(A,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,le=A.length;W<le;W++){let Se=A[W],{object:ue,geometry:_e,group:De}=Se,He=Se.material;He.allowOverride===!0&&V!==null&&(He=V),ue.layers.test(X.layers)&&F_(ue,U,X,_e,He,De)}}function F_(A,U,X,V,W,le){D!==null&&W.isNodeMaterial&&D.setObject(A,W),A.onBeforeRender(R,U,X,V,W,le),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,U,X,V,A,le),W.transparent===!0&&W.side===bt&&W.forceSinglePass===!1?(W.side=fn,W.needsUpdate=!0,R.renderBufferDirect(X,U,V,W,A,le),W.side=hi,W.needsUpdate=!0,R.renderBufferDirect(X,U,V,W,A,le),W.side=bt):R.renderBufferDirect(X,U,V,W,A,le),A.onAfterRender(R,U,X,V,W,le)}function U_(A){let U=0;for(let X of A)X.texture!==null&&U++;return U}function Ol(A,U,X){U.isScene!==!0&&(U=wi);let V=Oe.get(A),W=y.state.lights,le=y.state.shadowsArray,Se=W.state.version,ue=Z.getParameters(A,W.state,le,U,X,y.state.lightProbeGridArray),_e=Z.getProgramCacheKey(ue),De=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,He),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",Je),De=new Map,V.programs=De,V.programVariants=new Map);let at=De.get(_e);if(at!==void 0){if(V.currentProgram===at&&V.lightsStateVersion===Se)return O_(A,ue),at}else ue.uniforms=Z.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,X,ue),A.onBeforeCompile(ue,R),at=Z.acquireProgram(ue,_e),De.set(_e,at),V.uniforms=ue.uniforms;let Ae=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ae.clippingPlanes=J.uniform),O_(A,ue),V.needsLights=zT(A),V.lightsStateVersion=Se,V.needsLights&&(Ae.ambientLightColor.value=W.state.ambient,Ae.sunLights.value=W.state.sun,Ae.sunLightShadows.value=W.state.sunShadow,Ae.directionalLights.value=W.state.directional,Ae.directionalLightShadows.value=W.state.directionalShadow,Ae.spotLights.value=W.state.spot,Ae.spotLightShadows.value=W.state.spotShadow,Ae.rectAreaLights.value=W.state.rectArea,Ae.ltc_1.value=W.state.rectAreaLTC1,Ae.ltc_2.value=W.state.rectAreaLTC2,Ae.pointLights.value=W.state.point,Ae.pointLightShadows.value=W.state.pointShadow,Ae.hemisphereLights.value=W.state.hemi,Ae.sunShadowMatrix.value=W.state.sunShadowMatrix,Ae.sunShadowCascade.value=W.state.sunShadowCascade,Ae.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ae.spotLightMatrix.value=W.state.spotLightMatrix,Ae.spotLightMap.value=W.state.spotLightMap,Ae.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=U_(y.state.lightProbeGridArray),V.currentProgram=at,V.uniformsList=null,at}function kT(A,U,X,V,W){let le=Oe.get(A),Se=le.currentProgram.id+","+V+","+W,ue=le.programVariants.get(Se);return ue===void 0?(ue=Ol(A,U,X),le.programVariants.set(Se,ue)):(le.currentProgram=ue,le.uniformsList=null,le.outputColorSpace=V,le.toneMapping=W),ue}function k_(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Gc.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function O_(A,U){let X=Oe.get(A);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function OT(A,U,X,V,W){U.isScene!==!0&&(U=wi),je.resetTextureUnits();let le=U.fog,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,ue=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ze.workingColorSpace,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=C.get(V.envMap||Se,_e),He=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!X.morphAttributes.position,st=!!X.morphAttributes.normal,Jt=!!X.morphAttributes.color,Rt=fi;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Rt=R.toneMapping);let St=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kn=St!==void 0?St.length:0,Ee=Oe.get(V),Xn=y.state.lights;if(Yt===!0&&(zi===!0||A!==Q)){let Lt=A===Q&&V.id===q;J.setState(V,A,Lt)}let ht=!1,Na=!1;V.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Xn.state.version||W.isBatchedMesh&&Ee.batching===!1||!W.isBatchedMesh&&Ee.batching===!0||W.isBatchedMesh&&Ee.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ee.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ee.instancing===!1||!W.isInstancedMesh&&Ee.instancing===!0||W.isSkinnedMesh&&Ee.skinning===!1||!W.isSkinnedMesh&&Ee.skinning===!0||W.isInstancedMesh&&Ee.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ee.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ee.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ee.instancingMorph===!1&&W.morphTexture!==null||Ee.envMap!==De||V.fog===!0&&Ee.fog!==le||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==J.numPlanes||Ee.numIntersection!==J.numIntersection)||Ee.vertexAlphas!==He||Ee.vertexTangents!==at||Ee.morphTargets!==Ae||Ee.morphNormals!==st||Ee.morphColors!==Jt||Ee.morphTargetsCount!==kn||Ee.numLightProbeGrids!==U_(y.state.lightProbeGridArray)?ht=!0:(Ee.outputColorSpace!==ue||Ee.toneMapping!==Rt)&&(Na=!0):(ht=!0,Ee.__version=V.version);let On=Ee.currentProgram;(ht===!0||Na===!0)&&(On=Na===!0?kT(V,U,W,ue,Rt):Ol(V,U,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,On,Ee));let uf=!1,Zr=!1,Fa=!1,ot=On.getUniforms(),wn=Ee.uniforms;if(oe.useProgram(On.program)&&(uf=!0,Zr=!0,Fa=!0),V.id!==q&&(q=V.id,Zr=!0),uf||Q!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(k,"projectionMatrix",A.projectionMatrix),ot.setValue(k,"viewMatrix",A.matrixWorldInverse);let hn=ot.map.cameraPosition;hn!==void 0&&hn.setValue(k,ls.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&ot.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,Zr=!0,Fa=!0)}if(Ee.needsLights&&(Xn.state.sunShadowMap.length>0&&ot.setValue(k,"sunShadowMap",Xn.state.sunShadowMap,je),Xn.state.directionalShadowMap.length>0&&ot.setValue(k,"directionalShadowMap",Xn.state.directionalShadowMap,je),Xn.state.spotShadowMap.length>0&&ot.setValue(k,"spotShadowMap",Xn.state.spotShadowMap,je),Xn.state.pointShadowMap.length>0&&ot.setValue(k,"pointShadowMap",Xn.state.pointShadowMap,je)),W.isSkinnedMesh){ot.setOptional(k,W,"bindMatrix"),ot.setOptional(k,W,"bindMatrixInverse");let Lt=W.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ot.setValue(k,"boneTexture",Lt.boneTexture,je))}W.isBatchedMesh&&(ot.setOptional(k,W,"batchingTexture"),ot.setValue(k,"batchingTexture",W._matricesTexture,je),ot.setOptional(k,W,"batchingIdTexture"),ot.setValue(k,"batchingIdTexture",W._indirectTexture,je),ot.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&ot.setValue(k,"batchingColorTexture",W._colorsTexture,je));let hs=X.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&N.update(W,X,On),(Zr||Ee.receiveShadow!==W.receiveShadow)&&(Ee.receiveShadow=W.receiveShadow,ot.setValue(k,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(wn.envMapIntensity.value=U.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=OP()),Zr){if(ot.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&BT(wn,Fa),le&&V.fog===!0&&se.refreshFogUniforms(wn,le),se.refreshMaterialUniforms(wn,V,de,Pe,y.state.transmissionRenderTarget[A.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Lt=_,hn=0;for(let As of y.state.lightProbeGridArray)As.texture!==null&&(Lt.textures[hn]=As.texture,Lt.min[hn]=As.boundingBox.min,Lt.max[hn]=As.boundingBox.max,Lt.resolution[hn]=As.resolution,Lt.intensity[hn]=As.intensity,hn++);for(let As in Lt)Lt[As].length=hn;wn.probesSH.value=Lt.textures,wn.probesMin.value=Lt.min,wn.probesMax.value=Lt.max,wn.probesResolution.value=Lt.resolution,wn.probesIntensity.value=Lt.intensity}Gc.upload(k,k_(Ee),wn,je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Gc.upload(k,k_(Ee),wn,je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(k,"center",W.center),ot.setValue(k,"modelViewMatrix",W.modelViewMatrix),ot.setValue(k,"normalMatrix",W.normalMatrix),ot.setValue(k,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Lt=V.uniformsGroups;for(let hn=0,As=Lt.length;hn<As;hn++){let z_=Lt[hn];be.update(z_,On),be.bind(z_,On)}}return On}function BT(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function zT(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,U,X){let V=Oe.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=U,Oe.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let X=Oe.get(A);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,X=0){$=A,B=U,H=X;let V=null,W=!1,le=!1;if(A){let ue=Oe.get(A);if(ue.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(k.FRAMEBUFFER,ue.__webglFramebuffer),ge.copy(A.viewport),ae.copy(A.scissor),Te=A.scissorTest,oe.viewport(ge),oe.scissor(ae),oe.setScissorTest(Te),q=-1;return}else if(ue.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(ue.__hasExternalTextures)je.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(ue.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let _e=A.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(le=!0);let De=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[U])?V=De[U][X]:V=De[U],W=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?V=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[X]:V=De,ge.copy(A.viewport),ae.copy(A.scissor),Te=A.scissorTest}else ge.copy(ke).multiplyScalar(de).round(),ae.copy(gt).multiplyScalar(de).round(),Te=kt;if(X!==0&&(V=I),oe.bindFramebuffer(k.FRAMEBUFFER,V)&&oe.drawBuffers(A,V),oe.viewport(ge),oe.scissor(ae),oe.setScissorTest(Te),W){let ue=Oe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,X)}else if(le){let ue=U;for(let _e=0;_e<A.textures.length;_e++){let De=Oe.get(A.textures[_e]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_e,De.__webglTexture,X,ue)}}else if(A!==null&&X!==0){let ue=Oe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ue.__webglTexture,X)}q=-1};function B_(A){let U=Oe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=zt.textureFormatReadable(A.format),U.__typeReadable=zt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,X,V,W,le,Se,ue=0){if(!(A&&A.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e){let De=oe.getBoundFramebuffer(k.READ_FRAMEBUFFER);oe.bindFramebuffer(k.READ_FRAMEBUFFER,_e);try{let He=A.textures[ue],at=He.format,Ae=He.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ue);let st=B_(He);if(st.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&X>=0&&X<=A.height-W&&k.readPixels(U,X,V,W,ie.convert(at),ie.convert(Ae),le)}finally{oe.bindFramebuffer(k.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,U,X,V,W,le,Se,ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e)if(U>=0&&U<=A.width-V&&X>=0&&X<=A.height-W){let De=oe.getBoundFramebuffer(k.READ_FRAMEBUFFER);oe.bindFramebuffer(k.READ_FRAMEBUFFER,_e);let He=A.textures[ue],at=He.format,Ae=He.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ue);let st=B_(He);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Jt),k.bufferData(k.PIXEL_PACK_BUFFER,le.byteLength,k.STREAM_READ),k.readPixels(U,X,V,W,ie.convert(at),ie.convert(Ae),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(k.READ_FRAMEBUFFER,De);let Rt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await d1(k,Rt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Jt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,le),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Jt),k.deleteSync(Rt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,X=0){let V=Math.pow(2,-X),W=Math.floor(A.image.width*V),le=Math.floor(A.image.height*V),Se=U!==null?U.x:0,ue=U!==null?U.y:0;je.setTexture2D(A,0),oe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Se,ue,W,le),oe.unbindTexture()},this.copyTextureToTexture=function(A,U,X=null,V=null,W=0,le=0){let Se,ue,_e,De,He,at,Ae,st,Jt,Rt=A.isCompressedTexture?A.mipmaps[le]:A.image;if(X!==null)Se=X.max.x-X.min.x,ue=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,He=X.min.y,at=X.isBox3?X.min.z:0;else{let ot=Math.pow(2,-W);Se=Math.floor(A.width*ot),ue=Math.floor(A.height*ot),A.isDataArrayTexture?_e=Rt.depth:A.isData3DTexture?_e=Math.floor(Rt.depth*ot):_e=1,De=0,He=0,at=0}V!==null?(Ae=V.x,st=V.y,Jt=V.z):(Ae=0,st=0,Jt=0);let St=ie.convert(U.format),kn=ie.convert(U.type),Ee;U.isData3DTexture?(je.setTexture3D(U,0),Ee=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(je.setTexture2DArray(U,0),Ee=k.TEXTURE_2D_ARRAY):(je.setTexture2D(U,0),Ee=k.TEXTURE_2D),oe.activeTexture(k.TEXTURE0),oe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let Xn=oe.getParameter(k.UNPACK_ROW_LENGTH),ht=oe.getParameter(k.UNPACK_IMAGE_HEIGHT),Na=oe.getParameter(k.UNPACK_SKIP_PIXELS),On=oe.getParameter(k.UNPACK_SKIP_ROWS),uf=oe.getParameter(k.UNPACK_SKIP_IMAGES);oe.pixelStorei(k.UNPACK_ROW_LENGTH,Rt.width),oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rt.height),oe.pixelStorei(k.UNPACK_SKIP_PIXELS,De),oe.pixelStorei(k.UNPACK_SKIP_ROWS,He),oe.pixelStorei(k.UNPACK_SKIP_IMAGES,at);let Zr=A.isDataArrayTexture||A.isData3DTexture,Fa=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ot=Oe.get(A),wn=Oe.get(U),hs=Oe.get(ot.__renderTarget),Lt=Oe.get(wn.__renderTarget);oe.bindFramebuffer(k.READ_FRAMEBUFFER,hs.__webglFramebuffer),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let hn=0;hn<_e;hn++)Zr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,W,at+hn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,le,Jt+hn)),k.blitFramebuffer(De,He,De+Se,He+ue,Ae,st,Ae+Se,st+ue,k.DEPTH_BUFFER_BIT,k.NEAREST);oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Oe.has(A)){let ot=Oe.get(A),wn=Oe.get(U);oe.bindFramebuffer(k.READ_FRAMEBUFFER,O),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let hs=0;hs<_e;hs++)Zr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.__webglTexture,W,at+hs):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ot.__webglTexture,W),Fa?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wn.__webglTexture,le,Jt+hs):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wn.__webglTexture,le),W!==0?k.blitFramebuffer(De,He,De+Se,He+ue,Ae,st,Ae+Se,st+ue,k.COLOR_BUFFER_BIT,k.NEAREST):Fa?k.copyTexSubImage3D(Ee,le,Ae,st,Jt+hs,De,He,Se,ue):k.copyTexSubImage2D(Ee,le,Ae,st,De,He,Se,ue);oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Fa?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ee,le,Ae,st,Jt,Se,ue,_e,St,kn,Rt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Ee,le,Ae,st,Jt,Rt.width,Rt.height,_e,St,Rt.data):k.texSubImage3D(Ee,le,Ae,st,Jt,Se,ue,_e,St,kn,Rt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,le,Ae,st,Se,ue,St,kn,Rt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,le,Ae,st,Rt.width,Rt.height,St,Rt.data):k.texSubImage2D(k.TEXTURE_2D,le,Ae,st,Se,ue,St,kn,Rt);oe.pixelStorei(k.UNPACK_ROW_LENGTH,Xn),oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ht),oe.pixelStorei(k.UNPACK_SKIP_PIXELS,Na),oe.pixelStorei(k.UNPACK_SKIP_ROWS,On),oe.pixelStorei(k.UNPACK_SKIP_IMAGES,uf),le===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Ee),oe.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){B=0,H=0,$=null,oe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var BP=new Float64Array(1),sk=new Int32Array(BP.buffer);function nb(n,e){if(e===D0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Hc||e===Pu){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Hc)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function $1(n){let e=new Map,t=new Map,i=n.clone();return Z1(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Z1(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Z1(n.children[i],e.children[i],t)}var fp=class extends Os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lb(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new hb(t)}),this.register(function(t){return new yb(t)}),this.register(function(t){return new _b(t)}),this.register(function(t){return new Mb(t)}),this.register(function(t){return new db(t)}),this.register(function(t){return new pb(t)}),this.register(function(t){return new mb(t)}),this.register(function(t){return new gb(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new bb(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new vb(t)}),this.register(function(t){return new xb(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new dp(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new dp(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wb(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=yr.extractUrlBase(e);a=yr.resolveURL(l,this.path)}else a=yr.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ic(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===iw){try{a[tt.KHR_BINARY_GLTF]=new Sb(e)}catch(f){s&&s(f);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ib(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case tt.KHR_MATERIALS_UNLIT:a[f]=new ob;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Eb(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[f]=new Tb;break;case tt.KHR_MESH_QUANTIZATION:a[f]=new Ab;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function zP(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function qt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ab=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new me(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Kn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new bs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new bu(u),l.distance=f;break;case"spot":l=new gu(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Gs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},ob=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,i){let s=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Kn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},cb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},lb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(s)}},ub=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},hb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},fb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},db=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Kn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,vt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},pb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},mb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(r[0],r[1],r[2],Kn),Promise.all(s)}},gb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},bb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(r[0],r[1],r[2],Kn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,vt)),Promise.all(s)}},xb=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},vb=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Jn:null}extendMaterialParams(e,t){let i=qt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},yb=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_b=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},Mb=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},dp=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},wb=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==es.TRIANGLES&&l.mode!==es.TRIANGLE_STRIP&&l.mode!==es.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let p of f){let x=new Ie,m=new L,g=new an,v=new L(1,1,1),S=new ja(p.geometry,p.material,h);for(let M=0;M<h;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),S.setMatrixAt(M,x.compose(m,g,v));let _=null;for(let M in c)if(M==="_COLOR_0"){let y=c[M];S.instanceColor=new Yi(y.array,y.itemSize,y.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let b=S.geometry;_=new dt,_.name=b.name;for(let w in b.attributes)_.setAttribute(w,b.attributes[w]);for(let w in b.morphAttributes)_.morphAttributes[w]=b.morphAttributes[w];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let w of b.groups)_.addGroup(w.start,w.count,w.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),S.geometry=_}let y=c[M];_.setAttribute(M,new Yi(y.array,y.itemSize,y.normalized))}Wt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},iw="glTF",ku=12,Q1={JSON:1313821514,BIN:5130562},Sb=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ku),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==iw)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ku,r=new DataView(e,ku),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Q1.JSON){let l=new Uint8Array(e,ku+a,o);this.content=i.decode(l)}else if(c===Q1.BIN){let l=ku+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Eb=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=Cb[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Cb[u]||u.toLowerCase();if(a[u]!==void 0){let h=i.accessors[e.attributes[u]],d=Xc[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}f(d)},o,l,Kn,h)})})}},Tb=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ab=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},pp=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,f=(i-t)/u,h=f*f,d=h*f,p=e*l,x=p-l,m=-2*d+3*h,g=d-h,v=1-m,S=g-h+f;for(let _=0;_!==o;_++){let M=a[x+_+o],y=a[x+_+c]*u,b=a[p+_+o],w=a[p+_]*u;r[_]=v*M+S*y+m*b+g*w}return r}},HP=new an,Rb=class extends pp{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return HP.fromArray(r).normalize().toArray(r),r}},es={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xc={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ew={9728:ft,9729:Ct,9984:Bc,9985:bd,9986:wu,9987:$i},tw={33071:qi,33648:bc,10497:Is},ib={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cb={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fa={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},GP={CUBICSPLINE:void 0,LINEAR:Ga,STEP:Ha},sb={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function VP(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),n.DefaultMaterial}function so(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Gs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function WP(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(i){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function qP(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function XP(n){let e,t=n.extensions&&n.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rb(t.attributes):e=n.indices+":"+rb(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+rb(n.targets[i]);return e}function rb(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Pb(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jP(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var KP=new Ie,Ib=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zP,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new pu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ic(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return so(r,o,s),Gs(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(yr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ib[s.type],o=Xc[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Qe(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ib[s.type],l=Xc[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==f){let g=Math.floor(h/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(v);S||(x=new l(o,g*d,s.count*d/u),S=new Wa(x,d/u),t.cache.add(v,S)),m=new aa(S,c,h%d/u,p)}else o===null?x=new l(s.count*c):x=new l(o,h,s.count*c),m=new Qe(x,c,p);if(s.sparse!==void 0){let g=ib.SCALAR,v=Xc[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new v(a[1],S,s.sparse.count*g),y=new l(a[2],_,s.sparse.count*c);o!==null&&(m=new Qe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,w=M.length;b<w;b++){let P=M[b];if(m.setX(P,y[b*c]),c>=2&&m.setY(P,y[b*c+1]),c>=3&&m.setZ(P,y[b*c+2]),c>=4&&m.setW(P,y[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=ew[h.magFilter]||Ct,u.minFilter=ew[h.minFilter]||$i,u.wrapS=tw[h.wrapS]||Is,u.wrapT=tw[h.wrapT]||Is,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ft&&u.minFilter!==Ct,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Gt(m);g.needsUpdate=!0,d(g)}),t.load(yr.resolveURL(h,r.path),x,void 0,p)})})}let f=u.then(function(h){return l===!0&&o.revokeObjectURL(c),Gs(h,a),h.userData.mimeType=a.mimeType||jP(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Ac,Yn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Tc,Yn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ln}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){let f=s[tt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new me(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Kn),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,vt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bt);let u=r.alphaMode||sb.OPAQUE;if(u===sb.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===sb.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==on&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==on&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==on){let f=r.emissiveFactor;o.emissive=new me().setRGB(f[0],f[1],f[2],Kn)}return r.emissiveTexture!==void 0&&a!==on&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,vt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Gs(f,r),t.associations.set(f,{materials:e}),r.extensions&&so(s,f,r),f})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return nw(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=XP(l),f=s[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=nw(new dt,l,t),l.mode===es.TRIANGLE_STRIP?h=h.then(d=>nb(d,Pu)):l.mode===es.TRIANGLE_FAN&&(h=h.then(d=>nb(d,Hc))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?VP(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=a[d],g,v=l[d];if(m.mode===es.TRIANGLES||m.mode===es.TRIANGLE_STRIP||m.mode===es.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&_?new qa(x,v):new et(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===es.LINES)g=new ru(x,v);else if(m.mode===es.LINE_STRIP)g=new Ka(x,v);else if(m.mode===es.LINE_LOOP)g=new au(x,v);else if(m.mode===es.POINTS)g=new Ji(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&qP(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Gs(g,r),m.extensions&&so(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&so(s,f[0],r),f[0];let h=new ct;r.extensions&&so(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new $t(ip.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Gs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let h=new Ie;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Xa(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],x=f[3],m=f[4],g=[];for(let S=0,_=h.length;S<_;S++){let M=h[S],y=d[S],b=p[S],w=x[S],P=m[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=i._createAnimationTracks(M,y,b,w,P);if(R)for(let F=0;F<R.length;F++)g.push(R[F])}let v=new du(r,void 0,g);return Gs(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,KP)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new L().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new oa:l.length>1?u=new ct:l.length===1?u=l[0]:u=new Wt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Gs(u,r),r.extensions&&so(i,u,r),r.matrix!==void 0){let f=new Ie;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new ct;i.name&&(r.name=s.createUniqueName(i.name)),Gs(r,i),i.extensions&&so(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?r.add($1(h)):r.add(h)}let l=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Yn||h instanceof Gt)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}fa[r.path]===fa.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(fa[r.path]){case fa.weights:u=br;break;case fa.rotation:u=xr;break;case fa.translation:case fa.scale:u=ca;break;default:i.itemSize===1?u=br:u=ca;break}let f=s.interpolation!==void 0?GP[s.interpolation]:Ga,h=this._getArrayFromAccessor(i);for(let d=0,p=c.length;d<p;d++){let x=new u(c[d]+"."+fa[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Pb(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof xr?Rb:pp;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function YP(n,e,t){let i=e.attributes,s=new Zt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let u=Pb(Xc[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let x=Pb(Xc[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Dt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function nw(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=Cb[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return Ze.workingColorSpace!==Kn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Gs(n,e),YP(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?WP(n,e.targets,t):n})}var sw=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),S=0;S<g.length;++S){var _=g.charCodeAt(S);v[S]=_>96?_-97:_>64?_-39:_+4}for(var M=0,S=0;S<g.length;++S)v[M++]=v[S]<60?i[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,M)}function c(g,v,S,_,M,y,b){var w=g.exports.sbrk,P=_+3&-4,R=w(P*M),F=w(y.length),D=new Uint8Array(g.exports.memory.buffer);D.set(y,F);var I=v(R,_,M,F,y.length);if(I==0&&b&&b(R,P,M),S.set(D.subarray(R,R+_*M)),w(R-w(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(S){var _=S.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(S),M=f.length;M<g;++M)f[M]=d(_);for(var M=g;M<f.length;++M)f[M].object.postMessage({});f.length=g,URL.revokeObjectURL(_)}function x(g,v,S,_,M){for(var y=f[0],b=1;b<f.length;++b)f[b].pending<y.pending&&(y=f[b]);return new Promise(function(w,P){var R=new Uint8Array(S),F=++h;y.pending+=g,y.requests[F]={resolve:w,reject:P},y.object.postMessage({id:F,count:g,size:v,source:R,mode:_,filter:M},[R.buffer])})}function m(g){var v=g.data;self.ready.then(function(S){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);c(S,S.exports[v.mode],_,v.count,v.size,v.source,S.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,S,_,M){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,S,_,r.exports[l[M]])},decodeIndexBuffer:function(g,v,S,_){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,S,_)},decodeIndexSequence:function(g,v,S,_){c(r,r.exports.meshopt_decodeIndexSequence,g,v,S,_)},decodeGltfBuffer:function(g,v,S,_,M,y){c(r,r.exports[u[M]],g,v,S,_,r.exports[l[y]])},decodeGltfBufferAsync:function(g,v,S,_,M){return f.length>0?x(g,v,S,u[_],l[M]):a.then(function(){var y=new Uint8Array(g*v);return c(r,r.exports[u[_]],y,g,v,S,r.exports[l[M]]),y})}}})();var ro=class{constructor(e=new L(0,0,0),t=new L(0,1,0),i=1){this.start=e,this.end=t,this.radius=i}clone(){return new this.constructor().copy(this)}set(e,t,i){return this.start.copy(e),this.end.copy(t),this.radius=i,this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this.radius=e.radius,this}getCenter(e){return e.copy(this.end).add(this.start).multiplyScalar(.5)}translate(e){return this.start.add(e),this.end.add(e),this}intersectsBox(e){return Lb(this.start.x,this.start.y,this.end.x,this.end.y,e.min.x,e.max.x,e.min.y,e.max.y,this.radius)&&Lb(this.start.x,this.start.z,this.end.x,this.end.z,e.min.x,e.max.x,e.min.z,e.max.z,this.radius)&&Lb(this.start.y,this.start.z,this.end.y,this.end.z,e.min.y,e.max.y,e.min.z,e.max.z,this.radius)}};function Lb(n,e,t,i,s,r,a,o,c){return(s-n<c||s-t<c)&&(n-r<c||t-r<c)&&(a-e<c||a-i<c)&&(e-o<c||i-o<c)}var vs=new L,Ou=new L,mp=new L,Bu=new L,$n=new In,Db=new Fc,JP=new Fc,gp=new Zt,bp=new Dt,zu=new ro,rw=new L,$P=new L,ZP=new L,QP=new L,aw=1e-10;function eI(n,e,t=null,i=null){let s=$P.copy(n.end).sub(n.start),r=ZP.copy(e.end).sub(e.start),a=QP.copy(e.start).sub(n.start),o=s.dot(r),c=s.dot(s),l=r.dot(r),u=r.dot(a),f=s.dot(a),h,d,p=c*l-o*o;if(Math.abs(p)<aw){let x=-u/l,m=(o-u)/l;h=Math.abs(x-.5)<Math.abs(m-.5)?0:1}else h=(f*l-u*o)/p;h=Math.max(0,Math.min(1,h)),d=(h*o-u)/l,(d<0||d>1)&&(d=Math.max(0,Math.min(1,d)),c>aw&&(h=Math.max(0,Math.min(1,(d*o+f)/c)))),t&&t.copy(s).multiplyScalar(h).add(n.start),i&&i.copy(r).multiplyScalar(d).add(e.start)}var xp=class n{constructor(e){this.box=e,this.bounds=new Zt,this.layers=new sa,this.trianglesPerLeaf=8,this.maxLevel=16,this.subTrees=[],this.triangles=[]}addTriangle(e){return this.bounds.min.x=Math.min(this.bounds.min.x,e.a.x,e.b.x,e.c.x),this.bounds.min.y=Math.min(this.bounds.min.y,e.a.y,e.b.y,e.c.y),this.bounds.min.z=Math.min(this.bounds.min.z,e.a.z,e.b.z,e.c.z),this.bounds.max.x=Math.max(this.bounds.max.x,e.a.x,e.b.x,e.c.x),this.bounds.max.y=Math.max(this.bounds.max.y,e.a.y,e.b.y,e.c.y),this.bounds.max.z=Math.max(this.bounds.max.z,e.a.z,e.b.z,e.c.z),this.triangles.push(e),this}calcBox(){return this.box=this.bounds.clone(),this.box.min.x-=.01,this.box.min.y-=.01,this.box.min.z-=.01,this}split(e){if(!this.box)return;let t=[],i=Ou.copy(this.box.max).sub(this.box.min).multiplyScalar(.5);for(let r=0;r<2;r++)for(let a=0;a<2;a++)for(let o=0;o<2;o++){let c=new Zt,l=vs.set(r,a,o);c.min.copy(this.box.min).add(l.multiply(i)),c.max.copy(c.min).add(i);let u=new n(c);u.trianglesPerLeaf=this.trianglesPerLeaf,u.maxLevel=this.maxLevel,t.push(u)}let s;for(;s=this.triangles.pop();)for(let r=0;r<t.length;r++)t[r].box.intersectsTriangle(s)&&t[r].triangles.push(s);for(let r=0;r<t.length;r++){let a=t[r].triangles.length;a>this.trianglesPerLeaf&&e<this.maxLevel&&t[r].split(e+1),a!==0&&this.subTrees.push(t[r])}return this}build(){return this.calcBox(),this.split(0),this}getRayTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getRayTriangles(e,t)}}triangleCapsuleIntersect(e,t){t.getPlane($n);let i=$n.distanceToPoint(e.start)-e.radius,s=$n.distanceToPoint(e.end)-e.radius;if(i>0&&s>0||i<-e.radius&&s<-e.radius)return!1;let r=Math.abs(i/(Math.abs(i)+Math.abs(s))),a=vs.copy(e.start).lerp(e.end,r);if(t.containsPoint(a))return{normal:$n.normal.clone(),point:a.clone(),depth:Math.abs(Math.min(i,s))};let o=e.radius*e.radius,c=Db.set(e.start,e.end),l=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let u=0;u<l.length;u++){let f=JP.set(l[u][0],l[u][1]);if(eI(c,f,mp,Bu),mp.distanceToSquared(Bu)<o)return{normal:mp.clone().sub(Bu).normalize(),point:Bu.clone(),depth:e.radius-mp.distanceTo(Bu)}}return!1}triangleBoxIntersect(e,t){if(Math.max(t.a.x,t.b.x,t.c.x)<e.min.x||Math.min(t.a.x,t.b.x,t.c.x)>e.max.x||Math.max(t.a.y,t.b.y,t.c.y)<e.min.y||Math.min(t.a.y,t.b.y,t.c.y)>e.max.y||Math.max(t.a.z,t.b.z,t.c.z)<e.min.z||Math.min(t.a.z,t.b.z,t.c.z)>e.max.z||!e.intersectsTriangle(t))return!1;t.getPlane($n),vs.x=$n.normal.x>0?e.min.x:e.max.x,vs.y=$n.normal.y>0?e.min.y:e.max.y,vs.z=$n.normal.z>0?e.min.z:e.max.z;let i=$n.distanceToPoint(vs),s={depth:-i,normal:$n.normal.clone(),point:vs.clone()};return s.point.addScaledVector(s.normal,-i),s}triangleSphereIntersect(e,t){if(t.getPlane($n),!e.intersectsPlane($n))return!1;let i=e.radius*e.radius,s=$n.projectPoint(e.center,vs);if(t.containsPoint(e.center))return{normal:$n.normal.clone(),point:s.clone(),depth:Math.abs($n.distanceToSphere(e))};let r=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let a=0;a<r.length;a++){Db.set(r[a][0],r[a][1]),Db.closestPointToPoint(s,!0,Ou);let o=Ou.distanceToSquared(e.center);if(o<i)return{normal:e.center.clone().sub(Ou).normalize(),point:Ou.clone(),depth:e.radius-Math.sqrt(o)}}return!1}getSphereTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getSphereTriangles(e,t)}}getBoxTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getBoxTriangles(e,t)}}getCapsuleTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getCapsuleTriangles(e,t)}}boxIntersect(e){gp.copy(e);let t=[],i,s=!1;this.getBoxTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleBoxIntersect(gp,t[r]))&&(s=!0,gp.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=gp.getCenter(rw).sub(e.getCenter(vs)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}sphereIntersect(e){bp.copy(e);let t=[],i,s=!1;this.getSphereTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleSphereIntersect(bp,t[r]))&&(s=!0,bp.center.add(i.normal.multiplyScalar(i.depth)));if(s){let r=bp.center.clone().sub(e.center),a=r.length();return{normal:r.normalize(),depth:a}}return!1}capsuleIntersect(e){zu.copy(e);let t=[],i,s=!1;this.getCapsuleTriangles(zu,t);for(let r=0;r<t.length;r++)(i=this.triangleCapsuleIntersect(zu,t[r]))&&(s=!0,zu.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=zu.getCenter(rw).sub(e.getCenter(vs)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}rayIntersect(e){let t=[],i,s,r=1e100;this.getRayTriangles(e,t);for(let a=0;a<t.length;a++){let o=e.intersectTriangle(t[a].a,t[a].b,t[a].c,!0,vs);if(o){let c=o.sub(e.origin).length();r>c&&(s=o.clone().add(e.origin),r=c,i=t[a])}}return r<1e100?{distance:r,triangle:i,position:s}:!1}fromGraphNode(e){return e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(t.isMesh===!0&&this.layers.test(t.layers)){let i,s=!1;t.geometry.index!==null?(s=!0,i=t.geometry.toNonIndexed()):i=t.geometry;let r=i.getAttribute("position");for(let a=0;a<r.count;a+=3){let o=new L().fromBufferAttribute(r,a),c=new L().fromBufferAttribute(r,a+1),l=new L().fromBufferAttribute(r,a+2);o.applyMatrix4(t.matrixWorld),c.applyMatrix4(t.matrixWorld),l.applyMatrix4(t.matrixWorld),this.addTriangle(new ra(o,c,l))}s&&i.dispose()}}),this.build(),this}clear(){return this.box=null,this.bounds.makeEmpty(),this.subTrees.length=0,this.triangles.length=0,this}};var tI=6,Nb=new Fs,ow=new L,vp=class extends xp{build(){let e=this.triangles,t=e.length,i=new Float64Array(t*6),s=this.ids=Uint32Array.from({length:t},(o,c)=>c),r=[];e.forEach(({a:o,b:c,c:l},u)=>{i.set([Math.min(o.x,c.x,l.x),Math.min(o.y,c.y,l.y),Math.min(o.z,c.z,l.z),Math.max(o.x,c.x,l.x),Math.max(o.y,c.y,l.y),Math.max(o.z,c.z,l.z)],u*6)});let a=(o,c)=>{let l=r.length/9,u=[1e9,1e9,1e9,-1e9,-1e9,-1e9],f=[1e9,1e9,1e9,-1e9,-1e9,-1e9];r.push(0,0,0,0,0,0,0,0,0);for(let p=o;p<c;p++){let x=s[p]*6;for(let m=0;m<3;m++){u[m]=Math.min(u[m],i[x+m]),u[m+3]=Math.max(u[m+3],i[x+m+3]);let g=i[x+m]+i[x+m+3];f[m]=Math.min(f[m],g),f[m+3]=Math.max(f[m+3],g)}}let h=o,d=0;if(c-o<=tI)h=o,d=c-o;else{let p=0;for(let m of[1,2])f[m+3]-f[m]>f[p+3]-f[p]&&(p=m);s.subarray(o,c).sort((m,g)=>i[m*6+p]+i[m*6+p+3]-i[g*6+p]-i[g*6+p+3]||m-g);let x=o+c>>1;h=a(o,x),d=-a(x,c)}return r.splice(l*9,9,...u,h,d,0),l};return t&&a(0,t),this.nodes=Float64Array.from(r),this.boxes=i,this.stack=[],this}getCapsuleTriangles(e,t){let i=this.nodes;if(!i.length)return;let s=e.radius,r=e.start,a=e.end,o=Math.min(r.x,a.x)-s,c=Math.min(r.y,a.y)-s,l=Math.min(r.z,a.z)-s,u=Math.max(r.x,a.x)+s,f=Math.max(r.y,a.y)+s,h=Math.max(r.z,a.z)+s,d=this.boxes,p=this.stack,x=[];for(p.push(0);p.length;){let m=p.pop()*9;if(i[m]>u||i[m+3]<o||i[m+1]>f||i[m+4]<c||i[m+2]>h||i[m+5]<l)continue;let g=i[m+6],v=i[m+7];if(v<0){p.push(g,-v);continue}for(let S=g;S<g+v;S++){let _=this.ids[S],M=_*6;d[M]<=u&&d[M+3]>=o&&d[M+1]<=f&&d[M+4]>=c&&d[M+2]<=h&&d[M+5]>=l&&x.push(_)}}x.sort((m,g)=>m-g);for(let m of x)t.push(this.triangles[m])}blocked(e,t){let i=[];this.getCapsuleTriangles({start:e,end:t,radius:0},i);let s=e.distanceTo(t);return Nb.origin.copy(e),Nb.direction.subVectors(t,e).normalize(),i.some(r=>Nb.intersectTriangle(r.a,r.b,r.c,!1,ow)&&ow.distanceTo(e)<s)}};var cw=globalThis.createImageBitmap?.bind(globalThis),Fb=window.FILES||{},uw=n=>{Fb={...Fb,...n}},nI=n=>new Promise(e=>setTimeout(e,n));async function Nt(n,e){let t=document.querySelector(`script.pack[data-n="${n}"]`);if(t){let r=atob(t.textContent),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a}let[i,s]=Fb[n];for(let r=0;;r++)try{let a=await fetch(i);if(!a.ok)throw new Error(i+" "+a.status);if(!e||!a.body)return new Uint8Array(await a.arrayBuffer());let o=[],c=a.body.getReader(),l=0;for(;;){let{done:f,value:h}=await c.read();if(f)break;o.push(h),l+=h.length,e(Math.min(1,l/s))}let u=new Uint8Array(l);l=0;for(let f of o)u.set(f,l),l+=f.length;return u}catch(a){if(r===3)throw a;await nI(500*2**r)}}var Er=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function yp(n){let e=new Blob([n],{type:"image/avif"});if(cw)try{return await cw(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}let t=new Image;t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}return t}var lw=new Map,jc=null;function iI(){if(!jc){jc=document.createElement("canvas"),jc.width=jc.height=1;let n=jc.getContext("2d");n.fillStyle="rgb(128,128,255)",n.fillRect(0,0,1,1)}return jc}function da(n,e=!1){let t=lw.get(n);return t||(t=new Gt(e?iI():void 0),t.name=n,t.flipY=!1,/^(light|night):/.test(n)?(t.channel=1,t.generateMipmaps=!1,t.minFilter=Ct):t.wrapS=t.wrapT=Is,e?t.needsUpdate=!0:t.colorSpace=vt,lw.set(n,t)),t}var _p=async(n,e)=>{let t=da(n);t.image=await yp(e),t.needsUpdate=!0};function sI(n,e,t){e.dispose(),e.image=t,e.needsUpdate=!0,n.initTexture(e),t.close?.()}async function Ub(n,e){let t=[],i=0,s=!0,r=()=>{},a=async()=>{for(;i<e.length;){let l=e[i++];try{t.push([l,await yp(await Nt(l))])}catch(u){console.warn("no picture "+l,u)}r()}},c=(async()=>{let l=performance.now();for(;s||t.length;){if(!t.length){await new Promise(h=>r=h);continue}await new Promise(h=>{let d=setTimeout(h,200);requestAnimationFrame(()=>{clearTimeout(d),h()})});let u=performance.now(),f=Math.max(4,Math.min(60,(u-l)*.1));l=u;do{let[h,d]=t.shift();sI(n,da(h),d)}while(t.length&&performance.now()-u<f)}})();await Promise.all(Array.from({length:6},a)),s=!1,r(),await c}var Gu=class n extends et{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new me(t.color):new me(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new In,f=new L,h=new L,d=new L,p=new Ie,x=new L(0,0,-1),m=new We,g=new L,v=new L,S=new We,_=new Ie,M=new Vt(r,a,{samples:l,type:cn}),y=new yt({name:c.name!==void 0?c.name:"unspecified",uniforms:sp.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});y.uniforms.tDiffuse.value=M.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=_,this.material=y,this.onBeforeRender=function(b,w,P){let R=this.getReflectionCamera(P);if(h.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(P.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),g.subVectors(h,d),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(h),p.extractRotation(P.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(h,x),v.reflect(f).negate(),v.add(h),R.position.copy(g),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(f),R.lookAt(v),R.far=P.far,R.updateMatrixWorld(),R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(R.projectionMatrix),_.multiply(R.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=R.projectionMatrix;R.isOrthographicCamera?(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-P.far,S.w=1):(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-1,S.w=(1+D.elements[10])/D.elements[14]),m.multiplyScalar(2/m.dot(S)),D.elements[2]=m.x,D.elements[6]=m.y,R.isOrthographicCamera?(D.elements[10]=m.z-o,D.elements[14]=m.w-1):(D.elements[10]=m.z+1-o,D.elements[14]=m.w),i.visible=!1;let I=b.getRenderTarget(),O=b.xr.enabled,z=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(M),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(w,R),b.xr.enabled=O,b.shadowMap.autoUpdate=z,b.setRenderTarget(I);let B=P.viewport;B!==void 0&&b.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=()=>{super.dispose(),M.dispose(),i.material.dispose()},this.getReflectionCamera=function(b){let w=this._reflectionCameras.get(b);return w===void 0&&(w=b.clone(),this._reflectionCameras.set(b,w)),w}}};Gu.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var nl={};ci(nl,{S:()=>ns,chime:()=>ox,hop:()=>rx,kit:()=>CI,land:()=>ax,rest:()=>Zu,setup:()=>ux,sit:()=>tl,slosh:()=>Op,splash:()=>kp,toggle:()=>Ju,treat:()=>Ci,update:()=>$u,walker:()=>ix});var jb={};ci(jb,{GLSL:()=>Yc,L:()=>Pt,SKY:()=>Zn,TOWER:()=>Pp,WINDOWS:()=>oo,dome:()=>Gb,go:()=>qb,hour:()=>Kc,lamps:()=>Vb,needsDay:()=>Hb,needsNight:()=>Rp,noon:()=>Xb,now:()=>mt,plain:()=>Cp,shine:()=>Ap,tick:()=>Wb});var zb=(n,e,t)=>n+(e-n)*t,Vu=(n,e,t)=>n.map((i,s)=>zb(i,e[s],t)),pw=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),ts=(n,e,t)=>{let i=pw((t-n)/(e-n));return i*i*(3-2*i)},kb=/^(\d{1,2})(?::(\d\d))?$/.exec(new URLSearchParams(location.search).get("time")??""),Wu=kb?+kb[1]%24+ +(kb[2]??0)/60:null,rI=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Casablanca",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),mw=()=>{if(Wu!==null)return Wu;let[n,e,t]=rI.format(new Date).split(":").map(Number);return n+e/60+t/3600},Kc=mw(),Zn=new Float32Array(32),Pt={sky:{value:Zn},led:{value:0},glow:{value:0},tower:{value:0},rooms:{value:0},gain:{value:1},inside:{day:{value:new me(1,1,1)},warm:{value:new me},white:{value:new me},air:{value:new me}},outside:{day:{value:new me(1,1,1)},warm:{value:new me},white:{value:new me},air:{value:new me}},park:{day:{value:new me(1,1,1)},warm:{value:new me},white:{value:new me},air:{value:new me}}},Yc=`
uniform vec4 uSky[8];
vec3 skyAt(vec3 d){float y=clamp(d.y,0.,1.); vec3 c=mix(uSky[0].rgb,uSky[1].rgb,pow(y,.6)); float s=dot(normalize(d.xz+vec2(1e-5)),normalize(uSky[3].xz+vec2(1e-5)))*.5+.5; return c+uSky[2].rgb*(pow(s,6.)*exp(-y*uSky[2].w)+.16*s*exp(-y*uSky[2].w*.45));}
`,Mp=[[30,[1.35,1.75,2.2],[.13,.36,1.15],[0,0,0],5,0,[1.6,1.6,1.6],0,1,[.79,.9,1.1]],[13,[1.5,1.68,1.9],[.125,.33,1.02],[.55,.3,.08],5,.15,[2.2,1.75,1.3],0,1,[.72,.78,.92]],[5,[1.18,1.02,1],[.1,.23,.66],[2.6,1.05,.2],4.2,.8,[2.7,1.25,.5],0,1.05,[.5,.48,.56]],[0,[.6,.38,.42],[.05,.1,.3],[3.6,1.05,.1],3.6,1,[2.3,.6,.22],0,1.12,[.27,.22,.29]],[-5,[.21,.14,.2],[.022,.036,.115],[1.45,.36,.05],4.4,.9,[.72,.15,.1],.25,1.55,[.095,.075,.115]],[-11,[.068,.048,.062],[.0085,.0125,.032],[.17,.06,.035],5,.5,[.1,.045,.055],.8,2,[.04,.036,.05]],[-18,[.044,.032,.033],[.0048,.0068,.0155],[.012,.006,.004],5,.32,[.045,.034,.034],1,2.3,[.032,.032,.044]]];function aI(n){let e=0;for(;e<Mp.length-2&&n<Mp[e+1][0];)e++;let t=Mp[e],i=Mp[e+1],s=pw((t[0]-n)/(t[0]-i[0]));return t.map((r,a)=>Array.isArray(r)?Vu(r,i[a],s):zb(r,i[a],s))}var oI=Math.atan2(.85,.53),cI=62*Math.PI/180,hw=n=>{let e=(n-6)/12,t=Math.sin(e*Math.PI)*cI,i=oI+e*Math.PI;return[Math.cos(i)*Math.cos(t),Math.sin(t),Math.sin(i)*Math.cos(t)]},mt={e:90,sun:1,lamps:0,open:1,morning:!1},Sp=[1.3,.7,.27],gw=[.74,.92,1.2],fw=[1.03,1,.93];function Ep(n){let e=62*Math.sin((n-6)/12*Math.PI),t=n<12,i=aI(e),s=hw(n),r=hw((n+12)%24),a=(p,x,m)=>Zn.set([...x,m],p*4),o=t?ts(-.5,9,e):ts(1.5,14,e),c=t?Vu([1.08,.62,.34],[1,1,1],ts(2,26,e)):Vu([1.06,.7,.42],[1,1,1],ts(4,26,e)),l=t?1-ts(-3,1,e):1-ts(0,2.2,e),u=ts(-4,-14,e);a(0,i[1],i[5]),a(1,i[2],i[7]),a(2,i[3],i[4]),a(3,s,ts(-1.2,.4,e)),a(4,r,u),a(5,i[6],Zn[23]),a(6,Vu(i[9].map(p=>p*1.05),[1,1,1],o),o),a(7,Vu([5,1.5,.28],[14,12.5,10],ts(0,22,e)),0),Object.assign(mt,{e,sun:o,lamps:l,open:i[8],morning:t});let f=i[9],h=1-o,d=(p,x,m,g,v)=>{p.day.value.setRGB(...c.map(S=>S*o)),p.air.value.setRGB(...f.map(S=>S*x*h)),p.warm.value.setRGB(...g.map(S=>S*m)),p.white.value.setRGB(...v.map(S=>S*m))};d(Pt.inside,2,h*1.9,Sp,fw),d(Pt.park,1,h,Sp,fw),d(Pt.outside,1,l,Sp,gw),Pt.led.value=l,Pt.glow.value=l,Pt.tower.value=l,Pt.rooms.value=t?1-ts(-8,2,e):1-ts(-7,3,e),Pt.gain.value=zb(3.5,1,o)}var lI=new me(.5,.66,1);function Ap(n,e){let t=mt.e,i=ts(-6,-16,t)*.1;n.intensity=e*mt.sun+i,n.color.setRGB(1,.93,.82),mt.sun>0?n.color.multiply(Pt.outside.day.value.clone().multiplyScalar(1/mt.sun)):n.color.copy(lI)}var Rp=()=>mt.sun<1||mt.e<34&&!mt.morning||mt.morning&&mt.e<0,Hb=()=>mt.sun>0||mt.morning&&mt.e>-14,uI=`
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.; for(int i=0;i<5;i++){s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5;} return s;}
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx);}
`,bw=null;function Gb(n){let e=new yt({side:fn,depthWrite:!1,uniforms:{uSky:Pt.sky,uTint:{value:new me(1,1,1)},uPlain:{value:0}},vertexShader:"varying vec3 vD; void main(){vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD; uniform vec3 uTint; uniform float uPlain; ${Yc}${uI}
    void main(){vec3 d=normalize(vD), c=skyAt(d); float up=smoothstep(-.01,.03,d.y), T=uSky[5].w;
     if(uPlain<.5){
      float s=dot(d,uSky[3].xyz), m=dot(d,uSky[4].xyz);
      if(uSky[1].w>.01&&d.y>0.){vec3 q=d*150., i=floor(q), r=h3(i); if(r.x>.968){vec3 o=fract(q)-.5-(h3(i+7.)-.5)*.5; float big=pow(fract(r.x*331.),6.); c+=mix(vec3(1.,.82,.62),vec3(.72,.85,1.),r.y)*(.10+.9*big)*smoothstep(.17+.12*big,.0,length(o))*uSky[1].w*smoothstep(0.,.25,d.y)*(.8+.2*sin(T*(2.+3.*r.z)+r.y*40.))*.75;}}
      if(uSky[4].w>.01){vec3 M=uSky[4].xyz, a=normalize(cross(M,vec3(0.,1.,0.))); vec2 p=vec2(dot(d,a),dot(d,cross(a,M)))/.0165; float r=length(p); if(m>0.){float face=smoothstep(1.,.93,r)*(.62+.55*fbm(p*1.7+4.))*(1.-.25*r*r); c+=vec3(1.25,1.2,1.08)*uSky[4].w*up*(face*1.5+.050*exp(-(r-1.)*.35)*step(1.,r)+.012*exp(-r*.06));}}
      if(uSky[3].w>.01){c+=uSky[7].rgb*uSky[3].w*up*(smoothstep(.99990,.99995,s)*2.+.10*pow(max(s,0.),900.)+.018*pow(max(s,0.),60.));}
     }
     if(uSky[0].w>.01&&d.y>0.){vec2 p=d.xz/(d.y+.16)*1.25+vec2(T*.0011,T*.0006); float a=fbm(p*.8+2.), b=fbm(p*vec2(5.,7.)+a*3.), e=smoothstep(.44,.64,a*.42+b*.62)*smoothstep(.0,.10,d.y)*uSky[0].w; vec2 k=normalize(uSky[3].xz+vec2(1e-5)); float to=dot(normalize(d.xz+vec2(1e-5)),k)*.5+.5; float up_=smoothstep(.0,.9,d.y); vec3 w=mix((uSky[0].rgb+uSky[1].rgb)*.42+uSky[5].rgb*.10,uSky[5].rgb*(.45+.9*b),clamp(pow(to,2.6)*(1.-.45*up_)+.10,0.,1.)); c=mix(c,w,e*.85);}   // small torn clouds, lit from below
     gl_FragColor=vec4(c*uTint,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});e.color=e.uniforms.uTint.value,bw=e;let t=new et(new Ya(640,32,24),e);return t.renderOrder=-1,t.frustumCulled=!1,n.add(t),n.userData.sky=t,t}var Cp=n=>{bw.uniforms.uPlain.value=n?1:0},mn={x:-170,z:-150,w:440,h:760},Ob=new Uint16Array(mn.w*mn.h*4),ao=new Ki(Ob,mn.w,mn.h,En,cn);ao.magFilter=ao.minFilter=Ct;ao.needsUpdate=!0;ao.clone=()=>ao;var Tp=new Float32Array(8);function hI(){let n=Ge,e=(t,i,s)=>{if(!n[t].includes(i))throw new Error("three.js changed "+t);n[t]=n[t].replace(i,s)};e("fog_pars_vertex","varying float vFogDepth;","varying float vFogDepth; varying vec3 vFogAt;"),e("fog_vertex","vFogDepth = - mvPosition.z;","vFogDepth = - mvPosition.z; vFogAt = mvPosition.xyz;"),e("fog_pars_fragment","varying float vFogDepth;",`varying float vFogDepth; varying vec3 vFogAt; uniform sampler2D uField; uniform vec4 uLamps[2];
`+Yc),e("fog_fragment","gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );",`if(fogFactor>0.){vec3 fogC=skyAt(normalize((vec4(vFogAt,0.)*viewMatrix).xyz));
  #ifdef TONE_MAPPING
   fogC=toneMapping(fogC);
  #endif
   gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(vec4(fogC,1.)).rgb,fogFactor);}`),n.lights_fragment_begin+=`
#if defined( USE_FOG ) && defined( RE_IndirectDiffuse ) && !defined( USE_LIGHTMAP )
 if(uLamps[0].w>0.){irradiance+=uLamps[0].w*vec3(.17,.16,.18); vec3 at=cameraPosition+(vec4(vFogAt,0.)*viewMatrix).xyz; vec2 f=(at.xz-vec2(${mn.x}.,${mn.z}.))/vec2(${mn.w}.,${mn.h}.); if(at.y>-.4&&all(greaterThan(f,vec2(0.)))&&all(lessThan(f,vec2(1.)))){vec2 l=texture2D(uField,f).rg; irradiance+=(l.r*uLamps[0].rgb+l.g*uLamps[1].rgb)*(1.-.75*smoothstep(3.,9.,at.y));}}
#endif
`;for(let t of Object.values(Zi))t.uniforms?.fogColor&&Object.assign(t.uniforms,{uSky:{value:Zn},uField:{value:ao},uLamps:{value:Tp}})}var Vs=null,dw=[.62,.8,.7,1.5,0,.3,.55];function Vb(n,e){let t=new Float32Array(mn.w*mn.h*2),i=17;for(let[u,f,h,d,p,x]of n){let m=u-mn.x,g=-f-mn.z,v=Math.max(1,h-1.1);if(!(h>7.2&&d===5||h>3.6&&d===5&&f<-200)&&!0)for(let _=Math.max(0,Math.floor(g-i));_<Math.min(mn.h,g+i);_++)for(let M=Math.max(0,Math.floor(m-i));M<Math.min(mn.w,m+i);M++){let y=(M+.5-m)**2+(_+.5-g)**2;if(y>i*i)continue;let b=M+mn.x+.5,w=-(_+mn.z+.5);b>-1&&b<44&&w>4.3&&w<20||(t[(_*mn.w+M)*2+p]+=(d===4?.22:1)*x/(4*Math.PI)/(y+v*v)*.36*(1-y/i/i))}}let s=Za.toHalfFloat;for(let u=0;u<mn.w*mn.h;u++)Ob[u*4]=s(t[u*2]),Ob[u*4+1]=s(t[u*2+1]);ao.needsUpdate=!0;let r=n.filter(u=>dw[u[3]]>0),a=new dt,o=new Float32Array(r.length*3),c=new Float32Array(r.length*4);r.forEach(([u,f,h,d,p],x)=>{o.set([u,h,-f],x*3),c.set([...p?gw:Sp,dw[d]],x*4)}),a.setAttribute("position",new Qe(o,3)),a.setAttribute("look",new Qe(c,4));let l=new yt({transparent:!0,depthWrite:!1,blending:to,uniforms:{uOn:Pt.glow,uH:{value:600}},vertexShader:"attribute vec4 look; uniform float uH,uOn; varying vec3 vC; varying float vR; void main(){vec4 p=modelViewMatrix*vec4(position,1.); float d=length(p.xyz); p.xyz*=1.-min(.35/max(d,.5),.6); gl_Position=projectionMatrix*p; float s=look.w*2.*uH*projectionMatrix[1][1]*.5/max(.3,-p.z); gl_PointSize=uOn<.01?0.:clamp(s,5.,900.); vR=clamp(.11,1.3/gl_PointSize,.3); vC=look.rgb*uOn*exp(-d*.004)*min(1.,s/3.);}",fragmentShader:`varying vec3 vC; varying float vR; void main(){float r=length(gl_PointCoord*2.-1.); if(r>1.)discard; float e=(1.-r)*(1.-r); gl_FragColor=vec4(vC*(5.*smoothstep(vR*1.5,vR*.6,r)+.42*e*e+.10*e),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});Vs=new Ji(a,l),Vs.frustumCulled=!1,Vs.renderOrder=4,Vs.onBeforeRender=u=>{let f=u.getRenderTarget();l.uniforms.uH.value=f?f.height:u.domElement.height,l.uniformsNeedUpdate=!0},e.add(Vs)}var xw=`float rnd1(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
`,fI=`vec3 lit(float r){return r<.62?vec3(1.,.93,.80):r<.88?vec3(1.,.70,.38):vec3(.80,.92,1.);}
`,oo={uniforms:{uRooms:Pt.rooms},head:`uniform float uRooms;
`+xw+fI,house:`vec3 vW=cameraPosition+(vec4(vFogAt,0.)*viewMatrix).xyz;
`,strip:"{vec2 w=vMapUv; float b=floor(w.x), p=fract(w.x)*6.; vec3 id=vec3(b+floor(vW.x*.013)*31.,floor((vW.y-.2)/1.62),floor(vW.z*.013)*17.+3.); float r=rnd1(id), on=step(r,.20*uRooms+.0001)*step(.01,uRooms), f=min(fract(p),1.-fract(p)); float v=fract(w.y); totalEmissiveRadiance+=lit(rnd1(id+5.))*on*smoothstep(.02,.05,f)*smoothstep(.0,.02,min(v,1.-v))*smoothstep(.005,.02,abs(v-.32))*(.55+.35*rnd1(id+vec3(floor(p),9.,1.)))*(1.05-.5*v);}",pane:"{vec3 g=normalize(cross(dFdx(vW),dFdy(vW))); if(abs(g.y)<.5){vec3 id=vec3(floor(vW.x/2.7),floor((vW.y+.35)/3.4),floor(vW.z/2.7)); float r=rnd1(id+.5); totalEmissiveRadiance+=lit(rnd1(id+5.))*step(r,.30*uRooms)*step(.01,uRooms)*.62;}}"},Pp={uniforms:{uTower:Pt.tower,uSky:Pt.sky},head:`uniform float uTower;
`+xw,code:"if(uTower>.01){vec2 q=fract(vMapUv)*vec2(512.,1024.); float px=max(length(dFdx(vMapUv)*vec2(512.,1024.)),length(dFdy(vMapUv)*vec2(512.,1024.))), j=floor((q.y-3.)/38.), o=mod(j,2.)*14., i=floor((q.x-o+.5)/73.); vec2 c=vec2(36.+i*73.+o,22.+j*38.); if(i>=0.&&i<7.&&j>=0.&&j<26.){vec3 a=textureLod(map,c/vec2(512.,1024.),0.).rgb; float hole=1.-smoothstep(.02,.06,a.r), T=uSky[5].w, r=rnd1(vec3(i,j,floor(vMapUv.y)*3.+7.)), s=T*(.5+.9*r)+r*50., k=floor(s), on=mix(step(.32,rnd1(vec3(i,j,k))),step(.32,rnd1(vec3(i,j,k+1.))),smoothstep(.6,1.,fract(s))), wave=.5+.5*sin(j*.42-T*1.7+.5*sin(i*1.3+T*.6)), R=max(9.5,px*1.1), e=length(q-c); totalEmissiveRadiance+=vec3(1.,.97,.90)*uTower*hole*(.10+on*(.45+1.1*wave*wave))*(3.6*smoothstep(R,R*.45,e)*min(1.,pow(9.5/R,1.2))+.22*exp(-e*e/420.));}}"},Bb=-1,wp=null,dI=()=>[mt.sun,mt.lamps*.6,Math.log2(.001+Zn[0]+Zn[1]+Zn[2])*.35];function Wb(n,e){Zn[23]=n;let t=Math.floor(n);(t!==Bb||Wu!==null&&Kc!==Wu)&&(Bb=t,Kc=mw(),Ep(Kc),Tp.set([...Pt.outside.warm.value.toArray().map(s=>s*Math.PI),mt.lamps,...Pt.outside.white.value.toArray().map(s=>s*Math.PI),0]));let i=dI();if(!wp||i.some((s,r)=>Math.abs(s-wp[r])>.09)){let s=!wp;wp=i,s||e()}}function qb(n){Wu=n??null,Bb=-1}function Xb(n){let e=Kc,t=Zn[23],i=Vs?.visible;Ep(12),Tp[3]=0,Vs&&(Vs.visible=!1);try{n()}finally{Ep(e),Zn[23]=t,Tp[3]=mt.lamps,Vs&&(Vs.visible=i)}}hI();Ep(Kc);var Tw=["stepsout","stepsrun","stepsgrass","stepsin","stepscab","dooropen","doorshut","slideopen","slideshut","cubicleopen","cubicleshut","liftopen","liftshut","bulbul"],pI=["fountain","leaves","wind","air","ride"],mI={bulbul:4,stepsin:.5,stepsout:.5,stepsrun:.5,stepsgrass:.5,stepscab:.5},pa=32e3,Dp=Math.PI*2,Xu=(n,e,t)=>Math.max(e,Math.min(t,n)),It=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Ne=null,lo,Fp,Qc,ju,Ri=!1,co=null,ga={},Qt={},Ws={jets:[],trees:[],hums:[],racks:[],macs:[]},Jb=[],ma=null,Ip=null,Jc=0,el=1,$b=0,vw={},yw=new WeakMap,$c=.5,Qn={door:0,dir:0,go:null,want:[],hold:0},Lp=0;try{Ri=localStorage.getItem("muted")==="1"}catch{}var Zb=n=>{let e=new Float32Array(n);for(let t=0;t<n;t++)e[t]=Math.random()*2-1;return e};function Aw(n,e){let t=1-Math.exp(-Dp*e/pa),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]=i;return n}function gI(n,e){let t=1-Math.exp(-Dp*e/pa),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]-=i;return n}function Rw(n,e){let t=0;for(let s of n)t+=s*s;let i=e/Math.sqrt(t/n.length||1);for(let s=0;s<n.length;s++)n[s]*=i;return n}function Qb(n,e=.5,t=pa){let i=Math.floor(e*t),s=n.length-i,r=n.slice(0,s);for(let a=0;a<i;a++){let o=a/i;r[a]=n[a]*Math.sqrt(o)+n[s+a]*Math.sqrt(1-o)}return r}function Cw(){let n=t=>Math.floor((t+.5)*pa);return{fan:(t=>[Qb(t()),Qb(t())])(()=>{let t=Rw(Aw(gI(Zb(n(5)),350),1900),.1);for(let i=0;i<t.length;i++)t[i]+=.018*Math.sin(Dp*236*i/pa)+.01*Math.sin(Dp*472*i/pa);return t}),noise:[Zb(pa*2)]}}function bI(){co??=Cw();for(let n in co){let e=ga[n]=Ne.createBuffer(co[n].length,co[n][0].length,pa);co[n].forEach((t,i)=>e.copyToChannel(t,i))}co=null}var pi=(n,e)=>{let t=Ne.createGain();return t.gain.value=n,e&&t.connect(e),t},Up=(n,e,t,i)=>{let s=Ne.createBiquadFilter();return s.type=n,s.frequency.value=e,s.Q.value=t,i&&s.connect(i),s},Ai=(n,e,t=.12)=>n.setTargetAtTime(e,Ne.currentTime,t);function Pw(n,e,t=18e3){let i=Ne.createBufferSource();i.buffer=ga[n],i.loop=!0;let s=Ne.createChannelSplitter(2),r=Ne.createChannelMerger(2),a=pi(0),o=pi(0),c=Up("lowpass",t,.3,e);return i.connect(s),s.connect(a,0),s.connect(o,1),a.connect(r,0,0),o.connect(r,0,1),r.connect(c),i.start(0,It(4)),{speed:i.playbackRate,l:a.gain,r:o.gain,f:c.frequency,set(l,u=l,f=.12){Ai(this.l,l,f),Ai(this.r,u,f)}}}var _w=(n,e=Nt("audio/"+n))=>Promise.resolve(e).then(t=>new Promise((i,s)=>{Ne.decodeAudioData(t.slice().buffer,i,s)?.catch?.(()=>{})})).catch(t=>console.warn("no "+n,t));async function xI(){for(let n of Tw)_w(n).then(e=>{e&&(ga[n]=e)});for(let n of pI){let e=await _w(n);if(!e)continue;let t=Math.floor(.06*e.sampleRate),i=[0,1].map(r=>Qb(e.getChannelData(Math.min(r,e.numberOfChannels-1)).slice(t,-t),1.5,e.sampleRate)),s=ga[n]=Ne.createBuffer(2,i[0].length,e.sampleRate);i.forEach((r,a)=>s.copyToChannel(r,a)),Qt[n]=Pw(n,n==="air"||n==="ride"?Qc:Fp)}}function vI(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ne=new n({latencyHint:"interactive"}),bI();let e=Ne.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=8,e.attack.value=.004,e.release.value=.2,e.connect(Ne.destination),lo=pi(Ri?0:.9,e),Qt.outGain=pi(1,lo),Fp=Up("lowpass",18e3,.3,Qt.outGain),Qc=pi(1,lo);let t=Ne.sampleRate,i=Ne.createBuffer(2,Math.floor(1.5*t),t);for(let r=0;r<2;r++){let a=Aw(Zb(i.length),3800);for(let o=0;o<a.length;o++)a[o]*=Math.exp(-o/t*4.6)*Math.min(1,o/200);i.copyToChannel(Rw(a,.05),r)}let s=Ne.createConvolver();s.buffer=i,ju=pi(0),ju.connect(s),s.connect(lo),Qt.fan=Pw("fan",Qc),xI(),Qt.hum=pi(0,Qc);for(let[r,a]of[[50,.5],[100,.35],[150,.12],[200,.06]]){let o=Ne.createOscillator();o.frequency.value=r,o.connect(pi(a,Qt.hum)),o.start()}$b=Ne.currentTime+1.5}var Mw=.28,ww=.09,Ue={x:0,y:0,z:0,rx:1,ry:0};function tx(n,e,t,i){let s=n-Ue.x,r=e-Ue.y,a=t-Ue.z,o=Math.hypot(s,r,a),c=1/(1+(o/i)**2)**.75,l=o<.05?0:Xu((s*Ue.rx+r*Ue.ry)/o,-1,1)*Math.min(1,o/1.5)*.85;return[c,l,o]}function Zc(n,e,t=1){let i=0,s=0,r=1e9;for(let o of n){let[c,l,u]=tx(o[0],o[1],o[2],e),f=c*c;i+=f*(1-l)/2,s+=f*(1+l)/2,u<r&&(r=u)}i=Math.sqrt(i*2),s=Math.sqrt(s*2);let a=t/Math.max(t,i,s);return[i*a,s*a,r]}var nx=()=>Ne&&Ne.state==="running"&&!Ri;function Gn(n,e,t,i,s=2.5,r=!1,a=.5){if(!nx())return null;let[o,c,l]=tx(n,e,t,s);if(Math.abs(t-Ue.z)>2.6&&!r&&(o*=.3),o*=i,o<.004)return null;let u=Ne.createStereoPanner?Ne.createStereoPanner():pi(1);u.pan&&(u.pan.value=c);let f=Up("lowpass",Xu(16e3-l*450,1500,16e3),.3,pi(o,u));return u.connect(r?Fp:Qc),r||u.connect(pi(a,ju)),f}function Tt(n,e,t,{type:i="bandpass",f:s=1e3,f1:r=s,q:a=1,v:o=.5,att:c=.005,rel:l=t*.6}){let u=Ne.createBufferSource();u.buffer=ga.noise;let f=Up(i,s,a,n),h=pi(0);u.connect(h),h.connect(f),f.frequency.setValueAtTime(s,e),f.frequency.exponentialRampToValueAtTime(r,e+t),h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(o,e+c),h.gain.setValueAtTime(o,Math.max(e+c,e+t-l)),h.gain.exponentialRampToValueAtTime(1e-4,e+t),u.start(e,It(1.5)*.6),u.stop(e+t+.02)}function _t(n,e,t,{f:i=440,f1:s=i,v:r=.3,type:a="sine",att:o=.003,hold:c=0}){let l=Ne.createOscillator(),u=pi(0,n);l.type=a,l.connect(u),l.frequency.setValueAtTime(i,e),s!==i&&l.frequency.exponentialRampToValueAtTime(s,e+t),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+o),c&&u.gain.setValueAtTime(r,e+o+c),u.gain.exponentialRampToValueAtTime(1e-4,e+t),l.start(e),l.stop(e+t+.02)}function Tr(n,e,{v:t=1,rate:i=1,skip:s=0,t:r=Ne.currentTime}={}){let a=ga[e];if(!a||!n)return null;let o=mI[e],c=Ne.createBufferSource(),l=pi(0,n),u=a.duration-s;if(o){let f=Math.round(a.duration/o),h=Math.floor(It(f));h===vw[e]&&(h=(h+1)%f),vw[e]=h,s=h*o,u=o-.01}return c.buffer=a,c.playbackRate.value=i,c.connect(l),l.gain.setValueAtTime(s&&!o?0:t,r),s&&!o&&l.gain.linearRampToValueAtTime(t,r+.07),c.start(r,s,u),l}function Iw(n,e){let t=yw.get(n);t&&Ai(t.gain,0,.04),e&&yw.set(n,e)}var qu=[],mi=n=>{ns.log[n]=(ns.log[n]||0)+1};function yI(n,e){let t=Ne?Ne.currentTime:0;for(;qu.length&&t-qu[0][0]>.12;)qu.shift();return qu.some(i=>i[3]===e&&Math.hypot(i[1]-n.c[0],i[2]-n.c[1])<2.2)?!0:(qu.push([t,n.c[0],n.c[1],e]),!1)}function Kb(n,e){if(yI(n,e))return;let t=n.b[5]-n.b[2],i=t<1.3,s=Gn(n.c[0],n.c[1],n.c[2]+1,i?1.7:n.k==="slide"?1.5:e==="shut"?.8:1.1,2.6);if(!s)return;let r=Ne.currentTime;if(mi(e),n.k==="slide"){if(i){e==="open"&&_t(s,r,.12,{f:1870,v:.1,hold:.06}),e!=="shut"?(Tt(s,r,.42,{f:900,f1:1500,q:2.5,v:.22,att:.03}),_t(s,r,.42,{f:210,f1:330,v:.05,type:"triangle",att:.04,hold:.2})):_t(s,r,.07,{f:170,f1:90,v:.3});return}if(e==="shut")return;Iw(n,Tr(s,e==="open"?"slideopen":"slideshut",{v:.42,skip:.42}));return}if(i){e==="open"&&(Tt(s,r,.04,{f:2900,q:3,v:.5}),_t(s,r+.02,.3,{f:640,f1:780,v:.04,type:"triangle",att:.08})),e==="shut"&&(Tt(s,r,.05,{f:2300,q:3,v:.7}),_t(s,r,.35,{f:1240,v:.08}),_t(s,r,.25,{f:2015,v:.05}));return}e!=="close"&&Tr(s,(n.stall?"cubicle":"door")+e,{v:e==="open"?.55:.85,rate:It(.95,1.05)})}var Ku=22.35,_I=15.2;function Yb(n,e){let t=Gn(Ku,14.65,n+1.1,.85,3);t&&(mi("lift "+e),e!=="shut"&&Iw(Qn,Tr(t,e==="open"?"liftopen":"liftshut",{v:.48,skip:.15})))}function MI(n){let e=Gn(Ku,14.4,n+2.2,.85,4,!1,.9);if(!e)return;let t=Ne.currentTime;mi("ding"),[[1318.5,0],[1046.5,.34]].forEach(([i,s])=>{_t(e,t+s,1.3,{f:i,v:.34}),_t(e,t+s,.8,{f:i*2.01,v:.09}),_t(e,t+s,.35,{f:i*3.98,v:.04})})}function wI(n,e){let t=e?Gn(Ue.x+Ue.rx*.3,Ue.y+Ue.ry*.3,Ue.z,.4):Gn(Ku+.85,14.4,n+1.1,.5);if(!t)return;let i=Ne.currentTime;mi("button"),Tt(t,i,.018,{f:3200,q:2,v:.5}),_t(t,i+.012,.11,{f:988,v:.3,hold:.05})}function SI(n,e,t){let i=Ne.currentTime,s=el*.12,r=(e?1:.68)*It(.8,1.12),a=Gn(Ue.x+Ue.rx*s,Ue.y+Ue.ry*s,t+.9,r*(n==="stone"||n==="grass"?.42:.75),3,n==="stone"||n==="grass",.75);if(el=-el,!a)return;mi("step");let o=n==="grass"?"stepsgrass":n==="metal"?"stepscab":n==="tile"?"stepsin":e?"stepsrun":"stepsout";Tr(a,o,{v:{stepsin:1,stepsout:1.1,stepsrun:.85,stepsgrass:.6,stepscab:.8}[o],rate:It(.94,1.06)*(e&&o!=="stepsrun"?1.12:1)})}function ix(n,e,t,i,s){let r=s==="out",a=Gn(n,e,t+.1,i?.85:.5,2.2,r,.6);a&&(mi("walker"),Tr(a,r?i?"stepsrun":"stepsout":s,{v:.9,rate:It(.92,1.08)}))}function sx(n,e,t,i,s){for(let r=0;r<t;r++){let a=It(380,1500),o=It(.03,.11),c=e+.04+i*Math.pow(Math.random(),1.5);_t(n,c,o,{f:a,f1:a*It(1.15,1.6),v:s*It(.3,1)*(600/(a+300)),att:.004})}}function kp(n){let e=Gn(Ue.x,Ue.y,Ue.z-1.4,1,3,!0);if(!e)return;let t=Ne.currentTime,i=.35+.65*n;mi("splash"),_t(e,t,.28,{f:120,f1:55,v:.55*n}),Tt(e,t,.38*i+.1,{type:"lowpass",f:1500,f1:260,q:.5,v:.95*i,att:.008}),Tt(e,t+.02,.75*i+.15,{f:3400,f1:1300,q:.6,v:.5*i,att:.03}),Tt(e,t+.16,.55*i+.1,{f:2300,f1:900,q:.7,v:.32*i,att:.09}),sx(e,t+.05,Math.round(8+22*n),.9*i,.2),Tt(e,t+.42,.8*i,{type:"highpass",f:4200,f1:2600,q:.5,v:.1*i,att:.12})}function Op(n){let e=el*.15,t=Gn(Ue.x+Ue.rx*e,Ue.y+Ue.ry*e,Ue.z-1.4,1,3,!0);if(el=-el,!t)return;let i=Ne.currentTime,s=(.3+.7*n)*It(.8,1.15);mi("slosh"),Tt(t,i,.3,{type:"lowpass",f:It(700,1e3),f1:320,q:.6,v:.42*s,att:.05}),Tt(t,i+.05,.34,{f:It(1700,2500),f1:1100,q:.8,v:.17*s,att:.08}),sx(t,i+.06,3+Math.round(5*n),.3,.12*s)}var Yu="out",ex=()=>Yu==="out"?"stepsout":Yu==="cab"?"stepscab":"stepsin";function rx(n){if(n)return Op(.8);let e=Gn(Ue.x,Ue.y,Ue.z-1.4,.4,3,Yu==="out",.5);e&&(mi("jump"),Tr(e,ex(),{v:.55,rate:1.15}))}function ax(n){let e=Gn(Ue.x,Ue.y,Ue.z-1.5,.75,3,Yu==="out",.8);if(!e)return;let t=Ne.currentTime;mi("land"),_t(e,t,.13,{f:105,f1:48,v:.5*n}),Tr(e,ex(),{v:.9+.5*n,rate:.88}),Tr(e,ex(),{v:.6,rate:.95,t:t+.035})}function tl(n){let e=Gn(Ue.x,Ue.y,Ue.z-.8,.6,3,!1,.4);if(!e)return;let t=Ne.currentTime;mi("sit"),Tt(e,t,.3,{type:"lowpass",f:n?700:420,f1:n?240:620,q:.5,v:.5,att:.05}),_t(e,t+.05,.16,{f:n?150:190,f1:n?95:240,v:.12,type:"triangle",att:.03}),Tt(e,t+.3,.5,{f:900,f1:600,q:2,v:.09,att:.12})}function ox(){let n=Gn(Ue.x,Ue.y,Ue.z,.3,3,!1,.3);if(!n)return;let e=Ne.currentTime;mi("login"),[392,587.3,784].forEach((t,i)=>_t(n,e+i*.07,.9,{f:t,v:.16,att:.012}))}var EI=(n,e)=>n?Gn(n[0],n[1],n[2],e,2):Gn(Ue.x+Ue.rx*.1,Ue.y+Ue.ry*.1,Ue.z-.15,e,2,!1,.25),TI={coin(n,e){Tt(n,e,.018,{f:3200,q:2,v:.5}),_t(n,e+.01,.1,{f:988,v:.25,hold:.05});for(let[t,i]of[[.16,3100],[.21,4150],[.33,2750]])_t(n,e+t,.2,{f:i,v:.13}),_t(n,e+t,.12,{f:i*1.47,v:.07});Tt(n,e+.42,.07,{f:900,q:1,v:.4})},spiral(n,e){Tt(n,e,.55,{f:420,f1:520,q:3,v:.35,att:.05}),_t(n,e,.55,{f:92,f1:98,v:.12,type:"sawtooth",att:.05,hold:.4})},drop(n,e){_t(n,e,.16,{f:130,f1:55,v:.8}),Tt(n,e,.12,{f:620,f1:300,q:.8,v:.9}),Tt(n,e+.13,.08,{f:800,f1:400,q:.8,v:.4}),_t(n,e+.02,.25,{f:310,v:.08,type:"triangle"})},cup(n,e){Tt(n,e,.05,{f:1500,q:1.2,v:.7}),Tt(n,e+.09,.04,{f:1200,q:1.2,v:.35})},pour(n,e,t){_t(n,e,t,{f:112,f1:118,v:.09,type:"sawtooth",att:.1,hold:t-.3}),Tt(n,e+.25,t-.25,{f:900,f1:1900,q:1.3,v:.32,att:.2,rel:.25}),sx(n,e+.3,Math.round(t*9),t-.5,.05)},refuse(n,e){for(let t of[0,.17])_t(n,e+t,.11,{f:196,v:.16,type:"square",hold:.06})},ready(n,e){_t(n,e,.5,{f:1568,v:.2}),_t(n,e+.14,.6,{f:2093,v:.2})},wrapper(n,e){for(let t=0;t<9;t++)Tt(n,e+t*.035+It(.02),It(.02,.06),{f:It(3200,7500),q:1.4,v:It(.15,.5)})},bite(n,e){for(let t=0;t<7;t++)Tt(n,e+It(.12),It(.015,.04),{f:It(900,3400),q:1.8,v:It(.4,.9)});for(let t=0;t<5;t++)Tt(n,e+.22+t*.09,.05,{f:It(600,1400),q:1.2,v:.18})},cap(n,e){Tt(n,e,.03,{f:2400,q:2,v:.7}),Tt(n,e+.03,.5,{type:"highpass",f:5200,f1:3800,q:.5,v:.3,att:.01})},gulp(n,e){_t(n,e,.1,{f:190,f1:330,v:.4,att:.02}),Tt(n,e+.02,.08,{type:"lowpass",f:700,f1:350,q:.7,v:.35}),_t(n,e+.12,.07,{f:260,f1:160,v:.2,att:.01})}};function Ci(n,e,t){let i=EI(e,n==="pour"?.5:.7);i&&(mi(n),TI[n](i,Ne.currentTime,t))}function AI(){let n=Ws.trees.length?Ws.trees[Math.floor(It(Ws.trees.length))]:null;if(!n)return;let e=Gn(n[0],n[1],n[2],.5,13,!0);e&&Tr(e,"bulbul",{v:.3,rate:It(.95,1.04)})&&mi("bird")}function RI(n){let e=n[0];return n==="out"||n==="roof"?{open:1,cut:18e3,wet:0,air:0}:n==="park"?{open:.08,cut:600,wet:.75,air:.4}:n==="tunnel"?{open:.45,cut:3e3,wet:.8,air:.1}:n==="cab"?{open:.03,cut:350,wet:.12,air:.5}:n==="hall"?{open:.32,cut:1500,wet:.5,air:.3}:n==="cantine"||n==="nurse"?{open:.26,cut:1200,wet:.32,air:.35}:e==="s"||n==="lobby"?{open:.07,cut:600,wet:.8,air:.16}:e==="w"?{open:.05,cut:500,wet:.65,air:.3}:n==="deck"?{open:.12,cut:900,wet:.35,air:.35}:{open:.14,cut:900,wet:.3,air:.4}}function $u(n,e){Yu=e.zone==="out"||e.zone==="roof"?"out":e.cab?"cab":"in";let t=e.cam.position,i=e.cam.matrixWorld.elements;Ue.x=t.x,Ue.y=-t.z,Ue.z=t.y;{let y=Math.hypot(i[0],i[2])||1;Ue.rx=i[0]/y,Ue.ry=-i[2]/y}let s=nx();for(let y of Jb){let b=y.d.t,w=Math.sign(b-y.t);s&&(w>0&&y.dir<=0?Kb(y.d,"open"):w<0&&y.dir>=0&&Kb(y.d,"close"),b===0&&y.t>0&&Kb(y.d,"shut")),(w||b===0||b===1)&&(y.dir=b===0||b===1?0:w),y.t=b}let r=e.L,a=Math.sign(r.door-Qn.door),o=r.go===null?[...r.q]:[r.go,...r.q];s&&(a>0&&Qn.dir<=0?Yb(r.z,"open"):a<0&&Qn.dir>=0&&Yb(r.z,"close"),r.door===0&&Qn.door>0&&Yb(r.z,"shut"),r.go===null&&Qn.go!==null&&MI(r.z),(o.some(y=>!Qn.want.includes(y))||r.go===null&&Qn.go===null&&r.hold>Qn.hold+.01)&&wI(e.pos[2],e.cab||Math.hypot(Ue.x-Ku,Ue.y-14)<3)),Qn.dir=r.door===0||r.door===1?0:a||Qn.dir,Qn.door=r.door,Qn.go=r.go,Qn.want=o,Qn.hold=r.hold;let c=e.pos;if(Ip){let y=Math.hypot(c[0]-Ip[0],c[1]-Ip[1]),b=e.zone==="out"||e.zone==="roof";if(e.wet)Jc=0;else if(y<1.2&&e.ground){Jc+=y,y<5e-4*n*60&&(Jc=.6);let w=y/Math.max(n,.001)>4.4;Jc>(w?1.6:.95)&&(Jc=0,s&&SI(e.cab?"metal":b?e.zone==="out"&&c[2]>.07&&c[2]<.16?"grass":"stone":"tile",w,c[2]))}else y>=1.2&&(Jc=0)}if(Ip=[...c],Lp+=n,!s||Lp<.045)return;n=Lp,Lp=0;let l=RI(e.zone),u=l.open,f=l.cut;if(u<1&&c[2]<2){for(let y of Jb)if(y.t>0&&Math.abs(y.d.c[1]-4.33)<.4&&y.d.c[2]<1){let b=y.t/(1+(Math.hypot(Ue.x-y.d.c[0],Ue.y-y.d.c[1])/2.5)**2);u=Math.max(u,l.open+(.85-l.open)*b),f=Math.max(f,l.cut+9e3*b)}}if(Ai(Qt.outGain.gain,u,.18),Ai(Fp.frequency,f,.18),Ai(ju.gain,l.wet,.2),$c+=(e.gust-$c)*(1-Math.exp(-n/.5)),Qt.fountain){let y=Zc(Ws.jets,2.6,1.1),b=Zc(Ws.jets,7,1.2);Qt.fountain.set(y[0]*Mw+b[0]*ww,y[1]*Mw+b[1]*ww,.15),Ai(Qt.fountain.f,Xu(14e3-y[2]*450,2500,14e3))}let h=Zc(Ws.trees,3.4,1.5),d=.22+.95*$c;Qt.leaves?.set(h[0]*d*.35,h[1]*d*.35,.25);let p=Xu(Ue.z/16,0,1),x=(.1+.34*$c)*(.55+1.1*p);Qt.wind&&(Qt.wind.set(x*1.6,x*1.6*(.8+.4*$c),.4),Ai(Qt.wind.f,700+2500*$c+800*p,.5)),Ne.currentTime>$b&&($b=Ne.currentTime+It(7,20),u>.1&&mt.e>-2&&AI());let m=y=>y.filter(b=>Math.abs(b[2]-c[2])<2.4),g=Zc(m(Ws.racks),1.8,1.5),v=Zc(m(Ws.hums),1.2,1),S=Zc(m(Ws.macs),1.1,1.2);Qt.fan.set(g[0]*.2+S[0]*.02,g[1]*.2+S[1]*.02),Ai(Qt.hum.gain,Math.max(v[0],v[1])*.03),Qt.air?.set(l.air*.4,l.air*.4,.3);let _=r.go===null?0:Xu(r.v/1.7,0,1),[M]=tx(Ku,_I,r.z+1.2,e.cab?3:2.6);if(Qt.ride){let y=_?(.12+.5*_)*M*(e.cab?2.2:1.5):0;Qt.ride.set(y,y,.1),Ai(Qt.ride.f,e.cab?6e3:420,.1),Ai(Qt.ride.speed,.8+.25*_,.1)}}function Lw(){ma&&(ma.setAttribute("aria-pressed",String(!Ri)),ma.setAttribute("aria-label",Ri?"Turn the sound on":"Turn the sound off"),ma.classList.toggle("off",Ri))}var Sw=0,Np=!1,Ew=()=>Ri||Np||document.hidden;function cx(){Ne&&(clearTimeout(Sw),Ew()?(Ai(lo.gain,0,.04),Sw=setTimeout(()=>{Ew()&&Ne.suspend().catch(()=>{})},300)):(Ne.resume().catch(()=>{}),Ai(lo.gain,.9,.08)))}function Ju(){Ri=!Ri;try{localStorage.setItem("muted",Ri?"1":"0")}catch{}!Ne&&!Ri&&lx(),cx(),Lw()}function Zu(n){Np===n&&(Ne||n)||(Np=n,n||lx(),cx())}function lx(){if(!(Ri||Np)){if(!Ne)try{vI()}catch(n){console.warn("no sound",n),Ne=null;return}Ne&&Ne.state!=="running"&&!document.hidden&&Ne.resume().catch(()=>{})}}function ux(n,e,t){let i=(s,r)=>n.inst.filter(a=>s.test(a[0])).map(a=>[a[2],a[3],a[4]+r]);Ws={jets:i(/^jet$/,.8),trees:[...i(/^(tree|o_tree|o_weep)$/,2.6),...i(/^palm$/,5)],hums:i(/^(fridge|snackc?|coffee(art)?|water)$/,1),racks:i(/^rack$/,1),macs:i(/^imac$/,1)},Jb=e.map(s=>({d:s,t:s.t,dir:0})),ma=t,Lw(),ma.onclick=s=>{Ju(),s.detail&&ma.blur()};for(let s of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(s,r=>{!Ne&&(r.target.closest?.("[data-t=look],#look,.dressing #in")||r.code==="KeyC")||r.composedPath().includes(ma)||lx()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",cx),addEventListener("keydown",s=>{s.repeat||s.ctrlKey||s.metaKey||s.altKey||/^(SELECT|INPUT)$/.test(s.target.tagName)||(s.key.toLowerCase()==="m"||s.code==="KeyM"&&s.key.charCodeAt(0)>127)&&Ju()}),setTimeout(()=>{Ne||(co??=Cw())},400)}var CI=()=>Ne&&{ctx:Ne,inn:Qc,wet:ju,puff:Tt,tone:_t,live:nx,bufs:ga},ns={log:{},get muted(){return Ri},get ctx(){return Ne},get master(){return lo},get beds(){return Qt},get pieces(){return Tw.filter(n=>ga[n]).length}};var Rx={};ci(Rx,{DROPS:()=>nm,SUND:()=>bx,WIND:()=>Zp,addWater:()=>_x,dark:()=>vx,debug:()=>VI,fountains:()=>tm,gust:()=>rl,init:()=>Ex,materials:()=>yx,plants:()=>wx,rillMat:()=>em,splash:()=>sm,start:()=>Tx,tick:()=>Ax,time:()=>Ar,wade:()=>Mx,waterAt:()=>xo,waterMat:()=>Qp,windy:()=>Sx});var go=1/60,uo=9.81,lh=innerWidth<800,bx=new L(-38,44,58).normalize(),Ar={value:0},Vp=.86,Wp=.51,Zp=`
const vec2 WD=vec2(${Vp},${Wp});
float gustAt(vec2 p,float t){float s=dot(p,WD), c=dot(p,vec2(-WD.y,WD.x)), a=s*.055-t*.36; return smoothstep(-.75,.95,.5*sin(a+.35*sin(c*.045+t*.05))+.3*sin(a*2.3+c*.03+1.7)+.2*sin(a*4.7-c*.06+t*.13+.6));}
`;function rl(n,e,t=Ar.value){let i=n*Vp+e*Wp,s=-n*Wp+e*Vp,r=i*.055-t*.36,a=.5*Math.sin(r+.35*Math.sin(s*.045+t*.05))+.3*Math.sin(r*2.3+s*.03+1.7)+.2*Math.sin(r*4.7-s*.06+t*.13+.6),o=Math.max(0,Math.min(1,(a+.75)/1.7));return o*o*(3-2*o)}var kw=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
`,Ow=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,bn,xx,Hp,il=!1,Dw=0,Qu=0,qp=new gs(-1,1,1,-1,0,1),fx=new et(new li(2,2));fx.frustumCulled=!1;var Nw=(n,e,t)=>{fx.material=n,bn.setRenderTarget(e),t&&bn.clear(),bn.render(fx,qp)},gn=lh?320:512,bo=24,qs=bo/gn,Xs={on:{value:0},tex:{value:null},c:{value:new ve(1e4,1e4)}},ho=[],dx,oh,sh,Fw,px,Xp,jp,Kp,fo=0,mx=256,Bw=[],PI=[],II="varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}";function LI(){let n={type:cn,format:En,minFilter:Ct,magFilter:Ct,depthBuffer:!1};ho=[new Vt(gn,gn,n),new Vt(gn,gn,n)],dx=new Vt(gn,gn,{depthBuffer:!1,minFilter:ft,magFilter:ft}),oh=new yt({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:null},uK:{value:dx.texture},uShift:{value:new ve}},vertexShader:II,fragmentShader:`uniform sampler2D uA,uK; uniform vec2 uShift; varying vec2 vU;
   void main(){ivec2 c=ivec2(gl_FragCoord.xy), s=ivec2(uShift); if(texelFetch(uK,c,0).r<.5){gl_FragColor=vec4(0.);return;}
    vec4 a=texelFetch(uA,clamp(c+s,ivec2(0),ivec2(${gn-1})),0); if(any(notEqual(clamp(c+s,ivec2(0),ivec2(${gn-1})),c+s)))a=vec4(0.);
    float sum=0., f=0.; for(int i=0;i<4;i++){ivec2 d=ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0), n=c+d; bool in_=n.x>=0&&n.y>=0&&n.x<${gn}&&n.y<${gn}&&texelFetch(uK,n,0).r>.5; vec4 b=in_?texelFetch(uA,clamp(n+s,ivec2(0),ivec2(${gn-1})),0):a; sum+=b.r; f+=b.b;}   // the edge of the pool throws waves back
    float v=a.g+(sum-4.*a.r)*${(1.1**2/qs**2*go).toFixed(4)}; v*=.982; vec2 e=min(vU,1.-vU); v*=mix(.86,1.,smoothstep(0.,.06,min(e.x,e.y)));
    float h=(a.r+v*${go.toFixed(6)})*.998; gl_FragColor=vec4(clamp(h,-.25,.25),clamp(v,-4.,4.),min(1.6,mix(a.b,f*.25,.16)*.978),1.);}`});let e=Ft.w*Ft.h,t=new dt;t.setAttribute("position",new Qe(new Float32Array(e*3),3));let i={transparent:!0,depthTest:!1,depthWrite:!1,blending:Oc,blendSrc:la,blendDst:la,blendEquation:Mr},s="varying vec3 vI; void main(){vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.)discard; float k=(1.-r)*(1.-r), m=k*(1.-4.*r); gl_FragColor=vec4(vI.x*m,vI.y*m,vI.z*k,0.);}";sh=new yt({...i,uniforms:{uP0:{value:null},uP1:{value:null},uV0:{value:null},uJ:{value:Ft.J},uC:Xs.c},vertexShader:`uniform sampler2D uP0,uP1,uV0,uJ; uniform vec2 uC; varying vec3 vI;
   void main(){ivec2 c=ivec2(gl_VertexID%${Ft.w},gl_VertexID/${Ft.w}); vec4 a=texelFetch(uP0,c,0), b=texelFetch(uP1,c,0), v=texelFetch(uV0,c,0), j=texelFetch(uJ,c,0); vec2 p=(j.xy+a.xz-uC)/${(bo/2).toFixed(1)}; vI=vec3(0.); gl_PointSize=1.;
    if(b.w<a.w&&a.y<.25&&max(abs(p.x),abs(p.y))<1.){float e=clamp(length(v.xyz)/5.,.1,1.3)*(v.w>.5?.35:1.); float f=fract(a.w*97.+v.x*31.); vI=vec3(0.,-.62*e/(.6+f),.022*e); gl_PointSize=${(.36/qs).toFixed(2)}*(.45+.75*f); gl_Position=vec4(p,0.,1.);} else gl_Position=vec4(3.,3.,0.,1.);}`,fragmentShader:s}),px=new Ji(t,sh),px.frustumCulled=!1;let r=new dt;jp=new Qe(new Float32Array(mx*3),3),Kp=new Qe(new Float32Array(mx*3),3),r.setAttribute("position",jp),r.setAttribute("aI",Kp),Fw=new yt({...i,uniforms:{uC:Xs.c},vertexShader:`attribute vec3 aI; uniform vec2 uC; varying vec3 vI; void main(){vI=aI; gl_PointSize=position.z*${(2/qs).toFixed(2)}; gl_Position=vec4((position.xy-uC)/${(bo/2).toFixed(1)},0.,1.);}`,fragmentShader:s}),Xp=new Ji(r,Fw),Xp.frustumCulled=!1}function mo(n,e,t,i,s,r=0){fo>=mx||(jp.setXYZ(fo,n,e,t),Kp.setXYZ(fo,i,s,r),fo++)}var DI=new yt({side:bt,depthTest:!1,depthWrite:!1,uniforms:{uC:Xs.c},vertexShader:`uniform vec2 uC; void main(){vec3 w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=vec4((w.xz-uC)/${(bo/2).toFixed(1)},0.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),zw=new Ns,eh=new L;function NI(){Hp.getWorldDirection(eh);let n=Math.hypot(eh.x,eh.z)||1,e=Hp.position.x+eh.x/n*6,t=Hp.position.z+eh.z/n*6,i=Xs.c.value;if(oh.uniforms.uShift.value.set(0,0),Math.hypot(e-i.x,t-i.y)<2.5)return;let s=Math.round(e/qs)*qs,r=Math.round(t/qs)*qs;oh.uniforms.uShift.value.set(Math.max(-9999,Math.min(9999,Math.round((s-i.x)/qs))),Math.max(-9999,Math.min(9999,Math.round((r-i.y)/qs)))),i.set(s,r),bn.setRenderTarget(dx),bn.clear(),bn.render(zw,qp)}var Dn=24,sl=new Float32Array(Dn*2*3),th=n=>[0,2/3,1/3].map(e=>{let t=Math.max(0,Math.min(1,Math.abs(((n+e)%1+1)%1*6-3)-1));return t*t*(3-2*t)}),Uw=[(n,e)=>th(.72+.14*Math.sin(e*.45+n*1.1)),(n,e)=>th(n*.09-e*.08),(n,e)=>{let t=e/2.5+n*.37,i=Math.floor(t),s=Math.max(0,(t-i-.75)*4);return Hw(th(i*.381+n*.618),th((i+1)*.381+n*.618),s)},(n,e)=>th(e*.05+n*.015)],Hw=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t);function FI(n){let e=n/30,t=Math.floor(e),i=Math.max(0,(e-t-.93)/.07);for(let s=0;s<Dn*2;s++){let r=s%Dn,a=Hw(Uw[t%4](r,n),Uw[(t+1)%4](r,n),i);sl.set([a[0]*Pt.led.value,a[1]*.72*Pt.led.value,a[2]*1.35*Pt.led.value],s*3)}}var vx=()=>sl.fill(0),Gw=()=>({value:Array.from({length:Dn},()=>new We(0,0,0,0))}),Yp=Gw(),Vw=Gw(),Qp,em;function yx(n){let e={uOn:n.on,uM:n.mat,uR:n.tex,uSky:{value:Zn},uT:Ar,uS:{value:bx},uSim:Xs.tex,uSimOn:Xs.on,uC:Xs.c},t=i=>new yt({uniforms:{...e,uJ:i,uLed:{value:i===Yp?sl.subarray(0,Dn*3):sl.subarray(Dn*3)}},vertexShader:"varying vec3 vW; void main(){vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW; uniform float uOn,uT,uSimOn; uniform mat4 uM; uniform sampler2D uR,uSim; uniform vec3 uS; uniform vec2 uC; uniform vec4 uJ[${Dn}]; uniform vec3 uLed[${Dn}];
  ${Yc}${Zp}${kw}
  // slope of the surface: small wind waves, each layer turned and moving on its own. layers that are too fine to see from here become roughness
  vec2 waves(vec2 p,float px,float g0,out float rough){vec2 g=vec2(0.); rough=0.; float k=1.9,a=.052; mat2 m=mat2(.8,.6,-.6,.8); vec2 q=p; mat2 M=mat2(1.); for(int i=0;i<5;i++){float fi=float(i), w=1.-smoothstep(.12,.5,px*k); if(w>0.){vec3 n=nd(q*k+vec2(uT*(.75+.30*fi),uT*.27*(fi+1.))*(mod(fi,2.)<.5?-1.:1.)); g+=(n.yz*M)*a*w;} rough+=a*a*(1.-w*w); q=m*q; M=m*M; k*=2.05; a*=1.02;} float s=.45+.95*g0; rough*=s*s; return g*s;}
  float tile(vec2 p){vec2 f=abs(fract(p*3.3)-.5); float w=fwidth(p.x)*3.3+fwidth(p.y)*3.3; return 1.-smoothstep(.478-w,.478+w,max(f.x,f.y))*clamp(1.-w*2.,0.,1.);}
  float caus(vec2 p){vec2 w=vec2(nd(p*1.7+uT*.2).x,nd(p*1.7-uT*.23+9.).x)*.9; float a=nd(p*3.6+w+uT*.45).x*.7+nd(p*7.1-w).x*.3, b=nd(p*4.3-w-uT*.4+7.).x*.7+nd(p*8.3+w+3.).x*.3; return pow(1.-abs(a-b)*1.5,5.);}
  float wt(vec2 p){vec2 e=abs(p-uC)/${bo.toFixed(1)}; return uSimOn*smoothstep(.49,.40,max(e.x,e.y));}
  vec4 sim(vec2 p){return texture2D(uSim,(p-uC)/${bo.toFixed(1)}+.5);}
  void main(){vec3 V=normalize(cameraPosition-vW); float d=length(cameraPosition-vW); vec2 p=vW.xz; float px=d*.0016/max(V.y,.06), g0=gustAt(p,uT), rough; vec2 g=waves(p,px,g0,rough); float foam=0., lens=0.;
   float near=wt(p); if(near>0.){float e=max(${qs.toFixed(4)},px*.7); vec4 s0=sim(p); float a=sim(p+vec2(e,0.)).r,b=sim(p-vec2(e,0.)).r,c=sim(p+vec2(0.,e)).r,f=sim(p-vec2(0.,e)).r; g+=vec2(a-b,c-f)/(2.*e)*near; foam=s0.b*near; lens=(4.*s0.r-a-b-c-f)/(e*e)*near;}
   // fountains outside the square: rings from a formula, uneven like the real ones
   if(near<1.)for(int i=0;i<${Dn};i++){vec4 j=uJ[i]; if(j.w<.01)continue; vec2 o=p-j.xy; float q=length(o); if(q>6.)continue; vec2 n=o/max(q,.001); float u=nd(p*1.9+j.z+uT*.6).x, A=.16*(1.-near)*min(1.,j.w)*exp(-q*.75)*smoothstep(.05,.5,q)*(.3+1.2*u); g+=n*A*(cos(q*17.-uT*13.+j.z+u*5.)+.6*cos(q*9.-uT*8.+u*4.)); foam=max(foam,(1.-near)*min(1.,j.w)*exp(-q*q/(.10+.12*j.w))*.9);}
   vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(V,N),.02), sg=sqrt(rough); vec3 r=reflect(-V,N); r.y=abs(r.y)+sg*.7;
   vec3 A=uSky[6].rgb, c=skyAt(r); if(uOn>.5){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w, k=N.xz*vec2(.20,.42)*(1.+4./(1.+d*.2)); u=clamp(u+k+vec2(0.,sg*.10),.002,.998); c=mix(c,textureLod(uR,u,clamp(sg*18.,0.,3.)).rgb,.86);}
   float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
   // the floor, seen through moving water. waves gather the sunlight into bright lines
   vec3 t=refract(-V,N,.752); float dep=.40/max(-t.y,.2); vec2 fl=p+t.xz*dep; float w=tile(fl); vec3 bed=mix(vec3(.030,.075,.10),mix(vec3(.030,.125,.215),vec3(.048,.170,.275),h1(floor(fl*3.3))),w); bed*=.58+.55*caus(fl)+clamp(lens*.035,-.3,1.3); vec3 ab=exp(-vec3(1.6,.55,.30)*dep*1.35); vec3 deep=(bed*ab*1.6+vec3(.006,.030,.055))*A, glow=vec3(0.);
   // the lamps of the fountains light the floor of the pool, the water and the foam
   if(uSky[6].w<.999)for(int i=0;i<${Dn};i++){if(uJ[i].w<.01)continue; vec2 o=fl-uJ[i].xy; float q=dot(o,o); if(q>90.)continue; vec3 l=uLed[i]*smoothstep(90.,40.,q); deep+=l*(bed*ab*(13.*exp(-q*1.1)+1.1/(1.+q*.7))+vec3(.045)*exp(-q*.5)+vec3(1.1)*exp(-q*26.)); glow+=l*exp(-q*.6);}
   c=mix(deep,c,clamp(F,0.,1.)); vec3 H=normalize(V+uS); float nh=max(dot(N,H),0.), sh=mix(900.,120.,clamp(sg*9.,0.,1.)); c+=uSky[6].w*(vec3(9.,8.3,7.2)*pow(nh,sh)*(.2+F*3.)*2.*sh/900.+vec3(1.,.93,.8)*pow(nh,90.)*.07);
   // foam is made of bubbles: thick foam covers, thin foam breaks up into lace
   if(foam>.01){float b=nd(p*13.+g*.5+uT*.15).x*.55+nd(p*31.-uT*.2).x*.45, m1=smoothstep(b*1.1,b*1.1+.55,min(foam,.95)); c=mix(c,(vec3(1.35,1.55,1.70)*A+glow*.75)*(.62+.40*max(0.,dot(N,uS)))*(.72+.5*b),clamp(m1*.85+foam*.16,0.,.84));}
   float fg=smoothstep(150.,560.,d); if(fg>0.)c=mix(c,skyAt(-V),fg); gl_FragColor=vec4(c,1.);${Ow}}`});Qp=t(Yp),em=t(Vw)}function _x(n,e){PI.push(n);let t=n.geometry.attributes.position,i=n.geometry.index,s=new L,r=o=>(s.fromBufferAttribute(t,i?i.getX(o):o).applyMatrix4(n.matrixWorld),[s.x,s.z]);for(let o=0,c=i?i.count:t.count;o<c;o+=3)Bw.push([r(o),r(o+1),r(o+2),e]);let a=new et(n.geometry,DI);a.matrixAutoUpdate=!1,a.matrix.copy(n.matrixWorld),a.frustumCulled=!1,zw.add(a)}function xo(n,e){for(let[t,i,s,r]of Bw){let a=(u,f)=>(f[0]-u[0])*(e-u[1])-(f[1]-u[1])*(n-u[0]),o=a(t,i),c=a(i,s),l=a(s,t);if(o>=0&&c>=0&&l>=0||o<=0&&c<=0&&l<=0)return r}return null}var Ft={w:192,h:1,n:0,J:null,K:null},Jp=[],ch=[],gx,nh;function tm(n,e,t,i,s,r){let a=e==="rill"?Vw:Yp;n.slice(0,Dn).forEach((o,c)=>{let l=t+i*((c*.618+.13)%1);a.value[c].set(o[2],-o[3],c*2.1,l),Jp.push({x:o[2],z:-o[3],y:o[4],h:l,n:s,nozzle:r,seed:c*2.1+(e==="rill"?50:0)})})}var nm=lh?450:1300,UI=`
uniform sampler2D uP,uV,uJ,uK; uniform float uT; uniform vec4 uMe; uniform float uDt;
layout(location=0) out highp vec4 oP; layout(location=1) out highp vec4 oV;
${Zp}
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
 oV=vec4((cos(a)*sp+sway.x)*v0,v,(sin(a)*sp+sway.y)*v0,0.); vec2 at0=vec2(cos(a),sin(a))*r2.y*.016*min(1.,h+.3); oP=vec4(vec3(at0.x,K.x,at0.y)+oV.xyz*dt*r.w,dt*r.w*.5);}`;function kI(){let n=Jp.reduce((h,d)=>h+d.n,0);Ft.n=n,Ft.h=Math.ceil(n/Ft.w);let e=Ft.w*Ft.h,t=new Float32Array(e*4),i=new Float32Array(e*4),s=new Float32Array(e*4),r=new Float32Array(e*4),a=1,o=0,c=()=>(a=a*16807%2147483647)/2147483647;for(let h of Jp)for(let d=0;d<h.n;d++,o++){t.set([h.x,h.z,h.h,h.seed],o*4),i.set([h.nozzle,c(),c(),h.y],o*4);let p=Math.sqrt(2*uo*h.h)*(.7+.3*c()),x=c()*2*p/uo;s.set([(c()-.5)*.1*x,Math.max(.01,p*x-uo/2*x*x),(c()-.5)*.1*x,x],o*4),r.set([0,p-uo*x,0,0],o*4)}let l=h=>{let d=new Ki(h,Ft.w,Ft.h,En,Sn);return d.needsUpdate=!0,d};Ft.J=l(t),Ft.K=l(i);let u={count:2,type:bn.extensions.has("EXT_color_buffer_float")?Sn:cn,format:En,minFilter:ft,magFilter:ft,depthBuffer:!1};ch=[new Vt(Ft.w,Ft.h,u),new Vt(Ft.w,Ft.h,u)],gx=new yt({glslVersion:Lu,depthTest:!1,depthWrite:!1,uniforms:{uP:{value:l(s)},uV:{value:l(r)},uJ:{value:Ft.J},uK:{value:Ft.K},uT:{value:0},uDt:{value:go},uMe:{value:new We}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:UI});let f=new Dc;f.setAttribute("position",new Qe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),f.setIndex([0,1,2,0,2,3]),f.instanceCount=n,nh=new et(f,new yt({transparent:!0,depthWrite:!1,side:bt,uniforms:{uP:{value:null},uV:{value:null},uJ:{value:Ft.J},uK:{value:Ft.K},uLate:{value:0},uS:{value:bx},uSky:{value:Zn},uLed:{value:sl}},vertexShader:`uniform sampler2D uP,uV,uJ,uK; uniform float uLate; uniform vec3 uS; uniform vec3 uLed[${Dn*2}]; varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){ivec2 c=ivec2(gl_InstanceID%${Ft.w},gl_InstanceID/${Ft.w}); vec4 P=texelFetch(uP,c,0),V=texelFetch(uV,c,0),J=texelFetch(uJ,c,0),K=texelFetch(uK,c,0); bool mist=K.y>.95, core=K.y<.66, bit=V.w>.5; float h=J.z, age=P.w;
    vec3 rel=P.xyz+V.xyz*uLate; rel.y=max(rel.y,.003); vec3 w=vec3(J.x,K.w,J.y)+rel; vec4 mv=viewMatrix*vec4(w,1.); vec3 vv=(viewMatrix*vec4(V.xyz,0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x);
    float big=min(1.,.30+h*.45), s, len, a; vK=bit?0.:core?1.:mist?2.:0.;
    if(mist){s=(.09+.20*age)*big*(.6+.8*K.z); len=1.; a=.055*smoothstep(0.,.12,age)*(1.-smoothstep(.5,.8+1.3*K.z,age));}
    else if(core&&!bit){float up=clamp(rel.y/h,0.,1.); s=mix(.020,.050,smoothstep(0.,.5,up))*big*(.55+.9*K.z); if(V.y<0.)s*=.72; len=1.+min(sl*.017/s,5.); a=V.y>0.?.62:.50;}
    else {s=(bit?mix(.0035,.008,K.z):mix(.005,.0125,K.z*K.z))*(.55+.45*big); len=1.+min(sl*.010/s,7.); a=.92;}
    float px=-mv.z*.00085; if(s<px){a*=max(.25,s/px); s=px;} a*=smoothstep(.12,.5,-mv.z);
    mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vB=K.z; vA=a; vD=-mv.z; vL=.5+.5*dot(normalize(rel.xz+vec2(.0001)),normalize(uS.xz))*smoothstep(0.,.03,length(rel.xz)); vC=uLed[int((J.w<50.?J.w:J.w-50.)/2.1+.5)+(J.w<50.?0:${Dn})]*(1.25*exp(-rel.y*1.6)+.30); gl_Position=projectionMatrix*mv;}`,fragmentShader:Ww})),nh.frustumCulled=!1,nh.renderOrder=3,xx.add(nh)}var Ww=`varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL; ${Yc}${kw}
 void main(){float r=dot(vU,vU); if(r>1.)discard; float a; vec3 c;
  if(vK>1.5){a=vA*(1.-r)*(1.-r); c=vec3(1.5,1.68,1.85);}
  else if(vK>.5){float n=nd(vU*vec2(1.7,2.3)+vB*91.).x; a=vA*smoothstep(1.05,.25,r+(n-.5)*1.1); c=mix(vec3(.60,.80,1.02),vec3(1.95,1.95,1.93),smoothstep(.1,.95,vL*.62+n*.45+vU.y*.08));}
  else {a=vA*smoothstep(1.,.45,r); float g=length(vU-vec2(-.3,.35)); c=mix(vec3(1.25,1.45,1.65),vec3(.50,.72,.95),smoothstep(.75,.0,r)*.75)+vec3(2.6,2.5,2.3)*smoothstep(.42,.05,g);}
  c=c*uSky[6].rgb+vC*dot(c,vec3(.45)); c=mix(c,uSky[0].rgb,smoothstep(150.,560.,vD)); gl_FragColor=vec4(c,a);${Ow}}`,$p=lh?900:2200,im=Array.from({length:$p},()=>({t:9,life:0})),hx=0,rh,ah,po,qw=new We(0,-99,0,0);function OI(){let n=new Dc;n.setAttribute("position",new Qe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),rh=new Yi(new Float32Array($p*4),4),ah=new Yi(new Float32Array($p*4),4);for(let e of[rh,ah])e.setUsage(Iu);n.setAttribute("aP",rh),n.setAttribute("aV",ah),n.instanceCount=0,po=new et(n,new yt({transparent:!0,depthWrite:!1,side:bt,uniforms:{uSky:{value:Zn},uJ:Yp,uLed:{value:sl.subarray(0,Dn*3)}},vertexShader:`attribute vec4 aP,aV; uniform vec4 uJ[${Dn}]; uniform vec3 uLed[${Dn}]; varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec3 vv=(viewMatrix*vec4(aV.xyz,0.)).xyz; float sl=length(vv.xy), s=aP.w, k=floor(aV.w), a=fract(aV.w); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x); float px=-mv.z*.00085; if(s<px){a*=max(.3,s/px);s=px;} a*=k<.5?smoothstep(.10,.55,-mv.z):smoothstep(.45,1.5,-mv.z); float len=k>1.5?1.:1.+min(sl*(k>.5?.016:.012)/s,8.); mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vA=a; vK=k; vB=fract(aP.w*977.); vL=.65; vD=-mv.z; vC=vec3(0.); for(int i=0;i<${Dn};i++){vec2 o=aP.xz-uJ[i].xy; vC+=uLed[i]*step(.01,uJ[i].w)*.8/(1.+dot(o,o)*1.2);} gl_Position=projectionMatrix*mv;}`,fragmentShader:Ww})),po.frustumCulled=!1,po.renderOrder=3,xx.add(po)}var Mt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);function Gp(n,e,t,i,s,r,a,o,c=0){let l=im[hx];hx=(hx+1)%$p,Object.assign(l,{x:n,y:e,z:t,vx:i,vy:s,vz:r,s:a,kind:o,t:-c,life:o===2?Mt(.5,1.1):3,wy:xo(n,t)??-.02})}function sm(n,e,t,i,s=0,r=0){let a=Math.min(1,i/5),o=Math.round((lh?.45:1)*(60+1150*a)),c=Mt(6.28),l=.26+.1*a;mo(n,t,.7,-.15*a-.02,-2.2*a,.35+.6*a);for(let u=0;u<10;u++){let f=u*.628+c;mo(n+Math.cos(f)*.5,t+Math.sin(f)*.5,.22,.045*a,.5*a,.5*a)}ih.push([.17,()=>mo(n,t,.5,.07*a,2.9*a,.6*a)]);for(let u=0;u<o;u++){let f=Mt(6.283),h=1+.45*Math.cos(f*7+c)+.25*Math.cos(f*12+c*2),d=Mt(),p=(1.1+4.3*a)*(.22+.78*d*d**.4)*(.6+.4*h),x=(.5+1.5*a)*(.35+.75*Mt())*(1.1-.35*d),m=l*Mt(.75,1.2),g=u%2&&d<.8&&a>.12?1:0;Gp(n+Math.cos(f)*m,e+.01,t+Math.sin(f)*m,Math.cos(f)*x+s*.35,p*(g?.85:1),Math.sin(f)*x+r*.35,g?Mt(.005,.018):.0014+.004*Math.random()**2.5,g,Mt(.1))}for(let u=0;u<o*.22;u++){let f=Mt(6.283),h=Mt(.09);Gp(n+Math.cos(f)*h,e+.02,t+Math.sin(f)*h,Mt(-.35,.35)+s*.2,Mt(1.2,2.2+3*a),Mt(-.35,.35)+r*.2,u%2?Mt(.002,.006):Mt(.012,.034),u%2?0:1,Mt(.17,.28))}for(let u=0;u<46*a;u++){let f=Mt(6.283);Gp(n+Math.cos(f)*.3,e+.1,t+Math.sin(f)*.3,Math.cos(f)*Mt(.3,1),Mt(.8,2.6),Math.sin(f)*Mt(.3,1),Mt(.1,.26),2,Mt(.12))}}var ih=[],Bp=0,zp=1;function Mx(n,e,t,i,s,r){let a=Math.hypot(s,r);if(a<.15)return Bp=.3,!1;let o=Math.min(1,a/2.2),c=s/a,l=r/a;for(let h of[-1,1])mo(e+c*.24-l*h*.13,i+l*.24+c*h*.13,.17,0,1.9*o*n*60*.1,.035*o),mo(e-c*.18-l*h*.12,i-l*.18+c*h*.12,.16,0,-1.7*o*n*60*.1,.02*o);if(Bp+=a*n,Bp<.62)return!1;Bp=0,zp=-zp;let u=e+c*.3-l*zp*.13,f=i+l*.3+c*zp*.13;mo(u,f,.24,-.012,-.5*o,.35*o);for(let h=0;h<(lh?20:48)*o;h++){let d=Mt(6.283),p=Mt(.3,1);Gp(u+Math.cos(d)*.1,t+.01,f+Math.sin(d)*.1,Math.cos(d)*p*.8+c*p*1.3*o,Mt(.5,1.9)*o,Math.sin(d)*p*.8+l*p*1.3*o,h%4?Mt(.0018,.0055):Mt(.008,.02),h%4?0:1,Mt(.05))}return!0}function BI(n){for(let e=ih.length-1;e>=0;e--)(ih[e][0]-=n)<=0&&(ih[e][1](),ih.splice(e,1));for(let e of im){if(e.t>=e.life||(e.t+=n,e.t<0))continue;let t=.35+2.6*rl(e.x,e.z),i=e.kind===2?2.2:e.kind?.05:.11,s=e.vx-Vp*t*.6,r=e.vz-Wp*t*.6,a=Math.hypot(s,e.vy,r)*i;e.vx-=s*a*n,e.vy-=(uo*(e.kind===2?.35:1)+e.vy*a)*n,e.vz-=r*a*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<e.wy&&e.vy<0&&(xo(e.x,e.z)!==null&&e.kind!==2&&mo(e.x,e.z,e.kind?.1:.07,0,e.kind?-.45:-.28,e.kind?.16:.05),e.life=0)}}function zI(n){let e=0;for(let t of im)t.t>=t.life||t.t<0||(rh.setXYZW(e,t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n,t.kind===2?t.s*(1+t.t*1.5):t.s),ah.setXYZW(e,t.vx,t.vy,t.vz,t.kind+(t.kind===2?.12*(1-t.t/t.life):t.kind?.62:.85)),e++);po.geometry.instanceCount=e,po.visible=e>0,e&&(rh.needsUpdate=ah.needsUpdate=!0)}var Xw={palm:[6.6,.34,.34,.3,0,2],tree:[2.9,.085,.85,.055,.34,0],o_tree:[6.2,.2,.46,.15,.36,0],o_weep:[5.6,.17,.42,.13,.2,1],o_orch:[2.8,.08,.8,.06,.34,0],o_shrub:[.75,.035,1.3,.02,.3,0],o_bush:[.95,.03,1.2,.018,.28,0],o_bushf:[.8,.03,1.2,.018,.28,0],o_bushg:[1.5,.05,1,.025,.28,0],o_thuja:[1,.035,1.5,.01,.16,0]},wx=Object.keys(Xw),HI=`${Zp}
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
}`;function GI(n){let e=n.index,t=n.attributes.position,i=t.count,s=new Int32Array(i).map((c,l)=>l),r=c=>{for(;s[c]!==c;)c=s[c]=s[s[c]];return c};for(let c=0;c<e.count;c+=3){let l=r(e.getX(c));s[r(e.getX(c+1))]=l,s[r(e.getX(c+2))]=l}let a=new Float32Array(i*4),o=new Float32Array(i*4);for(let c=0;c<i;c++){let l=r(c)*4;a[l]+=t.getX(c),a[l+1]+=t.getY(c),a[l+2]+=t.getZ(c),a[l+3]++}for(let c=0;c<i;c++){let l=r(c)*4,u=a[l+3],f=Math.sin((a[l]*12.99+a[l+1]*78.23+a[l+2]*37.72)/u)*43758.5;o.set([a[l]/u,a[l+1]/u,a[l+2]/u,f-Math.floor(f)],c*4)}n.setAttribute("aCard",new Qe(o,4))}function Sx(n,e){let t=Xw[e.replace("~lo","")];if(!t)return;let i=n.material,s=i.clone(),r=i.onBeforeCompile,a=i.customProgramCacheKey(),o=t[5]!==2&&/^img:o_(leaf|shade|weep|flora)/.test(i.name);o&&GI(n.geometry),o&&(s.defines={...s.defines,USE_CARD:""});let c={value:new We(...t)},l={value:new ve(t[4],t[5])};s.onBeforeCompile=(u,f)=>{r.call(s,u,f),Object.assign(u.uniforms,{uT:Ar,uTree:c,uLeaf:l}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+HI).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 swayed=position; sway(swayed,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=swayed;")},s.customProgramCacheKey=()=>a+"wind"+(o?1:0),n.material=s}function Ex(n,e,t){bn=n,xx=e,Hp=t}function Tx(){if(OI(),il=Jp.length>0&&(bn.extensions.has("EXT_color_buffer_float")||bn.extensions.has("EXT_color_buffer_half_float")),il&&(kI(),LI(),Xs.on.value=1),Ar.value=1,il)for(let n=0;n<70;n++)jw()}function jw(){let n=bn.autoClear,e=bn.getRenderTarget();if(bn.autoClear=!1,Ar.value=(Ar.value+go)%7200,il){let t=gx.uniforms,[i,s]=ch;t.uT.value=Ar.value,t.uMe.value.copy(qw),Nw(gx,s),sh.uniforms.uP0.value=t.uP.value,sh.uniforms.uV0.value=t.uV.value,t.uP.value=s.textures[0],t.uV.value=s.textures[1],sh.uniforms.uP1.value=s.textures[0],ch=[s,i],NI(),oh.uniforms.uA.value=ho[0].texture,Nw(oh,ho[1]),ho.reverse(),bn.setRenderTarget(ho[0]),bn.render(px,qp),fo&&(Xp.geometry.setDrawRange(0,fo),jp.needsUpdate=Kp.needsUpdate=!0,bn.render(Xp,qp))}fo=0,BI(go),bn.setRenderTarget(e),bn.autoClear=n}function Ax(n,e,t,i){let s=Math.min(.07,Math.max(0,n-Dw));Dw=n,FI(Ar.value),qw.set(e,t,i,1),Qu+=s;let r=0;for(;Qu>=go&&r++<5;)Qu-=go,jw();if(il){Xs.tex.value=ho[0].texture;let a=nh.material.uniforms;a.uP.value=ch[0].textures[0],a.uV.value=ch[0].textures[1],a.uLate.value=Qu}po&&zI(Qu)}var VI={get ok(){return il},get drops(){return Ft.n},get bits(){return im.filter(n=>n.t<n.life).length},read(){let n=new Float32Array(gn*gn*4),e=new Uint16Array(gn*gn*4);bn.readRenderTargetPixels(ho[0],0,0,gn,gn,e);for(let t=0;t<e.length;t++)n[t]=Za.fromHalfFloat(e[t]);return n},SIM:gn,SIZE:bo,centre:Xs.c.value};var Dx={};ci(Dx,{again:()=>cm,debug:()=>XI,init:()=>Px,paint:()=>Ix,reach:()=>om,show:()=>Lx});var js=48,WI=640,rm={x0:-8.5,x1:48.5,y0:-4,y1:22},$w=[0,2.75,5.3,8.55,11.8,-3.5],_o=new Map,ba=new gs,Cx="#24303a",qI=new on({color:Cx,side:fn,toneMapped:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-400}),ei=null,Zw,yo,Qw=[0,0,0],am=0,vo=0,Kw="",Yw=0;function Px(n){ei=n,yo=ei.canvas,Zw=yo.getContext("2d")}var eS=n=>{let e=0;return n<-1.2?5:($w.forEach((t,i)=>{i<5&&n>t-1.2&&(e=i)}),e)};function Jw(n,e,t,i,s,r,a,o,c){let{R:l,sc:u}=ei,f=l.getDrawingBufferSize(new ve),h=l.getPixelRatio(),d=Math.min((i-e)/(s-t)*WI*(c?1.1:1),f.x),p=Math.floor(Math.min(d,f.y*(i-e)/(s-t))),x=Math.floor(p*(s-t)/(i-e));Object.assign(ba,{left:-(i-e)/2,right:(i-e)/2,top:(s-t)/2,bottom:-(s-t)/2,near:a,far:o}),ba.position.set((e+i)/2,r,-(t+s)/2),ba.rotation.set(-Math.PI/2,0,0),ba.updateProjectionMatrix(),ba.updateMatrixWorld();let{near:m,far:g}=u.fog,v=l.toneMappingExposure,S=ei.U.on.value,_=l.autoClear,M=l.getClearColor(new me),y=ei.sky;u.fog.near=1e7,u.fog.far=2e7,ei.U.on.value=0,y.visible=!1,l.toneMappingExposure=c?1.25:.8,l.setClearColor(Cx),ei.lod(!1,ba),l.setViewport(0,0,p/h,x/h),l.setScissor(0,0,p/h,x/h),l.setScissorTest(!0),l.clear(),l.autoClear=!1,ei.day(()=>l.render(u,ba)),c&&(u.overrideMaterial=qI,l.render(u,ba),u.overrideMaterial=null);let b=document.createElement("canvas");b.width=p,b.height=x,b.getContext("2d").drawImage(l.domElement,0,l.domElement.height-x,p,x,0,0,p,x),l.setScissorTest(!1),l.setViewport(0,0,f.x/h,f.y/h),l.autoClear=_,l.setClearColor(M),l.toneMappingExposure=v,y.visible=!0,ei.U.on.value=S,u.fog.near=m,u.fog.far=g,_o.set(n,{c:b,x0:e,y0:t,x1:i,y1:s})}function Ix(){if(!ei)return;let[n,e,t]=Qw,i=ei.outside();if(am--,!i){let c=eS(t),l="f"+c;_o.has(l)||(Jw(l,rm.x0,rm.y0,rm.x1,rm.y1,$w[c]+2.15,.01,c===1?5.2:2.6,!0),am=20);return}let s=null,r=46,a=Math.floor(n/js),o=Math.floor(e/js);for(let c=a-1;c<=a+1;c++)for(let l=o-1;l<=o+1;l++){if(_o.has(c+","+l))continue;let u=Math.hypot(Math.max(c*js-n,0,n-(c+1)*js),Math.max(l*js-e,0,e-(l+1)*js));u<r&&(r=u,s=[c,l])}s&&(r===0||am<=0)&&(Jw(s.join(),s[0]*js,s[1]*js,(s[0]+1)*js,(s[1]+1)*js,95,1,130,!1),am=8)}function Lx(n,e,t,i){Qw=[n,e,t];let s=performance.now();if(!ei||s-Yw<30)return;Yw=s;let r=ei.outside(),a=eS(t),o=yo.clientWidth;if(!o)return;let c=Math.min(devicePixelRatio||1,2),l=Math.round(o*c);yo.width!==l&&(yo.width=yo.height=l);let u=r?27:10.5;vo=vo?vo+(u-vo)*.12:u;let f=l/2/vo,h=Zw;h.setTransform(1,0,0,1,0,0),h.fillStyle=Cx,h.fillRect(0,0,l,l),h.imageSmoothingQuality="high",h.translate(l/2,l/2),h.rotate(i),h.scale(f,f);let d=_=>h.drawImage(_.c,_.x0-n,-(_.y1-e),_.x1-_.x0+.05,_.y1-_.y0+.05),p=vo*1.02;for(let[_,M]of _o)_[0]!=="f"&&M.x1>n-p&&M.x0<n+p&&M.y1>e-p&&M.y0<e+p&&d(M);if(!r){h.fillStyle="rgba(20,28,36,.62)",h.fillRect(-p*2,-p*2,p*4,p*4);let _=_o.get("f"+a);_&&d(_)}for(let[_,M,y,b]of ei.dots?.()??[])Math.hypot(_-n,M-e)>om()||(h.globalAlpha=Math.abs(y-t)>2.2?.4:1,h.beginPath(),h.arc(_-n,e-M,4.2*l/132/f,0,7),h.fillStyle=b,h.fill(),h.lineWidth=1.6*l/132/f,h.strokeStyle="#fff",h.stroke());h.globalAlpha=1,h.setTransform(1,0,0,1,l/2,l/2);let x=l/132,m=i+Math.PI/2-.119,g=l/2-9*x;h.fillStyle="#fff",h.font=`700 ${10.5*x}px system-ui,sans-serif`,h.textAlign="center",h.textBaseline="middle",h.lineWidth=3*x,h.strokeStyle="rgba(16,24,32,.75)",h.strokeText("N",Math.sin(m)*g,-Math.cos(m)*g),h.fillText("N",Math.sin(m)*g,-Math.cos(m)*g);let v=h.createRadialGradient(0,0,0,0,0,34*x);v.addColorStop(0,"rgba(255,255,255,.75)"),v.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=v,h.beginPath(),h.moveTo(0,0),h.arc(0,0,34*x,-Math.PI/2-.62,-Math.PI/2+.62),h.fill(),h.beginPath(),h.arc(0,0,5.2*x,0,7),h.fillStyle="#e5482d",h.fill(),h.lineWidth=2*x,h.strokeStyle="#fff",h.stroke();let S="Map. You are "+(r&&t<2?"outside":"on: "+ei.level(t));S!==Kw&&(Kw=S,yo.setAttribute("aria-label",S))}var om=()=>vo*.94;function cm(){_o.clear()}var XI={tiles:_o};var Hx={};ci(Hx,{init:()=>Bx,show:()=>zx});var Pi={tops:[{id:"tee",name:"T-shirt",src:"male_casualsuit04",print:1,colour:"#26282c"},{id:"fit",on:"f",name:"Fitted T-shirt",src:"female_casualsuit01",print:1,colour:"#c9d6cf"},{id:"long",name:"Long sleeves",src:"male_casualsuit02",print:1,colour:"#3f6b57"},{id:"hoodie",back:1,name:"Staff hoodie",src:"male_casualsuit02",own:1,colour0:"#26282c"},{id:"check",name:"Check shirt",src:"male_casualsuit03",own:1,gray:"dye"},{id:"blouse",on:"f",name:"Blouse",src:"female_elegantsuit01",colour:"#e8e2d4"},{id:"field",name:"Field jacket",src:"male_casualsuit05",own:1,gray:"solid"},{id:"suit",name:"Suit jacket",src:"male_elegantsuit01",own:1,gray:"solid",key:1},{id:"dinner",name:"Dinner jacket",src:"toigo_suit_with_dinner_jacket",own:1,gray:"solid",key:1},{id:"double",on:"f",name:"Double breasted",src:"toigo_female_double-breasted_suit",own:1,gray:"solid",key:1},{id:"blazer",on:"f",name:"Fitted blazer",src:"toigo_female_suit",own:1,gray:"solid",key:1},{id:"shirt",name:"Shirt and jeans",src:"male_casualsuit01",own:1,gray:"dye",whole:1},{id:"overall",name:"Overalls",src:"male_worksuit01",own:1,gray:"dye",whole:1},{id:"robe",on:"f",name:"Robe",src:"mindfront_kimono",own:1,gray:"dye",whole:1},{id:"dress",on:"f",name:"Long dress",src:"aethelraed_flapper_dress",own:1,gray:"solid",whole:1},{id:"midi",on:"f",name:"Midi dress",src:"toigo_halter_dress_midi",own:1,gray:"solid",whole:1}],legs:[{id:"jeans",name:"Jeans",src:"male_casualsuit04",own:1,gray:"dye"},{id:"leggings",name:"Leggings",src:"female_sportsuit01",colour:"#2e3138"},{id:"pleat",name:"Suit trousers",src:"male_elegantsuit01",own:1,gray:"solid"},{id:"skirt",on:"f",name:"Skirt",src:"female_elegantsuit01",own:1,gray:"solid"},{id:"pencil",on:"f",name:"Pencil skirt",src:"toigo_female_suit",own:1,gray:"solid"}],shoes:[{id:"s1",name:"Brown leather shoes",src:"shoes01",own:1},{id:"s2",name:"Camouflage trainers",src:"shoes02",own:1},{id:"s3",name:"Black shoes",src:"shoes03",own:1},{id:"s4",name:"Black shoes with socks",src:"shoes04",own:1},{id:"s5",name:"Striped trainers",src:"shoes05",own:1},{id:"s6",name:"Blue trainers",src:"shoes06",own:1}],hair:[{id:"bald",name:"No hair",src:""},{id:"crop",on:"m",name:"Cropped",src:"short04"},{id:"short",on:"m",name:"Short",src:"short01"},{id:"fringe",on:"m",name:"Short fringe",src:"short02"},{id:"swept",name:"Swept",src:"short03"},{id:"slick",on:"m",name:"Slicked back",src:"culturalibre_hair_02"},{id:"tousled",on:"m",name:"Tousled",src:"culturalibre_hair_05"},{id:"afro",name:"Afro",src:"afro01"},{id:"bob",on:"f",name:"Bob",src:"bob02"},{id:"layers",on:"f",name:"Layered bob",src:"bob01"},{id:"blunt",on:"f",name:"Blunt bob",src:"toigo_blunt_bob"},{id:"bangs",on:"f",name:"Bob with fringe",src:"toigo_blunt_bob_with_bangs"},{id:"angled",on:"f",name:"Angled bob",src:"toigo_inverted_bob"},{id:"curl",on:"f",name:"Curled bob",src:"toigo_curled_under_bob_with_bangs"},{id:"pony",on:"f",back:1,name:"Ponytail",src:"ponytail01"},{id:"braid",on:"f",back:1,name:"Braid",src:"braid01"},{id:"twin",on:"f",back:1,name:"Two braids",src:"elvs_double_mh_braid"},{id:"crown",on:"f",back:1,name:"Braided bun",src:"elvs_reverse_french_braid_bun"},{id:"bun",on:"f",back:1,name:"Low bun",src:"rehmanpolanski_hair_bun_brown"},{id:"wavy",on:"f",name:"Long",src:"long01"},{id:"sleek",on:"f",name:"Long and straight",src:"culturalibre_hair_01"}],eyes:[{id:"darkbrown",name:"Dark brown",src:"darkbrown"},{id:"blackbrown",name:"Black brown",src:"blackbrown"},{id:"brown",name:"Brown",src:"brown"},{id:"brownlight",name:"Light brown",src:"brownlight"},{id:"green",name:"Green",src:"green"},{id:"bluegreen",name:"Blue green",src:"bluegreen"},{id:"grey",name:"Grey",src:"grey"},{id:"lightblue",name:"Light blue",src:"lightblue"},{id:"blue",name:"Blue",src:"blue"},{id:"deepblue",name:"Violet",src:"deepblue"},{id:"ice",name:"Pale green",src:"ice"}],colours:{cloth:["#f2f2ee","#c9c1b2","#8d9196","#26282c","#7c1f2b","#c0392f","#d8712f","#d8a13c","#a3de83","#3f6b57","#4f9a94","#7fb2d6","#33507a","#1d2747","#6a4a86","#d79aa8","#7b4a3a"],hair:["#1c1614","#2a2220","#3a2419","#5b3a26","#8a6844","#c49a5c","#e4cf9c","#a4553a","#77716c","#d6d3ce","#33507a","#4f9a94","#6a4a86","#c04f7a"],skin:["#eac3aa","#ddae8c","#c99672","#b97f58","#95603f","#74462d","#55321f","#3b241a"]},cast:[{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"fringe",eyes:"brown",topc:"#26282c",hairc:"#2a2220",beard:.5,print:1},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"sleek",eyes:"brownlight",topc:"#7b4a57",legsc:"#8b8782",hairc:"#3a2419"},{sex:"m",top:"tee",legs:"jeans",shoes:"s3",hair:"short",eyes:"darkbrown",topc:"#d8a13c",hairc:"#1c1614",beard:.35},{sex:"f",top:"fit",legs:"jeans",shoes:"s4",hair:"pony",eyes:"green",topc:"#c9d6cf",hairc:"#4a3022"},{sex:"m",top:"tee",legs:"jeans",shoes:"s2",hair:"tousled",eyes:"darkbrown",topc:"#e6e3dc",hairc:"#2a2220",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"afro",eyes:"darkbrown",topc:"#e8e2d4",legsc:"#3a3d44",hairc:"#241a17"},{sex:"m",top:"shirt",legs:"jeans",shoes:"s5",hair:"crop",eyes:"brownlight",hairc:"#8a6844",beard:.3},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"crown",eyes:"darkbrown",topc:"#cfc4b0",legsc:"#2e3138",hairc:"#241a17",glasses:1},{sex:"m",top:"check",legs:"jeans",shoes:"s1",hair:"crop",eyes:"darkbrown",hairc:"#2a2220",beard:.75},{sex:"f",top:"blazer",legs:"pencil",shoes:"s6",hair:"wavy",eyes:"brown",hairc:"#3a2419"},{sex:"m",top:"suit",legs:"pleat",shoes:"s3",hair:"slick",eyes:"brown",hairc:"#77716c",beard:.4},{sex:"f",top:"fit",legs:"jeans",shoes:"s2",hair:"braid",eyes:"darkbrown",topc:"#b5483f",hairc:"#201715"},{sex:"m",top:"field",legs:"jeans",shoes:"s4",hair:"short",eyes:"darkbrown",hairc:"#1d1614"},{sex:"f",top:"fit",legs:"jeans",shoes:"s5",hair:"bob",eyes:"blue",topc:"#33507a",legsc:"#4a4a50",hairc:"#a4553a"},{sex:"m",top:"overall",legs:"jeans",shoes:"s3",hair:"fringe",eyes:"brown",hairc:"#4a423d",beard:.9},{sex:"f",top:"long",legs:"jeans",shoes:"s6",hair:"angled",eyes:"darkbrown",topc:"#3c5a52",legsc:"#c9c1b2",hairc:"#2a2220"},{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"crop",eyes:"blue",topc:"#3f6b57",hairc:"#4b3527",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"bun",eyes:"darkbrown",topc:"#4f9a94",hairc:"#1f1715"},{sex:"m",top:"tee",legs:"jeans",shoes:"s4",hair:"tousled",eyes:"darkbrown",topc:"#8f3f3a",hairc:"#1d1a1a"},{sex:"f",top:"fit",legs:"jeans",shoes:"s1",hair:"bangs",eyes:"darkbrown",topc:"#e0c9c9",hairc:"#1e1a1c"}]};var Nx=Pi.cast.length,lm=n=>`hsl(${30+Math.round(n*111)%300} 72% 46%)`,KI=["top","legs","shoes","hair"],YI=["topc","legsc","shoesc","hairc","skin"],JI={top:"tops",legs:"legs",shoes:"shoes",hair:"hair",eyes:"eyes"},$I={top:"tee",legs:"jeans",shoes:"s1",hair:"crop"},ZI=["eyes","beard","glasses","print"],Fx=n=>Pi[JI[n]],Cr=(n,e)=>Fx(n).find(t=>t.id===e);function xa(n){if(!n||typeof n!="object")return null;let e={};for(let t of KI)Cr(t,n[t])&&(e[t]=n[t]);for(let t of YI)typeof n[t]=="string"&&/^#[0-9a-f]{6}$/i.test(n[t])&&(e[t]=n[t].toLowerCase());return Object.keys(e).length?e:null}var Mo=(n,e)=>{let t=Pi.cast[n]??Pi.cast[0],i={...$I,...e??t};for(let s of ZI)i[s]=t[s];return i},Rr={wide:10,w:144,h:160,parts:["cast","tops","legs","shoes","hair"]},tS=(n,e)=>{for(let t of Rr.parts){if(t===n)return[e%Rr.wide,Math.floor(e/Rr.wide)];e+=Pi[t].length}},Ux=Rr.parts.reduce((n,e)=>n+Pi[e].length,0);var kx={school:{at:[22,-3],say:"The school is this way",here:[[-20,-66],[60,-66],[60,30],[-20,30]]},dorms:{at:[165,-345],say:"The student residence is this way",here:[[103,-226],[103,-218],[116,-212],[172,-216],[228,-223],[213,-326],[250,-337],[241,-396],[213,-390],[192,-558],[76,-540],[97,-459],[114,-337],[119,-284]]}},nS=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[a,o]=t[s],[c,l]=t[r];o>e!=l>e&&n<(c-a)*(e-o)/(l-o)+a&&(i=!i)}return i},QI=matchMedia("(prefers-reduced-motion: reduce)"),al=n=>Math.atan2(Math.sin(n),Math.cos(n)),fh=n=>(al(n)*180/Math.PI).toFixed(1),fm=(n,e)=>{n.was!==e&&n.setAttribute("transform",n.was=e)},hm,sS,rS,aS,Ox={},uh="",wo=0,iS=0,um=new Map;function Bx(n,e={}){hm=n,Ox=e,sS=n.querySelector(".pin"),rS=n.querySelector(".icon"),aS=n.querySelector(".others")}var eL=.245,tL=.085,nL=.14,iL=[.15,.2],sL=[.3,.38];function rL(n){n.sort((r,a)=>r.dir-a.dir);let e=0,t=-1;n.forEach((r,a)=>{let o=n[(a||n.length)-1],c=a?r.dir-o.dir:r.dir-o.dir+Math.PI*2;c>t&&(t=c,e=a)});let i=[],s=null;for(let r=0;r<n.length;r++){let a=n[(e+r)%n.length],o=s?.at(-1),c=o&&hh.get(a.id)!==void 0&&hh.get(a.id)===hh.get(o.id)?1:0;s&&al(a.dir-o.dir)<iL[c]&&al(a.dir-s[0].dir)<sL[c]?s.push(a):i.push(s=[a])}return hh.clear(),i.map(r=>{let a=Math.min(...r.map(o=>o.id));for(let o of r)hh.set(o.id,a);return{key:a,n:r.length,look:r[0].look,true:Math.atan2(r.reduce((o,c)=>o+Math.sin(c.dir),0),r.reduce((o,c)=>o+Math.cos(c.dir),0))}})}var hh=new Map;function aL(){let n=document.createElementNS("http://www.w3.org/2000/svg","g");return n.innerHTML='<g class="size"><path stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><text text-anchor="middle" dy=".36em" fill="#fff"/></g>',aS.append(n),{g:n,path:n.querySelector("path"),text:n.querySelector("text"),side:0,at:null,was:""}}function oL(n,e,t,i){let s=Ox.reach?.()??0,r={1:[],[-1]:[]},a=[],o=new Set;for(let c of Ox.people?.()??[]){let l=c.now.x-n,u=c.now.y-e;Math.hypot(l,u)>s&&a.push({id:c.id,look:c.look,dir:Math.atan2(l,u)})}for(let c of rL(a)){let l=um.get(c.key);l||um.set(c.key,l=aL()),o.add(c.key),l.true=c.true,l.half=c.n>1?nL:tL;let u=c.n+"|"+c.look;if(l.was!==u){l.was=u;let h=c.n>1;l.path.setAttribute("d",h?"M0-16.5 7.2-5.4A9 9 0 1 1-7.2-5.4Z":"M0-12 4.9-3.5A6 6 0 1 1-4.9-3.5Z"),l.path.setAttribute("fill",h?"#16201b":lm(c.look)),l.text.textContent=h?c.n:"",l.g.dataset.n=c.n}let f=al(l.true-wo);(!l.side||Math.abs(f)>.43)&&(l.side=f<0?-1:1),l.off=f*l.side,r[l.side].push(l)}for(let[c,l]of um)o.has(c)||(l.g.remove(),um.delete(c));for(let c of[1,-1]){let l=eL;for(let u of r[c].sort((f,h)=>f.off-h.off)){let f=Math.max(u.off,l+u.half),h=wo+f*c;l=f+u.half,u.at=u.at===null?h:u.at+al(h-u.at)*i,fm(u.g,`rotate(${fh(u.at+t)}) translate(0 -70) rotate(${fh(u.true-u.at)})`),fm(u.text,`rotate(${fh(-u.true-t)})`)}}}function zx(n,e,t){if(!hm)return;let i=performance.now(),s=Math.min(.1,(i-iS)/1e3);iS=i;let r=nS(n,e,kx.school.here)?"dorms":nS(n,e,kx.dorms.here)?"school":uh||"school",a=kx[r],o=Math.atan2(a.at[0]-n,a.at[1]-e),c=!uh,l=QI.matches?1:1-Math.exp(-s*7);r!==uh&&(uh=r,hm.dataset.to=uh,hm.setAttribute("aria-label",a.say)),wo=c?o:wo+al(o-wo)*l,fm(sS,`rotate(${fh(wo+t)}) translate(0 -64)`),fm(rS,`rotate(${fh(-wo-t)})`),oL(n,e,t,l)}var Hm={};ci(Hm,{call:()=>Zv,chat:()=>ey,debug:()=>$L,door:()=>Qv,dots:()=>ay,enter:()=>ry,init:()=>ty,live:()=>er,near:()=>km,net:()=>Kv,people:()=>$v,preview:()=>ny,self:()=>iy,sits:()=>Bm,some:()=>Om,update:()=>xl,wear:()=>sy});var cL={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array},So=new Map,pm=(n,e)=>(So.has(n)||So.set(n,e().catch(t=>{throw So.delete(n),t})),So.get(n)),mm=n=>pm(n,async()=>{let e=await Er(await Nt("people:"+n)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s={h:i},r=4+t;for(let[a,o,c,l]of i.arrays){let u=cL[o],f=c*u.BYTES_PER_ELEMENT,h=new Uint8Array(l*f);for(let d=0;d<f;d++)for(let p=0;p<l;p++)h[p*f+d]=e[r+d*l+p];r+=l*f,s[a]=new u(h.buffer)}return s}),Vx=n=>pm("avif:"+n,()=>Nt("people:"+n+":pic")),lL=n=>pm("pic:"+n,async()=>{let e=new Gt(await yp(await Vx(n)));return e.colorSpace=vt,e.flipY=!1,e.anisotropy=4,e.needsUpdate=!0,e}).catch(e=>{throw So.delete("avif:"+n),e}),dm=new Map,ph=new Set,uL=n=>{dm.set(n,(dm.get(n)??0)+1),ph.delete(n)},oS=n=>{let e=dm.get(n)-1;if(dm.set(n,e),!e)for(ph.add(n);ph.size>12;){let[t]=ph;ph.delete(t),So.get("pic:"+t)?.then(i=>{i.dispose(),i.image?.close?.()},()=>{}),So.delete("pic:"+t)}},lS=(n,e)=>{for(let t=e;t<n.length;t++)n[t]+=n[t-e];return n},uS=()=>mm("base").then(n=>(n.sum??=lS(n.mean,3),n)),hS=n=>pm("body:"+n,async()=>{let[e,t]=await Promise.all([uS(),mm("body_"+n)]),i=lS(t.pos,3),s=new Float32Array(i.length);for(let r=0;r<i.length;r++)s[r]=(e.sum[r]+i[r])*e.h.step;return{P:s,h:t.h}});function Gx(n,e,t){let i=new Float32Array(n.length);for(let s=0;s<e.length;s+=3){let r=t[e[s]]*3,a=t[e[s+1]]*3,o=t[e[s+2]]*3,c=n[a]-n[r],l=n[a+1]-n[r+1],u=n[a+2]-n[r+2],f=n[o]-n[r],h=n[o+1]-n[r+1],d=n[o+2]-n[r+2],p=l*d-u*h,x=u*f-c*d,m=c*h-l*f;for(let g of[r,a,o])i[g]+=p,i[g+1]+=x,i[g+2]+=m}return i}function hL(n,e){let t=n.ref.length/3,i=new Float32Array(t*3),s=n.h.wide,r=n.h.off,a=[0,1,2].map(o=>{let c=n.h.scale?.[o];return n.h.scale?c?Math.abs(e[c[0]*3+o]-e[c[1]*3+o])/c[2]:.1:1});for(let o=0;o<t;o++){let c=n.w[o*2]*s,l=n.w[o*2+1]*s,u=1-c-l,f=n.ref[o*3]*3,h=n.ref[o*3+1]*3,d=n.ref[o*3+2]*3;for(let p=0;p<3;p++)i[o*3+p]=e[f+p]*c+e[h+p]*l+e[d+p]*u+n.off[o*3+p]*r*a[p]}return i}function cS({X:n,g:e},t,i,s,r=()=>!0){let a=e.src,o=Gx(n,e.idx.subarray(0,e.h.lod[0]),a),c=[],l=9,u=-9;for(let p=0;p<t.length/3;p++)r(p)&&(l=Math.min(l,t[p*3+1]),u=Math.max(u,t[p*3+1]));let f=(p,x)=>{if(p[1]<l-.03||p[1]>u+.03)return;let m=Math.hypot(...x)||1;c.push(...p,x[0]/m,x[1]/m,x[2]/m)},h=(p,x)=>[p[x*3],p[x*3+1],p[x*3+2]];for(let p=0;p<n.length/3;p++)f(h(n,p),h(o,p));for(let p=0;p<e.h.lod[0];p+=3){let x=[0,1,2].map(g=>a[e.idx[p+g]]),m=g=>[0,1,2].map(v=>x.reduce((S,_)=>S+g[_*3+v],0)/3);f(m(n),m(o))}let d=new Float32Array(c);for(let p=0;p<t.length/3;p++){if(!r(p))continue;let x=p*3,m=t[x],g=t[x+1],v=t[x+2],S=i[x],_=i[x+1],M=i[x+2],y=.0036,b=-1;for(let F=0;F<d.length;F+=6){let D=m-d[F],I=g-d[F+1],O=v-d[F+2],z=D*D+I*I+O*O;z>.0036||S*d[F+3]+_*d[F+4]+M*d[F+5]<=0||z<y&&(y=z,b=F)}if(b<0)continue;let w=(m-d[b])*d[b+3]+(g-d[b+1])*d[b+4]+(v-d[b+2])*d[b+5],P=Math.sqrt(Math.max(0,y-w*w)),R=Math.min(0,-s-w)*(1-Math.min(1,Math.max(0,(P-.012)/.04)));for(let F=0;F<3;F++)t[x+F]+=d[b+3+F]*R}}var fL={skin:"vec4 t=texture2D(map,vMapUv); vec3 c=t.rgb*tone; c=mix(c,hair*.53,clamp((1.-t.a)/.6*beard,0.,1.)*.92); c=mix(c,hair*.61,vZone*.9); diffuseColor.rgb*=c;",cloth:"vec4 t=texture2D(map,vec2(vMapUv.x,two>.5?vMapUv.y*.497+.0015:vMapUv.y)), g=two>.5?texture2D(map,vec2(vMapUv.x,vMapUv.y*.497+.5015)):t; vec4 dye=vZone>.5?vec4(1.,1.,1.,0.):dyeA; vec3 c=mix(t.rgb,min(vec3(1.),g.rgb*1.64)*dye.rgb,two>.5?dye.a*smoothstep(.5,.9,g.a):1.); c=mix(c,print.rgb,two>.5?0.:clamp((1.-t.a)/.6,0.,1.)*print.a); diffuseColor.rgb*=c;",hair:"vec4 t=texture2D(map,vMapUv); diffuseColor*=vec4(t.rgb*hair,t.a);",eyes:"diffuseColor.rgb*=texture2D(map,vMapUv*vec2(.25,.3333)+eye).rgb;"};function dL(n,e,t=0){let i=new Ln({map:e,roughness:n==="eyes"?.3:.78,side:n==="skin"||n==="eyes"?hi:bt}),s=()=>({value:new me(1,1,1)}),r=i.userData.u={tone:s(),hair:s(),beard:{value:0},dyeA:{value:new We},print:{value:new We},two:{value:t},eye:{value:new ve}};return n==="hair"&&Object.assign(i,{alphaTest:.42,alphaToCoverage:!0,blending:Oc,blendSrc:la,blendDst:vu,blendSrcAlpha:vu,blendDstAlpha:la}),i.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float zone; varying float vZone;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vZone=zone;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vZone; uniform vec3 tone,hair; uniform float beard,two; uniform vec4 dyeA,print; uniform vec2 eye;`).replace("#include <map_fragment>",fL[n])},i.customProgramCacheKey=()=>"wear-"+n,i}var Ks=new me,dh=(n,e)=>{e?(Ks.set(e),n.set(Ks.r,Ks.g,Ks.b,1)):n.set(1,1,1,0)};function mh(n,e,t){let i=Mo(e,t),s=n.parts,r=(l,u)=>i[u]??Cr(l,i[l])?.colour,a=Math.max(0,Fx("eyes").findIndex(l=>l.id===i.eyes));{let l=s.skin.userData.u;if(l.beard.value=i.beard??0,i.skin){Ks.set(n.h.skin);let[u,f,h]=Ks.toArray();Ks.set(i.skin),l.tone.value.setRGB(Math.min(6,Ks.r/u),Math.min(6,Ks.g/f),Math.min(6,Ks.b/h))}else l.tone.value.setRGB(1,1,1)}let o=i.hairc??"#2a2220";for(let l of["skin","hair"])s[l]&&s[l].userData.u.hair.value.set(o);s.eyes.userData.u.eye.value.set(a%4*.25,Math.floor(a/4)/3),dh(s.top.userData.u.dyeA.value,r("top","topc")),s.legs&&dh(s.legs.userData.u.dyeA.value,r("legs","legsc")),dh(s.shoes.userData.u.dyeA.value,i.shoesc),s.glasses&&dh(s.glasses.userData.u.dyeA.value,"#22201f");let c=s.top.userData.u.print.value;dh(c,"#f2f2ee"),c.w=i.print?1:0}var ol=(n,e)=>{let t=Mo(n,e),i=Cr("top",t.top).whole;return[n,t.top,i?"":t.legs,t.shoes,t.hair,t.glasses?1:0].join()},pL=new Set([5,9,17,12,13,20,21]);function fS(n,e,t){return[["skin","base","body_"+n],["eyes","eyes","eyes"],["top","tops_"+e.top],...t?[]:[["legs","legs_"+e.legs]],["shoes","shoes_"+e.shoes],...e.hair==="bald"?[]:[["hair","hair_"+e.hair]],...e.glasses?[["glasses","glasses"]]:[]]}function Wx(n){return Promise.all([mm(n),Vx(n)])}function dS(n,e){let t=Mo(n,e);return Promise.all(fS(n,t,Cr("top",t.top).whole).map(([i,s,r=s])=>i==="skin"?Promise.all([hS(n),Vx(r)]):Wx(s)))}var Pr=new Map;function qx(n){for(let[e,t]of Pr)n.has(e)||(Pr.delete(e),t.then(i=>i?.free(),()=>{}))}function Xx(n,e){let t=ol(n,e);if(!Pr.has(t)){let i=mS(n,e);Pr.set(t,i),i.catch(()=>{Pr.get(t)===i&&Pr.delete(t)})}return Pr.get(t)}async function pS(n,e,t){let i=ol(n,e),s=Pr.get(i);if(!s)return mS(n,e,t);Pr.delete(i);let r=await s;return mh(r,n,e),r}async function mS(n,e,t){let i=Mo(n,e),s=Cr("top",i.top).whole,r=fS(n,i,s),a=r.map(([,o,c=o])=>c);a.forEach(uL);try{return await mL(n,i,e,s,r,()=>a.forEach(oS),t)}catch(o){throw a.forEach(oS),o}}async function mL(n,e,t,i,s,r,a){let[o,...c]=await Promise.all([hS(n),...s.map(async([D,I,O=I])=>{let[z,B]=await Promise.all([D==="skin"?uS():mm(I),lL(O)]);return{k:D,g:z,map:B}})]),l=o.P,u=c[0].g.h.skin;if(a?.())return r(),null;let f=new Uint8Array(u),h=new Uint8Array(u);for(let{g:D}of c){if(D.hide)for(let I=0;I<u;I++)f[I]|=D.hide[I];if(D.scalp)for(let I=0;I<u;I++)h[I]=Math.max(h[I],D.scalp[I])}let d=0;for(let D of c)D.X=D.k==="skin"?l:hL(D.g,l),D.at=d,d+=D.g.src.length;{let D=ae=>c.find(Te=>Te.k===ae),I=D("top"),O=D("legs"),z=c[0],B=ae=>Gx(ae.X,ae.g.idx.subarray(0,ae.g.h.lod[0]),ae.g.src);O&&cS(I,O.X,B(O),.006),z.X=l.slice(0,u*3);let{idx:H,src:$,si:q,h:Q}=z.g,ge=new Uint8Array(u);for(let ae=0;ae<Q.lod[0];ae+=3){let Te=[0,1,2].map(j=>$[H[ae+j]]);if(!Te.every(j=>f[j]))for(let j of Te)pL.has(q[j*4])||(ge[j]=1)}cS(I,z.X,B(z),.007,ae=>ge[ae])}let p=9;for(let D of c)if(D.k==="legs"||D.k==="top"&&i)for(let I=1;I<D.X.length;I+=3)p=Math.min(p,D.X[I]);let x=new Float32Array(d*3),m=new Int8Array(d*3),g=new Uint16Array(d*2),v=new Uint8Array(d*4),S=new Uint8Array(d*4),_=new Uint8Array(d),M=[[],[],[]],y=[[],[],[]],b={},w=[];c.forEach(({k:D,g:I,map:O,X:z,at:B},H)=>{let $=I.src.length,q=Gx(z,I.idx.subarray(0,I.h.lod[0]),I.src);for(let Te=0;Te<$;Te++){let j=I.src[Te],he=127/(Math.hypot(q[j*3],q[j*3+1],q[j*3+2])||1);for(let fe=0;fe<3;fe++)x[(B+Te)*3+fe]=z[j*3+fe],m[(B+Te)*3+fe]=Math.round(q[j*3+fe]*he);for(let fe=0;fe<4;fe++)v[(B+Te)*4+fe]=I.si[j*4+fe],S[(B+Te)*4+fe]=I.sw[j*4+fe];_[B+Te]=D==="skin"?h[j]:I.zone?.[Te]?255:0}g.set(I.uv,B*2);let Q=D==="shoes"&&p<.16?p+.022:null,ge=D==="skin"?Te=>f[I.src[Te[0]]]&&f[I.src[Te[1]]]&&f[I.src[Te[2]]]:Q===null?()=>!1:Te=>Math.min(...Te.map(j=>z[I.src[j]*3+1]))>=Q,ae=0;I.h.lod.forEach((Te,j)=>{let he=M[j],fe=he.length;for(let Pe=ae;Pe<ae+Te;Pe+=3){let de=[I.idx[Pe],I.idx[Pe+1],I.idx[Pe+2]];ge(de)||he.push(de[0]+B,de[1]+B,de[2]+B)}ae+=Te,y[j].push([fe,he.length-fe,H])}),w.push(b[D]=dL(D==="skin"||D==="eyes"||D==="hair"?D:"cloth",O,I.h.own??0))});let P={position:new Qe(x,3),normal:new Qe(m,3,!0),uv:new Qe(g,2,!0),skinIndex:new Qe(v,4),skinWeight:new Qe(S,4,!0),zone:new Qe(_,1,!0)},R=M.map((D,I)=>{let O=new dt;for(let z in P)O.setAttribute(z,P[z]);O.setIndex(new Qe(new Uint16Array(D),1));for(let z of y[I])z[1]&&O.addGroup(...z);return O.boundingSphere=new Dt(new L(0,o.h.height/2,0),o.h.height*.75),O}),F={h:o.h,lod:R,parts:b,materials:w,free(){for(let D of R)D.dispose();for(let D of w)D.dispose();r()}};return mh(F,n,t),F}var bh=2,ll=3,ys=(n,e,t)=>new L(n,e,t),Ii=()=>new an,cl=ys(0,1,0),Eo=ys(1,0,0),xm=ys(0,0,1);var gL=1,bS=2,bL=3,gm=4,bm=(n,e,t)=>n+(e-n)*t,jx=n=>n-Math.PI*2*Math.round(n/(Math.PI*2)),ya=(n,e,t)=>Math.max(e,Math.min(t,n)),xS=(n,e,t)=>{let i=ya((t-n)/(e-n),0,1);return i*i*(3-2*i)},vS=null,MS=()=>vS??=Nt("people:moves").then(Er).then(n=>JSON.parse(new TextDecoder().decode(n))).catch(n=>{throw vS=null,n}),$x=()=>MS().catch(()=>{}),Kx=new Map,xL=async(n,e)=>{let t=await MS();return Kx.has(n)||Kx.set(n,vL(e,t)),Kx.get(n)},yS={LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"};function vL(n,e){let t=Object.fromEntries(e.bones.map((M,y)=>[M[0],y])),i=e.bones.map(M=>M[1]),s=n.joints.map(M=>ys(...M)),r=s.map((M,y)=>i[y]<0?M.clone():M.clone().sub(s[i[y]])),a=e.bones.map(([M])=>yS[M]?s[t[yS[M]]].clone().sub(s[t[M]]).normalize():null);a[t.LeftHand]=a[t.LeftForeArm],a[t.RightHand]=a[t.RightForeArm];let o=(M,y)=>Ii().setFromUnitVectors(a[t[M]],y.clone().normalize()),c=s[t.LeftUpLeg].y-s[t.LeftFoot].y,l=M=>Math.min(...["Left","Right"].flatMap(y=>{let b=ys(0,0,0),w=[t[y+"UpLeg"],t[y+"Leg"],t[y+"Foot"],t[y+"ToeBase"]],P=M[t.Hips];for(let R of w)b.add(r[R].clone().applyQuaternion(P)),P=M[R],R===w[2]&&(b.foot=b.y-s[R].y);return[b.foot,b.y-s[w[3]].y]})),u=M=>{let y=a[t[M+"Foot"]],b=Math.atan2(y.x,y.z);return Ii().setFromAxisAngle(cl,ya(b,-.1,.1)-b)},f=M=>{let y=s[t[M+"UpLeg"]],b=s[t[M+"Foot"]],w=M==="Left"?1:-1,P=Math.atan2((b.x-y.x)*w,y.y-b.y);return Ii().setFromAxisAngle(xm,w*(P-ya(P,.07,.113)))},h=M=>(e.bones.forEach(([y],b)=>{M[b]??=M[i[b]]?.clone()??Ii()}),M),d=M=>{let y=M.bones.length,b=M.rot.length/y/4,w=[],P=M.bones.map(B=>{let H=M.dir[B],$=/^(Left|Right)(.*)/.exec(B),q=H&&a[t[B]]?o(B,ys(...H)):Ii();return q.premultiply(Ii().fromArray(M.bias[B]??[0,0,0,1])),$?.[2]==="Foot"&&!H&&q.premultiply(u($[1])),/Leg$/.test(B)&&q.premultiply(f($[1])),q});for(let B=0;B<b;B++){let H=[];M.bones.forEach(($,q)=>{H[t[$]]=Ii().fromArray(M.rot,(B*y+q)*4).normalize().multiply(P[q])}),w.push({W:h(H),hips:ys(...M.hips.slice(B*3,B*3+3)).multiplyScalar(c)})}let R=w.map(B=>B.hips.y+l(B.W)).sort((B,H)=>B-H)[1];for(let B of w)B.hips.y-=R;let F=w.reduce((B,H)=>B+H.hips.x,0)/b,D=w.reduce((B,H)=>B+H.hips.z,0)/b;for(let B of w)B.hips.x-=F,B.hips.z-=D;let I=0,O=0,z=(B,H)=>a[t[H]].clone().applyQuaternion(B[t[H]]).z;for(let B=0;B<b-1;B++){let H=z(w[B].W,"LeftUpLeg")-z(w[B].W,"RightUpLeg"),$=B/(b-1)*2*Math.PI;I+=H*Math.cos($),O+=H*Math.sin($)}return{frames:w,start:Math.atan2(O,I)/(2*Math.PI),stride:Math.hypot(...M.travel)*c,sec:M.sec}},p=M=>{let y=[];for(let b in M)for(let[w,P]of[["Left",1],["Right",-1]]){let R=Array.isArray(M[b][0])?M[b][P>0?0:1]:M[b];y[t[w+b]]=o(w+b,ys(R[0]*P,R[1],R[2]))}for(let b of["Left","Right"]){let w=u(b);M.Foot&&w.premultiply(y[t[b+"Foot"]].clone().multiply(Ii())),y[t[b+"Foot"]]=M.Foot?y[t[b+"Foot"]]:Ii().setFromAxisAngle(cl,b==="Left"?.09:-.09).multiply(w)}return h(y),{W:y,hips:ys(0,-l(y),0)}},x=p({Shoulder:[.985,-.17,-.02],Arm:[.17,-.98,-.05],ForeArm:[.1,-.97,.2],Hand:[.03,-.975,.22],UpLeg:[.055,-1,.03],Leg:[.045,-1,-.035]}),m=p({Shoulder:[.98,-.1,.05],Arm:[.42,-.88,.12],ForeArm:[.3,-.62,.72],Hand:[.2,-.7,.68],UpLeg:[[.08,-.96,.28],[.1,-.74,.67]],Leg:[[.05,-.93,-.36],[.05,-.8,-.6]],Foot:[[.1,-.62,.78],[.1,-.5,.86]]});m.hips.y=x.hips.y;let g=p({Shoulder:[.97,-.12,.12],Arm:[.3,-.72,.62],ForeArm:[-.02,.12,.99],Hand:[-.1,.05,.99],UpLeg:[.1,.06,.99],Leg:[.03,-.62,.78],Foot:[.08,-.35,.93]});g.hips.set(0,0,0);let v=new Map,S=s[t.LeftLeg].distanceTo(s[t.LeftUpLeg]);return{id:t,up:i,rest:r,sit:g,seated:(M,y)=>{let b=M.toFixed(2)+y;if(v.has(b))return v.get(b);let w=M+.09,P=F=>p({Shoulder:[.985,-.15,.05],...y?{Arm:[.2,-.86,.46],ForeArm:[-.14,.02,.99],Hand:[-.05,-.06,1]}:{Arm:[.2,-.93,.3],ForeArm:[-.12,-.42,.9],Hand:[-.08,-.25,.96]},UpLeg:[.13,-F,Math.sqrt(1-F*F)],Leg:[.02,-1,.04]}),R=P(ya((w-P(0).hips.y)/S,-.35,.45));return R.hips.set(0,w,0),v.set(b,R),R},walk:d(e.moves.walk),run:d(e.moves.run),idle:x,air:m,legs:c}}var Yx=null;function yL(){if(Yx)return Yx;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"rgba(0,0,0,.5)"),t.addColorStop(.5,"rgba(0,0,0,.22)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new on({map:new pr(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),s=new li(.85,.85);return s.rotateX(-Math.PI/2),Yx=[s,i]}function _L(n,e,t){let i=n.userData.c,s=i.getContext("2d"),r="600 44px Quicksand,system-ui,sans-serif";s.font=r;let a=Math.min(620,Math.ceil(s.measureText(e).width)+56+(t?46:0));i.width=a,i.height=76,s.font=r,s.fillStyle=t?"#a3de83":"rgba(6,9,7,.72)",s.beginPath(),s.roundRect(0,0,a,76,38),s.fill(),s.fillStyle=t?"#0a1406":"#fff",s.textBaseline="middle";let o=28;t&&([[0,16],[12,34],[24,22]].forEach(([l,u])=>{s.beginPath(),s.roundRect(o+l,38-u/2,7,u,3.5),s.fill()}),o+=46),s.fillText(e,o,40,a-o-26),n.userData.ratio=a/76,n.material.map?.dispose();let c=n.material.map=new pr(i);c.colorSpace=vt,n.material.needsUpdate=!0}var ML={m4:[-.37,.42,.12]},va=ys(0,0,0),Jx=Ii(),_S=Ii(),wL=Ii(),gh=ys(0,0,0),To=class{constructor(e,t,i=!1,s=null,r=null){let a=this.root=new ct;this.prepare=s,this.self=i,this.gone=!1,this.height=1.75;let[o,c]=yL();if(this.blob=new et(o,c),this.blob.position.y=.02,a.add(this.blob),!i){let l=this.tag=new su(new Ec({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));l.userData.c=document.createElement("canvas"),a.add(l),this.say(t,!1)}this.t=Math.random()*60,this.odd=Math.random()*7,this.phase=0,this.w=[1,0,0,0,0],this.chair=null,this.turn=null,this.last=null,this.sp=0,this.look_=0,this.layer(a),this.wear(e,r)}layer(e){e.traverse(t=>t.layers.set(this.self?ll:bh))}wear(e,t){this.look=e,this.style=t;let i=ol(e,t),s=this.wish;if(s?.key===i)return s.style=t,this.b?.key===i&&mh(this.b,e,t),this.ready;let r=this.wish={key:i,style:t};return $x(),this.ready=pS(e,t,()=>this.gone||this.wish!==r).then(async a=>{if(!a)return;if(this.gone||this.wish!==r){a.free();return}let o;try{o=await xL(e,a.h)}catch(c){throw a.free(),c}return this.dress({...a,...o,key:i},e,r)}).catch(a=>{this.wish===r&&(this.wish=null),console.warn("no character "+e,a)})}async dress(e,t,i){let s=e.rest.map(c=>{let l=new oa;return l.position.copy(c),l});s.forEach((c,l)=>{e.up[l]>=0&&s[e.up[l]].add(c)});let r=new qa(e.lod[0],e.materials);r.boundingSphere=e.lod[0].boundingSphere.clone(),r.receiveShadow=!0,r.add(s[0]),r.updateMatrixWorld(!0),r.bind(new Xa(s)),r.rotation.y=Math.PI,this.layer(r);let a=()=>this.gone||this.wish!==i,o=()=>{r.skeleton.dispose(),e.free()};if(a())return o();if(this.prepare){let c=new ct;c.add(r),await this.prepare(c)}if(a())return o();mh(e,t,i.style),this.undress(),this.W=s.map(()=>Ii()),this.bones=s,this.height=e.h.height,this.b=e,this.mesh=r,this.root.add(r)}undress(){this.mesh&&(this.root.remove(this.mesh),this.mesh.skeleton.dispose(),this.b.free(),this.mesh=this.b=null)}say(e,t){this.name===e&&this.on===t||(this.name=e,this.on=t,_L(this.tag,e,t))}pose(e,t,i){this.seat&&(this.seat=!1,this.w=[1,0,0,0,0],this.mesh.position.set(0,0,0));let s=this.root,r=this.last,a=t.seat;a?(r?this.chair||(this.turning=!0):(this.w=[0,0,0,0,1],this.turn=a.yaw??t.yaw),this.chair=a):this.w[gm]<.004&&(this.chair=null);let o=0,c=0;r&&(o=t.x-r[0],c=t.y-r[1]);let l=Math.hypot(o,c),u=l>1.5;this.last=[t.x,t.y],s.position.set(t.x,t.z,-t.y);let f=u||e<=0?0:Math.min(8,l/e);this.sp=bm(this.sp,f,1-Math.exp(-e*11));let h=this.sp,d=h>.2,p=-Math.sin(t.yaw)*o+Math.cos(t.yaw)*c,x=Math.cos(t.yaw)*o+Math.sin(t.yaw)*c,m=p<-Math.abs(x)*.35,g=a?.yaw??t.yaw;a&&a.yaw!==null&&(this.turning=!0),!a&&d&&!u&&l>1e-4&&(g-=ya(Math.atan2(m?-x:x,Math.abs(p)),-1.05,1.05)),this.turn??=t.yaw;let v=jx(g-this.turn);(!a&&d||Math.abs(jx(g-this.turn))>.8)&&(this.turning=!0),this.turning&&(this.turn+=v*(1-Math.exp(-e*(d?9:5))),!d&&Math.abs(v)<.04&&(this.turning=!1)),s.rotation.set(0,this.turn,0),this.look_=bm(this.look_,ya(jx(t.yaw-this.turn),-1.25,1.25),1-Math.exp(-e*14)),this.t+=e;let S=this.w,_=1-Math.exp(-e*9),M=t.ground?0:1,y=a?0:1,b=xS(.12,1,h),w=xS(1.5,5.4,h);[(1-b)*(1-M)*y,b*(1-w)*(1-M)*y,b*w*(1-M)*y,M*y,1-y].forEach((D,I)=>S[I]=bm(S[I],D,I===bL?1-Math.exp(-e*13):a||S[gm]>.02?1-Math.exp(-e*7):_)),this.blob.visible=!t.wet&&t.ground&&!this.self;let P=!i||(va.copy(i.position).sub(s.position),!(Math.hypot(va.x,va.z)<.42&&va.y>-.3&&va.y<2.2)),R=i?va.length():2,F=!1;if(this.b){let D=this.b,I=S[gL]+S[bS],O=I>.001?S[bS]/I:0,z=bm(D.walk.stride,D.run.stride,O),B=this.phase;!u&&t.ground&&(this.phase+=(m?-1:1)*l/z),F=d&&!a&&t.ground&&!t.wet&&!u&&Math.floor(B*2+.5)!==Math.floor(this.phase*2+.5),this.phase%=1e3,this.mesh.visible=P,P&&(this.mesh.geometry=D.lod[R<9?0:R<28?1:2],this.move(D,S,t,R))}if(i){let D=this.tag;D.visible=R<45&&P;let I=ya(R*.026,.115,.62);D.scale.set(I*D.userData.ratio,I,1),D.position.y=this.height+.1+I*.62-(this.b&&this.chair?S[gm]*(this.b.idle.hips.y-this.chair.h-.09):0)}return F}ride(e,t,i){let s=this.root,r=t.o,a=ML[t.kind];s.position.copy(r.position),s.quaternion.copy(r.quaternion),this.t+=e,this.sp=0,this.last=null,this.turn=null,this.look_=0,this.blob.visible=!1;let o=va.copy(i.position).sub(s.position).length();if(this.b){let u=this.mesh;u.visible=!!a&&o<40,u.visible&&(u.geometry=this.b.lod[o<9?1:2],u.position.set(...a),this.seat=!0,this.chair=null,this.w=[0,0,0,0,0],this.move(this.b,this.w,{pitch:0},o))}let c=this.tag;c.visible=o<90;let l=ya(o*.026,.115,.9);c.scale.set(l*c.userData.ratio,l,1),c.position.y=(t.r.s.two?1.85:1.5)+.1+l*.62}move(e,t,i,s){let{W:r,bones:a}=this,o=e.id,c=a.length,l=this.t,u=0;gh.set(0,0,0);for(let P=0;P<c;P++)r[P].set(0,0,0,0);let f=(P,R)=>{for(let F=0;F<c;F++){let D=P.W[F],I=r[F],O=I.x*D.x+I.y*D.y+I.z*D.z+I.w*D.w<0?-R:R;I.x+=D.x*O,I.y+=D.y*O,I.z+=D.z*O,I.w+=D.w*O}gh.addScaledVector(P.hips,R),u+=R},h=(P,R)=>{if(R<.004)return;let F=P.frames.length-1,D=((this.phase+P.start)%1+1)%1*F,I=Math.min(F-1,Math.floor(D));D-=I,f(P.frames[I],R*(1-D)),f(P.frames[I+1],R*D)};t[0]>.004&&f(e.idle,t[0]),h(e.walk,t[1]),h(e.run,t[2]),t[3]>.004&&f(e.air,t[3]),this.seat&&f(e.sit,1);let d=this.chair?t[gm]:0;d>.004&&f(e.seated(this.chair.h,!!this.chair.desk),d),gh.multiplyScalar(1/u);for(let P of r)P.normalize();let p=t[0],x=this.odd,m=Math.sin(l*1.55+x),g=Math.sin(l*.43+x)+.5*Math.sin(l*.71+x*2),v=(P,R,F)=>r[P].premultiply(Jx.setFromAxisAngle(R,F)),S=[o.Spine,o.Spine1,o.Spine2],_=["Left","Right"].flatMap(P=>["Shoulder","Arm","ForeArm","Hand"].map(R=>o[P+R]));if(p>.02){gh.x+=g*.012*p;let P=-g*.0135*p;for(let R of["LeftUpLeg","LeftLeg","RightUpLeg","RightLeg"])v(o[R],xm,P);v(o.Hips,xm,g*.012*p);for(let R of[...S,..._])v(R,xm,-g*.006*p);v(o.Spine2,Eo,-m*.011*p);for(let R of _)v(R,Eo,m*.008*p);v(o.Head,cl,Math.sin(l*.31+x*3)*.05*p),v(o.Head,Eo,Math.sin(l*.47+x)*.02*p)}d>.02&&(v(o.Spine2,Eo,-m*.011*d),v(o.Head,cl,Math.sin(l*.31+x*3)*.05*d),this.chair.desk&&(v(o.LeftHand,Eo,Math.sin(l*9+x)*.07*d),v(o.RightHand,Eo,Math.sin(l*7.3+x*2)*.07*d)));let M=this.look_,y=[[o.Spine,.12],[o.Spine1,.26],[o.Spine2,.42],..._.map(P=>[P,.42*(1-d*.85)]),[o.Neck,.7],[o.Head,1]];if(Math.abs(M)>.003)for(let[P,R]of y)v(P,cl,M*R);_S.setFromAxisAngle(cl,M);let b=(P,R)=>{Jx.setFromAxisAngle(va.copy(Eo).applyQuaternion(_S),R),r[P].premultiply(Jx)},w=-i.pitch;b(o.Spine2,w*.1),b(o.Neck,w*.35),b(o.Head,w*.72+(this.on?Math.sin(l*8.3)*.022+Math.sin(l*5.1)*.018:0)),a[0].position.copy(gh);for(let P=0;P<c;P++){let R=e.up[P];R<0?a[P].quaternion.copy(r[P]):a[P].quaternion.copy(wL.copy(r[R]).conjugate().multiply(r[P]))}}free(){this.gone=!0,this.tag?.material.map.dispose(),this.tag?.material.dispose(),this.undress()}};var Ao=[0,5.3,8.55,11.8,-3.5],At=22.35,wS=(n=0)=>({z:Ao[n],at:n,v:0,door:0,hold:0,go:null,q:[]});function SS(n,e){if(n.go===null&&n.at===e){n.hold=3.2;return}!n.q.includes(e)&&n.go!==e&&n.q.push(e)}var Zx=(n,e,t,i)=>Math.abs(e-At)<.95&&t>14.15&&t<15.12&&Math.abs(i-n.z)<.6;function Qx(n,e,t){let i=0;if(n.go!==null){let s=Ao[n.go]-n.z,r=Math.sign(s),a=Math.abs(s);n.v=Math.min(1.7,n.v+1.1*e,Math.sqrt(2*a)+.04),i=Math.min(a,n.v*e)*r,n.z+=i,a-Math.abs(i)<1e-4&&(n.z=Ao[n.go],n.at=n.go,n.go=null,n.v=0,n.hold=3.2)}else{n.hold=Math.max(0,n.hold-e);let s=n.hold>0||n.door>0&&t();if(n.door=Math.max(0,Math.min(1,n.door+(s?1:-1)*e/.9)),!s&&n.door===0&&n.q.length){let r=n.q.shift();r===n.at?n.hold=3.2:n.go=r}}return i}function ES(n,e,t=0){if(t>0){for(e={...e,q:[...e.q]},t=Math.min(t,20);t>0;t-=.05)Qx(e,Math.min(t,.05),()=>!1);t=0}let i=Math.abs(e.z-n.z)<.12&&Math.abs(e.door-n.door)<.4,s=n.go===e.go||(n.go??n.at)===(e.go??e.at);!i||!s?(n.go=e.go,n.at=e.at,n.v=e.v,n.door=e.door,n.hold=e.hold,n.err=e.z-n.z,n.debt=t):n.go===null&&e.go===null&&(n.hold=Math.max(n.hold,e.hold)),n.q=e.q.filter(r=>r!==n.go&&!(r===n.at&&n.go===null))}var uv={};ci(uv,{S:()=>Lr,able:()=>iv,drop:()=>Js,gotIce:()=>ov,hear:()=>rv,hush:()=>cv,init:()=>nv,mic:()=>sv,reset:()=>av,talking:()=>Ma,update:()=>lv});var CS=[{urls:"stun:stun.cloudflare.com:3478"}],Ir=null,gi=null,ym=null,_a=!1,Ys=null,xh=null,PS=0,_m=null,IS=0,TS=null,ti=new Map,ul=new Set,Mm=new Map;function nv(n){Ir=n}var Lr={get on(){return _a},links:ti,hushed:ul},iv=()=>!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection);async function SL(){if(gi?.readyState!=="live"){ym=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),gi=ym.getAudioTracks()[0],gi.enabled=!1,Ys?.source.disconnect(),Ys=null;for(let n of ti.values())n.sender?.replaceTrack(gi).catch(()=>{})}}var vm=!1;async function sv(n){if(vm=n,n)try{await(TS??=SL().finally(()=>TS=null))}catch(e){throw vm=_a=!1,e}return vm!==n?!1:(_a=n,IS=performance.now(),gi&&(gi.enabled=n),Ir.send({t:"mic",on:n}),!0)}function EL(){if(!(!gi||_a||vm||performance.now()-IS<3e4)){gi.stop(),gi=null,ym=null,Ys?.source.disconnect(),Ys=null;for(let n of ti.values())n.sender?.replaceTrack(null).catch(()=>{})}}function TL(){return xh&&performance.now()-PS<6*36e5?Promise.resolve(xh):new Promise(n=>{let e=_m;_m=t=>{e?.(t),n(t)},e||Ir.send({t:"ice"}),setTimeout(()=>n(xh??CS),3e3)})}var wm=(n,e,t)=>Ir.send({t:"rtc",to:n.id,n:n.n,kind:e,data:t});function LS(n,e,t){Js(n);let i={id:n,n:e,caller:t,pc:null,queue:[],near:performance.now(),level:0,loud:0};return ti.set(n,i),i}async function DS(n){let e=await TL();if(ti.get(n.id)!==n)return!1;let t=n.pc=new RTCPeerConnection({iceServers:e});return t.onicecandidate=i=>{i.candidate&&wm(n,"ice",i.candidate.toJSON())},t.ontrack=i=>{n.stream=new MediaStream([i.track]);let s=n.audio=new Audio;s.muted=!0,s.srcObject=n.stream,s.play().catch(()=>{})},t.onconnectionstatechange=()=>{t.connectionState==="failed"&&(Js(n.id),Mm.set(n.id,performance.now()+6e3))},!0}async function AL(n){let e=LS(n,Math.floor(Math.random()*1e9),!0);try{if(!await DS(e))return;e.sender=e.pc.addTransceiver("audio",{direction:"sendrecv"}).sender,gi&&await e.sender.replaceTrack(gi),await e.pc.setLocalDescription(),wm(e,"offer",e.pc.localDescription.sdp)}catch(t){tv(e,t)}}var tv=(n,e)=>{console.warn("voice",e),ti.get(n.id)===n&&(Js(n.id),Mm.set(n.id,performance.now()+6e3))};async function AS(n,e,t){await n.pc.setRemoteDescription({type:e,sdp:t}),n.open=!0;for(let i of n.queue.splice(0))await n.pc.addIceCandidate(i).catch(()=>{})}async function rv({from:n,n:e,kind:t,data:i}){let s=ti.get(n);if(t==="offer"){if(typeof i!="string"||n>Ir.id())return;s=LS(n,e,!1);try{if(!await DS(s))return;await AS(s,"offer",i);let r=s.pc.getTransceivers()[0];r.direction="sendrecv",s.sender=r.sender,gi&&await s.sender.replaceTrack(gi),await s.pc.setLocalDescription(),wm(s,"answer",s.pc.localDescription.sdp)}catch(r){tv(s,r)}return}if(!(!s||s.n!==e)){if(t==="bye")return Js(n);try{t==="answer"&&s.caller?await AS(s,"answer",i):t==="ice"&&(s.open?await s.pc.addIceCandidate(i).catch(()=>{}):s.queue.length<50&&s.queue.push(i))}catch(r){tv(s,r)}}}function Js(n,e=!1){let t=ti.get(n);t&&(ti.delete(n),e&&wm(t,"bye"),t.node&&(t.node.source.disconnect(),t.node.gain.disconnect()),t.audio&&(t.audio.srcObject=null),t.pc?.close())}function av(){for(let n of[...ti.keys()])Js(n);ul.clear(),Mm.clear()}function ov(n){Array.isArray(n)&&n.length&&(xh=n,PS=performance.now()),_m?.(xh??CS),_m=null}var cv=(n,e)=>e?ul.add(n):ul.delete(n);function NS(n,e){let t=n.createAnalyser();return t.fftSize=512,e.connect(t),{a:t,b:new Float32Array(512)}}var RS=n=>{n.a.getFloatTimeDomainData(n.b);let e=0;for(let t of n.b)e+=t*t;return Math.sqrt(e/n.b.length)};function RL(n,{ctx:e,out:t}){let i=e.createMediaStreamSource(n.stream),s=e.createBiquadFilter(),r=e.createPanner(),a=e.createGain();s.type="lowpass",s.frequency.value=16e3,r.panningModel="HRTF",r.distanceModel="linear",r.refDistance=2,r.maxDistance=26,r.rolloffFactor=1,a.gain.value=0,i.connect(s),s.connect(r),r.connect(a),a.connect(t),n.node={source:i,dull:s,pan:r,gain:a,meter:NS(e,i)}}var ev=0;function lv(n){let e=performance.now(),t=Ir.sound(),i=t?.ctx,s=i?.currentTime;if(gi&&i&&!Ys){let l=i.createMediaStreamSource(ym);Ys={source:l,...NS(i,l),loud:0}}Ys&&_a&&RS(Ys)>.012&&(Ys.loud=e);for(let l of ti.values()){if(i&&l.stream&&!l.node&&RL(l,t),!l.node)continue;let u=Ir.ear(l.id),f=l.node;if(!u)continue;RS(f.meter)>.01&&(l.loud=e);let h=(d,p)=>d.setTargetAtTime(p,s,.05);h(f.pan.positionX,u.x),h(f.pan.positionY,u.y),h(f.pan.positionZ,u.z),h(f.gain.gain,ul.has(l.id)?0:u.level?1.5:.6),h(f.dull.frequency,u.level?16e3:700)}if(ev+=n,ev<.4)return;ev=0,EL();let r=Ir.people(),a=Ir.id(),o=new Map(r.map(l=>[l.id,l]));for(let l of[...ti.values()]){let u=o.get(l.id);if(!u){Js(l.id);continue}u.far<30&&(_a||u.mic)?l.near=e:l.caller&&e-l.near>15e3&&Js(l.id,!0)}let c=10-[...ti.values()].filter(l=>l.caller).length;for(let l of r.filter(u=>u.id>a&&(_a||u.mic)&&u.far<22&&!ti.has(u.id)&&(Mm.get(u.id)??0)<e).sort((u,f)=>u.far-f.far)){if(c--<=0)break;AL(l.id)}}var Ma=n=>performance.now()-(n===void 0?Ys?.loud??-1e9:ti.get(n)?.loud||-1e9)<350&&(n===void 0?_a:!ul.has(n));var Pm={};ci(Pm,{aim:()=>Ev,aimed:()=>Sh,all:()=>GL,at:()=>Co,back:()=>Eh,body:()=>Cm,click:()=>Rm,current:()=>Fv,drop:()=>Tv,eye:()=>Nv,look:()=>Pv,on:()=>Dr,over:()=>HL,paint:()=>Iv,roll:()=>Rv,setup:()=>Av,stand:()=>Po,start:()=>Lv,still:()=>Am,tick:()=>Dv});var Mv={};ci(Mv,{aimed:()=>dl,body:()=>mv,busy:()=>Li,click:()=>Em,look:()=>xv,moving:()=>pv,now:()=>IL,pad:()=>_v,place:()=>pl,setup:()=>bv,stand:()=>Sa,start:()=>vv,tick:()=>yv,where:()=>gv});async function CL(){if(location.protocol!=="file:")try{let n=await fetch("/stars",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8e3)});if(n.ok)return(await n.json()).stars}catch{}}var vh=Math.PI/180,PL=1.9,fv=.6,_h=(n,e,t)=>Math.max(e,Math.min(t,n)),FS=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,xt=null,BS=[],$s=null,Xt=null,xn="",ze=null,is=null,wa=null,yh="",fl=null,dv="",Li=()=>xn!=="",pv=()=>xn==="sit"||xn==="stand",dl=()=>Xt!==null,IL=()=>xn;function mv(){if(!xn)return null;let n=xt.cam.position,e=xt.cam.rotation;if(ze.t<ze.walk+.35)return xt.seated(ze.m.chair.x,-ze.m.chair.z,ze.floor)??{x:n.x,y:-n.z,z:ze.floor,yaw:e.y,pitch:e.x};let[t,i,s]=ze.chair(ze.t);return{x:t,y:-i,z:ze.floor,yaw:s-Math.PI/2,pitch:-.12,sit:!0,desk:!0}}var gv=()=>[xt.cam.position.x,-xt.cam.position.z,ze.floor];function bv(n){xt=n;let e=new Zt;n.model.traverse(o=>{o.isMesh&&o.material.name.startsWith("img:imac")&&(o.geometry.computeBoundingBox(),e.copy(o.geometry.boundingBox))});let t=e.max.x-e.min.x,i=e.max.y-e.min.y;$s={x:(e.min.x+e.max.x)/2,y:(e.min.y+e.max.y)/2,w:e.max.z-e.min.z,h:Math.hypot(t,i),tilt:Math.atan2(t,i)};let s={},r=[];for(let o of n.inst){let c=s[o[0]]=(s[o[0]]??-1)+1;/^(office|bluechair)$/.test(o[0])&&r.push({g:n.lods.find(l=>l.name===o[0]),k:c,x:o[2],z:-o[3],y:o[4],turn:o[5]*vh})}for(let[o,c,l,u,f,h]of n.inst){if(o!=="imac")continue;let d=Math.cos(h*vh),p=-Math.sin(h*vh),x=g=>Math.hypot(g.x-l-d*.8,g.z+u-p*.8),m=r.filter(g=>Math.abs(g.y+.77-f)<.2).sort((g,v)=>x(g)-x(v))[0];!m||x(m)>.45||BS.push({x:l,z:-u,y:f,fx:d,fz:p,turn:h*vh,floor:m.y,chair:m,eye:new L(l+d*$s.x,f+$s.y,-u+p*$s.x),host:c===1||c===2?`e${c}r${1+Math.floor((18.04-l)/1.68)}p${1+Math.round(u/.69)}`:"imac"})}let a=xt.popup;a.firstChild.textContent=xt.touch?"Tap to log in":"Click to log in",a.onclick=()=>vv()}var Ro=new L,hl=new L,US=new _r,kS=new Dt(new L,.36);function xv(n=!0,e=0){if(!xt)return;let t=xt.cam.position,i=Xt;xt.cam.getWorldDirection(Ro);let s=Math.hypot(Ro.x,Ro.z)||1,r=1e9;if(Xt=null,n)for(let o of BS){let c=o.eye.x-t.x,l=o.eye.y-t.y,u=o.eye.z-t.z;if(Math.abs(l+.52)>.5)continue;let f=Math.hypot(c,u);if(f>PL||f<.3||-(c*o.fx+u*o.fz)<f*.3)continue;let h=(c*Ro.x+u*Ro.z)/f/s;if(h<.84||Math.abs(Math.atan2(l,f)-Math.asin(Ro.y))>.85)continue;let d=(1-h)*4+f*.3;d<r&&!xt.taken(o.chair.x,-o.chair.z,o.floor)&&(r=d,Xt=o)}Xt&&e&&hl.copy(Xt.eye).sub(t).normalize().dot(Ro)<e&&(Xt=null),Xt&&xt.solid.blocked(t,hl.copy(Xt.eye).setY(Xt.eye.y+.17))&&(Xt=null),Xt&&!fl&&zS();let a=xt.popup;!!Xt!=!!i&&a.classList.toggle("on",!!Xt),Xt&&(hl.set(Xt.x,Xt.y+.57,Xt.z).project(xt.cam),a.style.transform=`translate(${_h((hl.x+1)/2*innerWidth,90,innerWidth-90).toFixed(1)}px,${_h((1-hl.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function Em(n,e){return!Xt||xn||(n||e)&&(US.setFromCamera(new ve(n,e),xt.cam),kS.center.copy(Xt.eye),!US.ray.intersectsSphere(kS))?!1:(vv(),!0)}function zS(){return fl=Promise.all([Nt("mac").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"text/javascript"}));return import(e).finally(()=>URL.revokeObjectURL(e))}),Nt("imac")]).catch(n=>{throw fl=null,n}),fl.catch(()=>{}),fl}function OS(n){let e=n[0].length,t=n.map((i,s)=>i.map((r,a)=>{if(!s||s===n.length-1||!a)return 0;let o=i[0]-n[s-1][0],c=n[s+1][0]-i[0],l=(r-n[s-1][a])/o,u=(n[s+1][a]-r)/c;return l*u>0?3*(o+c)/((2*c+o)/l+(c+2*o)/u):0}));return i=>{let s=0;for(;s<n.length-2&&i>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=a[0]-r[0],c=_h((i-r[0])/o,0,1),l=c*c,u=l*c,f=[];for(let h=1;h<e;h++)f.push((2*u-3*l+1)*r[h]+(u-2*l+c)*o*t[s][h]+(3*l-2*u)*a[h]+(u-l)*o*t[s+1][h]);return f}}function HS(){let n=innerWidth,e=innerHeight,t=$s.w/$s.h,i=n<760||e<480,s=i?Math.max(e,n/t):Math.min(e*.84,n*.94/t);return{small:i,w:s*t,h:s,fov:2*Math.atan($s.h*e/s/2/fv)/vh}}function GS(){let n=ze.m,[e,t,i,s,r,a]=ze.from,o=n.chair,c=ze.walk,l=R=>[n.x+n.fx*R,n.z+n.fz*R],[u,f]=l(.82),[h,d]=l(.86),p=FS(s,Math.atan2(n.fx,n.fz)),x=(R,F,D)=>R+(F-R)*D,m=Math.cos($s.tilt)*fv,g=Math.sin($s.tilt)*fv;ze.cam=OS([[0,e,t,i,s,r,a],[c*.5,x(e,u,.5),t,x(i,f,.5),x(s,p,.4),x(r,-.45,.75),a],[c,u,t,f,x(s,p,.93),-.45,a],[c+.3,u,t-.02,f,p,-.47,a],[c+1.1,h,n.floor+1.17,d,p,-.2,a],[c+2,n.eye.x+n.fx*m,n.eye.y+g,n.eye.z+n.fz*m,p,-$s.tilt,ze.frame.fov]]);let v=FS(o.turn,n.turn+Math.PI),S=Math.sign((e-n.x)*n.fz-(i-n.z)*n.fx)||1,[_,M]=l(1.02),[y,b]=l(.94),[w,P]=l(.76);ze.end=c+2,ze.chair=OS([[0,o.x,o.z,o.turn],[c*.35,o.x,o.z,o.turn],[c+.1,_,M,v+S*.8],[c+.35,_,M,v+S*.75],[c+1.1,y,b,v],[c+2,w,P,v]])}var Dk=new Ie,LL=new an,DL=new L(0,1,0),NL=new L(1,1,1);function pl(n,e,t,i){n.g.m[n.k].compose(hl.set(e,n.y,t),LL.setFromAxisAngle(DL,i),NL);for(let s of n.g.want)for(let r=0;r<s.length;r++)s[r]===n.k&&(s[r]=-1)}function hv(n){let[e,t,i,s,r,a]=ze.cam(n),o=xt.cam,c=_h(Math.min(n,ze.walk-n)*4,0,1),l=n-ze.walk-1.05;o.position.set(e,t+(xt.still?0:-.022*c*Math.abs(Math.sin(n*5.2))-(l>0?.028*Math.exp(-l*6)*Math.sin(l*15):0)),i),o.rotation.set(r,s,0),o.fov!==a&&(o.fov=a,o.updateProjectionMatrix()),pl(ze.m.chair,...ze.chair(n))}function vv(){if(!Xt||xn)return;let n=Xt,e=xt.cam.position,t=xt.cam.rotation;xt.calm(),xn="sit",dv=innerWidth+"x"+innerHeight,ze={m:n,floor:n.floor,from:[e.x,e.y,e.z,t.y,t.x,xt.cam.fov],walk:_h(Math.hypot(n.x+n.fx*.82-e.x,n.z+n.fz*.82-e.z)/1.4,.5,1.2),t:0,sat:!1,frame:HS()},GS(),Xt=null,xt.popup.classList.remove("on"),document.body.classList.add("seated"),is=document.createElement("div"),is.id="mac",is.className="ph-no-capture",is.tabIndex=-1,document.body.append(is),is.focus({preventScroll:!0}),document.pointerLockElement&&document.exitPointerLock(),window.watch("computer_opened"),xt.still&&(ze.t=ze.end)}async function FL(){let n=ze,e=fl??zS(),t;try{t=await e}catch(i){console.warn("no Mac",i),ze===n&&Sa();return}ze!==n||xn!=="use"||(yh=URL.createObjectURL(new Blob([t[1]],{type:"image/avif"})),wa=t[0].open(is,{host:ze.m.host,stars:CL,wall:yh,touch:xt.touch,sound:{off:()=>ns.muted,toggle:Ju},chime:()=>{ox(),window.watch("computer_login")},leave:Sa}),Sm(),visualViewport?.addEventListener("resize",Sm))}function Sm(){if(!wa)return;let n=ze.frame,e=window.visualViewport,t=n.small&&e?e.height:innerHeight;wa.fit(n.small?{small:!0,x:0,y:e?e.offsetTop:0,w:innerWidth,h:t}:{small:!1,x:(innerWidth-n.w)/2,y:(innerHeight-n.h)/2,w:n.w,h:n.h})}function Sa(){if(xn!=="sit"&&xn!=="use")return;xn="stand",visualViewport?.removeEventListener("resize",Sm),wa?.close(),wa=null,yh&&URL.revokeObjectURL(yh),yh="";let n=is;is=null,n.style.pointerEvents="none",n.style.opacity=0,setTimeout(()=>n.remove(),260),ze.sat&&tl(!1),xt.lock(),xt.still&&(ze.t=0)}function yv(n){let e=innerWidth+"x"+innerHeight,t=e!==dv;if(t&&(dv=e,ze.frame=HS(),GS(),Sm()),xn==="use")return t&&hv(ze.end),t;if(xn==="sit")ze.t=Math.min(ze.end,ze.t+n),!ze.sat&&ze.t>ze.walk+1&&(ze.sat=!0,tl(!0)),hv(ze.t),ze.t===ze.end&&(xn="use",FL());else if(ze.t=Math.max(0,ze.t-n*1.35),hv(ze.t),!ze.t){let i=ze.m.chair;pl(i,i.x,i.z,i.turn),xn="",xt.cam.fov=innerWidth<innerHeight?84:72,xt.cam.updateProjectionMatrix(),document.body.classList.remove("seated")}return!0}function _v(n,e){e?Sa():n&&wa?.guest()}for(let n of["keydown","keyup"])addEventListener(n,e=>{xn&&(!is||!is.contains(e.target)?(e.stopPropagation(),/^(Tab|Space|Arrow)/.test(e.code)&&xn!=="use"&&e.preventDefault(),e.code==="Escape"&&n==="keydown"&&!wa?Sa():is?.focus({preventScroll:!0})):(xn==="sit"||!wa)&&(e.stopPropagation(),e.code==="Escape"&&n==="keydown"&&Sa()))},!0);var UL=Math.PI/180,wv=1.9,kL=.66,OL=1.12,ml=(n,e,t)=>Math.max(e,Math.min(t,n)),BL=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,Tm=n=>n*n*(3-2*n),zL=[[/^(office|bluechair)$/,.52,0,"back"],[/^chair/,.475,-.05,"back"],[/^o_seat$/,.456,-.04,"back"],[/^spike$/,.61,.08,"back"],[/^armgrey$/,.4,0,"back"],[/^bean/,.5,.14,"back"],[/^stool$/,.74,0,"stool"],[/^bench$/,.46,0,"pouf",[[0,-.36],[0,.36]]],[/^gpouf$/,.39,0,"pouf",[[-.25,0],[.28,.05]]],[/^(cube|hex)/,.45,0,"pouf"],[/^wobble$/,.46,0,"pouf"]],Tn=null,wh=[],Vn=null,nt=null,Sv=0,Dr=()=>nt!==null,Sh=()=>Vn!==null,HL=()=>Vn,Ev=()=>Sv,Tv=()=>Cv(null),GL=()=>wh,Am=()=>!!nt&&nt.turned&&!nt.up;function Av(n){Tn=n;let e={};wh=[];for(let[i,,s,r,a,o,c=1]of n.inst){let l=e[i]=(e[i]??-1)+1,u=zL.find(x=>x[0].test(i));if(!u)continue;let f=o*UL,h=Math.cos(f),d=Math.sin(f),p=n.lods.find(x=>x.name===i);for(let[x,m]of u[4]??[[u[2],0]])wh.push({x:s+(x*h-m*d)*c,y:r+(x*d+m*h)*c,z:a,h:u[1]*c,off:u[2]*c,kind:u[3],yaw:u[3]==="back"?f-Math.PI/2:null,g:p,k:l,own:[s,-r,f],now:""})}let t=n.popup;t.firstChild.textContent=n.touch?"Tap to sit":"Click to sit",t.onclick=()=>Lv()}function Co(n,e,t){let i=null,s=.45;for(let r of wh){if(Math.abs(r.z-t)>.5)continue;let a=Math.hypot(r.x-n,r.y-e);a<s&&(s=a,i=r)}return i}function Rv(n,e,t,i){let s=e.toFixed(2)+t.toFixed(2)+i.toFixed(2);if(n.now===s)return;n.now=s;let r=i+Math.PI/2;pl({g:n.g,k:n.k,y:n.z},e-n.off*Math.cos(r),-(t-n.off*Math.sin(r)),r)}function Eh(n){n.now&&(n.now="",pl({g:n.g,k:n.k,y:n.z},...n.own))}var Zs=new L,Mh=new L,VS=new _r,WS=new Dt(new L,.42);function Cv(n){!!n!=!!Vn&&Tn?.popup.classList.toggle("on",!!n),Vn=n}function Pv(n=!0){if(!Tn)return;let e=Tn.cam.position;Tn.cam.getWorldDirection(Zs);let t=null,i=1e9;if(Sv=0,n&&!nt){let s=Math.hypot(Zs.x,Zs.z)||1,r=Math.asin(Zs.y);for(let a of wh){let o=a.x-e.x,c=-a.y-e.z,l=a.z+a.h+.1-e.y;if(Math.abs(o)>wv||Math.abs(c)>wv||Math.abs(l+1.05)>.65)continue;let u=Math.hypot(o,c);if(u>wv)continue;let f=u<.3?1:(o*Zs.x+c*Zs.z)/u/s,h=Math.abs(Math.atan2(l,u)-r);if(f<.9||h>.45)continue;let d=Math.acos(ml((o*Zs.x+l*Zs.y+c*Zs.z)/Math.hypot(u,l),-1,1))+u*.05;d<i&&!Tn.taken(a)&&(i=d,t=a)}}t&&Tn.solid.blocked(e,Mh.set(t.x,t.z+t.h+.35,-t.y))&&(t=null),t&&(Sv=Mh.set(t.x,t.z+t.h+.1,-t.y).sub(e).normalize().dot(Zs)),Cv(t)}function Iv(){Vn&&(Mh.set(Vn.x,Vn.z+Vn.h+.5,-Vn.y).project(Tn.cam),Tn.popup.style.transform=`translate(${ml((Mh.x+1)/2*innerWidth,80,innerWidth-80).toFixed(1)}px,${ml((1-Mh.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function Rm(n,e){return!Vn||nt||(n||e)&&(VS.setFromCamera(new ve(n,e),Tn.cam),WS.center.set(Vn.x,Vn.z+Vn.h+.15,-Vn.y),!VS.ray.intersectsSphere(WS))?!1:(Lv(),!0)}function Lv(){if(!Vn||nt)return;let n=Vn,e=Tn.cam,t=e.position,i=e.rotation.y,s=n.yaw??(n.kind==="stool"?i:Math.atan2(-(t.x-n.x),-t.z-n.y));nt={s:n,t:Tn.still?1:0,up:!1,armed:!1,from:[t.x,t.y,t.z],yaw:i,pitch:e.rotation.x,to:BL(i,s),turned:!1},Cv(null),Tn.calm(),Tn.sound(!0)}function Po(){!nt||nt.up||(nt.up=!0,Tn.still&&(nt.t=0),Tn.sound(!1))}function Dv(n,e){if(!nt)return;if(e?nt.armed&&Po():nt.armed=!0,nt.up){nt.t-=n/.6,nt.t<=0&&(nt=null,Tn.free());return}if(nt.turned)return;nt.t=Math.min(1,nt.t+n/.8);let t=Tm(nt.t);Tn.turn(nt.yaw+(nt.to-nt.yaw)*t,nt.pitch+(-.1-nt.pitch)*t),nt.turned=nt.t===1}function Nv(n){let{s:e,from:t}=nt,i=Tm(ml(nt.t,0,1)),s=Tm(ml(nt.t*1.5-.5,0,1));return n.set(t[0]+(e.x-t[0])*i,t[1]+(e.z+Math.max(OL,e.h+kL)-t[1])*s,t[2]+(-e.y-t[2])*i)}var Fv=()=>nt?.s;function Cm(n,e){if(!nt)return null;let{s:t,from:i}=nt,s=Tm(ml(nt.t,0,1));return{x:i[0]+(t.x-i[0])*s,y:-i[2]+(t.y+i[2])*s,z:t.z,yaw:n,pitch:e,sit:!nt.up&&nt.t>.35}}var Ea=new Map,VL=crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),Nr=null,Kv={send:n=>Ur(n),id:()=>An==="on"?tn.id:0,ids:()=>[...Ut.keys()],time:()=>jt.last()-(_s??0),now:()=>performance.now()-(_s??0),join(n){Nr=n,An==="on"&&n.sync([...Ea].map(([e,t])=>[e,t.by,t.r]),!Ut.size)}},bi=n=>document.querySelector(n),WL=170,tE=95,nE=1,iE=2,Bv=4,qS=8,zv=16,sE=32,Yv=/^https?:$/.test(location.protocol)&&"WebSocket"in window,Ut=new Map,Jv=new ct,Im=new L,jt=null,Di=null,An="off",tn=null,Fr=null,Qs="",rE="",Th=1,Nm=0,_s=null,Hv="",XS=0,Gv=0,jS=0,bl=[],KS="",er=()=>An==="on",$v=()=>Ut.values(),km=(n,e)=>{for(let t of Ut.values())if(t.now&&Math.abs(t.now.z-n[2])<1.4&&Math.hypot(t.now.x-n[0],t.now.y-n[1])<e)return!0;return!1},Om=n=>{for(let e of Ut.values())if(e.now&&n(e.now.x,e.now.y,e.now.z))return!0;return!1},Ur=n=>{Di?.readyState===1&&Di.send(JSON.stringify(n))},Bm=n=>{for(let e of Ut.values())if(e.spot===n)return!0;return!1},Zv=n=>Ur({t:"lift",k:n}),Qv=(n,e)=>Ur({t:"door",i:n,on:e}),ey=n=>Ur({t:"chat",text:n});function ty(n){if(jt=n,jt.cam.layers.enable(bh),!!Yv){document.body.classList.add("online"),jt.sc.add(Jv);try{Qs=bi("#name").value=localStorage.getItem("name")??""}catch{}rE=(new URLSearchParams(location.search).get("room")??"").toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,30),nv({send:Ur,id:()=>tn?.id??0,sound:()=>ns.ctx&&ns.master?{ctx:ns.ctx,out:ns.master}:null,people:()=>[...Ut.values()].filter(e=>e.now).map(e=>({id:e.id,mic:e.mic,far:oE(e)})),ear:e=>{let t=Ut.get(e);return t?.now?(Im.set(t.now.x,t.now.z+1.6,-t.now.y).applyMatrix4(jt.cam.matrixWorldInverse),{x:Im.x,y:Im.y,z:Im.z,level:Math.abs(t.now.z-jt.me().z)<2.4}):null}}),bi("#name").addEventListener("change",Fm),bi("#name").addEventListener("input",()=>{clearTimeout(Wv),Wv=setTimeout(Fm,700),Ah()}),Ah(),iv()?(bi("#mic").onclick=e=>{Io(!Lr.on),e.detail&&bi("#mic").blur()},YL()):bi("#mic").remove()}}var aE=n=>jt.warm(n).catch(()=>{}),oE=n=>{let e=jt.me();return Math.hypot(n.now.x-e.x,n.now.y-e.y,(n.now.z-e.z)*2.2)};function Ah(){let n=bi("#name").value.trim(),e=n||tn?.name,t=bi("#iam");if(bi("#log").classList.toggle("saved",!!n&&n===Qs),!e||!n&&Qs){t.textContent="Without a login you get a random name";return}let i=document.createElement("b");i.textContent=e,t.replaceChildren("You are ",i)}var Vv=null,Wv=0;function Fm(){clearTimeout(Wv);let n=bi("#name").value.trim();if(n!==Qs){Qs=n;try{localStorage.setItem("name",n)}catch{}}An==="on"&&Vv!==Qs&&(Vv=Qs,Ur({t:"name",name:Qs})),Ah()}var Ni=null,qv=null,Xv=0;try{let n=JSON.parse(localStorage.getItem("character"));Number.isInteger(n?.look)&&n.look>=0&&n.look<Nx&&(Ni={look:n.look,style:xa(n.style)})}catch{}var cE={look:Math.floor(Math.random()*Nx),style:null},ny=()=>Ni??tn??cE,iy=()=>{let{look:n,style:e}=Ni??tn??(Ni=cE);return{look:n,style:e??null}};function sy(n,e){Ni={look:n,style:xa(e)};try{localStorage.setItem("character",JSON.stringify(Ni))}catch{}clearTimeout(Xv),Xv=setTimeout(lE,500)}function lE(){if(clearTimeout(Xv),An!=="on")return;Object.assign(tn,Ni),Fr?.wear(tn.look,tn.style);let n=JSON.stringify(Ni);n!==qv&&(qv=n,Ur({t:"look",...Ni}))}function ry(){Yv&&(Fm(),An==="off"&&Um())}function Um(){clearTimeout(jS),An="wait";let n=(rE||"campus")+(Th>1?"-"+Th:""),e=Di=new WebSocket(location.origin.replace(/^http/,"ws")+"/ws?room="+n);e.binaryType="arraybuffer",Gv=performance.now(),e.onopen=()=>{Vv=Qs;let t=Ni??tn;qv=Ni&&JSON.stringify(Ni),Ur({t:"hello",key:VL,name:Qs||tn?.name,look:t?.look,style:t?.style})},e.onmessage=t=>{e===Di&&(Gv=performance.now(),typeof t.data!="string"?XL(t.data):t.data!=="pong"&&qL(JSON.parse(t.data)))},e.onclose=t=>{if(e!==Di)return;Di=null;let i=An;An="wait";for(let s of[...Ut.keys()])uE(s);if(av(),i==="on"&&(Nr?.lost(),jt.change()),t.code===4001&&Th<20)return Th++,Um();Nm>3&&(Th=1),jS=setTimeout(Um,Math.min(3e4,1e3*2**Nm++)*(.7+Math.random()*.6)),zm()}}setInterval(()=>{Di?.readyState===1&&(performance.now()-Gv>15e4?Di.close():Di.send("ping"))},25e3);document.addEventListener("visibilitychange",()=>{document.hidden?(Lm=Lr.on,Lm&&Io(!1)):(Lm&&Io(!0),Lm=!1,An==="wait"&&!Di&&(Nm=0,Um()))});var Lm=!1;function qL(n){let e=Ut.get(n.id);if(n.t==="welcome"){Nm=0,An="on",_s=null,Hv="",tn={id:n.id,look:n.look,style:xa(n.style),name:n.name};for(let t of n.people)JS(t);YS(n.lift);for(let t of Ut.values())t.now=dE(t,0);Fr&&(jt.sc.remove(Fr.root),Fr.free()),Fr=new To(tn.look,n.name,!0,aE,tn.style),jt.sc.add(Fr.root),jt.change(),jt.place((t,i)=>Om((s,r)=>Math.hypot(s-t,r-i)<1)),Lr.on&&Ur({t:"mic",on:!0}),Fm(),Ni&&lE(),Ea.clear();for(let[t,i,s]of n.cars??[])Ea.set(t,{by:i,r:s});Nr?.sync(n.cars??[],!n.people.length)}else if(n.t==="park")Ea.delete(n.i),Nr?.park(n);else if(n.t==="car"){for(let t of n.c){let i=Ea.get(t[0]);i?i.r=t:Ea.set(t[0],{by:0,r:t})}Nr?.news(n)}else if(n.t==="seat"){let t=Ea.get(n.i);t?t.by=n.by:Ea.set(n.i,{by:n.by,r:null}),Nr?.seat(n)}else if(n.t==="hit")Nr?.hit(n);else if(n.t==="noise")Nr?.noise(n);else if(n.t==="join")JS(n.p),Dm(n.p.name+" joined");else if(n.t==="leave")e&&(Dm(e.name+" left"),uE(n.id));else if(n.t==="name")e?e.name=n.name:n.id===tn?.id&&(tn.name=n.name,Ah(),Dm("You are now "+n.name));else if(n.t==="mic")e&&(e.mic=n.on);else if(n.t==="look")e&&(e.look=n.look,e.style=xa(n.style),e.body.wear(e.look,e.style));else if(n.t==="lift")YS(n.s);else if(n.t==="door"){let t=jt.dyn[n.i];t?.man&&!t.lock&&(t.on=n.on)}else if(n.t==="chat"){let t=n.id===tn?.id,i=t?tn?.look:e?.look;jt.chat?.({id:n.id,name:n.name,text:n.text,own:t,color:Number.isInteger(i)?`hsl(${30+Math.round(i*111)%300} 72% 72%)`:""})}else n.t==="rtc"?Ut.has(n.from)&&rv(n):n.t==="ice"&&ov(n.servers)}var YS=n=>{fE(n.t),ES(jt.L,n,(jt.last()-n.t-_s)/1e3)};function JS(n){if(Ut.has(n.id))return;let e=xa(n.style),t={...n,style:e,body:new To(n.look,n.name,!1,aE,e),buf:[],now:null};t.body.root.visible=!1,Jv.add(t.body.root),Ut.set(t.id,t),n.at&&t.buf.push(hE(n.at,-1e9))}function uE(n){let e=Ut.get(n);e&&(Js(n),e.spot&&Eh(e.spot),Jv.remove(e.body.root),e.body.free(),Ut.delete(n))}var hE=([n,e,t,i,s,r],a)=>({t:a,x:n,y:e,z:t,yaw:i/1e4,pitch:s/80,f:r});function fE(n){let e=performance.now()-n;_s===null||Math.abs(e-_s)>5e3||e<_s?_s=e:_s+=(e-_s)*.01}function XL(n){let e=new DataView(n),t=e.getUint32(0,!0);fE(t);for(let i=4;i+18<=n.byteLength;i+=18){let s=Ut.get(e.getUint16(i,!0));if(!s)continue;let r=hE([e.getFloat32(i+2,!0),e.getFloat32(i+6,!0),e.getFloat32(i+10,!0),e.getInt16(i+14,!0),e.getInt8(i+16),e.getUint8(i+17)],t),a=s.buf.at(-1);a&&t-a.t>260&&s.buf.push({...a,t:t-tE}),s.buf.push(r),s.buf.length>40&&s.buf.shift()}}var jL=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,$S=n=>n.f&Bv?jt.L.z+n.z:n.z;function dE(n,e){let t=n.buf;if(!t.length)return null;for(;t.length>1&&t[1].t<=e;)t.shift();let i=t[0],s=t[1],r=s&&s.t>i.t?Math.max(0,Math.min(1,(e-i.t)/(s.t-i.t))):0;s&&Math.hypot(s.x-i.x,s.y-i.y)>4&&(r=r<1?0:1);let a=s??i,o=$S(i),c=r>.5?a:i;return{x:i.x+(a.x-i.x)*r,y:i.y+(a.y-i.y)*r,z:o+($S(a)-o)*r,yaw:jL(i.yaw,a.yaw,r),pitch:i.pitch+(a.pitch-i.pitch)*r,f:c.f,ground:!!(c.f&nE),wet:!!(c.f&iE)}}function KL(n,e,t){let i=e.f&zv?n.spot&&Math.hypot(n.spot.x-e.x,n.spot.y-e.y)<.3&&Math.abs(n.spot.z-e.z)<.5?n.spot:Co(e.x,e.y,e.z):null,s=!!(e.f&sE);return n.spot&&n.spot!==i&&Eh(n.spot),n.spot=i,i&&(s?Rv(i,e.x,e.y,e.yaw):Eh(i),t.sit&&n.id<tn.id&&Co(t.x,t.y,t.z)===i&&jt.up()),e.f&zv?{h:i?.h??.475,yaw:s?e.yaw:i?.yaw??null,desk:s}:null}var Uv=0;function xl(n){if(!Yv||An==="off")return;let e=performance.now(),t=jt.me();if(An==="on"){if(e-XS>=tE){let i=(t.ground?nE:0)|(t.wet?iE:0)|(t.cab?Bv:0)|(t.open?qS:0)|(t.sit?zv:0)|(t.desk?sE:0),s=t.cab?t.z-jt.L.z:t.z,r=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw)),a=[t.x.toFixed(2),t.y.toFixed(2),s.toFixed(2),r.toFixed(2),t.pitch.toFixed(2),i].join();if(a!==Hv&&Di?.readyState===1){Hv=a,XS=e;let o=new DataView(new ArrayBuffer(16));o.setFloat32(0,t.x,!0),o.setFloat32(4,t.y,!0),o.setFloat32(8,s,!0),o.setInt16(12,Math.round(r*1e4),!0),o.setInt8(14,Math.round(t.pitch*80)),o.setUint8(15,i),Di.send(o.buffer)}}for(let i of Ut.values()){let s=i.now=dE(i,e-(_s??0)-WL);if(i.body.root.visible=!!s,!s)continue;i.body.say(i.name,i.mic&&Ma(i.id));let r=Nr?.of(i.id);if(r){let a=r.o.position;s.x=a.x,s.y=-a.z,s.z=a.y,i.body.ride(n,r,jt.cam)}else s.seat=KL(i,s,t),i.body.pose(n,s,jt.cam)&&ix(s.x,s.y,s.z,i.body.sp>4.4,s.f&Bv?"stepscab":s.f&qS?"out":"stepsin")}Fr&&(Fr.root.visible=t.cab,t.cab&&Fr.pose(n,t,null))}lv(n),Uv+=n,Uv>.12&&(Uv=0,zm())}var ay=()=>er()?[...Ut.values()].filter(n=>n.now).map(n=>[n.now.x,n.now.y,n.now.z,lm(n.look)]):[],kv="",gl=0,Ov=!1;async function Io(n){kv="";try{await sv(n),n&&window.watch?.("voice_on")}catch(e){kv=e?.name==="NotFoundError"?"No microphone found":e?.name==="NotAllowedError"?"The browser blocks the microphone. Allow it next to the address of this page.":"The microphone does not start",Dm(kv,7)}zm()}function YL(){let n=t=>t.code==="KeyV"&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&t.target.tagName!=="INPUT";addEventListener("keydown",t=>{!n(t)||t.repeat||!er()||(gl=t.timeStamp||1,Ov=Lr.on,Ov||Io(!0))});let e=t=>{if(!gl)return;let i=t-gl>350;gl=0,(Ov||i)&&Io(!1)};addEventListener("keyup",t=>{t.code==="KeyV"&&e(t.timeStamp)}),addEventListener("blur",()=>{gl&&(gl=0,Io(!1))})}function Dm(n,e=4){bl.push([n,performance.now()+e*1e3]),bl.length>3&&bl.shift()}var JL=(n,e)=>{let t=document.createElement("div");return t.textContent=n,t.className=e,t},ZS="";function zm(){let n=performance.now(),e=Ut.size,t=Lr.on;bl=bl.filter(c=>c[1]>n);let i=[[An==="on"?e?e+1+" people here":"You are the first one here":"Playing alone. Looking for the others.","n"],...Ma()?[["You","t"]]:[],...[...Ut.values()].filter(c=>c.mic&&Ma(c.id)).slice(0,5).map(c=>[c.name,"t"]),...bl.map(c=>[c[0],"i"])],s=JSON.stringify(i);s!==ZS&&(ZS=s,bi("#who").replaceChildren(...i.map(c=>JL(...c))));let r=bi("#mic");r&&(r.classList.toggle("off",!t),r.classList.toggle("talk",Ma()),r.setAttribute("aria-pressed",String(t)),r.setAttribute("aria-label",t?"Turn the microphone off":"Turn the microphone on")),bi("#n").textContent=An==="on"?e+1:"";let a=JSON.stringify([tn?.name,An,[...Ut.values()].map(c=>[c.id,c.name,Lr.hushed.has(c.id)])]),o=bi("#here");if(a!==KS){KS=a,Ah(),o.hidden=An!=="on";let c=document.activeElement?.dataset?.id;jv.clear(),o.replaceChildren(...o.hidden?[]:[eE(0,tn.name),...[...Ut.values()].map(l=>eE(l.id,l.name))]),c&&o.querySelector(`[data-id="${c}"]`)?.focus()}for(let[c,l]of jv){let u=Ut.get(c),f=u?u.now?Math.round(oE(u))+" m":"":"You",h=u?!!u.mic&&Ma(c):Ma();l.far.textContent!==f&&(l.far.textContent=f),l.bars.hidden===h&&(l.bars.hidden=!h)}}var jv=new Map,QS=(n,e)=>`<svg class="i ${e}" aria-hidden="true"><use href="#i-${n}"/></svg>`;function eE(n,e){let t=document.createElement("div"),i=n&&Lr.hushed.has(n);if(t.className="row p"+(i?" mute":""),t.innerHTML='<span></span><div class="bars" hidden><i></i><i></i><i></i></div><small></small>',t.firstChild.textContent=e,jv.set(n,{bars:t.children[1],far:t.children[2]}),n){let s=document.createElement("button");s.type="button",s.dataset.id=n,s.setAttribute("aria-pressed",String(!i)),s.setAttribute("aria-label","Hear "+e),s.title=i?"Unmute":"Mute",s.innerHTML=QS("snd","yes")+QS("sndoff","no"),s.onclick=()=>{cv(n,!i),zm()},t.append(s)}return t}var $L={get state(){return An},get me(){return tn},all:Ut,voice:uv,talk:Io,get ws(){return Di}};var by={};ci(by,{close:()=>Aa,init:()=>gy,key:()=>my,on:()=>No,open:()=>Gm,panel:()=>dy,push:()=>py});var Lo=n=>document.querySelector(n),Ch=document.body.classList,ZL=50,ss=null,tr=null,ni=null,oy=null,en=null,Do=null,cy=null,ii=!1,kr=!1,Wn=!1,ly=!1,uy=0,Rh=0,No=()=>Wn;function hy(){if(!Do||!en)return;let n=en.value.trim().length>0;oy.classList.toggle("has",n),Do.disabled=!n}function fy(){cy&&(cy.textContent=Rh?Rh>99?"99+":String(Rh):"")}function Ta(){ni&&(ni.scrollTop=ni.scrollHeight)}function pE(){ii||(clearTimeout(uy),tr?.classList.remove("dim"),!Wn&&ni?.children.length&&(uy=setTimeout(()=>{Wn||tr?.classList.add("dim")},12e3)))}function dy(n){kr=!!n,Ch.toggle("chat-panel",ii&&kr),kr?(Rh=0,fy(),Ta(),requestAnimationFrame(()=>{kr&&Ta()})):ii&&Wn&&Aa(!1)}function Gm(n=!0){if(!ss||!en)return!1;if(ii)return kr?(Wn||(Wn=!0,ss.stop(),Ch.add("chatting"),tr.classList.add("open"),Ta()),n&&document.activeElement!==en&&en.focus({preventScroll:!0}),!0):!1;if(!Wn){if(!ss.can())return document.activeElement===en&&en.blur(),!1;Wn=!0,ly=ss.free(),ss.stop(),Ch.add("chatting"),tr.classList.add("open"),clearTimeout(uy),tr.classList.remove("dim"),Ta()}return n&&document.activeElement!==en&&en.focus({preventScroll:!0}),!0}function Aa(n=!0){if(!Wn)return!1;Wn=!1;let e=ly;return ly=!1,Ch.remove("chatting"),tr.classList.remove("open"),document.activeElement===en&&en.blur(),ii||(Ta(),requestAnimationFrame(()=>{Wn||Ta()})),!ii&&n&&e&&ss.lock(),pE(),!0}function QL(n){if(!ni)return;let e=document.createElement("div");e.className="m sys",e.textContent=n,mE(e,!0)}function mE(n,e){let i=!(ii?kr:Wn)||ni.scrollHeight-ni.scrollTop-ni.clientHeight<28;for(ni.append(n);ni.children.length>ZL;)ni.firstChild.remove();tr.classList.add("filled"),(i||e)&&Ta(),pE()}function py({name:n,text:e,own:t,color:i}){if(!ni||!e)return;let s=document.createElement("div");s.className="m"+(t?" own":"");let r=document.createElement("b");r.textContent=n,!t&&i&&(r.style.color=i);let a=document.createElement("span");a.textContent=e,s.append(r," ",a),mE(s,!!t),ii&&!kr&&!t&&(Rh++,fy())}function gE(){let n=en.value.trim();n&&(ss.live()?(ss.send(n),en.value="",hy()):QL("Not connected yet")),ii||Aa(!0)}function my(n){return!ss||!en?!1:Wn||n.target===en?n.isComposing?!0:n.key==="Enter"||n.code==="NumpadEnter"?(n.preventDefault(),n.stopPropagation(),gE(),!0):(n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),Aa(!0),ii&&kr&&ss.esc?.()),!0):!ii&&(n.key==="Enter"||n.code==="NumpadEnter")&&!n.repeat&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.isComposing?!ss.can()||n.target?.closest?.("input,textarea,select,button,a")?!1:(n.preventDefault(),n.stopPropagation(),Gm(!0),!0):!1}function gy(n){if(ss=n,tr=Lo("#chat"),ni=Lo("#chat-log"),oy=Lo("#chat-bar"),en=Lo("#chat-in"),Do=Lo("#chat-send"),cy=Lo("#chat-n"),!(!tr||!en)){if(ii=Ch.contains("touch"),ii){let e=Lo("#mchat");e&&e.append(tr),en.placeholder="Write a message"}if(typeof ResizeObserver<"u"){let e=!0;new ResizeObserver(()=>{let t=ni.clientHeight>0;t&&(!ii&&!Wn||ii&&kr&&e)&&Ta(),e=!t}).observe(ni)}en.addEventListener("focus",()=>{Wn||Gm(!1)}),en.addEventListener("blur",()=>{Wn&&Aa(!1)}),en.addEventListener("input",hy),Do.addEventListener("pointerdown",e=>e.preventDefault()),Do.onclick=()=>gE(),oy.addEventListener("pointerdown",e=>{e.target===en||e.target===Do||Do.contains(e.target)||(e.preventDefault(),Gm(!0))}),hy(),fy()}}var Ey={};ci(Ey,{done:()=>qm,esc:()=>Ph,hide:()=>rs,init:()=>Sy,panel:()=>nr,pause:()=>wy,peek:()=>Wm,side:()=>yy,walk:()=>My});var xy=n=>document.querySelector(n),Fi=document.body.classList,Fo=null,vn="",Ui=0,xE=!1,vy="Start walking",Vm=0,Wm=()=>Ui>0,yy=()=>vn!=="";function nr(n){if(vn=n===vn?"":n,Fi.toggle("open",!!vn),vn)for(let e of document.querySelectorAll("#side section"))e.hidden=e.id!==vn;for(let e of document.querySelectorAll("[data-t]"))e.setAttribute("aria-expanded",String(e.dataset.t===vn));Fo.shows(vn)}var _y=n=>xy("#go span").textContent=n;function bE(n){Fi.contains("online")&&(Ui||(xE=Fo.free()),Ui=n,Fi.add("peek"),Fi.remove("tip"),vn!=="people"&&nr("people"),_y("Save"))}function rs(n=!0){Ui&&(Ui=0,Fi.remove("peek"),vn&&nr(vn),document.activeElement?.blur?.(),_y(vy),n&&xE&&Fo.lock())}function qm(){return Ui?(rs(),!0):!1}function Ph(){return Ui?(rs(),!0):vn?(nr(vn),!0):!1}function My(){vn&&nr(vn),clearTimeout(Vm),Fi.contains("begun")||(Fi.add("begun"),Fi.contains("online")&&!Fi.contains("touch")&&(Vm=setTimeout(()=>{Fi.contains("walking")&&!Ui&&(Fi.add("tip"),Vm=setTimeout(()=>Fi.remove("tip"),6e3))},2200)))}function wy(){rs(!1),clearTimeout(Vm),Fi.remove("tip"),vy="Keep walking",_y(vy)}function Sy(n){Fo=n;for(let t of document.querySelectorAll("[data-t]"))t.onclick=i=>{let s=t.dataset.t;Fo.walking()&&s==="people"?Ui?rs():bE(2):(rs(!1),s==="look"&&vn!==s&&Fo.rest(),nr(s)),i.detail&&t.blur()};addEventListener("keydown",t=>{t.key!=="Tab"||!Fo.walking()||t.altKey||t.ctrlKey||t.metaKey||(t.preventDefault(),t.repeat||(Ui===2?rs():bE(1)))}),addEventListener("keyup",t=>{t.key==="Tab"&&Ui===1&&(document.activeElement===xy("#name")?Ui=2:rs())}),addEventListener("blur",()=>{Ui===1&&rs(!1)}),xy("#in").addEventListener("pointerdown",()=>{vn&&vn!=="look"&&nr(vn)});let e=window.visualViewport;if(e)for(let t of["resize","scroll"])e.addEventListener(t,()=>document.body.style.setProperty("--kb",Math.max(0,innerHeight-e.height-e.offsetTop).toFixed(0)+"px"))}var Dy={};ci(Dy,{clear:()=>Km,debug:()=>sD,draw:()=>Cy,init:()=>Ly,on:()=>Fh,panel:()=>Iy,prime:()=>Ry,studio:()=>wE});var vl=n=>document.querySelector(n),yn=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),n==="button"&&(i.type="button"),i},eD=[["cast","Person"],["skin","Skin"],["hair","Hair"],["wear","Clothes"]],Ty=new Map,ki=0,Ms=null,Or="cast",xi=null,Uo=!1,ir=null,Fh=()=>Uo,_E=n=>window.requestIdleCallback?requestIdleCallback(n,{timeout:250}):setTimeout(n,30),ME=()=>navigator.connection?.saveData;function Ry(){!document.body.classList.contains("online")||ME()||_E(()=>{if(Uo||document.body.classList.contains("begun"))return;let{look:n,style:e}=ny();$x(),Xx(n,e).then(()=>{document.body.classList.contains("begun")||TE()},()=>{})})}var Lh=0;function Km(){Lh++,qx(new Set)}function Nh(n){let e=++Lh,t=[],i=new Set;if(Uo&&!ME())if(Or==="cast"){let r=Pi.cast.map((a,o)=>(ki+o+1)%Pi.cast.length).slice(0,-1);n!==void 0&&n!==ki&&r.unshift(...r.splice(r.indexOf(n),1));for(let a of r){let o=Ty.get(a)??null;i.size<3?(i.add(ol(a,o)),t.push(()=>Xx(a,o))):t.push(()=>dS(a,o))}}else for(let r of Or==="wear"?["tops","legs","shoes"]:Or==="hair"?["hair"]:[])for(let a of Pi[r])a.id!=="bald"&&t.push(()=>Wx(r+"_"+a.id));if(qx(i),!t.length)return;let s=()=>_E(async()=>{if(!(e!==Lh||!t.length||document.hidden)){try{await t.shift()()}catch{}e===Lh&&t.length&&s()}});xi.ready.then(()=>{e===Lh&&xi?.mesh&&(s(),s())})}function wE(){let n=new Ns,e=new bs("#fff4e6",1.9),t=new bs("#cfe6ff",1.3),i=new bs("#dff0ff",.5);e.position.set(-1.4,2,2.4),t.position.set(1.6,1.8,-2.4),i.position.set(2.5,.4,1.5),n.add(new $a("#f2f6ff","#7d8a80",1.75),e,t,i);for(let s of n.children)s.layers.enable(ll);return n}var Br=null;function SE(){if(Br)return Br;let n=wE(),e=new $t(18,1,.1,40),t=new ct;e.layers.enable(ll),n.add(t);let i=new et(new li(2,2),new yt({depthTest:!1,depthWrite:!1,uniforms:{mid:{value:new ve},ratio:{value:1}},vertexShader:"varying vec2 p; void main(){p=position.xy; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 p; uniform vec2 mid; uniform float ratio; float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);} void main(){vec2 d=(p-mid)*vec2(ratio,1.); vec3 c=mix(vec3(.225,.36,.29),vec3(.03,.05,.04),smoothstep(0.,1.45,length(d*vec2(1.,.72)))); gl_FragColor=vec4(c+(n(gl_FragCoord.xy)-.5)/170.,1.);}"}));return i.frustumCulled=!1,i.renderOrder=-9,n.add(i),Br={sc:n,cam:e,spin:t,wall:i,turn:.38,goal:.38,y:null,span:2}}var tD={cast:[.49,1.14],wear:[.49,1.14],skin:[.84,.5],hair:[.9,.34]};function Cy(n,e){let t=SE(),i=innerWidth,s=innerHeight,r=vl("#side"),a=i>s,o=a?[0,s<520?10:40,i-r.offsetWidth-28,s-(s<520?84:150)]:[0,70,i,s-r.offsetHeight-22],c=Math.max(80,o[2]-o[0]),l=Math.max(80,o[3]-o[1]);if(xi){let[h,d]=tD[Or],p=t.y===null?1:1-Math.exp(-e*7),x=xi.height;t.y=(t.y??0)+(h*x-(t.y??0))*p,t.span+=(Math.max(d*x,d*x*.62*l/c)-t.span)*p,t.turn+=(t.goal-t.turn)*(1-Math.exp(-e*14)),t.spin.rotation.y=Math.PI+t.turn,xi.pose(e,{x:0,y:0,z:0,yaw:0,pitch:0,ground:!0,wet:!1},null),xi.blob.visible=!0}let u=t.cam;u.aspect=c/l,u.position.set(0,(t.y??.9)+t.span*.05,t.span/2/Math.tan(u.fov*Math.PI/360)),u.lookAt(0,t.y??.9,0),u.setViewOffset(c,l,-o[0],-o[1],i,s),t.wall.material.uniforms.mid.value.set((o[0]+o[2])/i-1,1-(o[1]+o[3])/s),t.wall.material.uniforms.ratio.value=i/s;let f=n.toneMapping;n.toneMapping=fi,n.render(t.sc,u),n.toneMapping=f}var Dh=()=>Mo(ki,Ms),Xm=n=>{Ms=xa({...Dh(),...n}),Py()};function Py(){sy(ki,Ms),EE();for(let n of ir)n()}function EE(){let n=xi;n&&n.wear(ki,Ms).then(()=>{xi===n&&(vl("#look .oops").hidden=!!n.wish)})}function jm(n=!1){let e=(n?2.55:.38)-Br.turn;Br.goal=Br.turn+Math.atan2(Math.sin(e),Math.cos(e))}function nD(n){jm(),Ty.set(ki,Ms),ki=n,Ms=Ty.get(n)??null,Py(),Nh()}var Ay=(n,e)=>n.setAttribute("aria-pressed",String(e));function vE(n,e,t,i){let s=yn("div","cards");return Pi[e].forEach((r,a)=>{let o=yn("button","card"),c=yn("i"),[l,u]=tS(e,a),f=r.name??`Person ${a+1}`;if(c.style.backgroundSize=`${Rr.wide*100}% ${Math.ceil(Ux/Rr.wide)*100}%`,c.style.backgroundPosition=`${l/(Rr.wide-1)*100}% ${u/(Math.ceil(Ux/Rr.wide)-1)*100}%`,o.append(c),o.title=f,o.setAttribute("aria-label",f),o.onclick=()=>i(r,a),e==="cast"){let h;o.onpointerenter=d=>{d.pointerType==="mouse"&&(h=setTimeout(()=>{Uo&&Or==="cast"&&ki!==a&&Nh(a)},70))},o.onpointerleave=()=>clearTimeout(h),o.onfocus=()=>{o.matches(":focus-visible")&&ki!==a&&Nh(a)}}ir.push(()=>Ay(o,t(r,a))),s.append(o)}),n.append(s),s}function Ih(n,e,t,i,{plain:s="Original",when:r=()=>!0}={}){let a=yn("div","paint"),o=yn("h3","",e),c=yn("div","dots");a.append(o,c);let l=(p,x,m="")=>{let g=yn("button","dot "+m);return g.title=p,g.setAttribute("aria-label",p),x&&(g.style.background=x),c.append(g),g},u=s&&l(s,"","own");u&&(u.onclick=()=>Xm({[t]:void 0}));let f=i.map(p=>[p,l(p,p)]);for(let[p,x]of f)x.onclick=()=>Xm({[t]:p});let h=yn("label","dot any"),d=yn("input");d.type="color",h.title="Any colour",d.setAttribute("aria-label","Any colour"),h.append(d),c.append(h),n.append(a),d.oninput=()=>Xm({[t]:d.value}),ir.push(()=>{let p=Dh(),x=p[t];a.hidden=!r(p),u&&Ay(u,!x);let m=!1;for(let[v,S]of f)Ay(S,v===x),m||=v===x;let g=!!x&&!m;h.classList.toggle("set",g),h.style.background=g?x:"",x&&document.activeElement!==d&&(d.value=x)})}function iD(){ir=[];let n=vl("#look"),e=yn("div","tabs"),t={};e.setAttribute("role","tablist"),n.append(yn("h2","","Your character"),e);for(let[h,d]of eD){let p=yn("button","",d),x=t[h]=yn("div","page");p.id="tab-"+h,x.id="page-"+h,p.setAttribute("role","tab"),p.setAttribute("aria-controls",x.id),x.setAttribute("role","tabpanel"),x.setAttribute("aria-labelledby",p.id),p.onclick=()=>{Or!==h&&(jm(),Or=h,Nh());for(let m of ir)m()},ir.push(()=>{let m=Or===h;p.setAttribute("aria-selected",String(m)),p.tabIndex=m?0:-1,x.hidden=!m}),e.append(p),n.append(x)}let i=Pi.colours,s=(h,d,p,x)=>vE(t[h],p,m=>Dh()[d]===m.id,m=>{jm(m.back),Xm({[d]:m.id,...d==="hair"||Dh()[d]===m.id?{}:{[x]:void 0}})});vE(t.cast,"cast",(h,d)=>ki===d,(h,d)=>nD(d)),Ih(t.skin,"Skin colour","skin",i.skin,{plain:"Own skin colour"}),s("hair","hair","hair"),Ih(t.hair,"Hair colour","hairc",i.hair,{plain:"",when:h=>h.hair!=="bald"});let r=h=>t.wear.append(yn("h3","",h)),a=yn("p","","This outfit is one piece. Choose another top, and you can change the legs.");r("Top"),s("wear","top","tops","topc"),Ih(t.wear,"Colour of the top","topc",i.cloth),r("Legs"),t.wear.append(a);let o=s("wear","legs","legs","legsc");Ih(t.wear,"Colour of the legs","legsc",i.cloth,{when:h=>!Cr("top",h.top).whole}),ir.push(()=>{a.hidden=!Cr("top",Dh().top).whole,o.hidden=!a.hidden}),r("Shoes"),s("wear","shoes","shoes","shoesc"),Ih(t.wear,"Colour of the shoes","shoesc",i.cloth);let c=yn("p","oops","These clothes did not arrive. Check your connection and choose them again."),l=yn("div","end"),u=yn("button","","Reset"),f=yn("button","go","Done");c.hidden=!0,c.setAttribute("role","alert"),u.onclick=()=>{jm(),Ms=null,Py()},ir.push(()=>u.disabled=!Ms),f.onclick=()=>AE(),l.append(u,f),n.append(c,l),n.addEventListener("keydown",h=>{let d=h.target;if(d.tagName==="INPUT"){h.key!=="Escape"&&h.stopPropagation();return}if(!/^(Arrow|Home|End)/.test(h.key)){(h.key===" "||h.key==="Enter")&&h.stopPropagation();return}h.stopPropagation(),h.preventDefault();let p=[...d.parentNode.children].filter(S=>S.tagName==="BUTTON"),x=p.indexOf(d),m=d.classList.contains("card")?4:1,g=h.key==="Home"?0:h.key==="End"?p.length-1:x+{ArrowRight:1,ArrowLeft:-1,ArrowDown:m,ArrowUp:-m}[h.key],v=p[g];v&&(v.focus(),(d.role==="tab"||d.getAttribute("role")==="tab")&&v.click())})}var yE=null;function TE(){yE??=Nt("people:thumbs:pic").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"image/avif"}));vl("#look").style.setProperty("--thumbs",`url(${e})`);for(let t of document.querySelectorAll("#look .card i"))t.textContent=""}).catch(()=>{yE=null;for(let n of document.querySelectorAll("#look .card i"))n.textContent=n.parentNode.title})}function Iy(n){if(n===Uo)return;if(Uo=n,document.body.classList.toggle("dressing",n),!n){Km(),xi.root.removeFromParent(),xi.free(),xi=null;return}({look:ki,style:Ms}=iy()),ir||iD(),TE();let e=SE();e.y=null,e.turn=e.goal=.38,xi=new To(ki,"",!0,null,Ms),e.spin.add(xi.root),EE(),Nh();for(let t of ir)t();vl("#tab-"+Or).focus({preventScroll:!0})}var AE=()=>{};function Ly(n){AE=n;let e=vl("#in"),t=null;e.addEventListener("pointerdown",i=>{Uo&&(t=i.clientX,e.setPointerCapture(i.pointerId))}),e.addEventListener("pointermove",i=>{t===null||!Br||(Br.goal+=(i.clientX-t)*.011,t=i.clientX)});for(let i of["pointerup","pointercancel"])e.addEventListener(i,()=>t=null)}var sD={get look(){return ki},get style(){return Ms},get me(){return xi},get set(){return Br}};var t_={};ci(t_,{ITEMS:()=>si,active:()=>Zy,aim:()=>Ky,aimed:()=>Gr,buy:()=>ag,close:()=>Wr,count:()=>ko,find:()=>jy,follow:()=>cg,hint:()=>Yy,key:()=>Qy,machines:()=>rg,models:()=>Xy,move:()=>_l,open:()=>wl,pressed:()=>e_,say:()=>Oo,setup:()=>qy,shown:()=>_n,step:()=>Gh,toggle:()=>ED,use:()=>GE,using:()=>og});var Ym={items:{betop:{name:"Be Top",price:2,kind:"eat"},king:{name:"King Chocolat Cookies",price:2,kind:"eat"},eyoo:{name:"Eyoo Cream Up",price:2,kind:"eat"},capri:{name:"Capri Choco",price:2,kind:"eat"},genova:{name:"Genova Autentico",price:2,kind:"eat"},bono:{name:"Bono Cover",price:2,kind:"eat"},cola:{name:"Coca-Cola",price:4,kind:"drink"},zero:{name:"Coca-Cola Zero",price:4,kind:"drink"},fanta:{name:"Fanta",price:4,kind:"drink"},sprite:{name:"Sprite",price:4,kind:"drink"},hawai:{name:"Hawai",price:4,kind:"drink"},poms:{name:"Pom's",price:4,kind:"drink"},pulpy:{name:"Cappy Pulpy",price:4,kind:"drink"},ciel:{name:"Ciel water",price:2,kind:"drink"},espresso:{name:"Espresso",price:1,kind:"coffee",top:"#a8672f",fill:.45,sec:2.2},double:{name:"Double espresso",price:1,kind:"coffee",top:"#9a5a28",fill:.7,sec:3.2},macchiato:{name:"Macchiato",price:1,kind:"coffee",top:"#d9b288",fill:.55,sec:2.6},cappuccino:{name:"Cappuccino",price:1,kind:"coffee",top:"#f1e2cb",fill:.92,sec:3.6},chococino:{name:"Chocolate cappuccino",price:1,kind:"coffee",top:"#c99a72",fill:.92,sec:3.8},mocaccino:{name:"Mocaccino",price:1,kind:"coffee",top:"#8d5a3a",fill:.9,sec:3.6},lattemacchiato:{name:"Latte macchiato",price:1,kind:"coffee",top:"#ecd9bd",fill:.92,sec:3.8},milk:{name:"Hot milk",price:1,kind:"coffee",top:"#fbf7ee",fill:.9,sec:3.2},decaf:{name:"Decaf coffee",price:1,kind:"coffee",top:"#a56a36",fill:.55,sec:2.4},decafmacchiato:{name:"Decaf macchiato",price:1,kind:"coffee",top:"#dcb991",fill:.6,sec:2.7},decafcappuccino:{name:"Decaf cappuccino",price:1,kind:"coffee",top:"#f3e6d2",fill:.92,sec:3.6},barley:{name:"Barley coffee",price:1,kind:"coffee",top:"#7a4a26",fill:.7,sec:2.8},barleymacchiato:{name:"Barley macchiato",price:1,kind:"coffee",top:"#cba57c",fill:.72,sec:3},ginseng:{name:"Ginseng coffee",price:1,kind:"coffee",top:"#c79a68",fill:.75,sec:3},tea:{name:"Lemon tea",price:1,kind:"coffee",top:"#c9822f",fill:.9,sec:3.2},water:{name:"Hot water",price:1,kind:"coffee",top:"#cfdcdd",fill:.9,sec:2.8}},coffees:[["espresso","double","macchiato","cappuccino","chococino","mocaccino","lattemacchiato","milk"],["decaf","decafmacchiato","decafcappuccino","barley","barleymacchiato","ginseng","tea","water"]],machines:{coffee:{kind:"coffee",x:.328,cols:[-.0605,.1085],rows:[1.33,1.283,1.236,1.189,1.142,1.095,1.048,1.001],w:.161,h:.043,niche:[-.076,.124,.7,.93]},coffeeart:{kind:"coffee",x:.327,cols:[-.1385,.0081],rows:[1.2603,1.2172,1.1749,1.1332,1.0908,1.0484,1.0067,.9657],w:.143,h:.0365,niche:[-.148,.042,.693,.916]},snack:{kind:"snack",x:.352,from:-.265,to:.265,tray:.24,rows:[[1.6,.19,["betop","king","eyoo","capri","bono"]],[1.39,.2,["eyoo","genova","capri","bono","betop"]],[1.17,.2,["betop","king","eyoo","capri","genova","bono"]],[.935,.225,["cola","zero","fanta","sprite","hawai","poms"]],[.7,.225,["pulpy","ciel","cola","fanta","sprite","ciel"]],[.465,.225,["ciel","hawai","poms","pulpy","zero","cola"]]]},snackc:{kind:"snack",x:.352,from:-.3,to:.16,tray:.24,rows:[[1.6,.19,["genova","bono","capri","king","eyoo"]],[1.39,.2,["bono","capri","betop","genova","king"]],[1.17,.2,["king","eyoo","bono","betop","capri"]],[.935,.225,["cola","zero","fanta","sprite","ciel"]],[.7,.225,["hawai","poms","pulpy","cola","ciel"]],[.465,.225,["ciel","sprite","zero","fanta","hawai"]]]}}};var Ny={betop:{cell:[.01042,.01562,.3099,.15234],long:"x",size:[.19,.058],line:[[0,.4429],[.0109,.5],[.987,.5],[1,.4429]]},king:{cell:[.01042,.19531,.3099,.33691],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},eyoo:{cell:[.01042,.375,.3099,.5166],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},capri:{cell:[.33854,.01562,.63802,.21191],long:"x",size:[.165,.072],line:[[0,.5],[.0609,.494],[.137,.4243],[.187,.4048],[.4109,.4036],[.8109,.4191],[.837,.4289],[.887,.4767],[.9609,.4981],[1,.4995]]},genova:{cell:[.83984,.01562,.97982,.46484],long:"y",size:[.165,.077],line:[[0,.5],[.0609,.4998],[.1109,.4265],[.137,.4049],[.487,.3814],[.737,.3965],[.837,.3941],[.887,.4174],[.9609,.4972],[1,.5]]},bono:{cell:[.33854,.24414,.63802,.3877],long:"x",size:[.175,.056],line:[[0,.4988],[.0609,.4718],[.087,.4307],[.1109,.3754],[.137,.3546],[.537,.3776],[.8109,.381],[.887,.4071],[.9609,.4864],[1,.4992]]},cola:{cell:[.01562,.52344,.09896,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},zero:{cell:[.11719,.52344,.20052,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},ciel:{cell:[.21875,.52344,.30339,.97266],long:"y",size:[.21,.0593],line:[[0,.2361],[.0609,.2422],[.087,.2035],[.1109,.2313],[.137,.2819],[.1609,.3562],[.2109,.4583],[.237,.4861],[.2609,.5],[.5109,.496],[.587,.474],[.737,.4531],[.787,.4531],[.837,.4778],[.9109,.4843],[.9609,.4548],[.987,.4118],[1,.3669]]},pulpy:{cell:[.32161,.52344,.38932,.97266],long:"y",size:[.2,.0452],line:[[0,.3422],[.0109,.3536],[.137,.359],[.1609,.415],[.187,.4605],[.237,.4949],[.9609,.5],[1,.4728]]},fanta:{cell:[.40755,.52344,.48698,.97266],long:"y",size:[.21,.0557],line:[[0,.2289],[.0609,.241],[.087,.1995],[.1109,.2144],[.1609,.3801],[.187,.4381],[.2109,.473],[.287,.5],[.5109,.5],[.6109,.4499],[.6609,.401],[.687,.3863],[.737,.4002],[.8109,.4609],[.887,.4917],[.937,.4913],[.9609,.4599],[.987,.4006],[1,.3517]]},sprite:{cell:[.50521,.52344,.58594,.97266],long:"y",size:[.21,.0566],line:[[0,.2266],[.087,.2309],[.1109,.2065],[.1609,.2518],[.287,.4502],[.337,.5],[.6609,.4922],[.9109,.4909],[.9609,.4721],[.987,.4315],[1,.3954]]},hawai:{cell:[.60417,.52344,.67188,.97266],long:"y",size:[.21,.0475],line:[[0,.2108],[.037,.2176],[.0609,.1306],[.137,.1468],[.187,.2494],[.237,.3766],[.2609,.4205],[.3609,.4755],[.637,.5],[.9609,.5],[.987,.4611],[1,.4252]]},poms:{cell:[.6901,.52344,.76302,.97266],long:"y",size:[.2,.0487],line:[[0,.2512],[.0109,.2622],[.087,.2622],[.1109,.2277],[.1609,.2946],[.187,.3347],[.3609,.4721],[.437,.4872],[.6109,.4963],[.9109,.4559],[.9609,.3996],[1,.2925]]},tag2:{cell:[.8958333333333334,.546875,.9791666666666666,.6015625]},tag4:{cell:[.8958333333333334,.634765625,.9791666666666666,.689453125]}};var Qm={};ci(Qm,{KEY:()=>Jm,MAX:()=>cD,START:()=>oD,balance:()=>kh,can:()=>Oy,earn:()=>uD,money:()=>Ra,on:()=>Zm,pay:()=>By,refuse:()=>Hy,show:()=>zy});var oD=20,Jm="wallet",cD=1e6,RE=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e6,ky=n=>{if(!RE(n)||!n)throw new RangeError(`a price must be a whole number of dirhams above 0, not ${n}`);return n},ws=20,Fy=!0,Uy=new Set;function lD(){try{let n=JSON.parse(localStorage.getItem(Jm))?.balance;return RE(n)?n:null}catch{return null}}var $m=()=>(Fy&&(ws=lD()??ws),ws);function CE(n,e,t){ws=n;try{localStorage.setItem(Jm,JSON.stringify({balance:n})),Fy=!0}catch{Fy=!1}PE(e,t)}var PE=(n,e="")=>{for(let t of[...Uy])try{t({balance:ws,change:n,what:e})}catch(i){console.error(i)}};$m();var kh=()=>ws,Oy=n=>ws>=ky(n),Ra=n=>`${n} DH`;function By(n,e){return ky(n),$m()<n?!1:(CE(ws-n,-n,e),!0)}function uD(n,e){return ky(n),CE(Math.min(1e6,$m()+n),n,e),ws}function Zm(n){return Uy.add(n),()=>Uy.delete(n)}globalThis.addEventListener?.("storage",n=>{if(n.key!==Jm)return;let e=ws;$m()!==e&&PE(0)});var Uh=null,IE=n=>{Uh&&(Uh.classList.remove("pop","no"),Uh.offsetWidth,Uh.classList.add(n))};function zy(n){Uh=n;let e=()=>{n.querySelector("b").textContent=Ra(ws)};e(),Zm(({change:t})=>{e(),t&&IE("pop")})}var Hy=()=>IE("no");var si=Ym.items,Oi=n=>document.querySelector(n),LE=2.3,UE=(n,e,t)=>Math.max(e,Math.min(t,n)),Bh=n=>(n=UE(n,0,1),n*n*(3-2*n)),Hr,tg,Wy,Gy=!1,Ml=null,sr=null,rg=[],Ca=[],zh=[],Gr=null,Vr={},Vy=!0,hD=(n,e)=>Number.isInteger(n)&&n>0?Math.min(n,e):0;function ng(){if(!Vy)return;let n;try{n=JSON.parse(localStorage.getItem("bag"))}catch{return}if(n){Vr={};for(let e in si){let t=hD(n.items?.[e],999);t&&(Vr[e]=t)}}}function kE(){try{localStorage.setItem("bag",JSON.stringify({items:Vr})),Vy=!0}catch{Vy=!1}}var ko=n=>n?Math.max(0,(Vr[n]||0)-Ca.filter(e=>e.id===n).length):Object.keys(Vr).reduce((e,t)=>e+ko(t),0);function qy(n){({sc:Hr,cam:tg,hooks:Wy,touch:Gy}=n),ng();for(let[t,,i,s,r,a]of n.inst){let o=Ym.machines[t];if(!o)continue;let c=new ct;c.position.set(i,r,-s),c.rotation.y=a*Math.PI/180,c.updateMatrixWorld(!0),Hr.add(c);let l=[];if(o.kind==="coffee")Ym.coffees.forEach((u,f)=>u.forEach((h,d)=>l.push({id:h,y:o.cols[f],z:o.rows[d],w:o.w,h:o.h})));else for(let[u,f,h]of o.rows){let d=(o.to-o.from)/h.length;h.forEach((p,x)=>l.push({id:p,y:o.from+(x+.5)*d,z:u+f/2,w:d,h:f,floor:u}))}rg.push({n:t,d:o,at:c,x:i,y:s,z:r,slots:l,back:c.matrixWorld.clone().invert(),work:null})}let e=new on({color:"#ffffff",toneMapped:!1,fog:!1});zr=new ct;for(let t=0;t<4;t++)zr.add(new et(new Ti(1,1,1),e));zr.visible=!1,Hr.add(zr),Zm(()=>{_n&&sg()}),addEventListener("storage",t=>{t.key==="bag"&&(ng(),ig(),_n&&sg())}),Oi("#bag").onclick=()=>wl(),Oi("#inv .x").onclick=()=>Wr(),Oi("#inv").addEventListener("pointerdown",t=>{t.target.id==="inv"&&Wr()}),ig()}var OE=null,Xy=n=>{Ml=n,n["T|snack"].traverse(e=>{/^img:items/.test(e.material?.name)&&(OE=e.material)})},zr=null,as=new L,Oh=new L;function jy(n,e,t){let i=null;if(!Ml)return null;for(let s of rg){if(Math.abs(t-s.z)>1.2||Math.hypot(n.x-s.at.position.x,n.z-s.at.position.z)>LE+1||(as.copy(n).applyMatrix4(s.back),Oh.copy(e).transformDirection(s.back),Oh.x>-.05))continue;let r=(s.d.x-as.x)/Oh.x;if(r<0||r>LE)continue;let a=-(as.z+Oh.z*r),o=as.y+Oh.y*r,c=s.slots.find(l=>Math.abs(a-l.y)<l.w/2&&Math.abs(o-l.z)<l.h/2);c&&(!i||r<i.d)&&(i={m:s,s:c,d:r})}return i}function Ky(n){if(Gr=n,zr.visible=!!n,!n)return;let{m:e,s:t}=n,i=.004,s=t.w/2-i,r=t.h/2-i,a=e.d.x+.008;zr.position.copy(e.at.position),zr.quaternion.copy(e.at.quaternion),zr.children.forEach((o,c)=>{let l=c<2,u=c%2?1:-1;o.position.set(a,t.z+(l?0:u*r),-(t.y+(l?u*s:0))),o.scale.set(.002,l?r*2+i:i,l?i:s*2+i)}),zr.children[0].material.color.set(e.work?"#ffb020":"#ffffff")}function Yy(n,e,t){if(Gr){let{m:s,s:r}=Gr,a=si[r.id];return s.work?`Your ${si[s.work].name.toLowerCase()} is on its way`:Oy(a.price)?(Gy?"Tap here":"Press E or click")+` to buy ${a.name}, ${Ra(a.price)}`:`${a.name} costs ${Ra(a.price)}, you have ${Ra(kh())}`}let i=Ml&&rg.find(s=>Math.abs(n-s.z)<1.2&&fD(s,e,t));return i?(Gy?"Look at or tap ":"Look at ")+(i.d.kind==="coffee"?"a coffee button":"a snack or a drink")+" to buy it":""}var fD=(n,e,t)=>(as.set(e,n.z,-t).applyMatrix4(n.back),as.x>.3&&as.x<1.7&&Math.abs(as.z)<.7),yl=(n,e,t,i)=>(as.set(e,i,-t).applyMatrix4(n.at.matrixWorld),[as.x,-as.z,as.y]),Jy=n=>(n.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.frustumCulled=!1)}),n),BE=n=>{let e=Ml["T|item_"+n].clone();return e.position.set(0,0,0),Jy(new ct().add(e))};function ag(n=Gr){if(!n||!Ml)return!1;let{m:e,s:t}=n,i=si[t.id];if(e.work)return!0;let s=yl(e,e.d.x,t.y,t.z);return By(i.price,i.name)?(ng(),Vr[t.id]=(Vr[t.id]||0)+1,kE(),Ci("coin",s),window.watch("item_bought",{item:i.name,price:i.price,kind:i.kind}),i.kind==="coffee"?pD(e,t,i):dD(e,t),!0):(Ci("refuse",s),Hy(),Oo(`Not enough money. You have ${Ra(kh())}`),!0)}function dD(n,e){let t=BE(e.id);t.traverse(c=>{c.isMesh&&(c.material=OE)});let i=Ny[e.id],s=e.w>.25,r=i.size[0];!s&&i.long==="x"&&(t.children[0].rotation.x=Math.PI/2),s&&t.scale.setScalar(1.3);let o=e.floor+(s?.107:r/2);t.position.set(.27,o,-e.y),n.at.add(t),Ci("spiral",yl(n,.3,e.y,o)),Ca.push({o:t,m:n,id:e.id,t:0,z:o,v:0,phase:"push"})}function pD(n,e,t){let[i,s,r]=n.d.niche,a=(i+s)/2,o=zE(e.id,0);o.position.set(.24,r+.012+.05,-a),n.at.add(o),n.work=e.id;let c=[-1,1].map(l=>{let u=new et(new Cc(.0022,.0018,1,8),new Ln({color:"#4a2412",roughness:.15}));return u.position.set(.24,0,-a+l*.014),u.visible=!1,n.at.add(u),u});Ca.push({o,m:n,id:e.id,t:0,phase:"brew",sec:t.sec,fill:t.fill,pipes:c,base:r+.012,y:a,done:{}})}var $y={h:.086,r0:.026,r1:.037},mD=new Ln({color:"#f6f1e6",roughness:.75}),gD=new Ln({color:"#7a4a2b",roughness:.9});function zE(n,e){let t=new ct,{h:i,r0:s,r1:r}=$y,a=(l,u)=>new ve(l,u),o=l=>s+(r-s)*l/i;t.add(new et(new Pc([a(1e-4,.003),a(s-.002,.003),a(r-.0012,i),a(r+.0016,i+8e-4),a(r+.0016,i-.002),a(r,i-.0025),a(s,0),a(1e-4,0)].reverse(),32),mD)),t.add(new et(new Pc([a(o(i*.24)+9e-4,i*.24),a(o(i*.72)+9e-4,i*.72)],32),gD));let c=new et(new Rc(1,32),new Ln({color:si[n].top,roughness:.3}));c.rotation.x=-Math.PI/2,t.add(c);for(let l of t.children)l!==c&&(l.material.side=bt);return t.userData.level=l=>{let u=.006+(i-.014)*l;c.position.y=u,c.scale.setScalar(o(u)-.0014),c.visible=l>.02},t.userData.level(e),Jy(t)}function bD(n){Hr.remove(n.o),ig(!0),Oo(`${si[n.id].name} is in your bag`),_n&&sg()}var xD=(n,e=.7)=>new Ln({color:n,roughness:e,side:bt}),vD={},HE=(n,e)=>vD[n]??=xD(n,e);function DE(n,e){let t=new ct,i=(o,c,l,u=0,f=0,h=0)=>{let d=new et(o,HE(c,l));return d.position.set(u,f,h),t.add(d),d},s=Math.PI*2*e,r=Math.PI*.5,a=(o,c,l,u)=>i(new Cc(o,o,c,Math.max(6,Math.round(40*e)),1,!1,r,s),l,.8,0,0,u).rotation.x=Math.PI/2;if(n==="eyoo")a(.027,.005,"#1d1512",-.0065),a(.0255,.006,"#f8f4ec",0),a(.027,.005,"#1d1512",.0065);else if(n==="king"){a(.032,.01,"#c78a45",0);for(let o=0;o<16;o++){let c=o*.618%1,l=r+c*Math.PI*2,u=.028*Math.sqrt((o+.5)/16);c<e-.03&&i(new Ya(.0032,8,6),"#3a1c0e",.4,Math.sin(l)*u,-Math.cos(l)*u,.005)}}else if(n==="betop"){let o=i(new hu(.02,.0105,14,Math.max(6,Math.round(36*e)),s),"#4a2212",.28);if(o.rotation.z=r,e<1)for(let c of[r,r+s])i(new Rc(.0088,14),"#d99a4c",.8,Math.cos(c)*.02,Math.sin(c)*.02,0).rotation.set(Math.PI/2,c+(c===r?Math.PI:0),0,"ZXY")}else{let o=.085*e,c=-.0425+o/2,l={capri:.03,genova:.034,bono:.024}[n],u=n!=="capri",f=n==="genova"?5:7;for(let h=0;h<f;h++){let d=-l/2+(h+.5)*l/f,p=h%2;i(new Ti(o-(u?.002:0),l/f,.026),p?"#4a2616":n==="genova"?"#eec95f":"#e0b36d",.85,c,d,0)}if(u){for(let h of[-1,1])i(new Ti(o,.003,.032),"#5a2b16",.3,c,h*(l/2+.0015),0);for(let h of[-1,1])i(new Ti(o,l+.006,.003),"#5a2b16",.3,c,0,h*.0145);i(new Ti(.003,l+.006,.032),"#5a2b16",.3,-.0425,0,0)}}return t.rotation.set(.3,/eyoo|king|betop/.test(n)?.35:-.6,.1),Jy(t)}var yD=(n,e)=>{for(let t=0;t<9;t++){let i=new et(new Ti(.003,.003,.003),HE(n,.8));i.scale.setScalar(.5+Math.random()),i.position.copy(e),Hr.add(i),zh.push({m:i,t:0,v:new L((Math.random()-.5)*.5,Math.random()*.35,(Math.random()-.5)*.5)})}},og=()=>sr?.id??null,Zy=()=>!!(sr||Ca.length||zh.length);function GE(n){let e=si[n];if(ng(),!ko(n)||!Ml)return!1;if(sr)return Oo(`Finish your ${si[sr.id].name} first`),!1;--Vr[n]<=0&&delete Vr[n],kE(),ig(),Wr();let t=new ct,i=e.kind==="coffee"?zE(n,e.fill):BE(n);return e.kind==="coffee"?i.position.y=-$y.h/2:i.rotation.y=-Math.PI/2,t.add(i),Hr.add(t),sr={id:n,i:e,g:t,o:i,t:0,n:0,mouth:0,tilt:0},!0}var _D={eyoo:"#1d1512",king:"#c78a45",betop:"#4a2212",capri:"#e0b36d",genova:"#eec95f",bono:"#46200f"};function MD(n){let e=sr,t=e.t;e.t+=n;let i=c=>t<c&&e.t>=c,s=e.i.kind==="eat",r=s?[1.5,2.15,2.8]:[1.1,1.75,2.4],a=s?3.2:3.3;s?(i(.55)&&Ci("wrapper"),i(1)&&(e.g.remove(e.o),e.o=DE(e.id,1),e.g.add(e.o))):e.i.kind==="drink"&&i(.55)&&Ci("cap");for(let c of r)i(c)&&(e.n++,s?(Ci("bite"),e.g.remove(e.o),yD(_D[e.id],e.g.position),e.n<3&&(e.o=DE(e.id,1-e.n/3),e.g.add(e.o))):(Ci("gulp"),e.i.kind==="coffee"&&e.o.userData.level(e.i.fill*(1-e.n/3))));let o=0;for(let c of r)o=Math.max(o,1-Math.abs(e.t-c)/.34);o=Bh(o),e.mouth+=(o-e.mouth)*(1-Math.exp(-n*14)),s||(e.tilt+=((e.t>r[0]-.4&&e.t<r[2]+.3?.55+.5*o:0)-e.tilt)*(1-Math.exp(-n*9))),e.t>=a&&(Hr.remove(e.g),sr=null,Oo(`${e.i.name}, finished. Bsaha!`))}function Gh(n){for(let e of[...Ca]){e.t+=n;let t=e.o.position;if(e.phase==="push")t.x=.27+.062*Bh(e.t/.6),e.t>.6&&(e.phase="fall");else if(e.phase==="fall")e.v+=9.8*n,t.y-=e.v*n,e.o.rotation.z-=n*1.1,t.y<.3&&(Ci("drop",yl(e.m,.4,-t.z,.2)),e.phase="tray",e.t=0,e.o.visible=!1);else if(e.phase==="tray")e.t>.4&&(t.set(e.m.d.x+.05,e.m.d.tray,t.z),e.o.rotation.z=0,e.o.visible=!0,NE(e));else if(e.phase==="brew"){let i=e.done,s=(e.t-.55)/e.sec;t.y=e.base+.05*(1-Math.min(1,(e.t/.22)**2)),e.t>.22&&!i.a&&(i.a=1,Ci("cup",yl(e.m,.3,e.y,e.base))),s>=0&&!i.b&&(i.b=1,Ci("pour",yl(e.m,.3,e.y,e.base+.1),e.sec));let r=e.fill*UE(s,0,1),a=e.m.d.niche[3]-.06,o=e.base+.006+($y.h-.014)*r;e.o.userData.level(r);for(let c of e.pipes)c.visible=s>0&&s<1,c.scale.y=a-o,c.position.y=(a+o)/2,c.scale.x=c.scale.z=.85+.3*Math.random();s>=1&&!i.c&&(i.c=1,Ci("ready",yl(e.m,.3,e.y,e.base))),e.t>.55+e.sec+.55&&(e.pipes.forEach(c=>{e.m.at.remove(c),c.geometry.dispose()}),e.m.work=null,NE(e))}else e.phase==="take"&&e.t>=.55&&(Ca.splice(Ca.indexOf(e),1),bD(e))}for(let e of[...zh])e.t+=n,e.v.y-=9.8*n,e.m.position.addScaledVector(e.v,n),e.t>.7&&(Hr.remove(e.m),zh.splice(zh.indexOf(e),1));sr&&MD(n)}function NE(n){n.phase="take",n.t=0,Hr.attach(n.o),n.from=n.o.position.clone(),n.k=n.o.scale.x}var eg=new L;function cg(){for(let n of Ca)if(n.phase==="take"){let e=Bh(n.t/.55);eg.set(.16,-.26,-.42).applyMatrix4(tg.matrixWorld),n.o.position.lerpVectors(n.from,eg,e),n.o.position.y+=.08*Math.sin(e*Math.PI),n.o.scale.setScalar(n.k*(1-.45*e))}if(sr){let n=sr,e=Bh(n.t/.35)*(1-(n.i.kind==="eat"?0:Bh((n.t-2.95)/.35))),t=n.mouth,i=n.i.kind!=="eat";eg.set(.11-.09*t,-.42+.31*e+(i?-.035:.02)*t,-.36+.12*t).applyMatrix4(tg.matrixWorld),n.g.position.copy(eg),n.g.quaternion.copy(tg.quaternion),i&&n.g.rotateX(n.tilt)}}var _n=!1,Hh=null,FE=0;function ig(n){let e=ko(),t=Oi("#bag"),i=Oi("#bag i");i.textContent=e>99?"99+":e,i.hidden=!e,t.setAttribute("aria-label",`Open your bag. ${e===1?"1 thing":e+" things"} inside`),n&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"))}function Oo(n){let e=Oi("#note");e.textContent=n,e.classList.add("on"),clearTimeout(FE),FE=setTimeout(()=>e.classList.remove("on"),2600)}var wD=n=>`<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true"><path d="M13 14h34l-5 40a3 3 0 0 1-3 2.6H21a3 3 0 0 1-3-2.6z" fill="#f6f1e6" stroke="#d8cdb8"/><path d="M14.7 25h30.600l-2.200 18H16.900z" fill="#7a4a2b"/><ellipse cx="30" cy="14" rx="17.5" ry="5.5" fill="#fffaf0" stroke="#d8cdb8"/><ellipse cx="30" cy="14.6" rx="14.8" ry="3.9" fill="${n}"/></svg>`;function SD(n){let e=document.createElement("span");if(e.className="pic",si[n].kind==="coffee")return e.innerHTML=wD(si[n].top),e;let[t,i,s,r]=Ny[n].cell,a=(s-t)*1536,o=(r-i)*1024,c=Math.min(84/a,84/o),l=document.createElement("span");return Object.assign(l.style,{width:a*c+"px",height:o*c+"px",backgroundSize:`${1536*c}px ${1024*c}px`,backgroundPosition:`${-t*1536*c}px ${-i*1024*c}px`}),Hh&&(l.style.backgroundImage=`url(${Hh})`),l.className="cut",e.append(l),e}function sg(){let n=Oi("#inv ul"),e=Object.keys(si).filter(ko),t=document.activeElement?.dataset?.id;n.replaceChildren(...e.map(i=>{let s=si[i],r=document.createElement("li"),a=document.createElement("b"),o=document.createElement("button");a.textContent=s.name;let c=document.createElement("small");return c.textContent="\xD7 "+ko(i),o.type="button",o.textContent=s.kind==="eat"?"Eat":"Drink",o.setAttribute("aria-label",`${o.textContent} ${s.name}, you have ${ko(i)}`),o.dataset.id=i,o.onclick=()=>GE(i),r.append(SD(i),a,c,o),r})),Oi("#inv .none").hidden=!!e.length,Oi("#inv .sum").textContent=`You have ${Ra(kh())} in your wallet.`,t&&n.querySelector(`[data-id=${t}]`)?.focus()}function wl(){_n||!Wy.open()||(_n=!0,Oi("#inv").hidden=!1,document.body.classList.add("bagged"),sg(),(Oi("#inv li button")??Oi("#inv .x")).focus({preventScroll:!0}),Hh||Nt("items").then(n=>{Hh=URL.createObjectURL(new Blob([n],{type:"image/avif"})),_n&&document.querySelectorAll("#inv .cut").forEach(e=>e.style.backgroundImage=`url(${Hh})`)}).catch(n=>console.warn("no product pictures",n)))}function Wr(){_n&&(_n=!1,Oi("#inv").hidden=!0,document.body.classList.remove("bagged"),document.activeElement?.blur?.(),Wy.close())}var ED=()=>_n?Wr():wl();function Qy(n){return _n?(!n.repeat&&(n.code==="Escape"||n.code==="KeyI")?Wr():/^Arrow/.test(n.code)?(_l(/Left|Up/.test(n.code)?-1:1),n.preventDefault()):n.code==="Tab"&&(_l(n.shiftKey?-1:1),n.preventDefault()),!0):!1}function _l(n){let e=[...document.querySelectorAll("#inv button")],t=e.indexOf(document.activeElement);e[(t+n+e.length)%e.length]?.focus()}var e_=()=>document.activeElement?.closest?.("#inv")&&document.activeElement.click();var Kt=null,wt=n=>document.querySelector(n),it=new lp({antialias:!0,canvas:wt("#c"),powerPreference:"high-performance"}),jo=Math.PI/180,$e=new Ns;$e.fog=new iu(0,150,560);var Me=new $t(72,1,.09,720);Me.rotation.order="YXZ";Ge.tonemapping_pars_fragment=Ge.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );","color = agxDefaultContrastApprox( color ); color = pow( max( vec3( 0. ), color ), vec3( 1.22 ) ); color = max( vec3( 0. ), mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, 1.32 ) );");it.toneMapping=yu;it.toneMappingExposure=1.5;it.shadowMap.enabled=!0;it.shadowMap.type=Qa;it.shadowMap.autoUpdate=!1;Gb($e);var ri=new bs(new me(1,.93,.82),5.5);ri.position.set(-18,48,52);ri.target.position.set(20,4,-6);$e.add(ri,ri.target);ri.castShadow=!0;ri.shadow.mapSize.set(4096,4096);Object.assign(ri.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130});ri.shadow.bias=-6e-4;ri.shadow.normalBias=.04;var Xh=Math.min(devicePixelRatio,2),f_=()=>{let n=innerWidth,e=innerHeight;it.setPixelRatio(Xh),it.setSize(n,e,!1),Me.aspect=n/e,!Li()&&!Kt?.busy()&&(Me.fov=n<e?84:72),Me.updateProjectionMatrix()};addEventListener("resize",f_);f_();var Go=new vp,xg=1.7,Fn=.28,Ve=new ro(new L,new L,Fn),ut=new L,oi=0,Es=0,Mn=!1,Kr=!1,d_=window.AWAY,jr=d_?[169.9,-321.9,0,-179,4]:[21.5,-59,0,1,4];function vg([n,e,t,i,s=0]){Ve.start.set(n,t+Fn+.02,-e),Ve.end.set(n,t+xg-Fn+.02,-e),ut.set(0,0,0),oi=i*jo,Es=s*jo}var Nn={},Jr={x:0,y:0},Mi=()=>Ve.start.x,Un=()=>-Ve.start.z,Rn=()=>Ve.start.y-Fn,eT=n=>{Ve.start.y+=n,Ve.end.y+=n},cs=[],tT=n=>n*n*(3-2*n),Le={...wS(),err:0},Ho=[],af=[[],[],[],[],[]],of=[],nT=()=>Math.abs(Me.position.x-At)<1.25&&Me.position.z<-14.62&&Me.position.z>-17.2&&Math.abs(Me.position.y-Le.z-1.5)<1,Ts=()=>Math.abs(Mi()-At)<1.25&&Un()>14.62&&Un()<17.2&&Math.abs(Rn()-Le.z)<.6,TD=()=>Zx(Le,Mi(),Un(),Rn())||Om((n,e,t)=>Zx(Le,n,e,t)),iT=()=>Ts()||Math.abs(Mi()-At)>1.9||Un()<11.7||Un()>14.7?-1:Ao.findIndex(n=>Math.abs(n-Rn())<.5);function Dl(n){SS(Le,n),Zv(n)}function sT(n){n.on=!n.on&&!n.lock,n.lock||Qv(cs.indexOf(n),n.on)}function jh(n){let e=Ts(),t=Le.z;if(Le.err){let s=Math.abs(Le.err)<.002?Le.err:Le.err*(1-Math.exp(-n*6));Le.z+=s,Le.err-=s}Qx(Le,n,TD),e&&Le.z!==t&&eT(Le.z-t);let i=tT(Le.door);for(let s of Ho)s.position.y=Le.z;for(let s of of)s.o.position.set(s.d[0]*i,Le.z,0),s.box=[s.b[0]+s.d[0]*i,s.b[1],Le.z,s.b[3]+s.d[0]*i,s.b[4],Le.z+2.1];af.forEach((s,r)=>{let a=r===Le.at&&Le.go===null?i:0;for(let o of s)o.o.position.set(o.d[0]*a,0,-o.d[1]*a),o.box=[o.b[0]+o.d[0]*a,o.b[1],o.b[2],o.b[3]+o.d[0]*a,o.b[4],o.b[5]]})}function dg(n){let e=Mi(),t=Un(),i=Rn();for(let s of cs){let r=Math.hypot(e-s.c[0],t-s.c[1]),a=Math.abs(i-s.c[2])<1.4;s.man&&s.on&&(r>5||!a)&&!km(s.c,5)&&(s.on=!1);let o=s.r+(s.t>0?.25:0),c=s.hold||(s.man?s.on:r<o&&a||km(s.c,o)),l=Math.max(0,Math.min(1,s.t+(c?1:-1)*n/(s.k==="swing"?.55:.6)));if(l===s.t)continue;s.t=l;let u=tT(l);s.k==="swing"?s.o.rotation.y=s.a*jo*u:s.o.position.set(s.d[0]*u,0,-s.d[1]*u)}}function lg(n,e=.34){let t=Rn(),i=Mi(),s=Un();if(t>=n[5]-.001&&t>n[5]+.03||t+xg<=n[2])return;let r=Math.max(n[0],Math.min(i,n[3])),a=Math.max(n[1],Math.min(s,n[4])),o=i-r,c=s-a,l=Math.hypot(o,c);if(!(l>=Fn)){if(t>=n[5]-e){l<Fn*.8&&ut.y<=0&&(eT(n[5]-t),Mn=!0);return}if(l>1e-5){let u=(Fn-l)/l;Ve.translate(new L(o*u,0,-c*u))}else{let u=[[i-n[0],-1,0],[n[3]-i,1,0],[s-n[1],0,-1],[n[4]-s,0,1]].sort((f,h)=>f[0]-h[0])[0];Ve.translate(new L(u[1]*(u[0]+Fn),0,-u[2]*(u[0]+Fn)))}}}function AD(){let n=Le.z,e=n+2.3;return[[At-1.2,14.6,n-.4,At+1.2,17.09,n+.012],[At-1.25,14.7,n,At-1.16,17.1,e],[At+1.16,14.7,n,At+1.25,17.1,e],[At-1.2,17.04,n,At+1.2,17.14,e],[At-1.2,14.7,n,At-.55,14.81,e],[At+.55,14.7,n,At+1.2,14.81,e]]}var VE=4.05,Cl=0,Sl=0,El=0,vi=null,Vh=0,c_=0,ug=0,qh={splash:0,land:0,jump:0,steps:0};function yg(){Dr()?Po():Cl=.14}function rT(n,e,t,i){jh(n),dg(n);let s=vi!==null?.5:1,r=(i?6.2:3.1)*s,a=Math.sin(oi),o=Math.cos(oi),c=(e*o-t*a)*r,l=(-e*a-t*o)*r,u=!Mn&&Sl<=0,f=1-Math.exp(-(u?2.5:12)*n);ut.x+=(c-ut.x)*f,ut.z+=(l-ut.z)*f,Sl=Mn?.1:Sl-n,Cl-=n,Cl>0&&Sl>0?(ut.y=VE,Cl=Sl=0,Mn=!1,qh.jump++,rx(vi!==null)):ut.y=Mn?-1.5:ut.y-14*n,vi!==null&&ut.y<-1&&(ut.y+=(-1-ut.y)*(1-Math.exp(-9*n))),ut.y<0&&!Mn&&(El=-ut.y);let h=Ve.start.x,d=Ve.start.z,p=Mn;if(Ve.translate(new L(ut.x*n,ut.y*n,ut.z*n)),Mn=!1,Math.abs(Mi()-At)<2.2&&Un()>13.8&&Un()<17.6){for(let v of AD())lg(v);for(let v of of)lg(v.box,0);for(let v of af)for(let S of v)lg(S.box,0)}for(let v of cs)v.t<.35&&Math.abs(v.c[0]-Mi())<2.5&&Math.abs(v.c[1]-Un())<2.5&&lg(v.b,0);for(let v=0;v<3;v++){let S=Go.capsuleIntersect(Ve);if(!S||S.depth<1e-6)break;if(S.normal.y>.45)ut.y<=.5&&(Mn=!0),Ve.translate(new L(0,S.depth/S.normal.y,0));else{Ve.translate(S.normal.clone().multiplyScalar(S.depth));let _=ut.dot(S.normal);_<0&&ut.addScaledVector(S.normal,-_)}}{let v=Kt?.block(Ve.start.x,Rn(),Ve.start.z,Fn);v&&Ve.translate(new L(v[0],0,v[1]))}Mn&&!p&&El>2.2&&(ug-=Math.min(.9,El*.13),vi===null&&(qh.land++,ax(Math.min(1,El/6)))),Mn&&(El=0);let x=Rn()<.1?xo(Ve.start.x,Ve.start.z):null,m=x!==null&&Rn()<x-.02?x:null,g=Math.hypot(ut.x,ut.z);if(m!==null&&vi===null){let v=Math.max(1.1,Math.max(-ut.y,El)+g*.25);qh.splash++,sm(Ve.start.x,x,Ve.start.z,v,ut.x,ut.z),kp(Math.min(1,v/5))}vi=m,vi!==null?(Mn&&Mx(n,Ve.start.x,vi,Ve.start.z,ut.x,ut.z)&&(qh.steps++,Op(Math.min(1,g/2.4))),Vh=Mn&&Math.hypot(e,t)>.5&&Math.hypot(Ve.start.x-h,Ve.start.z-d)<r*n*.35?Vh+n:0,Vh>.22&&(Vh=0,ut.y=VE,Mn=!1,Sl=0)):Vh=0,ug+=(-c_*170-ug*20)*n,c_+=ug*n,Ve.start.y<-20&&vg(jr)}var Vo=[[],[],[],[]],p_=[],gg="",aT=-3.5,oT=n=>n<-1.2;function cT(n){return oT(n)?4:n<4.6?0:n<8?1:n<11.2?2:3}function m_(n,e,t){let i=t<-.7&&e<34;for(let c of p_)c.visible=i||t<4&&(e>19||Math.abs(n-At)<3.2&&e>9);let s=!i&&(e<4.2&&t<4||n<-7||n>46||e>20.5||e<-3.5),r=n>19.3&&n<25.4&&e>11.4&&t>-2.6,a=cT(t),o=s||r?"all":""+a;o!==gg&&(gg=o,Vo.forEach((c,l)=>{for(let u of c)u.visible=o==="all"||l===a}))}function RD(n,e,t){for(let i of cs)i.stall&&(i.o.visible=Math.abs(t-1.6-i.c[2])<1.6&&n>19.4&&n<25.3&&e<9&&n<At==i.c[0]<At)}function g_(n){return oT(n)?"Parking":n<2?"Ground floor":n<4.6?"Upper deck level":n<8.3?"Floor 1":n<11.6?"Floor 2":n<15?"Floor 3":"Roof"}var _g=document.createElement("canvas");_g.width=128;_g.height=64;var Bo=_g.getContext("2d"),b_=new pr(_g);b_.colorSpace=vt;var WE="";function CD(){let n=0,e=9;Ao.forEach((i,s)=>{let r=Math.abs(i-Le.z);r<e&&(e=r,n=s)});let t=(Le.go===null?"":Le.go>Le.at||Ao[Le.go]>Le.z?"\u25B2 ":"\u25BC ")+(n===4?"P":n||"G");t!==WE&&(WE=t,Bo.fillStyle="#0a0a0a",Bo.fillRect(0,0,128,64),Bo.fillStyle="#ff5a3c",Bo.font="bold 46px sans-serif",Bo.textAlign="center",Bo.textBaseline="middle",Bo.fillText(t,64,35),b_.needsUpdate=!0)}var Xr=null,n_=0,qE=0,bg="",l_={t:performance.now()},lT=()=>{if(Nl?.p.k==="door")return Nl.p.d;let n=null,e=1.7;for(let t of cs)if(t.man&&Math.abs(Rn()-t.c[2])<1){let i=Math.hypot(Mi()-t.c[0],Un()-t.c[1])*(t.stall?1.6:1);i<e&&(e=i,n=t)}return n};function PD(){let n=Ts(),e=iT(),t=(dl()||Sh())&&Nl?.p.k!=="door"?null:lT(),i=n?"":Yy(Rn(),Mi(),Un()),s=n||t||i||Sh()?null:Kt?.near(Ve.start.x,Rn(),Ve.start.z),r=Dr()?dl()?"walk":"up":i&&(Gr||!t)?"shop"+i:s?"car"+s.name:n?Le.used||Nl?"":"cab":t?t.lock?"locked":t.on?"":"door":e>=0?"call"+(Le.at===e&&Le.go===null&&Le.door>.5?"open":Le.go===e||Le.q.includes(e)?"wait":""):"";if(r===bg)return;bg=r;let a=wt("#hint");a.hidden=!r,a.textContent=r==="up"||r==="walk"?yi?"Tap here to stand up":r==="up"?"Press E to stand up":"Walk to stand up":r.startsWith("shop")?r.slice(4):s?(yi?"Tap here to ":"Press E to ")+(s.r.s.legs||s.r.s.two?"ride the ":"drive the ")+s.name:r==="cab"?yi?"Tap a button on the steel panel beside the door":"Click a button on the steel panel beside the door":r==="door"?yi?"Tap here to open the door":"Press E or click the door to open it":r==="locked"?"This door is locked":r==="callopen"?"The elevator is here. Walk in.":r==="callwait"?"The elevator is on its way":yi?"Tap here to call the elevator":"Press E to call the elevator"}function Mg(){if(Ts())return Fl(0,0);if(Gr)return ag();if(Nl?.p.k!=="door"&&(Em(0,0)||Rm(0,0)))return;if(Dr())return Po();let n=lT();if(n){sT(n);return}let e=Kt?.near(Ve.start.x,Rn(),Ve.start.z);if(e){dT(e);return}let t=iT();t>=0&&Dl(t)}var XE={};function hg(n){let e={x:0,y:0,run:!1},t=null;try{t=[...navigator.getGamepads?.()||[]].find(d=>d&&d.connected&&d.axes.length>=2)}catch{}if(!t)return e;let i=d=>{let p=Math.abs(d||0);return p<.16?0:Math.sign(d)*(p-.16)/.84},s=d=>!!t.buttons[d]?.pressed,r=d=>{let p=s(d),x=p&&!XE[d];return XE[d]=p,x};if(e.x=i(t.axes[0]),e.y=-i(t.axes[1]),ai())return[0,9].map(r).some(Boolean)&&Yr(),e;if(Li()){let[d,p]=[0,1].map(r);return _v(d,p),e}if(Kt?.busy()&&!ai()){let d=y=>t.buttons[y]?.value??0,[p,x,m,g,v,S]=[0,1,2,3,9,10].map(r),_=i(t.axes[2]),M=i(t.axes[3]);return(_||M)&&Kt.look(_*n*3,M*n*2),v&&La(),{...e,x:i(t.axes[0]),go:d(7),stop:d(6),hand:s(0)||s(5),full:s(2)||s(4),leave:g,cam:r(12)||r(11),reset:r(13),horn:S||x,cross:p,square:m}}if(_n){let d=[0,1,3,12,13,14,15].map(r);return d[1]||d[2]?Wr():d[0]?e_():d[3]||d[5]?_l(-1):(d[4]||d[6])&&_l(1),{x:0,y:0,run:!1}}let a=i(t.axes[2]),o=i(t.axes[3]);(a||o)&&u_(a*Math.abs(a)*n*2.9,o*Math.abs(o)*n*2.1,1),e.run=s(6)||s(7)||s(10);let c=r(0),l=r(1),u=r(2),f=r(3),h=r(9);if(!wt("#in").hidden)(c||h)&&Yr();else{if(h)return La(),e;if(c&&yg(),f)return wl(),e;(l||u)&&(Fl(0,0)||Mg())}return(e.x||e.y)&&Yr(),e}var i_=(n,e)=>{if(er()){let t=Math.min(20,n)-e+(Le.debt??0);for(Le.debt=0;t>0;t-=.05)jh(Math.min(t,.05))}};function jE(n){if(n<.5&&(n_+=n,++qE===50)){if(n_/50>.036&&(Xh>.7||Pl.refl)){let e=document.body.classList;Pl.refl?Pl.refl=!1:e.contains("plain")?(Xh=Math.max(.65,Xh*.82),f_()):e.add("plain")}n_=0,qE=0}}var uT=0;function hT(n){requestAnimationFrame(hT);let e=n??performance.now(),t=Math.max(0,e-l_.t)/1e3,i=uT=Math.min(.1,t);if(l_.t=e,!!Kr){if(pv()||aN(i),ai()&&!er()){hg(i),xl(i),(Tl||Fh())&&(Tl=!1,Qh());return}if(Li()){hg(i),jh(i),i_(t,i),dg(i),xl(i);let s=gv(),r=Zy();r&&Gh(i),Kt?.idle(i),(yv(i)||Tl||r)&&(Tl=!1,Me.updateMatrixWorld(),cg(),Zh()),$u(i,{cam:Me,L:Le,zone:Ht,pos:s,ground:!0,cab:!1,wet:!1,gust:rl(Me.position.x,Me.position.z)});return}if(Kt?.busy()){if(window.T.pause)return;let s=hg(i);jh(i),i_(t,i),dg(i),Kt.tick(i,ai()?{hand:!0}:No()?{}:s),Gh(i),Kt.busy()&&fT(),xl(i),Zh(),$u(i,{cam:Me,L:Le,zone:Ht,pos:window.T.pos(),ground:!1,cab:!1,wet:!1,gust:rl(Me.position.x,Me.position.z)}),jE(t),$r&&JE(t);return}if(Kt?.idle(i),!window.T.pause){let s=hg(i),r=(Nn.KeyD||Nn.ArrowRight?1:0)-(Nn.KeyA||Nn.ArrowLeft?1:0)+Jr.x+s.x,a=(Nn.KeyW||Nn.ArrowUp?1:0)-(Nn.KeyS||Nn.ArrowDown?1:0)+Jr.y+s.y;(ai()||_n||No())&&(r=a=0);let o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let c=Math.max(1,Math.ceil(i/.012));if(Dr())jh(i),dg(i),Dv(i,o>.4);else for(let l=0;l<c;l++)rT(i/c,r,a,Nn.ShiftLeft||Nn.ShiftRight||s.run);i_(t,i);{let l=!ai()&&Mn&&vi===null&&!Ts()&&!_n&&!No();Pv(l),xv(l&&(!Dr()||Am()),Ev()),dl()&&Tv(),Iv()}Gh(i),YD(),PD(),$u(i,{cam:Me,L:Le,zone:Ht,pos:window.T.pos(),ground:Mn,cab:Ts(),wet:vi!==null,gust:rl(Me.position.x,Me.position.z)}),xl(i),jE(t),$r&&JE(t)}Qh()}}function fT(){v_.value=Kt.view===2?1.5:5.4;let[n,e,t]=Kt.where();Ve.start.set(n,t+Fn+.02,-e),Ve.end.set(n,t+xg-Fn+.02,-e),ut.set(0,0,0),oi=Kt.yaw(),Es=0,Mn=!0,vi=null}function dT(n){if(og())return Oo(`Finish your ${si[og()].name} first`);if(Kt.enter(n)){cf(),wt("#hint").hidden=!0,bg="-";for(let e of M_)e.visible=!1}}function ID([n,e,t],i){v_.value=0,vg([n,-t,e,i/jo,-6]),Me.fov=innerWidth<innerHeight?84:72,Me.updateProjectionMatrix(),Xr=null,bg="-",Mn=!0,cf()}var LD=(n,e)=>[...cs.filter(t=>t.t<.6&&Math.abs(t.c[0]-n)<6&&Math.abs(t.c[1]+e)<6).map(t=>[t.b[0],-t.b[4],t.b[2],t.b[3],-t.b[1],t.b[5]]),...Math.abs(n-At)<6&&e<-9&&e>-20?[[At-1.2,-14.8,-4,At+1.2,-14.45,16]]:[]];async function DD(){let[n,e]=await Promise.all([Nt("drive"),Nt("rides").then(Er)]),t=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),i=await import(t).finally(()=>URL.revokeObjectURL(t)),s=[];$e.traverse(c=>{let l=/(o_soil|o_hearth|o_turf|lawn|o_gravel)/.exec(c.material?.name||""),u=/^0_Yard/.test(c.name);(l||u)&&c.isMesh&&!c.isInstancedMesh&&s.push([c,l?{o_soil:1,o_hearth:1,o_gravel:3}[l[1]]??2:0,u])}),s.sort((c,l)=>c[2]-l[2]||c[1]-l[1]);let r=(c,l,u,f,h,d)=>{let p=new ro(new L(c,l+Fn+.06,u),new L(c,l+xg-Fn,u),Fn),x=Go.capsuleIntersect(p);return(!x||x.depth<.03||x.normal.y>.7)&&!Go.blocked(new L(f,h+1,d),new L(c,l+1,u))},a=new ct,o=await i.open({net:Kv,X:{BufferAttribute:Qe,BufferGeometry:dt,CanvasTexture:pr,Color:me,Group:ct,Matrix4:Ie,Mesh:et,MeshBasicMaterial:on,MeshStandardMaterial:Ln,PlaneGeometry:li,Points:Ji,Quaternion:an,ShaderMaterial:yt,Vector2:ve,Vector3:L,SRGBColorSpace:vt,AdditiveBlending:to},bytes:e,clip:c=>Nt("audio/"+c),sound:nl,sc:a,cam:Me,R:it,solid:Go,soft:s,keys:Nn,mv:Jr,free:r,out:ID,floor:aT,water:xo,boxes:LD,zone:()=>Ht,dark:()=>mt.lamps>.5,air:()=>.12+.88*mt.sun,deep:()=>!!p_[0]?.visible,calm_:matchMedia("(prefers-reduced-motion: reduce)").matches,told:(c,l)=>Kh(c,l,c+l.vehicle),splash:(c,l,u,f,h)=>{let d=xo(c,l);d!==null&&(sm(c,d,l,u,f,h),kp(Math.min(1,u/6)))}});await E_(),await Ul(a),$e.add(a),Kt=o,Sg(["park"])}var{watch:wg,watchError:Wo}=window,KE=new Set,Kh=(n,e,t=n)=>{KE.has(t)||(KE.add(t),wg(n,e))},fg=0,YE=0,ND=()=>{try{let n=it.getContext(),e=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"unknown"}};function JE(n){if(Le.go!==null&&Ts())Kh("elevator_ridden");else{let t=g_(Rn());Kh("level_reached",{level:t},t)}vi!==null&&Kh("pool_entered"),n<.5&&fg<30&&(fg+=n,YE++,fg>=30&&wg("frame_rate",{fps:Math.round(YE/fg),sharpness:Xh,reflections:Pl.refl}))}it.domElement.addEventListener("webglcontextlost",()=>wg("graphics_lost"));var Pl={refl:!0},Nl=null,x_=[["cab",22.35,15.7,1.5,(n,e,t)=>nT()],["park",21,8.6,-1.8,(n,e,t)=>t<-.35&&e<20.6],["tunnel",16,27,-1.8,(n,e,t)=>t<-.2&&e>=20.6&&e<33],["out",28.6,-34,2.6,(n,e,t)=>e<4.2&&t<4.6||n<-7||n>46||e>20.6],["hall",21.5,8.9,1.9,(n,e,t)=>t<4.6&&n>14.7&&n<30.2&&e<11.2],["lobby",22.3,12.6,1.5,(n,e,t)=>t<4.6&&n>19.4&&n<25.3],["cantine",4,9.6,1.9,(n,e,t)=>t<4.6&&n<=14.7&&!(t>2.4&&e>12.7)],["deck",0,16.2,4.4,(n,e,t)=>t<4.6&&n<=14.7],["nurse",38,8.5,1.9,(n,e,t)=>t<4.6],...[5.3,8.55,11.8].flatMap((n,e)=>[["w"+e,20.4,1.4,n+1.7,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<4.5],["l"+e,22.35,7.6,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<12],["s"+e,22.35,13.2,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3],["a"+e,e<2?9:8,e<2?5.6:14.6,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5&&!(e===2&&i<12.4)],["c"+e,9,8.8,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5],["b"+e,35.5,e<2?10.6:12.4,n+1.7,(t,i,s)=>s<n+2.4]]),["s3",22.35,13.2,16.6,(n,e,t)=>n>19.4&&n<25.3&&e>11.85&&t<17.8],["roof",22,-20,20,()=>!0]],Bi={},pT=new Vc(it),Ht="",s_=1.5,FD={park:1.35,tunnel:1.25,out:.85,b2:.85,s3:1.3},qo=new $a("#fff","#bdb6aa",1.3);qo.visible=!1;$e.add(qo);function mT(n){let e=n[0],t=$e.fog,i=t.near,s=t.far,r=$e.environment,a=$e.userData.sky.material.color,o=e==="out"||e==="roof",c=mt.sun;Cp(!0),vx(),t.near=1e7,t.far=2e7,$e.environment=null,qo.visible=!0,qo.intensity=o?0:e[0]==="w"?2.3:1.3,o&&a.setRGB(1,1-.18*c,1-.37*c),Ss&&(Ss.visible=!1),qn.on.value=0,Vo.forEach((l,u)=>{for(let f of l)f.visible=o||u===cT(n[3]-1.6)}),$h(it.shadowMap.needsUpdate?"all":"far"),Bi[e]=pT.fromScene($e,0,.1,800,{size:256,position:new L(n[1],n[3]+(e==="cab"?Le.z:0),-n[2])}).texture,qo.visible=!1,Cp(!1),a.set("#fff"),t.near=i,t.far=s,$e.environment=r,gg="x"}function UD(){let n=Me.position.x,e=-Me.position.z,t=Me.position.y,i=x_.find(r=>r[4](n,e,t)),s=FD[i[0]]??(i[0]==="roof"?.85:/^s\d/.test(i[0])?2.5:1.5);{let r=i[0]==="out"||i[0]==="roof"?s*(e>-2.4&&t<4.6&&n>-2&&n<44&&e<4.3?1+(mt.open-1)*.12:mt.open):i[0]==="tunnel"?s*(1+mt.open)/2:s;s_+=(r-s_)*(T.pause?1:.05)}it.toneMappingExposure=s_,Ap(ri,i[0]==="out"||i[0]==="roof"||i[0]==="tunnel"?8:5.5),$e.environmentIntensity=i[0]==="out"||i[0]==="roof"?1-.65*(1-mt.sun)*Math.min(1,Math.max(0,-mt.e/11)):1,i[0]!==Ht&&(Ht=i[0],Bi[Ht]||mT(i),$e.environment=Bi[Ht])}var qn={on:{value:0},tex:{value:null},mat:{value:new Ie},y:{value:0}},zo=new Vt(512,512,{type:cn,generateMipmaps:!0,minFilter:$i});qn.tex.value=zo.texture;var gT=new Ki(new Uint8Array([0,0,0,255]),1,1);gT.needsUpdate=!0;var ln=new $t,Wh=new In,qr=new We,$E=new We,Zk=new L,kD=[aT,0,2.75,5.3,8.55,11.8],r_=null,OD=()=>r_?.n===Vo.flat().length?r_.A:(r_={A:[...Vo.flat(),...cs.map(n=>n.o),...af.flat().map(n=>n.o),...of.map(n=>n.o),...Ho],n:Vo.flat().length}).A,bT=[];function BD(){qn.on.value=0;let n=Ht==="out"||Ht==="roof";if(!Pl.refl||Ht[0]==="s"||!Kr)return;let e=-9;if(n){xT(Me);let l=1e9;for(let u of bT){let f=u.b.distanceToPoint(Me.position);f<l&&Me.position.y>u.y+.1&&y_.intersectsBox(u.b)&&(l=f,e=u.y-.004)}if(l===1e9)return}else for(let l of kD)Me.position.y>l+.4&&(e=l);if(e<-8)return;let t=Math.min(1024,it.domElement.width>>1),i=Math.min(1024,it.domElement.height>>1);(zo.width!==t||zo.height!==i)&&zo.setSize(t,i),e+=.004,ln.copy(Me),ln.matrixAutoUpdate=!1;let s=new Ie().set(1,0,0,0,0,-1,0,2*e,0,0,1,0,0,0,0,1);Me.updateMatrixWorld();let r=new Ie().makeScale(1,-1,1);ln.matrixWorld.multiplyMatrices(s,Me.matrixWorld).multiply(r),ln.matrixWorldInverse.copy(ln.matrixWorld).invert(),ln.matrixWorld.decompose(ln.position,ln.quaternion,ln.scale),ln.matrix.copy(ln.matrixWorld),ln.matrixWorldAutoUpdate=!1,ln.projectionMatrix.copy(Me.projectionMatrix),qn.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Me.projectionMatrix).multiply(new Ie().copy(ln.matrixWorldInverse)),qn.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Me.projectionMatrix).multiply(ln.matrixWorldInverse),Wh.setComponents(0,1,0,-e).applyMatrix4(ln.matrixWorldInverse),qr.set(Wh.normal.x,Wh.normal.y,Wh.normal.z,Wh.constant);let a=ln.projectionMatrix.elements;$E.set((Math.sign(qr.x)+a[8])/a[0],(Math.sign(qr.y)+a[9])/a[5],-1,(1+a[10])/a[14]),qr.multiplyScalar(2/qr.dot($E)),a[2]=qr.x,a[6]=qr.y,a[10]=qr.z+1-.003,a[14]=qr.w,ln.projectionMatrixInverse.copy(ln.projectionMatrix).invert();let o=Ss&&Ss.visible;Ss&&(Ss.visible=!1),qn.tex.value=gT;let c=n?OD().filter(l=>l.visible):[];for(let l of c)l.visible=!1;$h("mirror"),it.setRenderTarget(zo),it.clear(),it.render($e,ln),it.setRenderTarget(null);for(let l of c)l.visible=!0;qn.tex.value=zo.texture,Ss&&(Ss.visible=o),qn.y.value=e,qn.on.value=1}Ex(it,$e,Me);yx(qn);var zD=n=>{n.roughness=1,n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=.08; reflectedLight.directSpecular*=.2; reflectedLight.indirectDiffuse*=vec3(1.75,1.55,1.3);`)},n.customProgramCacheKey=()=>"matte"},v_={value:0};function HD(n){n.onBeforeCompile=e=>{e.uniforms.uNear=v_,e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Ge.normal_fragment_begin.replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
   {vec3 L=directionalLights[0].direction; float b=pow(clamp(dot(-geometryViewDir,L)*.5+.5,0.,1.),3.); float sh=clamp(length(reflectedLight.directDiffuse)*2.,.35,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*directionalLights[0].color*(.03+.13*b)*sh*vColorK; reflectedLight.directDiffuse*=.5; reflectedLight.indirectDiffuse*=vec3(1.3,1.25,1.05); reflectedLight.indirectSpecular*=.06*vColorK; reflectedLight.directSpecular*=.12; }
   #endif`).replace("void main() {",`uniform float uNear;
void main() {
 if(uNear>0.&&length(vViewPosition)<uNear*(.7+.3*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.0058))))))discard;
 float vColorK=1.;
 #ifdef USE_COLOR
 vColorK=vColor.r;
 #endif
`)},n.customProgramCacheKey=()=>"leaf"}var GD=Ge.lights_fragment_begin.replace("NUM_DIR_LIGHTS > 0","0 > 0").replace("NUM_HEMI_LIGHTS > 0","0 > 0").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_HEMI_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"");function VD(n,e,t,i){n=n.clone(),n.lightMap=da("light:"+e),n.lightMapIntensity=t[0]*Math.PI;let s=e==="park"?Pt.park:/^[0-3]$/.test(e)?Pt.inside:Pt.outside,r=da("night:"+e),a=new L(...t[1]).multiplyScalar(Math.PI),o=n.name==="o_rusth"&&e==="site"?[Pp,Pp.code]:/^img:o_win/.test(n.name)?[oo,oo.strip]:n.name==="o_pane"?[oo,oo.pane]:null;return n.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`);let l=Ge.lights_fragment_maps.replace("irradiance += getIBLIrradiance( geometryNormal );","if(uDay.r>0.)irradiance+=uDay*getIBLIrradiance(geometryNormal);").replace("lightMapTexel.rgb * lightMapIntensity;","vec3(0.); if(uDay.r>0.)lightMapIrradiance=lightMapTexel.rgb*lightMapIntensity*uDay; if(uDay.r<1.){vec3 n=texture2D(uNight,vLightMapUv).rgb*uRange; lightMapIrradiance+=n.r*uWarm+n.g*uWhite+n.b*uAir;}");l+=`
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance*=smoothstep(0.,.55,dot(lightMapIrradiance,vec3(.33))*uGain);
  ${i?`if(uOn>.5&&abs(vW.y-uY)<.03){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w+(normal.xy-nonPerturbedNormal.xy)*.05; float d=length(vW-cameraPosition), l=1.2+${i.toFixed(2)}*3.; vec3 c=textureLod(uR,u,l).rgb*.4; float e=.0035*(1.+${i.toFixed(2)}*6.); c+=.15*(textureLod(uR,u+vec2(e,0.),l).rgb+textureLod(uR,u-vec2(e,0.),l).rgb+textureLod(uR,u+vec2(0.,e*1.6),l).rgb+textureLod(uR,u-vec2(0.,e*1.6),l).rgb); radiance=min(c,vec3(6.));}`:""}
#endif`,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uOn,uY,uGain; uniform mat4 uM; uniform sampler2D uR,uNight; uniform vec3 uDay,uWarm,uWhite,uAir,uRange;
`+(o?o[0].head:"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(o?o[1]:"")).replace("#include <lights_fragment_begin>",GD).replace("#include <lights_fragment_maps>",l),Object.assign(c.uniforms,{uOn:qn.on,uY:qn.y,uM:qn.mat,uR:qn.tex,uNight:{value:r},uRange:{value:a},uDay:s.day,uWarm:s.warm,uWhite:s.white,uAir:s.air,uGain:Pt.gain},o?.[0].uniforms)},n.customProgramCacheKey=()=>"b"+(i||0)+(o?o[1].length:""),n}var WD={p_floor:.34,floor:.25,floorB:.3,tile:.45,terrazzo:.22,tealfl:.25,yline:.25,navyline:.25,yellow:0,black:0},qD={palm:[4.5,48,24,6],tree:[2,34,40,2.4],o_tree:[3.6,42,34,6],o_weep:[3.6,42,20,6],hbush:[.4,16,120,1.4],hrose:[.3,16,80,1.2],hgrass:[.4,14,120,1.4]},Yh=[],y_=new Us,XD=new Ie,a_=new Dt,jD=.7,KD=13,xT=n=>y_.setFromProjectionMatrix(XD.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse.copy(n.matrixWorld).invert()));function $h(n,e=Me){xT(e);let t=e.position,i=n==="mirror",s=e.isPerspectiveCamera?it.domElement.height*e.projectionMatrix.elements[5]/(i?4:2):1e6;i&&(n=!1);for(let r of Yh){let a=r.now;a[0]=a[1]=a[2]=0;for(let o=0;o<r.m.length;o++){if(!r.on[o].visible)continue;let c=r.p[o],l;if(n)l=n==="far"&&r.tier[2]?2:r.tier[1]?1:0;else{if(a_.center.set(c[0],c[1],c[2]),a_.radius=c[3],!y_.intersectsSphere(a_))continue;let f=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),h=c[3]*s/Math.max(f,.01);if(c[4]&&h<jD)continue;l=r.tier[2]&&h<KD?2:r.tier[1]&&(i||f>=r.d||a[0]>=r.cap)?1:0}let u=r.want[l];u[a[l]]!==o&&(u[a[l]]=o,r.dirty[l]=Math.min(r.dirty[l],a[l])),a[l]++}for(let o=0;o<3;o++){let c=r.tier[o];if(!c)continue;let l=r.dirty[o],u=a[o];for(let f of c)f.visible=u>0,f.count=u;if(l<u){for(let f of c)for(let[h,d,p]of[[f.instanceMatrix,r.m,16],[f.instanceColor,r.c,3]])if(h){for(let x=l;x<u;x++)d[r.want[o][x]].toArray(h.array,x*p);h.addUpdateRange(l*p,(u-l)*p),h.needsUpdate=!0}}r.dirty[o]=1e9}}}var Ss=null;function Zh(){if(Fh())return Cy(it,uT);Me.updateMatrixWorld(),$e.userData.sky.position.copy(Me.position),RD(Me.position.x,-Me.position.z,Me.position.y),Kr&&UD(),m_(Me.position.x,-Me.position.z,Me.position.y-1.6),Kr&&(Wb(performance.now()/1e3%7200,FT),Ix(),Ax(performance.now()/1e3,Ve.start.x,Rn(),Ve.start.z),Ss&&(Ss.visible=Math.abs(Me.position.x-At)<4&&Me.position.z>-17.1&&Me.position.z<-9&&Math.abs(Me.position.y-Le.z-1.6)<1.4&&Le.door>0||nT()),BD(),$h()),CD(),it.render($e,Me),Kr&&(Lx(Mi(),Un(),Rn(),oi),zx(Mi(),Un(),oi))}function Qh(){let n=Ve.end.y+Fn-.1;Xr=Xr===null||Math.abs(Xr-n)>.6||Le.go!==null&&Ts()?n:Xr+(n-Xr)*.35,Dr()?(Nv(Me.position),Xr=null):Me.position.set(Ve.start.x,Xr+Math.max(-.22,Math.min(.05,c_)),Ve.start.z),Me.rotation.set(Es,oi,0),Me.updateMatrixWorld(),cg(),Zh()}var $r=!1,Tl=!1,Jh=!1,ai=()=>$r&&!wt("#in").hidden,Yr=()=>{Kr&&!wt("#in").hidden&&(wt("#in").hidden=!0,Kh("walk_started",{touch:yi}),$r||Km(),$r=!0,My(),document.body.classList.add("walking"),document.activeElement?.blur?.(),Zu(!1),ry())},vT=()=>{for(let n in Nn)Nn[n]=!1;for(let n in Ko)delete Ko[n];tf=null,Jr.x=Jr.y=0,w_.style.transform="",ut.set(0,0,0)},cf=()=>{rs(!1),Aa(!1),vT()},La=()=>{!$r||ai()||Li()||(Wr(),cf(),document.body.classList.remove("walking"),wy(),wt("#in").hidden=!1,wt("#go").focus({preventScroll:!0}),Zu(!er()),document.pointerLockElement&&document.exitPointerLock())};addEventListener("resize",()=>Tl=!0);var u_=(n,e,t)=>{if(Kt?.busy())return Kt.look(n*t,e*t);oi-=n*t,Es=Math.max(-1.45,Math.min(1.45,Es-e*t))};addEventListener("keydown",n=>{if(Qy(n)||my(n))return;if(n.target.tagName==="INPUT"){n.key==="Enter"?wt("#go").click():n.key==="Escape"&&(wt("#in").hidden&&rs(),n.target.blur());return}if(n.code==="Space"&&n.target.tagName==="BUTTON"&&!wt("#in").hidden||(Nn[n.code]=!0,/Arrow|Space/.test(n.code)&&n.preventDefault(),n.repeat||!Kr))return;if(n.code==="Escape"){Ph()||La();return}if(!ai()&&Kt?.busy()&&Kt.key(n.code)||ai()&&/^(KeyE|KeyG|KeyP|Digit|Numpad)/.test(n.code))return;n.code==="Space"&&(wt("#in").hidden?yg():pg()),!wt("#in").hidden&&/^(Key[WASD]|Arrow)/.test(n.code)&&pg(),n.code==="KeyE"&&Mg(),n.code==="KeyI"&&wl(),n.code==="KeyC"&&!n.ctrlKey&&!n.metaKey&&!Li()&&document.body.classList.contains("online")&&(Fh()?pg():(La(),nr("look")));let e=/^(?:Digit|Numpad)([0-3])$/.exec(n.code);e&&Ts()&&(Le.used=!0,Dl(+e[1])),/^Key[GP]$/.test(n.code)&&Ts()&&(Le.used=!0,Dl(n.code==="KeyP"?4:0))});addEventListener("keyup",n=>Nn[n.code]=!1);addEventListener("blur",()=>{for(let n in Nn)Nn[n]=!1});var _i=it.domElement,Ko={},yi=matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",yi);var Il=new _r,Ll=[];function __(n,e){Il.setFromCamera(new ve(n,e),Me),Il.far=2.6;let t=Il.intersectObjects(Ll.map(r=>r.o),!0)[0];if(!t)return null;let i=null,s=t.object;for(;s&&!i;)i=Ll.find(r=>r.o===s),s=s.parent;return{p:i,f:i.k==="panel"?_T[Math.max(0,Math.min(4,Math.floor((Le.z+1.86-t.point.y)/.216)))]:0}}var yT=(n,e)=>(Il.setFromCamera(new ve(n,e),Me),jy(Il.ray.origin,Il.ray.direction,Rn())),_T=[3,2,1,0,4];function Fl(n,e){if(Kt?.busy())return!1;let t=__(n,e);return t?(t.p.k==="call"?Dl(t.p.fl):t.p.k==="door"?sT(t.p.d):(Le.used=!0,Dl(t.f)),!0):ag(yT(n,e))||Em(n,e)||Rm(n,e)}var M_=[];function YD(){let n=yi?null:__(document.pointerLockElement===_i?0:Al[0],document.pointerLockElement===_i?0:Al[1]);Nl=n;let e=yi||document.pointerLockElement===_i||!MT;Ky(n||_n?null:yT(e?0:Al[0],e?0:Al[1])),wt("#x").classList.toggle("on",!!n||!!Gr||dl()||Sh()),M_.forEach((t,i)=>{let s=Le.go===i||Le.q.includes(i)||Le.at===i&&Le.go===null&&Le.door>.05,r=n&&n.p.k==="panel"&&n.f===i;t.visible=s||r,t.material.color.set(s?"#ffb020":"#ffffff"),t.position.y=Le.z+1.86-.108-.216*_T.indexOf(i)})}var Al=[0,0],MT=!1;_i.addEventListener("pointerdown",n=>{if(!(Li()||Aa()||qm()||Ph())){if(Yr(),n.pointerType!=="mouse")try{_i.setPointerCapture(n.pointerId)}catch{}Ko[n.pointerId]=[n.clientX,n.clientY,n.clientX,n.clientY],n.pointerType==="mouse"&&(document.pointerLockElement===_i?Fl(0,0):Fl(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2)||kl())}});_i.addEventListener("pointermove",n=>{if(MT=n.pointerType==="mouse",Al[0]=n.clientX/innerWidth*2-1,Al[1]=1-n.clientY/innerHeight*2,Li())return;if(document.pointerLockElement===_i)return Jh&&u_(n.movementX,n.movementY,.0022);let e=Ko[n.pointerId];e&&(u_(n.clientX-e[0],n.clientY-e[1],.0045),e[0]=n.clientX,e[1]=n.clientY)});_i.addEventListener("pointerup",n=>{let e=Ko[n.pointerId];e&&n.pointerType!=="mouse"&&Math.hypot(n.clientX-e[2],n.clientY-e[3])<8&&Fl(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),delete Ko[n.pointerId]});_i.addEventListener("pointercancel",n=>delete Ko[n.pointerId]);var ef=wt("#st"),w_=wt("#nb"),tf=null,wT=n=>{let e=ef.getBoundingClientRect(),t=(n.clientX-e.left-e.width/2)/(e.width/2),i=(n.clientY-e.top-e.height/2)/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),Jr.x=t,Jr.y=-i,w_.style.transform=`translate(${t*32}px,${i*32}px)`};ef.addEventListener("pointerdown",n=>{Yr(),tf=n.pointerId,ef.setPointerCapture(tf),wT(n)});ef.addEventListener("pointermove",n=>{n.pointerId===tf&&wT(n)});for(let n of["pointerup","pointercancel"])ef.addEventListener(n,()=>{tf=null,Jr.x=Jr.y=0,w_.style.transform=""});wt("#hint").onclick=()=>Dr()?Po():Mg();var JD={open(){return!Kr||Li()||Kt?.busy()?!1:(Yr(),cf(),Jh=!1,document.pointerLockElement&&document.exitPointerLock(),!0)},close(){S_&&kl()}},nf=wt("#jump");nf.addEventListener("pointerdown",n=>{n.preventDefault(),Yr(),yg(),nf.classList.add("on")});for(let n of["pointerup","pointercancel","pointerleave"])nf.addEventListener(n,()=>nf.classList.remove("on"));nf.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===_i;if(n&&!ET()){Xo=++AT,Jh=!0,document.exitPointerLock();return}if(!n){let e=Xo;Xo=0,Jh&&!e&&La()}Jh=n,n&&(S_=!0)});var S_=!1,ST=0,ET=()=>$r&&!ai()&&!Li()&&!Wm()&&!_n&&!No(),TT=()=>{if(ET()&&document.pointerLockElement!==_i)try{let n=Xo;_i.requestPointerLock()?.then?.(()=>{Xo===n&&(Xo=0)},()=>{})}catch{}},kl=()=>{yi||(ST=6,TT())},pg=()=>{Yr(),kl()};document.addEventListener("pointerlockerror",()=>{ST-- >0&&setTimeout(TT,300)});wt("#go").onclick=()=>{qm()||pg()};wt("#pause").onclick=La;var Xo=0,AT=0,RT=()=>{let n=document.pointerLockElement===_i;return n&&(Xo=++AT,document.exitPointerLock()),n};Sy({walking:()=>$r&&!ai()&&!Li()&&!_n&&!No(),free:RT,lock:kl,rest:La,shows:n=>{Iy(n==="look"),dy(n==="mchat"),Tl=!0}});gy({can:()=>$r&&!ai()&&!Li()&&!_n&&!Wm()&&!yy()&&document.body.classList.contains("online"),stop:vT,free:RT,lock:kl,esc:Ph,send:ey,live:er});Ly(()=>nr("look"));var Rl=window.LOAD,E_=()=>new Promise(n=>{let e=0,t=()=>{e++||n()};requestAnimationFrame(()=>setTimeout(t,0)),setTimeout(t,60)}),Pa=async(n,e)=>{Rl.set(n,e),await E_()},$D=n=>{Rl.fail("The campus did not load. Reload the page, or update your browser."),Wo(n),console.error(n)},T_=n=>new fp().setMeshoptDecoder(sw).parseAsync(n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),""),os=(n,e)=>n.traverse(t=>t.isMesh&&e(t)),ZD=Math.min(8,it.capabilities.getMaxAnisotropy()),ZE=new Set;function A_(n){n.traverse(e=>{if(!e.isMesh||ZE.has(e.material))return;let t=e.material,i=t.userData.pic;if(ZE.add(t),i&&(i.map&&(t.map=da(i.map),t.map.anisotropy=ZD),i.emissive&&(t.emissiveMap=da(i.emissive)),i.normal)){t.normalMap=da(i.normal,!0);let s=i.bump??1;t.normalScale.set(s,-s)}if(t.transparent&&(t.depthWrite=!1,t.map&&(t.polygonOffset=!0,t.polygonOffsetFactor=-2)),t.side=t.transparent?bt:hi,/^(img|leaf)/.test(t.name)&&(t.side=bt),/^(steelD|tealfl|yline|navyline|lgrey|black|lblue|sofab|teal|grey|p_(line|yel|teal|dark))$/.test(t.name)&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4),t.name==="lamp"&&(t.emissiveIntensity=5),t.name==="frost"&&(t.opacity=.2,t.roughness=.12),t.name==="lawn"&&t.color.set("#b9ad8c"),t.name==="glow"&&(t.emissiveIntensity=2.2),t.name.startsWith("img:imac")&&(t.emissiveIntensity=.75),/^(leaf|img:yleaf)/.test(t.name)&&(t.side=bt),/^img:o_win/.test(t.name)&&(t.roughness=.14),/^(img:o_(bark|palm):|bark$|o_(boot|core|white|cream|cream2|sand)$)/.test(t.name)&&zD(t),/^img:(foli|fan|fandry|o_frond|o_leaf|o_shade|o_weep):/.test(t.name)&&(HD(t),t.transparent=!1,t.depthWrite=!0,t.alphaTest=.38,t.alphaToCoverage=!0,t.side=bt,t.roughness=.75),/^img:spray/.test(t.name)&&(t.side=bt,t.depthWrite=!1,t.emissive.set("#fff"),t.emissiveIntensity=.35),t.name==="o_pane"){let{pane:s,house:r,head:a,uniforms:o}=oo;t.onBeforeCompile=c=>{Object.assign(c.uniforms,o),c.fragmentShader=c.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
`+a).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r+s)},t.customProgramCacheKey=()=>"house"}})}var o_=new Map;function CT(n,e){let t=n.userData.atlas;t&&e[t]&&os(n,i=>{if(!i.geometry.attributes.uv1)return;let s=i.material.name,r=t+s;o_.has(r)||o_.set(r,VD(i.material,t,e[t],WD[s])),i.material=o_.get(r)})}function PT(n,e,t){os(e,s=>{let r=s.material.transparent;s.castShadow=!r,s.receiveShadow=!r});let i=/^(\d)_(\w+)\|/.exec(n);i&&i[2]==="Stuff"&&Vo[+i[1]].push(e),/^5_/.test(n)&&p_.push(e),(/\|(o_)?water$/.test(n)||/^(o_)?water$/.test(e.material?.name))&&os(e,s=>{s.material=/o_water/.test(n+s.material.name)?em:Qp;let r=new Zt().setFromObject(s);bT.push({b:r,y:r.max.y}),_x(s,r.max.y)}),CT(e,t)}async function QD(n){let[e]=await Promise.all([Nt("park").then(Er).then(T_),...n.park.filter(R_).map(async t=>{await _p(t,await Nt(t)),sf.add(t)})]);A_(e.scene);for(let t of e.scene.children)PT(t.name,t,n.light);e.scene.updateMatrixWorld(!0),C_(e.scene),await Ul(e.scene),$e.add(e.scene),m_(Me.position.x,-Me.position.z,Me.position.y-1.6),Sg(["park","tunnel"])}var sf=new Set,R_=n=>n.startsWith("night:")?Rp():!n.startsWith("light:")||Hb();async function IT(n){let e=new DataView(n.buffer,n.byteOffset).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(n.subarray(4,4+e)));await Promise.all(Object.entries(t).map(([i,[s,r]])=>sf.has(i)||_p(i,n.subarray(4+e+s,4+e+s+r))))}var h_=null,mg=!1;async function LT(){if(!h_||mg)return;let n=Object.keys(h_.light).flatMap(e=>["light:"+e,"night:"+e]).filter(e=>R_(e)&&!sf.has(e));if(n.length){mg=!0;try{n.some(e=>e[0]==="n")&&await IT(await Nt("dusk")),await Ub(it,n);for(let e of n)sf.add(e);rf.push(()=>{cm(),FT()})}finally{mg=!1}}}setInterval(()=>LT().catch(Wo),2e3);async function eN(){if(window.FILES&&location.protocol==="file:")return Rl.fail("This page needs a server. Run npx wrangler dev and open the address it prints.");let n=Rp()&&Nt("dusk").then(IT).catch(Wo),e=await Nt("core",f=>Rl.set(.6*f,"Bringing in the campus"));await Pa(.62,"Opening the model");let t=await Er(e),i=new DataView(t.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+i))),r=([f,h])=>t.subarray(4+i+f,4+i+f+h),a=s.data;uw(s.files),await Pa(.69,"Reading the walls and rooms");let[o]=await Promise.all([T_(r(s.shell)),...Object.entries(s.small).map(([f,h])=>_p(f,r(h))),n]);await Pa(.79,"Raising the building");let c={};for(let f of o.scene.children)c[f.name]=f;A_(o.scene);let l=c.COLLIDER;l.removeFromParent();let u=new ct;u.add(l),Go.fromGraphNode(u),await Pa(.84,mt.sun?"Letting the daylight in":"Switching on the lamps");for(let f in c){let h=c[f];if(f!=="COLLIDER"){if(f.startsWith("T|")){h.removeFromParent();continue}PT(f,h,s.light)}}for(let f of a.dyn){let h=c[f.n];if(!h)continue;let d={...f,o:h,t:0};if(os(h,p=>{p.castShadow=!1}),f.k==="cab")Ho.push(h);else if(f.k==="cabpanel")Ho.push(h),Ll.push({o:h,k:"panel"});else if(f.k==="mirror"){h.visible=!1;let p=new Gu(new li(2.2,1.22),{textureWidth:1024,textureHeight:568,clipBias:.003,color:15331054});{let m=p.getReflectionCamera(Me).layers;m.enable(bh),m.enable(ll)}p.position.set(At,1.61,-17.035);let x=new ct;x.add(p),$e.add(x),Ss=p,Ho.push(x)}else f.k==="cabind"||f.k==="ind"?(f.k==="cabind"&&Ho.push(h),os(h,p=>{p.material=new on({map:b_,side:bt,toneMapped:!1});let x=p.geometry.attributes.uv;for(let m=0;m<x.count;m++)x.setY(m,1-x.getY(m))})):f.k==="cabdoor"?of.push(d):f.k==="call"?Ll.push({o:h,k:"call",fl:f.fl}):f.g?af[+f.g.slice(4)].push(d):(cs.push(d),f.man&&Ll.push({o:h,k:"door",d}))}for(let[f,h,d]of[["tree",2.3,1.35],["palm",6.3,1.7],["o_tree",4.4,2.9],["o_weep",4.2,2.8],["o_orch",1.8,1.3],["o_shrub",.1,.75],["o_hedge",.3,.9],["o_bush",.2,.85],["o_bushf",.2,.8],["o_bushg",.5,1.05],["o_thuja",.4,.5]].flatMap(p=>[p,[p[0]+"~lo",p[1],p[2]]]).filter(p=>c["T|"+p[0]]))os(c["T|"+f],p=>{if(!/^img:(o_|fan)/.test(p.material.name))return;let x=p.geometry,m=x.attributes.position,g=new Float32Array(m.count*3),v=new Float32Array(m.count*3),S=new L;for(let _=0;_<m.count;_++){S.fromBufferAttribute(m,_),S.y-=h;let M=S.length();if(S.normalize(),f.startsWith("palm")&&S.set(S.x*.6,Math.max(S.y,0)+.5,S.z*.6).normalize(),!f.startsWith("palm")){let b=x.attributes.normal,w=b.getX(_)*S.x+b.getY(_)*S.y+b.getZ(_)*S.z<0?-.55:.55;S.set(S.x+b.getX(_)*w,S.y+b.getY(_)*w+.3,S.z+b.getZ(_)*w).normalize()}g.set([S.x,S.y,S.z],_*3);let y=f.startsWith("palm")?.45+.55*Math.min(1,M/1.7):(.42+.58*Math.min(1,Math.max(0,(M/d-.35)/.6)))*(.8+.2*S.y);v.set([y,y,y],_*3)}x.setAttribute("normal",new Qe(g,3)),x.setAttribute("color",new Qe(v,3)),p.material.vertexColors=!0});for(let f of wx)for(let h of[f,f+"~lo"])os(c["T|"+h]??new ct,d=>Sx(d,h));await Pa(.89,"Planting the trees"),$e.add(DT(c,a.inst)),ux(a,cs,wt("#snd")),zy(wt("#wallet")),qy({sc:$e,cam:Me,touch:yi,inst:a.inst,hooks:JD});for(let f=0;f<5;f++){let h=new et(new uu(.073,.084,40),new on({color:"#ffb020",side:bt,toneMapped:!1}));h.position.set(At+.86,0,-14.822),h.rotation.y=Math.PI,h.visible=!1,$e.add(h),M_.push(h)}if(Vb(a.lamps,$e),await Pa(.93,"Filling the pools"),$e.add(o.scene),$e.updateMatrixWorld(!0),C_(o.scene),Tx(),await Pa(.95,"Drawing the first picture"),d_)try{await NT(a,s,f=>Rl.set(.95+.03*f,"Walking over to the student residence"))}catch(f){Wo(f),console.error(f)}await Ul($e),$h("all"),it.shadowMap.needsUpdate=!0,vg(jr),m_(0,-30,0),ty({sc:$e,cam:Me,L:Le,dyn:cs,warm:Ul,up:()=>{Sa(),Po()},me:()=>{let f=mv()??Cm(oi,Es),h=Ht==="out"||Ht==="roof";return f?{...f,ground:!0,wet:!1,cab:!1,open:h}:{x:Mi(),y:Un(),z:Rn(),yaw:oi,pitch:Es,ground:Mn,wet:vi!==null,cab:Ts(),open:h}},place:tN,last:()=>l_.t,change:()=>{ai()&&Zu(!er())},chat:py}),Px({R:it,sc:$e,dots:ay,lod:$h,U:qn,level:g_,day:f=>Xb(()=>{let h=ri.intensity,d=ri.color.clone();Ap(ri,Ht==="out"||Ht==="roof"?8:5.5);try{f()}finally{ri.intensity=h,ri.color.copy(d)}}),sky:$e.userData.sky,canvas:wt("#map"),outside:()=>Ht==="out"||Ht==="roof"||!Ht}),Bx(wt("#way"),{people:()=>er()?[...$v()].filter(f=>f.now):[],reach:om}),Kr=!0,Qh(),await Pa(.99,"Drawing the first picture"),Qh(),await E_(),Rl.done(),wt("#go").disabled=!1,window.T.ready=!0,Ry(),wg("campus_loaded",{seconds:Math.round(performance.now()/100)/10,touch:yi,gpu:ND()}),rN(a,s).catch(f=>{Wo(f),console.error(f)})}function tN(n){let e=Mi(),t=Un();if(!(Math.hypot(e-jr[0],t-jr[1])>1))for(let i=0;i<33;i++){let s=i%11,r=(s+1>>1)*(s%2?1:-1)*1.2,a=Math.floor(i/11)*1.2;if(!n(jr[0]+r,jr[1]-a)){i&&(Ve.start.x+=jr[0]+r-e,Ve.end.x=Ve.start.x,Ve.start.z=Ve.end.z=a-jr[1]);return}}}var C_=n=>{let e=new Set([...cs,...of,...af.flat()].map(t=>t.o).concat(Ho));n.traverse(t=>{!e.has(t)&&t!==n&&(t.matrixAutoUpdate=!1)})},nN=pT.fromScene(new Ns,0,.1,10,{size:256}).texture;async function Ul(n){let e=$e.environment,t=it.toneMapping;$e.environment=null,qo.visible=!0,it.toneMapping=fi,it.setRenderTarget(zo),it.compile(n,Me,$e),$e.environment=e??nN,qo.visible=!1,it.toneMapping=t,it.compile(n,Me,$e),it.setRenderTarget(null);let i=it.compileAsync(n,Me,$e);$e.environment=e,await Promise.race([i,new Promise(s=>setTimeout(s,8e3))])}var iN=[0,1,2,3].map(n=>{let e={visible:!0};return Vo[n].push(e),e}),sN={visible:!0};function DT(n,e){let t=new ct,i={};for(let l of e)n["T|"+l[0]]&&(i[l[0]]??=[]).push(l);let s=new an,r=new L(0,1,0),a=new L(1,1,1),o=new Zt,c=new Dt;for(let l in i){let u=i[l],f=qD[l],h=u.map(_=>new Ie().compose(new L(_[2],_[4],-_[3]),s.setFromAxisAngle(r,_[5]*jo),a.setScalar(_[6]??1))),d=(_,M,y)=>{if(!_)return null;let b=[];return os(_,w=>{if(/^o?_?jet$/.test(l)&&/spray/.test(w.material.name))return;let P=new ja(w.geometry,w.material,M),R=w.material.transparent;P.castShadow=y&&!R&&!/^(o_house|tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(l),P.receiveShadow=!R,P.frustumCulled=P.matrixAutoUpdate=!1,P.instanceMatrix.setUsage(Iu),f&&P.setColorAt(0,a),t.add(P),b.push(P)}),b},p=n["T|"+l+"~lo"],x=p?Math.min(u.length,f?f[2]:70):u.length,m=[d(n["T|"+l],p?x:u.length,!p),d(p,u.length,!0),d(n["T|"+l+"~far"],u.length,!1)];o.makeEmpty(),os(n["T|"+l],_=>{_.geometry.computeBoundingBox(),o.union(_.geometry.boundingBox)}),o.getBoundingSphere(c);let g=/^(o_|tree|palm)/.test(l)?1.25:1,v=/^(o_|tree|palm|jet)/.test(l),S={name:l,tier:m,on:u.map(_=>iN[_[1]]??sN),cap:x,m:h,d:f?f[1]:l==="imac"?4.2:5,now:[0,0,0],dirty:[1e9,1e9,1e9],want:[0,1,2].map(()=>new Int32Array(u.length).fill(-1)),p:h.map((_,M)=>{let y=u[M][6]??1;if(f)return[u[M][2],u[M][4]+f[0]*y+.5,-u[M][3],f[3]];let b=c.center.clone().applyMatrix4(_);return[b.x,b.y,b.z,c.radius*y*g,!v&&u[M][1]<4]}),c:f&&u.map((_,M)=>{let y=M*.618%1,b=M*.755%1;return new me(.84+.3*y,.9+.2*b,.82+.25*y*b)})};Yh.push(S),(l==="jet"||l==="o_jet")&&(l==="jet"?tm(u,"pool",.95,1.9,nm,.1):tm(u,"rill",.35,.25,Math.round(nm*.22),.05))}return t}async function NT(n,e,t){let i=await T_(await Er(await Nt("furn",t))),s={};A_(i.scene);for(let c of i.scene.children)s[c.name]=c;for(let c of["T|snack","T|snackc"])os(s[c],l=>{/^img:items/.test(l.material.name)&&(l.material=l.material.clone(),l.material.emissive.set("#fff"),l.material.emissiveMap=l.material.map,l.material.emissiveIntensity=.85)});let r=new ct;for(let c in s)if(!c.startsWith("T|")){let l=s[c];os(l,u=>{u.castShadow=!1,u.receiveShadow=!u.material.transparent}),CT(l,e.light),l.userData.atlas==="yard"&&os(l,u=>Object.assign(u.material,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8})),r.add(l)}r.updateMatrixWorld(!0),C_(r),await Ul(r),$e.add(r);let a=DT(s,n.inst);for(let c of Yh)for(let l of c.tier)if(l)for(let u of l)u.visible=!1;await Ul(a),$e.add(a),Xy(s),gg="x",Sg();let o=matchMedia("(prefers-reduced-motion: reduce)").matches;Av({cam:Me,lods:Yh,inst:n.inst,solid:Go,popup:wt("#perch"),touch:yi,still:o,taken:Bm,sound:tl,calm:()=>{Cl=0,ut.set(0,0,0)},turn:(c,l)=>{oi=c,Es=l},free:()=>{Cl=0,ut.set(0,0,0),Xr=null}}),bv({cam:Me,lods:Yh,inst:n.inst,model:s["T|imac"],solid:Go,popup:wt("#sit"),touch:yi,calm:cf,still:o,seated:(c,l,u)=>Am()&&Fv()===Co(c,l,u)?Cm(oi,Es):null,taken:(c,l,u)=>{let f=Co(c,l,u);return!!f&&Bm(f)},lock:()=>{S_&&kl()}}),window.T.furnished=!0}async function rN(n,e){let t=QD(e).catch(r=>{Wo(r),console.error(r)});window.T.furnished||await NT(n,e),t.then(DD).catch(r=>{Wo(r),console.error(r)}).finally(()=>window.T.garage=!0);let i=["light:yard","light:home"],s=(d_?[...i,...e.order.filter(r=>!i.includes(r))]:e.order).flatMap(r=>r.startsWith("light:")?[r,r.replace("light","night")]:[r]).filter(R_);await Ub(it,s);for(let r of s)sf.add(r);t.then(()=>h_=e),rf.push(()=>{cm(),Sg()},()=>{window.T.full=!0})}function FT(){for(let n in Bi)n!==Ht&&(Bi[n].dispose(),delete Bi[n]);rf.push(()=>{Bi[Ht]?.dispose(),delete Bi[Ht],Ht=""})}function Sg(n){for(let e in Bi)(!n||n.includes(e))&&(Bi[e].dispose(),delete Bi[e]);(!n||n.includes(Ht))&&(Ht=""),n||(it.shadowMap.needsUpdate=!0)}var rf=[],Ia=0,QE=[0,0,0,0];function aN(n){let e=[Mi(),Un(),oi,Es],t=!ai()&&e.some((r,a)=>Math.abs(r-QE[a])>.002);if(QE=e,Ia=t?Math.min(Ia,0)-n:Math.max(Ia,0)+n,rf.length){(Ia>.4||Ia<-6)&&(Ia=0,rf.shift()());return}if(Ia<.6||!window.T.full||window.T.pause)return;let i=Me.position,s=x_.filter(r=>r[0]!=="cab").map(r=>[Math.hypot(r[1]-i.x,(r[3]-i.y)*2,r[2]+i.z),r]).sort((r,a)=>r[0]-a[0]).slice(0,4).find(([r,a])=>r<30&&!Bi[a[0]]);s&&(Ia=0,mT(s[1]))}var oN=()=>document.readyState==="loading"?new Promise(n=>addEventListener("DOMContentLoaded",n,{once:!0})):Promise.resolve();oN().then(eN).catch($D);window.T={clock:n=>(qb(n),LT()),sky:jb,get turning(){return mg},get drive(){return Kt},getIn:dT,follow:fT,render:Zh,seat:Mv,chair:Pm,sound:ns,lookAt:(n,e,t)=>{let i=Me.position;oi=Math.atan2(-(n-i.x),-(t-i.z)),Es=Math.atan2(e-i.y,Math.hypot(n-i.x,t-i.z))},sc:$e,cam:Me,press:Ll,Q:Pl,U:qn,ZONES:x_,envs:Bi,pick:__,click:Fl,act:Mg,put:vg,step:rT,draw:Qh,jump:yg,ev:qh,nature:Rx,map:Dx,way:Hx,crowd:Hm,chat:by,closet:Dy,menu:Ey,vend:t_,wallet:Qm,wet:()=>vi,level:()=>g_(Rn()),START:jr,L:Le,call:Dl,dyn:cs,R:it,pause:!1,go:Yr,stop:La,paused:ai,aim:(n,e)=>{oi=Math.atan2(-(n-Ve.start.x),e+Ve.start.z)},pos:()=>[Ve.start.x,-Ve.start.z,Ve.start.y-Fn],view:(n,e,t,i,s)=>{Me.position.set(n,t,-e),Me.rotation.set(s*jo,i*jo,0),Zh()}};hT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
