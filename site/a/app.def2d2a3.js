(()=>{var yT=Object.defineProperty;var Di=(n,e)=>{for(var t in e)yT(n,t,{get:e[t],enumerable:!0})};var w_=0,Tg=1,S_=2;var Oa=1,T_=2,fc=3,Qn=0,cn=1,gt=2,Ba=0,dc=1,Wl=2,Eg=3,Ag=4,pc=5;var hr=100,E_=101,A_=102,R_=103,C_=104,ql=200,Kr=201,P_=202,I_=203,Rg=204,Cg=205,L_=206,D_=207,N_=208,F_=209,U_=210,k_=211,O_=212,B_=213,z_=214,gf=0,bf=1,xf=2,Xo=3,vf=4,yf=5,_f=6,Mf=7,Pg=0,H_=1,G_=2,ei=0,Ig=1,Lg=2,Dg=3,Ng=4,Fg=5,Xl=6,Ug=7,fg="attached",V_="detached",kg=300,fr=301,jr=302,Kl=303,jl=304,ms=1e3,Fi=1001,Ko=1002,ut=1003,mc=1004;var Yl=1005;var kt=1006,zf=1007;var Bi=1008;var ti=1009,Og=1010,Bg=1011,gc=1012,Hf=1013,ns=1014,xn=1015,vn=1016,Gf=1017,Vf=1018,za=1020,zg=35902,Hg=35899,Gg=1021,Vg=1022,kn=1023,gs=1026,Es=1027,Wf=1028,qf=1029,Yr=1030,Xf=1031;var Kf=1033,Jl=33776,Zl=33777,$l=33778,Ql=33779,jf=35840,Yf=35841,Jf=35842,Zf=35843,$f=36196,Qf=37492,ed=37496,td=37488,nd=37489,eu=37490,id=37491,sd=37808,rd=37809,ad=37810,od=37811,cd=37812,ld=37813,ud=37814,hd=37815,fd=37816,dd=37817,pd=37818,md=37819,gd=37820,bd=37821,xd=36492,vd=36494,yd=36495,_d=36283,Md=36284,tu=36285,wd=36286;var Ea=2300,Aa=2301,pf=2302,dg=2303,pg=2400,mg=2401,gg=2402,W_=2500;var Wg=0,nu=1,bc=2,q_=3200;var Sd=0,X_=1,dr="",bt="srgb",Vn="srgb-linear",Sl="linear",ht="srgb";var mf=7680;var K_=519,j_=512,Y_=513,J_=514,qg=515,Z_=516,$_=517,Xg=518,Kg=519,jg=35044,iu=35048;var su="300 es",Ui=2e3,jo=2001;function _T(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var MT={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(MT.Float16Array=Float16Array);function wT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q_(){let n=Yo("canvas");return n.style.display="block",n}var Cy={},Jo=null;function Tl(...n){let e="THREE."+n.shift();Jo?Jo("log",e,...n):console.log(e,...n)}function eM(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ce(...n){n=eM(n);let e="THREE."+n.shift();if(Jo)Jo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=eM(n);let e="THREE."+n.shift();if(Jo)Jo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ki(...n){let e=n.join(" ");e in Cy||(Cy[e]=!0,Ce(...n))}function tM(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var nM={[gf]:gf,[xf]:_f,[vf]:vf,[Xo]:yf,[bf]:bf,[_f]:xf,[Mf]:Mf,[yf]:Xo},bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Py=1234567,Ml=Math.PI/180,Ra=180/Math.PI;function As(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function Ve(n,e,t){return Math.max(e,Math.min(t,n))}function Yg(n,e){return(n%e+e)%e}function ST(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function TT(n,e,t){return n!==e?(t-n)/(e-n):0}function wl(n,e,t){return(1-t)*n+t*e}function ET(n,e,t,i){return wl(n,e,1-Math.exp(-t*i))}function AT(n,e=1){return e-Math.abs(Yg(n,e*2)-e)}function RT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function CT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function PT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function IT(n,e){return n+Math.random()*(e-n)}function LT(n){return n*(.5-Math.random())}function DT(n){n!==void 0&&(Py=n);let e=Py+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function NT(n){return n*Ml}function FT(n){return n*Ra}function UT(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function kT(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ru(n){return Math.pow(2,Math.floor(Math.log2(n)))}function OT(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),h=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*f,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*f,o*l);break;case"ZXZ":n.set(c*f,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*d,o*l);break;case"YXY":n.set(c*d,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*d,o*u,o*l);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Td(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Zg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ed={DEG2RAD:Ml,RAD2DEG:Ra,generateUUID:As,clamp:Ve,euclideanModulo:Yg,mapLinear:ST,inverseLerp:TT,lerp:wl,damp:ET,pingpong:AT,smoothstep:RT,smootherstep:CT,randInt:PT,randFloat:IT,randFloatSpread:LT,seededRandom:DT,degToRad:NT,radToDeg:FT,isPowerOfTwo:UT,ceilPowerOfTwo:kT,floorPowerOfTwo:ru,setQuaternionFromProperEuler:OT,normalize:Zg,denormalize:Jg},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==h||l!==d||u!==p){let g=c*h+l*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,c=c*m+h*o,l=l*m+d*o,u=u*m+p*o,f=f*m+x*o}else{c=c*m+h*o,l=l*m+d*o,u=u*m+p*o,f=f*m+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=v,l*=v,u*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-o*d,e[t+2]=l*p+u*d+o*h-c*f,e[t+3]=u*p-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),f=o(r/2),h=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iy.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iy.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*u,this.y=i+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Om.copy(this).projectOnVector(e),this.sub(Om)}reflect(e){return this.sub(Om.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Om=new I,Iy=new nn,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],w=s[2],M=s[5],b=s[8];return r[0]=a*x+o*v+c*w,r[3]=a*g+o*_+c*M,r[6]=a*m+o*y+c*b,r[1]=l*x+u*v+f*w,r[4]=l*g+u*_+f*M,r[7]=l*m+u*y+f*b,r[2]=h*x+d*v+p*w,r[5]=h*g+d*_+p*M,r[8]=h*m+d*y+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,d=l*r-a*c,p=t*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bm.makeScale(e,t)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bm.makeRotation(-e)),this}translate(e,t){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bm=new We,Ly=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dy=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function BT(){let n={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=qo(s.r),s.g=qo(s.g),s.b=qo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dr?Sl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vn]:{primaries:e,whitePoint:i,transfer:Sl,toXYZ:Ly,fromXYZ:Dy,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Ly,fromXYZ:Dy,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),n}var Ze=BT();function nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var To,wf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{To===void 0&&(To=Yo("canvas")),To.width=e.width,To.height=e.height;let s=To.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=To}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=nr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nr(t[i]/255)*255):t[i]=nr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zT=0,Zo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zT++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zm(s[a].image)):r.push(zm(s[a]))}else r=zm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function zm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var HT=0,Hm=new I,Ot=class n extends bs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=kt,a=Bi,o=kn,c=ti,l=n.DEFAULT_ANISOTROPY,u=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HT++}),this.uuid=As(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hm).x}get height(){return this.source.getSize(Hm).y}get depth(){return this.source.getSize(Hm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=kg;Ot.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ve(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,w=(m+1)/2,M=(u+h)/4,b=(f+x)/4,S=(p+g)/4;return _>y&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=b/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=b/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sf=class extends bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Sf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},El=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tf=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ie=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,f,h,d,p,x,g)}set(e,t,i,s,r,a,o,c,l,u,f,h,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Eo.setFromMatrixColumn(e,0).length(),r=1/Eo.setFromMatrixColumn(e,1).length(),a=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(GT,e,VT)}lookAt(e,t,i){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Or.crossVectors(i,di),Or.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Or.crossVectors(i,di)),Or.normalize(),Dh.crossVectors(di,Or),s[0]=Or.x,s[4]=Dh.x,s[8]=di.x,s[1]=Or.y,s[5]=Dh.y,s[9]=di.y,s[2]=Or.z,s[6]=Dh.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],w=i[15],M=s[0],b=s[4],S=s[8],L=s[12],R=s[1],D=s[5],N=s[9],C=s[13],k=s[2],B=s[6],W=s[10],V=s[14],$=s[3],K=s[7],Q=s[11],me=s[15];return r[0]=a*M+o*R+c*k+l*$,r[4]=a*b+o*D+c*B+l*K,r[8]=a*S+o*N+c*W+l*Q,r[12]=a*L+o*C+c*V+l*me,r[1]=u*M+f*R+h*k+d*$,r[5]=u*b+f*D+h*B+d*K,r[9]=u*S+f*N+h*W+d*Q,r[13]=u*L+f*C+h*V+d*me,r[2]=p*M+x*R+g*k+m*$,r[6]=p*b+x*D+g*B+m*K,r[10]=p*S+x*N+g*W+m*Q,r[14]=p*L+x*C+g*V+m*me,r[3]=v*M+_*R+y*k+w*$,r[7]=v*b+_*D+y*B+w*K,r[11]=v*S+_*N+y*W+w*Q,r[15]=v*L+_*C+y*V+w*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],v=c*d-l*h,_=o*d-l*f,y=o*h-c*f,w=a*d-l*u,M=a*h-c*u,b=a*f-o*u;return t*(x*v-g*_+m*y)-i*(p*v-g*w+m*M)+s*(p*_-x*w+m*b)-r*(p*y-x*M+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=t*o-i*a,_=t*c-s*a,y=t*l-r*a,w=i*c-s*o,M=i*l-r*o,b=s*l-r*c,S=u*x-f*p,L=u*g-h*p,R=u*m-d*p,D=f*g-h*x,N=f*m-d*x,C=h*m-d*g,k=v*C-_*N+y*D+w*R-M*L+b*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/k;return e[0]=(o*C-c*N+l*D)*B,e[1]=(s*N-i*C-r*D)*B,e[2]=(x*b-g*M+m*w)*B,e[3]=(h*M-f*b-d*w)*B,e[4]=(c*R-a*C-l*L)*B,e[5]=(t*C-s*R+r*L)*B,e[6]=(g*y-p*b-m*_)*B,e[7]=(u*b-h*y+d*_)*B,e[8]=(a*N-o*R+l*S)*B,e[9]=(i*R-t*N-r*S)*B,e[10]=(p*M-x*y+m*v)*B,e[11]=(f*y-u*M-d*v)*B,e[12]=(o*L-a*D-c*S)*B,e[13]=(t*D-i*L+s*S)*B,e[14]=(x*_-p*w-g*v)*B,e[15]=(u*w-f*_+h*v)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,d=r*u,p=r*f,x=a*u,g=a*f,m=o*f,v=c*l,_=c*u,y=c*f,w=i.x,M=i.y,b=i.z;return s[0]=(1-(x+m))*w,s[1]=(d+y)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+_)*b,s[9]=(g-v)*b,s[10]=(1-(h+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Eo.set(s[0],s[1],s[2]).length(),o=Eo.set(s[4],s[5],s[6]).length(),c=Eo.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ji.copy(this);let l=1/a,u=1/o,f=1/c;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=f,Ji.elements[9]*=f,Ji.elements[10]*=f,t.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Ui,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Ui)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===jo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ui,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Ui)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===jo)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Eo=new I,Ji=new Ie,GT=new I(0,0,0),VT=new I(1,1,1),Or=new I,Dh=new I,di=new I,Ny=new Ie,Fy=new nn,ir=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ny.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ny,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fy.setFromEuler(this),this.setFromQuaternion(Fy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},WT=0,Uy=new I,Ao=new nn,Ys=new Ie,Nh=new I,ll=new I,qT=new I,XT=new nn,ky=new I(1,0,0),Oy=new I(0,1,0),By=new I(0,0,1),zy={type:"added"},KT={type:"removed"},Ro={type:"childadded",child:null},Gm={type:"childremoved",child:null},Vm=!0,Wm=!0,zt=class n extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WT++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new ir,i=new nn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new We}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Vm,this.matrixWorldAutoUpdate=Wm,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ao.setFromAxisAngle(e,t),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(e,t){return Ao.setFromAxisAngle(e,t),this.quaternion.premultiply(Ao),this}rotateX(e){return this.rotateOnAxis(ky,e)}rotateY(e){return this.rotateOnAxis(Oy,e)}rotateZ(e){return this.rotateOnAxis(By,e)}translateOnAxis(e,t){return Uy.copy(e).applyQuaternion(this.quaternion),this.position.add(Uy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ky,e)}translateY(e){return this.translateOnAxis(Oy,e)}translateZ(e){return this.translateOnAxis(By,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ys.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nh.copy(e):Nh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ys.lookAt(ll,Nh,this.up):Ys.lookAt(Nh,ll,this.up),this.quaternion.setFromRotationMatrix(Ys),s&&(Ys.extractRotation(s.matrixWorld),Ao.setFromRotationMatrix(Ys),this.quaternion.premultiply(Ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zy),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(KT),Gm.child=e,this.dispatchEvent(Gm),Gm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ys.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ys.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ys),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zy),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,qT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,XT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wm=e}};zt.DEFAULT_UP=new I(0,1,0);var ct=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jT={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jT)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},iM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},_a={h:0,s:0,l:0};function qm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=Yg(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=qm(a,r,e+1/3),this.g=qm(a,r,e),this.b=qm(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function i(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=iM[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Ze.workingToColorSpace(Un.copy(this),e),Math.round(Ve(Un.r*255,0,255))*65536+Math.round(Ve(Un.g*255,0,255))*256+Math.round(Ve(Un.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=bt){Ze.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(_a),Zi.s===0&&(Zi.h=_a.h),_a.s===0&&(_a.h=Zi.h);let i=wl(Zi.h,_a.h,t),s=wl(Zi.s,_a.s,t),r=wl(Zi.l,_a.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Me;Me.NAMES=iM;var Al=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xs=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$i=new I,Js=new I,Xm=new I,Zs=new I,Co=new I,Po=new I,Hy=new I,Km=new I,jm=new I,Ym=new I,Jm=new Ge,Zm=new Ge,$m=new Ge,vs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$i.subVectors(e,t),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$i.subVectors(s,t),Js.subVectors(i,t),Xm.subVectors(e,t);let a=$i.dot($i),o=$i.dot(Js),c=$i.dot(Xm),l=Js.dot(Js),u=Js.dot(Xm),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Zs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zs.x),c.addScaledVector(a,Zs.y),c.addScaledVector(o,Zs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Jm.setScalar(0),Zm.setScalar(0),$m.setScalar(0),Jm.fromBufferAttribute(e,t),Zm.fromBufferAttribute(e,i),$m.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jm,r.x),a.addScaledVector(Zm,r.y),a.addScaledVector($m,r.z),a}static isFrontFacing(e,t,i,s){return $i.subVectors(i,t),Js.subVectors(e,t),$i.cross(Js).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Js.subVectors(this.a,this.b),$i.cross(Js).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Co.subVectors(s,i),Po.subVectors(r,i),Km.subVectors(e,i);let c=Co.dot(Km),l=Po.dot(Km);if(c<=0&&l<=0)return t.copy(i);jm.subVectors(e,s);let u=Co.dot(jm),f=Po.dot(jm);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Co,a);Ym.subVectors(e,r);let d=Co.dot(Ym),p=Po.dot(Ym);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Po,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Hy.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Hy,o);let m=1/(g+x+h);return a=x*m,o=h*m,t.copy(i).addScaledVector(Co,a).addScaledVector(Po,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fh.copy(i.boundingBox)),Fh.applyMatrix4(e.matrixWorld),this.union(Fh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ul),Uh.subVectors(this.max,ul),Io.subVectors(e.a,ul),Lo.subVectors(e.b,ul),Do.subVectors(e.c,ul),!Qm(YT,Io,Lo,Do,Uh)))return!1;Br.subVectors(Lo,Io),zr.subVectors(Do,Lo),Ma.subVectors(Io,Do);let t=[0,-Br.z,Br.y,0,-zr.z,zr.y,0,-Ma.z,Ma.y,Br.z,0,-Br.x,zr.z,0,-zr.x,Ma.z,0,-Ma.x,-Br.y,Br.x,0,-zr.y,zr.x,0,-Ma.y,Ma.x,0];return Qm(t,Io,Lo,Do,Uh)?(kh.crossVectors(Br,zr),t=[kh.x,kh.y,kh.z],Qm(t,Io,Lo,Do,Uh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$s=[new I,new I,new I,new I,new I,new I,new I,new I],Qi=new I,Fh=new Kt,Io=new I,Lo=new I,Do=new I,Br=new I,zr=new I,Ma=new I,ul=new I,Uh=new I,kh=new I,wa=new I,YT=[1,0,0,0,1,0,0,0,1];function Qm(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){wa.fromArray(n,r);let o=s.x*Math.abs(wa.x)+s.y*Math.abs(wa.y)+s.z*Math.abs(wa.z),c=e.dot(wa),l=t.dot(wa),u=i.dot(wa);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var tn=new I,Oh=new ve,JT=0,rt=class extends bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jg,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Td(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oh.fromBufferAttribute(this,t),Oh.applyMatrix3(e),this.setXY(t,Oh.x,Oh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zg(e,this.array)}};var Qo=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ec=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ZT=new Kt,hl=new I,eg=new I,Ht=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ZT.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);let t=hl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(hl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(eg)),this.expandByPoint(hl.copy(e.center).sub(eg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$T=0,Ni=new Ie,tg=new zt,No=new I,pi=new Kt,fl=new Kt,fs=new I,Bh=new I,zh=new I,mt=class n extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_T(e)?ec:Qo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return tg.lookAt(e),tg.updateMatrix(),this.applyMatrix4(tg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Bh.addVectors(this.boundingBox.min,pi.min),zh.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Bh),this.boundingBox.expandByPoint(zh)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fl.setFromBufferAttribute(o),this.morphTargetsRelative?(Bh.addVectors(pi.min,fl.min),zh.addVectors(pi.max,fl.max),pi.expandByPoint(Bh),pi.expandByPoint(zh)):(pi.expandByPoint(fl.min),pi.expandByPoint(fl.max))}pi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)fs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)fs.fromBufferAttribute(o,l),c&&(No.fromBufferAttribute(e,l),fs.add(No)),s=Math.max(s,i.distanceToSquared(fs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new I,c[L]=new I;let u=new I,f=new I,h=new I,d=new ve,p=new ve,x=new ve,g=new I,m=new I;function v(L,R,D){l[L]=l[R]=l[D]=1,u.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,D),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(N),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(N),o[L].add(g),o[R].add(g),o[D].add(g),c[L].add(m),c[R].add(m),c[D].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,R=_.length;L<R;++L){let D=_[L],N=D.start,C=D.count;for(let k=N,B=Math.min(e.count,N+C);k<B;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new I,w=new I,M=new I,b=new I;function S(L){M.fromBufferAttribute(s,L),b.copy(M);let R=o[L];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(b.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(b,y).normalize()),w.crossVectors(b,R);let N=w.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,N)}for(let L=0,R=i.count;L<R;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,f=new I;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fs.fromBufferAttribute(e,t),fs.normalize(),e.setXYZ(t,fs.x,fs.y,fs.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let m=0;m<u;m++)h[p++]=l[d++]}return new rt(h,u,f)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ca=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jg,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Gy(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=As()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Gn=new I,Wr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Td(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Tl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zg(e,this.data.array)}},ng=new I,QT=new I,eE=new We,Cn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ng.subVectors(i,t).cross(QT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ng),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||eE.getNormalMatrix(e),s=this.coplanarPoint(ng).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tE=0,Wn=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=As(),this.name="",this.type="Material",this.blending=dc,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rg,this.blendDst=Cg,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mf,this.stencilZFail=mf,this.stencilZPass=mf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tc=class extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fo,dl=new I,Uo=new I,ko=new I,Oo=new ve,pl=new ve,sM=new Ie,Hh=new I,ml=new I,Gh=new I,Vy=new ve,ig=new ve,Wy=new ve,Rl=class extends zt{constructor(e=new tc){if(super(),this.isSprite=!0,this.type="Sprite",Fo===void 0){Fo=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ca(t,5);Fo.setIndex([0,1,2,0,2,3]),Fo.setAttribute("position",new Wr(i,3,0,!1)),Fo.setAttribute("uv",new Wr(i,2,3,!1))}this.geometry=Fo,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Uo.setFromMatrixScale(this.matrixWorld),sM.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ko.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Uo.multiplyScalar(-ko.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Vh(Hh.set(-.5,-.5,0),ko,a,Uo,s,r),Vh(ml.set(.5,-.5,0),ko,a,Uo,s,r),Vh(Gh.set(.5,.5,0),ko,a,Uo,s,r),Vy.set(0,0),ig.set(1,0),Wy.set(1,1);let o=e.ray.intersectTriangle(Hh,ml,Gh,!1,dl);if(o===null&&(Vh(ml.set(-.5,.5,0),ko,a,Uo,s,r),ig.set(0,1),o=e.ray.intersectTriangle(Hh,Gh,ml,!1,dl),o===null))return;let c=e.ray.origin.distanceTo(dl);c<e.near||c>e.far||t.push({distance:c,point:dl.clone(),uv:vs.getInterpolation(dl,Hh,ml,Gh,Vy,ig,Wy,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Vh(n,e,t,i,s,r){Oo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(pl.x=r*Oo.x-s*Oo.y,pl.y=s*Oo.x+r*Oo.y):pl.copy(Oo),n.copy(e),n.x+=pl.x,n.y+=pl.y,n.applyMatrix4(sM)}var Qs=new I,sg=new I,Wh=new I,qh=new I,ys=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qs.copy(this.origin).addScaledVector(this.direction,t),Qs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){sg.copy(e).add(t).multiplyScalar(.5),Wh.copy(t).sub(e).normalize(),qh.copy(this.origin).sub(sg);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wh),o=qh.dot(this.direction),c=-qh.dot(Wh),l=qh.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*c-o,h=a*o-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(sg).addScaledVector(Wh,h),d}intersectSphere(e,t){if(e.radius<0)return null;Qs.subVectors(e.center,this.origin);let i=Qs.dot(this.direction),s=Qs.dot(Qs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=i.x-a.x,v=i.y-a.y,_=i.z-a.z,y=Math.abs(c),w=Math.abs(l),M=Math.abs(u),b,S,L,R,D,N,C,k,B,W,V,$;if(y>=w&&y>=M?(L=c,N=f,B=p,$=m,c>=0?(b=l,S=u,R=h,D=d,C=x,k=g,W=v,V=_):(b=u,S=l,R=d,D=h,C=g,k=x,W=_,V=v)):w>=M?(L=l,N=h,B=x,$=v,l>=0?(b=u,S=c,R=d,D=f,C=g,k=p,W=_,V=m):(b=c,S=u,R=f,D=d,C=p,k=g,W=m,V=_)):(L=u,N=d,B=g,$=_,u>=0?(b=c,S=l,R=f,D=h,C=p,k=x,W=m,V=v):(b=l,S=c,R=h,D=f,C=x,k=p,W=v,V=m)),L===0)return null;let K=b/L,Q=S/L,me=1/L,ae=R-K*N,Ee=D-Q*N,X=C-K*B,he=k-Q*B,fe=W-K*$,Pe=V-Q*$,de=fe*he-Pe*X,Ke=ae*Pe-Ee*fe,Qt=X*Ee-he*ae;if(s){if(de<0||Ke<0||Qt<0)return null}else if((de<0||Ke<0||Qt<0)&&(de>0||Ke>0||Qt>0))return null;let ke=de+Ke+Qt;if(ke===0)return null;let pt=me*(de*N+Ke*B+Qt*$);return(ke>0?pt<0:pt>0)?null:this.at(pt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=Pg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qy=new Ie,Sa=new ys,Xh=new Ht,Xy=new I,Kh=new I,jh=new I,Yh=new I,Ky=new I,jy=new I,Yy=new I,Jh=new ve,Zh=new ve,$h=new ve,rg=new Ge,Qh=new Ge,Jy=new I,ef=new I,tt=class extends zt{constructor(e=new mt,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Qh.setScalar(0);for(let l=0,u=a.length;l<u;l++){let f=c[l];f!==0&&(rg.fromBufferAttribute(a[l],t),o?Qh.addScaledVector(rg,f):Qh.addScaledVector(rg.sub(i),f))}i.add(Qh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xh.copy(i.boundingSphere),Xh.applyMatrix4(r),Sa.copy(e.ray).recast(e.near),!(Xh.containsPoint(Sa.origin)===!1&&(Sa.intersectSphere(Xh,Xy)===null||Sa.origin.distanceToSquared(Xy)>(e.far-e.near)**2))&&(qy.copy(r).invert(),Sa.copy(e.ray).applyMatrix4(qy),!(i.boundingBox!==null&&Sa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sa)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,w=_;y<w;y+=3){let M=o.getX(y),b=o.getX(y+1),S=o.getX(y+2);s=tf(this,m,e,i,l,u,f,M,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=tf(this,a,e,i,l,u,f,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,w=_;y<w;y+=3){let M=y,b=y+1,S=y+2;s=tf(this,m,e,i,l,u,f,M,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=tf(this,a,e,i,l,u,f,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function nE(n,e,t,i,s,r,a,o){let c;if(e.side===cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Qn,o),c===null)return null;ef.copy(o),ef.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ef);return l<t.near||l>t.far?null:{distance:l,point:ef.clone(),object:n}}function tf(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Kh),n.getVertexAttribute("position",c,jh),n.getVertexAttribute("position",l,Yh);let u=nE(n,e,t,i,Kh,jh,Yh,Jy);if(u){let f=new I;vs.getBarycoord(Jy,Kh,jh,Yh,f),s&&(n.getVertexAttribute("uv",o,Jh),n.getVertexAttribute("uv",c,Zh),n.getVertexAttribute("uv",l,$h),u.uv=new ve().addScaledVector(Jh,f.x).addScaledVector(Zh,f.y).addScaledVector($h,f.z)),r&&(n.getVertexAttribute("uv1",o,Jh),n.getVertexAttribute("uv1",c,Zh),n.getVertexAttribute("uv1",l,$h),u.uv1=new ve().addScaledVector(Jh,f.x).addScaledVector(Zh,f.y).addScaledVector($h,f.z)),a&&(n.getVertexAttribute("normal",o,Ky),n.getVertexAttribute("normal",c,jy),n.getVertexAttribute("normal",l,Yy),u.normal=new I().addScaledVector(Ky,f.x).addScaledVector(jy,f.y).addScaledVector(Yy,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new I,materialIndex:0};vs.getNormal(Kh,jh,Yh,h.normal),u.face=h,u.barycoord=f}return u}var gl=new Ge,Zy=new Ge,$y=new Ge,Qy=new Ge,bl=new Ge,nf=new I,ag=new Ht,e_=new Ie,og=new ys,Pa=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fg,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nf),this.boundingBox.expandByPoint(nf)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nf),this.boundingSphere.expandByPoint(nf)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ag.copy(this.boundingSphere),ag.applyMatrix4(s),e.ray.intersectsSphere(ag)!==!1&&(e_.copy(s).invert(),og.copy(e.ray).applyMatrix4(e_),!(this.boundingBox!==null&&og.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,og)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(bl.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,bl),i.x=bl.x,i.y=bl.y,i.z=bl.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ge,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===V_?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Zy.fromBufferAttribute(s.attributes.skinIndex,e),$y.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(gl.copy(t),t.set(0,0,0,0)):(gl.set(t.x,t.y,t.z,1),t.set(0,0,0)),gl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=$y.getComponent(r);if(a!==0){let o=Zy.getComponent(r);Qy.copy(gl).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Qy,a)}}return t.isVector4&&(t.w=gl.w),t.applyMatrix4(this.bindMatrixInverse)}},qr=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_s=class extends Ot{constructor(e=null,t=1,i=1,s,r,a,o,c,l=ut,u=ut,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},t_=new Ie,iE=new Ie,Ia=class n{constructor(e=[],t=[]){this.uuid=As(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ie;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:iE;t_.multiplyMatrices(o,t[r]),t_.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new _s(t,e,e,kn,xn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new qr),this.bones.push(a),this.boneInverses.push(new Ie().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Oi=class extends rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bo=new Ie,n_=new Ie,sf=[],i_=new Kt,sE=new Ie,xl=new tt,vl=new Ht,La=class extends tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bo),i_.copy(e.boundingBox).applyMatrix4(Bo),this.boundingBox.union(i_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bo),vl.copy(e.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xl.geometry=this.geometry,xl.material=this.material,xl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(i),e.ray.intersectsSphere(vl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bo),n_.multiplyMatrices(i,Bo),xl.matrixWorld=n_,xl.raycast(e,sf);for(let a=0,o=sf.length;a<o;a++){let c=sf[a];c.instanceId=r,c.object=this,t.push(c)}sf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,Wf,xn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ta=new Ht,rE=new ve(.5,.5),rf=new I,Ms=class{constructor(e=new Cn,t=new Cn,i=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-a,d-u,m-p,w-v).normalize(),s[1].setComponents(l+a,d+u,m+p,w+v).normalize(),s[2].setComponents(l+o,d+f,m+x,w+_).normalize(),s[3].setComponents(l-o,d-f,m-x,w-_).normalize(),i)s[4].setComponents(c,h,g,y).normalize(),s[5].setComponents(l-c,d-h,m-g,w-y).normalize();else if(s[4].setComponents(l-c,d-h,m-g,w-y).normalize(),t===Ui)s[5].setComponents(l+c,d+h,m+g,w+y).normalize();else if(t===jo)s[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ta.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ta.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ta)}intersectsSprite(e){Ta.center.set(0,0,0);let t=rE.distanceTo(e.center);return Ta.radius=.7071067811865476+t,Ta.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ta)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(rf.x=s.normal.x>0?e.max.x:e.min.x,rf.y=s.normal.y>0?e.max.y:e.min.y,rf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s_=new Ie,Ef=class n{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];s_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ms),i[s].setFromProjectionMatrix(s_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var nc=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Af=new I,Rf=new I,r_=new Ie,yl=new ys,af=new Ht,cg=new I,a_=new I,Da=class extends zt{constructor(e=new mt,t=new nc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Af.fromBufferAttribute(t,s-1),Rf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Af.distanceTo(Rf);e.setAttribute("lineDistance",new at(i,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),af.copy(i.boundingSphere),af.applyMatrix4(s),af.radius+=r,e.ray.intersectsSphere(af)===!1)return;r_.copy(s).invert(),yl.copy(e.ray).applyMatrix4(r_);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=l){let m=u.getX(x),v=u.getX(x+1),_=of(this,e,yl,c,m,v,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=of(this,e,yl,c,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=l){let m=of(this,e,yl,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=of(this,e,yl,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function of(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Af.fromBufferAttribute(o,s),Rf.fromBufferAttribute(o,r),t.distanceSqToSegment(Af,Rf,cg,a_)>i)return;cg.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(cg);if(!(l<e.near||l>e.far))return{distance:l,point:a_.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var o_=new I,c_=new I,Cl=class extends Da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)o_.fromBufferAttribute(t,s),c_.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+o_.distanceTo(c_);e.setAttribute("lineDistance",new at(i,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pl=class extends Da{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ic=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},l_=new Ie,bg=new ys,cf=new Ht,lf=new I,ws=class extends zt{constructor(e=new mt,t=new ic){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cf.copy(i.boundingSphere),cf.applyMatrix4(s),cf.radius+=r,e.ray.intersectsSphere(cf)===!1)return;l_.copy(s).invert(),bg.copy(e.ray).applyMatrix4(l_);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let g=l.getX(p);lf.fromBufferAttribute(f,g),u_(lf,g,c,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)lf.fromBufferAttribute(f,p),u_(lf,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function u_(n,e,t,i,s,r,a){let o=bg.distanceSqToPoint(n);if(o<t){let c=new I;bg.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Il=class extends Ot{constructor(e=[],t=fr,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sr=class extends Ot{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rr=class extends Ot{constructor(e,t,i=ns,s,r,a,o=ut,c=ut,l,u=gs,f=1){if(u!==gs&&u!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ll=class extends rr{constructor(e,t=ns,i=fr,s,r,a=ut,o=ut,c,l=gs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dl=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class n extends mt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function p(x,g,m,v,_,y,w,M,b,S,L){let R=y/b,D=w/S,N=y/2,C=w/2,k=M/2,B=b+1,W=S+1,V=0,$=0,K=new I;for(let Q=0;Q<W;Q++){let me=Q*D-C;for(let ae=0;ae<B;ae++){let Ee=ae*R-N;K[x]=Ee*v,K[g]=me*_,K[m]=k,l.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[m]=M>0?1:-1,u.push(K.x,K.y,K.z),f.push(ae/b),f.push(1-Q/S),V+=1}}for(let Q=0;Q<S;Q++)for(let me=0;me<b;me++){let ae=h+me+B*Q,Ee=h+me+B*(Q+1),X=h+(me+1)+B*(Q+1),he=h+(me+1)+B*Q;c.push(ae,Ee,he),c.push(Ee,X,he),$+=6}o.addGroup(d,$,L),d+=$,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var sc=class n extends mt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=i+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rc=class n extends mt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function v(){let y=new I,w=new I,M=0,b=(t-e)/i;for(let S=0;S<=r;S++){let L=[],R=S/r,D=R*(t-e)+e;for(let N=0;N<=s;N++){let C=N/s,k=C*c+o,B=Math.sin(k),W=Math.cos(k);w.x=D*B,w.y=-R*i+g,w.z=D*W,f.push(w.x,w.y,w.z),y.set(B,b,W).normalize(),h.push(y.x,y.y,y.z),d.push(C,1-R),L.push(p++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let R=x[L][S],D=x[L+1][S],N=x[L+1][S+1],C=x[L][S+1];(e>0||L!==0)&&(u.push(R,D,C),M+=3),(t>0||L!==r-1)&&(u.push(D,N,C),M+=3)}l.addGroup(m,M,0),m+=M}function _(y){let w=p,M=new ve,b=new I,S=0,L=y===!0?e:t,R=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*R,0),h.push(0,R,0),d.push(.5,.5),p++;let D=p;for(let N=0;N<=s;N++){let k=N/s*c+o,B=Math.cos(k),W=Math.sin(k);b.x=L*W,b.y=g*R,b.z=L*B,f.push(b.x,b.y,b.z),h.push(0,R,0),M.x=B*.5+.5,M.y=W*.5*R+.5,d.push(M.x,M.y),p++}for(let N=0;N<s;N++){let C=w+N,k=D+N;y===!0?u.push(k,k+1,C):u.push(k+1,k,C),S+=3}l.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ac=class n extends mt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ve(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,f=new I,h=new ve,d=new I,p=new I,x=new I,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let _=i+v*u*s,y=Math.sin(_),w=Math.cos(_);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*w,a.push(f.x,f.y,f.z),h.x=v/t,h.y=M/(e.length-1),o.push(h.x,h.y);let b=c[3*M+0]*y,S=c[3*M+1],L=c[3*M+0]*w;l.push(b,S,L)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,w=y,M=y+e.length,b=y+e.length+1,S=y+1;r.push(w,M,S),r.push(b,S,M)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Zn=class n extends mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*h-a;for(let _=0;_<l;_++){let y=_*f-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let _=v+l*m,y=v+l*(m+1),w=v+1+l*(m+1),M=v+1+l*m;d.push(_,y,M),d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Nl=class n extends mt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new I,p=new ve;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let v=m+g,_=v,y=v+i+1,w=v+i+2,M=v+1;o.push(_,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Na=class n extends mt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new I,h=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,y=a+_*o,w=e*Math.cos(y),M=Math.sqrt(e*e-w*w),b=0;m===0&&a===0?b=.5/t:m===i&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let L=S/t,R=s+L*r;f.x=-M*Math.cos(R),f.y=w,f.z=M*Math.sin(R),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(L+b,1-_),v.push(l++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let _=u[m][v+1],y=u[m][v],w=u[m+1][v],M=u[m+1][v+1];(m!==0||a>0)&&d.push(_,y,M),(m!==i-1||c<Math.PI)&&d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fl=class n extends mt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new I,d=new I,p=new I;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,y=(s+1)*x+g;c.push(m,v,y),c.push(v,_,y)}this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ha(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(h_(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(h_(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=Ha(n[t]);for(let s in i)e[s]=i[s]}return e}function h_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function aE(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $g(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Ad={clone:Ha,merge:On},oE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oE,this.fragmentShader=cE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=aE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Me().setHex(s.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cf=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sd,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends Pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pf=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},If=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _l(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function lE(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function f_(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function uE(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Ss=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lf=class extends Ss{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pg,endingEnd:pg}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mg:r=e,o=2*t-i;break;case gg:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mg:a=e,c=2*i-t;break;case gg:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+v*a[l+w]+_*a[c+w]+y*a[f+w];return r}},Df=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},Nf=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ff=class extends Ss{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=d*h+p*2,v=f[m],_=f[m+1],y=e*h+p*2,w=u[y],M=u[y+1],b=fE(i,t,v,w,s);r[p]=rM(b,x,_,M,g)}return r}};function rM(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function hE(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function fE(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=rM(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=hE(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var $n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),_l(e.settings)&&(i.settings={inTangents:Gr(e.settings.inTangents,Array),outTangents:Gr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ff(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case pf:t=this.InterpolantFactoryMethodSmooth;break;case dg:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ce("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return pf;case this.InterpolantFactoryMethodBezier:return dg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;_l(this.settings)&&(d_(this.settings.inTangents,e),d_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;_l(this.settings)&&(p_(this.settings.inTangents,e),p_(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Fe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&wT(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pf,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function d_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function p_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Aa;var ar=class extends $n{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ea;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Ul.prototype.ValueTypeName="color";var or=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};or.prototype.ValueTypeName="number";var Uf=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},cr=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Uf(this.times,this.values,this.getValueSize(),e)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends $n{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ea;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Xr.prototype.ValueTypeName="vector";var kl=class{constructor(e="",t=-1,i=[],s=W_){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=As(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(pE(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push($n.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=lE(c);c=f_(c,1,u),l=f_(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new or(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function dE(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return or;case"vector":case"vector2":case"vector3":case"vector4":return Xr;case"color":return Ul;case"quaternion":return cr;case"bool":case"boolean":return ar;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function pE(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dE(n.type);if(n.times===void 0){let i=[],s=[];uE(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),_l(n.settings)&&(t.settings={inTangents:Gr(n.settings.inTangents,Float32Array),outTangents:Gr(n.settings.outTangents,Float32Array)}),t}var ps={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(m_(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!m_(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function m_(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kf=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},aM=new kf,Ts=class{constructor(e){this.manager=e!==void 0?e:aM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var er={},xg=class extends Error{constructor(e,t){super(e),this.response=t}},oc=class extends Ts{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ps.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(er[e]!==void 0){er[e].push({onLoad:t,onProgress:i,onError:s});return}er[e]=[],er[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=er[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){f.read().then(({done:_,value:y})=>{if(_)m.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let M=0,b=u.length;M<b;M++){let S=u[M];S.onProgress&&S.onProgress(w)}m.enqueue(y),v()}},_=>{m.error(_)})}}});return new Response(g)}else throw new xg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{ps.add(`file:${e}`,l);let u=er[e];delete er[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=er[e];if(u===void 0)throw this.manager.itemError(e),l;delete er[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zo=new WeakMap,Of=class extends Ts{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ps.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=zo.get(a);f===void 0&&(f=[],zo.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Yo("img");function c(){u(),t&&t(this);let f=zo.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}zo.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),ps.remove(`image:${e}`);let h=zo.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}zo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ps.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ol=class extends Ts{constructor(e){super(e)}load(e,t,i,s){let r=new Ot,a=new Of(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Fa=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ua=class extends Fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lg=new Ie,g_=new I,b_=new I,cc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;g_.setFromMatrixPosition(e.matrixWorld),t.position.copy(g_),b_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(b_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){lg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lg,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===jo||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(lg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uf=new I,hf=new nn,ds=new I,Bl=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uf,hf,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,hf,ds.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(uf,hf,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,hf,ds.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hr=new I,x_=new ve,v_=new ve,Xt=class extends Bl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,t){return this.getViewBounds(e,x_,v_),t.subVectors(v_,x_)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ml*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vg=class extends cc{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ra*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zl=class extends Fa{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new vg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yg=class extends cc{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Hl=class extends Fa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},es=class extends Bl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_g=class extends cc{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new _g}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ur=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},lc=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ug=new WeakMap,Gl=class extends Ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ps.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ug.has(a)===!0?(s&&s(ug.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ps.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ug.set(c,l),ps.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ps.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ho=-90,Go=1,uc=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Ho,Go,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Ho,Go,e,t);r.layers=this.layers,this.add(r);let a=new Xt(Ho,Go,e,t);a.layers=this.layers,this.add(a);let o=new Xt(Ho,Go,e,t);o.layers=this.layers,this.add(o);let c=new Xt(Ho,Go,e,t);c.layers=this.layers,this.add(c);let l=new Xt(Ho,Go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Bf=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qg="\\[\\]\\.:\\/",mE=new RegExp("["+Qg+"]","g"),e0="[^"+Qg+"]",gE="[^"+Qg.replace("\\.","")+"]",bE=/((?:WC+[\/:])*)/.source.replace("WC",e0),xE=/(WCOD+)?/.source.replace("WCOD",gE),vE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",e0),yE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",e0),_E=new RegExp("^"+bE+xE+vE+yE+"$"),ME=["material","materials","bones","map"],ff=["__proto__","constructor","prototype"],Mg=class{constructor(e,t,i){let s=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mE,"")}static parseTrackName(e){let t=_E.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ME.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(ff.includes(i)||ff.includes(t.objectIndex)||ff.includes(s)||ff.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Mg;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zL=new Float32Array(1);var y_=new Ie,ka=class{constructor(e,t,i=0,s=1/0){this.ray=new ys(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return y_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(y_),this}intersectObject(e,t=!0,i=[]){return wg(e,this,i,t),i.sort(__),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)wg(e[s],this,i,t);return i.sort(__),i}};function __(n,e){return n.distance-e.distance}function wg(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)wg(r[a],e,t,!0)}}var Sg=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var M_=new I,df=new I,Vo=new I,Wo=new I,hg=new I,wE=new I,SE=new I,hc=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){M_.subVectors(e,this.start),df.subVectors(this.end,this.start);let i=df.dot(df);if(i===0)return 0;let r=df.dot(M_)/i;return t&&(r=Ve(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=wE,i=SE){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;Vo.subVectors(l,o),Wo.subVectors(u,c),hg.subVectors(o,c);let f=Vo.dot(Vo),h=Wo.dot(Wo),d=Wo.dot(hg);if(f<=s&&h<=s)return t.copy(o),i.copy(c),t.distanceToSquared(i);if(f<=s)r=0,a=d/h,a=Ve(a,0,1);else{let p=Vo.dot(hg);if(h<=s)a=0,r=Ve(-p/f,0,1);else{let x=Vo.dot(Wo),g=f*h-x*x;g!==0?r=Ve((x*d-p*h)/g,0,1):r=0,a=(x*r+d)/h,a<0?(a=0,r=Ve(-p/f,0,1)):a>1&&(a=1,r=Ve((x-p)/f,0,1))}}return t.copy(o).addScaledVector(Vo,r),i.copy(c).addScaledVector(Wo,a),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var tr=TE();function TE(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function EE(n){Math.abs(n)>65504&&Ce("DataUtils.toHalfFloat(): Value out of range."),n=Ve(n,-65504,65504),tr.floatView[0]=n;let e=tr.uint32View[0],t=e>>23&511;return tr.baseTable[t]+((e&8388607)>>tr.shiftTable[t])}function AE(n){let e=n>>10;return tr.uint32View[0]=tr.mantissaTable[tr.offsetTable[e]+(n&1023)]+tr.exponentTable[e],tr.floatView[0]}var Vl=class{static toHalfFloat(e){return EE(e)}static fromHalfFloat(e){return AE(e)}};function t0(n,e,t,i){let s=RE(i);switch(t){case Gg:return n*e;case Wf:return n*e/s.components*s.byteLength;case qf:return n*e/s.components*s.byteLength;case Yr:return n*e*2/s.components*s.byteLength;case Xf:return n*e*2/s.components*s.byteLength;case Vg:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case Kf:return n*e*4/s.components*s.byteLength;case Jl:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $l:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yf:case Zf:return Math.max(n,16)*Math.max(e,8)/4;case jf:case Jf:return Math.max(n,8)*Math.max(e,8)/2;case $f:case Qf:case td:case nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ed:case eu:case id:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ad:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case od:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ld:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ud:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case md:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xd:case vd:case yd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _d:case Md:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tu:case wd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function RE(n){switch(n){case ti:case Og:return{byteLength:1,components:1};case gc:case Bg:case vn:return{byteLength:2,components:1};case Gf:case Vf:return{byteLength:2,components:4};case ns:case Hf:case xn:return{byteLength:4,components:1};case zg:case Hg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function RM(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function PE(n){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let f=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var IE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LE=`#ifdef USE_ALPHAHASH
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
#endif`,DE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,UE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kE=`#ifdef USE_AOMAP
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
#endif`,OE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BE=`#ifdef USE_BATCHING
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
#endif`,zE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WE=`#ifdef USE_IRIDESCENCE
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
#endif`,qE=`#ifdef USE_BUMPMAP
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
#endif`,XE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ZE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$E=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,QE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eA=`#define PI 3.141592653589793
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
} // validated`,tA=`vec3 transformedNormal = objectNormal;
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
#endif`,nA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aA="gl_FragColor = linearToOutputTexel( gl_FragColor );",oA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cA=`#ifdef USE_ENVMAP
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
#endif`,lA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uA=`#ifdef USE_ENVMAP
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
#endif`,hA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fA=`#ifdef USE_ENVMAP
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
#endif`,dA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bA=`#ifdef USE_GRADIENTMAP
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
}`,xA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_A=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,MA=`#ifdef USE_ANISOTROPY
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
#endif`,wA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,SA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AA=`PhysicalMaterial material;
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
#endif`,RA=`uniform sampler2D dfgLUT;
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
}`,CA=`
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
#endif`,PA=`#if defined( RE_IndirectDiffuse )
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
#endif`,IA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,DA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zA=`#if defined( USE_POINTS_UV )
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
#endif`,HA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WA=`#if defined( USE_MORPHCOLORS )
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
#endif`,qA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XA=`#ifdef USE_MORPHTARGETS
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
#endif`,KA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$A=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QA=`#ifdef USE_NORMALMAP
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
#endif`,eR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mR=`float getShadowMask() {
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
}`,gR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bR=`#ifdef USE_SKINNING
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
#endif`,xR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vR=`#ifdef USE_SKINNING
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
#endif`,yR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_R=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SR=`#ifdef USE_TRANSMISSION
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
#endif`,TR=`#ifdef USE_TRANSMISSION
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
#endif`,ER=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,PR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IR=`uniform sampler2D t2D;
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
}`,LR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DR=`uniform float backgroundBlurriness;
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
}`,NR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UR=`#include <common>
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
}`,kR=`#if DEPTH_PACKING == 3200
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
}`,OR=`#define DISTANCE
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
}`,BR=`#define DISTANCE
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
}`,zR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GR=`uniform float scale;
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
}`,VR=`uniform vec3 diffuse;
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
}`,WR=`#include <common>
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
}`,qR=`uniform vec3 diffuse;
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
}`,XR=`#define LAMBERT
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
}`,KR=`#define LAMBERT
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
}`,jR=`#define MATCAP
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
}`,YR=`#define MATCAP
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
}`,JR=`#define NORMAL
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
}`,ZR=`#define NORMAL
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
}`,$R=`#define PHONG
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
}`,QR=`#define PHONG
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
}`,e2=`#define STANDARD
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
}`,t2=`#define STANDARD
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
}`,n2=`#define TOON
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
}`,i2=`#define TOON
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
}`,s2=`uniform float size;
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
}`,r2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,o2=`uniform vec3 color;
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
}`,c2=`uniform float rotation;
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
}`,l2=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:IE,alphahash_pars_fragment:LE,alphamap_fragment:DE,alphamap_pars_fragment:NE,alphatest_fragment:FE,alphatest_pars_fragment:UE,aomap_fragment:kE,aomap_pars_fragment:OE,batching_pars_vertex:BE,batching_vertex:zE,begin_vertex:HE,beginnormal_vertex:GE,bsdfs:VE,iridescence_fragment:WE,bumpmap_pars_fragment:qE,clipping_planes_fragment:XE,clipping_planes_pars_fragment:KE,clipping_planes_pars_vertex:jE,clipping_planes_vertex:YE,color_fragment:JE,color_pars_fragment:ZE,color_pars_vertex:$E,color_vertex:QE,common:eA,defaultnormal_vertex:tA,displacementmap_pars_vertex:nA,displacementmap_vertex:iA,emissivemap_fragment:sA,emissivemap_pars_fragment:rA,colorspace_fragment:aA,colorspace_pars_fragment:oA,envmap_fragment:cA,envmap_common_pars_fragment:lA,envmap_pars_fragment:uA,envmap_pars_vertex:hA,envmap_physical_pars_fragment:MA,envmap_vertex:fA,fog_vertex:dA,fog_pars_vertex:pA,fog_fragment:mA,fog_pars_fragment:gA,gradientmap_pars_fragment:bA,lightmap_pars_fragment:xA,lights_lambert_fragment:vA,lights_lambert_pars_fragment:yA,lights_pars_begin:_A,lights_toon_fragment:wA,lights_toon_pars_fragment:SA,lights_phong_fragment:TA,lights_phong_pars_fragment:EA,lights_physical_fragment:AA,lights_physical_pars_fragment:RA,lights_fragment_begin:CA,lights_fragment_maps:PA,lights_fragment_end:IA,lightprobes_pars_fragment:LA,logdepthbuf_fragment:DA,logdepthbuf_pars_fragment:NA,logdepthbuf_pars_vertex:FA,logdepthbuf_vertex:UA,map_fragment:kA,map_pars_fragment:OA,map_particle_fragment:BA,map_particle_pars_fragment:zA,metalnessmap_fragment:HA,metalnessmap_pars_fragment:GA,morphinstance_vertex:VA,morphcolor_vertex:WA,morphnormal_vertex:qA,morphtarget_pars_vertex:XA,morphtarget_vertex:KA,normal_fragment_begin:jA,normal_fragment_maps:YA,normal_pars_fragment:JA,normal_pars_vertex:ZA,normal_vertex:$A,normalmap_pars_fragment:QA,clearcoat_normal_fragment_begin:eR,clearcoat_normal_fragment_maps:tR,clearcoat_pars_fragment:nR,iridescence_pars_fragment:iR,opaque_fragment:sR,packing:rR,premultiplied_alpha_fragment:aR,project_vertex:oR,dithering_fragment:cR,dithering_pars_fragment:lR,roughnessmap_fragment:uR,roughnessmap_pars_fragment:hR,shadowmap_pars_fragment:fR,shadowmap_pars_vertex:dR,shadowmap_vertex:pR,shadowmask_pars_fragment:mR,skinbase_vertex:gR,skinning_pars_vertex:bR,skinning_vertex:xR,skinnormal_vertex:vR,specularmap_fragment:yR,specularmap_pars_fragment:_R,tonemapping_fragment:MR,tonemapping_pars_fragment:wR,transmission_fragment:SR,transmission_pars_fragment:TR,uv_pars_fragment:ER,uv_pars_vertex:AR,uv_vertex:RR,worldpos_vertex:CR,background_vert:PR,background_frag:IR,backgroundCube_vert:LR,backgroundCube_frag:DR,cube_vert:NR,cube_frag:FR,depth_vert:UR,depth_frag:kR,distance_vert:OR,distance_frag:BR,equirect_vert:zR,equirect_frag:HR,linedashed_vert:GR,linedashed_frag:VR,meshbasic_vert:WR,meshbasic_frag:qR,meshlambert_vert:XR,meshlambert_frag:KR,meshmatcap_vert:jR,meshmatcap_frag:YR,meshnormal_vert:JR,meshnormal_frag:ZR,meshphong_vert:$R,meshphong_frag:QR,meshphysical_vert:e2,meshphysical_frag:t2,meshtoon_vert:n2,meshtoon_frag:i2,points_vert:s2,points_frag:r2,shadow_vert:a2,shadow_frag:o2,sprite_vert:c2,sprite_frag:l2},cu=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Il(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ba});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=kt),new uc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Pd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new uc(1,10,null),this._boxMesh=new tt(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===fr||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=cM(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oM(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cM(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oM(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Id(n,e,t){return new cu(n,{minFilter:Bi,generateMipmaps:e,type:vn,colorSpace:Vn,depthBuffer:t})}function yc(n,e,t){return new Ct({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:cn,blending:Ba,depthTest:!1,depthWrite:!1})}function oM(n){return yc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cM(n){return yc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u2=256,lM=256,h2=512,s0=class{constructor(e){this._cubeMapGenerator=new Pd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ru(6/r),16),u2),o=Math.min(2*a,lM),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Id(a,!1,!1),i.texture.minFilter=kt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f2());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fr||e.mapping===jr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ru(s),lM),h2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Id(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function f2(){return yc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Cs={basic:{uniforms:On([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:On([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:On([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:On([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:On([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Me(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:On([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:On([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:On([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:On([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:On([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:On([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:On([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:On([xe.lights,xe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Cs.physical={uniforms:On([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Rd={r:0,b:0,g:0},d2=new Ie,CM=new We;CM.set(-1,0,0,0,1,0,0,0,1);function p2(n,e,t,i,s,r){let a=new Me(0),o=s===!0?0:1,c,l,u=null,f=0,h=null,d=new WeakMap,p=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let b=M.mapping;(b===fr||b===jr||b===Kl||b===jl)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=e.get(M)}return M}function g(w){let M=w.background,b=d.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(w,b));let S=w.backgroundBlurriness;if(b.texture!==M||b.version!==M.pmremVersion||b.blurriness!==S){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new s0(n)),b.renderTarget=p.fromTexture(M,S,b.renderTarget),b.texture!==M&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),M.addEventListener("dispose",b.onTextureDispose),b.texture=M),b.version=M.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function m(w){let M=!1,b=x(w);b===null?_(a,o):b&&b.isColor&&(_(b,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,M){let b=x(M);b&&b.isCubeTexture?(l===void 0&&(l=new tt(new mi(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Ha(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d2.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(CM),l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==ht,(u!==b||f!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new tt(new Zn(2,2),new Ct({name:"BackgroundMaterial",uniforms:Ha(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function _(w,M){w.getRGB(Rd,$g(n)),t.buffers.color.setClear(Rd.r,Rd.g,Rd.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:m,addToRenderList:v,dispose:y}}function m2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,N,C,k,B){let W=!1,V=f(D,k,C,N);r!==V&&(r=V,l(r.object)),W=d(D,k,C,B),W&&p(D,k,C,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(D,N,C,k),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function f(D,N,C,k){let B=k.wireframe===!0,W=i[N.id];W===void 0&&(W={},i[N.id]=W);let V=D.isInstancedMesh===!0?D.id:0,$=W[V];$===void 0&&($={},W[V]=$);let K=$[C.id];K===void 0&&(K={},$[C.id]=K);let Q=K[B];return Q===void 0&&(Q=h(c()),K[B]=Q),Q}function h(D){let N=[],C=[],k=[];for(let B=0;B<t;B++)N[B]=0,C[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:k,object:D,attributes:{},index:null}}function d(D,N,C,k){let B=r.attributes,W=N.attributes,V=0,$=C.getAttributes();for(let K in $)if($[K].location>=0){let me=B[K],ae=W[K];if(ae===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),me===void 0||me.attribute!==ae||ae&&me.data!==ae.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function p(D,N,C,k){let B={},W=N.attributes,V=0,$=C.getAttributes();for(let K in $)if($[K].location>=0){let me=W[K];me===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(me=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(me=D.instanceColor));let ae={};ae.attribute=me,me&&me.data&&(ae.data=me.data),B[K]=ae,V++}r.attributes=B,r.attributesNum=V,r.index=k}function x(){let D=r.newAttributes;for(let N=0,C=D.length;N<C;N++)D[N]=0}function g(D){m(D,0)}function m(D,N){let C=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;C[D]=1,k[D]===0&&(n.enableVertexAttribArray(D),k[D]=1),B[D]!==N&&(n.vertexAttribDivisor(D,N),B[D]=N)}function v(){let D=r.newAttributes,N=r.enabledAttributes;for(let C=0,k=N.length;C<k;C++)N[C]!==D[C]&&(n.disableVertexAttribArray(C),N[C]=0)}function _(D,N,C,k,B,W,V){V===!0?n.vertexAttribIPointer(D,N,C,B,W):n.vertexAttribPointer(D,N,C,k,B,W)}function y(D,N,C,k){x();let B=k.attributes,W=C.getAttributes(),V=N.defaultAttributeValues;for(let $ in W){let K=W[$];if(K.location>=0){let Q=B[$];if(Q===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let me=Q.normalized,ae=Q.itemSize,Ee=e.get(Q);if(Ee===void 0)continue;let X=Ee.buffer,he=Ee.type,fe=Ee.bytesPerElement,Pe=he===n.INT||he===n.UNSIGNED_INT||Q.gpuType===Hf;if(Q.isInterleavedBufferAttribute){let de=Q.data,Ke=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Qt=Q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let ke=0;ke<K.locationSize;ke++)m(K.location+ke,de.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ke=0;ke<K.locationSize;ke++)g(K.location+ke);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ke=0;ke<K.locationSize;ke++)_(K.location+ke,ae/K.locationSize,he,me,Ke*fe,(Qt+ae/K.locationSize*ke)*fe,Pe)}else{if(Q.isInstancedBufferAttribute){for(let de=0;de<K.locationSize;de++)m(K.location+de,Q.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<K.locationSize;de++)g(K.location+de);n.bindBuffer(n.ARRAY_BUFFER,X);for(let de=0;de<K.locationSize;de++)_(K.location+de,ae/K.locationSize,he,me,ae*fe,ae/K.locationSize*de*fe,Pe)}}else if(V!==void 0){let me=V[$];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(K.location,me);break;case 3:n.vertexAttrib3fv(K.location,me);break;case 4:n.vertexAttrib4fv(K.location,me);break;default:n.vertexAttrib1fv(K.location,me)}}}}v()}function w(){L();for(let D in i){let N=i[D];for(let C in N){let k=N[C];for(let B in k){let W=k[B];for(let V in W)u(W[V].object),delete W[V];delete k[B]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let C in N){let k=N[C];for(let B in k){let W=k[B];for(let V in W)u(W[V].object),delete W[V];delete k[B]}}delete i[D.id]}function b(D){for(let N in i){let C=i[N];for(let k in C){let B=C[k];if(B[D.id]===void 0)continue;let W=B[D.id];for(let V in W)u(W[V].object),delete W[V];delete B[D.id]}}}function S(D){for(let N in i){let C=i[N],k=D.isInstancedMesh===!0?D.id:0,B=C[k];if(B!==void 0){for(let W in B){let V=B[W];for(let $ in V)u(V[$].object),delete V[$];delete B[W]}delete C[k],Object.keys(C).length===0&&delete i[N]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function g2(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function b2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==kn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ti&&b!==xn&&!S&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ce("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,maxSamples:w,samples:M}}function x2(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Cn,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let v=r?0:i,_=v*4,y=m.clippingState||null;c.value=y,y=u(p,h,_,d);for(let w=0;w!==_;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var uM=256,v2=3,y2=20,PM=256,IM=16,_2=3,M2=new I,w2=new Me,vc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=M2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(w2));let g=new uc(i,s,u);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uM,ru(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===jr?this._setSize(e.image.length===0?uM:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Id(e,!1,!1),i=Math.log2(e)-v2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Id(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=S2(),this._integrationMaterial=T2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/IM);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-_2)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(PM*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function S2(){return yc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${PM}u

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
	`)}function T2(){return yc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:IM}},`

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
	`)}function E2(){return yc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y2}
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
	`)}function A2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Kl||d===jl)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new cu(p.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Kl||d===jl,x=d===fr||d===jr;if(p||x){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new vc(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new vc(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===Kl?h.mapping=fr:d===jl&&(h.mapping=jr),h}function c(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function R2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ki("WebGLRenderer: "+i+" extension not supported."),s}}}function C2(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,_=g.count>=65535?ec:Qo,y=new _(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let b=x.array;m=x.version;for(let S=0,L=0;S<v;S+=3){let R=b[S+0],D=b[S+1],N=b[S+2];w[L++]=R,w[L++]=D,w[L++]=D,w[L++]=N,w[L++]=N,w[L++]=R}}else{m=g.version;for(let b=0,S=0;b<v;b+=3){let L=b+0,R=b+1,D=b+2;w[S++]=L,w[S++]=R,w[S++]=R,w[S++]=D,w[S++]=D,w[S++]=L}}y.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function P2(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function l(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function I2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function L2(n,e,t){let i=new WeakMap,s=new Ge;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let L=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*w*4*f),b=new El(M,y,w,f);b.type=xn,b.needsUpdate=!0;let S=_*4;for(let R=0;R<f;R++){let D=g[R],N=m[R],C=v[R],k=y*w*4*R;for(let B=0;B<D.count;B++){let W=B*S;d===!0&&(s.fromBufferAttribute(D,B),M[k+W+0]=s.x,M[k+W+1]=s.y,M[k+W+2]=s.z,M[k+W+3]=0),p===!0&&(s.fromBufferAttribute(N,B),M[k+W+4]=s.x,M[k+W+5]=s.y,M[k+W+6]=s.z,M[k+W+7]=0),x===!0&&(s.fromBufferAttribute(C,B),M[k+W+8]=s.x,M[k+W+9]=s.y,M[k+W+10]=s.z,M[k+W+11]=C.itemSize===4?s.w:1)}}h={count:f,texture:b,size:new ve(y,w)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function D2(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var N2={[Ig]:"LINEAR_TONE_MAPPING",[Lg]:"REINHARD_TONE_MAPPING",[Dg]:"CINEON_TONE_MAPPING",[Ng]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[Ug]:"NEUTRAL_TONE_MAPPING",[Fg]:"CUSTOM_TONE_MAPPING"};function F2(n,e,t,i,s,r){let a=new Bt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new mt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let f=new Cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new tt(u,f),d=new es(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,_=[],y=!1,w=performance.now();this.setSize=function(M,b){a.setSize(M,b),o!==null&&o.setSize(M,b),c!==null&&c.setSize(M,b);for(let S=0;S<_.length;S++){let L=_[S];L.setSize&&L.setSize(M,b)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let b=a.width,S=a.height;_.length>0&&o===null&&(o=new Bt(b,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(b,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&_.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new rr(b,S),r===!0&&(l.format=Es,l.type=za)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<_.length;R++){let D=_[R];D.setSize&&D.setSize(b,S),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,b){if(g||M.toneMapping===ei&&_.length===0)return!1;if(v=b,b!==null){let S=b.width,L=b.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ei,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let b=performance.now(),S=(b-w)/1e3;w=b;let L=a,R=o;for(let D=0;D<_.length;D++){let N=_[D];N.enabled!==!1&&(N.render(M,R,L,S),N.needsSwap!==!1&&(L=R,R=R===o?c:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,f.defines={},Ze.getTransfer(p)===ht&&(f.defines.SRGB_TRANSFER="");let D=N2[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(v),M.render(h,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var LM=new Ot,DM=new rr(1,1),NM=new Ll(1),FM=new El,UM=new Tf,kM=new Il,hM=[],fM=[],dM=new Float32Array(16),pM=new Float32Array(9),mM=new Float32Array(4);function _c(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hM[s];if(r===void 0&&(r=new Float32Array(s),hM[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dd(n,e){let t=fM[e];t===void 0&&(t=new Int32Array(e),fM[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function U2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function O2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function B2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function z2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(ln(t,i))return;mM.set(i),n.uniformMatrix2fv(this.addr,!1,mM),un(t,i)}}function H2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(ln(t,i))return;pM.set(i),n.uniformMatrix3fv(this.addr,!1,pM),un(t,i)}}function G2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(ln(t,i))return;dM.set(i),n.uniformMatrix4fv(this.addr,!1,dM),un(t,i)}}function V2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function X2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function K2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function Y2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function Nd(n){return n.version===0&&(n.compareFunction=Kg,n.needsUpdate=!0),n}function Z2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Nd(DM):r=LM,t.setTexture2D(e||r,s)}function $2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||UM,s)}function Q2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nd(NM):r=kM,t.setTextureCube(e||r,s)}function e3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||FM,s)}function t3(n){switch(n){case 5126:return U2;case 35664:return k2;case 35665:return O2;case 35666:return B2;case 35674:return z2;case 35675:return H2;case 35676:return G2;case 5124:case 35670:return V2;case 35667:case 35671:return W2;case 35668:case 35672:return q2;case 35669:case 35673:return X2;case 5125:return K2;case 36294:return j2;case 36295:return Y2;case 36296:return J2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return e3}}function n3(n,e){n.uniform1fv(this.addr,e)}function i3(n,e){let t=_c(e,this.size,2);n.uniform2fv(this.addr,t)}function s3(n,e){let t=_c(e,this.size,3);n.uniform3fv(this.addr,t)}function r3(n,e){let t=_c(e,this.size,4);n.uniform4fv(this.addr,t)}function a3(n,e){let t=_c(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function o3(n,e){let t=_c(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function c3(n,e){let t=_c(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function l3(n,e){n.uniform1iv(this.addr,e)}function u3(n,e){n.uniform2iv(this.addr,e)}function h3(n,e){n.uniform3iv(this.addr,e)}function f3(n,e){n.uniform4iv(this.addr,e)}function d3(n,e){n.uniform1uiv(this.addr,e)}function p3(n,e){n.uniform2uiv(this.addr,e)}function m3(n,e){n.uniform3uiv(this.addr,e)}function g3(n,e){n.uniform4uiv(this.addr,e)}function b3(n,e,t){let i=this.cache,s=e.length,r=Dd(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Nd(DM):a=LM;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function x3(n,e,t){let i=this.cache,s=e.length,r=Dd(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||UM,r[a])}function v3(n,e,t){let i=this.cache,s=e.length,r=Dd(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Nd(NM):a=kM;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function y3(n,e,t){let i=this.cache,s=e.length,r=Dd(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||FM,r[a])}function _3(n){switch(n){case 5126:return n3;case 35664:return i3;case 35665:return s3;case 35666:return r3;case 35674:return a3;case 35675:return o3;case 35676:return c3;case 5124:case 35670:return l3;case 35667:case 35671:return u3;case 35668:case 35672:return h3;case 35669:case 35673:return f3;case 5125:return d3;case 36294:return p3;case 36295:return m3;case 36296:return g3;case 35678:case 36198:case 36298:case 36306:case 35682:return b3;case 35679:case 36299:case 36307:return x3;case 35680:case 36300:case 36308:case 36293:return v3;case 36289:case 36303:case 36311:case 36292:return y3}}var r0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=t3(t.type)}},a0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_3(t.type)}},o0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},n0=/(\w+)(\])?(\[|\.)?/g;function gM(n,e){n.seq.push(e),n.map[e.id]=e}function M3(n,e,t){let i=n.name,s=i.length;for(n0.lastIndex=0;;){let r=n0.exec(i),a=n0.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gM(t,l===void 0?new r0(o,n,e):new a0(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new o0(o),gM(t,f)),t=f}}}var xc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);M3(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function bM(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var w3=37297,S3=0;function T3(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var xM=new We;function E3(n){Ze._getMatrix(xM,Ze.workingColorSpace,n);let e=`mat3( ${xM.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Sl:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vM(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+T3(n.getShaderSource(e),o)}else return r}function A3(n,e){let t=E3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R3={[Ig]:"Linear",[Lg]:"Reinhard",[Dg]:"Cineon",[Ng]:"ACESFilmic",[Xl]:"AgX",[Ug]:"Neutral",[Fg]:"Custom"};function C3(n,e){let t=R3[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cd=new I;function P3(){Ze.getLuminanceCoefficients(Cd);let n=Cd.x.toFixed(4),e=Cd.y.toFixed(4),t=Cd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ou).join(`
`)}function L3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ou(n){return n!==""}function yM(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _M(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N3=/^[ \t]*#include +<([\w\d./]+)>/gm;function c0(n){return n.replace(N3,F3)}function F3(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return c0(t)}var U3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function MM(n){return n.replace(U3,k3)}function k3(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wM(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var O3={[Oa]:"SHADOWMAP_TYPE_PCF",[fc]:"SHADOWMAP_TYPE_VSM"};function B3(n){return O3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z3={[jr]:"ENVMAP_MODE_REFRACTION"};function H3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":z3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G3={[Pg]:"ENVMAP_BLENDING_MULTIPLY",[H_]:"ENVMAP_BLENDING_MIX",[G_]:"ENVMAP_BLENDING_ADD"};function V3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":G3[n.combine]||"ENVMAP_BLENDING_NONE"}function W3(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=B3(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=H3(t),f=V3(t),h=I3(t),d=L3(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ou).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ou).join(`
`),g.length>0&&(g+=`
`)):(x=[wM(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ou).join(`
`),g=[wM(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?qe.tonemapping_pars_fragment:"",t.toneMapping!==ei?C3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,A3("linearToOutputTexel",t.outputColorSpace),P3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ou).join(`
`)),a=c0(a),a=yM(a,t),a=_M(a,t),o=c0(o),o=yM(o,t),o=_M(o,t),a=MM(a),o=MM(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,_=m+g+o,y=bM(s,s.VERTEX_SHADER,v),w=bM(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(w)||"",k=D.trim(),B=N.trim(),W=C.trim(),V=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,w);else{let K=vM(s,y,"vertex"),Q=vM(s,w,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+K+`
`+Q)}else k!==""?Ce("WebGLProgram: Program Info Log:",k):(B===""||W==="")&&($=!1);$&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:B,prefix:x},fragmentShader:{log:W,prefix:g}})}s.deleteShader(y),s.deleteShader(w),b=new xc(s,p),S=D3(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,w3)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var q3=0,l0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new u0(e),t.set(e,i)),i}},u0=class{constructor(e){this.id=q3++,this.code=e,this.usedTimes=0}};function X3(n){return n===Yr||n===eu||n===tu}function K3(n,e,t,i,s,r){let a=new Vr,o=new l0,c=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,L,R,D,N){let C=R.fog,k=D.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||B,W),$=h[b.type],K=i.precision;b.precision!==null&&(K=i.getMaxPrecision(b.precision),K!==b.precision&&Ce("WebGLProgram.getParameters:",b.precision,"not supported, using",K,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,me=Q!==void 0?Q.length:0,ae=0;k.morphAttributes.position!==void 0&&(ae=1),k.morphAttributes.normal!==void 0&&(ae=2),k.morphAttributes.color!==void 0&&(ae=3);let Ee,X,he,fe;if($){let be=Cs[$];Ee=be.vertexShader,X=be.fragmentShader}else{Ee=b.vertexShader,X=b.fragmentShader;let be=o.getVertexShaderStage(b),Ye=o.getFragmentShaderStage(b);o.update(b,be,Ye),he=be.id,fe=Ye.id}let Pe=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Ke=D.isInstancedMesh===!0,Qt=D.isBatchedMesh===!0,ke=!!b.map,pt=!!b.matcap,Dt=!!V,it=Dt&&V.isPMREMTexture===!0,An=!!b.aoMap,Wt=!!b.lightMap,Ci=!!b.bumpMap&&b.wireframe===!1,Nt=!!b.normalMap,Ki=!!b.displacementMap,Rn=!!b.emissiveMap,fi=!!b.metalnessMap,Pi=!!b.roughnessMap,Ii=b.anisotropy>0,O=b.clearcoat>0,Li=b.diffuseRoughness>0,Ft=b.dispersion>0,Ut=b.retroreflectivity>0,oe=b.iridescence>0,an=b.sheen>0,Oe=b.transmission>0,Xe=Ii&&!!b.anisotropyMap,P=O&&!!b.clearcoatMap,E=O&&!!b.clearcoatNormalMap,z=O&&!!b.clearcoatRoughnessMap,ee=Li&&!!b.diffuseRoughnessMap,Z=oe&&!!b.iridescenceMap,se=oe&&!!b.iridescenceThicknessMap,ce=an&&!!b.sheenColorMap,Y=an&&!!b.sheenRoughnessMap,J=!!b.specularMap,re=!!b.specularColorMap,we=!!b.specularIntensityMap,F=Oe&&!!b.transmissionMap,j=Oe&&!!b.thicknessMap,te=!!b.gradientMap,ie=!!b.alphaMap,pe=b.alphaTest>0,ge=!!b.alphaHash,Be=!!b.extensions,ne=ei;b.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ne=n.toneMapping);let je=it?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Re={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:X,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:K,batching:Qt,batchingColor:Qt&&D._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&D.instanceColor!==null,instancingMorph:Ke&&D.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:pt,envMap:Dt,envMapMode:Dt&&V.mapping,envMapPMREM:it,envMapMaxLod:it?je.length-1:null,envMapSize:it?je[0].width:null,aoMap:An,lightMap:Wt,bumpMap:Ci,normalMap:Nt,displacementMap:Ki,emissiveMap:Rn,normalMapObjectSpace:Nt&&b.normalMapType===X_,normalMapTangentSpace:Nt&&b.normalMapType===Sd,packedNormalMap:Nt&&b.normalMapType===Sd&&X3(b.normalMap.format),metalnessMap:fi,roughnessMap:Pi,anisotropy:Ii,anisotropyMap:Xe,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:Li,diffuseRoughnessMap:ee,dispersion:Ft,retroreflection:Ut,iridescence:oe,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:an,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:J,specularColorMap:re,specularIntensityMap:we,transmission:Oe,transmissionMap:F,thicknessMap:j,gradientMap:te,opaque:b.transparent===!1&&b.blending===dc&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:pe,alphaHash:ge,combine:b.combine,mapUv:ke&&d(b.map.channel),aoMapUv:An&&d(b.aoMap.channel),lightMapUv:Wt&&d(b.lightMap.channel),bumpMapUv:Ci&&d(b.bumpMap.channel),normalMapUv:Nt&&d(b.normalMap.channel),displacementMapUv:Ki&&d(b.displacementMap.channel),emissiveMapUv:Rn&&d(b.emissiveMap.channel),metalnessMapUv:fi&&d(b.metalnessMap.channel),roughnessMapUv:Pi&&d(b.roughnessMap.channel),anisotropyMapUv:Xe&&d(b.anisotropyMap.channel),clearcoatMapUv:P&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(b.sheenRoughnessMap.channel),specularMapUv:J&&d(b.specularMap.channel),specularColorMapUv:re&&d(b.specularColorMap.channel),specularIntensityMapUv:we&&d(b.specularIntensityMap.channel),transmissionMapUv:F&&d(b.transmissionMap.channel),thicknessMapUv:j&&d(b.thicknessMap.channel),alphaMapUv:ie&&d(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Nt||Ii),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(ke||ie),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&Nt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&Ze.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:Rn&&b.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gt,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||Qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=h[b.type],L;if(S){let R=Cs[S];L=Ad.clone(R.uniforms)}else L=b.uniforms;return L}function _(b,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new W3(n,S,b,s),l.push(L),u.set(S,L)),L}function y(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:M}}function j3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Y3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function SM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function TM(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,g,m){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function c(h,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let _=o(h,d,p,x,g,m);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):t.push(_)}function l(h,d,p,x,g,m){let v=o(h,d,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||Y3),i.length>1&&i.sort(d||SM),s.length>1&&s.sort(d||SM)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function J3(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new TM,n.set(i,[a])):s>=r.length?(a=new TM,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Z3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Me};break;case"SpotLight":t={position:new I,direction:new I,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function $3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Q3=0;function eC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tC(n){let e=new Z3,t=$3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ie,a=new Ie;function o(l){let u=0,f=0,h=0,d=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,w=0,M=0,b=0,S=0,L=0;l.sort(eC);for(let D=0,N=l.length;D<N;D++){let C=l[D],k=C.color,B=C.intensity,W=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Yr?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=k.r*B,f+=k.g*B,h+=k.b*B;else if(C.isSunLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,Q=t.get(C);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=V;let me=K.getViewportCount();for(let ae=0;ae<me;ae++)i.sunShadowMatrix[x+ae]=K.getMatrix(ae),i.sunShadowCascade[x+ae]=K._cascadeData[ae];x+=me,p++}i.sun[d]=$,d++}else if(C.isDirectionalLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,Q=t.get(C);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=C.shadow.matrix,w++}i.directional[g]=$,g++}else if(C.isSpotLight){let $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(k).multiplyScalar(B),$.distance=W,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,i.spot[v]=$;let K=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,K.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[v]=K.matrix,C.castShadow){let Q=t.get(C);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=V,b++}v++}else if(C.isRectAreaLight){let $=e.get(C);$.color.copy(k).multiplyScalar(B),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=$,_++}else if(C.isPointLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let K=C.shadow,Q=t.get(C);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=$,m++}else if(C.isHemisphereLight){let $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(B),$.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[y]=$,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let R=i.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==_||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==M||R.numSpotShadows!==b||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=_,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=M,R.numSpotShadows=b,R.numSpotMaps=S,i.version=Q3++)}function c(l,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let y=l[v];if(y.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(y.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function EM(n){let e=new tC(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function nC(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new EM(n),e.set(s,[o])):r>=a.length?(o=new EM(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var iC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sC=`uniform sampler2D shadow_pass;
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
}`,rC=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],aC=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],AM=new Ie,au=new I,i0=new I;function oC(n,e,t){let i=new Ms,s=new ve,r=new ve,a=new Ge,o=new Pf,c=new If,l={},u=t.maxTextureSize,f={[Qn]:cn,[cn]:Qn,[gt]:gt},h=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:iC,fragmentShader:sC}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new mt;p.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let m=this.type;this.render=function(M,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===T_&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oa);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ba),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=m!==this.type;C&&b.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(B=>B.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,B=M.length;k<B;k++){let W=M[k],V=W.shadow;if(V===void 0){Ce("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let $=V.getFrameExtents();s.multiply($),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,V.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||C===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===fc){if(W.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Bt(s.x,s.y,{format:Yr,type:vn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new rr(s.x,s.y,xn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=gs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ut,V.map.depthTexture.magFilter=ut}else W.isPointLight?(V.map=new cu(s.x),V.map.depthTexture=new Ll(s.x,ns)):(V.map=new Bt(s.x,s.y),V.map.depthTexture=new rr(s.x,s.y,ns)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=gs,this.type===Oa?(V.map.depthTexture.compareFunction=K?Xg:qg,V.map.depthTexture.minFilter=kt,V.map.depthTexture.magFilter=kt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ut,V.map.depthTexture.magFilter=ut);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,S);let me=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let ae=0;ae<Q;ae++){let Ee=V.getCamera(ae);if(W.isPointLight){let X=V.camera,he=V.matrix,fe=W.distance||X.far;fe!==X.far&&(X.far=fe,X.updateProjectionMatrix()),au.setFromMatrixPosition(W.matrixWorld),X.position.copy(au),i0.copy(X.position),i0.add(rC[ae]),X.up.copy(aC[ae]),X.lookAt(i0),X.updateMatrixWorld(),he.makeTranslation(-au.x,-au.y,-au.z),AM.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V._frustum.setFromProjectionMatrix(AM,X.coordinateSystem,X.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(V.map),n.clear());let X=V.getViewport(ae);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(a)}i=V.getFrustum(ae),y(b,S,Ee,W,me,this.type)}V.isPointLightShadow!==!0&&this.type===fc&&v(V,S),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,R,D)};function v(M,b){let S=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Bt(s.x,s.y,{format:Yr,type:vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,S,h,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,S,d,x,null)}function _(M,b,S,L){let R=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=R.uuid,C=b.uuid,k=l[N];k===void 0&&(k={},l[N]=k);let B=k[C];B===void 0&&(B=R.clone(),k[C]=B,b.addEventListener("dispose",w)),R=B}if(R.visible=b.visible,R.wireframe=b.wireframe,L===fc?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:f[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=S}return R}function y(M,b,S,L,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===fc)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let k=e.update(M),B=M.material;if(Array.isArray(B)){let W=k.groups;for(let V=0,$=W.length;V<$;V++){let K=W[V],Q=B[K.materialIndex];if(Q&&Q.visible){let me=_(M,Q,L,D);M.onBeforeShadow(n,M,b,S,k,me,K),n.renderBufferDirect(S,null,k,me,M,K),M.onAfterShadow(n,M,b,S,k,me,K)}}}else if(B.visible){let W=_(M,B,L,D);M.onBeforeShadow(n,M,b,S,k,W,null),n.renderBufferDirect(S,null,k,W,M,null),M.onAfterShadow(n,M,b,S,k,W,null)}}let C=M.children;for(let k=0,B=C.length;k<B;k++)y(C[k],b,S,L,R,D)}function w(M){M.target.removeEventListener("dispose",w);for(let S in l){let L=l[S],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function cC(n,e){function t(){let F=!1,j=new Ge,te=null,ie=new Ge(0,0,0,0);return{setMask:function(pe){te!==pe&&!F&&(n.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){F=pe},setClear:function(pe,ge,Be,ne,je){je===!0&&(pe*=ne,ge*=ne,Be*=ne),j.set(pe,ge,Be,ne),ie.equals(j)===!1&&(n.clearColor(pe,ge,Be,ne),ie.copy(j))},reset:function(){F=!1,te=null,ie.set(-1,0,0,0)}}}function i(){let F=!1,j=!1,te=null,ie=null,pe=null;return{setReversed:function(ge){if(j!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),j=ge;let ne=pe;pe=null,this.setClear(ne)}},getReversed:function(){return j},setTest:function(ge){ge?de(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(ge){te!==ge&&!F&&(n.depthMask(ge),te=ge)},setFunc:function(ge){if(j&&(ge=nM[ge]),ie!==ge){switch(ge){case gf:n.depthFunc(n.NEVER);break;case bf:n.depthFunc(n.ALWAYS);break;case xf:n.depthFunc(n.LESS);break;case Xo:n.depthFunc(n.LEQUAL);break;case vf:n.depthFunc(n.EQUAL);break;case yf:n.depthFunc(n.GEQUAL);break;case _f:n.depthFunc(n.GREATER);break;case Mf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=ge}},setLocked:function(ge){F=ge},setClear:function(ge){pe!==ge&&(pe=ge,j&&(ge=1-ge),n.clearDepth(ge))},reset:function(){F=!1,te=null,ie=null,pe=null,j=!1}}}function s(){let F=!1,j=null,te=null,ie=null,pe=null,ge=null,Be=null,ne=null,je=null;return{setTest:function(Re){F||(Re?de(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(Re){j!==Re&&!F&&(n.stencilMask(Re),j=Re)},setFunc:function(Re,be,Ye){(te!==Re||ie!==be||pe!==Ye)&&(n.stencilFunc(Re,be,Ye),te=Re,ie=be,pe=Ye)},setOp:function(Re,be,Ye){(ge!==Re||Be!==be||ne!==Ye)&&(n.stencilOp(Re,be,Ye),ge=Re,Be=be,ne=Ye)},setLocked:function(Re){F=Re},setClear:function(Re){je!==Re&&(n.clearStencil(Re),je=Re)},reset:function(){F=!1,j=null,te=null,ie=null,pe=null,ge=null,Be=null,ne=null,je=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,y=null,w=null,M=null,b=null,S=new Me(0,0,0),L=0,R=!1,D=null,N=null,C=null,k=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=$>=2);let Q=null,me={},ae=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),X=new Ge().fromArray(ae),he=new Ge().fromArray(Ee);function fe(F,j,te,ie){let pe=new Uint8Array(4),ge=n.createTexture();n.bindTexture(F,ge),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<te;Be++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(j+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return ge}let Pe={};Pe[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(Xo),Nt(!1),Ki(Tg),de(n.CULL_FACE),Wt(Ba);function de(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ke(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Qt(F,j){return F===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[F]===j?!1:(n.bindFramebuffer(F,j),h[F]=j,!0)}function ke(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),h[F]||null}function pt(F,j){let te=p,ie=!1;if(F){te=d.get(j),te===void 0&&(te=[],d.set(j,te));let pe=F.textures;if(te.length!==pe.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Be=pe.length;ge<Be;ge++)te[ge]=n.COLOR_ATTACHMENT0+ge;te.length=pe.length,ie=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ie=!0);ie&&n.drawBuffers(te)}function Dt(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let it={[hr]:n.FUNC_ADD,[E_]:n.FUNC_SUBTRACT,[A_]:n.FUNC_REVERSE_SUBTRACT};it[R_]=n.MIN,it[C_]=n.MAX;let An={[ql]:n.ZERO,[Kr]:n.ONE,[P_]:n.SRC_COLOR,[Rg]:n.SRC_ALPHA,[U_]:n.SRC_ALPHA_SATURATE,[N_]:n.DST_COLOR,[L_]:n.DST_ALPHA,[I_]:n.ONE_MINUS_SRC_COLOR,[Cg]:n.ONE_MINUS_SRC_ALPHA,[F_]:n.ONE_MINUS_DST_COLOR,[D_]:n.ONE_MINUS_DST_ALPHA,[k_]:n.CONSTANT_COLOR,[O_]:n.ONE_MINUS_CONSTANT_COLOR,[B_]:n.CONSTANT_ALPHA,[z_]:n.ONE_MINUS_CONSTANT_ALPHA};function Wt(F,j,te,ie,pe,ge,Be,ne,je,Re){if(F===Ba){g===!0&&(Ke(n.BLEND),g=!1);return}if(g===!1&&(de(n.BLEND),g=!0),F!==pc){if(F!==m||Re!==R){if((v!==hr||w!==hr)&&(n.blendEquation(n.FUNC_ADD),v=hr,w=hr),Re)switch(F){case dc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wl:n.blendFunc(n.ONE,n.ONE);break;case Eg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ag:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",F);break}else switch(F){case dc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eg:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ag:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",F);break}_=null,y=null,M=null,b=null,S.set(0,0,0),L=0,m=F,R=Re}return}pe=pe||j,ge=ge||te,Be=Be||ie,(j!==v||pe!==w)&&(n.blendEquationSeparate(it[j],it[pe]),v=j,w=pe),(te!==_||ie!==y||ge!==M||Be!==b)&&(n.blendFuncSeparate(An[te],An[ie],An[ge],An[Be]),_=te,y=ie,M=ge,b=Be),(ne.equals(S)===!1||je!==L)&&(n.blendColor(ne.r,ne.g,ne.b,je),S.copy(ne),L=je),m=F,R=!1}function Ci(F,j){F.side===gt?Ke(n.CULL_FACE):de(n.CULL_FACE);let te=F.side===cn;j&&(te=!te),Nt(te),F.blending===dc&&F.transparent===!1?Wt(Ba):Wt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ie=F.stencilWrite;o.setTest(ie),ie&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),fi(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function Ki(F){F!==w_?(de(n.CULL_FACE),F!==N&&(F===Tg?n.cullFace(n.BACK):F===S_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),N=F}function Rn(F){F!==C&&(V&&n.lineWidth(F),C=F)}function fi(F,j,te){F?(de(n.POLYGON_OFFSET_FILL),(k!==j||B!==te)&&(k=j,B=te,a.getReversed()&&(j=-j,te=-te),n.polygonOffset(j,te))):Ke(n.POLYGON_OFFSET_FILL)}function Pi(F){F?de(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function Ii(F){F===void 0&&(F=n.TEXTURE0+W-1),Q!==F&&(n.activeTexture(F),Q=F)}function O(F,j,te){te===void 0&&(Q===null?te=n.TEXTURE0+W-1:te=Q);let ie=me[te];ie===void 0&&(ie={type:void 0,texture:void 0},me[te]=ie),(ie.type!==F||ie.texture!==j)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(F,j||Pe[F]),ie.type=F,ie.texture=j)}function Li(){let F=me[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ft(){try{n.compressedTexImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Ut(){try{n.compressedTexImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function oe(){try{n.texSubImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function an(){try{n.texSubImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function E(){try{n.texStorage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function z(){try{n.texImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function ee(){try{n.texImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Z(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function se(F,j){f[F]!==j&&(n.pixelStorei(F,j),f[F]=j)}function ce(F){X.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function Y(F){he.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function J(F,j){let te=l.get(j);te===void 0&&(te=new WeakMap,l.set(j,te));let ie=te.get(F);ie===void 0&&(ie=n.getUniformBlockIndex(j,F.name),n.uniformBlockBinding(j,ie,ie),te.set(F,ie))}function re(F,j,te){let pe=l.get(j).get(F);c[pe]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,te),c[pe]=te)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,me={},h={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,y=null,w=null,M=null,b=null,S=new Me(0,0,0),L=0,R=!1,D=null,N=null,C=null,k=null,B=null,X.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ke,bindFramebuffer:Qt,getBoundFramebuffer:ke,drawBuffers:pt,useProgram:Dt,setBlending:Wt,setMaterial:Ci,setFlipSided:Nt,setCullFace:Ki,setLineWidth:Rn,setPolygonOffset:fi,setScissorTest:Pi,activeTexture:Ii,bindTexture:O,unbindTexture:Li,compressedTexImage2D:Ft,compressedTexImage3D:Ut,texImage2D:z,texImage3D:ee,pixelStorei:se,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:re,texStorage2D:P,texStorage3D:E,texSubImage2D:oe,texSubImage3D:an,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Xe,scissor:ce,viewport:Y,reset:we}}function lC(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):Yo("canvas")}function v(P,E,z){let ee=1,Z=Xe(P);if((Z.width>z||Z.height>z)&&(ee=z/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let se=Math.floor(ee*Z.width),ce=Math.floor(ee*Z.height);h===void 0&&(h=m(se,ce));let Y=E?m(se,ce):h;return Y.width=se,Y.height=ce,Y.getContext("2d").drawImage(P,0,0,se,ce),Ce("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+ce+")."),Y}else return"data"in P&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function _(P){return P.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,E,z,ee,Z,se=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ce;ee&&(ce=e.get("EXT_texture_norm16"),ce||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8),z===n.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),z===n.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),E===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8),z===n.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),z===n.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),z===n.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let J=se?Sl:Ze.getTransfer(Z);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=J===ht?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),z===n.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(P,E){let z;return P?E===null||E===ns||E===za?z=n.DEPTH24_STENCIL8:E===xn?z=n.DEPTH32F_STENCIL8:E===gc&&(z=n.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ns||E===za?z=n.DEPTH_COMPONENT24:E===xn?z=n.DEPTH_COMPONENT32F:E===gc&&(z=n.DEPTH_COMPONENT16),z}function S(P,E){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==ut&&P.minFilter!==kt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function L(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function D(P){C(P.target)}function N(P){k(P.target)}function C(P){P.removeEventListener("dispose",D),R(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function k(P){P.removeEventListener("dispose",N),R(P),$(P)}function B(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):C(E))}p.clear(),f.clear()}function W(P){let E=i.get(P);if(E.__webglInit===void 0)return;let z=P.source,ee=d.get(z);if(ee){let Z=ee[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&V(P),Object.keys(ee).length===0&&d.delete(z)}i.remove(P)}function V(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let z=P.source,ee=d.get(z);delete ee[E.__cacheKey],a.memory.textures--}function $(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=P.depthTexture;if(z&&z.renderTarget===P&&C(z),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let se=0;se<E.__webglFramebuffer[Z].length;se++)n.deleteFramebuffer(E.__webglFramebuffer[Z][se]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=P.textures;for(let Z=0,se=ee.length;Z<se;Z++){let ce=i.get(ee[Z]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(ee[Z])}i.remove(P)}let K=0;function Q(){K=0}function me(){return K}function ae(P){K=P}function Ee(){let P=K;return P>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,P}function X(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function he(P,E){let z=i.get(P);if(P.isVideoTexture&&an(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let ee=P.image;if(ee===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(z,P,E);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function fe(P,E){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Wt(z,P,E);return}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function Pe(P,E){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Wt(z,P,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function de(P,E){let z=i.get(P);if(P.version>0&&z.__version!==P.version){Ci(z,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}let Ke={[ms]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},Qt={[ut]:n.NEAREST,[mc]:n.NEAREST_MIPMAP_NEAREST,[Yl]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[zf]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},ke={[j_]:n.NEVER,[Kg]:n.ALWAYS,[Y_]:n.LESS,[qg]:n.LEQUAL,[J_]:n.EQUAL,[Xg]:n.GEQUAL,[Z_]:n.GREATER,[$_]:n.NOTEQUAL};function pt(P,E){let z=E.magFilter,ee=E.minFilter;if(E.type===xn&&E.format!==gs&&E.format!==Es&&e.has("OES_texture_float_linear")===!1&&((z!==ut||ee!==ut&&ee!==mc)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ut,ee=ee!==ut&&ee!==kt&&E.mipmaps.length>0?mc:ut),n.texParameteri(P,n.TEXTURE_WRAP_S,Ke[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ke[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ke[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Qt[z]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Qt[ee]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ut||E.minFilter!==Yl&&E.minFilter!==Bi||E.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(P,E){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",D),L(E));let ee=E.source,Z=d.get(ee);Z===void 0&&(Z={},d.set(ee,Z));let se=X(E);if(se!==P.__cacheKey){Z[se]===void 0&&(Z[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[se].usedTimes++;let ce=Z[P.__cacheKey];ce!==void 0&&(Z[P.__cacheKey].usedTimes--,ce.usedTimes===0&&V(E)),P.__cacheKey=se,P.__webglTexture=Z[se].texture}return z}function it(P,E,z){return Math.floor(Math.floor(P/z)/E)}function An(P,E,z,ee){let se=P.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,ee,E.data);else{se.sort((we,F)=>we.start-F.start);let ce=0;for(let we=1;we<se.length;we++){let F=se[ce],j=se[we],te=F.start+F.count,ie=it(j.start,E.width,4),pe=it(F.start,E.width,4);j.start<=te+1&&ie===pe&&it(j.start+j.count-1,E.width,4)===ie?F.count=Math.max(F.count,j.start+j.count-F.start):(++ce,se[ce]=j)}se.length=ce+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let we=0,F=se.length;we<F;we++){let j=se[we],te=Math.floor(j.start/4),ie=Math.ceil(j.count/4),pe=te%E.width,ge=Math.floor(te/E.width),Be=ie,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,pe,ge,Be,ne,z,ee,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function Wt(P,E,z){let ee=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=n.TEXTURE_3D);let Z=Dt(P,E),se=E.source;t.bindTexture(ee,P.__webglTexture,n.TEXTURE0+z);let ce=i.get(se);if(se.version!==ce.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ne=Ze.getPrimaries(Ze.workingColorSpace),je=E.colorSpace===dr?null:Ze.getPrimaries(E.colorSpace),Re=E.colorSpace===dr||ne===je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let J=v(E.image,!1,s.maxTextureSize);J=Oe(E,J);let re=r.convert(E.format,E.colorSpace),we=r.convert(E.type),F=M(E.internalFormat,re,we,E.normalized,E.colorSpace,E.isVideoTexture);pt(ee,E);let j,te=E.mipmaps,ie=E.isVideoTexture!==!0,pe=ce.__version===void 0||Z===!0,ge=se.dataReady,Be=S(E,J);if(E.isDepthTexture)F=b(E.format===Es,E.type),pe&&(ie?t.texStorage2D(n.TEXTURE_2D,1,F,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,F,J.width,J.height,0,re,we,null));else if(E.isDataTexture)if(te.length>0){ie&&pe&&t.texStorage2D(n.TEXTURE_2D,Be,F,te[0].width,te[0].height);for(let ne=0,je=te.length;ne<je;ne++)j=te[ne],ie?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,j.width,j.height,re,we,j.data):t.texImage2D(n.TEXTURE_2D,ne,F,j.width,j.height,0,re,we,j.data);E.generateMipmaps=!1}else ie?(pe&&t.texStorage2D(n.TEXTURE_2D,Be,F,J.width,J.height),ge&&An(E,J,re,we)):t.texImage2D(n.TEXTURE_2D,0,F,J.width,J.height,0,re,we,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,F,te[0].width,te[0].height,J.depth);for(let ne=0,je=te.length;ne<je;ne++)if(j=te[ne],E.format!==kn)if(re!==null)if(ie){if(ge)if(E.layerUpdates.size>0){let Re=t0(j.width,j.height,E.format,E.type);for(let be of E.layerUpdates){let Ye=j.data.subarray(be*Re/j.data.BYTES_PER_ELEMENT,(be+1)*Re/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,be,j.width,j.height,1,re,Ye)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,J.depth,re,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,F,j.width,j.height,J.depth,0,j.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,J.depth,re,we,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,F,j.width,j.height,J.depth,0,re,we,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&pe&&t.texStorage2D(n.TEXTURE_2D,Be,F,te[0].width,te[0].height);for(let ne=0,je=te.length;ne<je;ne++)j=te[ne],E.format!==kn?re!==null?ie?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,j.width,j.height,re,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,F,j.width,j.height,0,j.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,j.width,j.height,re,we,j.data):t.texImage2D(n.TEXTURE_2D,ne,F,j.width,j.height,0,re,we,j.data)}else if(E.isDataArrayTexture)if(ie){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,F,J.width,J.height,J.depth),ge)if(E.layerUpdates.size>0){let ne=t0(J.width,J.height,E.format,E.type);for(let je of E.layerUpdates){let Re=J.data.subarray(je*ne/J.data.BYTES_PER_ELEMENT,(je+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,je,J.width,J.height,1,re,we,Re)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,re,we,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,J.width,J.height,J.depth,0,re,we,J.data);else if(E.isData3DTexture)ie?(pe&&t.texStorage3D(n.TEXTURE_3D,Be,F,J.width,J.height,J.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,re,we,J.data)):t.texImage3D(n.TEXTURE_3D,0,F,J.width,J.height,J.depth,0,re,we,J.data);else if(E.isFramebufferTexture){if(pe)if(ie)t.texStorage2D(n.TEXTURE_2D,Be,F,J.width,J.height);else{let ne=J.width,je=J.height;for(let Re=0;Re<Be;Re++)t.texImage2D(n.TEXTURE_2D,Re,F,ne,je,0,re,we,null),ne>>=1,je>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),f.add(E),ne.onpaint=Ye=>{let en=Ye.changedElements;for(let ji of f)en.includes(ji.image)&&(ji.needsUpdate=!0)},ne.requestPaint();return}let je;try{je=ne.getElementImageDefaultSize(J)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;ne.requestPaint();return}let Re=Math.ceil(je.width),be=Math.ceil(je.height);if(Re===0||be===0)return;(pe||P.__width!==Re||P.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,be,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Re,P.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Re,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&pe){let ne=Xe(te[0]);t.texStorage2D(n.TEXTURE_2D,Be,F,ne.width,ne.height)}for(let ne=0,je=te.length;ne<je;ne++)j=te[ne],ie?ge&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re,we,j):t.texImage2D(n.TEXTURE_2D,ne,F,re,we,j);E.generateMipmaps=!1}else if(ie){if(pe){let ne=Xe(J);t.texStorage2D(n.TEXTURE_2D,Be,F,ne.width,ne.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,we,J)}else t.texImage2D(n.TEXTURE_2D,0,F,re,we,J);_(E)&&E.mipmapsAutoUpdate===!0&&y(ee),ce.__version=se.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ci(P,E,z){if(E.image.length!==6)return;let ee=Dt(P,E),Z=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+z);let se=i.get(Z);if(Z.version!==se.__version||ee===!0){t.activeTexture(n.TEXTURE0+z);let ce=Ze.getPrimaries(Ze.workingColorSpace),Y=E.colorSpace===dr?null:Ze.getPrimaries(E.colorSpace),J=E.colorSpace===dr||ce===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let re=E.isCompressedTexture||E.image[0].isCompressedTexture,we=E.image[0]&&E.image[0].isDataTexture,F=[];for(let be=0;be<6;be++)!re&&!we?F[be]=v(E.image[be],!0,s.maxCubemapSize):F[be]=we?E.image[be].image:E.image[be],F[be]=Oe(E,F[be]);let j=F[0],te=r.convert(E.format,E.colorSpace),ie=r.convert(E.type),pe=M(E.internalFormat,te,ie,E.normalized,E.colorSpace),ge=E.isVideoTexture!==!0,Be=se.__version===void 0||ee===!0,ne=Z.dataReady,je=S(E,j);pt(n.TEXTURE_CUBE_MAP,E);let Re;if(E.isDepthTexture){if(pe=b(E.format===Es,E.type),Be)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,j.width,j.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,j.width,j.height,0,te,ie,null)}else if(re){ge&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,pe,j.width,j.height);for(let be=0;be<6;be++){Re=F[be].mipmaps;for(let Ye=0;Ye<Re.length;Ye++){let en=Re[Ye];E.format!==kn?te!==null?ge?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye,0,0,en.width,en.height,te,en.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye,pe,en.width,en.height,0,en.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye,0,0,en.width,en.height,te,ie,en.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye,pe,en.width,en.height,0,te,ie,en.data)}}}else{if(Re=E.mipmaps,ge&&Be){Re.length>0&&je++;let be=Xe(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,pe,be.width,be.height)}for(let be=0;be<6;be++)if(we){ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,F[be].width,F[be].height,te,ie,F[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,F[be].width,F[be].height,0,te,ie,F[be].data);for(let Ye=0;Ye<Re.length;Ye++){let ji=Re[Ye].image[be].image;ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye+1,0,0,ji.width,ji.height,te,ie,ji.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye+1,pe,ji.width,ji.height,0,te,ie,ji.data)}}else{ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te,ie,F[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,te,ie,F[be]);for(let Ye=0;Ye<Re.length;Ye++){let en=Re[Ye];ge?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye+1,0,0,te,ie,en.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ye+1,pe,te,ie,en.image[be])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),se.__version=Z.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Nt(P,E,z,ee,Z,se){let ce=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),J=M(z.internalFormat,ce,Y,z.normalized,z.colorSpace),re=i.get(E),we=i.get(z);if(we.__renderTarget=E,!re.__hasExternalTextures){let F=Math.max(1,E.width>>se),j=Math.max(1,E.height>>se);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,J,F,j,E.depth,0,ce,Y,null):t.texImage2D(Z,se,J,F,j,0,ce,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Z,we.__webglTexture,0,Ut(E)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,Z,we.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ki(P,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let ee=E.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,se=b(E.stencilBuffer,Z),ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(E),se,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(E),se,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,se,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,P)}else{let ee=E.textures;for(let Z=0;Z<ee.length;Z++){let se=ee[Z],ce=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),J=M(se.internalFormat,ce,Y,se.normalized,se.colorSpace);oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(E),J,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(E),J,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,J,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rn(P,E,z){let ee=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(E.depthTexture);Z.__renderTarget=E;let se=ee?E.depthTexture.image[0]:E.depthTexture.image;(!Z.__webglTexture||se.width!==E.width||se.height!==E.height)&&(se.width=E.width,se.height=E.height,E.depthTexture.needsUpdate=!0),ee?de(E.depthTexture,0):he(E.depthTexture,0);let ce=Z.__webglTexture,Y=Ut(E),J=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,re=E.depthTexture.format===Es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===gs)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,J,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,J,ce,0);else if(E.depthTexture.format===Es)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,J,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,J,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(P){let E=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=ee}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let ee=0;ee<6;ee++)Rn(E.__webglFramebuffer[ee],P,ee);else P.texture.mipmaps.length>0?Rn(E.__webglFramebuffer[0],P,0):Rn(E.__webglFramebuffer,P,0);else if(z){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=n.createRenderbuffer(),Ki(E.__webglDepthbuffer[ee],P,!1);else{let Z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ki(E.__webglDepthbuffer,P,!1);else{let Z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(P,E,z){let ee=i.get(P);E!==void 0&&Nt(ee.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&fi(P)}function Ii(P){let E=P.texture,z=i.get(P),ee=i.get(E);P.addEventListener("dispose",N),L(P);let Z=P.textures,se=P.isWebGLCubeRenderTarget===!0,ce=Z.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=E.version,a.memory.textures++),se){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let J=0;J<E.mipmaps.length;J++)z.__webglFramebuffer[Y][J]=n.createFramebuffer()}else z.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)z.__webglFramebuffer[Y]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Y=0,J=Z.length;Y<J;Y++){let re=i.get(Z[Y]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&oe(P)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];z.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let re=r.convert(J.format,J.colorSpace),we=r.convert(J.type),F=M(J.internalFormat,re,we,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),j=Ut(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ki(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),pt(n.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Nt(z.__webglFramebuffer[Y][J],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Nt(z.__webglFramebuffer[Y],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);_(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,J=Z.length;Y<J;Y++){let re=Z[Y],we=i.get(re),F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,we.__webglTexture),pt(F,re),Nt(z.__webglFramebuffer,P,re,n.COLOR_ATTACHMENT0+Y,F,0),_(re)&&y(F)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),pt(Y,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Nt(z.__webglFramebuffer[J],P,E,n.COLOR_ATTACHMENT0,Y,J);else Nt(z.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,Y,0);_(E)?y(Y):E.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&fi(P)}function O(P){let E=P.textures;for(let z=0,ee=E.length;z<ee;z++){let Z=E[z];if(_(Z)&&Z.mipmapsAutoUpdate===!0){let se=w(P),ce=i.get(Z).__webglTexture;t.bindTexture(se,ce),y(se),t.unbindTexture()}}}let Li=[];function Ft(P){if(P.samples>0){if(oe(P)===!1){let E=P.textures,z=P.width,ee=P.height,Z=n.COLOR_BUFFER_BIT,se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(P),Y=E.length>1;if(Y)for(let re=0;re<E.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let re=0;re<E.length;re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);let we=i.get(E[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,we,0)}n.blitFramebuffer(0,0,z,ee,0,0,z,ee,Z,n.NEAREST),c===!0&&(Li.length=0,Li.push(n.COLOR_ATTACHMENT0+re),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Li.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Li))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<E.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);let we=i.get(E[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,we,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ut(P){return Math.min(s.maxSamples,P.samples)}function oe(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function an(P){let E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Oe(P,E){let z=P.colorSpace,ee=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Vn&&z!==dr&&(Ze.getTransfer(z)===ht?(ee!==kn||Z!==ti)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",z)),E}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=Q,this.getTextureUnits=me,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=fe,this.setTexture3D=Pe,this.setTextureCube=de,this.rebindTextures=Pi,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=oe,this.dispose=B}function uC(n,e){function t(i,s=dr){let r,a=Ze.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Gf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Og)return n.BYTE;if(i===Bg)return n.SHORT;if(i===gc)return n.UNSIGNED_SHORT;if(i===Hf)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===vn)return n.HALF_FLOAT;if(i===Gg)return n.ALPHA;if(i===Vg)return n.RGB;if(i===kn)return n.RGBA;if(i===gs)return n.DEPTH_COMPONENT;if(i===Es)return n.DEPTH_STENCIL;if(i===Wf)return n.RED;if(i===qf)return n.RED_INTEGER;if(i===Yr)return n.RG;if(i===Xf)return n.RG_INTEGER;if(i===Kf)return n.RGBA_INTEGER;if(i===Jl||i===Zl||i===$l||i===Ql)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ql)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jf||i===Yf||i===Jf||i===Zf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$f||i===Qf||i===ed||i===td||i===nd||i===eu||i===id)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$f||i===Qf)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ed)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===td)return r.COMPRESSED_R11_EAC;if(i===nd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===eu)return r.COMPRESSED_RG11_EAC;if(i===id)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sd||i===rd||i===ad||i===od||i===cd||i===ld||i===ud||i===hd||i===fd||i===dd||i===pd||i===md||i===gd||i===bd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ad)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===od)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ld)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ud)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===md)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bd)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xd||i===vd||i===yd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xd)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_d||i===Md||i===tu||i===wd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_d)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Md)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===za?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var hC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fC=`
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

}`,h0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ct({vertexShader:hC,fragmentShader:fC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f0=class extends bs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new h0,m={},v=t.getContextAttributes(),_=null,y=null,w=[],M=[],b=new ve,S=null,L=null,R=new Xt;R.viewport=new Ge;let D=new Xt;D.viewport=new Ge;let N=[R,D],C=new Bf,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let he=w[X];return he===void 0&&(he=new $o,w[X]=he),he.getTargetRaySpace()},this.getControllerGrip=function(X){let he=w[X];return he===void 0&&(he=new $o,w[X]=he),he.getGripSpace()},this.getHand=function(X){let he=w[X];return he===void 0&&(he=new $o,w[X]=he),he.getHandSpace()};function W(X){let he=M.indexOf(X.inputSource);if(he===-1)return;let fe=w[he];fe!==void 0&&(fe.update(X.inputSource,X.frame,l||a),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let X=0;X<w.length;X++){let he=M[X];he!==null&&(M[X]=null,w[X].disconnect(he))}k=null,B=null,g.reset();for(let X in m)delete m[X];if(e.setRenderTarget(_),d=null,h=null,f=null,s=null,y=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Pe=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?Es:gs,Pe=v.stencil?za:ns);let Ke={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Bt(h.textureWidth,h.textureHeight,{format:kn,type:ti,depthTexture:new rr(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Bt(d.framebufferWidth,d.framebufferHeight,{format:kn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(X){for(let he=0;he<X.removed.length;he++){let fe=X.removed[he],Pe=M.indexOf(fe);Pe>=0&&(M[Pe]=null,w[Pe].disconnect(fe))}for(let he=0;he<X.added.length;he++){let fe=X.added[he],Pe=M.indexOf(fe);if(Pe===-1){for(let Ke=0;Ke<w.length;Ke++)if(Ke>=M.length){M.push(fe),Pe=Ke;break}else if(M[Ke]===null){M[Ke]=fe,Pe=Ke;break}if(Pe===-1)break}let de=w[Pe];de&&de.connect(fe)}}function K(X,he){he===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(he.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let he=X.near,fe=X.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),C.near=D.near=R.near=he,C.far=D.far=R.far=fe,(k!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,B=C.far),C.layers.mask=X.layers.mask|6,R.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;let Pe=X.parent,de=C.cameras;K(C,Pe);for(let Ke=0;Ke<de.length;Ke++)K(de[Ke],Pe);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,C,Pe)};function Q(X,he,fe){fe===null?X.matrix.copy(he.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(he.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(he.projectionMatrix),X.projectionMatrixInverse.copy(he.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ra*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(X){return m[X]};let me=null;function ae(X,he){if(u=he.getViewerPose(l||a),p=he,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Pe=!1;fe.length!==C.cameras.length&&(C.cameras.length=0,Pe=!0);for(let ke=0;ke<fe.length;ke++){let pt=fe[ke],Dt=null;if(d!==null)Dt=d.getViewport(pt);else{let An=f.getViewSubImage(h,pt);Dt=An.viewport,ke===0&&(e.setRenderTargetTextures(y,An.colorTexture,An.depthStencilTexture),e.setRenderTarget(y))}let it=N[ke];it===void 0&&(it=new Xt,it.layers.enable(ke),it.viewport=new Ge,N[ke]=it),it.matrix.fromArray(pt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(pt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ke===0&&(C.matrix.copy(it.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pe===!0&&C.cameras.push(it)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let ke=f.getDepthInformation(fe[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let ke=0;ke<fe.length;ke++){let pt=fe[ke].camera;if(pt){let Dt=m[pt];Dt||(Dt=new Dl,m[pt]=Dt);let it=f.getCameraImage(pt);Dt.sourceTexture=it}}}}for(let fe=0;fe<w.length;fe++){let Pe=M[fe],de=w[fe];Pe!==null&&de!==void 0&&de.update(Pe,he,l||a)}me&&me(X,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),p=null}let Ee=new RM;Ee.setAnimationLoop(ae),this.setAnimationLoop=function(X){me=X},this.dispose=function(){}}},dC=new Ie,OM=new We;OM.set(-1,0,0,0,1,0,0,0,1);function pC(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,$g(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(dC.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(OM),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mC(n,e,t,i){let s={},r={};function a(v,_){let y=_.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,_){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let w=_.program;i.updateUBOMapping(v,w);let M=e.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function c(v){let _=n.createBuffer(),y=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function l(v){let _=s[v.id],y=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,b=y.length;M<b;M++){let S=y[M];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)u(S[L],M,L,w);else u(S,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,y,w){if(h(v,_,y,w)===!0){let M=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let L=0;L<b.length;L++){let R=b[L],D=x(R,!0);f(R,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function f(v,_,y){typeof v=="number"||typeof v=="boolean"?_[y]=v:v.isMatrix3?(_[y]=v.elements[0],_[y+1]=v.elements[1],_[y+2]=v.elements[2],_[y+3]=0,_[y+4]=v.elements[3],_[y+5]=v.elements[4],_[y+6]=v.elements[5],_[y+7]=0,_[y+8]=v.elements[6],_[y+9]=v.elements[7],_[y+10]=v.elements[8],_[y+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-y),y):v.toArray(_,y)}function h(v,_,y,w){let M=v.value,b=_+"_"+y;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let S=w[b],L=!1;for(let R=0;R<M.length;R++)d(M[R],S,R)===!0&&(L=!0);return L}return d(M,w,b)}function d(v,_,y){if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:ArrayBuffer.isView(v)?_[y]=v.slice():_[y]=v.clone(),!0;{let w=_[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let _=v.uniforms,y=0,w=16;for(let b=0,S=_.length;b<S;b++){let L=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,D=L.length;R<D;R++){let N=L[R],C=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(_[b])||Array.isArray(N.value),B=y;for(let V=0,$=C.length;V<$;V++){let K=C[V],Q=x(K,k),me=y%w,ae=me%Q.boundary,Ee=me+ae;y+=ae,Ee!==0&&w-Ee<Q.storage&&(y+=w-Ee),V===0&&(B=y),y+=Q.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((y-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function x(v,_){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let _=v.target;_.removeEventListener("dispose",g),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var gC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rs=null;function bC(){return Rs===null&&(Rs=new _s(gC,16,16,Yr,vn),Rs.name="DFG_LUT",Rs.minFilter=kt,Rs.magFilter=kt,Rs.wrapS=Fi,Rs.wrapT=Fi,Rs.generateMipmaps=!1,Rs.needsUpdate=!0),Rs}var Ld=class{constructor(e={}){let{canvas:t=Q_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ti}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Kf,Xf,qf]),m=new Set([ti,ns,gc,za,Gf,Vf]),v=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,b=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,C=null,k=null,B=null;this._outputColorSpace=bt;let W=0,V=0,$=null,K=-1,Q=null,me=new Ge,ae=new Ge,Ee=null,X=new Me(0),he=0,fe=t.width,Pe=t.height,de=1,Ke=null,Qt=null,ke=new Ge(0,0,fe,Pe),pt=new Ge(0,0,fe,Pe),Dt=!1,it=new Ms,An=new Ef,Wt=!1,Ci=!1,Nt=new Ie,Ki=new I,Rn=new Ge,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Ii(){return $===null?de:1}let O=i;function Li(A,U){return t.getContext(A,U)}let Ft,Ut,oe,an,Oe,Xe,P,E,z,ee,Z,se,ce,Y,J,re,we,F,j,te,ie,pe,ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let U="webgl2";if(O=Li(U,A),O===null)throw Li(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Fe("WebGLRenderer: "+A.message),A}function Be(){Ft=new R2(O),Ft.init(),ie=new uC(O,Ft),Ut=new b2(O,Ft,e,ie),oe=new cC(O,Ft),Ut.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),C=O.createFramebuffer(),k=O.createFramebuffer(),B=O.createFramebuffer(),an=new I2(O),Oe=new j3,Xe=new lC(O,Ft,oe,Oe,Ut,ie,an),P=new A2(R),E=new PE(O),pe=new m2(O,E),z=new C2(O,E,an,pe),ee=new D2(O,z,E,pe,an),F=new L2(O,Ut,Xe),J=new x2(Oe),Z=new K3(R,P,Ft,Ut,pe,J),se=new pC(R,Oe),ce=new J3,Y=new nC(Ft),we=new p2(R,P,oe,ee,p,c),re=new oC(R,ee,Ut),ge=new mC(O,an,Ut,oe),j=new g2(O,Ft,an),te=new P2(O,Ft,an),an.programs=Z.programs,R.capabilities=Ut,R.extensions=Ft,R.properties=Oe,R.renderLists=ce,R.shadowMap=re,R.state=oe,R.info=an}x!==ti&&(L=new F2(x,t.width,t.height,o,s,r));let ne=new f0(R,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A===void 0||A===de||(de=A,this.setSize(fe,Pe,!1))},this.getSize=function(A){return A.set(fe,Pe)},this.setSize=function(A,U,q=!0){if(ne.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=A,Pe=U,t.width=Math.floor(A*de),t.height=Math.floor(U*de),q===!0&&(t.style.width=A+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(fe*de,Pe*de).floor()},this.setDrawingBufferSize=function(A,U,q){fe=A,Pe=U,de=q,t.width=Math.floor(A*q),t.height=Math.floor(U*q),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===ti){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy(ke)},this.setViewport=function(A,U,q,H){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,U,q,H),oe.viewport(me.copy(ke).multiplyScalar(Ii()).round())},this.getScissor=function(A){return A.copy(pt)},this.setScissor=function(A,U,q,H){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,U,q,H),oe.scissor(ae.copy(pt).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){oe.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){Ke=A},this.setTransparentSort=function(A){Qt=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let H=0;if(A){let G=!1;if($!==null){let le=$.texture.format;G=g.has(le)}if(G){let le=$.texture.type,Se=m.has(le),ue=we.getClearColor(),ye=we.getClearAlpha(),De=ue.r,ze=ue.g,st=ue.b;Se?(v[0]=De,v[1]=ze,v[2]=st,v[3]=ye,O.clearBufferuiv(O.COLOR,0,v)):(_[0]=De,_[1]=ze,_[2]=st,_[3]=ye,O.clearBufferiv(O.COLOR,0,_))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L!==null&&L.dispose(),we.dispose(),ce.dispose(),Y.dispose(),Xe.dispose(),Oe.dispose(),P.dispose(),ee.dispose(),z.dispose(),pe.dispose(),ge.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",vy),ne.removeEventListener("sessionend",yy),xa.stop()};function je(A){A.preventDefault(),Tl("WebGLRenderer: Context Lost."),D=!0}function Re(){Tl("WebGLRenderer: Context Restored."),D=!1;let A=an.autoReset,U=re.enabled,q=re.autoUpdate,H=re.needsUpdate,G=re.type;Be(),an.autoReset=A,re.enabled=U,re.autoUpdate=q,re.needsUpdate=H,re.type=G}function be(A){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ye(A){let U=A.target;U.removeEventListener("dispose",Ye),en(U)}function en(A){ji(A),Oe.remove(A)}function ji(A){let U=Oe.get(A).programs;U!==void 0&&(U.forEach(function(q){Z.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,H,G,le){U===null&&(U=fi);let Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,ue=bT(A,U,q,H,G);oe.setMaterial(H,Se);let ye=q.index,De=1;if(H.wireframe===!0){if(ye=z.getWireframeAttribute(q),ye===void 0)return;De=2}let ze=q.drawRange,st=q.attributes.position,Ae=ze.start*De,et=(ze.start+ze.count)*De;le!==null&&(Ae=Math.max(Ae,le.start*De),et=Math.min(et,(le.start+le.count)*De)),ye!==null?(Ae=Math.max(Ae,0),et=Math.min(et,ye.count)):st!=null&&(Ae=Math.max(Ae,0),et=Math.min(et,st.count));let qt=et-Ae;if(qt<0||qt===1/0)return;pe.setup(G,H,ue,q,ye);let Tt,yt=j;if(ye!==null&&(Tt=E.get(ye),yt=te,yt.setIndex(Tt)),G.isMesh)H.wireframe===!0?(oe.setLineWidth(H.wireframeLinewidth*Ii()),yt.setMode(O.LINES)):yt.setMode(O.TRIANGLES);else if(G.isLine){let Dn=H.linewidth;Dn===void 0&&(Dn=1),oe.setLineWidth(Dn*Ii()),G.isLineSegments?yt.setMode(O.LINES):G.isLineLoop?yt.setMode(O.LINE_LOOP):yt.setMode(O.LINE_STRIP)}else G.isPoints?yt.setMode(O.POINTS):G.isSprite&&yt.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))yt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Dn=G._multiDrawStarts,Te=G._multiDrawCounts,Hn=G._multiDrawCount,lt=ye?E.get(ye).bytesPerElement:1,va=Oe.get(H).currentProgram.getUniforms();for(let Nn=0;Nn<Hn;Nn++)va.setValue(O,"_gl_DrawID",Nn),yt.render(Dn[Nn]/lt,Te[Nn])}else if(G.isInstancedMesh)yt.renderInstances(Ae,qt,G.count);else if(q.isInstancedBufferGeometry){let Dn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,Dn);yt.renderInstances(Ae,qt,Te)}else yt.render(Ae,qt)};function xy(A,U,q,H){N!==null&&A.isNodeMaterial&&N.setObject(H,A),Wt===!0&&J.setState(A,q,!1),A.transparent===!0&&A.side===gt&&A.forceSinglePass===!1?(A.side=cn,A.needsUpdate=!0,cl(A,U,H),A.side=Qn,A.needsUpdate=!0,cl(A,U,H),A.side=gt):cl(A,U,H)}this.compile=function(A,U,q=null){q===null&&(q=A),N!==null&&N.renderStart(A,U,q),M=Y.get(q),M.init(U),S.push(M),q.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Ci=this.localClippingEnabled,Wt=J.init(this.clippingPlanes,Ci),Wt===!0&&J.setGlobalState(this.clippingPlanes,U),N!==null&&re.render(M.state.shadowsArray,q,U);let H=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let le=G.material;if(le)if(Array.isArray(le))for(let Se=0;Se<le.length;Se++){let ue=le[Se];xy(ue,q,U,G),H.add(ue)}else xy(le,q,U,G),H.add(le)}),M=S.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(A,U,q=null){let H=this.compile(A,U,q);return new Promise(G=>{function le(){if(H.forEach(function(Se){let ye=Oe.get(Se).currentProgram;(ye===void 0||ye.isReady())&&H.delete(Se)}),H.size===0){G(A);return}setTimeout(le,10)}Ft.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Um=null;function mT(A){Um&&Um(A)}function vy(){xa.stop()}function yy(){xa.start()}let xa=new RM;xa.setAnimationLoop(mT),typeof self<"u"&&xa.setContext(self),this.setAnimationLoop=function(A){Um=A,ne.setAnimationLoop(A),A===null?xa.stop():xa.start()},ne.addEventListener("sessionstart",vy),ne.addEventListener("sessionend",yy),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(A,U);let q=ne.enabled===!0&&ne.isPresenting===!0,H=L!==null&&($===null||q)&&L.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,$),M=Y.get(A,S.length),M.init(U),M.state.textureUnits=Xe.getTextureUnits(),S.push(M),Nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?An.setFromArrayCamera(U):it.setFromProjectionMatrix(Nt,Ui,U.reversedDepth),Ci=this.localClippingEnabled,Wt=J.init(this.clippingPlanes,Ci),w=ce.get(A,b.length),w.init(),b.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Se=R.xr.getDepthSensingMesh();Se!==null&&km(Se,U,-1/0,R.sortObjects)}km(A,U,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(Ke,Qt),Pi=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Pi&&we.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&J.beginShadows();let G=M.state.shadowsArray;if(re.render(G,A,U),Wt===!0&&J.endShadows(),(H&&L.hasRenderPass())===!1){let Se=w.opaque,ue=w.transmissive;if(M.setupLights(),U.isArrayCamera){let ye=U.cameras;if(ue.length>0)for(let De=0,ze=ye.length;De<ze;De++){let st=ye[De];My(Se,ue,A,st)}Pi&&we.render(A);for(let De=0,ze=ye.length;De<ze;De++){let st=ye[De];_y(w,A,st,st.viewport)}}else ue.length>0&&My(Se,ue,A,U),Pi&&we.render(A),_y(w,A,U)}$!==null&&V===0&&(Xe.updateMultisampleRenderTarget($),Xe.updateRenderTargetMipmap($)),H&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),pe.resetDefaultState(),K=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],Xe.setTextureUnits(M.state.textureUnits),Wt===!0&&J.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,N!==null&&N.renderEnd()};function km(A,U,q,H){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Se=U.isArrayCamera?An:it;if(!A.frustumCulled||A.intersectsFrustum(Se)){H&&Rn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);let ue=ee.update(A),ye=A.material;ye.visible&&w.push(A,ue,ye,q,Rn.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Se=U.isArrayCamera?An:it;if(!A.frustumCulled||A.intersectsFrustum(Se)){let ue=ee.update(A),ye=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rn.copy(A.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Rn.copy(ue.boundingSphere.center)),Rn.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(ye)){let De=ue.groups;for(let ze=0,st=De.length;ze<st;ze++){let Ae=De[ze],et=ye[Ae.materialIndex];et&&et.visible&&w.push(A,ue,et,q,Rn.z,Ae,U)}}else ye.visible&&w.push(A,ue,ye,q,Rn.z,null,U)}}}let le=A.children;for(let Se=0,ue=le.length;Se<ue;Se++)km(le[Se],U,q,H)}function _y(A,U,q,H){let{opaque:G,transmissive:le,transparent:Se}=A;M.setupLightsView(q),Wt===!0&&J.setGlobalState(R.clippingPlanes,q),H&&oe.viewport(me.copy(H)),G.length>0&&Ih(G,U,q),le.length>0&&Ih(le,U,q),Se.length>0&&Ih(Se,U,q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function My(A,U,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Ae=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Bt(1,1,{generateMipmaps:!0,type:Ae?vn:ti,minFilter:Bi,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let le=M.state.transmissionRenderTarget[H.id],Se=H.viewport||me;le.setSize(Se.z*R.transmissionResolutionScale,Se.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),ye=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(le),R.getClearColor(X),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Pi&&we.render(q);let ze=R.toneMapping;R.toneMapping=ei;let st=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),Wt===!0&&J.setGlobalState(R.clippingPlanes,H),Ih(A,q,H),Xe.updateMultisampleRenderTarget(le),Xe.updateRenderTargetMipmap(le),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let et=0,qt=U.length;et<qt;et++){let Tt=U[et],{object:yt,geometry:Dn,material:Te,group:Hn}=Tt;if(Te.side===gt&&yt.layers.test(H.layers)){let lt=Te.side;Te.side=cn,Te.needsUpdate=!0,wy(yt,q,H,Dn,Te,Hn),Te.side=lt,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(Xe.updateMultisampleRenderTarget(le),Xe.updateRenderTargetMipmap(le))}R.setRenderTarget(ue,ye,De),R.setClearColor(X,he),st!==void 0&&(H.viewport=st),R.toneMapping=ze}function Ih(A,U,q){let H=U.isScene===!0?U.overrideMaterial:null;for(let G=0,le=A.length;G<le;G++){let Se=A[G],{object:ue,geometry:ye,group:De}=Se,ze=Se.material;ze.allowOverride===!0&&H!==null&&(ze=H),ue.layers.test(q.layers)&&wy(ue,U,q,ye,ze,De)}}function wy(A,U,q,H,G,le){N!==null&&G.isNodeMaterial&&N.setObject(A,G),A.onBeforeRender(R,U,q,H,G,le),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(R,U,q,H,A,le),G.transparent===!0&&G.side===gt&&G.forceSinglePass===!1?(G.side=cn,G.needsUpdate=!0,R.renderBufferDirect(q,U,H,G,A,le),G.side=Qn,G.needsUpdate=!0,R.renderBufferDirect(q,U,H,G,A,le),G.side=gt):R.renderBufferDirect(q,U,H,G,A,le),A.onAfterRender(R,U,q,H,G,le)}function Sy(A){let U=0;for(let q of A)q.texture!==null&&U++;return U}function cl(A,U,q){U.isScene!==!0&&(U=fi);let H=Oe.get(A),G=M.state.lights,le=M.state.shadowsArray,Se=G.state.version,ue=Z.getParameters(A,G.state,le,U,q,M.state.lightProbeGridArray),ye=Z.getProgramCacheKey(ue),De=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=P.get(A.envMap||H.environment,ze),H.envMapRotation=H.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",Ye),De=new Map,H.programs=De,H.programVariants=new Map);let st=De.get(ye);if(st!==void 0){if(H.currentProgram===st&&H.lightsStateVersion===Se)return Ey(A,ue),st}else ue.uniforms=Z.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,q,ue),A.onBeforeCompile(ue,R),st=Z.acquireProgram(ue,ye),De.set(ye,st),H.uniforms=ue.uniforms;let Ae=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ae.clippingPlanes=J.uniform),Ey(A,ue),H.needsLights=vT(A),H.lightsStateVersion=Se,H.needsLights&&(Ae.ambientLightColor.value=G.state.ambient,Ae.sunLights.value=G.state.sun,Ae.sunLightShadows.value=G.state.sunShadow,Ae.directionalLights.value=G.state.directional,Ae.directionalLightShadows.value=G.state.directionalShadow,Ae.spotLights.value=G.state.spot,Ae.spotLightShadows.value=G.state.spotShadow,Ae.rectAreaLights.value=G.state.rectArea,Ae.ltc_1.value=G.state.rectAreaLTC1,Ae.ltc_2.value=G.state.rectAreaLTC2,Ae.pointLights.value=G.state.point,Ae.pointLightShadows.value=G.state.pointShadow,Ae.hemisphereLights.value=G.state.hemi,Ae.sunShadowMatrix.value=G.state.sunShadowMatrix,Ae.sunShadowCascade.value=G.state.sunShadowCascade,Ae.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ae.spotLightMatrix.value=G.state.spotLightMatrix,Ae.spotLightMap.value=G.state.spotLightMap,Ae.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=Sy(M.state.lightProbeGridArray),H.currentProgram=st,H.uniformsList=null,st}function gT(A,U,q,H,G){let le=Oe.get(A),Se=le.currentProgram.id+","+H+","+G,ue=le.programVariants.get(Se);return ue===void 0?(ue=cl(A,U,q),le.programVariants.set(Se,ue)):(le.currentProgram=ue,le.uniformsList=null,le.outputColorSpace=H,le.toneMapping=G),ue}function Ty(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=xc.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Ey(A,U){let q=Oe.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function bT(A,U,q,H,G){U.isScene!==!0&&(U=fi),Xe.resetTextureUnits();let le=U.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,ue=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ze.workingColorSpace,ye=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=P.get(H.envMap||Se,ye),ze=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,st=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,qt=!!q.morphAttributes.color,Tt=ei;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Tt=R.toneMapping);let yt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Dn=yt!==void 0?yt.length:0,Te=Oe.get(H),Hn=M.state.lights;if(Wt===!0&&(Ci===!0||A!==Q)){let Rt=A===Q&&H.id===K;J.setState(H,A,Rt)}let lt=!1,va=!1;H.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Hn.state.version||G.isBatchedMesh&&Te.batching===!1||!G.isBatchedMesh&&Te.batching===!0||G.isBatchedMesh&&Te.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Te.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Te.instancing===!1||!G.isInstancedMesh&&Te.instancing===!0||G.isSkinnedMesh&&Te.skinning===!1||!G.isSkinnedMesh&&Te.skinning===!0||G.isInstancedMesh&&Te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Te.instancingMorph===!1&&G.morphTexture!==null||Te.envMap!==De||H.fog===!0&&Te.fog!==le||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==ze||Te.vertexTangents!==st||Te.morphTargets!==Ae||Te.morphNormals!==et||Te.morphColors!==qt||Te.morphTargetsCount!==Dn||Te.numLightProbeGrids!==Sy(M.state.lightProbeGridArray)?lt=!0:(Te.outputColorSpace!==ue||Te.toneMapping!==Tt)&&(va=!0):(lt=!0,Te.__version=H.version);let Nn=Te.currentProgram;(lt===!0||va===!0)&&(Nn=va===!0?gT(H,U,G,ue,Tt):cl(H,U,G),N&&H.isNodeMaterial&&N.onUpdateProgram(H,Nn,Te));let Lh=!1,kr=!1,ya=!1,ot=Nn.getUniforms(),bn=Te.uniforms;if(oe.useProgram(Nn.program)&&(Lh=!0,kr=!0,ya=!0),H.id!==K&&(K=H.id,kr=!0),Lh||Q!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(O,"projectionMatrix",A.projectionMatrix),ot.setValue(O,"viewMatrix",A.matrixWorldInverse);let on=ot.map.cameraPosition;on!==void 0&&on.setValue(O,Ki.setFromMatrixPosition(A.matrixWorld)),Ut.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ot.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,kr=!0,ya=!0)}if(Te.needsLights&&(Hn.state.sunShadowMap.length>0&&ot.setValue(O,"sunShadowMap",Hn.state.sunShadowMap,Xe),Hn.state.directionalShadowMap.length>0&&ot.setValue(O,"directionalShadowMap",Hn.state.directionalShadowMap,Xe),Hn.state.spotShadowMap.length>0&&ot.setValue(O,"spotShadowMap",Hn.state.spotShadowMap,Xe),Hn.state.pointShadowMap.length>0&&ot.setValue(O,"pointShadowMap",Hn.state.pointShadowMap,Xe)),G.isSkinnedMesh){ot.setOptional(O,G,"bindMatrix"),ot.setOptional(O,G,"bindMatrixInverse");let Rt=G.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ot.setValue(O,"boneTexture",Rt.boneTexture,Xe))}G.isBatchedMesh&&(ot.setOptional(O,G,"batchingTexture"),ot.setValue(O,"batchingTexture",G._matricesTexture,Xe),ot.setOptional(O,G,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",G._indirectTexture,Xe),ot.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",G._colorsTexture,Xe));let Yi=q.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&F.update(G,q,Nn),(kr||Te.receiveShadow!==G.receiveShadow)&&(Te.receiveShadow=G.receiveShadow,ot.setValue(O,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(bn.envMapIntensity.value=U.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=bC()),kr){if(ot.setValue(O,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&xT(bn,ya),le&&H.fog===!0&&se.refreshFogUniforms(bn,le),se.refreshMaterialUniforms(bn,H,de,Pe,M.state.transmissionRenderTarget[A.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Rt=y,on=0;for(let hs of M.state.lightProbeGridArray)hs.texture!==null&&(Rt.textures[on]=hs.texture,Rt.min[on]=hs.boundingBox.min,Rt.max[on]=hs.boundingBox.max,Rt.resolution[on]=hs.resolution,Rt.intensity[on]=hs.intensity,on++);for(let hs in Rt)Rt[hs].length=on;bn.probesSH.value=Rt.textures,bn.probesMin.value=Rt.min,bn.probesMax.value=Rt.max,bn.probesResolution.value=Rt.resolution,bn.probesIntensity.value=Rt.intensity}xc.upload(O,Ty(Te),bn,Xe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(xc.upload(O,Ty(Te),bn,Xe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ot.setValue(O,"center",G.center),ot.setValue(O,"modelViewMatrix",G.modelViewMatrix),ot.setValue(O,"normalMatrix",G.normalMatrix),ot.setValue(O,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Rt=H.uniformsGroups;for(let on=0,hs=Rt.length;on<hs;on++){let Ry=Rt[on];ge.update(Ry,Nn),ge.bind(Ry,Nn)}}return Nn}function xT(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function vT(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,U,q){let H=Oe.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=U,Oe.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=Oe.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){$=A,W=U,V=q;let H=null,G=!1,le=!1;if(A){let ue=Oe.get(A);if(ue.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(O.FRAMEBUFFER,ue.__webglFramebuffer),me.copy(A.viewport),ae.copy(A.scissor),Ee=A.scissorTest,oe.viewport(me),oe.scissor(ae),oe.setScissorTest(Ee),K=-1;return}else if(ue.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(ue.__hasExternalTextures)Xe.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(ue.__boundDepthTexture!==ze){if(ze!==null&&Oe.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}let ye=A.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(le=!0);let De=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[U])?H=De[U][q]:H=De[U],G=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?H=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[q]:H=De,me.copy(A.viewport),ae.copy(A.scissor),Ee=A.scissorTest}else me.copy(ke).multiplyScalar(de).round(),ae.copy(pt).multiplyScalar(de).round(),Ee=Dt;if(q!==0&&(H=C),oe.bindFramebuffer(O.FRAMEBUFFER,H)&&oe.drawBuffers(A,H),oe.viewport(me),oe.scissor(ae),oe.setScissorTest(Ee),G){let ue=Oe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,q)}else if(le){let ue=U;for(let ye=0;ye<A.textures.length;ye++){let De=Oe.get(A.textures[ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ye,De.__webglTexture,q,ue)}}else if(A!==null&&q!==0){let ue=Oe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,q)}K=-1};function Ay(A){let U=Oe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ut.textureFormatReadable(A.format),U.__typeReadable=Ut.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,H,G,le,Se,ue=0){if(!(A&&A.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),Array.isArray(ye)&&(ye=ye[0]),ye){let De=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,ye);try{let ze=A.textures[ue],st=ze.format,Ae=ze.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let et=Ay(ze);if(et.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-H&&q>=0&&q<=A.height-G&&O.readPixels(U,q,H,G,ie.convert(st),ie.convert(Ae),le)}finally{oe.bindFramebuffer(O.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,H,G,le,Se,ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=A.width-H&&q>=0&&q<=A.height-G){let De=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,ye);let ze=A.textures[ue],st=ze.format,Ae=ze.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let et=Ay(ze);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,qt),O.bufferData(O.PIXEL_PACK_BUFFER,le.byteLength,O.STREAM_READ),O.readPixels(U,q,H,G,ie.convert(st),ie.convert(Ae),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(O.READ_FRAMEBUFFER,De);let Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await tM(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,qt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,le),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(qt),O.deleteSync(Tt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let H=Math.pow(2,-q),G=Math.floor(A.image.width*H),le=Math.floor(A.image.height*H),Se=U!==null?U.x:0,ue=U!==null?U.y:0;Xe.setTexture2D(A,0),oe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Se,ue,G,le),oe.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,H=null,G=0,le=0){let Se,ue,ye,De,ze,st,Ae,et,qt,Tt=A.isCompressedTexture?A.mipmaps[le]:A.image;if(q!==null)Se=q.max.x-q.min.x,ue=q.max.y-q.min.y,ye=q.isBox3?q.max.z-q.min.z:1,De=q.min.x,ze=q.min.y,st=q.isBox3?q.min.z:0;else{let ot=Math.pow(2,-G);Se=Math.floor(A.width*ot),ue=Math.floor(A.height*ot),A.isDataArrayTexture?ye=Tt.depth:A.isData3DTexture?ye=Math.floor(Tt.depth*ot):ye=1,De=0,ze=0,st=0}H!==null?(Ae=H.x,et=H.y,qt=H.z):(Ae=0,et=0,qt=0);let yt=ie.convert(U.format),Dn=ie.convert(U.type),Te;U.isData3DTexture?(Xe.setTexture3D(U,0),Te=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xe.setTexture2DArray(U,0),Te=O.TEXTURE_2D_ARRAY):(Xe.setTexture2D(U,0),Te=O.TEXTURE_2D),oe.activeTexture(O.TEXTURE0),oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Hn=oe.getParameter(O.UNPACK_ROW_LENGTH),lt=oe.getParameter(O.UNPACK_IMAGE_HEIGHT),va=oe.getParameter(O.UNPACK_SKIP_PIXELS),Nn=oe.getParameter(O.UNPACK_SKIP_ROWS),Lh=oe.getParameter(O.UNPACK_SKIP_IMAGES);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,De),oe.pixelStorei(O.UNPACK_SKIP_ROWS,ze),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,st);let kr=A.isDataArrayTexture||A.isData3DTexture,ya=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ot=Oe.get(A),bn=Oe.get(U),Yi=Oe.get(ot.__renderTarget),Rt=Oe.get(bn.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Yi.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let on=0;on<ye;on++)kr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,G,st+on),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,le,qt+on)),O.blitFramebuffer(De,ze,De+Se,ze+ue,Ae,et,Ae+Se,et+ue,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Oe.has(A)){let ot=Oe.get(A),bn=Oe.get(U);oe.bindFramebuffer(O.READ_FRAMEBUFFER,k),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Yi=0;Yi<ye;Yi++)kr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.__webglTexture,G,st+Yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ot.__webglTexture,G),ya?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bn.__webglTexture,le,qt+Yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bn.__webglTexture,le),G!==0?O.blitFramebuffer(De,ze,De+Se,ze+ue,Ae,et,Ae+Se,et+ue,O.COLOR_BUFFER_BIT,O.NEAREST):ya?O.copyTexSubImage3D(Te,le,Ae,et,qt+Yi,De,ze,Se,ue):O.copyTexSubImage2D(Te,le,Ae,et,De,ze,Se,ue);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ya?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Te,le,Ae,et,qt,Se,ue,ye,yt,Dn,Tt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,le,Ae,et,qt,Tt.width,Tt.height,ye,yt,Tt.data):O.texSubImage3D(Te,le,Ae,et,qt,Se,ue,ye,yt,Dn,Tt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,le,Ae,et,Se,ue,yt,Dn,Tt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,le,Ae,et,Tt.width,Tt.height,yt,Tt.data):O.texSubImage2D(O.TEXTURE_2D,le,Ae,et,Se,ue,yt,Dn,Tt);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Hn),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,lt),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,va),oe.pixelStorei(O.UNPACK_SKIP_ROWS,Nn),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,Lh),le===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),oe.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){W=0,V=0,$=null,oe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var xC=new Float64Array(1),FF=new Int32Array(xC.buffer);function d0(n,e){if(e===Wg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===bc||e===nu){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===bc)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function BM(n){let e=new Map,t=new Map,i=n.clone();return zM(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function zM(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)zM(n.children[i],e.children[i],t)}var Fd=class extends Ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new y0(t)}),this.register(function(t){return new _0(t)}),this.register(function(t){return new M0(t)}),this.register(function(t){return new I0(t)}),this.register(function(t){return new L0(t)}),this.register(function(t){return new D0(t)}),this.register(function(t){return new S0(t)}),this.register(function(t){return new T0(t)}),this.register(function(t){return new E0(t)}),this.register(function(t){return new A0(t)}),this.register(function(t){return new v0(t)}),this.register(function(t){return new R0(t)}),this.register(function(t){return new w0(t)}),this.register(function(t){return new P0(t)}),this.register(function(t){return new C0(t)}),this.register(function(t){return new b0(t)}),this.register(function(t){return new Ud(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ud(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new N0(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ur.extractUrlBase(e);a=ur.resolveURL(l,this.path)}else a=ur.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new oc(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===qM){try{a[$e.KHR_BINARY_GLTF]=new F0(e)}catch(f){s&&s(f);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new G0(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case $e.KHR_MATERIALS_UNLIT:a[f]=new x0;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[f]=new U0(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[f]=new k0;break;case $e.KHR_MESH_QUANTIZATION:a[f]=new O0;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function vC(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Gt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},b0=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Me(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Vn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ts(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hl(u),l.distance=f;break;case"spot":l=new zl(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Is(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},x0=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,i){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},v0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},y0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(s)}},_0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},M0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},w0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},S0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,bt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},T0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},E0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}},A0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},R0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],Vn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,bt)),Promise.all(s)}},C0=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},P0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},I0=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},L0=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},D0=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},Ud=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},N0=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==zi.TRIANGLES&&l.mode!==zi.TRIANGLE_STRIP&&l.mode!==zi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let p of f){let x=new Ie,g=new I,m=new nn,v=new I(1,1,1),_=new La(p.geometry,p.material,h);for(let w=0;w<h;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&v.fromBufferAttribute(c.SCALE,w),_.setMatrixAt(w,x.compose(g,m,v));let y=null;for(let w in c)if(w==="_COLOR_0"){let M=c[w];_.instanceColor=new Oi(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let b=_.geometry;y=new mt,y.name=b.name;for(let S in b.attributes)y.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)y.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&y.setIndex(b.index),y.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)y.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(y.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(y.boundingSphere=b.boundingSphere.clone()),y.drawRange.start=b.drawRange.start,y.drawRange.count=b.drawRange.count,y.userData=Object.assign({},b.userData),_.geometry=y}let M=c[w];y.setAttribute(w,new Oi(M.array,M.itemSize,M.normalized))}zt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},qM="glTF",lu=12,HM={JSON:1313821514,BIN:5130562},F0=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lu),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qM)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-lu,r=new DataView(e,lu),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===HM.JSON){let l=new Uint8Array(e,lu+a,o);this.content=i.decode(l)}else if(c===HM.BIN){let l=lu+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},U0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=z0[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=z0[u]||u.toLowerCase();if(a[u]!==void 0){let h=i.accessors[e.attributes[u]],d=Mc[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}f(d)},o,l,Vn,h)})})}},k0=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},O0=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},kd=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,f=(i-t)/u,h=f*f,d=h*f,p=e*l,x=p-l,g=-2*d+3*h,m=d-h,v=1-g,_=m-h+f;for(let y=0;y!==o;y++){let w=a[x+y+o],M=a[x+y+c]*u,b=a[p+y+o],S=a[p+y]*u;r[y]=v*w+_*M+g*b+m*S}return r}},yC=new nn,B0=class extends kd{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return yC.fromArray(r).normalize().toArray(r),r}},zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mc={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},GM={9728:ut,9729:kt,9984:mc,9985:zf,9986:Yl,9987:Bi},VM={33071:Fi,33648:Ko,10497:ms},p0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},z0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Jr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_C={CUBICSPLINE:void 0,LINEAR:Aa,STEP:Ea},m0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function MC(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Pn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),n.DefaultMaterial}function Ga(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Is(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wC(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(i){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function SC(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function TC(n){let e,t=n.extensions&&n.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+g0(t.attributes):e=n.indices+":"+g0(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+g0(n.targets[i]);return e}function g0(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function H0(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function EC(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var AC=new Ie,G0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vC,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Ol(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Gl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oc(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ga(r,o,s),Is(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(ur.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=p0[s.type],o=Mc[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new rt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=p0[s.type],l=Mc[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(h/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(v);_||(x=new l(o,m*d,s.count*d/u),_=new Ca(x,d/u),t.cache.add(v,_)),g=new Wr(_,c,h%d/u,p)}else o===null?x=new l(s.count*c):x=new l(o,h,s.count*c),g=new rt(x,c,p);if(s.sparse!==void 0){let m=p0.SCALAR,v=Mc[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new v(a[1],_,s.sparse.count*m),M=new l(a[2],y,s.sparse.count*c);o!==null&&(g=new rt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,S=w.length;b<S;b++){let L=w[b];if(g.setX(L,M[b*c]),c>=2&&g.setY(L,M[b*c+1]),c>=3&&g.setZ(L,M[b*c+2]),c>=4&&g.setW(L,M[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=GM[h.magFilter]||kt,u.minFilter=GM[h.minFilter]||Bi,u.wrapS=VM[h.wrapS]||ms,u.wrapT=VM[h.wrapT]||ms,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ut&&u.minFilter!==kt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Ot(g);m.needsUpdate=!0,d(m)}),t.load(ur.resolveURL(h,r.path),x,void 0,p)})})}let f=u.then(function(h){return l===!0&&o.revokeObjectURL(c),Is(h,a),h.userData.mimeType=a.mimeType||EC(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new ic,Wn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new nc,Wn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Pn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){let f=s[$e.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Vn),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,bt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=gt);let u=r.alphaMode||m0.OPAQUE;if(u===m0.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===m0.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Jt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Jt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Jt){let f=r.emissiveFactor;o.emissive=new Me().setRGB(f[0],f[1],f[2],Vn)}return r.emissiveTexture!==void 0&&a!==Jt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,bt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Is(f,r),t.associations.set(f,{materials:e}),r.extensions&&Ga(s,f,r),f})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return WM(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=TC(l),f=s[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=WM(new mt,l,t),l.mode===zi.TRIANGLE_STRIP?h=h.then(d=>d0(d,nu)):l.mode===zi.TRIANGLE_FAN&&(h=h.then(d=>d0(d,bc))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?MC(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=a[d],m,v=l[d];if(g.mode===zi.TRIANGLES||g.mode===zi.TRIANGLE_STRIP||g.mode===zi.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&y?new Pa(x,v):new tt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===zi.LINES)m=new Cl(x,v);else if(g.mode===zi.LINE_STRIP)m=new Da(x,v);else if(g.mode===zi.LINE_LOOP)m=new Pl(x,v);else if(g.mode===zi.POINTS)m=new ws(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&SC(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Is(m,r),g.extensions&&Ga(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Ga(s,f[0],r),f[0];let h=new ct;r.extensions&&Ga(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Xt(Ed.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new es(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Is(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let h=new Ie;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ia(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let _=0,y=h.length;_<y;_++){let w=h[_],M=d[_],b=p[_],S=x[_],L=g[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=i._createAnimationTracks(w,M,b,S,L);if(R)for(let D=0;D<R.length;D++)m.push(R[D])}let v=new kl(r,void 0,m);return Is(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,AC)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new I().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new qr:l.length>1?u=new ct:l.length===1?u=l[0]:u=new zt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Is(u,r),r.extensions&&Ga(i,u,r),r.matrix!==void 0){let f=new Ie;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new ct;i.name&&(r.name=s.createUniqueName(i.name)),Is(r,i),i.extensions&&Ga(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?r.add(BM(h)):r.add(h)}let l=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Wn||h instanceof Ot)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Jr[r.path]===Jr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Jr[r.path]){case Jr.weights:u=or;break;case Jr.rotation:u=cr;break;case Jr.translation:case Jr.scale:u=Xr;break;default:i.itemSize===1?u=or:u=Xr;break}let f=s.interpolation!==void 0?_C[s.interpolation]:Aa,h=this._getArrayFromAccessor(i);for(let d=0,p=c.length;d<p;d++){let x=new u(c[d]+"."+Jr[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=H0(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof cr?B0:kd;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function RC(n,e,t){let i=e.attributes,s=new Kt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let u=H0(Mc[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let x=H0(Mc[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Ht;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function WM(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=z0[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return Ze.workingColorSpace!==Vn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Is(n,e),RC(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?wC(n,e.targets,t):n})}var XM=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var y=m.charCodeAt(_);v[_]=y>96?y-97:y>64?y-39:y+4}for(var w=0,_=0;_<m.length;++_)v[w++]=v[_]<60?i[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,w)}function c(m,v,_,y,w,M,b){var S=m.exports.sbrk,L=y+3&-4,R=S(L*w),D=S(M.length),N=new Uint8Array(m.exports.memory.buffer);N.set(M,D);var C=v(R,y,w,D,M.length);if(C==0&&b&&b(R,L,w),_.set(N.subarray(R,R+y*w)),S(R-S(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var y=_.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),_=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(_),w=f.length;w<m;++w)f[w]=d(y);for(var w=m;w<f.length;++w)f[w].object.postMessage({});f.length=m,URL.revokeObjectURL(y)}function x(m,v,_,y,w){for(var M=f[0],b=1;b<f.length;++b)f[b].pending<M.pending&&(M=f[b]);return new Promise(function(S,L){var R=new Uint8Array(_),D=++h;M.pending+=m,M.requests[D]={resolve:S,reject:L},M.object.postMessage({id:D,count:m,size:v,source:R,mode:y,filter:w},[R.buffer])})}function g(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);c(_,_.exports[v.mode],y,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,_,y,w){c(r,r.exports.meshopt_decodeVertexBuffer,m,v,_,y,r.exports[l[w]])},decodeIndexBuffer:function(m,v,_,y){c(r,r.exports.meshopt_decodeIndexBuffer,m,v,_,y)},decodeIndexSequence:function(m,v,_,y){c(r,r.exports.meshopt_decodeIndexSequence,m,v,_,y)},decodeGltfBuffer:function(m,v,_,y,w,M){c(r,r.exports[u[w]],m,v,_,y,r.exports[l[M]])},decodeGltfBufferAsync:function(m,v,_,y,w){return f.length>0?x(m,v,_,u[y],l[w]):a.then(function(){var M=new Uint8Array(m*v);return c(r,r.exports[u[y]],M,m,v,_,r.exports[l[w]]),M})}}})();var pr=class{constructor(e=new I(0,0,0),t=new I(0,1,0),i=1){this.start=e,this.end=t,this.radius=i}clone(){return new this.constructor().copy(this)}set(e,t,i){return this.start.copy(e),this.end.copy(t),this.radius=i,this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this.radius=e.radius,this}getCenter(e){return e.copy(this.end).add(this.start).multiplyScalar(.5)}translate(e){return this.start.add(e),this.end.add(e),this}intersectsBox(e){return V0(this.start.x,this.start.y,this.end.x,this.end.y,e.min.x,e.max.x,e.min.y,e.max.y,this.radius)&&V0(this.start.x,this.start.z,this.end.x,this.end.z,e.min.x,e.max.x,e.min.z,e.max.z,this.radius)&&V0(this.start.y,this.start.z,this.end.y,this.end.z,e.min.y,e.max.y,e.min.z,e.max.z,this.radius)}};function V0(n,e,t,i,s,r,a,o,c){return(s-n<c||s-t<c)&&(n-r<c||t-r<c)&&(a-e<c||a-i<c)&&(e-o<c||i-o<c)}var is=new I,uu=new I,Od=new I,hu=new I,Xn=new Cn,W0=new hc,CC=new hc,Bd=new Kt,zd=new Ht,fu=new pr,KM=new I,PC=new I,IC=new I,LC=new I,jM=1e-10;function DC(n,e,t=null,i=null){let s=PC.copy(n.end).sub(n.start),r=IC.copy(e.end).sub(e.start),a=LC.copy(e.start).sub(n.start),o=s.dot(r),c=s.dot(s),l=r.dot(r),u=r.dot(a),f=s.dot(a),h,d,p=c*l-o*o;if(Math.abs(p)<jM){let x=-u/l,g=(o-u)/l;h=Math.abs(x-.5)<Math.abs(g-.5)?0:1}else h=(f*l-u*o)/p;h=Math.max(0,Math.min(1,h)),d=(h*o-u)/l,(d<0||d>1)&&(d=Math.max(0,Math.min(1,d)),c>jM&&(h=Math.max(0,Math.min(1,(d*o+f)/c)))),t&&t.copy(s).multiplyScalar(h).add(n.start),i&&i.copy(r).multiplyScalar(d).add(e.start)}var Hd=class n{constructor(e){this.box=e,this.bounds=new Kt,this.layers=new Vr,this.trianglesPerLeaf=8,this.maxLevel=16,this.subTrees=[],this.triangles=[]}addTriangle(e){return this.bounds.min.x=Math.min(this.bounds.min.x,e.a.x,e.b.x,e.c.x),this.bounds.min.y=Math.min(this.bounds.min.y,e.a.y,e.b.y,e.c.y),this.bounds.min.z=Math.min(this.bounds.min.z,e.a.z,e.b.z,e.c.z),this.bounds.max.x=Math.max(this.bounds.max.x,e.a.x,e.b.x,e.c.x),this.bounds.max.y=Math.max(this.bounds.max.y,e.a.y,e.b.y,e.c.y),this.bounds.max.z=Math.max(this.bounds.max.z,e.a.z,e.b.z,e.c.z),this.triangles.push(e),this}calcBox(){return this.box=this.bounds.clone(),this.box.min.x-=.01,this.box.min.y-=.01,this.box.min.z-=.01,this}split(e){if(!this.box)return;let t=[],i=uu.copy(this.box.max).sub(this.box.min).multiplyScalar(.5);for(let r=0;r<2;r++)for(let a=0;a<2;a++)for(let o=0;o<2;o++){let c=new Kt,l=is.set(r,a,o);c.min.copy(this.box.min).add(l.multiply(i)),c.max.copy(c.min).add(i);let u=new n(c);u.trianglesPerLeaf=this.trianglesPerLeaf,u.maxLevel=this.maxLevel,t.push(u)}let s;for(;s=this.triangles.pop();)for(let r=0;r<t.length;r++)t[r].box.intersectsTriangle(s)&&t[r].triangles.push(s);for(let r=0;r<t.length;r++){let a=t[r].triangles.length;a>this.trianglesPerLeaf&&e<this.maxLevel&&t[r].split(e+1),a!==0&&this.subTrees.push(t[r])}return this}build(){return this.calcBox(),this.split(0),this}getRayTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getRayTriangles(e,t)}}triangleCapsuleIntersect(e,t){t.getPlane(Xn);let i=Xn.distanceToPoint(e.start)-e.radius,s=Xn.distanceToPoint(e.end)-e.radius;if(i>0&&s>0||i<-e.radius&&s<-e.radius)return!1;let r=Math.abs(i/(Math.abs(i)+Math.abs(s))),a=is.copy(e.start).lerp(e.end,r);if(t.containsPoint(a))return{normal:Xn.normal.clone(),point:a.clone(),depth:Math.abs(Math.min(i,s))};let o=e.radius*e.radius,c=W0.set(e.start,e.end),l=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let u=0;u<l.length;u++){let f=CC.set(l[u][0],l[u][1]);if(DC(c,f,Od,hu),Od.distanceToSquared(hu)<o)return{normal:Od.clone().sub(hu).normalize(),point:hu.clone(),depth:e.radius-Od.distanceTo(hu)}}return!1}triangleBoxIntersect(e,t){if(Math.max(t.a.x,t.b.x,t.c.x)<e.min.x||Math.min(t.a.x,t.b.x,t.c.x)>e.max.x||Math.max(t.a.y,t.b.y,t.c.y)<e.min.y||Math.min(t.a.y,t.b.y,t.c.y)>e.max.y||Math.max(t.a.z,t.b.z,t.c.z)<e.min.z||Math.min(t.a.z,t.b.z,t.c.z)>e.max.z||!e.intersectsTriangle(t))return!1;t.getPlane(Xn),is.x=Xn.normal.x>0?e.min.x:e.max.x,is.y=Xn.normal.y>0?e.min.y:e.max.y,is.z=Xn.normal.z>0?e.min.z:e.max.z;let i=Xn.distanceToPoint(is),s={depth:-i,normal:Xn.normal.clone(),point:is.clone()};return s.point.addScaledVector(s.normal,-i),s}triangleSphereIntersect(e,t){if(t.getPlane(Xn),!e.intersectsPlane(Xn))return!1;let i=e.radius*e.radius,s=Xn.projectPoint(e.center,is);if(t.containsPoint(e.center))return{normal:Xn.normal.clone(),point:s.clone(),depth:Math.abs(Xn.distanceToSphere(e))};let r=[[t.a,t.b],[t.b,t.c],[t.c,t.a]];for(let a=0;a<r.length;a++){W0.set(r[a][0],r[a][1]),W0.closestPointToPoint(s,!0,uu);let o=uu.distanceToSquared(e.center);if(o<i)return{normal:e.center.clone().sub(uu).normalize(),point:uu.clone(),depth:e.radius-Math.sqrt(o)}}return!1}getSphereTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getSphereTriangles(e,t)}}getBoxTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getBoxTriangles(e,t)}}getCapsuleTriangles(e,t){for(let i=0;i<this.subTrees.length;i++){let s=this.subTrees[i];if(e.intersectsBox(s.box))if(s.triangles.length>0)for(let r=0;r<s.triangles.length;r++)t.indexOf(s.triangles[r])===-1&&t.push(s.triangles[r]);else s.getCapsuleTriangles(e,t)}}boxIntersect(e){Bd.copy(e);let t=[],i,s=!1;this.getBoxTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleBoxIntersect(Bd,t[r]))&&(s=!0,Bd.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=Bd.getCenter(KM).sub(e.getCenter(is)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}sphereIntersect(e){zd.copy(e);let t=[],i,s=!1;this.getSphereTriangles(e,t);for(let r=0;r<t.length;r++)(i=this.triangleSphereIntersect(zd,t[r]))&&(s=!0,zd.center.add(i.normal.multiplyScalar(i.depth)));if(s){let r=zd.center.clone().sub(e.center),a=r.length();return{normal:r.normalize(),depth:a}}return!1}capsuleIntersect(e){fu.copy(e);let t=[],i,s=!1;this.getCapsuleTriangles(fu,t);for(let r=0;r<t.length;r++)(i=this.triangleCapsuleIntersect(fu,t[r]))&&(s=!0,fu.translate(i.normal.multiplyScalar(i.depth)));if(s){let r=fu.getCenter(KM).sub(e.getCenter(is)),a=r.length();return{normal:r.normalize(),depth:a}}return!1}rayIntersect(e){let t=[],i,s,r=1e100;this.getRayTriangles(e,t);for(let a=0;a<t.length;a++){let o=e.intersectTriangle(t[a].a,t[a].b,t[a].c,!0,is);if(o){let c=o.sub(e.origin).length();r>c&&(s=o.clone().add(e.origin),r=c,i=t[a])}}return r<1e100?{distance:r,triangle:i,position:s}:!1}fromGraphNode(e){return e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(t.isMesh===!0&&this.layers.test(t.layers)){let i,s=!1;t.geometry.index!==null?(s=!0,i=t.geometry.toNonIndexed()):i=t.geometry;let r=i.getAttribute("position");for(let a=0;a<r.count;a+=3){let o=new I().fromBufferAttribute(r,a),c=new I().fromBufferAttribute(r,a+1),l=new I().fromBufferAttribute(r,a+2);o.applyMatrix4(t.matrixWorld),c.applyMatrix4(t.matrixWorld),l.applyMatrix4(t.matrixWorld),this.addTriangle(new vs(o,c,l))}s&&i.dispose()}}),this.build(),this}clear(){return this.box=null,this.bounds.makeEmpty(),this.subTrees.length=0,this.triangles.length=0,this}};var NC=6,q0=new ys,YM=new I,Gd=class extends Hd{build(){let e=this.triangles,t=e.length,i=new Float64Array(t*6),s=this.ids=Uint32Array.from({length:t},(o,c)=>c),r=[];e.forEach(({a:o,b:c,c:l},u)=>{i.set([Math.min(o.x,c.x,l.x),Math.min(o.y,c.y,l.y),Math.min(o.z,c.z,l.z),Math.max(o.x,c.x,l.x),Math.max(o.y,c.y,l.y),Math.max(o.z,c.z,l.z)],u*6)});let a=(o,c)=>{let l=r.length/9,u=[1e9,1e9,1e9,-1e9,-1e9,-1e9],f=[1e9,1e9,1e9,-1e9,-1e9,-1e9];r.push(0,0,0,0,0,0,0,0,0);for(let p=o;p<c;p++){let x=s[p]*6;for(let g=0;g<3;g++){u[g]=Math.min(u[g],i[x+g]),u[g+3]=Math.max(u[g+3],i[x+g+3]);let m=i[x+g]+i[x+g+3];f[g]=Math.min(f[g],m),f[g+3]=Math.max(f[g+3],m)}}let h=o,d=0;if(c-o<=NC)h=o,d=c-o;else{let p=0;for(let g of[1,2])f[g+3]-f[g]>f[p+3]-f[p]&&(p=g);s.subarray(o,c).sort((g,m)=>i[g*6+p]+i[g*6+p+3]-i[m*6+p]-i[m*6+p+3]||g-m);let x=o+c>>1;h=a(o,x),d=-a(x,c)}return r.splice(l*9,9,...u,h,d,0),l};return t&&a(0,t),this.nodes=Float64Array.from(r),this.boxes=i,this.stack=[],this}getCapsuleTriangles(e,t){let i=this.nodes;if(!i.length)return;let s=e.radius,r=e.start,a=e.end,o=Math.min(r.x,a.x)-s,c=Math.min(r.y,a.y)-s,l=Math.min(r.z,a.z)-s,u=Math.max(r.x,a.x)+s,f=Math.max(r.y,a.y)+s,h=Math.max(r.z,a.z)+s,d=this.boxes,p=this.stack,x=[];for(p.push(0);p.length;){let g=p.pop()*9;if(i[g]>u||i[g+3]<o||i[g+1]>f||i[g+4]<c||i[g+2]>h||i[g+5]<l)continue;let m=i[g+6],v=i[g+7];if(v<0){p.push(m,-v);continue}for(let _=m;_<m+v;_++){let y=this.ids[_],w=y*6;d[w]<=u&&d[w+3]>=o&&d[w+1]<=f&&d[w+4]>=c&&d[w+2]<=h&&d[w+5]>=l&&x.push(y)}}x.sort((g,m)=>g-m);for(let g of x)t.push(this.triangles[g])}floor(e,t,i,s){let r=this.nodes,a=this.boxes,o=this.stack,c=null;if(!r.length)return null;for(o.push(0);o.length;){let l=o.pop()*9;if(r[l]>e||r[l+3]<e||r[l+2]>t||r[l+5]<t||r[l+1]>i||r[l+4]<(c??s))continue;let u=r[l+6],f=r[l+7];if(f<0){o.push(u,-f);continue}for(let h=u;h<u+f;h++){let d=this.ids[h],p=d*6;if(a[p]>e||a[p+3]<e||a[p+2]>t||a[p+5]<t||a[p+1]>i||a[p+4]<(c??s))continue;let{a:x,b:g,c:m}=this.triangles[d],v=(g.x-x.x)*(m.z-x.z)-(m.x-x.x)*(g.z-x.z);if(Math.abs(v)<1e-9)continue;let _=((e-x.x)*(m.z-x.z)-(m.x-x.x)*(t-x.z))/v,y=((g.x-x.x)*(t-x.z)-(e-x.x)*(g.z-x.z))/v;if(_<-1e-6||y<-1e-6||_+y>1+1e-6)continue;let w=x.y+_*(g.y-x.y)+y*(m.y-x.y);w<=i&&w>=s&&(c===null||w>c)&&(c=w)}}return c}steep(e){let{a:t,b:i,c:s}=e,r=(i.y-t.y)*(s.z-t.z)-(i.z-t.z)*(s.y-t.y),a=(i.z-t.z)*(s.x-t.x)-(i.x-t.x)*(s.z-t.z),o=(i.x-t.x)*(s.y-t.y)-(i.y-t.y)*(s.x-t.x);return a*a<.2*(r*r+a*a+o*o)}blocked(e,t){let i=[];this.getCapsuleTriangles({start:e,end:t,radius:0},i);let s=e.distanceTo(t);return q0.origin.copy(e),q0.direction.subVectors(t,e).normalize(),i.some(r=>q0.intersectTriangle(r.a,r.b,r.c,!1,YM)&&YM.distanceTo(e)<s)}};var JM=globalThis.createImageBitmap?.bind(globalThis),X0=window.FILES||{},$M=n=>{X0={...X0,...n}},FC=n=>new Promise(e=>setTimeout(e,n));async function Vt(n,e){let t=document.querySelector(`script.pack[data-n="${n}"]`);if(t){let r=atob(t.textContent),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a}let[i,s]=X0[n];for(let r=0;;r++)try{let a=await fetch(i);if(!a.ok)throw new Error(i+" "+a.status);if(!e||!a.body)return new Uint8Array(await a.arrayBuffer());let o=[],c=a.body.getReader(),l=0;for(;;){let{done:f,value:h}=await c.read();if(f)break;o.push(h),l+=h.length,e(Math.min(1,l/s))}let u=new Uint8Array(l);l=0;for(let f of o)u.set(f,l),l+=f.length;return u}catch(a){if(r===3)throw a;await FC(500*2**r)}}var mr=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function Vd(n){let e=new Blob([n],{type:"image/avif"});if(JM)try{return await JM(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}let t=new Image;t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}return t}var ZM=new Map,wc=null;function UC(){if(!wc){wc=document.createElement("canvas"),wc.width=wc.height=1;let n=wc.getContext("2d");n.fillStyle="rgb(128,128,255)",n.fillRect(0,0,1,1)}return wc}function Va(n,e=!1){let t=ZM.get(n);return t||(t=new Ot(e?UC():void 0),t.name=n,t.flipY=!1,n.startsWith("light:")?(t.channel=1,t.generateMipmaps=!1,t.minFilter=kt):t.wrapS=t.wrapT=ms,e?t.needsUpdate=!0:t.colorSpace=bt,ZM.set(n,t)),t}var K0=async(n,e)=>{let t=Va(n);t.image=await Vd(e),t.needsUpdate=!0};function kC(n,e,t){e.dispose(),e.image=t,e.needsUpdate=!0,n.initTexture(e),t.close?.()}async function QM(n,e){let t=[],i=0,s=!0,r=()=>{},a=async()=>{for(;i<e.length;){let l=e[i++];try{t.push([l,await Vd(await Vt(l))])}catch(u){console.warn("no picture "+l,u)}r()}},c=(async()=>{let l=performance.now();for(;s||t.length;){if(!t.length){await new Promise(h=>r=h);continue}await new Promise(h=>{let d=setTimeout(h,200);requestAnimationFrame(()=>{clearTimeout(d),h()})});let u=performance.now(),f=Math.max(4,Math.min(60,(u-l)*.1));l=u;do{let[h,d]=t.shift();kC(n,Va(h),d)}while(t.length&&performance.now()-u<f)}})();await Promise.all(Array.from({length:6},a)),s=!1,r(),await c}var pu=class n extends tt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Me(t.color):new Me(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Cn,f=new I,h=new I,d=new I,p=new Ie,x=new I(0,0,-1),g=new Ge,m=new I,v=new I,_=new Ge,y=new Ie,w=new Bt(r,a,{samples:l,type:vn}),M=new Ct({name:c.name!==void 0?c.name:"unspecified",uniforms:Ad.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});M.uniforms.tDiffuse.value=w.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=y,this.material=M,this.onBeforeRender=function(b,S,L){let R=this.getReflectionCamera(L);if(h.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(L.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(h,d),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(h),p.extractRotation(L.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(h,x),v.reflect(f).negate(),v.add(h),R.position.copy(m),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(f),R.lookAt(v),R.far=L.far,R.updateMatrixWorld(),R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(R.projectionMatrix),y.multiply(R.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(R.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let N=R.projectionMatrix;R.isOrthographicCamera?(_.x=(Math.sign(g.x)+N.elements[8])/N.elements[0],_.y=(Math.sign(g.y)+N.elements[9])/N.elements[5],_.z=-L.far,_.w=1):(_.x=(Math.sign(g.x)+N.elements[8])/N.elements[0],_.y=(Math.sign(g.y)+N.elements[9])/N.elements[5],_.z=-1,_.w=(1+N.elements[10])/N.elements[14]),g.multiplyScalar(2/g.dot(_)),N.elements[2]=g.x,N.elements[6]=g.y,R.isOrthographicCamera?(N.elements[10]=g.z-o,N.elements[14]=g.w-1):(N.elements[10]=g.z+1-o,N.elements[14]=g.w),i.visible=!1;let C=b.getRenderTarget(),k=b.xr.enabled,B=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(w),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(S,R),b.xr.enabled=k,b.shadowMap.autoUpdate=B,b.setRenderTarget(C);let W=L.viewport;W!==void 0&&b.state.viewport(W),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),i.material.dispose()},this.getReflectionCamera=function(b){let S=this._reflectionCameras.get(b);return S===void 0&&(S=b.clone(),this._reflectionCameras.set(b,S)),S}}};pu.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Cc={};Di(Cc,{S:()=>Hi,chime:()=>ob,hop:()=>rb,kit:()=>QC,land:()=>ab,rest:()=>Mu,setup:()=>ub,sit:()=>$d,slosh:()=>Zd,splash:()=>Jd,toggle:()=>yu,treat:()=>xi,update:()=>_u,walker:()=>ib});var o1=["stepsout","stepsrun","stepsgrass","stepsin","stepscab","dooropen","doorshut","slideopen","slideshut","cubicleopen","cubicleshut","liftopen","liftshut","bulbul"],OC=["fountain","leaves","wind","air","ride"],BC={bulbul:4,stepsin:.5,stepsout:.5,stepsrun:.5,stepsgrass:.5,stepscab:.5},Zr=32e3,Xd=Math.PI*2,gu=(n,e,t)=>Math.max(e,Math.min(t,n)),Et=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Ne=null,qa,jd,Ac,bu,bi=!1,Wa=null,Qr={},jt={},Ls={jets:[],trees:[],hums:[],racks:[],macs:[]},J0=[],$r=null,Wd=null,Sc=0,Rc=1,Z0=0,e1={},t1=new WeakMap,Tc=.5,Kn={door:0,dir:0,go:null,want:[],hold:0},qd=0;try{bi=localStorage.getItem("muted")==="1"}catch{}var $0=n=>{let e=new Float32Array(n);for(let t=0;t<n;t++)e[t]=Math.random()*2-1;return e};function c1(n,e){let t=1-Math.exp(-Xd*e/Zr),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]=i;return n}function zC(n,e){let t=1-Math.exp(-Xd*e/Zr),i=0;for(let s=0;s<n.length;s++)i+=t*(n[s]-i),n[s]-=i;return n}function l1(n,e){let t=0;for(let s of n)t+=s*s;let i=e/Math.sqrt(t/n.length||1);for(let s=0;s<n.length;s++)n[s]*=i;return n}function Q0(n,e=.5,t=Zr){let i=Math.floor(e*t),s=n.length-i,r=n.slice(0,s);for(let a=0;a<i;a++){let o=a/i;r[a]=n[a]*Math.sqrt(o)+n[s+a]*Math.sqrt(1-o)}return r}function u1(){let n=t=>Math.floor((t+.5)*Zr);return{fan:(t=>[Q0(t()),Q0(t())])(()=>{let t=l1(c1(zC($0(n(5)),350),1900),.1);for(let i=0;i<t.length;i++)t[i]+=.018*Math.sin(Xd*236*i/Zr)+.01*Math.sin(Xd*472*i/Zr);return t}),noise:[$0(Zr*2)]}}function HC(){Wa??=u1();for(let n in Wa){let e=Qr[n]=Ne.createBuffer(Wa[n].length,Wa[n][0].length,Zr);Wa[n].forEach((t,i)=>e.copyToChannel(t,i))}Wa=null}var ni=(n,e)=>{let t=Ne.createGain();return t.gain.value=n,e&&t.connect(e),t},Yd=(n,e,t,i)=>{let s=Ne.createBiquadFilter();return s.type=n,s.frequency.value=e,s.Q.value=t,i&&s.connect(i),s},gi=(n,e,t=.12)=>n.setTargetAtTime(e,Ne.currentTime,t);function h1(n,e,t=18e3){let i=Ne.createBufferSource();i.buffer=Qr[n],i.loop=!0;let s=Ne.createChannelSplitter(2),r=Ne.createChannelMerger(2),a=ni(0),o=ni(0),c=Yd("lowpass",t,.3,e);return i.connect(s),s.connect(a,0),s.connect(o,1),a.connect(r,0,0),o.connect(r,0,1),r.connect(c),i.start(0,Et(4)),{speed:i.playbackRate,l:a.gain,r:o.gain,f:c.frequency,set(l,u=l,f=.12){gi(this.l,l,f),gi(this.r,u,f)}}}var n1=(n,e=Vt("audio/"+n))=>Promise.resolve(e).then(t=>new Promise((i,s)=>{Ne.decodeAudioData(t.slice().buffer,i,s)?.catch?.(()=>{})})).catch(t=>console.warn("no "+n,t));async function GC(){for(let n of o1)n1(n).then(e=>{e&&(Qr[n]=e)});for(let n of OC){let e=await n1(n);if(!e)continue;let t=Math.floor(.06*e.sampleRate),i=[0,1].map(r=>Q0(e.getChannelData(Math.min(r,e.numberOfChannels-1)).slice(t,-t),1.5,e.sampleRate)),s=Qr[n]=Ne.createBuffer(2,i[0].length,e.sampleRate);i.forEach((r,a)=>s.copyToChannel(r,a)),jt[n]=h1(n,n==="air"||n==="ride"?Ac:jd)}}function VC(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ne=new n({latencyHint:"interactive"}),HC();let e=Ne.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=8,e.attack.value=.004,e.release.value=.2,e.connect(Ne.destination),qa=ni(bi?0:.9,e),jt.outGain=ni(1,qa),jd=Yd("lowpass",18e3,.3,jt.outGain),Ac=ni(1,qa);let t=Ne.sampleRate,i=Ne.createBuffer(2,Math.floor(1.5*t),t);for(let r=0;r<2;r++){let a=c1($0(i.length),3800);for(let o=0;o<a.length;o++)a[o]*=Math.exp(-o/t*4.6)*Math.min(1,o/200);i.copyToChannel(l1(a,.05),r)}let s=Ne.createConvolver();s.buffer=i,bu=ni(0),bu.connect(s),s.connect(qa),jt.fan=h1("fan",Ac),GC(),jt.hum=ni(0,Ac);for(let[r,a]of[[50,.5],[100,.35],[150,.12],[200,.06]]){let o=Ne.createOscillator();o.frequency.value=r,o.connect(ni(a,jt.hum)),o.start()}Z0=Ne.currentTime+1.5}var i1=.28,s1=.09,Ue={x:0,y:0,z:0,rx:1,ry:0};function tb(n,e,t,i){let s=n-Ue.x,r=e-Ue.y,a=t-Ue.z,o=Math.hypot(s,r,a),c=1/(1+(o/i)**2)**.75,l=o<.05?0:gu((s*Ue.rx+r*Ue.ry)/o,-1,1)*Math.min(1,o/1.5)*.85;return[c,l,o]}function Ec(n,e,t=1){let i=0,s=0,r=1e9;for(let o of n){let[c,l,u]=tb(o[0],o[1],o[2],e),f=c*c;i+=f*(1-l)/2,s+=f*(1+l)/2,u<r&&(r=u)}i=Math.sqrt(i*2),s=Math.sqrt(s*2);let a=t/Math.max(t,i,s);return[i*a,s*a,r]}var nb=()=>Ne&&Ne.state==="running"&&!bi;function Bn(n,e,t,i,s=2.5,r=!1,a=.5){if(!nb())return null;let[o,c,l]=tb(n,e,t,s);if(Math.abs(t-Ue.z)>2.6&&!r&&(o*=.3),o*=i,o<.004)return null;let u=Ne.createStereoPanner?Ne.createStereoPanner():ni(1);u.pan&&(u.pan.value=c);let f=Yd("lowpass",gu(16e3-l*450,1500,16e3),.3,ni(o,u));return u.connect(r?jd:Ac),r||u.connect(ni(a,bu)),f}function Mt(n,e,t,{type:i="bandpass",f:s=1e3,f1:r=s,q:a=1,v:o=.5,att:c=.005,rel:l=t*.6}){let u=Ne.createBufferSource();u.buffer=Qr.noise;let f=Yd(i,s,a,n),h=ni(0);u.connect(h),h.connect(f),f.frequency.setValueAtTime(s,e),f.frequency.exponentialRampToValueAtTime(r,e+t),h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(o,e+c),h.gain.setValueAtTime(o,Math.max(e+c,e+t-l)),h.gain.exponentialRampToValueAtTime(1e-4,e+t),u.start(e,Et(1.5)*.6),u.stop(e+t+.02)}function xt(n,e,t,{f:i=440,f1:s=i,v:r=.3,type:a="sine",att:o=.003,hold:c=0}){let l=Ne.createOscillator(),u=ni(0,n);l.type=a,l.connect(u),l.frequency.setValueAtTime(i,e),s!==i&&l.frequency.exponentialRampToValueAtTime(s,e+t),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+o),c&&u.gain.setValueAtTime(r,e+o+c),u.gain.exponentialRampToValueAtTime(1e-4,e+t),l.start(e),l.stop(e+t+.02)}function gr(n,e,{v:t=1,rate:i=1,skip:s=0,t:r=Ne.currentTime}={}){let a=Qr[e];if(!a||!n)return null;let o=BC[e],c=Ne.createBufferSource(),l=ni(0,n),u=a.duration-s;if(o){let f=Math.round(a.duration/o),h=Math.floor(Et(f));h===e1[e]&&(h=(h+1)%f),e1[e]=h,s=h*o,u=o-.01}return c.buffer=a,c.playbackRate.value=i,c.connect(l),l.gain.setValueAtTime(s&&!o?0:t,r),s&&!o&&l.gain.linearRampToValueAtTime(t,r+.07),c.start(r,s,u),l}function f1(n,e){let t=t1.get(n);t&&gi(t.gain,0,.04),e&&t1.set(n,e)}var mu=[],ii=n=>{Hi.log[n]=(Hi.log[n]||0)+1};function WC(n,e){let t=Ne?Ne.currentTime:0;for(;mu.length&&t-mu[0][0]>.12;)mu.shift();return mu.some(i=>i[3]===e&&Math.hypot(i[1]-n.c[0],i[2]-n.c[1])<2.2)?!0:(mu.push([t,n.c[0],n.c[1],e]),!1)}function j0(n,e){if(WC(n,e))return;let t=n.b[5]-n.b[2],i=t<1.3,s=Bn(n.c[0],n.c[1],n.c[2]+1,i?1.7:n.k==="slide"?1.5:e==="shut"?.8:1.1,2.6);if(!s)return;let r=Ne.currentTime;if(ii(e),n.k==="slide"){if(i){e==="open"&&xt(s,r,.12,{f:1870,v:.1,hold:.06}),e!=="shut"?(Mt(s,r,.42,{f:900,f1:1500,q:2.5,v:.22,att:.03}),xt(s,r,.42,{f:210,f1:330,v:.05,type:"triangle",att:.04,hold:.2})):xt(s,r,.07,{f:170,f1:90,v:.3});return}if(e==="shut")return;f1(n,gr(s,e==="open"?"slideopen":"slideshut",{v:.42,skip:.42}));return}if(i){e==="open"&&(Mt(s,r,.04,{f:2900,q:3,v:.5}),xt(s,r+.02,.3,{f:640,f1:780,v:.04,type:"triangle",att:.08})),e==="shut"&&(Mt(s,r,.05,{f:2300,q:3,v:.7}),xt(s,r,.35,{f:1240,v:.08}),xt(s,r,.25,{f:2015,v:.05}));return}e!=="close"&&gr(s,(n.stall?"cubicle":"door")+e,{v:e==="open"?.55:.85,rate:Et(.95,1.05)})}var xu=22.35,qC=15.2;function Y0(n,e){let t=Bn(xu,14.65,n+1.1,.85,3);t&&(ii("lift "+e),e!=="shut"&&f1(Kn,gr(t,e==="open"?"liftopen":"liftshut",{v:.48,skip:.15})))}function XC(n){let e=Bn(xu,14.4,n+2.2,.85,4,!1,.9);if(!e)return;let t=Ne.currentTime;ii("ding"),[[1318.5,0],[1046.5,.34]].forEach(([i,s])=>{xt(e,t+s,1.3,{f:i,v:.34}),xt(e,t+s,.8,{f:i*2.01,v:.09}),xt(e,t+s,.35,{f:i*3.98,v:.04})})}function KC(n,e){let t=e?Bn(Ue.x+Ue.rx*.3,Ue.y+Ue.ry*.3,Ue.z,.4):Bn(xu+.85,14.4,n+1.1,.5);if(!t)return;let i=Ne.currentTime;ii("button"),Mt(t,i,.018,{f:3200,q:2,v:.5}),xt(t,i+.012,.11,{f:988,v:.3,hold:.05})}function jC(n,e,t){let i=Ne.currentTime,s=Rc*.12,r=(e?1:.68)*Et(.8,1.12),a=Bn(Ue.x+Ue.rx*s,Ue.y+Ue.ry*s,t+.9,r*(n==="stone"||n==="grass"?.42:.75),3,n==="stone"||n==="grass",.75);if(Rc=-Rc,!a)return;ii("step");let o=n==="grass"?"stepsgrass":n==="metal"?"stepscab":n==="tile"?"stepsin":e?"stepsrun":"stepsout";gr(a,o,{v:{stepsin:1,stepsout:1.1,stepsrun:.85,stepsgrass:.6,stepscab:.8}[o],rate:Et(.94,1.06)*(e&&o!=="stepsrun"?1.12:1)})}function ib(n,e,t,i,s){let r=s==="out",a=Bn(n,e,t+.1,i?.85:.5,2.2,r,.6);a&&(ii("walker"),gr(a,r?i?"stepsrun":"stepsout":s,{v:.9,rate:Et(.92,1.08)}))}function sb(n,e,t,i,s){for(let r=0;r<t;r++){let a=Et(380,1500),o=Et(.03,.11),c=e+.04+i*Math.pow(Math.random(),1.5);xt(n,c,o,{f:a,f1:a*Et(1.15,1.6),v:s*Et(.3,1)*(600/(a+300)),att:.004})}}function Jd(n){let e=Bn(Ue.x,Ue.y,Ue.z-1.4,1,3,!0);if(!e)return;let t=Ne.currentTime,i=.35+.65*n;ii("splash"),xt(e,t,.28,{f:120,f1:55,v:.55*n}),Mt(e,t,.38*i+.1,{type:"lowpass",f:1500,f1:260,q:.5,v:.95*i,att:.008}),Mt(e,t+.02,.75*i+.15,{f:3400,f1:1300,q:.6,v:.5*i,att:.03}),Mt(e,t+.16,.55*i+.1,{f:2300,f1:900,q:.7,v:.32*i,att:.09}),sb(e,t+.05,Math.round(8+22*n),.9*i,.2),Mt(e,t+.42,.8*i,{type:"highpass",f:4200,f1:2600,q:.5,v:.1*i,att:.12})}function Zd(n){let e=Rc*.15,t=Bn(Ue.x+Ue.rx*e,Ue.y+Ue.ry*e,Ue.z-1.4,1,3,!0);if(Rc=-Rc,!t)return;let i=Ne.currentTime,s=(.3+.7*n)*Et(.8,1.15);ii("slosh"),Mt(t,i,.3,{type:"lowpass",f:Et(700,1e3),f1:320,q:.6,v:.42*s,att:.05}),Mt(t,i+.05,.34,{f:Et(1700,2500),f1:1100,q:.8,v:.17*s,att:.08}),sb(t,i+.06,3+Math.round(5*n),.3,.12*s)}var vu="out",eb=()=>vu==="out"?"stepsout":vu==="cab"?"stepscab":"stepsin";function rb(n){if(n)return Zd(.8);let e=Bn(Ue.x,Ue.y,Ue.z-1.4,.4,3,vu==="out",.5);e&&(ii("jump"),gr(e,eb(),{v:.55,rate:1.15}))}function ab(n){let e=Bn(Ue.x,Ue.y,Ue.z-1.5,.75,3,vu==="out",.8);if(!e)return;let t=Ne.currentTime;ii("land"),xt(e,t,.13,{f:105,f1:48,v:.5*n}),gr(e,eb(),{v:.9+.5*n,rate:.88}),gr(e,eb(),{v:.6,rate:.95,t:t+.035})}function $d(n){let e=Bn(Ue.x,Ue.y,Ue.z-.8,.6,3,!1,.4);if(!e)return;let t=Ne.currentTime;ii("sit"),Mt(e,t,.3,{type:"lowpass",f:n?700:420,f1:n?240:620,q:.5,v:.5,att:.05}),xt(e,t+.05,.16,{f:n?150:190,f1:n?95:240,v:.12,type:"triangle",att:.03}),Mt(e,t+.3,.5,{f:900,f1:600,q:2,v:.09,att:.12})}function ob(){let n=Bn(Ue.x,Ue.y,Ue.z,.3,3,!1,.3);if(!n)return;let e=Ne.currentTime;ii("login"),[392,587.3,784].forEach((t,i)=>xt(n,e+i*.07,.9,{f:t,v:.16,att:.012}))}var YC=(n,e)=>n?Bn(n[0],n[1],n[2],e,2):Bn(Ue.x+Ue.rx*.1,Ue.y+Ue.ry*.1,Ue.z-.15,e,2,!1,.25),JC={coin(n,e){Mt(n,e,.018,{f:3200,q:2,v:.5}),xt(n,e+.01,.1,{f:988,v:.25,hold:.05});for(let[t,i]of[[.16,3100],[.21,4150],[.33,2750]])xt(n,e+t,.2,{f:i,v:.13}),xt(n,e+t,.12,{f:i*1.47,v:.07});Mt(n,e+.42,.07,{f:900,q:1,v:.4})},spiral(n,e){Mt(n,e,.55,{f:420,f1:520,q:3,v:.35,att:.05}),xt(n,e,.55,{f:92,f1:98,v:.12,type:"sawtooth",att:.05,hold:.4})},drop(n,e){xt(n,e,.16,{f:130,f1:55,v:.8}),Mt(n,e,.12,{f:620,f1:300,q:.8,v:.9}),Mt(n,e+.13,.08,{f:800,f1:400,q:.8,v:.4}),xt(n,e+.02,.25,{f:310,v:.08,type:"triangle"})},cup(n,e){Mt(n,e,.05,{f:1500,q:1.2,v:.7}),Mt(n,e+.09,.04,{f:1200,q:1.2,v:.35})},pour(n,e,t){xt(n,e,t,{f:112,f1:118,v:.09,type:"sawtooth",att:.1,hold:t-.3}),Mt(n,e+.25,t-.25,{f:900,f1:1900,q:1.3,v:.32,att:.2,rel:.25}),sb(n,e+.3,Math.round(t*9),t-.5,.05)},refuse(n,e){for(let t of[0,.17])xt(n,e+t,.11,{f:196,v:.16,type:"square",hold:.06})},ready(n,e){xt(n,e,.5,{f:1568,v:.2}),xt(n,e+.14,.6,{f:2093,v:.2})},wrapper(n,e){for(let t=0;t<9;t++)Mt(n,e+t*.035+Et(.02),Et(.02,.06),{f:Et(3200,7500),q:1.4,v:Et(.15,.5)})},bite(n,e){for(let t=0;t<7;t++)Mt(n,e+Et(.12),Et(.015,.04),{f:Et(900,3400),q:1.8,v:Et(.4,.9)});for(let t=0;t<5;t++)Mt(n,e+.22+t*.09,.05,{f:Et(600,1400),q:1.2,v:.18})},cap(n,e){Mt(n,e,.03,{f:2400,q:2,v:.7}),Mt(n,e+.03,.5,{type:"highpass",f:5200,f1:3800,q:.5,v:.3,att:.01})},gulp(n,e){xt(n,e,.1,{f:190,f1:330,v:.4,att:.02}),Mt(n,e+.02,.08,{type:"lowpass",f:700,f1:350,q:.7,v:.35}),xt(n,e+.12,.07,{f:260,f1:160,v:.2,att:.01})}};function xi(n,e,t){let i=YC(e,n==="pour"?.5:.7);i&&(ii(n),JC[n](i,Ne.currentTime,t))}function ZC(){let n=Ls.trees.length?Ls.trees[Math.floor(Et(Ls.trees.length))]:null;if(!n)return;let e=Bn(n[0],n[1],n[2],.5,13,!0);e&&gr(e,"bulbul",{v:.3,rate:Et(.95,1.04)})&&ii("bird")}function $C(n){let e=n[0];return n==="out"||n==="roof"?{open:1,cut:18e3,wet:0,air:0}:n==="park"?{open:.08,cut:600,wet:.75,air:.4}:n==="tunnel"?{open:.45,cut:3e3,wet:.8,air:.1}:n==="cab"?{open:.03,cut:350,wet:.12,air:.5}:n==="hall"?{open:.32,cut:1500,wet:.5,air:.3}:n==="cantine"||n==="nurse"?{open:.26,cut:1200,wet:.32,air:.35}:e==="s"||n==="lobby"?{open:.07,cut:600,wet:.8,air:.16}:e==="w"?{open:.05,cut:500,wet:.65,air:.3}:n==="deck"?{open:.12,cut:900,wet:.35,air:.35}:{open:.14,cut:900,wet:.3,air:.4}}function _u(n,e){vu=e.zone==="out"||e.zone==="roof"?"out":e.cab?"cab":"in";let t=e.cam.position,i=e.cam.matrixWorld.elements;Ue.x=t.x,Ue.y=-t.z,Ue.z=t.y;{let M=Math.hypot(i[0],i[2])||1;Ue.rx=i[0]/M,Ue.ry=-i[2]/M}let s=nb();for(let M of J0){let b=M.d.t,S=Math.sign(b-M.t);s&&(S>0&&M.dir<=0?j0(M.d,"open"):S<0&&M.dir>=0&&j0(M.d,"close"),b===0&&M.t>0&&j0(M.d,"shut")),(S||b===0||b===1)&&(M.dir=b===0||b===1?0:S),M.t=b}let r=e.L,a=Math.sign(r.door-Kn.door),o=r.go===null?[...r.q]:[r.go,...r.q];s&&(a>0&&Kn.dir<=0?Y0(r.z,"open"):a<0&&Kn.dir>=0&&Y0(r.z,"close"),r.door===0&&Kn.door>0&&Y0(r.z,"shut"),r.go===null&&Kn.go!==null&&XC(r.z),(o.some(M=>!Kn.want.includes(M))||r.go===null&&Kn.go===null&&r.hold>Kn.hold+.01)&&KC(e.pos[2],e.cab||Math.hypot(Ue.x-xu,Ue.y-14)<3)),Kn.dir=r.door===0||r.door===1?0:a||Kn.dir,Kn.door=r.door,Kn.go=r.go,Kn.want=o,Kn.hold=r.hold;let c=e.pos;if(Wd){let M=Math.hypot(c[0]-Wd[0],c[1]-Wd[1]),b=e.zone==="out"||e.zone==="roof";if(e.wet)Sc=0;else if(M<1.2&&e.ground){Sc+=M,M<5e-4*n*60&&(Sc=.6);let S=M/Math.max(n,.001)>4.4;Sc>(S?1.6:.95)&&(Sc=0,s&&jC(e.cab?"metal":b?e.zone==="out"&&c[2]>.07&&c[2]<.16?"grass":"stone":"tile",S,c[2]))}else M>=1.2&&(Sc=0)}if(Wd=[...c],qd+=n,!s||qd<.045)return;n=qd,qd=0;let l=$C(e.zone),u=l.open,f=l.cut;if(u<1&&c[2]<2){for(let M of J0)if(M.t>0&&Math.abs(M.d.c[1]-4.33)<.4&&M.d.c[2]<1){let b=M.t/(1+(Math.hypot(Ue.x-M.d.c[0],Ue.y-M.d.c[1])/2.5)**2);u=Math.max(u,l.open+(.85-l.open)*b),f=Math.max(f,l.cut+9e3*b)}}if(gi(jt.outGain.gain,u,.18),gi(jd.frequency,f,.18),gi(bu.gain,l.wet,.2),Tc+=(e.gust-Tc)*(1-Math.exp(-n/.5)),jt.fountain){let M=Ec(Ls.jets,2.6,1.1),b=Ec(Ls.jets,7,1.2);jt.fountain.set(M[0]*i1+b[0]*s1,M[1]*i1+b[1]*s1,.15),gi(jt.fountain.f,gu(14e3-M[2]*450,2500,14e3))}let h=Ec(Ls.trees,3.4,1.5),d=.22+.95*Tc;jt.leaves?.set(h[0]*d*.35,h[1]*d*.35,.25);let p=gu(Ue.z/16,0,1),x=(.1+.34*Tc)*(.55+1.1*p);jt.wind&&(jt.wind.set(x*1.6,x*1.6*(.8+.4*Tc),.4),gi(jt.wind.f,700+2500*Tc+800*p,.5)),Ne.currentTime>Z0&&(Z0=Ne.currentTime+Et(7,20),u>.1&&ZC());let g=M=>M.filter(b=>Math.abs(b[2]-c[2])<2.4),m=Ec(g(Ls.racks),1.8,1.5),v=Ec(g(Ls.hums),1.2,1),_=Ec(g(Ls.macs),1.1,1.2);jt.fan.set(m[0]*.2+_[0]*.02,m[1]*.2+_[1]*.02),gi(jt.hum.gain,Math.max(v[0],v[1])*.03),jt.air?.set(l.air*.4,l.air*.4,.3);let y=r.go===null?0:gu(r.v/1.7,0,1),[w]=tb(xu,qC,r.z+1.2,e.cab?3:2.6);if(jt.ride){let M=y?(.12+.5*y)*w*(e.cab?2.2:1.5):0;jt.ride.set(M,M,.1),gi(jt.ride.f,e.cab?6e3:420,.1),gi(jt.ride.speed,.8+.25*y,.1)}}function d1(){$r&&($r.setAttribute("aria-pressed",String(!bi)),$r.setAttribute("aria-label",bi?"Turn the sound on":"Turn the sound off"),$r.classList.toggle("off",bi))}var r1=0,Kd=!1,a1=()=>bi||Kd||document.hidden;function cb(){Ne&&(clearTimeout(r1),a1()?(gi(qa.gain,0,.04),r1=setTimeout(()=>{a1()&&Ne.suspend().catch(()=>{})},300)):(Ne.resume().catch(()=>{}),gi(qa.gain,.9,.08)))}function yu(){bi=!bi;try{localStorage.setItem("muted",bi?"1":"0")}catch{}!Ne&&!bi&&lb(),cb(),d1()}function Mu(n){Kd===n&&(Ne||n)||(Kd=n,n||lb(),cb())}function lb(){if(!(bi||Kd)){if(!Ne)try{VC()}catch(n){console.warn("no sound",n),Ne=null;return}Ne&&Ne.state!=="running"&&!document.hidden&&Ne.resume().catch(()=>{})}}function ub(n,e,t){let i=(s,r)=>n.inst.filter(a=>s.test(a[0])).map(a=>[a[2],a[3],a[4]+r]);Ls={jets:i(/^jet$/,.8),trees:[...i(/^(tree|o_tree|o_weep)$/,2.6),...i(/^palm$/,5)],hums:i(/^(fridge|snackc?|coffee(art)?|water)$/,1),racks:i(/^rack$/,1),macs:i(/^imac$/,1)},J0=e.map(s=>({d:s,t:s.t,dir:0})),$r=t,d1(),$r.onclick=s=>{yu(),s.detail&&$r.blur()};for(let s of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(s,r=>{!Ne&&(r.target.closest?.("[data-t=look],#look,.dressing #in")||r.code==="KeyC")||r.composedPath().includes($r)||lb()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",cb),addEventListener("keydown",s=>{s.repeat||s.ctrlKey||s.metaKey||s.altKey||/^(SELECT|INPUT)$/.test(s.target.tagName)||(s.key.toLowerCase()==="m"||s.code==="KeyM"&&s.key.charCodeAt(0)>127)&&yu()}),setTimeout(()=>{Ne||(Wa??=u1())},400)}var QC=()=>Ne&&{ctx:Ne,inn:Ac,wet:bu,puff:Mt,tone:xt,live:nb,bufs:Qr},Hi={log:{},get muted(){return bi},get ctx(){return Ne},get master(){return qa},get beds(){return jt},get pieces(){return o1.filter(n=>Qr[n]).length}};var Rb={};Di(Rb,{DROPS:()=>gp,SUND:()=>xb,WIND:()=>fp,addWater:()=>_b,debug:()=>fP,fountains:()=>mp,gust:()=>Ic,init:()=>Tb,materials:()=>yb,plants:()=>wb,rillMat:()=>pp,splash:()=>xp,start:()=>Eb,tick:()=>Ab,time:()=>ea,wade:()=>Mb,waterAt:()=>ta,waterMat:()=>dp,windy:()=>Sb});var Za=1/60,Xa=9.81,Lu=innerWidth<800,xb=new I(-38,44,58).normalize(),ea={value:0},ip=.86,sp=.51,fp=`
const vec2 WD=vec2(${ip},${sp});
float gustAt(vec2 p,float t){float s=dot(p,WD), c=dot(p,vec2(-WD.y,WD.x)), a=s*.055-t*.36; return smoothstep(-.75,.95,.5*sin(a+.35*sin(c*.045+t*.05))+.3*sin(a*2.3+c*.03+1.7)+.2*sin(a*4.7-c*.06+t*.13+.6));}
`;function Ic(n,e,t=ea.value){let i=n*ip+e*sp,s=-n*sp+e*ip,r=i*.055-t*.36,a=.5*Math.sin(r+.35*Math.sin(s*.045+t*.05))+.3*Math.sin(r*2.3+s*.03+1.7)+.2*Math.sin(r*4.7-s*.06+t*.13+.6),o=Math.max(0,Math.min(1,(a+.75)/1.7));return o*o*(3-2*o)}var b1=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
`,fb="vec3(1.35,1.75,2.2)",x1=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,fn,vb,tp,Pc=!1,p1=0,wu=0,rp=new es(-1,1,1,-1,0,1),db=new tt(new Zn(2,2));db.frustumCulled=!1;var m1=(n,e,t)=>{db.material=n,fn.setRenderTarget(e),t&&fn.clear(),fn.render(db,rp)},hn=Lu?320:512,$a=24,Ds=$a/hn,Ns={on:{value:0},tex:{value:null},c:{value:new ve(1e4,1e4)}},Ka=[],pb,Pu,Au,g1,mb,ap,op,cp,ja=0,gb=256,v1=[],eP=[],tP="varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}";function nP(){let n={type:vn,format:kn,minFilter:kt,magFilter:kt,depthBuffer:!1};Ka=[new Bt(hn,hn,n),new Bt(hn,hn,n)],pb=new Bt(hn,hn,{depthBuffer:!1,minFilter:ut,magFilter:ut}),Pu=new Ct({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:null},uK:{value:pb.texture},uShift:{value:new ve}},vertexShader:tP,fragmentShader:`uniform sampler2D uA,uK; uniform vec2 uShift; varying vec2 vU;
   void main(){ivec2 c=ivec2(gl_FragCoord.xy), s=ivec2(uShift); if(texelFetch(uK,c,0).r<.5){gl_FragColor=vec4(0.);return;}
    vec4 a=texelFetch(uA,clamp(c+s,ivec2(0),ivec2(${hn-1})),0); if(any(notEqual(clamp(c+s,ivec2(0),ivec2(${hn-1})),c+s)))a=vec4(0.);
    float sum=0., f=0.; for(int i=0;i<4;i++){ivec2 d=ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0), n=c+d; bool in_=n.x>=0&&n.y>=0&&n.x<${hn}&&n.y<${hn}&&texelFetch(uK,n,0).r>.5; vec4 b=in_?texelFetch(uA,clamp(n+s,ivec2(0),ivec2(${hn-1})),0):a; sum+=b.r; f+=b.b;}   // the edge of the pool throws waves back
    float v=a.g+(sum-4.*a.r)*${(1.1**2/Ds**2*Za).toFixed(4)}; v*=.982; vec2 e=min(vU,1.-vU); v*=mix(.86,1.,smoothstep(0.,.06,min(e.x,e.y)));
    float h=(a.r+v*${Za.toFixed(6)})*.998; gl_FragColor=vec4(clamp(h,-.25,.25),clamp(v,-4.,4.),min(1.6,mix(a.b,f*.25,.16)*.978),1.);}`});let e=Pt.w*Pt.h,t=new mt;t.setAttribute("position",new rt(new Float32Array(e*3),3));let i={transparent:!0,depthTest:!1,depthWrite:!1,blending:pc,blendSrc:Kr,blendDst:Kr,blendEquation:hr},s="varying vec3 vI; void main(){vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.)discard; float k=(1.-r)*(1.-r), m=k*(1.-4.*r); gl_FragColor=vec4(vI.x*m,vI.y*m,vI.z*k,0.);}";Au=new Ct({...i,uniforms:{uP0:{value:null},uP1:{value:null},uV0:{value:null},uJ:{value:Pt.J},uC:Ns.c},vertexShader:`uniform sampler2D uP0,uP1,uV0,uJ; uniform vec2 uC; varying vec3 vI;
   void main(){ivec2 c=ivec2(gl_VertexID%${Pt.w},gl_VertexID/${Pt.w}); vec4 a=texelFetch(uP0,c,0), b=texelFetch(uP1,c,0), v=texelFetch(uV0,c,0), j=texelFetch(uJ,c,0); vec2 p=(j.xy+a.xz-uC)/${($a/2).toFixed(1)}; vI=vec3(0.); gl_PointSize=1.;
    if(b.w<a.w&&a.y<.25&&max(abs(p.x),abs(p.y))<1.){float e=clamp(length(v.xyz)/5.,.1,1.3)*(v.w>.5?.35:1.); float f=fract(a.w*97.+v.x*31.); vI=vec3(0.,-.62*e/(.6+f),.022*e); gl_PointSize=${(.36/Ds).toFixed(2)}*(.45+.75*f); gl_Position=vec4(p,0.,1.);} else gl_Position=vec4(3.,3.,0.,1.);}`,fragmentShader:s}),mb=new ws(t,Au),mb.frustumCulled=!1;let r=new mt;op=new rt(new Float32Array(gb*3),3),cp=new rt(new Float32Array(gb*3),3),r.setAttribute("position",op),r.setAttribute("aI",cp),g1=new Ct({...i,uniforms:{uC:Ns.c},vertexShader:`attribute vec3 aI; uniform vec2 uC; varying vec3 vI; void main(){vI=aI; gl_PointSize=position.z*${(2/Ds).toFixed(2)}; gl_Position=vec4((position.xy-uC)/${($a/2).toFixed(1)},0.,1.);}`,fragmentShader:s}),ap=new ws(r,g1),ap.frustumCulled=!1}function Ja(n,e,t,i,s,r=0){ja>=gb||(op.setXYZ(ja,n,e,t),cp.setXYZ(ja,i,s,r),ja++)}var iP=new Ct({side:gt,depthTest:!1,depthWrite:!1,uniforms:{uC:Ns.c},vertexShader:`uniform vec2 uC; void main(){vec3 w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=vec4((w.xz-uC)/${($a/2).toFixed(1)},0.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),y1=new xs,Su=new I;function sP(){tp.getWorldDirection(Su);let n=Math.hypot(Su.x,Su.z)||1,e=tp.position.x+Su.x/n*6,t=tp.position.z+Su.z/n*6,i=Ns.c.value;if(Pu.uniforms.uShift.value.set(0,0),Math.hypot(e-i.x,t-i.y)<2.5)return;let s=Math.round(e/Ds)*Ds,r=Math.round(t/Ds)*Ds;Pu.uniforms.uShift.value.set(Math.max(-9999,Math.min(9999,Math.round((s-i.x)/Ds))),Math.max(-9999,Math.min(9999,Math.round((r-i.y)/Ds)))),i.set(s,r),fn.setRenderTarget(pb),fn.clear(),fn.render(y1,rp)}var lp=24,_1=()=>({value:Array.from({length:lp},()=>new Ge(0,0,0,0))}),M1=_1(),w1=_1(),dp,pp;function yb(n){let e={uOn:n.on,uM:n.mat,uR:n.tex,uT:ea,uS:{value:xb},uSim:Ns.tex,uSimOn:Ns.on,uC:Ns.c},t=i=>new Ct({uniforms:{...e,uJ:i},vertexShader:"varying vec3 vW; void main(){vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW; uniform float uOn,uT,uSimOn; uniform mat4 uM; uniform sampler2D uR,uSim; uniform vec3 uS; uniform vec2 uC; uniform vec4 uJ[${lp}];
  ${fp}${b1}
  // slope of the surface: small wind waves, each layer turned and moving on its own. layers that are too fine to see from here become roughness
  vec2 waves(vec2 p,float px,float g0,out float rough){vec2 g=vec2(0.); rough=0.; float k=1.9,a=.052; mat2 m=mat2(.8,.6,-.6,.8); vec2 q=p; mat2 M=mat2(1.); for(int i=0;i<5;i++){float fi=float(i), w=1.-smoothstep(.12,.5,px*k); if(w>0.){vec3 n=nd(q*k+vec2(uT*(.75+.30*fi),uT*.27*(fi+1.))*(mod(fi,2.)<.5?-1.:1.)); g+=(n.yz*M)*a*w;} rough+=a*a*(1.-w*w); q=m*q; M=m*M; k*=2.05; a*=1.02;} float s=.45+.95*g0; rough*=s*s; return g*s;}
  float tile(vec2 p){vec2 f=abs(fract(p*3.3)-.5); float w=fwidth(p.x)*3.3+fwidth(p.y)*3.3; return 1.-smoothstep(.478-w,.478+w,max(f.x,f.y))*clamp(1.-w*2.,0.,1.);}
  float caus(vec2 p){vec2 w=vec2(nd(p*1.7+uT*.2).x,nd(p*1.7-uT*.23+9.).x)*.9; float a=nd(p*3.6+w+uT*.45).x*.7+nd(p*7.1-w).x*.3, b=nd(p*4.3-w-uT*.4+7.).x*.7+nd(p*8.3+w+3.).x*.3; return pow(1.-abs(a-b)*1.5,5.);}
  float wt(vec2 p){vec2 e=abs(p-uC)/${$a.toFixed(1)}; return uSimOn*smoothstep(.49,.40,max(e.x,e.y));}
  vec4 sim(vec2 p){return texture2D(uSim,(p-uC)/${$a.toFixed(1)}+.5);}
  void main(){vec3 V=normalize(cameraPosition-vW); float d=length(cameraPosition-vW); vec2 p=vW.xz; float px=d*.0016/max(V.y,.06), g0=gustAt(p,uT), rough; vec2 g=waves(p,px,g0,rough); float foam=0., lens=0.;
   float near=wt(p); if(near>0.){float e=max(${Ds.toFixed(4)},px*.7); vec4 s0=sim(p); float a=sim(p+vec2(e,0.)).r,b=sim(p-vec2(e,0.)).r,c=sim(p+vec2(0.,e)).r,f=sim(p-vec2(0.,e)).r; g+=vec2(a-b,c-f)/(2.*e)*near; foam=s0.b*near; lens=(4.*s0.r-a-b-c-f)/(e*e)*near;}
   // fountains outside the square: rings from a formula, uneven like the real ones
   if(near<1.)for(int i=0;i<${lp};i++){vec4 j=uJ[i]; if(j.w<.01)continue; vec2 o=p-j.xy; float q=length(o); if(q>6.)continue; vec2 n=o/max(q,.001); float u=nd(p*1.9+j.z+uT*.6).x, A=.16*(1.-near)*min(1.,j.w)*exp(-q*.75)*smoothstep(.05,.5,q)*(.3+1.2*u); g+=n*A*(cos(q*17.-uT*13.+j.z+u*5.)+.6*cos(q*9.-uT*8.+u*4.)); foam=max(foam,(1.-near)*min(1.,j.w)*exp(-q*q/(.10+.12*j.w))*.9);}
   vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(V,N),.02), sg=sqrt(rough); vec3 r=reflect(-V,N); r.y=abs(r.y)+sg*.7;
   vec3 c=mix(${fb},vec3(.13,.36,1.15),pow(clamp(r.y,0.,1.),.6)); if(uOn>.5){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w, k=N.xz*vec2(.20,.42)*(1.+4./(1.+d*.2)); u=clamp(u+k+vec2(0.,sg*.10),.002,.998); c=mix(c,textureLod(uR,u,clamp(sg*18.,0.,3.)).rgb,.86);}
   float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
   // the floor, seen through moving water. waves gather the sunlight into bright lines
   vec3 t=refract(-V,N,.752); float dep=.40/max(-t.y,.2); vec2 fl=p+t.xz*dep; float w=tile(fl); vec3 bed=mix(vec3(.030,.075,.10),mix(vec3(.030,.125,.215),vec3(.048,.170,.275),h1(floor(fl*3.3))),w); bed*=.58+.55*caus(fl)+clamp(lens*.035,-.3,1.3); vec3 ab=exp(-vec3(1.6,.55,.30)*dep*1.35); vec3 deep=bed*ab*1.6+vec3(.006,.030,.055);
   c=mix(deep,c,clamp(F,0.,1.)); vec3 H=normalize(V+uS); float nh=max(dot(N,H),0.), sh=mix(900.,120.,clamp(sg*9.,0.,1.)); c+=vec3(9.,8.3,7.2)*pow(nh,sh)*(.2+F*3.)*2.*sh/900.+vec3(1.,.93,.8)*pow(nh,90.)*.07;
   // foam is made of bubbles: thick foam covers, thin foam breaks up into lace
   if(foam>.01){float b=nd(p*13.+g*.5+uT*.15).x*.55+nd(p*31.-uT*.2).x*.45, m1=smoothstep(b*1.1,b*1.1+.55,min(foam,.95)); c=mix(c,vec3(1.35,1.55,1.70)*(.62+.40*max(0.,dot(N,uS)))*(.72+.5*b),clamp(m1*.85+foam*.16,0.,.84));}
   float fg=smoothstep(150.,560.,d); c=mix(c,${fb},fg); gl_FragColor=vec4(c,1.);${x1}}`});dp=t(M1),pp=t(w1)}function _b(n,e){eP.push(n);let t=n.geometry.attributes.position,i=n.geometry.index,s=new I,r=o=>(s.fromBufferAttribute(t,i?i.getX(o):o).applyMatrix4(n.matrixWorld),[s.x,s.z]);for(let o=0,c=i?i.count:t.count;o<c;o+=3)v1.push([r(o),r(o+1),r(o+2),e]);let a=new tt(n.geometry,iP);a.matrixAutoUpdate=!1,a.matrix.copy(n.matrixWorld),a.frustumCulled=!1,y1.add(a)}function ta(n,e){for(let[t,i,s,r]of v1){let a=(u,f)=>(f[0]-u[0])*(e-u[1])-(f[1]-u[1])*(n-u[0]),o=a(t,i),c=a(i,s),l=a(s,t);if(o>=0&&c>=0&&l>=0||o<=0&&c<=0&&l<=0)return r}return null}var Pt={w:192,h:1,n:0,J:null,K:null},up=[],Iu=[],bb,Tu;function mp(n,e,t,i,s,r){let a=e==="rill"?w1:M1;n.slice(0,lp).forEach((o,c)=>{let l=t+i*((c*.618+.13)%1);a.value[c].set(o[2],-o[3],c*2.1,l),up.push({x:o[2],z:-o[3],y:o[4],h:l,n:s,nozzle:r,seed:c*2.1+(e==="rill"?50:0)})})}var gp=Lu?450:1300,rP=`
uniform sampler2D uP,uV,uJ,uK; uniform float uT; uniform vec4 uMe; uniform float uDt;
layout(location=0) out highp vec4 oP; layout(location=1) out highp vec4 oV;
${fp}
vec4 rnd(vec2 p,float t){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099)+fract(t*vec4(.731,.417,.913,.559))); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx);}
void main(){ivec2 c=ivec2(gl_FragCoord.xy); vec4 P=texelFetch(uP,c,0), V=texelFetch(uV,c,0), J=texelFetch(uJ,c,0), K=texelFetch(uK,c,0);
 if(J.z<.01){oP=vec4(0.);oV=vec4(0.);return;}
 float dt=uDt, h=J.z; bool mist=K.y>.95, core=K.y<.66; vec4 r=rnd(gl_FragCoord.xy,uT); vec4 r2=rnd(gl_FragCoord.yx+71.,uT*1.37+3.);
 // air: big drops hardly notice it, the closed column shields itself on the way up, mist goes where the wind goes
 float gu=gustAt(J.xy,uT); vec3 air=vec3(WD.x,0.,WD.y)*(.35+2.6*gu)*(.35+.4*clamp(P.y,0.,1.6)); vec3 q=V.xyz-air; float k=mist?2.4:core?(V.y>0.?.018:.10):mix(.07,.17,K.z); V.xyz-=(vec3(0.,${Xa},0.)*(mist?.45:1.)+k*length(q)*q)*dt; vec3 at=P.xyz+V.xyz*dt; float age=P.w+dt;
 // you stand in the way: drops bounce off
 vec2 o=J.xy+at.xz-uMe.xz; float y=K.w+at.y-uMe.y, l=length(o); if(l<.30&&y>0.&&y<1.75&&uMe.w>.5){vec2 n=o/max(l,.01); at.xz+=n*(.31-l); float in_=dot(V.xz,n); V.xz+=n*(max(0.,-in_)*1.4+.5*r.x); V.y*=.55; V.xz+=(r.yz-.5)*.8;}
 bool down=at.y<0.&&V.y<0., gone=mist&&age>.8+1.3*K.z;
 if(!down&&!gone){oP=vec4(at,age);oV=V;return;}
 if(down&&!mist&&V.w<.5&&r.x<.38){   // a drop that lands throws up a few small ones
  float a=6.2832*r.y, s=.15+.75*r.z*r.z, e=min(1.,length(V.xyz)/5.); oV=vec4(cos(a)*s,(.5+1.7*r.w)*e,sin(a)*s,1.); oP=vec4(at.x,.004,at.z,0.); return;}
 // a new drop leaves the nozzle. the pressure is never quite steady, and drops that leave together share the same push
 float v0=sqrt(${(2*Xa).toFixed(2)}*h)*(1.+.035*h), tt=uT-dt*r.w, z=J.w, pu=1.+.055*sin(tt*3.1+z*3.)+.045*sin(tt*7.7+z)+.035*sin(tt*19.+z*5.); vec2 sway=vec2(sin(tt*6.3+z)+.6*sin(tt*13.7+z*2.),cos(tt*5.6+z*2.)+.6*sin(tt*16.1+z))*.0085;
 float a=6.2832*r.x, sp=core?.030*sqrt(-log(max(r.y,.02))):.03+.105*r.y*r.y; float v=v0*pu*(core?mix(.70,1.,pow(r2.x,.55)):mix(.72,1.05,r2.x)); if(mist){v*=.8;sp=.05+.07*r.y;}
 oV=vec4((cos(a)*sp+sway.x)*v0,v,(sin(a)*sp+sway.y)*v0,0.); vec2 at0=vec2(cos(a),sin(a))*r2.y*.016*min(1.,h+.3); oP=vec4(vec3(at0.x,K.x,at0.y)+oV.xyz*dt*r.w,dt*r.w*.5);}`;function aP(){let n=up.reduce((h,d)=>h+d.n,0);Pt.n=n,Pt.h=Math.ceil(n/Pt.w);let e=Pt.w*Pt.h,t=new Float32Array(e*4),i=new Float32Array(e*4),s=new Float32Array(e*4),r=new Float32Array(e*4),a=1,o=0,c=()=>(a=a*16807%2147483647)/2147483647;for(let h of up)for(let d=0;d<h.n;d++,o++){t.set([h.x,h.z,h.h,h.seed],o*4),i.set([h.nozzle,c(),c(),h.y],o*4);let p=Math.sqrt(2*Xa*h.h)*(.7+.3*c()),x=c()*2*p/Xa;s.set([(c()-.5)*.1*x,Math.max(.01,p*x-Xa/2*x*x),(c()-.5)*.1*x,x],o*4),r.set([0,p-Xa*x,0,0],o*4)}let l=h=>{let d=new _s(h,Pt.w,Pt.h,kn,xn);return d.needsUpdate=!0,d};Pt.J=l(t),Pt.K=l(i);let u={count:2,type:fn.extensions.has("EXT_color_buffer_float")?xn:vn,format:kn,minFilter:ut,magFilter:ut,depthBuffer:!1};Iu=[new Bt(Pt.w,Pt.h,u),new Bt(Pt.w,Pt.h,u)],bb=new Ct({glslVersion:su,depthTest:!1,depthWrite:!1,uniforms:{uP:{value:l(s)},uV:{value:l(r)},uJ:{value:Pt.J},uK:{value:Pt.K},uT:{value:0},uDt:{value:Za},uMe:{value:new Ge}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:rP});let f=new lc;f.setAttribute("position",new rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),f.setIndex([0,1,2,0,2,3]),f.instanceCount=n,Tu=new tt(f,new Ct({transparent:!0,depthWrite:!1,side:gt,uniforms:{uP:{value:null},uV:{value:null},uJ:{value:Pt.J},uK:{value:Pt.K},uLate:{value:0},uS:{value:xb}},vertexShader:`uniform sampler2D uP,uV,uJ,uK; uniform float uLate; uniform vec3 uS; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){ivec2 c=ivec2(gl_InstanceID%${Pt.w},gl_InstanceID/${Pt.w}); vec4 P=texelFetch(uP,c,0),V=texelFetch(uV,c,0),J=texelFetch(uJ,c,0),K=texelFetch(uK,c,0); bool mist=K.y>.95, core=K.y<.66, bit=V.w>.5; float h=J.z, age=P.w;
    vec3 rel=P.xyz+V.xyz*uLate; rel.y=max(rel.y,.003); vec3 w=vec3(J.x,K.w,J.y)+rel; vec4 mv=viewMatrix*vec4(w,1.); vec3 vv=(viewMatrix*vec4(V.xyz,0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x);
    float big=min(1.,.30+h*.45), s, len, a; vK=bit?0.:core?1.:mist?2.:0.;
    if(mist){s=(.09+.20*age)*big*(.6+.8*K.z); len=1.; a=.055*smoothstep(0.,.12,age)*(1.-smoothstep(.5,.8+1.3*K.z,age));}
    else if(core&&!bit){float up=clamp(rel.y/h,0.,1.); s=mix(.020,.050,smoothstep(0.,.5,up))*big*(.55+.9*K.z); if(V.y<0.)s*=.72; len=1.+min(sl*.017/s,5.); a=V.y>0.?.62:.50;}
    else {s=(bit?mix(.0035,.008,K.z):mix(.005,.0125,K.z*K.z))*(.55+.45*big); len=1.+min(sl*.010/s,7.); a=.92;}
    float px=-mv.z*.00085; if(s<px){a*=max(.25,s/px); s=px;} a*=smoothstep(.12,.5,-mv.z);
    mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vB=K.z; vA=a; vD=-mv.z; vL=.5+.5*dot(normalize(rel.xz+vec2(.0001)),normalize(uS.xz))*smoothstep(0.,.03,length(rel.xz)); gl_Position=projectionMatrix*mv;}`,fragmentShader:S1})),Tu.frustumCulled=!1,Tu.renderOrder=3,vb.add(Tu)}var S1=`varying vec2 vU; varying float vA,vK,vB,vD,vL; ${b1}
 void main(){float r=dot(vU,vU); if(r>1.)discard; float a; vec3 c;
  if(vK>1.5){a=vA*(1.-r)*(1.-r); c=vec3(1.5,1.68,1.85);}
  else if(vK>.5){float n=nd(vU*vec2(1.7,2.3)+vB*91.).x; a=vA*smoothstep(1.05,.25,r+(n-.5)*1.1); c=mix(vec3(.60,.80,1.02),vec3(1.95,1.95,1.93),smoothstep(.1,.95,vL*.62+n*.45+vU.y*.08));}
  else {a=vA*smoothstep(1.,.45,r); float g=length(vU-vec2(-.3,.35)); c=mix(vec3(1.25,1.45,1.65),vec3(.50,.72,.95),smoothstep(.75,.0,r)*.75)+vec3(2.6,2.5,2.3)*smoothstep(.42,.05,g);}
  c=mix(c,${fb},smoothstep(150.,560.,vD)); gl_FragColor=vec4(c,a);${x1}}`,hp=Lu?900:2200,bp=Array.from({length:hp},()=>({t:9,life:0})),hb=0,Ru,Cu,Ya,T1=new Ge(0,-99,0,0);function oP(){let n=new lc;n.setAttribute("position",new rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),Ru=new Oi(new Float32Array(hp*4),4),Cu=new Oi(new Float32Array(hp*4),4);for(let e of[Ru,Cu])e.setUsage(iu);n.setAttribute("aP",Ru),n.setAttribute("aV",Cu),n.instanceCount=0,Ya=new tt(n,new Ct({transparent:!0,depthWrite:!1,side:gt,vertexShader:`attribute vec4 aP,aV; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec3 vv=(viewMatrix*vec4(aV.xyz,0.)).xyz; float sl=length(vv.xy), s=aP.w, k=floor(aV.w), a=fract(aV.w); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x); float px=-mv.z*.00085; if(s<px){a*=max(.3,s/px);s=px;} a*=k<.5?smoothstep(.10,.55,-mv.z):smoothstep(.45,1.5,-mv.z); float len=k>1.5?1.:1.+min(sl*(k>.5?.016:.012)/s,8.); mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vA=a; vK=k; vB=fract(aP.w*977.); vL=.65; vD=-mv.z; gl_Position=projectionMatrix*mv;}`,fragmentShader:S1})),Ya.frustumCulled=!1,Ya.renderOrder=3,vb.add(Ya)}var vt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);function np(n,e,t,i,s,r,a,o,c=0){let l=bp[hb];hb=(hb+1)%hp,Object.assign(l,{x:n,y:e,z:t,vx:i,vy:s,vz:r,s:a,kind:o,t:-c,life:o===2?vt(.5,1.1):3,wy:ta(n,t)??-.02})}function xp(n,e,t,i,s=0,r=0){let a=Math.min(1,i/5),o=Math.round((Lu?.45:1)*(60+1150*a)),c=vt(6.28),l=.26+.1*a;Ja(n,t,.7,-.15*a-.02,-2.2*a,.35+.6*a);for(let u=0;u<10;u++){let f=u*.628+c;Ja(n+Math.cos(f)*.5,t+Math.sin(f)*.5,.22,.045*a,.5*a,.5*a)}Eu.push([.17,()=>Ja(n,t,.5,.07*a,2.9*a,.6*a)]);for(let u=0;u<o;u++){let f=vt(6.283),h=1+.45*Math.cos(f*7+c)+.25*Math.cos(f*12+c*2),d=vt(),p=(1.1+4.3*a)*(.22+.78*d*d**.4)*(.6+.4*h),x=(.5+1.5*a)*(.35+.75*vt())*(1.1-.35*d),g=l*vt(.75,1.2),m=u%2&&d<.8&&a>.12?1:0;np(n+Math.cos(f)*g,e+.01,t+Math.sin(f)*g,Math.cos(f)*x+s*.35,p*(m?.85:1),Math.sin(f)*x+r*.35,m?vt(.005,.018):.0014+.004*Math.random()**2.5,m,vt(.1))}for(let u=0;u<o*.22;u++){let f=vt(6.283),h=vt(.09);np(n+Math.cos(f)*h,e+.02,t+Math.sin(f)*h,vt(-.35,.35)+s*.2,vt(1.2,2.2+3*a),vt(-.35,.35)+r*.2,u%2?vt(.002,.006):vt(.012,.034),u%2?0:1,vt(.17,.28))}for(let u=0;u<46*a;u++){let f=vt(6.283);np(n+Math.cos(f)*.3,e+.1,t+Math.sin(f)*.3,Math.cos(f)*vt(.3,1),vt(.8,2.6),Math.sin(f)*vt(.3,1),vt(.1,.26),2,vt(.12))}}var Eu=[],Qd=0,ep=1;function Mb(n,e,t,i,s,r){let a=Math.hypot(s,r);if(a<.15)return Qd=.3,!1;let o=Math.min(1,a/2.2),c=s/a,l=r/a;for(let h of[-1,1])Ja(e+c*.24-l*h*.13,i+l*.24+c*h*.13,.17,0,1.9*o*n*60*.1,.035*o),Ja(e-c*.18-l*h*.12,i-l*.18+c*h*.12,.16,0,-1.7*o*n*60*.1,.02*o);if(Qd+=a*n,Qd<.62)return!1;Qd=0,ep=-ep;let u=e+c*.3-l*ep*.13,f=i+l*.3+c*ep*.13;Ja(u,f,.24,-.012,-.5*o,.35*o);for(let h=0;h<(Lu?20:48)*o;h++){let d=vt(6.283),p=vt(.3,1);np(u+Math.cos(d)*.1,t+.01,f+Math.sin(d)*.1,Math.cos(d)*p*.8+c*p*1.3*o,vt(.5,1.9)*o,Math.sin(d)*p*.8+l*p*1.3*o,h%4?vt(.0018,.0055):vt(.008,.02),h%4?0:1,vt(.05))}return!0}function cP(n){for(let e=Eu.length-1;e>=0;e--)(Eu[e][0]-=n)<=0&&(Eu[e][1](),Eu.splice(e,1));for(let e of bp){if(e.t>=e.life||(e.t+=n,e.t<0))continue;let t=.35+2.6*Ic(e.x,e.z),i=e.kind===2?2.2:e.kind?.05:.11,s=e.vx-ip*t*.6,r=e.vz-sp*t*.6,a=Math.hypot(s,e.vy,r)*i;e.vx-=s*a*n,e.vy-=(Xa*(e.kind===2?.35:1)+e.vy*a)*n,e.vz-=r*a*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<e.wy&&e.vy<0&&(ta(e.x,e.z)!==null&&e.kind!==2&&Ja(e.x,e.z,e.kind?.1:.07,0,e.kind?-.45:-.28,e.kind?.16:.05),e.life=0)}}function lP(n){let e=0;for(let t of bp)t.t>=t.life||t.t<0||(Ru.setXYZW(e,t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n,t.kind===2?t.s*(1+t.t*1.5):t.s),Cu.setXYZW(e,t.vx,t.vy,t.vz,t.kind+(t.kind===2?.12*(1-t.t/t.life):t.kind?.62:.85)),e++);Ya.geometry.instanceCount=e,Ya.visible=e>0,e&&(Ru.needsUpdate=Cu.needsUpdate=!0)}var E1={palm:[6.6,.34,.34,.3,0,2],tree:[2.9,.085,.85,.055,.34,0],o_tree:[6.2,.2,.46,.15,.36,0],o_weep:[5.6,.17,.42,.13,.2,1],o_orch:[2.8,.08,.8,.06,.34,0],o_shrub:[.75,.035,1.3,.02,.3,0],o_bush:[.95,.03,1.2,.018,.28,0],o_bushf:[.8,.03,1.2,.018,.28,0],o_bushg:[1.5,.05,1,.025,.28,0],o_thuja:[1,.035,1.5,.01,.16,0]},wb=Object.keys(E1),uP=`${fp}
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
}`;function hP(n){let e=n.index,t=n.attributes.position,i=t.count,s=new Int32Array(i).map((c,l)=>l),r=c=>{for(;s[c]!==c;)c=s[c]=s[s[c]];return c};for(let c=0;c<e.count;c+=3){let l=r(e.getX(c));s[r(e.getX(c+1))]=l,s[r(e.getX(c+2))]=l}let a=new Float32Array(i*4),o=new Float32Array(i*4);for(let c=0;c<i;c++){let l=r(c)*4;a[l]+=t.getX(c),a[l+1]+=t.getY(c),a[l+2]+=t.getZ(c),a[l+3]++}for(let c=0;c<i;c++){let l=r(c)*4,u=a[l+3],f=Math.sin((a[l]*12.99+a[l+1]*78.23+a[l+2]*37.72)/u)*43758.5;o.set([a[l]/u,a[l+1]/u,a[l+2]/u,f-Math.floor(f)],c*4)}n.setAttribute("aCard",new rt(o,4))}function Sb(n,e){let t=E1[e.replace("~lo","")];if(!t)return;let i=n.material,s=i.clone(),r=i.onBeforeCompile,a=i.customProgramCacheKey(),o=t[5]!==2&&/^img:o_(leaf|shade|weep|flora)/.test(i.name);o&&hP(n.geometry),o&&(s.defines={...s.defines,USE_CARD:""});let c={value:new Ge(...t)},l={value:new ve(t[4],t[5])};s.onBeforeCompile=(u,f)=>{r.call(s,u,f),Object.assign(u.uniforms,{uT:ea,uTree:c,uLeaf:l}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+uP).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 swayed=position; sway(swayed,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=swayed;")},s.customProgramCacheKey=()=>a+"wind"+(o?1:0),n.material=s}function Tb(n,e,t){fn=n,vb=e,tp=t}function Eb(){if(oP(),Pc=up.length>0&&(fn.extensions.has("EXT_color_buffer_float")||fn.extensions.has("EXT_color_buffer_half_float")),Pc&&(aP(),nP(),Ns.on.value=1),ea.value=1,Pc)for(let n=0;n<70;n++)A1()}function A1(){let n=fn.autoClear,e=fn.getRenderTarget();if(fn.autoClear=!1,ea.value=(ea.value+Za)%7200,Pc){let t=bb.uniforms,[i,s]=Iu;t.uT.value=ea.value,t.uMe.value.copy(T1),m1(bb,s),Au.uniforms.uP0.value=t.uP.value,Au.uniforms.uV0.value=t.uV.value,t.uP.value=s.textures[0],t.uV.value=s.textures[1],Au.uniforms.uP1.value=s.textures[0],Iu=[s,i],sP(),Pu.uniforms.uA.value=Ka[0].texture,m1(Pu,Ka[1]),Ka.reverse(),fn.setRenderTarget(Ka[0]),fn.render(mb,rp),ja&&(ap.geometry.setDrawRange(0,ja),op.needsUpdate=cp.needsUpdate=!0,fn.render(ap,rp))}ja=0,cP(Za),fn.setRenderTarget(e),fn.autoClear=n}function Ab(n,e,t,i){let s=Math.min(.07,Math.max(0,n-p1));p1=n,T1.set(e,t,i,1),wu+=s;let r=0;for(;wu>=Za&&r++<5;)wu-=Za,A1();if(Pc){Ns.tex.value=Ka[0].texture;let a=Tu.material.uniforms;a.uP.value=Iu[0].textures[0],a.uV.value=Iu[0].textures[1],a.uLate.value=wu}Ya&&lP(wu)}var fP={get ok(){return Pc},get drops(){return Pt.n},get bits(){return bp.filter(n=>n.t<n.life).length},read(){let n=new Float32Array(hn*hn*4),e=new Uint16Array(hn*hn*4);fn.readRenderTargetPixels(Ka[0],0,0,hn,hn,e);for(let t=0;t<e.length;t++)n[t]=Vl.fromHalfFloat(e[t]);return n},SIM:hn,SIZE:$a,centre:Ns.c.value};var Nb={};Di(Nb,{again:()=>Db,debug:()=>mP,init:()=>Pb,paint:()=>Ib,reach:()=>_p,show:()=>Lb});var Fs=48,dP=640,vp={x0:-8.5,x1:48.5,y0:-4,y1:22},I1=[0,2.75,5.3,8.55,11.8,-3.5],to=new Map,na=new es,Cb="#24303a",pP=new Jt({color:Cb,side:cn,toneMapped:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-400}),si=null,L1,eo,D1=[0,0,0],yp=0,Qa=0,R1="",C1=0;function Pb(n){si=n,eo=si.canvas,L1=eo.getContext("2d")}var N1=n=>{let e=0;return n<-1.2?5:(I1.forEach((t,i)=>{i<5&&n>t-1.2&&(e=i)}),e)};function P1(n,e,t,i,s,r,a,o,c){let{R:l,sc:u}=si,f=l.getDrawingBufferSize(new ve),h=l.getPixelRatio(),d=Math.min((i-e)/(s-t)*dP*(c?1.1:1),f.x),p=Math.floor(Math.min(d,f.y*(i-e)/(s-t))),x=Math.floor(p*(s-t)/(i-e));Object.assign(na,{left:-(i-e)/2,right:(i-e)/2,top:(s-t)/2,bottom:-(s-t)/2,near:a,far:o}),na.position.set((e+i)/2,r,-(t+s)/2),na.rotation.set(-Math.PI/2,0,0),na.updateProjectionMatrix(),na.updateMatrixWorld();let{near:g,far:m}=u.fog,v=l.toneMappingExposure,_=si.U.on.value,y=l.autoClear,w=l.getClearColor(new Me),M=si.sky;u.fog.near=1e7,u.fog.far=2e7,si.U.on.value=0,M.visible=!1,l.toneMappingExposure=c?1.25:.8,l.setClearColor(Cb),si.lod(!1,na),l.setViewport(0,0,p/h,x/h),l.setScissor(0,0,p/h,x/h),l.setScissorTest(!0),l.clear(),l.autoClear=!1,l.render(u,na),c&&(u.overrideMaterial=pP,l.render(u,na),u.overrideMaterial=null);let b=document.createElement("canvas");b.width=p,b.height=x,b.getContext("2d").drawImage(l.domElement,0,l.domElement.height-x,p,x,0,0,p,x),l.setScissorTest(!1),l.setViewport(0,0,f.x/h,f.y/h),l.autoClear=y,l.setClearColor(w),l.toneMappingExposure=v,M.visible=!0,si.U.on.value=_,u.fog.near=g,u.fog.far=m,to.set(n,{c:b,x0:e,y0:t,x1:i,y1:s})}function Ib(){if(!si)return;let[n,e,t]=D1,i=si.outside();if(yp--,!i){let c=N1(t),l="f"+c;to.has(l)||(P1(l,vp.x0,vp.y0,vp.x1,vp.y1,I1[c]+2.15,.01,c===1?5.2:2.6,!0),yp=20);return}let s=null,r=46,a=Math.floor(n/Fs),o=Math.floor(e/Fs);for(let c=a-1;c<=a+1;c++)for(let l=o-1;l<=o+1;l++){if(to.has(c+","+l))continue;let u=Math.hypot(Math.max(c*Fs-n,0,n-(c+1)*Fs),Math.max(l*Fs-e,0,e-(l+1)*Fs));u<r&&(r=u,s=[c,l])}s&&(r===0||yp<=0)&&(P1(s.join(),s[0]*Fs,s[1]*Fs,(s[0]+1)*Fs,(s[1]+1)*Fs,95,1,130,!1),yp=8)}function Lb(n,e,t,i){D1=[n,e,t];let s=performance.now();if(!si||s-C1<30)return;C1=s;let r=si.outside(),a=N1(t),o=eo.clientWidth;if(!o)return;let c=Math.min(devicePixelRatio||1,2),l=Math.round(o*c);eo.width!==l&&(eo.width=eo.height=l);let u=r?27:10.5;Qa=Qa?Qa+(u-Qa)*.12:u;let f=l/2/Qa,h=L1;h.setTransform(1,0,0,1,0,0),h.fillStyle=Cb,h.fillRect(0,0,l,l),h.imageSmoothingQuality="high",h.translate(l/2,l/2),h.rotate(i),h.scale(f,f);let d=y=>h.drawImage(y.c,y.x0-n,-(y.y1-e),y.x1-y.x0+.05,y.y1-y.y0+.05),p=Qa*1.02;for(let[y,w]of to)y[0]!=="f"&&w.x1>n-p&&w.x0<n+p&&w.y1>e-p&&w.y0<e+p&&d(w);if(!r){h.fillStyle="rgba(20,28,36,.62)",h.fillRect(-p*2,-p*2,p*4,p*4);let y=to.get("f"+a);y&&d(y)}for(let[y,w,M,b]of si.dots?.()??[])Math.hypot(y-n,w-e)>_p()||(h.globalAlpha=Math.abs(M-t)>2.2?.4:1,h.beginPath(),h.arc(y-n,e-w,4.2*l/132/f,0,7),h.fillStyle=b,h.fill(),h.lineWidth=1.6*l/132/f,h.strokeStyle="#fff",h.stroke());h.globalAlpha=1,h.setTransform(1,0,0,1,l/2,l/2);let x=l/132,g=i+Math.PI/2-.119,m=l/2-9*x;h.fillStyle="#fff",h.font=`700 ${10.5*x}px system-ui,sans-serif`,h.textAlign="center",h.textBaseline="middle",h.lineWidth=3*x,h.strokeStyle="rgba(16,24,32,.75)",h.strokeText("N",Math.sin(g)*m,-Math.cos(g)*m),h.fillText("N",Math.sin(g)*m,-Math.cos(g)*m);let v=h.createRadialGradient(0,0,0,0,0,34*x);v.addColorStop(0,"rgba(255,255,255,.75)"),v.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=v,h.beginPath(),h.moveTo(0,0),h.arc(0,0,34*x,-Math.PI/2-.62,-Math.PI/2+.62),h.fill(),h.beginPath(),h.arc(0,0,5.2*x,0,7),h.fillStyle="#e5482d",h.fill(),h.lineWidth=2*x,h.strokeStyle="#fff",h.stroke();let _="Map. You are "+(r&&t<2?"outside":"on: "+si.level(t));_!==R1&&(R1=_,eo.setAttribute("aria-label",_))}var _p=()=>Qa*.94;function Db(){to.clear()}var mP={tiles:to};var Gb={};Di(Gb,{init:()=>zb,show:()=>Hb});var vi={tops:[{id:"tee",name:"T-shirt",src:"male_casualsuit04",print:1,colour:"#26282c"},{id:"fit",on:"f",name:"Fitted T-shirt",src:"female_casualsuit01",print:1,colour:"#c9d6cf"},{id:"long",name:"Long sleeves",src:"male_casualsuit02",print:1,colour:"#3f6b57"},{id:"hoodie",back:1,name:"Staff hoodie",src:"male_casualsuit02",own:1,colour0:"#26282c"},{id:"check",name:"Check shirt",src:"male_casualsuit03",own:1,gray:"dye"},{id:"blouse",on:"f",name:"Blouse",src:"female_elegantsuit01",colour:"#e8e2d4"},{id:"field",name:"Field jacket",src:"male_casualsuit05",own:1,gray:"solid"},{id:"suit",name:"Suit jacket",src:"male_elegantsuit01",own:1,gray:"solid",key:1},{id:"dinner",name:"Dinner jacket",src:"toigo_suit_with_dinner_jacket",own:1,gray:"solid",key:1},{id:"double",on:"f",name:"Double breasted",src:"toigo_female_double-breasted_suit",own:1,gray:"solid",key:1},{id:"blazer",on:"f",name:"Fitted blazer",src:"toigo_female_suit",own:1,gray:"solid",key:1},{id:"shirt",name:"Shirt and jeans",src:"male_casualsuit01",own:1,gray:"dye",whole:1},{id:"overall",name:"Overalls",src:"male_worksuit01",own:1,gray:"dye",whole:1},{id:"robe",on:"f",name:"Robe",src:"mindfront_kimono",own:1,gray:"dye",whole:1},{id:"dress",on:"f",name:"Long dress",src:"aethelraed_flapper_dress",own:1,gray:"solid",whole:1},{id:"midi",on:"f",name:"Midi dress",src:"toigo_halter_dress_midi",own:1,gray:"solid",whole:1}],legs:[{id:"jeans",name:"Jeans",src:"male_casualsuit04",own:1,gray:"dye"},{id:"leggings",name:"Leggings",src:"female_sportsuit01",colour:"#2e3138"},{id:"pleat",name:"Suit trousers",src:"male_elegantsuit01",own:1,gray:"solid"},{id:"skirt",on:"f",name:"Skirt",src:"female_elegantsuit01",own:1,gray:"solid"},{id:"pencil",on:"f",name:"Pencil skirt",src:"toigo_female_suit",own:1,gray:"solid"}],shoes:[{id:"s1",name:"Brown leather shoes",src:"shoes01",own:1},{id:"s2",name:"Camouflage trainers",src:"shoes02",own:1},{id:"s3",name:"Black shoes",src:"shoes03",own:1},{id:"s4",name:"Black shoes with socks",src:"shoes04",own:1},{id:"s5",name:"Striped trainers",src:"shoes05",own:1},{id:"s6",name:"Blue trainers",src:"shoes06",own:1}],hair:[{id:"bald",name:"No hair",src:""},{id:"crop",on:"m",name:"Cropped",src:"short04"},{id:"short",on:"m",name:"Short",src:"short01"},{id:"fringe",on:"m",name:"Short fringe",src:"short02"},{id:"swept",name:"Swept",src:"short03"},{id:"slick",on:"m",name:"Slicked back",src:"culturalibre_hair_02"},{id:"tousled",on:"m",name:"Tousled",src:"culturalibre_hair_05"},{id:"afro",name:"Afro",src:"afro01"},{id:"bob",on:"f",name:"Bob",src:"bob02"},{id:"layers",on:"f",name:"Layered bob",src:"bob01"},{id:"blunt",on:"f",name:"Blunt bob",src:"toigo_blunt_bob"},{id:"bangs",on:"f",name:"Bob with fringe",src:"toigo_blunt_bob_with_bangs"},{id:"angled",on:"f",name:"Angled bob",src:"toigo_inverted_bob"},{id:"curl",on:"f",name:"Curled bob",src:"toigo_curled_under_bob_with_bangs"},{id:"pony",on:"f",back:1,name:"Ponytail",src:"ponytail01"},{id:"braid",on:"f",back:1,name:"Braid",src:"braid01"},{id:"twin",on:"f",back:1,name:"Two braids",src:"elvs_double_mh_braid"},{id:"crown",on:"f",back:1,name:"Braided bun",src:"elvs_reverse_french_braid_bun"},{id:"bun",on:"f",back:1,name:"Low bun",src:"rehmanpolanski_hair_bun_brown"},{id:"wavy",on:"f",name:"Long",src:"long01"},{id:"sleek",on:"f",name:"Long and straight",src:"culturalibre_hair_01"}],eyes:[{id:"darkbrown",name:"Dark brown",src:"darkbrown"},{id:"blackbrown",name:"Black brown",src:"blackbrown"},{id:"brown",name:"Brown",src:"brown"},{id:"brownlight",name:"Light brown",src:"brownlight"},{id:"green",name:"Green",src:"green"},{id:"bluegreen",name:"Blue green",src:"bluegreen"},{id:"grey",name:"Grey",src:"grey"},{id:"lightblue",name:"Light blue",src:"lightblue"},{id:"blue",name:"Blue",src:"blue"},{id:"deepblue",name:"Violet",src:"deepblue"},{id:"ice",name:"Pale green",src:"ice"}],colours:{cloth:["#f2f2ee","#c9c1b2","#8d9196","#26282c","#7c1f2b","#c0392f","#d8712f","#d8a13c","#a3de83","#3f6b57","#4f9a94","#7fb2d6","#33507a","#1d2747","#6a4a86","#d79aa8","#7b4a3a"],hair:["#1c1614","#2a2220","#3a2419","#5b3a26","#8a6844","#c49a5c","#e4cf9c","#a4553a","#77716c","#d6d3ce","#33507a","#4f9a94","#6a4a86","#c04f7a"],skin:["#eac3aa","#ddae8c","#c99672","#b97f58","#95603f","#74462d","#55321f","#3b241a"]},cast:[{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"fringe",eyes:"brown",topc:"#26282c",hairc:"#2a2220",beard:.5,print:1},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"sleek",eyes:"brownlight",topc:"#7b4a57",legsc:"#8b8782",hairc:"#3a2419"},{sex:"m",top:"tee",legs:"jeans",shoes:"s3",hair:"short",eyes:"darkbrown",topc:"#d8a13c",hairc:"#1c1614",beard:.35},{sex:"f",top:"fit",legs:"jeans",shoes:"s4",hair:"pony",eyes:"green",topc:"#c9d6cf",hairc:"#4a3022"},{sex:"m",top:"tee",legs:"jeans",shoes:"s2",hair:"tousled",eyes:"darkbrown",topc:"#e6e3dc",hairc:"#2a2220",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"afro",eyes:"darkbrown",topc:"#e8e2d4",legsc:"#3a3d44",hairc:"#241a17"},{sex:"m",top:"shirt",legs:"jeans",shoes:"s5",hair:"crop",eyes:"brownlight",hairc:"#8a6844",beard:.3},{sex:"f",top:"long",legs:"jeans",shoes:"s1",hair:"crown",eyes:"darkbrown",topc:"#cfc4b0",legsc:"#2e3138",hairc:"#241a17",glasses:1},{sex:"m",top:"check",legs:"jeans",shoes:"s1",hair:"crop",eyes:"darkbrown",hairc:"#2a2220",beard:.75},{sex:"f",top:"blazer",legs:"pencil",shoes:"s6",hair:"wavy",eyes:"brown",hairc:"#3a2419"},{sex:"m",top:"suit",legs:"pleat",shoes:"s3",hair:"slick",eyes:"brown",hairc:"#77716c",beard:.4},{sex:"f",top:"fit",legs:"jeans",shoes:"s2",hair:"braid",eyes:"darkbrown",topc:"#b5483f",hairc:"#201715"},{sex:"m",top:"field",legs:"jeans",shoes:"s4",hair:"short",eyes:"darkbrown",hairc:"#1d1614"},{sex:"f",top:"fit",legs:"jeans",shoes:"s5",hair:"bob",eyes:"blue",topc:"#33507a",legsc:"#4a4a50",hairc:"#a4553a"},{sex:"m",top:"overall",legs:"jeans",shoes:"s3",hair:"fringe",eyes:"brown",hairc:"#4a423d",beard:.9},{sex:"f",top:"long",legs:"jeans",shoes:"s6",hair:"angled",eyes:"darkbrown",topc:"#3c5a52",legsc:"#c9c1b2",hairc:"#2a2220"},{sex:"m",top:"long",legs:"jeans",shoes:"s2",hair:"crop",eyes:"blue",topc:"#3f6b57",hairc:"#4b3527",glasses:1},{sex:"f",top:"fit",legs:"jeans",shoes:"s3",hair:"bun",eyes:"darkbrown",topc:"#4f9a94",hairc:"#1f1715"},{sex:"m",top:"tee",legs:"jeans",shoes:"s4",hair:"tousled",eyes:"darkbrown",topc:"#8f3f3a",hairc:"#1d1a1a"},{sex:"f",top:"fit",legs:"jeans",shoes:"s1",hair:"bangs",eyes:"darkbrown",topc:"#e0c9c9",hairc:"#1e1a1c"}]};var Fb=vi.cast.length,Mp=n=>`hsl(${30+Math.round(n*111)%300} 72% 46%)`,bP=["top","legs","shoes","hair"],xP=["topc","legsc","shoesc","hairc","skin"],vP={top:"tops",legs:"legs",shoes:"shoes",hair:"hair",eyes:"eyes"},yP={top:"tee",legs:"jeans",shoes:"s1",hair:"crop"},_P=["eyes","beard","glasses","print"],Ub=n=>vi[vP[n]],xr=(n,e)=>Ub(n).find(t=>t.id===e);function ia(n){if(!n||typeof n!="object")return null;let e={};for(let t of bP)xr(t,n[t])&&(e[t]=n[t]);for(let t of xP)typeof n[t]=="string"&&/^#[0-9a-f]{6}$/i.test(n[t])&&(e[t]=n[t].toLowerCase());return Object.keys(e).length?e:null}var no=(n,e)=>{let t=vi.cast[n]??vi.cast[0],i={...yP,...e??t};for(let s of _P)i[s]=t[s];return i},br={wide:10,w:144,h:160,parts:["cast","tops","legs","shoes","hair"]},F1=(n,e)=>{for(let t of br.parts){if(t===n)return[e%br.wide,Math.floor(e/br.wide)];e+=vi[t].length}},kb=br.parts.reduce((n,e)=>n+vi[e].length,0);var Ob={school:{at:[22,-3],say:"The school is this way",here:[[-20,-66],[60,-66],[60,30],[-20,30]]},dorms:{at:[165,-345],say:"The student residence is this way",here:[[103,-226],[103,-218],[116,-212],[172,-216],[228,-223],[213,-326],[250,-337],[241,-396],[213,-390],[192,-558],[76,-540],[97,-459],[114,-337],[119,-284]]}},U1=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[a,o]=t[s],[c,l]=t[r];o>e!=l>e&&n<(c-a)*(e-o)/(l-o)+a&&(i=!i)}return i},MP=matchMedia("(prefers-reduced-motion: reduce)"),Lc=n=>Math.atan2(Math.sin(n),Math.cos(n)),Fu=n=>(Lc(n)*180/Math.PI).toFixed(1),Tp=(n,e)=>{n.was!==e&&n.setAttribute("transform",n.was=e)},Sp,O1,B1,z1,Bb={},Du="",io=0,k1=0,wp=new Map;function zb(n,e={}){Sp=n,Bb=e,O1=n.querySelector(".pin"),B1=n.querySelector(".icon"),z1=n.querySelector(".others")}var wP=.245,SP=.085,TP=.14,EP=[.15,.2],AP=[.3,.38];function RP(n){n.sort((r,a)=>r.dir-a.dir);let e=0,t=-1;n.forEach((r,a)=>{let o=n[(a||n.length)-1],c=a?r.dir-o.dir:r.dir-o.dir+Math.PI*2;c>t&&(t=c,e=a)});let i=[],s=null;for(let r=0;r<n.length;r++){let a=n[(e+r)%n.length],o=s?.at(-1),c=o&&Nu.get(a.id)!==void 0&&Nu.get(a.id)===Nu.get(o.id)?1:0;s&&Lc(a.dir-o.dir)<EP[c]&&Lc(a.dir-s[0].dir)<AP[c]?s.push(a):i.push(s=[a])}return Nu.clear(),i.map(r=>{let a=Math.min(...r.map(o=>o.id));for(let o of r)Nu.set(o.id,a);return{key:a,n:r.length,look:r[0].look,true:Math.atan2(r.reduce((o,c)=>o+Math.sin(c.dir),0),r.reduce((o,c)=>o+Math.cos(c.dir),0))}})}var Nu=new Map;function CP(){let n=document.createElementNS("http://www.w3.org/2000/svg","g");return n.innerHTML='<g class="size"><path stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><text text-anchor="middle" dy=".36em" fill="#fff"/></g>',z1.append(n),{g:n,path:n.querySelector("path"),text:n.querySelector("text"),side:0,at:null,was:""}}function PP(n,e,t,i){let s=Bb.reach?.()??0,r={1:[],[-1]:[]},a=[],o=new Set;for(let c of Bb.people?.()??[]){let l=c.now.x-n,u=c.now.y-e;Math.hypot(l,u)>s&&a.push({id:c.id,look:c.look,dir:Math.atan2(l,u)})}for(let c of RP(a)){let l=wp.get(c.key);l||wp.set(c.key,l=CP()),o.add(c.key),l.true=c.true,l.half=c.n>1?TP:SP;let u=c.n+"|"+c.look;if(l.was!==u){l.was=u;let h=c.n>1;l.path.setAttribute("d",h?"M0-16.5 7.2-5.4A9 9 0 1 1-7.2-5.4Z":"M0-12 4.9-3.5A6 6 0 1 1-4.9-3.5Z"),l.path.setAttribute("fill",h?"#16201b":Mp(c.look)),l.text.textContent=h?c.n:"",l.g.dataset.n=c.n}let f=Lc(l.true-io);(!l.side||Math.abs(f)>.43)&&(l.side=f<0?-1:1),l.off=f*l.side,r[l.side].push(l)}for(let[c,l]of wp)o.has(c)||(l.g.remove(),wp.delete(c));for(let c of[1,-1]){let l=wP;for(let u of r[c].sort((f,h)=>f.off-h.off)){let f=Math.max(u.off,l+u.half),h=io+f*c;l=f+u.half,u.at=u.at===null?h:u.at+Lc(h-u.at)*i,Tp(u.g,`rotate(${Fu(u.at+t)}) translate(0 -70) rotate(${Fu(u.true-u.at)})`),Tp(u.text,`rotate(${Fu(-u.true-t)})`)}}}function Hb(n,e,t){if(!Sp)return;let i=performance.now(),s=Math.min(.1,(i-k1)/1e3);k1=i;let r=U1(n,e,Ob.school.here)?"dorms":U1(n,e,Ob.dorms.here)?"school":Du||"school",a=Ob[r],o=Math.atan2(a.at[0]-n,a.at[1]-e),c=!Du,l=MP.matches?1:1-Math.exp(-s*7);r!==Du&&(Du=r,Sp.dataset.to=Du,Sp.setAttribute("aria-label",a.say)),io=c?o:io+Lc(o-io)*l,Tp(O1,`rotate(${Fu(io+t)}) translate(0 -64)`),Tp(B1,`rotate(${Fu(-io-t)})`),PP(n,e,t,l)}var qp={};Di(qp,{call:()=>Ax,debug:()=>rI,door:()=>Rx,dots:()=>Fx,enter:()=>Dx,init:()=>Cx,live:()=>Sr,near:()=>Gp,net:()=>wx,people:()=>Ex,preview:()=>Px,self:()=>Ix,some:()=>Vp,tell:()=>co,update:()=>Oc,wear:()=>Lx,who:()=>Nx});var IP={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array},so=new Map,Ap=(n,e)=>(so.has(n)||so.set(n,e().catch(t=>{throw so.delete(n),t})),so.get(n)),Rp=n=>Ap(n,async()=>{let e=await mr(await Vt("people:"+n)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s={h:i},r=4+t;for(let[a,o,c,l]of i.arrays){let u=IP[o],f=c*u.BYTES_PER_ELEMENT,h=new Uint8Array(l*f);for(let d=0;d<f;d++)for(let p=0;p<l;p++)h[p*f+d]=e[r+d*l+p];r+=l*f,s[a]=new u(h.buffer)}return s}),Wb=n=>Ap("avif:"+n,()=>Vt("people:"+n+":pic")),LP=n=>Ap("pic:"+n,async()=>{let e=new Ot(await Vd(await Wb(n)));return e.colorSpace=bt,e.flipY=!1,e.anisotropy=4,e.needsUpdate=!0,e}).catch(e=>{throw so.delete("avif:"+n),e}),Ep=new Map,ku=new Set,DP=n=>{Ep.set(n,(Ep.get(n)??0)+1),ku.delete(n)},H1=n=>{let e=Ep.get(n)-1;if(Ep.set(n,e),!e)for(ku.add(n);ku.size>12;){let[t]=ku;ku.delete(t),so.get("pic:"+t)?.then(i=>{i.dispose(),i.image?.close?.()},()=>{}),so.delete("pic:"+t)}},V1=(n,e)=>{for(let t=e;t<n.length;t++)n[t]+=n[t-e];return n},W1=()=>Rp("base").then(n=>(n.sum??=V1(n.mean,3),n)),q1=n=>Ap("body:"+n,async()=>{let[e,t]=await Promise.all([W1(),Rp("body_"+n)]),i=V1(t.pos,3),s=new Float32Array(i.length);for(let r=0;r<i.length;r++)s[r]=(e.sum[r]+i[r])*e.h.step;return{P:s,h:t.h}});function Vb(n,e,t){let i=new Float32Array(n.length);for(let s=0;s<e.length;s+=3){let r=t[e[s]]*3,a=t[e[s+1]]*3,o=t[e[s+2]]*3,c=n[a]-n[r],l=n[a+1]-n[r+1],u=n[a+2]-n[r+2],f=n[o]-n[r],h=n[o+1]-n[r+1],d=n[o+2]-n[r+2],p=l*d-u*h,x=u*f-c*d,g=c*h-l*f;for(let m of[r,a,o])i[m]+=p,i[m+1]+=x,i[m+2]+=g}return i}function NP(n,e){let t=n.ref.length/3,i=new Float32Array(t*3),s=n.h.wide,r=n.h.off,a=[0,1,2].map(o=>{let c=n.h.scale?.[o];return n.h.scale?c?Math.abs(e[c[0]*3+o]-e[c[1]*3+o])/c[2]:.1:1});for(let o=0;o<t;o++){let c=n.w[o*2]*s,l=n.w[o*2+1]*s,u=1-c-l,f=n.ref[o*3]*3,h=n.ref[o*3+1]*3,d=n.ref[o*3+2]*3;for(let p=0;p<3;p++)i[o*3+p]=e[f+p]*c+e[h+p]*l+e[d+p]*u+n.off[o*3+p]*r*a[p]}return i}function G1({X:n,g:e},t,i,s,r=()=>!0){let a=e.src,o=Vb(n,e.idx.subarray(0,e.h.lod[0]),a),c=[],l=9,u=-9;for(let p=0;p<t.length/3;p++)r(p)&&(l=Math.min(l,t[p*3+1]),u=Math.max(u,t[p*3+1]));let f=(p,x)=>{if(p[1]<l-.03||p[1]>u+.03)return;let g=Math.hypot(...x)||1;c.push(...p,x[0]/g,x[1]/g,x[2]/g)},h=(p,x)=>[p[x*3],p[x*3+1],p[x*3+2]];for(let p=0;p<n.length/3;p++)f(h(n,p),h(o,p));for(let p=0;p<e.h.lod[0];p+=3){let x=[0,1,2].map(m=>a[e.idx[p+m]]),g=m=>[0,1,2].map(v=>x.reduce((_,y)=>_+m[y*3+v],0)/3);f(g(n),g(o))}let d=new Float32Array(c);for(let p=0;p<t.length/3;p++){if(!r(p))continue;let x=p*3,g=t[x],m=t[x+1],v=t[x+2],_=i[x],y=i[x+1],w=i[x+2],M=.0036,b=-1;for(let D=0;D<d.length;D+=6){let N=g-d[D],C=m-d[D+1],k=v-d[D+2],B=N*N+C*C+k*k;B>.0036||_*d[D+3]+y*d[D+4]+w*d[D+5]<=0||B<M&&(M=B,b=D)}if(b<0)continue;let S=(g-d[b])*d[b+3]+(m-d[b+1])*d[b+4]+(v-d[b+2])*d[b+5],L=Math.sqrt(Math.max(0,M-S*S)),R=Math.min(0,-s-S)*(1-Math.min(1,Math.max(0,(L-.012)/.04)));for(let D=0;D<3;D++)t[x+D]+=d[b+3+D]*R}}var FP={skin:"vec4 t=texture2D(map,vMapUv); vec3 c=t.rgb*tone; c=mix(c,hair*.53,clamp((1.-t.a)/.6*beard,0.,1.)*.92); c=mix(c,hair*.61,vZone*.9); diffuseColor.rgb*=c;",cloth:"vec4 t=texture2D(map,vec2(vMapUv.x,two>.5?vMapUv.y*.497+.0015:vMapUv.y)), g=two>.5?texture2D(map,vec2(vMapUv.x,vMapUv.y*.497+.5015)):t; vec4 dye=vZone>.5?vec4(1.,1.,1.,0.):dyeA; vec3 c=mix(t.rgb,min(vec3(1.),g.rgb*1.64)*dye.rgb,two>.5?dye.a*smoothstep(.5,.9,g.a):1.); c=mix(c,print.rgb,two>.5?0.:clamp((1.-t.a)/.6,0.,1.)*print.a); diffuseColor.rgb*=c;",hair:"vec4 t=texture2D(map,vMapUv); diffuseColor*=vec4(t.rgb*hair,t.a);",eyes:"diffuseColor.rgb*=texture2D(map,vMapUv*vec2(.25,.3333)+eye).rgb;"};function UP(n,e,t=0){let i=new Pn({map:e,roughness:n==="eyes"?.3:.78,side:n==="skin"||n==="eyes"?Qn:gt}),s=()=>({value:new Me(1,1,1)}),r=i.userData.u={tone:s(),hair:s(),beard:{value:0},dyeA:{value:new Ge},print:{value:new Ge},two:{value:t},eye:{value:new ve}};return n==="hair"&&Object.assign(i,{alphaTest:.42,alphaToCoverage:!0,blending:pc,blendSrc:Kr,blendDst:ql,blendSrcAlpha:ql,blendDstAlpha:Kr}),i.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float zone; varying float vZone;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vZone=zone;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vZone; uniform vec3 tone,hair; uniform float beard,two; uniform vec4 dyeA,print; uniform vec2 eye;`).replace("#include <map_fragment>",FP[n])},i.customProgramCacheKey=()=>"wear-"+n,i}var Us=new Me,Uu=(n,e)=>{e?(Us.set(e),n.set(Us.r,Us.g,Us.b,1)):n.set(1,1,1,0)};function Ou(n,e,t){let i=no(e,t),s=n.parts,r=(l,u)=>i[u]??xr(l,i[l])?.colour,a=Math.max(0,Ub("eyes").findIndex(l=>l.id===i.eyes));{let l=s.skin.userData.u;if(l.beard.value=i.beard??0,i.skin){Us.set(n.h.skin);let[u,f,h]=Us.toArray();Us.set(i.skin),l.tone.value.setRGB(Math.min(6,Us.r/u),Math.min(6,Us.g/f),Math.min(6,Us.b/h))}else l.tone.value.setRGB(1,1,1)}let o=i.hairc??"#2a2220";for(let l of["skin","hair"])s[l]&&s[l].userData.u.hair.value.set(o);s.eyes.userData.u.eye.value.set(a%4*.25,Math.floor(a/4)/3),Uu(s.top.userData.u.dyeA.value,r("top","topc")),s.legs&&Uu(s.legs.userData.u.dyeA.value,r("legs","legsc")),Uu(s.shoes.userData.u.dyeA.value,i.shoesc),s.glasses&&Uu(s.glasses.userData.u.dyeA.value,"#22201f");let c=s.top.userData.u.print.value;Uu(c,"#f2f2ee"),c.w=i.print?1:0}var Dc=(n,e)=>{let t=no(n,e),i=xr("top",t.top).whole;return[n,t.top,i?"":t.legs,t.shoes,t.hair,t.glasses?1:0].join()},kP=new Set([5,9,17,12,13,20,21]);function X1(n,e,t){return[["skin","base","body_"+n],["eyes","eyes","eyes"],["top","tops_"+e.top],...t?[]:[["legs","legs_"+e.legs]],["shoes","shoes_"+e.shoes],...e.hair==="bald"?[]:[["hair","hair_"+e.hair]],...e.glasses?[["glasses","glasses"]]:[]]}function qb(n){return Promise.all([Rp(n),Wb(n)])}function K1(n,e){let t=no(n,e);return Promise.all(X1(n,t,xr("top",t.top).whole).map(([i,s,r=s])=>i==="skin"?Promise.all([q1(n),Wb(r)]):qb(s)))}var vr=new Map;function Xb(n){for(let[e,t]of vr)n.has(e)||(vr.delete(e),t.then(i=>i?.free(),()=>{}))}function Kb(n,e){let t=Dc(n,e);if(!vr.has(t)){let i=Y1(n,e);vr.set(t,i),i.catch(()=>{vr.get(t)===i&&vr.delete(t)})}return vr.get(t)}async function j1(n,e,t){let i=Dc(n,e),s=vr.get(i);if(!s)return Y1(n,e,t);vr.delete(i);let r=await s;return Ou(r,n,e),r}async function Y1(n,e,t){let i=no(n,e),s=xr("top",i.top).whole,r=X1(n,i,s),a=r.map(([,o,c=o])=>c);a.forEach(DP);try{return await OP(n,i,e,s,r,()=>a.forEach(H1),t)}catch(o){throw a.forEach(H1),o}}async function OP(n,e,t,i,s,r,a){let[o,...c]=await Promise.all([q1(n),...s.map(async([N,C,k=C])=>{let[B,W]=await Promise.all([N==="skin"?W1():Rp(C),LP(k)]);return{k:N,g:B,map:W}})]),l=o.P,u=c[0].g.h.skin;if(a?.())return r(),null;let f=new Uint8Array(u),h=new Uint8Array(u);for(let{g:N}of c){if(N.hide)for(let C=0;C<u;C++)f[C]|=N.hide[C];if(N.scalp)for(let C=0;C<u;C++)h[C]=Math.max(h[C],N.scalp[C])}let d=0;for(let N of c)N.X=N.k==="skin"?l:NP(N.g,l),N.at=d,d+=N.g.src.length;{let N=ae=>c.find(Ee=>Ee.k===ae),C=N("top"),k=N("legs"),B=c[0],W=ae=>Vb(ae.X,ae.g.idx.subarray(0,ae.g.h.lod[0]),ae.g.src);k&&G1(C,k.X,W(k),.006),B.X=l.slice(0,u*3);let{idx:V,src:$,si:K,h:Q}=B.g,me=new Uint8Array(u);for(let ae=0;ae<Q.lod[0];ae+=3){let Ee=[0,1,2].map(X=>$[V[ae+X]]);if(!Ee.every(X=>f[X]))for(let X of Ee)kP.has(K[X*4])||(me[X]=1)}G1(C,B.X,W(B),.007,ae=>me[ae])}let p=9;for(let N of c)if(N.k==="legs"||N.k==="top"&&i)for(let C=1;C<N.X.length;C+=3)p=Math.min(p,N.X[C]);let x=new Float32Array(d*3),g=new Int8Array(d*3),m=new Uint16Array(d*2),v=new Uint8Array(d*4),_=new Uint8Array(d*4),y=new Uint8Array(d),w=[[],[],[]],M=[[],[],[]],b={},S=[];c.forEach(({k:N,g:C,map:k,X:B,at:W},V)=>{let $=C.src.length,K=Vb(B,C.idx.subarray(0,C.h.lod[0]),C.src);for(let Ee=0;Ee<$;Ee++){let X=C.src[Ee],he=127/(Math.hypot(K[X*3],K[X*3+1],K[X*3+2])||1);for(let fe=0;fe<3;fe++)x[(W+Ee)*3+fe]=B[X*3+fe],g[(W+Ee)*3+fe]=Math.round(K[X*3+fe]*he);for(let fe=0;fe<4;fe++)v[(W+Ee)*4+fe]=C.si[X*4+fe],_[(W+Ee)*4+fe]=C.sw[X*4+fe];y[W+Ee]=N==="skin"?h[X]:C.zone?.[Ee]?255:0}m.set(C.uv,W*2);let Q=N==="shoes"&&p<.16?p+.022:null,me=N==="skin"?Ee=>f[C.src[Ee[0]]]&&f[C.src[Ee[1]]]&&f[C.src[Ee[2]]]:Q===null?()=>!1:Ee=>Math.min(...Ee.map(X=>B[C.src[X]*3+1]))>=Q,ae=0;C.h.lod.forEach((Ee,X)=>{let he=w[X],fe=he.length;for(let Pe=ae;Pe<ae+Ee;Pe+=3){let de=[C.idx[Pe],C.idx[Pe+1],C.idx[Pe+2]];me(de)||he.push(de[0]+W,de[1]+W,de[2]+W)}ae+=Ee,M[X].push([fe,he.length-fe,V])}),S.push(b[N]=UP(N==="skin"||N==="eyes"||N==="hair"?N:"cloth",k,C.h.own??0))});let L={position:new rt(x,3),normal:new rt(g,3,!0),uv:new rt(m,2,!0),skinIndex:new rt(v,4),skinWeight:new rt(_,4,!0),zone:new rt(y,1,!0)},R=w.map((N,C)=>{let k=new mt;for(let B in L)k.setAttribute(B,L[B]);k.setIndex(new rt(new Uint16Array(N),1));for(let B of M[C])B[1]&&k.addGroup(...B);return k.boundingSphere=new Ht(new I(0,o.h.height/2,0),o.h.height*.75),k}),D={h:o.h,lod:R,parts:b,materials:S,free(){for(let N of R)N.dispose();for(let N of S)N.dispose();r()}};return Ou(D,n,t),D}var Hu=2,Nc=3,ss=(n,e,t)=>new I(n,e,t),yi=()=>new nn,zu=ss(0,1,0),Cp=ss(1,0,0),Ip=ss(0,0,1);var BP=1,Z1=2,zP=3,Pp=(n,e,t)=>n+(e-n)*t,jb=n=>n-Math.PI*2*Math.round(n/(Math.PI*2)),ro=(n,e,t)=>Math.max(e,Math.min(t,n)),$1=(n,e,t)=>{let i=ro((t-n)/(e-n),0,1);return i*i*(3-2*i)},Q1=null,nw=()=>Q1??=Vt("people:moves").then(mr).then(n=>JSON.parse(new TextDecoder().decode(n))).catch(n=>{throw Q1=null,n}),$b=()=>nw().catch(()=>{}),Yb=new Map,HP=async(n,e)=>{let t=await nw();return Yb.has(n)||Yb.set(n,GP(e,t)),Yb.get(n)},ew={LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"};function GP(n,e){let t=Object.fromEntries(e.bones.map((v,_)=>[v[0],_])),i=e.bones.map(v=>v[1]),s=n.joints.map(v=>ss(...v)),r=s.map((v,_)=>i[_]<0?v.clone():v.clone().sub(s[i[_]])),a=e.bones.map(([v])=>ew[v]?s[t[ew[v]]].clone().sub(s[t[v]]).normalize():null);a[t.LeftHand]=a[t.LeftForeArm],a[t.RightHand]=a[t.RightForeArm];let o=(v,_)=>yi().setFromUnitVectors(a[t[v]],_.clone().normalize()),c=s[t.LeftUpLeg].y-s[t.LeftFoot].y,l=v=>Math.min(...["Left","Right"].flatMap(_=>{let y=ss(0,0,0),w=[t[_+"UpLeg"],t[_+"Leg"],t[_+"Foot"],t[_+"ToeBase"]],M=v[t.Hips];for(let b of w)y.add(r[b].clone().applyQuaternion(M)),M=v[b],b===w[2]&&(y.foot=y.y-s[b].y);return[y.foot,y.y-s[w[3]].y]})),u=v=>{let _=a[t[v+"Foot"]],y=Math.atan2(_.x,_.z);return yi().setFromAxisAngle(zu,ro(y,-.1,.1)-y)},f=v=>{let _=s[t[v+"UpLeg"]],y=s[t[v+"Foot"]],w=v==="Left"?1:-1,M=Math.atan2((y.x-_.x)*w,_.y-y.y);return yi().setFromAxisAngle(Ip,w*(M-ro(M,.07,.113)))},h=v=>(e.bones.forEach(([_],y)=>{v[y]??=v[i[y]]?.clone()??yi()}),v),d=v=>{let _=v.bones.length,y=v.rot.length/_/4,w=[],M=v.bones.map(C=>{let k=v.dir[C],B=/^(Left|Right)(.*)/.exec(C),W=k&&a[t[C]]?o(C,ss(...k)):yi();return W.premultiply(yi().fromArray(v.bias[C]??[0,0,0,1])),B?.[2]==="Foot"&&!k&&W.premultiply(u(B[1])),/Leg$/.test(C)&&W.premultiply(f(B[1])),W});for(let C=0;C<y;C++){let k=[];v.bones.forEach((B,W)=>{k[t[B]]=yi().fromArray(v.rot,(C*_+W)*4).normalize().multiply(M[W])}),w.push({W:h(k),hips:ss(...v.hips.slice(C*3,C*3+3)).multiplyScalar(c)})}let b=w.map(C=>C.hips.y+l(C.W)).sort((C,k)=>C-k)[1];for(let C of w)C.hips.y-=b;let S=w.reduce((C,k)=>C+k.hips.x,0)/y,L=w.reduce((C,k)=>C+k.hips.z,0)/y;for(let C of w)C.hips.x-=S,C.hips.z-=L;let R=0,D=0,N=(C,k)=>a[t[k]].clone().applyQuaternion(C[t[k]]).z;for(let C=0;C<y-1;C++){let k=N(w[C].W,"LeftUpLeg")-N(w[C].W,"RightUpLeg"),B=C/(y-1)*2*Math.PI;R+=k*Math.cos(B),D+=k*Math.sin(B)}return{frames:w,start:Math.atan2(D,R)/(2*Math.PI),stride:Math.hypot(...v.travel)*c,sec:v.sec}},p=v=>{let _=[];for(let y in v)for(let[w,M]of[["Left",1],["Right",-1]]){let b=Array.isArray(v[y][0])?v[y][M>0?0:1]:v[y];_[t[w+y]]=o(w+y,ss(b[0]*M,b[1],b[2]))}for(let y of["Left","Right"]){let w=u(y);v.Foot&&w.premultiply(_[t[y+"Foot"]].clone().multiply(yi())),_[t[y+"Foot"]]=v.Foot?_[t[y+"Foot"]]:yi().setFromAxisAngle(zu,y==="Left"?.09:-.09).multiply(w)}return h(_),{W:_,hips:ss(0,-l(_),0)}},x=p({Shoulder:[.985,-.17,-.02],Arm:[.17,-.98,-.05],ForeArm:[.1,-.97,.2],Hand:[.03,-.975,.22],UpLeg:[.055,-1,.03],Leg:[.045,-1,-.035]}),g=p({Shoulder:[.98,-.1,.05],Arm:[.42,-.88,.12],ForeArm:[.3,-.62,.72],Hand:[.2,-.7,.68],UpLeg:[[.08,-.96,.28],[.1,-.74,.67]],Leg:[[.05,-.93,-.36],[.05,-.8,-.6]],Foot:[[.1,-.62,.78],[.1,-.5,.86]]});g.hips.y=x.hips.y;let m=p({Shoulder:[.97,-.12,.12],Arm:[.3,-.72,.62],ForeArm:[-.02,.12,.99],Hand:[-.1,.05,.99],UpLeg:[.1,.06,.99],Leg:[.03,-.62,.78],Foot:[.08,-.35,.93]});return m.hips.set(0,0,0),{id:t,up:i,rest:r,sit:m,walk:d(e.moves.walk),run:d(e.moves.run),idle:x,air:g,legs:c}}var Jb=null;function VP(){if(Jb)return Jb;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"rgba(0,0,0,.5)"),t.addColorStop(.5,"rgba(0,0,0,.22)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new Jt({map:new sr(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),s=new Zn(.85,.85);return s.rotateX(-Math.PI/2),Jb=[s,i]}function WP(n,e,t){let i=n.userData.c,s=i.getContext("2d"),r="600 44px Quicksand,system-ui,sans-serif";s.font=r;let a=Math.min(620,Math.ceil(s.measureText(e).width)+56+(t?46:0));i.width=a,i.height=76,s.font=r,s.fillStyle=t?"#a3de83":"rgba(6,9,7,.72)",s.beginPath(),s.roundRect(0,0,a,76,38),s.fill(),s.fillStyle=t?"#0a1406":"#fff",s.textBaseline="middle";let o=28;t&&([[0,16],[12,34],[24,22]].forEach(([l,u])=>{s.beginPath(),s.roundRect(o+l,38-u/2,7,u,3.5),s.fill()}),o+=46),s.fillText(e,o,40,a-o-26),n.userData.ratio=a/76,n.material.map?.dispose();let c=n.material.map=new sr(i);c.colorSpace=bt,n.material.needsUpdate=!0}var qP={m4:[-.37,.42,.12]},sa=ss(0,0,0),Zb=yi(),tw=yi(),XP=yi(),Bu=ss(0,0,0),ao=class{constructor(e,t,i=!1,s=null,r=null){let a=this.root=new ct;this.prepare=s,this.self=i,this.gone=!1,this.height=1.75;let[o,c]=VP();if(this.blob=new tt(o,c),this.blob.position.y=.02,a.add(this.blob),!i){let l=this.tag=new Rl(new tc({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));l.userData.c=document.createElement("canvas"),a.add(l),this.say(t,!1)}this.t=Math.random()*60,this.odd=Math.random()*7,this.phase=0,this.w=[1,0,0,0],this.turn=null,this.last=null,this.sp=0,this.look_=0,this.layer(a),this.wear(e,r)}layer(e){e.traverse(t=>t.layers.set(this.self?Nc:Hu))}wear(e,t){this.look=e,this.style=t;let i=Dc(e,t),s=this.wish;if(s?.key===i)return s.style=t,this.b?.key===i&&Ou(this.b,e,t),this.ready;let r=this.wish={key:i,style:t};return $b(),this.ready=j1(e,t,()=>this.gone||this.wish!==r).then(async a=>{if(!a)return;if(this.gone||this.wish!==r){a.free();return}let o;try{o=await HP(e,a.h)}catch(c){throw a.free(),c}return this.dress({...a,...o,key:i},e,r)}).catch(a=>{this.wish===r&&(this.wish=null),console.warn("no character "+e,a)})}async dress(e,t,i){let s=e.rest.map(c=>{let l=new qr;return l.position.copy(c),l});s.forEach((c,l)=>{e.up[l]>=0&&s[e.up[l]].add(c)});let r=new Pa(e.lod[0],e.materials);r.boundingSphere=e.lod[0].boundingSphere.clone(),r.receiveShadow=!0,r.add(s[0]),r.updateMatrixWorld(!0),r.bind(new Ia(s)),r.rotation.y=Math.PI,this.layer(r);let a=()=>this.gone||this.wish!==i,o=()=>{r.skeleton.dispose(),e.free()};if(a())return o();if(this.prepare){let c=new ct;c.add(r),await this.prepare(c)}if(a())return o();Ou(e,t,i.style),this.undress(),this.W=s.map(()=>yi()),this.bones=s,this.height=e.h.height,this.b=e,this.mesh=r,this.root.add(r)}undress(){this.mesh&&(this.root.remove(this.mesh),this.mesh.skeleton.dispose(),this.b.free(),this.mesh=this.b=null)}say(e,t){this.name===e&&this.on===t||(this.name=e,this.on=t,WP(this.tag,e,t))}pose(e,t,i){this.seat&&(this.seat=!1,this.w=[1,0,0,0],this.mesh.position.set(0,0,0));let s=this.root,r=this.last,a=0,o=0;r&&(a=t.x-r[0],o=t.y-r[1]);let c=Math.hypot(a,o),l=c>1.5;this.last=[t.x,t.y],s.position.set(t.x,t.z,-t.y);let u=l||e<=0?0:Math.min(8,c/e);this.sp=Pp(this.sp,u,1-Math.exp(-e*11));let f=this.sp,h=f>.2,d=-Math.sin(t.yaw)*a+Math.cos(t.yaw)*o,p=Math.cos(t.yaw)*a+Math.sin(t.yaw)*o,x=d<-Math.abs(p)*.35,g=t.yaw;h&&!l&&c>1e-4&&(g-=ro(Math.atan2(x?-p:p,Math.abs(d)),-1.05,1.05)),this.turn??=t.yaw;let m=jb(g-this.turn);(h||Math.abs(jb(t.yaw-this.turn))>.8)&&(this.turning=!0),this.turning&&(this.turn+=m*(1-Math.exp(-e*(h?9:5))),!h&&Math.abs(m)<.04&&(this.turning=!1)),s.rotation.set(0,this.turn,0),this.look_=Pp(this.look_,ro(jb(t.yaw-this.turn),-1.25,1.25),1-Math.exp(-e*14)),this.t+=e;let v=this.w,_=1-Math.exp(-e*9),y=t.ground?0:1,w=$1(.12,1,f),M=$1(1.5,5.4,f);[(1-w)*(1-y),w*(1-M)*(1-y),w*M*(1-y),y].forEach((R,D)=>v[D]=Pp(v[D],R,D===zP?1-Math.exp(-e*13):_)),this.blob.visible=!t.wet&&t.ground&&!this.self;let b=!i||(sa.copy(i.position).sub(s.position),!(Math.hypot(sa.x,sa.z)<.42&&sa.y>-.3&&sa.y<2.2)),S=i?sa.length():2,L=!1;if(this.b){let R=this.b,D=v[BP]+v[Z1],N=D>.001?v[Z1]/D:0,C=Pp(R.walk.stride,R.run.stride,N),k=this.phase;!l&&t.ground&&(this.phase+=(x?-1:1)*c/C),L=h&&t.ground&&!t.wet&&!l&&Math.floor(k*2+.5)!==Math.floor(this.phase*2+.5),this.phase%=1e3,this.mesh.visible=b,b&&(this.mesh.geometry=R.lod[S<9?0:S<28?1:2],this.move(R,v,t,S))}if(i){let R=this.tag;R.visible=S<45&&b;let D=ro(S*.026,.115,.62);R.scale.set(D*R.userData.ratio,D,1),R.position.y=this.height+.1+D*.62}return L}ride(e,t,i){let s=this.root,r=t.o,a=qP[t.kind];s.position.copy(r.position),s.quaternion.copy(r.quaternion),this.t+=e,this.sp=0,this.last=null,this.turn=null,this.look_=0,this.blob.visible=!1;let o=sa.copy(i.position).sub(s.position).length();if(this.b){let u=this.mesh;u.visible=!!a&&o<40,u.visible&&(u.geometry=this.b.lod[o<9?1:2],u.position.set(...a),this.seat=!0,this.w=[0,0,0,0],this.move(this.b,this.w,{pitch:0},o))}let c=this.tag;c.visible=o<90;let l=ro(o*.026,.115,.9);c.scale.set(l*c.userData.ratio,l,1),c.position.y=(t.r.s.two?1.85:1.5)+.1+l*.62}move(e,t,i,s){let{W:r,bones:a}=this,o=e.id,c=a.length,l=this.t,u=0;Bu.set(0,0,0);for(let S=0;S<c;S++)r[S].set(0,0,0,0);let f=(S,L)=>{for(let R=0;R<c;R++){let D=S.W[R],N=r[R],C=N.x*D.x+N.y*D.y+N.z*D.z+N.w*D.w<0?-L:L;N.x+=D.x*C,N.y+=D.y*C,N.z+=D.z*C,N.w+=D.w*C}Bu.addScaledVector(S.hips,L),u+=L},h=(S,L)=>{if(L<.004)return;let R=S.frames.length-1,D=((this.phase+S.start)%1+1)%1*R,N=Math.min(R-1,Math.floor(D));D-=N,f(S.frames[N],L*(1-D)),f(S.frames[N+1],L*D)};t[0]>.004&&f(e.idle,t[0]),h(e.walk,t[1]),h(e.run,t[2]),t[3]>.004&&f(e.air,t[3]),this.seat&&f(e.sit,1),Bu.multiplyScalar(1/u);for(let S of r)S.normalize();let d=t[0],p=this.odd,x=Math.sin(l*1.55+p),g=Math.sin(l*.43+p)+.5*Math.sin(l*.71+p*2),m=(S,L,R)=>r[S].premultiply(Zb.setFromAxisAngle(L,R)),v=[o.Spine,o.Spine1,o.Spine2],_=["Left","Right"].flatMap(S=>["Shoulder","Arm","ForeArm","Hand"].map(L=>o[S+L]));if(d>.02){Bu.x+=g*.012*d;let S=-g*.0135*d;for(let L of["LeftUpLeg","LeftLeg","RightUpLeg","RightLeg"])m(o[L],Ip,S);m(o.Hips,Ip,g*.012*d);for(let L of[...v,..._])m(L,Ip,-g*.006*d);m(o.Spine2,Cp,-x*.011*d);for(let L of _)m(L,Cp,x*.008*d);m(o.Head,zu,Math.sin(l*.31+p*3)*.05*d),m(o.Head,Cp,Math.sin(l*.47+p)*.02*d)}let y=this.look_,w=[[o.Spine,.12],[o.Spine1,.26],[o.Spine2,.42],..._.map(S=>[S,.42]),[o.Neck,.7],[o.Head,1]];if(Math.abs(y)>.003)for(let[S,L]of w)m(S,zu,y*L);tw.setFromAxisAngle(zu,y);let M=(S,L)=>{Zb.setFromAxisAngle(sa.copy(Cp).applyQuaternion(tw),L),r[S].premultiply(Zb)},b=-i.pitch;M(o.Spine2,b*.1),M(o.Neck,b*.35),M(o.Head,b*.72+(this.on?Math.sin(l*8.3)*.022+Math.sin(l*5.1)*.018:0)),a[0].position.copy(Bu);for(let S=0;S<c;S++){let L=e.up[S];L<0?a[S].quaternion.copy(r[S]):a[S].quaternion.copy(XP.copy(r[L]).conjugate().multiply(r[S]))}}free(){this.gone=!0,this.tag?.material.map.dispose(),this.tag?.material.dispose(),this.undress()}};var yr=[0,5.3,8.55,11.8,-3.5],ft=22.35,iw=(n=0)=>({z:yr[n],at:n,v:0,door:0,hold:0,go:null,q:[]});function sw(n,e){if(n.go===null&&n.at===e){n.hold=3.2;return}!n.q.includes(e)&&n.go!==e&&n.q.push(e)}var Qb=(n,e,t,i)=>Math.abs(e-ft)<.95&&t>14.15&&t<15.12&&Math.abs(i-n.z)<.6;function ex(n,e,t){let i=0;if(n.go!==null){let s=yr[n.go]-n.z,r=Math.sign(s),a=Math.abs(s);n.v=Math.min(1.7,n.v+1.1*e,Math.sqrt(2*a)+.04),i=Math.min(a,n.v*e)*r,n.z+=i,a-Math.abs(i)<1e-4&&(n.z=yr[n.go],n.at=n.go,n.go=null,n.v=0,n.hold=3.2)}else{n.hold=Math.max(0,n.hold-e);let s=n.hold>0||n.door>0&&t();if(n.door=Math.max(0,Math.min(1,n.door+(s?1:-1)*e/.9)),!s&&n.door===0&&n.q.length){let r=n.q.shift();r===n.at?n.hold=3.2:n.go=r}}return i}function rw(n,e,t=0){if(t>0){for(e={...e,q:[...e.q]},t=Math.min(t,20);t>0;t-=.05)ex(e,Math.min(t,.05),()=>!1);t=0}let i=Math.abs(e.z-n.z)<.12&&Math.abs(e.door-n.door)<.4,s=n.go===e.go||(n.go??n.at)===(e.go??e.at);!i||!s?(n.go=e.go,n.at=e.at,n.v=e.v,n.door=e.door,n.hold=e.hold,n.err=e.z-n.z,n.debt=t):n.go===null&&e.go===null&&(n.hold=Math.max(n.hold,e.hold)),n.q=e.q.filter(r=>r!==n.go&&!(r===n.at&&n.go===null))}var hx={};Di(hx,{S:()=>Mr,able:()=>sx,drop:()=>Os,gotIce:()=>cx,hear:()=>ax,hush:()=>lx,init:()=>ix,mic:()=>rx,reset:()=>ox,talking:()=>aa,update:()=>ux});var lw=[{urls:"stun:stun.cloudflare.com:3478"}],_r=null,ri=null,Dp=null,ra=!1,ks=null,Gu=null,uw=0,Np=null,hw=0,aw=null,jn=new Map,Fc=new Set,Fp=new Map;function ix(n){_r=n}var Mr={get on(){return ra},links:jn,hushed:Fc},sx=()=>!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection);async function KP(){if(ri?.readyState!=="live"){Dp=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),ri=Dp.getAudioTracks()[0],ri.enabled=!1,ks?.source.disconnect(),ks=null;for(let n of jn.values())n.sender?.replaceTrack(ri).catch(()=>{})}}var Lp=!1;async function rx(n){if(Lp=n,n)try{await(aw??=KP().finally(()=>aw=null))}catch(e){throw Lp=ra=!1,e}return Lp!==n?!1:(ra=n,hw=performance.now(),ri&&(ri.enabled=n),_r.send({t:"mic",on:n}),!0)}function jP(){if(!(!ri||ra||Lp||performance.now()-hw<3e4)){ri.stop(),ri=null,Dp=null,ks?.source.disconnect(),ks=null;for(let n of jn.values())n.sender?.replaceTrack(null).catch(()=>{})}}function YP(){return Gu&&performance.now()-uw<6*36e5?Promise.resolve(Gu):new Promise(n=>{let e=Np;Np=t=>{e?.(t),n(t)},e||_r.send({t:"ice"}),setTimeout(()=>n(Gu??lw),3e3)})}var Up=(n,e,t)=>_r.send({t:"rtc",to:n.id,n:n.n,kind:e,data:t});function fw(n,e,t){Os(n);let i={id:n,n:e,caller:t,pc:null,queue:[],near:performance.now(),level:0,loud:0};return jn.set(n,i),i}async function dw(n){let e=await YP();if(jn.get(n.id)!==n)return!1;let t=n.pc=new RTCPeerConnection({iceServers:e});return t.onicecandidate=i=>{i.candidate&&Up(n,"ice",i.candidate.toJSON())},t.ontrack=i=>{n.stream=new MediaStream([i.track]);let s=n.audio=new Audio;s.muted=!0,s.srcObject=n.stream,s.play().catch(()=>{})},t.onconnectionstatechange=()=>{t.connectionState==="failed"&&(Os(n.id),Fp.set(n.id,performance.now()+6e3))},!0}async function JP(n){let e=fw(n,Math.floor(Math.random()*1e9),!0);try{if(!await dw(e))return;e.sender=e.pc.addTransceiver("audio",{direction:"sendrecv"}).sender,ri&&await e.sender.replaceTrack(ri),await e.pc.setLocalDescription(),Up(e,"offer",e.pc.localDescription.sdp)}catch(t){nx(e,t)}}var nx=(n,e)=>{console.warn("voice",e),jn.get(n.id)===n&&(Os(n.id),Fp.set(n.id,performance.now()+6e3))};async function ow(n,e,t){await n.pc.setRemoteDescription({type:e,sdp:t}),n.open=!0;for(let i of n.queue.splice(0))await n.pc.addIceCandidate(i).catch(()=>{})}async function ax({from:n,n:e,kind:t,data:i}){let s=jn.get(n);if(t==="offer"){if(typeof i!="string"||n>_r.id())return;s=fw(n,e,!1);try{if(!await dw(s))return;await ow(s,"offer",i);let r=s.pc.getTransceivers()[0];r.direction="sendrecv",s.sender=r.sender,ri&&await s.sender.replaceTrack(ri),await s.pc.setLocalDescription(),Up(s,"answer",s.pc.localDescription.sdp)}catch(r){nx(s,r)}return}if(!(!s||s.n!==e)){if(t==="bye")return Os(n);try{t==="answer"&&s.caller?await ow(s,"answer",i):t==="ice"&&(s.open?await s.pc.addIceCandidate(i).catch(()=>{}):s.queue.length<50&&s.queue.push(i))}catch(r){nx(s,r)}}}function Os(n,e=!1){let t=jn.get(n);t&&(jn.delete(n),e&&Up(t,"bye"),t.node&&(t.node.source.disconnect(),t.node.gain.disconnect()),t.audio&&(t.audio.srcObject=null),t.pc?.close())}function ox(){for(let n of[...jn.keys()])Os(n);Fc.clear(),Fp.clear()}function cx(n){Array.isArray(n)&&n.length&&(Gu=n,uw=performance.now()),Np?.(Gu??lw),Np=null}var lx=(n,e)=>e?Fc.add(n):Fc.delete(n);function pw(n,e){let t=n.createAnalyser();return t.fftSize=512,e.connect(t),{a:t,b:new Float32Array(512)}}var cw=n=>{n.a.getFloatTimeDomainData(n.b);let e=0;for(let t of n.b)e+=t*t;return Math.sqrt(e/n.b.length)};function ZP(n,{ctx:e,out:t}){let i=e.createMediaStreamSource(n.stream),s=e.createBiquadFilter(),r=e.createPanner(),a=e.createGain();s.type="lowpass",s.frequency.value=16e3,r.panningModel="HRTF",r.distanceModel="linear",r.refDistance=2,r.maxDistance=26,r.rolloffFactor=1,a.gain.value=0,i.connect(s),s.connect(r),r.connect(a),a.connect(t),n.node={source:i,dull:s,pan:r,gain:a,meter:pw(e,i)}}var tx=0;function ux(n){let e=performance.now(),t=_r.sound(),i=t?.ctx,s=i?.currentTime;if(ri&&i&&!ks){let l=i.createMediaStreamSource(Dp);ks={source:l,...pw(i,l),loud:0}}ks&&ra&&cw(ks)>.012&&(ks.loud=e);for(let l of jn.values()){if(i&&l.stream&&!l.node&&ZP(l,t),!l.node)continue;let u=_r.ear(l.id),f=l.node;if(!u)continue;cw(f.meter)>.01&&(l.loud=e);let h=(d,p)=>d.setTargetAtTime(p,s,.05);h(f.pan.positionX,u.x),h(f.pan.positionY,u.y),h(f.pan.positionZ,u.z),h(f.gain.gain,Fc.has(l.id)?0:u.level?1.5:.6),h(f.dull.frequency,u.level?16e3:700)}if(tx+=n,tx<.4)return;tx=0,jP();let r=_r.people(),a=_r.id(),o=new Map(r.map(l=>[l.id,l]));for(let l of[...jn.values()]){let u=o.get(l.id);if(!u){Os(l.id);continue}u.far<30&&(ra||u.mic)?l.near=e:l.caller&&e-l.near>15e3&&Os(l.id,!0)}let c=10-[...jn.values()].filter(l=>l.caller).length;for(let l of r.filter(u=>u.id>a&&(ra||u.mic)&&u.far<22&&!jn.has(u.id)&&(Fp.get(u.id)??0)<e).sort((u,f)=>u.far-f.far)){if(c--<=0)break;JP(l.id)}}var aa=n=>performance.now()-(n===void 0?ks?.loud??-1e9:jn.get(n)?.loud||-1e9)<350&&(n===void 0?ra:!Fc.has(n));var oa=new Map,$P=crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),Bs=null,wx={send:n=>ca(n),id:()=>_n==="on"?yn.id:0,ids:()=>[...It.keys()],time:()=>Yt.last()-(rs??0),now:()=>performance.now()-(rs??0),join(n){Bs=n,_n==="on"&&n.sync([...oa].map(([e,t])=>[e,t.by,t.r]),!It.size)}},ai=n=>document.querySelector(n),QP=170,Tw=95,Ew=1,Aw=2,mx=4,mw=8,Sx=/^https?:$/.test(location.protocol)&&"WebSocket"in window,It=new Map,Tx=new ct,kp=new I,Yt=null,_i=null,_n="off",yn=null,wr=null,zs="",Rw="",Vu=1,Bp=0,rs=null,gx="",gw=0,bx=0,bw=0,kc=[],xw="",Sr=()=>_n==="on",Ex=()=>It.values(),Gp=(n,e)=>{for(let t of It.values())if(t.now&&Math.abs(t.now.z-n[2])<1.4&&Math.hypot(t.now.x-n[0],t.now.y-n[1])<e)return!0;return!1},Vp=n=>{for(let e of It.values())if(e.now&&n(e.now.x,e.now.y,e.now.z))return!0;return!1},ca=n=>{_i?.readyState===1&&_i.send(JSON.stringify(n))},Ax=n=>ca({t:"lift",k:n}),Rx=(n,e)=>ca({t:"door",i:n,on:e});function Cx(n){if(Yt=n,Yt.cam.layers.enable(Hu),!!Sx){document.body.classList.add("online"),Yt.sc.add(Tx);try{zs=ai("#name").value=localStorage.getItem("name")??""}catch{}Rw=(new URLSearchParams(location.search).get("room")??"").toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,30),ix({send:ca,id:()=>yn?.id??0,sound:()=>Hi.ctx&&Hi.master?{ctx:Hi.ctx,out:Hi.master}:null,people:()=>[...It.values()].filter(e=>e.now).map(e=>({id:e.id,mic:e.mic,far:Pw(e)})),ear:e=>{let t=It.get(e);return t?.now?(kp.set(t.now.x,t.now.z+1.6,-t.now.y).applyMatrix4(Yt.cam.matrixWorldInverse),{x:kp.x,y:kp.y,z:kp.z,level:Math.abs(t.now.z-Yt.me().z)<2.4}):null}}),ai("#name").addEventListener("change",zp),ai("#name").addEventListener("input",()=>{clearTimeout(vx),vx=setTimeout(zp,700),Wu()}),Wu(),sx()?(ai("#mic").onclick=e=>{oo(!Mr.on),e.detail&&ai("#mic").blur()},iI()):ai("#mic").remove()}}var Cw=n=>Yt.warm(n).catch(()=>{}),Pw=n=>{let e=Yt.me();return Math.hypot(n.now.x-e.x,n.now.y-e.y,(n.now.z-e.z)*2.2)};function Wu(){let n=ai("#name").value.trim(),e=n||yn?.name,t=ai("#iam");if(ai("#log").classList.toggle("saved",!!n&&n===zs),!e||!n&&zs){t.textContent="Without a login you get a random name";return}let i=document.createElement("b");i.textContent=e,t.replaceChildren("You are ",i)}var xx=null,vx=0;function zp(){clearTimeout(vx);let n=ai("#name").value.trim();if(n!==zs){zs=n;try{localStorage.setItem("name",n)}catch{}}_n==="on"&&xx!==zs&&(xx=zs,ca({t:"name",name:zs})),Wu()}var Mi=null,yx=null,_x=0;try{let n=JSON.parse(localStorage.getItem("character"));Number.isInteger(n?.look)&&n.look>=0&&n.look<Fb&&(Mi={look:n.look,style:ia(n.style)})}catch{}var Iw={look:Math.floor(Math.random()*Fb),style:null},Px=()=>Mi??yn??Iw,Ix=()=>{let{look:n,style:e}=Mi??yn??(Mi=Iw);return{look:n,style:e??null}};function Lx(n,e){Mi={look:n,style:ia(e)};try{localStorage.setItem("character",JSON.stringify(Mi))}catch{}clearTimeout(_x),_x=setTimeout(Lw,500)}function Lw(){if(clearTimeout(_x),_n!=="on")return;Object.assign(yn,Mi),wr?.wear(yn.look,yn.style);let n=JSON.stringify(Mi);n!==yx&&(yx=n,ca({t:"look",...Mi}))}function Dx(){Sx&&(zp(),_n==="off"&&Hp())}function Hp(){clearTimeout(bw),_n="wait";let n=(Rw||"campus")+(Vu>1?"-"+Vu:""),e=_i=new WebSocket(location.origin.replace(/^http/,"ws")+"/ws?room="+n);e.binaryType="arraybuffer",bx=performance.now(),e.onopen=()=>{xx=zs;let t=Mi??yn;yx=Mi&&JSON.stringify(Mi),ca({t:"hello",key:$P,name:zs||yn?.name,look:t?.look,style:t?.style})},e.onmessage=t=>{e===_i&&(bx=performance.now(),typeof t.data!="string"?tI(t.data):t.data!=="pong"&&eI(JSON.parse(t.data)))},e.onclose=t=>{if(e!==_i)return;_i=null;let i=_n;_n="wait";for(let s of[...It.keys()])Dw(s);if(ox(),i==="on"&&(Bs?.lost(),Yt.change()),t.code===4001&&Vu<20)return Vu++,Hp();Bp>3&&(Vu=1),bw=setTimeout(Hp,Math.min(3e4,1e3*2**Bp++)*(.7+Math.random()*.6)),Wp()}}setInterval(()=>{_i?.readyState===1&&(performance.now()-bx>15e4?_i.close():_i.send("ping"))},25e3);document.addEventListener("visibilitychange",()=>{document.hidden?(Op=Mr.on,Op&&oo(!1)):(Op&&oo(!0),Op=!1,_n==="wait"&&!_i&&(Bp=0,Hp()))});var Op=!1;function eI(n){let e=It.get(n.id);if(n.t==="welcome"){Bp=0,_n="on",rs=null,gx="",yn={id:n.id,look:n.look,style:ia(n.style),name:n.name};for(let t of n.people)yw(t);vw(n.lift);for(let t of It.values())t.now=Uw(t,0);wr&&(Yt.sc.remove(wr.root),wr.free()),wr=new ao(yn.look,n.name,!0,Cw,yn.style),Yt.sc.add(wr.root),Yt.change(),Yt.place((t,i)=>Vp((s,r)=>Math.hypot(s-t,r-i)<1)),Mr.on&&ca({t:"mic",on:!0}),zp(),Mi&&Lw(),oa.clear();for(let[t,i,s]of n.cars??[])oa.set(t,{by:i,r:s});Bs?.sync(n.cars??[],!n.people.length)}else if(n.t==="park")oa.delete(n.i),Bs?.park(n);else if(n.t==="car"){for(let t of n.c){let i=oa.get(t[0]);i?i.r=t:oa.set(t[0],{by:0,r:t})}Bs?.news(n)}else if(n.t==="seat"){let t=oa.get(n.i);t?t.by=n.by:oa.set(n.i,{by:n.by,r:null}),Bs?.seat(n)}else if(n.t==="hit")Bs?.hit(n);else if(n.t==="noise")Bs?.noise(n);else if(n.t==="join")yw(n.p),co(n.p.name+" joined");else if(n.t==="leave")e&&(co(e.name+" left"),Dw(n.id));else if(n.t==="name")e?e.name=n.name:n.id===yn?.id&&(yn.name=n.name,Wu(),co("You are now "+n.name));else if(n.t==="mic")e&&(e.mic=n.on);else if(n.t==="look")e&&(e.look=n.look,e.style=ia(n.style),e.body.wear(e.look,e.style));else if(n.t==="lift")vw(n.s);else if(n.t==="door"){let t=Yt.dyn[n.i];t?.man&&!t.lock&&(t.on=n.on)}else n.t==="rtc"?It.has(n.from)&&ax(n):n.t==="ice"&&cx(n.servers)}var vw=n=>{Fw(n.t),rw(Yt.L,n,(Yt.last()-n.t-rs)/1e3)};function yw(n){if(It.has(n.id))return;let e=ia(n.style),t={...n,style:e,body:new ao(n.look,n.name,!1,Cw,e),buf:[],now:null};t.body.root.visible=!1,Tx.add(t.body.root),It.set(t.id,t),n.at&&t.buf.push(Nw(n.at,-1e9))}function Dw(n){let e=It.get(n);e&&(Os(n),Tx.remove(e.body.root),e.body.free(),It.delete(n))}var Nw=([n,e,t,i,s,r],a)=>({t:a,x:n,y:e,z:t,yaw:i/1e4,pitch:s/80,f:r});function Fw(n){let e=performance.now()-n;rs===null||Math.abs(e-rs)>5e3||e<rs?rs=e:rs+=(e-rs)*.01}function tI(n){let e=new DataView(n),t=e.getUint32(0,!0);Fw(t);for(let i=4;i+18<=n.byteLength;i+=18){let s=It.get(e.getUint16(i,!0));if(!s)continue;let r=Nw([e.getFloat32(i+2,!0),e.getFloat32(i+6,!0),e.getFloat32(i+10,!0),e.getInt16(i+14,!0),e.getInt8(i+16),e.getUint8(i+17)],t),a=s.buf.at(-1);a&&t-a.t>260&&s.buf.push({...a,t:t-Tw}),s.buf.push(r),s.buf.length>40&&s.buf.shift()}}var nI=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,_w=n=>n.f&mx?Yt.L.z+n.z:n.z;function Uw(n,e){let t=n.buf;if(!t.length)return null;for(;t.length>1&&t[1].t<=e;)t.shift();let i=t[0],s=t[1],r=s&&s.t>i.t?Math.max(0,Math.min(1,(e-i.t)/(s.t-i.t))):0;s&&Math.hypot(s.x-i.x,s.y-i.y)>4&&(r=r<1?0:1);let a=s??i,o=_w(i),c=r>.5?a:i;return{x:i.x+(a.x-i.x)*r,y:i.y+(a.y-i.y)*r,z:o+(_w(a)-o)*r,yaw:nI(i.yaw,a.yaw,r),pitch:i.pitch+(a.pitch-i.pitch)*r,f:c.f,ground:!!(c.f&Ew),wet:!!(c.f&Aw)}}var fx=0;function Oc(n){if(!Sx||_n==="off")return;let e=performance.now(),t=Yt.me();if(_n==="on"){if(e-gw>=Tw){let i=(t.ground?Ew:0)|(t.wet?Aw:0)|(t.cab?mx:0)|(t.open?mw:0),s=t.cab?t.z-Yt.L.z:t.z,r=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw)),a=[t.x.toFixed(2),t.y.toFixed(2),s.toFixed(2),r.toFixed(2),t.pitch.toFixed(2),i].join();if(a!==gx&&_i?.readyState===1){gx=a,gw=e;let o=new DataView(new ArrayBuffer(16));o.setFloat32(0,t.x,!0),o.setFloat32(4,t.y,!0),o.setFloat32(8,s,!0),o.setInt16(12,Math.round(r*1e4),!0),o.setInt8(14,Math.round(t.pitch*80)),o.setUint8(15,i),_i.send(o.buffer)}}for(let i of It.values()){let s=i.now=Uw(i,e-(rs??0)-QP);if(i.body.root.visible=!!s,!s)continue;i.body.say(i.name,i.mic&&aa(i.id));let r=Bs?.of(i.id);if(r){let a=r.o.position;s.x=a.x,s.y=-a.z,s.z=a.y,i.body.ride(n,r,Yt.cam)}else i.body.pose(n,s,Yt.cam)&&ib(s.x,s.y,s.z,i.body.sp>4.4,s.f&mx?"stepscab":s.f&mw?"out":"stepsin")}wr&&(wr.root.visible=t.cab,t.cab&&wr.pose(n,t,null))}ux(n),fx+=n,fx>.12&&(fx=0,Wp())}var Nx=n=>{let e=It.get(n);return e?e.now&&{x:e.now.x,y:e.now.y,z:e.now.z,car:!!Bs?.of(n)}:void 0},Fx=()=>Sr()?[...It.values()].filter(n=>n.now).map(n=>[n.now.x,n.now.y,n.now.z,Mp(n.look)]):[],dx="",Uc=0,px=!1;async function oo(n){dx="";try{await rx(n),n&&window.watch?.("voice_on")}catch(e){dx=e?.name==="NotFoundError"?"No microphone found":e?.name==="NotAllowedError"?"The browser blocks the microphone. Allow it next to the address of this page.":"The microphone does not start",co(dx,7)}Wp()}function iI(){let n=t=>t.code==="KeyV"&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&t.target.tagName!=="INPUT";addEventListener("keydown",t=>{!n(t)||t.repeat||!Sr()||(Uc=t.timeStamp||1,px=Mr.on,px||oo(!0))});let e=t=>{if(!Uc)return;let i=t-Uc>350;Uc=0,(px||i)&&oo(!1)};addEventListener("keyup",t=>{t.code==="KeyV"&&e(t.timeStamp)}),addEventListener("blur",()=>{Uc&&(Uc=0,oo(!1))})}function co(n,e=4){kc.push([n,performance.now()+e*1e3]),kc.length>3&&kc.shift()}var sI=(n,e)=>{let t=document.createElement("div");return t.textContent=n,t.className=e,t},Mw="";function Wp(){let n=performance.now(),e=It.size,t=Mr.on;kc=kc.filter(c=>c[1]>n);let i=[[_n==="on"?e?e+1+" people here":"You are the first one here":"Playing alone. Looking for the others.","n"],...aa()?[["You","t"]]:[],...[...It.values()].filter(c=>c.mic&&aa(c.id)).slice(0,5).map(c=>[c.name,"t"]),...kc.map(c=>[c[0],"i"])],s=JSON.stringify(i);s!==Mw&&(Mw=s,ai("#who").replaceChildren(...i.map(c=>sI(...c))));let r=ai("#mic");r&&(r.classList.toggle("off",!t),r.classList.toggle("talk",aa()),r.setAttribute("aria-pressed",String(t)),r.setAttribute("aria-label",t?"Turn the microphone off":"Turn the microphone on")),ai("#n").textContent=_n==="on"?e+1:"";let a=JSON.stringify([yn?.name,_n,[...It.values()].map(c=>[c.id,c.name,Mr.hushed.has(c.id)])]),o=ai("#here");if(a!==xw){xw=a,Wu(),o.hidden=_n!=="on";let c=document.activeElement?.dataset?.id;Mx.clear(),o.replaceChildren(...o.hidden?[]:[Sw(0,yn.name),...[...It.values()].map(l=>Sw(l.id,l.name))]),c&&o.querySelector(`[data-id="${c}"]`)?.focus()}for(let[c,l]of Mx){let u=It.get(c),f=u?u.now?Math.round(Pw(u))+" m":"":"You",h=u?!!u.mic&&aa(c):aa();l.far.textContent!==f&&(l.far.textContent=f),l.bars.hidden===h&&(l.bars.hidden=!h)}}var Mx=new Map,ww=(n,e)=>`<svg class="i ${e}" aria-hidden="true"><use href="#i-${n}"/></svg>`;function Sw(n,e){let t=document.createElement("div"),i=n&&Mr.hushed.has(n);if(t.className="row p"+(i?" mute":""),t.innerHTML='<span></span><div class="bars" hidden><i></i><i></i><i></i></div><small></small>',t.firstChild.textContent=e,Mx.set(n,{bars:t.children[1],far:t.children[2]}),n){let s=document.createElement("button");s.type="button",s.className="go",s.dataset.id="go"+n,s.textContent="Go",s.title="Walk there",s.setAttribute("aria-label","Walk to "+e),s.onclick=()=>Yt.go(n,e),t.append(s);let r=document.createElement("button");r.type="button",r.dataset.id=n,r.setAttribute("aria-pressed",String(!i)),r.setAttribute("aria-label","Hear "+e),r.title=i?"Unmute":"Mute",r.innerHTML=ww("snd","yes")+ww("sndoff","no"),r.onclick=()=>{lx(n,!i),Wp()},t.append(r)}return t}var rI={get state(){return _n},get me(){return yn},all:It,voice:hx,talk:oo,get ws(){return _i}};var Vx={};Di(Vx,{done:()=>qu,esc:()=>Kp,hide:()=>Gi,init:()=>Gx,panel:()=>Hs,pause:()=>Hx,peek:()=>Ox,side:()=>aI,walk:()=>zx});var Ux=n=>document.querySelector(n),wi=document.body.classList,lo=null,dn="",Si=0,Ow=!1,kx="Start walking",Xp=0,Ox=()=>Si>0,aI=()=>dn!=="";function Hs(n){if(dn=n===dn?"":n,wi.toggle("open",!!dn),dn)for(let e of document.querySelectorAll("#side section"))e.hidden=e.id!==dn;for(let e of document.querySelectorAll("[data-t]"))e.setAttribute("aria-expanded",String(e.dataset.t===dn));lo.shows(dn)}var Bx=n=>Ux("#go span").textContent=n;function kw(n){wi.contains("online")&&(Si||(Ow=lo.free()),Si=n,wi.add("peek"),wi.remove("tip"),dn!=="people"&&Hs("people"),Bx("Save"))}function Gi(n=!0){Si&&(Si=0,wi.remove("peek"),dn&&Hs(dn),document.activeElement?.blur?.(),Bx(kx),n&&Ow&&lo.lock())}function qu(){return Si?(Gi(),!0):!1}function Kp(){return Si?(Gi(),!0):dn?(Hs(dn),!0):!1}function zx(){dn&&Hs(dn),clearTimeout(Xp),wi.contains("begun")||(wi.add("begun"),wi.contains("online")&&!wi.contains("touch")&&(Xp=setTimeout(()=>{wi.contains("walking")&&!Si&&(wi.add("tip"),Xp=setTimeout(()=>wi.remove("tip"),6e3))},2200)))}function Hx(){Gi(!1),clearTimeout(Xp),wi.remove("tip"),kx="Keep walking",Bx(kx)}function Gx(n){lo=n;for(let t of document.querySelectorAll("[data-t]"))t.onclick=i=>{let s=t.dataset.t;lo.walking()&&s==="people"?Si?Gi():kw(2):(Gi(!1),s==="look"&&dn!==s&&lo.rest(),Hs(s)),i.detail&&t.blur()};addEventListener("keydown",t=>{t.key!=="Tab"||!lo.walking()||t.altKey||t.ctrlKey||t.metaKey||(t.preventDefault(),t.repeat||(Si===2?Gi():kw(1)))}),addEventListener("keyup",t=>{t.key==="Tab"&&Si===1&&(document.activeElement===Ux("#name")?Si=2:Gi())}),addEventListener("blur",()=>{Si===1&&Gi(!1)}),Ux("#in").addEventListener("pointerdown",()=>{dn&&dn!=="look"&&Hs(dn)});let e=window.visualViewport;if(e)for(let t of["resize","scroll"])e.addEventListener(t,()=>document.body.style.setProperty("--kb",Math.max(0,innerHeight-e.height-e.offsetTop).toFixed(0)+"px"))}var tv={};Di(tv,{Ground:()=>Jp,go:()=>Jx,init:()=>Yx,looked:()=>Zx,now:()=>vI,on:()=>xI,search:()=>Ww,steer:()=>ev,stop:()=>as,update:()=>Qx});var Mn=.3,Tr=3,la=.26,Bw=1.7,oI=.03,cI=.17,lI=.5,Kx=1.5,uI=1.35,hI=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],Vw=n=>Math.atan2(Math.sin(n),Math.cos(n)),jp=new pr(new I,new I,la),Wx=[],fI=new vs,dI=new I,pI=new I,Jp=class{constructor(e){this.w=e}floor(e,t,i,s=.5,r=.7){return this.w.solid.floor(e,-t,i+s,i-r)}shaft(e,t){return Math.abs(e-ft)<1.45&&t>14.35&&t<17.3}bump(e){let t=this.w.solid.triangleCapsuleIntersect(jp,e);return t&&t.depth>.001&&t.normal.y<=.45}room(e,t,i){if(this.shaft(e,t))return 0;jp.start.set(e,i+la+oI,-t),jp.end.set(e,i+Bw-la,-t),Wx.length=0,this.w.solid.getCapsuleTriangles(jp,Wx);for(let a of Wx)if(this.bump(a)||this.w.solid.steep(a)&&this.bump(fI.set(a.a,a.c,a.b)))return 0;let s=1;for(let a of this.w.dyn){let o=a.b;if(!(e<o[0]-la||e>o[3]+la||t<o[1]-la||t>o[4]+la||i+Bw<o[2]||i>o[5]-.1)){if(a.lock)return 0;a.man&&(s=4)}}if(this.w.block?.(e,i,-t,la))return 0;let r=i<.1?this.w.water?.(e,-t)??null:null;return r!==null&&i<r-.02?6:s}pass(e,t,i,s,r,a){let o=Math.ceil(Math.hypot(s-e,r-t)/.1);for(let c=1;c<=o;c++){let l=this.floor(e+(s-e)*c/o,t+(r-t)*c/o,i);if(l===null||l-i>(a?.55:cI)||i-l>lI)return null;i=l}return i}clear(e,t){let i=Math.hypot(t[0]-e[0],t[1]-e[1]),s=Math.max(1,Math.ceil(i/.2)),r=e[2];for(let a=1;a<=s;a++){let o=e[0]+(t[0]-e[0])*a/s,c=e[1]+(t[1]-e[1])*a/s,l=e[0]+(t[0]-e[0])*(a-1)/s,u=e[1]+(t[1]-e[1])*(a-1)/s;if(r=this.pass(l,u,r,o,c,!1),r===null||this.room(o,c,r)!==1)return!1}return Math.abs(r-t[2])<.3}sees(e,t){return!this.w.solid.blocked(dI.set(e[0],e[2]+1.4,-e[1]),pI.set(t[0],t[2]+1.4,-t[1]))}},Xx=class{constructor(){this.k=[],this.v=[]}push(e,t){let i=this.k,s=this.v,r=i.length;for(;r;){let a=r-1>>1;if(i[a]<=e)break;i[r]=i[a],s[r]=s[a],r=a}i[r]=e,s[r]=t}pop(){let e=this.k,t=this.v,i=t[0],s=e.pop(),r=t.pop(),a=e.length;if(a){let o=0;for(;;){let c=2*o+1;if(c>=a||(c+1<a&&e[c+1]<e[c]&&c++,e[c]>=s))break;e[o]=e[c],t[o]=t[c],o=c}e[o]=s,t[o]=r}return i}get size(){return this.k.length}},Xu=[22.35,13.2,18.8],mI=2.9,qx=(n,e)=>(n=Math.abs(n),e=Math.abs(e),Math.max(n,e)+.4142*Math.min(n,e)),zw=(n,e)=>n<-7||n>46.5||e<-4||e>22;function*Ww(n,e,t,i=Kx,s=null,r=25e3){let a=[],o=new Map,c=new Xx,l=(_,y,w)=>((_+4096)*8192+y+4096)*128+Math.round((w+6)*4),u=(_,y,w)=>{let M=Math.abs(w-t[2]);return M>mI?qx(_-Xu[0],Math.max(0,Xu[1]-y,y-Xu[2]))+M*4.5+qx(Xu[0]-t[0],Xu[1]-t[1]):qx(_-t[0],y-t[1])+M},f=(_,y,w,M,b)=>{let S=_*Mn,L=y*Mn,R=l(_,y,w),D=o.get(R);if(!D){let C=n.room(S,L,w);C&&s?.some(k=>Math.hypot(k[0]-S,k[1]-L)<.5&&Math.abs(k[2]-w)<1)&&(C=0),D={i:_,j:y,x:S,y:L,z:w,r:C,c:1/0,h:u(S,L,w),p:null,done:!1},o.set(R,D)}if(!D.r)return!1;let N=(b?b.c:0)+M*(b?(D.r+b.r)/2:1);return N<D.c-1e-6&&!D.done&&(D.c=N,D.p=b,c.push(N+D.h*uI,D)),!0},h=Math.round(e[0]/Mn),d=Math.round(e[1]/Mn);for(let _=0;_<4&&!c.size;_++)for(let y=-_;y<=_;y++)for(let w=-_;w<=_;w++)if(Math.max(Math.abs(y),Math.abs(w))===_){let M=(h+y)*Mn,b=(d+w)*Mn,S=n.floor(M,b,e[2]);S!==null&&f(h+y,d+w,S,Math.hypot(M-e[0],b-e[1]),null)}let p=null,x=0,g=null;for(;c.size&&x<r;){let _=c.pop();if(_.done)continue;if(_.done=!0,++x%6||(yield x),(!p||_.h<p.h)&&(p=_),Math.hypot(_.x-t[0],_.y-t[1])<i&&Math.abs(_.z-t[2])<1.2&&n.sees([_.x,_.y,_.z],t)){g=_;break}let y=_.r===6,w=!y&&zw(_.x,_.y)&&_.h>6&&_.i%Tr===0&&_.j%Tr===0;for(let[M,b]of hI){if(w){let L=_.x+M*Mn*Tr,R=_.y+b*Mn*Tr;if(zw(L,R)){let D=_.z,N=!0;for(let C=1;C<=Tr&&N;C++)D=n.pass(_.x+M*Mn*(C-1),_.y+b*Mn*(C-1),D,_.x+M*Mn*C,_.y+b*Mn*C,!1),N=D!==null&&(C===Tr||n.room(_.x+M*Mn*C,_.y+b*Mn*C,D)===1);if(N&&f(_.i+M*Tr,_.j+b*Tr,D,Mn*Tr*Math.hypot(M,b),_))continue}}let S=n.pass(_.x,_.y,_.z,_.x+M*Mn,_.y+b*Mn,y);S!==null&&f(_.i+M,_.j+b,S,Mn*Math.hypot(M,b),_)}}let m=[];for(let _=g??p;_;_=_.p)m.push([_.x,_.y,_.z]);m.reverse(),yield x;let v=m.length?[m[0]]:[];for(let _=0;_<m.length-1;){let y=_+1;for(let w=2;_+w<m.length&&w<=64&&n.clear(m[_],m[_+w]);w=w*2)y=_+w;for(let w=y-_>>1;w>=1;w>>=1)y+w<m.length&&n.clear(m[_],m[y+w])&&(y+=w);v.push(m[y]),_=y,yield x}return{way:v,there:!!g,n:x}}var qw=n=>document.querySelector(n),gI=5,bI=6,wn=null,Qp=null,wt=null,zc=null,Gs=[],uo=0,Zt="",Hc=0,Bc=0,Yp=1e9,Yu=0,jx=[],Ku=0,ju=!1,Hw="",xI=()=>Zt!=="",vI=()=>({state:Zt,way:Gs,at:uo,goal:wt,there:ju,h:wn});function Yx(n){wn=n,Qp=new Jp(wn),qw("#to").onclick=e=>{e.currentTarget.blur(),as()}}function Jx(n,e){as(),wt={id:n,name:e,x:0,y:0,z:0,far:Kx},Zt="seek",jx=[],Yu=0,Hc=0,!(!Xw()||!Ju())&&$p()}function as(n){Zt&&(Zt="",zc=null,Gs=[],wt=null,n&&wn.say(n),$p())}var Zx=()=>{Hc=1.5};function Xw(){let n=wn.who(wt.id);return n===void 0?(as(),!1):(n&&(wt.now=n,wt.dist=Math.hypot(n.x-wn.me()[0],n.y-wn.me()[1])),!0)}var $x=n=>Qp.shaft(n.x,n.y)?[ft,13.3,yr.reduce((e,t)=>Math.abs(t-n.z)<Math.abs(e-n.z)?t:e)]:[n.x,n.y,n.z];function Ju(){let n=wt.now;return n&&(wt.to=$x(n),wt.far=n.car?3.4:Kx,zc=Ww(Qp,wn.me(),wt.to,wt.far,jx),Ku=0),!0}var yI=()=>{let n=wt.now,e=wn.me();return n&&Math.hypot(n.x-e[0],n.y-e[1])<wt.far&&Math.abs(n.z-e[2])<1.2&&Qp.sees(e,[n.x,n.y,n.z])},Zp=()=>Math.hypot(...$x(wt.now).map((n,e)=>n-wt.to[e])),Kw=()=>{Zt="greet",wt.to=$x(wt.now),zc=null,Ku=0,Hc=0};function _I(n){let e=wn.me();if(zc=null,ju=n.there,Gs=n.way,uo=0,!Gs.length)return jw();let t=1e9;for(let i=0;i+1<Gs.length;i++){let s=Gs[i],r=Gs[i+1],a=r[0]-s[0],o=r[1]-s[1],c=Math.max(0,Math.min(1,((e[0]-s[0])*a+(e[1]-s[1])*o)/(a*a+o*o||1))),l=Math.hypot(s[0]+a*c-e[0],s[1]+o*c-e[1])+Math.abs(s[2]+(r[2]-s[2])*c-e[2]);if(l<t-.01&&(t=l,uo=c>0?i+1:i),i>12)break}Zt="walk",Yp=1e9,Bc=0}var jw=()=>as(`There is no way to ${wt.name} on foot`);function Qx(n){if(Zt&&(Ku+=n,Hc-=n,!!Xw())){if(Zt==="greet"){Zp()>.8?(Zt="seek",Yu=0,Ju()):Ku>.9&&as(),$p();return}if(yI())Kw();else if(zc){let e=performance.now(),t;do t=zc.next();while(!t.done&&performance.now()-e<gI);t.done&&_I(t.value)}else(!wt.to||Ku>.8&&Zp()>1.2)&&Ju();Zt&&$p()}}function ev(n){if(!Zt)return null;let e=wn.me();if(Zt==="greet"){let d=wt.now;return Hc<=0&&Gw(d.x-e[0],d.y-e[1],n,Math.atan2(d.z-e[2]-(d.car?.6:.05),Math.max(.5,wt.dist))),[0,0,!1]}if(Zt!=="walk")return[0,0,!1];let t,i,s,r;for(;;){if(t=Gs[uo],!t)return MI(),[0,0,!1];i=t[0]-e[0],s=t[1]-e[1],r=Math.hypot(i,s);let d=Gs[uo-1],p=d&&(t[0]-d[0])*i+(t[1]-d[1])*s<=0&&r<.6;if((r<.16||p)&&Math.abs(t[2]-e[2])<.7){uo++,Yp=1e9,Bc=0;continue}break}if(r<Yp-.04?(Yp=r,Bc=0):Bc+=n,Bc>1.6)return Bc=0,++Yu>4?jw():(jx.push([e[0]+i/r*.45,e[1]+s/r*.45,e[2]]),Zt="seek",Ju()),[0,0,!1];for(let d of wn.dyn)if(d.man&&!d.lock&&!d.on&&Math.abs(d.c[2]-e[2])<1){let p=d.c[0]-e[0],x=d.c[1]-e[1],g=(p*i+x*s)/r;g>-.1&&g<1.4&&g<r+.5&&Math.abs(p*s-x*i)/r<.6&&wn.open(d)}let a=Gs[uo+1],o=a?Math.abs(Vw(Math.atan2(a[1]-t[1],a[0]-t[0])-Math.atan2(s,i))):0,c=Math.abs(t[2]-e[2])<.12*r+.1,l=c&&wt.dist>bI&&(r>1.3||o<.5);Hc<=0&&Gw(i,s,n,Math.max(-.35,Math.min(.35,Math.atan2(t[2]-e[2],Math.max(2,r)))));let u=wn.yaw(),f=Math.sin(u),h=Math.cos(u);return[(i*h+s*f)/r,(s*h-i*f)/r,l]}function MI(){if(ju&&(Zp()<.4||Yu>3))Kw();else if(ju||Zp()>1.2)Yu+=ju?.5:0,Zt="seek",Ju();else{let n=wt.name;as(`This is as close as you can get to ${n}`)}}function Gw(n,e,t,i){if(Math.hypot(n,e)<.05)return;let s=1-Math.exp(-t*5),r=Vw(Math.atan2(-n,e)-wn.yaw())*s,a=t*3.4;wn.turn(Math.max(-a,Math.min(a,r)),(i-wn.pitch())*s*.6)}function $p(){let n=qw("#to"),e=Zt?Zt==="greet"?`You are with ${wt.name}`:`Walking to ${wt.name}`:"",t=Zt&&Zt!=="greet"&&wt.now?Math.round(wt.dist)+" m":"",i=e+t;i!==Hw&&(Hw=i,document.body.classList.toggle("guided",!!e),n.hidden=!e,e&&(n.children[0].textContent=e,n.children[1].textContent=t,n.children[2].textContent=Zt==="greet"?"":wn.touch?"Tap to stop":"Move to stop"))}var lv={};Di(lv,{clear:()=>nm,debug:()=>AI,draw:()=>rv,init:()=>cv,on:()=>th,panel:()=>ov,prime:()=>sv,studio:()=>Qw});var Gc=n=>document.querySelector(n),pn=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),n==="button"&&(i.type="button"),i},wI=[["cast","Person"],["skin","Skin"],["hair","Hair"],["wear","Clothes"]],nv=new Map,Ti=0,os=null,Er="cast",oi=null,ho=!1,Vs=null,th=()=>ho,Zw=n=>window.requestIdleCallback?requestIdleCallback(n,{timeout:250}):setTimeout(n,30),$w=()=>navigator.connection?.saveData;function sv(){!document.body.classList.contains("online")||$w()||Zw(()=>{if(ho||document.body.classList.contains("begun"))return;let{look:n,style:e}=Px();$b(),Kb(n,e).then(()=>{document.body.classList.contains("begun")||nS()},()=>{})})}var $u=0;function nm(){$u++,Xb(new Set)}function eh(n){let e=++$u,t=[],i=new Set;if(ho&&!$w())if(Er==="cast"){let r=vi.cast.map((a,o)=>(Ti+o+1)%vi.cast.length).slice(0,-1);n!==void 0&&n!==Ti&&r.unshift(...r.splice(r.indexOf(n),1));for(let a of r){let o=nv.get(a)??null;i.size<3?(i.add(Dc(a,o)),t.push(()=>Kb(a,o))):t.push(()=>K1(a,o))}}else for(let r of Er==="wear"?["tops","legs","shoes"]:Er==="hair"?["hair"]:[])for(let a of vi[r])a.id!=="bald"&&t.push(()=>qb(r+"_"+a.id));if(Xb(i),!t.length)return;let s=()=>Zw(async()=>{if(!(e!==$u||!t.length||document.hidden)){try{await t.shift()()}catch{}e===$u&&t.length&&s()}});oi.ready.then(()=>{e===$u&&oi?.mesh&&(s(),s())})}function Qw(){let n=new xs,e=new ts("#fff4e6",1.9),t=new ts("#cfe6ff",1.3),i=new ts("#dff0ff",.5);e.position.set(-1.4,2,2.4),t.position.set(1.6,1.8,-2.4),i.position.set(2.5,.4,1.5),n.add(new Ua("#f2f6ff","#7d8a80",1.75),e,t,i);for(let s of n.children)s.layers.enable(Nc);return n}var Ar=null;function eS(){if(Ar)return Ar;let n=Qw(),e=new Xt(18,1,.1,40),t=new ct;e.layers.enable(Nc),n.add(t);let i=new tt(new Zn(2,2),new Ct({depthTest:!1,depthWrite:!1,uniforms:{mid:{value:new ve},ratio:{value:1}},vertexShader:"varying vec2 p; void main(){p=position.xy; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 p; uniform vec2 mid; uniform float ratio; float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);} void main(){vec2 d=(p-mid)*vec2(ratio,1.); vec3 c=mix(vec3(.225,.36,.29),vec3(.03,.05,.04),smoothstep(0.,1.45,length(d*vec2(1.,.72)))); gl_FragColor=vec4(c+(n(gl_FragCoord.xy)-.5)/170.,1.);}"}));return i.frustumCulled=!1,i.renderOrder=-9,n.add(i),Ar={sc:n,cam:e,spin:t,wall:i,turn:.38,goal:.38,y:null,span:2}}var SI={cast:[.49,1.14],wear:[.49,1.14],skin:[.84,.5],hair:[.9,.34]};function rv(n,e){let t=eS(),i=innerWidth,s=innerHeight,r=Gc("#side"),a=i>s,o=a?[0,s<520?10:40,i-r.offsetWidth-28,s-(s<520?84:150)]:[0,70,i,s-r.offsetHeight-22],c=Math.max(80,o[2]-o[0]),l=Math.max(80,o[3]-o[1]);if(oi){let[h,d]=SI[Er],p=t.y===null?1:1-Math.exp(-e*7),x=oi.height;t.y=(t.y??0)+(h*x-(t.y??0))*p,t.span+=(Math.max(d*x,d*x*.62*l/c)-t.span)*p,t.turn+=(t.goal-t.turn)*(1-Math.exp(-e*14)),t.spin.rotation.y=Math.PI+t.turn,oi.pose(e,{x:0,y:0,z:0,yaw:0,pitch:0,ground:!0,wet:!1},null),oi.blob.visible=!0}let u=t.cam;u.aspect=c/l,u.position.set(0,(t.y??.9)+t.span*.05,t.span/2/Math.tan(u.fov*Math.PI/360)),u.lookAt(0,t.y??.9,0),u.setViewOffset(c,l,-o[0],-o[1],i,s),t.wall.material.uniforms.mid.value.set((o[0]+o[2])/i-1,1-(o[1]+o[3])/s),t.wall.material.uniforms.ratio.value=i/s;let f=n.toneMapping;n.toneMapping=ei,n.render(t.sc,u),n.toneMapping=f}var Qu=()=>no(Ti,os),em=n=>{os=ia({...Qu(),...n}),av()};function av(){Lx(Ti,os),tS();for(let n of Vs)n()}function tS(){let n=oi;n&&n.wear(Ti,os).then(()=>{oi===n&&(Gc("#look .oops").hidden=!!n.wish)})}function tm(n=!1){let e=(n?2.55:.38)-Ar.turn;Ar.goal=Ar.turn+Math.atan2(Math.sin(e),Math.cos(e))}function TI(n){tm(),nv.set(Ti,os),Ti=n,os=nv.get(n)??null,av(),eh()}var iv=(n,e)=>n.setAttribute("aria-pressed",String(e));function Yw(n,e,t,i){let s=pn("div","cards");return vi[e].forEach((r,a)=>{let o=pn("button","card"),c=pn("i"),[l,u]=F1(e,a),f=r.name??`Person ${a+1}`;if(c.style.backgroundSize=`${br.wide*100}% ${Math.ceil(kb/br.wide)*100}%`,c.style.backgroundPosition=`${l/(br.wide-1)*100}% ${u/(Math.ceil(kb/br.wide)-1)*100}%`,o.append(c),o.title=f,o.setAttribute("aria-label",f),o.onclick=()=>i(r,a),e==="cast"){let h;o.onpointerenter=d=>{d.pointerType==="mouse"&&(h=setTimeout(()=>{ho&&Er==="cast"&&Ti!==a&&eh(a)},70))},o.onpointerleave=()=>clearTimeout(h),o.onfocus=()=>{o.matches(":focus-visible")&&Ti!==a&&eh(a)}}Vs.push(()=>iv(o,t(r,a))),s.append(o)}),n.append(s),s}function Zu(n,e,t,i,{plain:s="Original",when:r=()=>!0}={}){let a=pn("div","paint"),o=pn("h3","",e),c=pn("div","dots");a.append(o,c);let l=(p,x,g="")=>{let m=pn("button","dot "+g);return m.title=p,m.setAttribute("aria-label",p),x&&(m.style.background=x),c.append(m),m},u=s&&l(s,"","own");u&&(u.onclick=()=>em({[t]:void 0}));let f=i.map(p=>[p,l(p,p)]);for(let[p,x]of f)x.onclick=()=>em({[t]:p});let h=pn("label","dot any"),d=pn("input");d.type="color",h.title="Any colour",d.setAttribute("aria-label","Any colour"),h.append(d),c.append(h),n.append(a),d.oninput=()=>em({[t]:d.value}),Vs.push(()=>{let p=Qu(),x=p[t];a.hidden=!r(p),u&&iv(u,!x);let g=!1;for(let[v,_]of f)iv(_,v===x),g||=v===x;let m=!!x&&!g;h.classList.toggle("set",m),h.style.background=m?x:"",x&&document.activeElement!==d&&(d.value=x)})}function EI(){Vs=[];let n=Gc("#look"),e=pn("div","tabs"),t={};e.setAttribute("role","tablist"),n.append(pn("h2","","Your character"),e);for(let[h,d]of wI){let p=pn("button","",d),x=t[h]=pn("div","page");p.id="tab-"+h,x.id="page-"+h,p.setAttribute("role","tab"),p.setAttribute("aria-controls",x.id),x.setAttribute("role","tabpanel"),x.setAttribute("aria-labelledby",p.id),p.onclick=()=>{Er!==h&&(tm(),Er=h,eh());for(let g of Vs)g()},Vs.push(()=>{let g=Er===h;p.setAttribute("aria-selected",String(g)),p.tabIndex=g?0:-1,x.hidden=!g}),e.append(p),n.append(x)}let i=vi.colours,s=(h,d,p,x)=>Yw(t[h],p,g=>Qu()[d]===g.id,g=>{tm(g.back),em({[d]:g.id,...d==="hair"||Qu()[d]===g.id?{}:{[x]:void 0}})});Yw(t.cast,"cast",(h,d)=>Ti===d,(h,d)=>TI(d)),Zu(t.skin,"Skin colour","skin",i.skin,{plain:"Own skin colour"}),s("hair","hair","hair"),Zu(t.hair,"Hair colour","hairc",i.hair,{plain:"",when:h=>h.hair!=="bald"});let r=h=>t.wear.append(pn("h3","",h)),a=pn("p","","This outfit is one piece. Choose another top, and you can change the legs.");r("Top"),s("wear","top","tops","topc"),Zu(t.wear,"Colour of the top","topc",i.cloth),r("Legs"),t.wear.append(a);let o=s("wear","legs","legs","legsc");Zu(t.wear,"Colour of the legs","legsc",i.cloth,{when:h=>!xr("top",h.top).whole}),Vs.push(()=>{a.hidden=!xr("top",Qu().top).whole,o.hidden=!a.hidden}),r("Shoes"),s("wear","shoes","shoes","shoesc"),Zu(t.wear,"Colour of the shoes","shoesc",i.cloth);let c=pn("p","oops","These clothes did not arrive. Check your connection and choose them again."),l=pn("div","end"),u=pn("button","","Reset"),f=pn("button","go","Done");c.hidden=!0,c.setAttribute("role","alert"),u.onclick=()=>{tm(),os=null,av()},Vs.push(()=>u.disabled=!os),f.onclick=()=>iS(),l.append(u,f),n.append(c,l),n.addEventListener("keydown",h=>{let d=h.target;if(d.tagName==="INPUT"){h.key!=="Escape"&&h.stopPropagation();return}if(!/^(Arrow|Home|End)/.test(h.key)){(h.key===" "||h.key==="Enter")&&h.stopPropagation();return}h.stopPropagation(),h.preventDefault();let p=[...d.parentNode.children].filter(_=>_.tagName==="BUTTON"),x=p.indexOf(d),g=d.classList.contains("card")?4:1,m=h.key==="Home"?0:h.key==="End"?p.length-1:x+{ArrowRight:1,ArrowLeft:-1,ArrowDown:g,ArrowUp:-g}[h.key],v=p[m];v&&(v.focus(),(d.role==="tab"||d.getAttribute("role")==="tab")&&v.click())})}var Jw=null;function nS(){Jw??=Vt("people:thumbs:pic").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"image/avif"}));Gc("#look").style.setProperty("--thumbs",`url(${e})`);for(let t of document.querySelectorAll("#look .card i"))t.textContent=""}).catch(()=>{Jw=null;for(let n of document.querySelectorAll("#look .card i"))n.textContent=n.parentNode.title})}function ov(n){if(n===ho)return;if(ho=n,document.body.classList.toggle("dressing",n),!n){nm(),oi.root.removeFromParent(),oi.free(),oi=null;return}({look:Ti,style:os}=Ix()),Vs||EI(),nS();let e=eS();e.y=null,e.turn=e.goal=.38,oi=new ao(Ti,"",!0,null,os),e.spin.add(oi.root),tS(),eh();for(let t of Vs)t();Gc("#tab-"+Er).focus({preventScroll:!0})}var iS=()=>{};function cv(n){iS=n;let e=Gc("#in"),t=null;e.addEventListener("pointerdown",i=>{ho&&(t=i.clientX,e.setPointerCapture(i.pointerId))}),e.addEventListener("pointermove",i=>{t===null||!Ar||(Ar.goal+=(i.clientX-t)*.011,t=i.clientX)});for(let i of["pointerup","pointercancel"])e.addEventListener(i,()=>t=null)}var AI={get look(){return Ti},get style(){return os},get me(){return oi},get set(){return Ar}};var yv={};Di(yv,{aimed:()=>sm,busy:()=>Wi,click:()=>rm,look:()=>gv,moving:()=>dv,now:()=>PI,pad:()=>vv,setup:()=>mv,stand:()=>qc,start:()=>bv,tick:()=>xv,where:()=>pv});async function RI(){if(location.protocol!=="file:")try{let n=await fetch("/stars",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8e3)});if(n.ok)return(await n.json()).stars}catch{}}var nh=Math.PI/180,CI=1.9,hv=.6,rh=(n,e,t)=>Math.max(e,Math.min(t,n)),sS=(n,e)=>e+Math.round((n-e)/(2*Math.PI))*2*Math.PI,Lt=null,cS=[],Ws=null,sn=null,Sn="",Je=null,Vi=null,ua=null,sh="",Wc=null,fv="",Wi=()=>Sn!=="",dv=()=>Sn==="sit"||Sn==="stand",sm=()=>sn!==null,PI=()=>Sn,pv=()=>[Lt.cam.position.x,-Lt.cam.position.z,Je.floor];function mv(n){Lt=n;let e=new Kt;n.model.traverse(o=>{o.isMesh&&o.material.name.startsWith("img:imac")&&(o.geometry.computeBoundingBox(),e.copy(o.geometry.boundingBox))});let t=e.max.x-e.min.x,i=e.max.y-e.min.y;Ws={x:(e.min.x+e.max.x)/2,y:(e.min.y+e.max.y)/2,w:e.max.z-e.min.z,h:Math.hypot(t,i),tilt:Math.atan2(t,i)};let s={},r=[];for(let o of n.inst){let c=s[o[0]]=(s[o[0]]??-1)+1;/^(office|bluechair)$/.test(o[0])&&r.push({g:n.lods.find(l=>l.name===o[0]),k:c,x:o[2],z:-o[3],y:o[4],turn:o[5]*nh})}for(let[o,c,l,u,f,h]of n.inst){if(o!=="imac")continue;let d=Math.cos(h*nh),p=-Math.sin(h*nh),x=m=>Math.hypot(m.x-l-d*.8,m.z+u-p*.8),g=r.filter(m=>Math.abs(m.y+.77-f)<.2).sort((m,v)=>x(m)-x(v))[0];!g||x(g)>.45||cS.push({x:l,z:-u,y:f,fx:d,fz:p,turn:h*nh,floor:g.y,chair:g,eye:new I(l+d*Ws.x,f+Ws.y,-u+p*Ws.x),host:c===1||c===2?`e${c}r${1+Math.floor((18.04-l)/1.68)}p${1+Math.round(u/.69)}`:"imac"})}let a=Lt.popup;a.firstChild.textContent=Lt.touch?"Tap to log in":"Click to log in",a.onclick=()=>bv()}var Vc=new I,ih=new I,rS=new ka,aS=new Ht(new I,.36);function gv(n=!0){if(!Lt)return;let e=Lt.cam.position,t=sn;Lt.cam.getWorldDirection(Vc);let i=Math.hypot(Vc.x,Vc.z)||1,s=1e9;if(sn=null,n)for(let a of cS){let o=a.eye.x-e.x,c=a.eye.y-e.y,l=a.eye.z-e.z;if(Math.abs(c+.52)>.5)continue;let u=Math.hypot(o,l);if(u>CI||u<.3||-(o*a.fx+l*a.fz)<u*.3)continue;let f=(o*Vc.x+l*Vc.z)/u/i;if(f<.84||Math.abs(Math.atan2(c,u)-Math.asin(Vc.y))>.85)continue;let h=(1-f)*4+u*.3;h<s&&(s=h,sn=a)}sn&&Lt.solid.blocked(e,ih.copy(sn.eye).setY(sn.eye.y+.17))&&(sn=null),sn&&!Wc&&lS();let r=Lt.popup;!!sn!=!!t&&r.classList.toggle("on",!!sn),sn&&(ih.set(sn.x,sn.y+.57,sn.z).project(Lt.cam),r.style.transform=`translate(${rh((ih.x+1)/2*innerWidth,90,innerWidth-90).toFixed(1)}px,${rh((1-ih.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`)}function rm(n,e){return!sn||Sn||(n||e)&&(rS.setFromCamera(new ve(n,e),Lt.cam),aS.center.copy(sn.eye),!rS.ray.intersectsSphere(aS))?!1:(bv(),!0)}function lS(){return Wc=Promise.all([Vt("mac").then(n=>{let e=URL.createObjectURL(new Blob([n],{type:"text/javascript"}));return import(e).finally(()=>URL.revokeObjectURL(e))}),Vt("imac")]).catch(n=>{throw Wc=null,n}),Wc.catch(()=>{}),Wc}function oS(n){let e=n[0].length,t=n.map((i,s)=>i.map((r,a)=>{if(!s||s===n.length-1||!a)return 0;let o=i[0]-n[s-1][0],c=n[s+1][0]-i[0],l=(r-n[s-1][a])/o,u=(n[s+1][a]-r)/c;return l*u>0?3*(o+c)/((2*c+o)/l+(c+2*o)/u):0}));return i=>{let s=0;for(;s<n.length-2&&i>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=a[0]-r[0],c=rh((i-r[0])/o,0,1),l=c*c,u=l*c,f=[];for(let h=1;h<e;h++)f.push((2*u-3*l+1)*r[h]+(u-2*l+c)*o*t[s][h]+(3*l-2*u)*a[h]+(u-l)*o*t[s+1][h]);return f}}function uS(){let n=innerWidth,e=innerHeight,t=Ws.w/Ws.h,i=n<760||e<480,s=i?Math.max(e,n/t):Math.min(e*.84,n*.94/t);return{small:i,w:s*t,h:s,fov:2*Math.atan(Ws.h*e/s/2/hv)/nh}}function hS(){let n=Je.m,[e,t,i,s,r,a]=Je.from,o=n.chair,c=Je.walk,l=R=>[n.x+n.fx*R,n.z+n.fz*R],[u,f]=l(.82),[h,d]=l(.86),p=sS(s,Math.atan2(n.fx,n.fz)),x=(R,D,N)=>R+(D-R)*N,g=Math.cos(Ws.tilt)*hv,m=Math.sin(Ws.tilt)*hv;Je.cam=oS([[0,e,t,i,s,r,a],[c*.5,x(e,u,.5),t,x(i,f,.5),x(s,p,.4),x(r,-.45,.75),a],[c,u,t,f,x(s,p,.93),-.45,a],[c+.3,u,t-.02,f,p,-.47,a],[c+1.1,h,n.floor+1.17,d,p,-.2,a],[c+2,n.eye.x+n.fx*g,n.eye.y+m,n.eye.z+n.fz*g,p,-Ws.tilt,Je.frame.fov]]);let v=sS(o.turn,n.turn+Math.PI),_=Math.sign((e-n.x)*n.fz-(i-n.z)*n.fx)||1,[y,w]=l(1.02),[M,b]=l(.94),[S,L]=l(.76);Je.end=c+2,Je.chair=oS([[0,o.x,o.z,o.turn],[c*.35,o.x,o.z,o.turn],[c+.1,y,w,v+_*.8],[c+.35,y,w,v+_*.75],[c+1.1,M,b,v],[c+2,S,L,v]])}var bU=new Ie,II=new nn,LI=new I(0,1,0),DI=new I(1,1,1);function fS(n,e,t,i){n.g.m[n.k].compose(ih.set(e,n.y,t),II.setFromAxisAngle(LI,i),DI);for(let s of n.g.want)for(let r=0;r<s.length;r++)s[r]===n.k&&(s[r]=-1)}function uv(n){let[e,t,i,s,r,a]=Je.cam(n),o=Lt.cam,c=rh(Math.min(n,Je.walk-n)*4,0,1),l=n-Je.walk-1.05;o.position.set(e,t+(Lt.still?0:-.022*c*Math.abs(Math.sin(n*5.2))-(l>0?.028*Math.exp(-l*6)*Math.sin(l*15):0)),i),o.rotation.set(r,s,0),o.fov!==a&&(o.fov=a,o.updateProjectionMatrix()),fS(Je.m.chair,...Je.chair(n))}function bv(){if(!sn||Sn)return;let n=sn,e=Lt.cam.position,t=Lt.cam.rotation;Lt.calm(),Sn="sit",fv=innerWidth+"x"+innerHeight,Je={m:n,floor:n.floor,from:[e.x,e.y,e.z,t.y,t.x,Lt.cam.fov],walk:rh(Math.hypot(n.x+n.fx*.82-e.x,n.z+n.fz*.82-e.z)/1.4,.5,1.2),t:0,sat:!1,frame:uS()},hS(),sn=null,Lt.popup.classList.remove("on"),document.body.classList.add("seated"),Vi=document.createElement("div"),Vi.id="mac",Vi.className="ph-no-capture",Vi.tabIndex=-1,document.body.append(Vi),Vi.focus({preventScroll:!0}),document.pointerLockElement&&document.exitPointerLock(),window.watch("computer_opened"),Lt.still&&(Je.t=Je.end)}async function NI(){let n=Je,e=Wc??lS(),t;try{t=await e}catch(i){console.warn("no Mac",i),Je===n&&qc();return}Je!==n||Sn!=="use"||(sh=URL.createObjectURL(new Blob([t[1]],{type:"image/avif"})),ua=t[0].open(Vi,{host:Je.m.host,stars:RI,wall:sh,touch:Lt.touch,sound:{off:()=>Hi.muted,toggle:yu},chime:()=>{ob(),window.watch("computer_login")},leave:qc}),im(),visualViewport?.addEventListener("resize",im))}function im(){if(!ua)return;let n=Je.frame,e=window.visualViewport,t=n.small&&e?e.height:innerHeight;ua.fit(n.small?{small:!0,x:0,y:e?e.offsetTop:0,w:innerWidth,h:t}:{small:!1,x:(innerWidth-n.w)/2,y:(innerHeight-n.h)/2,w:n.w,h:n.h})}function qc(){if(Sn!=="sit"&&Sn!=="use")return;Sn="stand",visualViewport?.removeEventListener("resize",im),ua?.close(),ua=null,sh&&URL.revokeObjectURL(sh),sh="";let n=Vi;Vi=null,n.style.pointerEvents="none",n.style.opacity=0,setTimeout(()=>n.remove(),260),Je.sat&&$d(!1),Lt.lock(),Lt.still&&(Je.t=0)}function xv(n){let e=innerWidth+"x"+innerHeight,t=e!==fv;if(t&&(fv=e,Je.frame=uS(),hS(),im()),Sn==="use")return t&&uv(Je.end),t;if(Sn==="sit")Je.t=Math.min(Je.end,Je.t+n),!Je.sat&&Je.t>Je.walk+1&&(Je.sat=!0,$d(!0)),uv(Je.t),Je.t===Je.end&&(Sn="use",NI());else if(Je.t=Math.max(0,Je.t-n*1.35),uv(Je.t),!Je.t){let i=Je.m.chair;fS(i,i.x,i.z,i.turn),Sn="",Lt.cam.fov=innerWidth<innerHeight?84:72,Lt.cam.updateProjectionMatrix(),document.body.classList.remove("seated")}return!0}function vv(n,e){e?qc():n&&ua?.guest()}for(let n of["keydown","keyup"])addEventListener(n,e=>{Sn&&(!Vi||!Vi.contains(e.target)?(e.stopPropagation(),/^(Tab|Space|Arrow)/.test(e.code)&&Sn!=="use"&&e.preventDefault(),e.code==="Escape"&&n==="keydown"&&!ua?qc():Vi?.focus({preventScroll:!0})):(Sn==="sit"||!ua)&&(e.stopPropagation(),e.code==="Escape"&&n==="keydown"&&qc()))},!0);var Gv={};Di(Gv,{ITEMS:()=>Yn,active:()=>Bv,aim:()=>Fv,aimed:()=>Pr,buy:()=>bm,close:()=>Xs,count:()=>fo,find:()=>Nv,follow:()=>vm,hint:()=>Uv,key:()=>zv,machines:()=>gm,models:()=>Dv,move:()=>Kc,open:()=>Yc,pressed:()=>Hv,say:()=>po,setup:()=>Lv,shown:()=>Tn,step:()=>fh,toggle:()=>tL,use:()=>AS,using:()=>xm});var am={items:{betop:{name:"Be Top",price:2,kind:"eat"},king:{name:"King Chocolat Cookies",price:2,kind:"eat"},eyoo:{name:"Eyoo Cream Up",price:2,kind:"eat"},capri:{name:"Capri Choco",price:2,kind:"eat"},genova:{name:"Genova Autentico",price:2,kind:"eat"},bono:{name:"Bono Cover",price:2,kind:"eat"},cola:{name:"Coca-Cola",price:4,kind:"drink"},zero:{name:"Coca-Cola Zero",price:4,kind:"drink"},fanta:{name:"Fanta",price:4,kind:"drink"},sprite:{name:"Sprite",price:4,kind:"drink"},hawai:{name:"Hawai",price:4,kind:"drink"},poms:{name:"Pom's",price:4,kind:"drink"},pulpy:{name:"Cappy Pulpy",price:4,kind:"drink"},ciel:{name:"Ciel water",price:2,kind:"drink"},espresso:{name:"Espresso",price:1,kind:"coffee",top:"#a8672f",fill:.45,sec:2.2},double:{name:"Double espresso",price:1,kind:"coffee",top:"#9a5a28",fill:.7,sec:3.2},macchiato:{name:"Macchiato",price:1,kind:"coffee",top:"#d9b288",fill:.55,sec:2.6},cappuccino:{name:"Cappuccino",price:1,kind:"coffee",top:"#f1e2cb",fill:.92,sec:3.6},chococino:{name:"Chocolate cappuccino",price:1,kind:"coffee",top:"#c99a72",fill:.92,sec:3.8},mocaccino:{name:"Mocaccino",price:1,kind:"coffee",top:"#8d5a3a",fill:.9,sec:3.6},lattemacchiato:{name:"Latte macchiato",price:1,kind:"coffee",top:"#ecd9bd",fill:.92,sec:3.8},milk:{name:"Hot milk",price:1,kind:"coffee",top:"#fbf7ee",fill:.9,sec:3.2},decaf:{name:"Decaf coffee",price:1,kind:"coffee",top:"#a56a36",fill:.55,sec:2.4},decafmacchiato:{name:"Decaf macchiato",price:1,kind:"coffee",top:"#dcb991",fill:.6,sec:2.7},decafcappuccino:{name:"Decaf cappuccino",price:1,kind:"coffee",top:"#f3e6d2",fill:.92,sec:3.6},barley:{name:"Barley coffee",price:1,kind:"coffee",top:"#7a4a26",fill:.7,sec:2.8},barleymacchiato:{name:"Barley macchiato",price:1,kind:"coffee",top:"#cba57c",fill:.72,sec:3},ginseng:{name:"Ginseng coffee",price:1,kind:"coffee",top:"#c79a68",fill:.75,sec:3},tea:{name:"Lemon tea",price:1,kind:"coffee",top:"#c9822f",fill:.9,sec:3.2},water:{name:"Hot water",price:1,kind:"coffee",top:"#cfdcdd",fill:.9,sec:2.8}},coffees:[["espresso","double","macchiato","cappuccino","chococino","mocaccino","lattemacchiato","milk"],["decaf","decafmacchiato","decafcappuccino","barley","barleymacchiato","ginseng","tea","water"]],machines:{coffee:{kind:"coffee",x:.328,cols:[-.0605,.1085],rows:[1.33,1.283,1.236,1.189,1.142,1.095,1.048,1.001],w:.161,h:.043,niche:[-.076,.124,.7,.93]},coffeeart:{kind:"coffee",x:.327,cols:[-.1385,.0081],rows:[1.2603,1.2172,1.1749,1.1332,1.0908,1.0484,1.0067,.9657],w:.143,h:.0365,niche:[-.148,.042,.693,.916]},snack:{kind:"snack",x:.352,from:-.265,to:.265,tray:.24,rows:[[1.6,.19,["betop","king","eyoo","capri","bono"]],[1.39,.2,["eyoo","genova","capri","bono","betop"]],[1.17,.2,["betop","king","eyoo","capri","genova","bono"]],[.935,.225,["cola","zero","fanta","sprite","hawai","poms"]],[.7,.225,["pulpy","ciel","cola","fanta","sprite","ciel"]],[.465,.225,["ciel","hawai","poms","pulpy","zero","cola"]]]},snackc:{kind:"snack",x:.352,from:-.3,to:.16,tray:.24,rows:[[1.6,.19,["genova","bono","capri","king","eyoo"]],[1.39,.2,["bono","capri","betop","genova","king"]],[1.17,.2,["king","eyoo","bono","betop","capri"]],[.935,.225,["cola","zero","fanta","sprite","ciel"]],[.7,.225,["hawai","poms","pulpy","cola","ciel"]],[.465,.225,["ciel","sprite","zero","fanta","hawai"]]]}}};var _v={betop:{cell:[.01042,.01562,.3099,.15234],long:"x",size:[.19,.058],line:[[0,.4429],[.0109,.5],[.987,.5],[1,.4429]]},king:{cell:[.01042,.19531,.3099,.33691],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},eyoo:{cell:[.01042,.375,.3099,.5166],long:"x",size:[.19,.06],line:[[0,.4414],[.0109,.5],[.987,.5],[1,.4414]]},capri:{cell:[.33854,.01562,.63802,.21191],long:"x",size:[.165,.072],line:[[0,.5],[.0609,.494],[.137,.4243],[.187,.4048],[.4109,.4036],[.8109,.4191],[.837,.4289],[.887,.4767],[.9609,.4981],[1,.4995]]},genova:{cell:[.83984,.01562,.97982,.46484],long:"y",size:[.165,.077],line:[[0,.5],[.0609,.4998],[.1109,.4265],[.137,.4049],[.487,.3814],[.737,.3965],[.837,.3941],[.887,.4174],[.9609,.4972],[1,.5]]},bono:{cell:[.33854,.24414,.63802,.3877],long:"x",size:[.175,.056],line:[[0,.4988],[.0609,.4718],[.087,.4307],[.1109,.3754],[.137,.3546],[.537,.3776],[.8109,.381],[.887,.4071],[.9609,.4864],[1,.4992]]},cola:{cell:[.01562,.52344,.09896,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},zero:{cell:[.11719,.52344,.20052,.97266],long:"y",size:[.215,.0598],line:[[0,.2368],[.0609,.2397],[.087,.209],[.137,.2259],[.1609,.2582],[.237,.3951],[.287,.4596],[.337,.494],[.5609,.5],[.6609,.446],[.737,.411],[.7609,.411],[.787,.427],[.837,.4815],[.887,.4995],[.937,.4875],[.9609,.4692],[1,.4067]]},ciel:{cell:[.21875,.52344,.30339,.97266],long:"y",size:[.21,.0593],line:[[0,.2361],[.0609,.2422],[.087,.2035],[.1109,.2313],[.137,.2819],[.1609,.3562],[.2109,.4583],[.237,.4861],[.2609,.5],[.5109,.496],[.587,.474],[.737,.4531],[.787,.4531],[.837,.4778],[.9109,.4843],[.9609,.4548],[.987,.4118],[1,.3669]]},pulpy:{cell:[.32161,.52344,.38932,.97266],long:"y",size:[.2,.0452],line:[[0,.3422],[.0109,.3536],[.137,.359],[.1609,.415],[.187,.4605],[.237,.4949],[.9609,.5],[1,.4728]]},fanta:{cell:[.40755,.52344,.48698,.97266],long:"y",size:[.21,.0557],line:[[0,.2289],[.0609,.241],[.087,.1995],[.1109,.2144],[.1609,.3801],[.187,.4381],[.2109,.473],[.287,.5],[.5109,.5],[.6109,.4499],[.6609,.401],[.687,.3863],[.737,.4002],[.8109,.4609],[.887,.4917],[.937,.4913],[.9609,.4599],[.987,.4006],[1,.3517]]},sprite:{cell:[.50521,.52344,.58594,.97266],long:"y",size:[.21,.0566],line:[[0,.2266],[.087,.2309],[.1109,.2065],[.1609,.2518],[.287,.4502],[.337,.5],[.6609,.4922],[.9109,.4909],[.9609,.4721],[.987,.4315],[1,.3954]]},hawai:{cell:[.60417,.52344,.67188,.97266],long:"y",size:[.21,.0475],line:[[0,.2108],[.037,.2176],[.0609,.1306],[.137,.1468],[.187,.2494],[.237,.3766],[.2609,.4205],[.3609,.4755],[.637,.5],[.9609,.5],[.987,.4611],[1,.4252]]},poms:{cell:[.6901,.52344,.76302,.97266],long:"y",size:[.2,.0487],line:[[0,.2512],[.0109,.2622],[.087,.2622],[.1109,.2277],[.1609,.2946],[.187,.3347],[.3609,.4721],[.437,.4872],[.6109,.4963],[.9109,.4559],[.9609,.3996],[1,.2925]]},tag2:{cell:[.8958333333333334,.546875,.9791666666666666,.6015625]},tag4:{cell:[.8958333333333334,.634765625,.9791666666666666,.689453125]}};var um={};Di(um,{KEY:()=>om,MAX:()=>OI,START:()=>kI,balance:()=>oh,can:()=>Tv,earn:()=>zI,money:()=>ha,on:()=>lm,pay:()=>Ev,refuse:()=>Rv,show:()=>Av});var kI=20,om="wallet",OI=1e6,dS=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e6,Sv=n=>{if(!dS(n)||!n)throw new RangeError(`a price must be a whole number of dirhams above 0, not ${n}`);return n},cs=20,Mv=!0,wv=new Set;function BI(){try{let n=JSON.parse(localStorage.getItem(om))?.balance;return dS(n)?n:null}catch{return null}}var cm=()=>(Mv&&(cs=BI()??cs),cs);function pS(n,e,t){cs=n;try{localStorage.setItem(om,JSON.stringify({balance:n})),Mv=!0}catch{Mv=!1}mS(e,t)}var mS=(n,e="")=>{for(let t of[...wv])try{t({balance:cs,change:n,what:e})}catch(i){console.error(i)}};cm();var oh=()=>cs,Tv=n=>cs>=Sv(n),ha=n=>`${n} DH`;function Ev(n,e){return Sv(n),cm()<n?!1:(pS(cs-n,-n,e),!0)}function zI(n,e){return Sv(n),pS(Math.min(1e6,cm()+n),n,e),cs}function lm(n){return wv.add(n),()=>wv.delete(n)}globalThis.addEventListener?.("storage",n=>{if(n.key!==om)return;let e=cs;cm()!==e&&mS(0)});var ah=null,gS=n=>{ah&&(ah.classList.remove("pop","no"),ah.offsetWidth,ah.classList.add(n))};function Av(n){ah=n;let e=()=>{n.querySelector("b").textContent=ha(cs)};e(),lm(({change:t})=>{e(),t&&gS("pop")})}var Rv=()=>gS("no");var Yn=am.items,Ei=n=>document.querySelector(n),bS=2.3,_S=(n,e,t)=>Math.max(e,Math.min(t,n)),lh=n=>(n=_S(n,0,1),n*n*(3-2*n)),Cr,fm,Iv,Cv=!1,jc=null,qs=null,gm=[],fa=[],uh=[],Pr=null,Ir={},Pv=!0,HI=(n,e)=>Number.isInteger(n)&&n>0?Math.min(n,e):0;function dm(){if(!Pv)return;let n;try{n=JSON.parse(localStorage.getItem("bag"))}catch{return}if(n){Ir={};for(let e in Yn){let t=HI(n.items?.[e],999);t&&(Ir[e]=t)}}}function MS(){try{localStorage.setItem("bag",JSON.stringify({items:Ir})),Pv=!0}catch{Pv=!1}}var fo=n=>n?Math.max(0,(Ir[n]||0)-fa.filter(e=>e.id===n).length):Object.keys(Ir).reduce((e,t)=>e+fo(t),0);function Lv(n){({sc:Cr,cam:fm,hooks:Iv,touch:Cv}=n),dm();for(let[t,,i,s,r,a]of n.inst){let o=am.machines[t];if(!o)continue;let c=new ct;c.position.set(i,r,-s),c.rotation.y=a*Math.PI/180,c.updateMatrixWorld(!0),Cr.add(c);let l=[];if(o.kind==="coffee")am.coffees.forEach((u,f)=>u.forEach((h,d)=>l.push({id:h,y:o.cols[f],z:o.rows[d],w:o.w,h:o.h})));else for(let[u,f,h]of o.rows){let d=(o.to-o.from)/h.length;h.forEach((p,x)=>l.push({id:p,y:o.from+(x+.5)*d,z:u+f/2,w:d,h:f,floor:u}))}gm.push({n:t,d:o,at:c,x:i,y:s,z:r,slots:l,back:c.matrixWorld.clone().invert(),work:null})}let e=new Jt({color:"#ffffff",toneMapped:!1,fog:!1});Rr=new ct;for(let t=0;t<4;t++)Rr.add(new tt(new mi(1,1,1),e));Rr.visible=!1,Cr.add(Rr),lm(()=>{Tn&&mm()}),addEventListener("storage",t=>{t.key==="bag"&&(dm(),pm(),Tn&&mm())}),Ei("#bag").onclick=()=>Yc(),Ei("#inv .x").onclick=()=>Xs(),Ei("#inv").addEventListener("pointerdown",t=>{t.target.id==="inv"&&Xs()}),pm()}var wS=null,Dv=n=>{jc=n,n["T|snack"].traverse(e=>{/^img:items/.test(e.material?.name)&&(wS=e.material)})},Rr=null,qi=new I,ch=new I;function Nv(n,e,t){let i=null;if(!jc)return null;for(let s of gm){if(Math.abs(t-s.z)>1.2||Math.hypot(n.x-s.at.position.x,n.z-s.at.position.z)>bS+1||(qi.copy(n).applyMatrix4(s.back),ch.copy(e).transformDirection(s.back),ch.x>-.05))continue;let r=(s.d.x-qi.x)/ch.x;if(r<0||r>bS)continue;let a=-(qi.z+ch.z*r),o=qi.y+ch.y*r,c=s.slots.find(l=>Math.abs(a-l.y)<l.w/2&&Math.abs(o-l.z)<l.h/2);c&&(!i||r<i.d)&&(i={m:s,s:c,d:r})}return i}function Fv(n){if(Pr=n,Rr.visible=!!n,!n)return;let{m:e,s:t}=n,i=.004,s=t.w/2-i,r=t.h/2-i,a=e.d.x+.008;Rr.position.copy(e.at.position),Rr.quaternion.copy(e.at.quaternion),Rr.children.forEach((o,c)=>{let l=c<2,u=c%2?1:-1;o.position.set(a,t.z+(l?0:u*r),-(t.y+(l?u*s:0))),o.scale.set(.002,l?r*2+i:i,l?i:s*2+i)}),Rr.children[0].material.color.set(e.work?"#ffb020":"#ffffff")}function Uv(n,e,t){if(Pr){let{m:s,s:r}=Pr,a=Yn[r.id];return s.work?`Your ${Yn[s.work].name.toLowerCase()} is on its way`:Tv(a.price)?(Cv?"Tap here":"Press E or click")+` to buy ${a.name}, ${ha(a.price)}`:`${a.name} costs ${ha(a.price)}, you have ${ha(oh())}`}let i=jc&&gm.find(s=>Math.abs(n-s.z)<1.2&&GI(s,e,t));return i?(Cv?"Look at or tap ":"Look at ")+(i.d.kind==="coffee"?"a coffee button":"a snack or a drink")+" to buy it":""}var GI=(n,e,t)=>(qi.set(e,n.z,-t).applyMatrix4(n.back),qi.x>.3&&qi.x<1.7&&Math.abs(qi.z)<.7),Xc=(n,e,t,i)=>(qi.set(e,i,-t).applyMatrix4(n.at.matrixWorld),[qi.x,-qi.z,qi.y]),kv=n=>(n.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.frustumCulled=!1)}),n),SS=n=>{let e=jc["T|item_"+n].clone();return e.position.set(0,0,0),kv(new ct().add(e))};function bm(n=Pr){if(!n||!jc)return!1;let{m:e,s:t}=n,i=Yn[t.id];if(e.work)return!0;let s=Xc(e,e.d.x,t.y,t.z);return Ev(i.price,i.name)?(dm(),Ir[t.id]=(Ir[t.id]||0)+1,MS(),xi("coin",s),window.watch("item_bought",{item:i.name,price:i.price,kind:i.kind}),i.kind==="coffee"?WI(e,t,i):VI(e,t),!0):(xi("refuse",s),Rv(),po(`Not enough money. You have ${ha(oh())}`),!0)}function VI(n,e){let t=SS(e.id);t.traverse(c=>{c.isMesh&&(c.material=wS)});let i=_v[e.id],s=e.w>.25,r=i.size[0];!s&&i.long==="x"&&(t.children[0].rotation.x=Math.PI/2),s&&t.scale.setScalar(1.3);let o=e.floor+(s?.107:r/2);t.position.set(.27,o,-e.y),n.at.add(t),xi("spiral",Xc(n,.3,e.y,o)),fa.push({o:t,m:n,id:e.id,t:0,z:o,v:0,phase:"push"})}function WI(n,e,t){let[i,s,r]=n.d.niche,a=(i+s)/2,o=TS(e.id,0);o.position.set(.24,r+.012+.05,-a),n.at.add(o),n.work=e.id;let c=[-1,1].map(l=>{let u=new tt(new rc(.0022,.0018,1,8),new Pn({color:"#4a2412",roughness:.15}));return u.position.set(.24,0,-a+l*.014),u.visible=!1,n.at.add(u),u});fa.push({o,m:n,id:e.id,t:0,phase:"brew",sec:t.sec,fill:t.fill,pipes:c,base:r+.012,y:a,done:{}})}var Ov={h:.086,r0:.026,r1:.037},qI=new Pn({color:"#f6f1e6",roughness:.75}),XI=new Pn({color:"#7a4a2b",roughness:.9});function TS(n,e){let t=new ct,{h:i,r0:s,r1:r}=Ov,a=(l,u)=>new ve(l,u),o=l=>s+(r-s)*l/i;t.add(new tt(new ac([a(1e-4,.003),a(s-.002,.003),a(r-.0012,i),a(r+.0016,i+8e-4),a(r+.0016,i-.002),a(r,i-.0025),a(s,0),a(1e-4,0)].reverse(),32),qI)),t.add(new tt(new ac([a(o(i*.24)+9e-4,i*.24),a(o(i*.72)+9e-4,i*.72)],32),XI));let c=new tt(new sc(1,32),new Pn({color:Yn[n].top,roughness:.3}));c.rotation.x=-Math.PI/2,t.add(c);for(let l of t.children)l!==c&&(l.material.side=gt);return t.userData.level=l=>{let u=.006+(i-.014)*l;c.position.y=u,c.scale.setScalar(o(u)-.0014),c.visible=l>.02},t.userData.level(e),kv(t)}function KI(n){Cr.remove(n.o),pm(!0),po(`${Yn[n.id].name} is in your bag`),Tn&&mm()}var jI=(n,e=.7)=>new Pn({color:n,roughness:e,side:gt}),YI={},ES=(n,e)=>YI[n]??=jI(n,e);function xS(n,e){let t=new ct,i=(o,c,l,u=0,f=0,h=0)=>{let d=new tt(o,ES(c,l));return d.position.set(u,f,h),t.add(d),d},s=Math.PI*2*e,r=Math.PI*.5,a=(o,c,l,u)=>i(new rc(o,o,c,Math.max(6,Math.round(40*e)),1,!1,r,s),l,.8,0,0,u).rotation.x=Math.PI/2;if(n==="eyoo")a(.027,.005,"#1d1512",-.0065),a(.0255,.006,"#f8f4ec",0),a(.027,.005,"#1d1512",.0065);else if(n==="king"){a(.032,.01,"#c78a45",0);for(let o=0;o<16;o++){let c=o*.618%1,l=r+c*Math.PI*2,u=.028*Math.sqrt((o+.5)/16);c<e-.03&&i(new Na(.0032,8,6),"#3a1c0e",.4,Math.sin(l)*u,-Math.cos(l)*u,.005)}}else if(n==="betop"){let o=i(new Fl(.02,.0105,14,Math.max(6,Math.round(36*e)),s),"#4a2212",.28);if(o.rotation.z=r,e<1)for(let c of[r,r+s])i(new sc(.0088,14),"#d99a4c",.8,Math.cos(c)*.02,Math.sin(c)*.02,0).rotation.set(Math.PI/2,c+(c===r?Math.PI:0),0,"ZXY")}else{let o=.085*e,c=-.0425+o/2,l={capri:.03,genova:.034,bono:.024}[n],u=n!=="capri",f=n==="genova"?5:7;for(let h=0;h<f;h++){let d=-l/2+(h+.5)*l/f,p=h%2;i(new mi(o-(u?.002:0),l/f,.026),p?"#4a2616":n==="genova"?"#eec95f":"#e0b36d",.85,c,d,0)}if(u){for(let h of[-1,1])i(new mi(o,.003,.032),"#5a2b16",.3,c,h*(l/2+.0015),0);for(let h of[-1,1])i(new mi(o,l+.006,.003),"#5a2b16",.3,c,0,h*.0145);i(new mi(.003,l+.006,.032),"#5a2b16",.3,-.0425,0,0)}}return t.rotation.set(.3,/eyoo|king|betop/.test(n)?.35:-.6,.1),kv(t)}var JI=(n,e)=>{for(let t=0;t<9;t++){let i=new tt(new mi(.003,.003,.003),ES(n,.8));i.scale.setScalar(.5+Math.random()),i.position.copy(e),Cr.add(i),uh.push({m:i,t:0,v:new I((Math.random()-.5)*.5,Math.random()*.35,(Math.random()-.5)*.5)})}},xm=()=>qs?.id??null,Bv=()=>!!(qs||fa.length||uh.length);function AS(n){let e=Yn[n];if(dm(),!fo(n)||!jc)return!1;if(qs)return po(`Finish your ${Yn[qs.id].name} first`),!1;--Ir[n]<=0&&delete Ir[n],MS(),pm(),Xs();let t=new ct,i=e.kind==="coffee"?TS(n,e.fill):SS(n);return e.kind==="coffee"?i.position.y=-Ov.h/2:i.rotation.y=-Math.PI/2,t.add(i),Cr.add(t),qs={id:n,i:e,g:t,o:i,t:0,n:0,mouth:0,tilt:0},!0}var ZI={eyoo:"#1d1512",king:"#c78a45",betop:"#4a2212",capri:"#e0b36d",genova:"#eec95f",bono:"#46200f"};function $I(n){let e=qs,t=e.t;e.t+=n;let i=c=>t<c&&e.t>=c,s=e.i.kind==="eat",r=s?[1.5,2.15,2.8]:[1.1,1.75,2.4],a=s?3.2:3.3;s?(i(.55)&&xi("wrapper"),i(1)&&(e.g.remove(e.o),e.o=xS(e.id,1),e.g.add(e.o))):e.i.kind==="drink"&&i(.55)&&xi("cap");for(let c of r)i(c)&&(e.n++,s?(xi("bite"),e.g.remove(e.o),JI(ZI[e.id],e.g.position),e.n<3&&(e.o=xS(e.id,1-e.n/3),e.g.add(e.o))):(xi("gulp"),e.i.kind==="coffee"&&e.o.userData.level(e.i.fill*(1-e.n/3))));let o=0;for(let c of r)o=Math.max(o,1-Math.abs(e.t-c)/.34);o=lh(o),e.mouth+=(o-e.mouth)*(1-Math.exp(-n*14)),s||(e.tilt+=((e.t>r[0]-.4&&e.t<r[2]+.3?.55+.5*o:0)-e.tilt)*(1-Math.exp(-n*9))),e.t>=a&&(Cr.remove(e.g),qs=null,po(`${e.i.name}, finished. Bsaha!`))}function fh(n){for(let e of[...fa]){e.t+=n;let t=e.o.position;if(e.phase==="push")t.x=.27+.062*lh(e.t/.6),e.t>.6&&(e.phase="fall");else if(e.phase==="fall")e.v+=9.8*n,t.y-=e.v*n,e.o.rotation.z-=n*1.1,t.y<.3&&(xi("drop",Xc(e.m,.4,-t.z,.2)),e.phase="tray",e.t=0,e.o.visible=!1);else if(e.phase==="tray")e.t>.4&&(t.set(e.m.d.x+.05,e.m.d.tray,t.z),e.o.rotation.z=0,e.o.visible=!0,vS(e));else if(e.phase==="brew"){let i=e.done,s=(e.t-.55)/e.sec;t.y=e.base+.05*(1-Math.min(1,(e.t/.22)**2)),e.t>.22&&!i.a&&(i.a=1,xi("cup",Xc(e.m,.3,e.y,e.base))),s>=0&&!i.b&&(i.b=1,xi("pour",Xc(e.m,.3,e.y,e.base+.1),e.sec));let r=e.fill*_S(s,0,1),a=e.m.d.niche[3]-.06,o=e.base+.006+(Ov.h-.014)*r;e.o.userData.level(r);for(let c of e.pipes)c.visible=s>0&&s<1,c.scale.y=a-o,c.position.y=(a+o)/2,c.scale.x=c.scale.z=.85+.3*Math.random();s>=1&&!i.c&&(i.c=1,xi("ready",Xc(e.m,.3,e.y,e.base))),e.t>.55+e.sec+.55&&(e.pipes.forEach(c=>{e.m.at.remove(c),c.geometry.dispose()}),e.m.work=null,vS(e))}else e.phase==="take"&&e.t>=.55&&(fa.splice(fa.indexOf(e),1),KI(e))}for(let e of[...uh])e.t+=n,e.v.y-=9.8*n,e.m.position.addScaledVector(e.v,n),e.t>.7&&(Cr.remove(e.m),uh.splice(uh.indexOf(e),1));qs&&$I(n)}function vS(n){n.phase="take",n.t=0,Cr.attach(n.o),n.from=n.o.position.clone(),n.k=n.o.scale.x}var hm=new I;function vm(){for(let n of fa)if(n.phase==="take"){let e=lh(n.t/.55);hm.set(.16,-.26,-.42).applyMatrix4(fm.matrixWorld),n.o.position.lerpVectors(n.from,hm,e),n.o.position.y+=.08*Math.sin(e*Math.PI),n.o.scale.setScalar(n.k*(1-.45*e))}if(qs){let n=qs,e=lh(n.t/.35)*(1-(n.i.kind==="eat"?0:lh((n.t-2.95)/.35))),t=n.mouth,i=n.i.kind!=="eat";hm.set(.11-.09*t,-.42+.31*e+(i?-.035:.02)*t,-.36+.12*t).applyMatrix4(fm.matrixWorld),n.g.position.copy(hm),n.g.quaternion.copy(fm.quaternion),i&&n.g.rotateX(n.tilt)}}var Tn=!1,hh=null,yS=0;function pm(n){let e=fo(),t=Ei("#bag"),i=Ei("#bag i");i.textContent=e>99?"99+":e,i.hidden=!e,t.setAttribute("aria-label",`Open your bag. ${e===1?"1 thing":e+" things"} inside`),n&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"))}function po(n){let e=Ei("#note");e.textContent=n,e.classList.add("on"),clearTimeout(yS),yS=setTimeout(()=>e.classList.remove("on"),2600)}var QI=n=>`<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true"><path d="M13 14h34l-5 40a3 3 0 0 1-3 2.6H21a3 3 0 0 1-3-2.6z" fill="#f6f1e6" stroke="#d8cdb8"/><path d="M14.7 25h30.600l-2.200 18H16.900z" fill="#7a4a2b"/><ellipse cx="30" cy="14" rx="17.5" ry="5.5" fill="#fffaf0" stroke="#d8cdb8"/><ellipse cx="30" cy="14.6" rx="14.8" ry="3.9" fill="${n}"/></svg>`;function eL(n){let e=document.createElement("span");if(e.className="pic",Yn[n].kind==="coffee")return e.innerHTML=QI(Yn[n].top),e;let[t,i,s,r]=_v[n].cell,a=(s-t)*1536,o=(r-i)*1024,c=Math.min(84/a,84/o),l=document.createElement("span");return Object.assign(l.style,{width:a*c+"px",height:o*c+"px",backgroundSize:`${1536*c}px ${1024*c}px`,backgroundPosition:`${-t*1536*c}px ${-i*1024*c}px`}),hh&&(l.style.backgroundImage=`url(${hh})`),l.className="cut",e.append(l),e}function mm(){let n=Ei("#inv ul"),e=Object.keys(Yn).filter(fo),t=document.activeElement?.dataset?.id;n.replaceChildren(...e.map(i=>{let s=Yn[i],r=document.createElement("li"),a=document.createElement("b"),o=document.createElement("button");a.textContent=s.name;let c=document.createElement("small");return c.textContent="\xD7 "+fo(i),o.type="button",o.textContent=s.kind==="eat"?"Eat":"Drink",o.setAttribute("aria-label",`${o.textContent} ${s.name}, you have ${fo(i)}`),o.dataset.id=i,o.onclick=()=>AS(i),r.append(eL(i),a,c,o),r})),Ei("#inv .none").hidden=!!e.length,Ei("#inv .sum").textContent=`You have ${ha(oh())} in your wallet.`,t&&n.querySelector(`[data-id=${t}]`)?.focus()}function Yc(){Tn||!Iv.open()||(Tn=!0,Ei("#inv").hidden=!1,document.body.classList.add("bagged"),mm(),(Ei("#inv li button")??Ei("#inv .x")).focus({preventScroll:!0}),hh||Vt("items").then(n=>{hh=URL.createObjectURL(new Blob([n],{type:"image/avif"})),Tn&&document.querySelectorAll("#inv .cut").forEach(e=>e.style.backgroundImage=`url(${hh})`)}).catch(n=>console.warn("no product pictures",n)))}function Xs(){Tn&&(Tn=!1,Ei("#inv").hidden=!0,document.body.classList.remove("bagged"),document.activeElement?.blur?.(),Iv.close())}var tL=()=>Tn?Xs():Yc();function zv(n){return Tn?(!n.repeat&&(n.code==="Escape"||n.code==="KeyI")?Xs():/^Arrow/.test(n.code)?(Kc(/Left|Up/.test(n.code)?-1:1),n.preventDefault()):n.code==="Tab"&&(Kc(n.shiftKey?-1:1),n.preventDefault()),!0):!1}function Kc(n){let e=[...document.querySelectorAll("#inv button")],t=e.indexOf(document.activeElement);e[(t+n+e.length)%e.length]?.focus()}var Hv=()=>document.activeElement?.closest?.("#inv")&&document.activeElement.click();var At=null,St=n=>document.querySelector(n),nt=new Ld({antialias:!0,canvas:St("#c"),powerPreference:"high-performance"}),wo=Math.PI/180,Qe=new xs;Qe.fog=new Al(new Me("#c3d0da"),150,560);var _e=new Xt(72,1,.09,720);_e.rotation.order="YXZ";qe.tonemapping_pars_fragment=qe.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );","color = agxDefaultContrastApprox( color ); color = pow( max( vec3( 0. ), color ), vec3( 1.22 ) ); color = max( vec3( 0. ), mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, 1.32 ) );");nt.toneMapping=Xl;nt.toneMappingExposure=1.5;nt.shadowMap.enabled=!0;nt.shadowMap.type=Oa;nt.shadowMap.autoUpdate=!1;{let n=new Na(640,32,24),e=[],t=new Me(.13,.36,1.15),i=new Me(1.35,1.75,2.2),s=n.attributes.position;for(let a=0;a<s.count;a++){let o=i.clone().lerp(t,Math.pow(Math.max(0,s.getY(a)/640),.6));e.push(o.r,o.g,o.b)}n.setAttribute("color",new at(e,3));let r=new tt(n,new Jt({vertexColors:!0,side:cn,fog:!1,depthWrite:!1}));r.renderOrder=-1,r.frustumCulled=!1,Qe.add(r),Qe.userData.sky=r}var js=new ts(new Me(1,.93,.82),5.5);js.position.set(-18,48,52);js.target.position.set(20,4,-6);Qe.add(js,js.target);js.castShadow=!0;js.shadow.mapSize.set(4096,4096);Object.assign(js.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130});js.shadow.bias=-6e-4;js.shadow.normalBias=.04;var gh=Math.min(devicePixelRatio,2),ey=()=>{let n=innerWidth,e=innerHeight;nt.setPixelRatio(gh),nt.setSize(n,e,!1),_e.aspect=n/e,!Wi()&&!At?.busy()&&(_e.fov=n<e?84:72),_e.updateProjectionMatrix()};addEventListener("resize",ey);ey();var vo=new Gd,Cm=1.7,Ln=.28,He=new pr(new I,new I,Ln),dt=new I,ui=0,Ks=0,mn=!1,Nr=!1,ty=window.AWAY,Dr=ty?[169.9,-321.9,0,-179,4]:[21.5,-59,0,1,4];function Pm([n,e,t,i,s=0]){He.start.set(n,t+Ln+.02,-e),He.end.set(n,t+Cm-Ln+.02,-e),dt.set(0,0,0),ui=i*wo,Ks=s*wo}var In={},Ur={x:0,y:0},Jn=()=>He.start.x,En=()=>-He.start.z,gn=()=>He.start.y-Ln,BS=n=>{He.start.y+=n,He.end.y+=n},Ai=[],zS=n=>n*n*(3-2*n),Le={...iw(),err:0},xo=[],Ah=[[],[],[],[],[]],Rh=[],HS=()=>Math.abs(_e.position.x-ft)<1.25&&_e.position.z<-14.62&&_e.position.z>-17.2&&Math.abs(_e.position.y-Le.z-1.5)<1,us=()=>Math.abs(Jn()-ft)<1.25&&En()>14.62&&En()<17.2&&Math.abs(gn()-Le.z)<.6,nL=()=>Qb(Le,Jn(),En(),gn())||Vp((n,e,t)=>Qb(Le,n,e,t)),GS=()=>us()||Math.abs(Jn()-ft)>1.9||En()<11.7||En()>14.7?-1:yr.findIndex(n=>Math.abs(n-gn())<.5);function sl(n){sw(Le,n),Ax(n)}function ny(n){n.on=!n.on&&!n.lock,n.lock||Rx(Ai.indexOf(n),n.on)}function Tm(n){let e=us(),t=Le.z;if(Le.err){let s=Math.abs(Le.err)<.002?Le.err:Le.err*(1-Math.exp(-n*6));Le.z+=s,Le.err-=s}ex(Le,n,nL),e&&Le.z!==t&&BS(Le.z-t);let i=zS(Le.door);for(let s of xo)s.position.y=Le.z;for(let s of Rh)s.o.position.set(s.d[0]*i,Le.z,0),s.box=[s.b[0]+s.d[0]*i,s.b[1],Le.z,s.b[3]+s.d[0]*i,s.b[4],Le.z+2.1];Ah.forEach((s,r)=>{let a=r===Le.at&&Le.go===null?i:0;for(let o of s)o.o.position.set(o.d[0]*a,0,-o.d[1]*a),o.box=[o.b[0]+o.d[0]*a,o.b[1],o.b[2],o.b[3]+o.d[0]*a,o.b[4],o.b[5]]})}function Yv(n){let e=Jn(),t=En(),i=gn();for(let s of Ai){let r=Math.hypot(e-s.c[0],t-s.c[1]),a=Math.abs(i-s.c[2])<1.4;s.man&&s.on&&(r>5||!a)&&!Gp(s.c,5)&&(s.on=!1);let o=s.r+(s.t>0?.25:0),c=s.hold||(s.man?s.on:r<o&&a||Gp(s.c,o)),l=Math.max(0,Math.min(1,s.t+(c?1:-1)*n/(s.k==="swing"?.55:.6)));if(l===s.t)continue;s.t=l;let u=zS(l);s.k==="swing"?s.o.rotation.y=s.a*wo*u:s.o.position.set(s.d[0]*u,0,-s.d[1]*u)}}function ym(n,e=.34){let t=gn(),i=Jn(),s=En();if(t>=n[5]-.001&&t>n[5]+.03||t+Cm<=n[2])return;let r=Math.max(n[0],Math.min(i,n[3])),a=Math.max(n[1],Math.min(s,n[4])),o=i-r,c=s-a,l=Math.hypot(o,c);if(!(l>=Ln)){if(t>=n[5]-e){l<Ln*.8&&dt.y<=0&&(BS(n[5]-t),mn=!0);return}if(l>1e-5){let u=(Ln-l)/l;He.translate(new I(o*u,0,-c*u))}else{let u=[[i-n[0],-1,0],[n[3]-i,1,0],[s-n[1],0,-1],[n[4]-s,0,1]].sort((f,h)=>f[0]-h[0])[0];He.translate(new I(u[1]*(u[0]+Ln),0,-u[2]*(u[0]+Ln)))}}}function iL(){let n=Le.z,e=n+2.3;return[[ft-1.2,14.6,n-.4,ft+1.2,17.09,n+.012],[ft-1.25,14.7,n,ft-1.16,17.1,e],[ft+1.16,14.7,n,ft+1.25,17.1,e],[ft-1.2,17.04,n,ft+1.2,17.14,e],[ft-1.2,14.7,n,ft-.55,14.81,e],[ft+.55,14.7,n,ft+1.2,14.81,e]]}var RS=4.05,Sm=0,Jc=0,Zc=0,ci=null,dh=0,Jv=0,_m=0,mh={splash:0,land:0,jump:0,steps:0};function Im(){as(),Sm=.14}function VS(n,e,t,i){Tm(n),Yv(n);let s=ci!==null?.5:1,r=(i?6.2:3.1)*s,a=Math.sin(ui),o=Math.cos(ui),c=(e*o-t*a)*r,l=(-e*a-t*o)*r,u=!mn&&Jc<=0,f=1-Math.exp(-(u?2.5:12)*n);dt.x+=(c-dt.x)*f,dt.z+=(l-dt.z)*f,Jc=mn?.1:Jc-n,Sm-=n,Sm>0&&Jc>0?(dt.y=RS,Sm=Jc=0,mn=!1,mh.jump++,rb(ci!==null)):dt.y=mn?-1.5:dt.y-14*n,ci!==null&&dt.y<-1&&(dt.y+=(-1-dt.y)*(1-Math.exp(-9*n))),dt.y<0&&!mn&&(Zc=-dt.y);let h=He.start.x,d=He.start.z,p=mn;if(He.translate(new I(dt.x*n,dt.y*n,dt.z*n)),mn=!1,Math.abs(Jn()-ft)<2.2&&En()>13.8&&En()<17.6){for(let v of iL())ym(v);for(let v of Rh)ym(v.box,0);for(let v of Ah)for(let _ of v)ym(_.box,0)}for(let v of Ai)v.t<.35&&Math.abs(v.c[0]-Jn())<2.5&&Math.abs(v.c[1]-En())<2.5&&ym(v.b,0);for(let v=0;v<3;v++){let _=vo.capsuleIntersect(He);if(!_||_.depth<1e-6)break;if(_.normal.y>.45)dt.y<=.5&&(mn=!0),He.translate(new I(0,_.depth/_.normal.y,0));else{He.translate(_.normal.clone().multiplyScalar(_.depth));let y=dt.dot(_.normal);y<0&&dt.addScaledVector(_.normal,-y)}}{let v=At?.block(He.start.x,gn(),He.start.z,Ln);v&&He.translate(new I(v[0],0,v[1]))}mn&&!p&&Zc>2.2&&(_m-=Math.min(.9,Zc*.13),ci===null&&(mh.land++,ab(Math.min(1,Zc/6)))),mn&&(Zc=0);let x=gn()<.1?ta(He.start.x,He.start.z):null,g=x!==null&&gn()<x-.02?x:null,m=Math.hypot(dt.x,dt.z);if(g!==null&&ci===null){let v=Math.max(1.1,Math.max(-dt.y,Zc)+m*.25);mh.splash++,xp(He.start.x,x,He.start.z,v,dt.x,dt.z),Jd(Math.min(1,v/5))}ci=g,ci!==null?(mn&&Mb(n,He.start.x,ci,He.start.z,dt.x,dt.z)&&(mh.steps++,Zd(Math.min(1,m/2.4))),dh=mn&&Math.hypot(e,t)>.5&&Math.hypot(He.start.x-h,He.start.z-d)<r*n*.35?dh+n:0,dh>.22&&(dh=0,dt.y=RS,mn=!1,Jc=0)):dh=0,_m+=(-Jv*170-_m*20)*n,Jv+=_m*n,He.start.y<-20&&Pm(Dr)}var yo=[[],[],[],[]],iy=[],Em="",WS=-3.5,qS=n=>n<-1.2;function XS(n){return qS(n)?4:n<4.6?0:n<8?1:n<11.2?2:3}function sy(n,e,t){let i=t<-.7&&e<34;for(let c of iy)c.visible=i||t<4&&(e>19||Math.abs(n-ft)<3.2&&e>9);let s=!i&&(e<4.2&&t<4||n<-7||n>46||e>20.5||e<-3.5),r=n>19.3&&n<25.4&&e>11.4&&t>-2.6,a=XS(t),o=s||r?"all":""+a;o!==Em&&(Em=o,yo.forEach((c,l)=>{for(let u of c)u.visible=o==="all"||l===a}))}function sL(n,e,t){for(let i of Ai)i.stall&&(i.o.visible=Math.abs(t-1.6-i.c[2])<1.6&&n>19.4&&n<25.3&&e<9&&n<ft==i.c[0]<ft)}function ry(n){return qS(n)?"Parking":n<2?"Ground floor":n<4.6?"Upper deck level":n<8.3?"Floor 1":n<11.6?"Floor 2":n<15?"Floor 3":"Roof"}var Lm=document.createElement("canvas");Lm.width=128;Lm.height=64;var mo=Lm.getContext("2d"),ay=new sr(Lm);ay.colorSpace=bt;var CS="";function rL(){let n=0,e=9;yr.forEach((i,s)=>{let r=Math.abs(i-Le.z);r<e&&(e=r,n=s)});let t=(Le.go===null?"":Le.go>Le.at||yr[Le.go]>Le.z?"\u25B2 ":"\u25BC ")+(n===4?"P":n||"G");t!==CS&&(CS=t,mo.fillStyle="#0a0a0a",mo.fillRect(0,0,128,64),mo.fillStyle="#ff5a3c",mo.font="bold 46px sans-serif",mo.textAlign="center",mo.textBaseline="middle",mo.fillText(t,64,35),ay.needsUpdate=!0)}var go=null,Vv=0,PS=0,Am="",Zv={t:performance.now()},KS=()=>{if(rl?.p.k==="door")return rl.p.d;let n=null,e=1.7;for(let t of Ai)if(t.man&&Math.abs(gn()-t.c[2])<1){let i=Math.hypot(Jn()-t.c[0],En()-t.c[1])*(t.stall?1.6:1);i<e&&(e=i,n=t)}return n};function aL(){let n=us(),e=GS(),t=sm()&&rl?.p.k!=="door"?null:KS(),i=n?"":Uv(gn(),Jn(),En()),s=n||t||i?null:At?.near(He.start.x,gn(),He.start.z),r=i&&(Pr||!t)?"shop"+i:s?"car"+s.name:n?Le.used||rl?"":"cab":t?t.lock?"locked":t.on?"":"door":e>=0?"call"+(Le.at===e&&Le.go===null&&Le.door>.5?"open":Le.go===e||Le.q.includes(e)?"wait":""):"";if(r===Am)return;Am=r;let a=St("#hint");a.hidden=!r,a.textContent=r.startsWith("shop")?r.slice(4):s?(Ri?"Tap here to ":"Press E to ")+(s.r.s.legs||s.r.s.two?"ride the ":"drive the ")+s.name:r==="cab"?Ri?"Tap a button on the steel panel beside the door":"Click a button on the steel panel beside the door":r==="door"?Ri?"Tap here to open the door":"Press E or click the door to open it":r==="locked"?"This door is locked":r==="callopen"?"The elevator is here. Walk in.":r==="callwait"?"The elevator is on its way":Ri?"Tap here to call the elevator":"Press E to call the elevator"}function Dm(){if(us())return al(0,0);if(Pr)return bm();if(rl?.p.k!=="door"&&rm(0,0))return;let n=KS();if(n){ny(n);return}let e=At?.near(He.start.x,gn(),He.start.z);if(e){ZS(e);return}let t=GS();t>=0&&sl(t)}var IS={};function Mm(n){let e={x:0,y:0,run:!1},t=null;try{t=[...navigator.getGamepads?.()||[]].find(d=>d&&d.connected&&d.axes.length>=2)}catch{}if(!t)return e;let i=d=>{let p=Math.abs(d||0);return p<.16?0:Math.sign(d)*(p-.16)/.84},s=d=>!!t.buttons[d]?.pressed,r=d=>{let p=s(d),x=p&&!IS[d];return IS[d]=p,x};if(e.x=i(t.axes[0]),e.y=-i(t.axes[1]),li())return[0,9].map(r).some(Boolean)&&Fr(),e;if(Wi()){let[d,p]=[0,1].map(r);return vv(d,p),e}if(At?.busy()&&!li()){let d=M=>t.buttons[M]?.value??0,[p,x,g,m,v,_]=[0,1,2,3,9,10].map(r),y=i(t.axes[2]),w=i(t.axes[3]);return(y||w)&&At.look(y*n*3,w*n*2),v&&ba(),{...e,x:i(t.axes[0]),go:d(7),stop:d(6),hand:s(0)||s(5),full:s(2)||s(4),leave:m,cam:r(12)||r(11),reset:r(13),horn:_||x,cross:p,square:g}}if(Tn){let d=[0,1,3,12,13,14,15].map(r);return d[1]||d[2]?Xs():d[0]?Hv():d[3]||d[5]?Kc(-1):(d[4]||d[6])&&Kc(1),{x:0,y:0,run:!1}}let a=i(t.axes[2]),o=i(t.axes[3]);(a||o)&&$v(a*Math.abs(a)*n*2.9,o*Math.abs(o)*n*2.1,1),e.run=s(6)||s(7)||s(10);let c=r(0),l=r(1),u=r(2),f=r(3),h=r(9);if(!St("#in").hidden)(c||h)&&Fr();else{if(h)return ba(),e;if(c&&Im(),f)return Yc(),e;(l||u)&&(al(0,0)||Dm())}return(e.x||e.y)&&Fr(),e}var Wv=(n,e)=>{if(Sr()){let t=Math.min(20,n)-e+(Le.debt??0);for(Le.debt=0;t>0;t-=.05)Tm(Math.min(t,.05))}};function LS(n){if(n<.5&&(Vv+=n,++PS===50)){if(Vv/50>.036&&(gh>.7||tl.refl)){let e=document.body.classList;tl.refl?tl.refl=!1:e.contains("plain")?(gh=Math.max(.65,gh*.82),ey()):e.add("plain")}Vv=0,PS=0}}var jS=0;function YS(n){requestAnimationFrame(YS);let e=n??performance.now(),t=Math.max(0,e-Zv.t)/1e3,i=jS=Math.min(.1,t);if(Zv.t=e,!!Nr){if(dv()||kL(i),li()&&!Sr()){Mm(i),Oc(i),($c||th())&&($c=!1,wh());return}if(Wi()){Mm(i),Tm(i),Wv(t,i),Yv(i),Oc(i);let s=pv(),r=Bv();r&&fh(i),At?.idle(i),(xv(i)||$c||r)&&($c=!1,_e.updateMatrixWorld(),vm(),Mh()),_u(i,{cam:_e,L:Le,zone:$t,pos:s,ground:!0,cab:!1,wet:!1,gust:Ic(_e.position.x,_e.position.z)});return}if(At?.busy()){if(window.T.pause)return;let s=Mm(i);Tm(i),Wv(t,i),Yv(i),At.tick(i,li()?{hand:!0}:s),fh(i),At.busy()&&JS(),Oc(i),Mh(),_u(i,{cam:_e,L:Le,zone:$t,pos:window.T.pos(),ground:!1,cab:!1,wet:!1,gust:Ic(_e.position.x,_e.position.z)}),LS(t),ga&&FS(t);return}if(At?.idle(i),!window.T.pause){let s=Mm(i),r=(In.KeyD||In.ArrowRight?1:0)-(In.KeyA||In.ArrowLeft?1:0)+Ur.x+s.x,a=(In.KeyW||In.ArrowUp?1:0)-(In.KeyS||In.ArrowDown?1:0)+Ur.y+s.y;(li()||Tn)&&(r=a=0);let o=Math.hypot(r,a);o>.2&&as(),Qx(i),o>1&&(r/=o,a/=o);let c=Math.max(1,Math.ceil(i/.012));for(let l=0;l<c;l++)VS(i/c,...ev(i/c)??[r,a,In.ShiftLeft||In.ShiftRight||s.run]);Wv(t,i),gv(!li()&&mn&&ci===null&&!us()&&!Tn),fh(i),TL(),aL(),_u(i,{cam:_e,L:Le,zone:$t,pos:window.T.pos(),ground:mn,cab:us(),wet:ci!==null,gust:Ic(_e.position.x,_e.position.z)}),Oc(i),LS(t),ga&&FS(t)}wh()}}function JS(){cy.value=At.view===2?1.5:5.4;let[n,e,t]=At.where();He.start.set(n,t+Ln+.02,-e),He.end.set(n,t+Cm-Ln+.02,-e),dt.set(0,0,0),ui=At.yaw(),Ks=0,mn=!0,ci=null}function ZS(n){if(xm())return po(`Finish your ${Yn[xm()].name} first`);if(At.enter(n)){Ch(),St("#hint").hidden=!0,Am="-";for(let e of hy)e.visible=!1}}function oL([n,e,t],i){cy.value=0,Pm([n,-t,e,i/wo,-6]),_e.fov=innerWidth<innerHeight?84:72,_e.updateProjectionMatrix(),go=null,Am="-",mn=!0,Ch()}var cL=(n,e)=>[...Ai.filter(t=>t.t<.6&&Math.abs(t.c[0]-n)<6&&Math.abs(t.c[1]+e)<6).map(t=>[t.b[0],-t.b[4],t.b[2],t.b[3],-t.b[1],t.b[5]]),...Math.abs(n-ft)<6&&e<-9&&e>-20?[[ft-1.2,-14.8,-4,ft+1.2,-14.45,16]]:[]];async function lL(){let[n,e]=await Promise.all([Vt("drive"),Vt("rides").then(mr)]),t=URL.createObjectURL(new Blob([n],{type:"text/javascript"})),i=await import(t).finally(()=>URL.revokeObjectURL(t)),s=[];Qe.traverse(c=>{let l=/(o_soil|o_hearth|o_turf|lawn|o_gravel)/.exec(c.material?.name||""),u=/^0_Yard/.test(c.name);(l||u)&&c.isMesh&&!c.isInstancedMesh&&s.push([c,l?{o_soil:1,o_hearth:1,o_gravel:3}[l[1]]??2:0,u])}),s.sort((c,l)=>c[2]-l[2]||c[1]-l[1]);let r=(c,l,u,f,h,d)=>{let p=new pr(new I(c,l+Ln+.06,u),new I(c,l+Cm-Ln,u),Ln),x=vo.capsuleIntersect(p);return(!x||x.depth<.03||x.normal.y>.7)&&!vo.blocked(new I(f,h+1,d),new I(c,l+1,u))},a=new ct,o=await i.open({net:wx,X:{BufferAttribute:rt,BufferGeometry:mt,CanvasTexture:sr,Color:Me,Group:ct,Matrix4:Ie,Mesh:tt,MeshBasicMaterial:Jt,MeshStandardMaterial:Pn,PlaneGeometry:Zn,Points:ws,Quaternion:nn,ShaderMaterial:Ct,Vector2:ve,Vector3:I,SRGBColorSpace:bt,AdditiveBlending:Wl},bytes:e,clip:c=>Vt("audio/"+c),sound:Cc,sc:a,cam:_e,R:nt,solid:vo,soft:s,keys:In,mv:Ur,free:r,out:oL,floor:WS,water:ta,boxes:cL,zone:()=>$t,deep:()=>!!iy[0]?.visible,calm_:matchMedia("(prefers-reduced-motion: reduce)").matches,told:(c,l)=>bh(c,l,c+l.vehicle),splash:(c,l,u,f,h)=>{let d=ta(c,l);d!==null&&(xp(c,d,l,u,f,h),Jd(Math.min(1,u/6)))}});await py(),await ol(a),Qe.add(a),At=o,Fm(["park"])}var{watch:Nm,watchError:yh}=window,DS=new Set,bh=(n,e,t=n)=>{DS.has(t)||(DS.add(t),Nm(n,e))},wm=0,NS=0,uL=()=>{try{let n=nt.getContext(),e=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"unknown"}};function FS(n){if(Le.go!==null&&us())bh("elevator_ridden");else{let t=ry(gn());bh("level_reached",{level:t},t)}ci!==null&&bh("pool_entered"),n<.5&&wm<30&&(wm+=n,NS++,wm>=30&&Nm("frame_rate",{fps:Math.round(NS/wm),sharpness:gh,reflections:tl.refl}))}nt.domElement.addEventListener("webglcontextlost",()=>Nm("graphics_lost"));var tl={refl:!0},rl=null,oy=[["cab",22.35,15.7,1.5,(n,e,t)=>HS()],["park",21,8.6,-1.8,(n,e,t)=>t<-.35&&e<20.6],["tunnel",16,27,-1.8,(n,e,t)=>t<-.2&&e>=20.6&&e<33],["out",28.6,-34,2.6,(n,e,t)=>e<4.2&&t<4.6||n<-7||n>46||e>20.6],["hall",21.5,8.9,1.9,(n,e,t)=>t<4.6&&n>14.7&&n<30.2&&e<11.2],["lobby",22.3,12.6,1.5,(n,e,t)=>t<4.6&&n>19.4&&n<25.3],["cantine",4,9.6,1.9,(n,e,t)=>t<4.6&&n<=14.7&&!(t>2.4&&e>12.7)],["deck",0,16.2,4.4,(n,e,t)=>t<4.6&&n<=14.7],["nurse",38,8.5,1.9,(n,e,t)=>t<4.6],...[5.3,8.55,11.8].flatMap((n,e)=>[["w"+e,20.4,1.4,n+1.7,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<4.5],["l"+e,22.35,7.6,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3&&i<12],["s"+e,22.35,13.2,n+1.6,(t,i,s)=>s<n+2.4&&t>19.4&&t<25.3],["a"+e,e<2?9:8,e<2?5.6:14.6,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5&&!(e===2&&i<12.4)],["c"+e,9,8.8,n+1.7,(t,i,s)=>s<n+2.4&&t<=19.5],["b"+e,35.5,e<2?10.6:12.4,n+1.7,(t,i,s)=>s<n+2.4]]),["s3",22.35,13.2,16.6,(n,e,t)=>n>19.4&&n<25.3&&e>11.85&&t<17.8],["roof",22,-20,20,()=>!0]],ma={},$S=new vc(nt),$t="",qv=1.5,hL={park:1.35,tunnel:1.25,out:.85,b2:.85,s3:1.3},_o=new Ua("#fff","#bdb6aa",1.3);_o.visible=!1;Qe.add(_o);function QS(n){let e=n[0],t=Qe.fog,i=t.near,s=t.far,r=Qe.environment,a=Qe.userData.sky.material.color,o=e==="out"||e==="roof";t.near=1e7,t.far=2e7,Qe.environment=null,_o.visible=!0,_o.intensity=o?0:e[0]==="w"?2.3:1.3,o&&a.setRGB(1,.82,.63),ls&&(ls.visible=!1),zn.on.value=0,yo.forEach((c,l)=>{for(let u of c)u.visible=o||l===XS(n[3]-1.6)}),_h(nt.shadowMap.needsUpdate?"all":"far"),ma[e]=$S.fromScene(Qe,0,.1,800,{size:256,position:new I(n[1],n[3]+(e==="cab"?Le.z:0),-n[2])}).texture,_o.visible=!1,a.set("#fff"),t.near=i,t.far=s,Qe.environment=r,Em="x"}function fL(){let n=_e.position.x,e=-_e.position.z,t=_e.position.y,i=oy.find(r=>r[4](n,e,t)),s=hL[i[0]]??(i[0]==="roof"?.85:/^s\d/.test(i[0])?2.5:1.5);qv+=(s-qv)*(T.pause?1:.05),nt.toneMappingExposure=qv,i[0]!==$t&&($t=i[0],ma[$t]||QS(i),js.intensity=$t==="out"||$t==="roof"||$t==="tunnel"?8:5.5,Qe.environment=ma[$t])}var zn={on:{value:0},tex:{value:null},mat:{value:new Ie},y:{value:0}},bo=new Bt(512,512,{type:vn,generateMipmaps:!0,minFilter:Bi});zn.tex.value=bo.texture;var eT=new _s(new Uint8Array([0,0,0,255]),1,1);eT.needsUpdate=!0;var rn=new Xt,ph=new Cn,Lr=new Ge,US=new Ge,CU=new I,dL=[WS,0,2.75,5.3,8.55,11.8],Xv=null,pL=()=>Xv?.n===yo.flat().length?Xv.A:(Xv={A:[...yo.flat(),...Ai.map(n=>n.o),...Ah.flat().map(n=>n.o),...Rh.map(n=>n.o),...xo],n:yo.flat().length}).A,tT=[];function mL(){zn.on.value=0;let n=$t==="out"||$t==="roof";if(!tl.refl||$t[0]==="s"||!Nr)return;let e=-9;if(n){nT(_e);let l=1e9;for(let u of tT){let f=u.b.distanceToPoint(_e.position);f<l&&_e.position.y>u.y+.1&&ly.intersectsBox(u.b)&&(l=f,e=u.y-.004)}if(l===1e9)return}else for(let l of dL)_e.position.y>l+.4&&(e=l);if(e<-8)return;let t=Math.min(1024,nt.domElement.width>>1),i=Math.min(1024,nt.domElement.height>>1);(bo.width!==t||bo.height!==i)&&bo.setSize(t,i),e+=.004,rn.copy(_e),rn.matrixAutoUpdate=!1;let s=new Ie().set(1,0,0,0,0,-1,0,2*e,0,0,1,0,0,0,0,1);_e.updateMatrixWorld();let r=new Ie().makeScale(1,-1,1);rn.matrixWorld.multiplyMatrices(s,_e.matrixWorld).multiply(r),rn.matrixWorldInverse.copy(rn.matrixWorld).invert(),rn.matrixWorld.decompose(rn.position,rn.quaternion,rn.scale),rn.matrix.copy(rn.matrixWorld),rn.matrixWorldAutoUpdate=!1,rn.projectionMatrix.copy(_e.projectionMatrix),zn.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(_e.projectionMatrix).multiply(new Ie().copy(rn.matrixWorldInverse)),zn.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(_e.projectionMatrix).multiply(rn.matrixWorldInverse),ph.setComponents(0,1,0,-e).applyMatrix4(rn.matrixWorldInverse),Lr.set(ph.normal.x,ph.normal.y,ph.normal.z,ph.constant);let a=rn.projectionMatrix.elements;US.set((Math.sign(Lr.x)+a[8])/a[0],(Math.sign(Lr.y)+a[9])/a[5],-1,(1+a[10])/a[14]),Lr.multiplyScalar(2/Lr.dot(US)),a[2]=Lr.x,a[6]=Lr.y,a[10]=Lr.z+1-.003,a[14]=Lr.w,rn.projectionMatrixInverse.copy(rn.projectionMatrix).invert();let o=ls&&ls.visible;ls&&(ls.visible=!1),zn.tex.value=eT;let c=n?pL().filter(l=>l.visible):[];for(let l of c)l.visible=!1;_h("mirror"),nt.setRenderTarget(bo),nt.clear(),nt.render(Qe,rn),nt.setRenderTarget(null);for(let l of c)l.visible=!0;zn.tex.value=bo.texture,ls&&(ls.visible=o),zn.y.value=e,zn.on.value=1}Tb(nt,Qe,_e);yb(zn);var gL=n=>{n.roughness=1,n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=.08; reflectedLight.directSpecular*=.2; reflectedLight.indirectDiffuse*=vec3(1.75,1.55,1.3);`)},n.customProgramCacheKey=()=>"matte"},cy={value:0};function bL(n){n.onBeforeCompile=e=>{e.uniforms.uNear=cy,e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",qe.normal_fragment_begin.replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
   {vec3 L=directionalLights[0].direction; float b=pow(clamp(dot(-geometryViewDir,L)*.5+.5,0.,1.),3.); float sh=clamp(length(reflectedLight.directDiffuse)*2.,.35,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*directionalLights[0].color*(.03+.13*b)*sh*vColorK; reflectedLight.directDiffuse*=.5; reflectedLight.indirectDiffuse*=vec3(1.3,1.25,1.05); reflectedLight.indirectSpecular*=.06*vColorK; reflectedLight.directSpecular*=.12; }
   #endif`).replace("void main() {",`uniform float uNear;
void main() {
 if(uNear>0.&&length(vViewPosition)<uNear*(.7+.3*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.0058))))))discard;
 float vColorK=1.;
 #ifdef USE_COLOR
 vColorK=vColor.r;
 #endif
`)},n.customProgramCacheKey=()=>"leaf"}var xL=qe.lights_fragment_begin.replace("NUM_DIR_LIGHTS > 0","0 > 0").replace("NUM_HEMI_LIGHTS > 0","0 > 0").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"").replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_HEMI_LIGHTS[\s\S]*?#pragma unroll_loop_end/,"");function vL(n,e,t,i){return n=n.clone(),n.lightMap=e,n.lightMapIntensity=t*Math.PI,n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`);let r=qe.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","");r+=`
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance*=smoothstep(0.,.55,dot(lightMapTexel.rgb,vec3(.33))*lightMapIntensity);
  ${i?`if(uOn>.5&&abs(vW.y-uY)<.03){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w+(normal.xy-nonPerturbedNormal.xy)*.05; float d=length(vW-cameraPosition), l=1.2+${i.toFixed(2)}*3.; vec3 c=textureLod(uR,u,l).rgb*.4; float e=.0035*(1.+${i.toFixed(2)}*6.); c+=.15*(textureLod(uR,u+vec2(e,0.),l).rgb+textureLod(uR,u-vec2(e,0.),l).rgb+textureLod(uR,u+vec2(0.,e*1.6),l).rgb+textureLod(uR,u-vec2(0.,e*1.6),l).rgb); radiance=min(c,vec3(6.));}`:""}
#endif`,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uOn,uY; uniform mat4 uM; uniform sampler2D uR;`).replace("#include <lights_fragment_begin>",xL).replace("#include <lights_fragment_maps>",r),s.uniforms.uOn=zn.on,s.uniforms.uY=zn.y,s.uniforms.uM=zn.mat,s.uniforms.uR=zn.tex},n.customProgramCacheKey=()=>"b"+(i||0),n}var yL={p_floor:.34,floor:.25,floorB:.3,tile:.45,terrazzo:.22,tealfl:.25,yline:.25,navyline:.25,yellow:0,black:0},_L={palm:[4.5,48,24,6],tree:[2,34,40,2.4],o_tree:[3.6,42,34,6],o_weep:[3.6,42,20,6],hbush:[.4,16,120,1.4],hrose:[.3,16,80,1.2],hgrass:[.4,14,120,1.4]},Rm=[],ly=new Ms,ML=new Ie,Kv=new Ht,wL=.7,SL=13,nT=n=>ly.setFromProjectionMatrix(ML.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse.copy(n.matrixWorld).invert()));function _h(n,e=_e){nT(e);let t=e.position,i=n==="mirror",s=e.isPerspectiveCamera?nt.domElement.height*e.projectionMatrix.elements[5]/(i?4:2):1e6;i&&(n=!1);for(let r of Rm){let a=r.now;a[0]=a[1]=a[2]=0;for(let o=0;o<r.m.length;o++){if(!r.on[o].visible)continue;let c=r.p[o],l;if(n)l=n==="far"&&r.tier[2]?2:r.tier[1]?1:0;else{if(Kv.center.set(c[0],c[1],c[2]),Kv.radius=c[3],!ly.intersectsSphere(Kv))continue;let f=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),h=c[3]*s/Math.max(f,.01);if(c[4]&&h<wL)continue;l=r.tier[2]&&h<SL?2:r.tier[1]&&(i||f>=r.d||a[0]>=r.cap)?1:0}let u=r.want[l];u[a[l]]!==o&&(u[a[l]]=o,r.dirty[l]=Math.min(r.dirty[l],a[l])),a[l]++}for(let o=0;o<3;o++){let c=r.tier[o];if(!c)continue;let l=r.dirty[o],u=a[o];for(let f of c)f.visible=u>0,f.count=u;if(l<u){for(let f of c)for(let[h,d,p]of[[f.instanceMatrix,r.m,16],[f.instanceColor,r.c,3]])if(h){for(let x=l;x<u;x++)d[r.want[o][x]].toArray(h.array,x*p);h.addUpdateRange(l*p,(u-l)*p),h.needsUpdate=!0}}r.dirty[o]=1e9}}}var ls=null;function Mh(){if(th())return rv(nt,jS);_e.updateMatrixWorld(),Qe.userData.sky.position.copy(_e.position),sL(_e.position.x,-_e.position.z,_e.position.y),Nr&&fL(),sy(_e.position.x,-_e.position.z,_e.position.y-1.6),Nr&&(Ib(),Ab(performance.now()/1e3,He.start.x,gn(),He.start.z),ls&&(ls.visible=Math.abs(_e.position.x-ft)<4&&_e.position.z>-17.1&&_e.position.z<-9&&Math.abs(_e.position.y-Le.z-1.6)<1.4&&Le.door>0||HS()),mL(),_h()),rL(),nt.render(Qe,_e),Nr&&(Lb(Jn(),En(),gn(),ui),Hb(Jn(),En(),ui))}function wh(){let n=He.end.y+Ln-.1;go=go===null||Math.abs(go-n)>.6||Le.go!==null&&us()?n:go+(n-go)*.35,_e.position.set(He.start.x,go+Math.max(-.22,Math.min(.05,Jv)),He.start.z),_e.rotation.set(Ks,ui,0),_e.updateMatrixWorld(),vm(),Mh()}var ga=!1,$c=!1,xh=!1,li=()=>ga&&!St("#in").hidden,Fr=()=>{Nr&&!St("#in").hidden&&(St("#in").hidden=!0,bh("walk_started",{touch:Ri}),ga||nm(),ga=!0,zx(),document.body.classList.add("walking"),document.activeElement?.blur?.(),Mu(!1),Dx())},Ch=()=>{as(),Gi(!1);for(let n in In)In[n]=!1;for(let n in So)delete So[n];Th=null,Ur.x=Ur.y=0,fy.style.transform="",dt.set(0,0,0)},ba=()=>{!ga||li()||Wi()||(Xs(),Ch(),document.body.classList.remove("walking"),Hx(),St("#in").hidden=!1,St("#go").focus({preventScroll:!0}),Mu(!Sr()),document.pointerLockElement&&document.exitPointerLock())};addEventListener("resize",()=>$c=!0);var $v=(n,e,t)=>{if(At?.busy())return At.look(n*t,e*t);Zx(),ui-=n*t,Ks=Math.max(-1.45,Math.min(1.45,Ks-e*t))};addEventListener("keydown",n=>{if(zv(n))return;if(n.target.tagName==="INPUT"){n.key==="Enter"?St("#go").click():n.key==="Escape"&&(St("#in").hidden&&Gi(),n.target.blur());return}if(n.code==="Space"&&n.target.tagName==="BUTTON"&&!St("#in").hidden||(In[n.code]=!0,/Arrow|Space/.test(n.code)&&n.preventDefault(),n.repeat||!Nr))return;if(n.code==="Escape"){Kp()||ba();return}if(!li()&&At?.busy()&&At.key(n.code)||li()&&/^(KeyE|KeyG|KeyP|Digit|Numpad)/.test(n.code))return;n.code==="Space"&&(St("#in").hidden?Im():vh()),!St("#in").hidden&&/^(Key[WASD]|Arrow)/.test(n.code)&&vh(),n.code==="KeyE"&&Dm(),n.code==="KeyI"&&Yc(),n.code==="KeyC"&&!n.ctrlKey&&!n.metaKey&&!Wi()&&document.body.classList.contains("online")&&(th()?vh():(ba(),Hs("look")));let e=/^(?:Digit|Numpad)([0-3])$/.exec(n.code);e&&us()&&(Le.used=!0,sl(+e[1])),/^Key[GP]$/.test(n.code)&&us()&&(Le.used=!0,sl(n.code==="KeyP"?4:0))});addEventListener("keyup",n=>In[n.code]=!1);addEventListener("blur",()=>{for(let n in In)In[n]=!1});var hi=nt.domElement,So={},Ri=matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",Ri);var nl=new ka,il=[];function uy(n,e){nl.setFromCamera(new ve(n,e),_e),nl.far=2.6;let t=nl.intersectObjects(il.map(r=>r.o),!0)[0];if(!t)return null;let i=null,s=t.object;for(;s&&!i;)i=il.find(r=>r.o===s),s=s.parent;return{p:i,f:i.k==="panel"?sT[Math.max(0,Math.min(4,Math.floor((Le.z+1.86-t.point.y)/.216)))]:0}}var iT=(n,e)=>(nl.setFromCamera(new ve(n,e),_e),Nv(nl.ray.origin,nl.ray.direction,gn())),sT=[3,2,1,0,4];function al(n,e){if(At?.busy())return!1;let t=uy(n,e);return t?(t.p.k==="call"?sl(t.p.fl):t.p.k==="door"?ny(t.p.d):(Le.used=!0,sl(t.f)),!0):bm(iT(n,e))||rm(n,e)}var hy=[];function TL(){let n=Ri?null:uy(document.pointerLockElement===hi?0:Qc[0],document.pointerLockElement===hi?0:Qc[1]);rl=n;let e=Ri||document.pointerLockElement===hi||!rT;Fv(n||Tn?null:iT(e?0:Qc[0],e?0:Qc[1])),St("#x").classList.toggle("on",!!n||!!Pr||sm()),hy.forEach((t,i)=>{let s=Le.go===i||Le.q.includes(i)||Le.at===i&&Le.go===null&&Le.door>.05,r=n&&n.p.k==="panel"&&n.f===i;t.visible=s||r,t.material.color.set(s?"#ffb020":"#ffffff"),t.position.y=Le.z+1.86-.108-.216*sT.indexOf(i)})}var Qc=[0,0],rT=!1;hi.addEventListener("pointerdown",n=>{if(!(Wi()||qu()||Kp())){if(Fr(),n.pointerType!=="mouse")try{hi.setPointerCapture(n.pointerId)}catch{}So[n.pointerId]=[n.clientX,n.clientY,n.clientX,n.clientY],n.pointerType==="mouse"&&(document.pointerLockElement===hi?al(0,0):al(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2)||Ph())}});hi.addEventListener("pointermove",n=>{if(rT=n.pointerType==="mouse",Qc[0]=n.clientX/innerWidth*2-1,Qc[1]=1-n.clientY/innerHeight*2,Wi())return;if(document.pointerLockElement===hi)return xh&&$v(n.movementX,n.movementY,.0022);let e=So[n.pointerId];e&&($v(n.clientX-e[0],n.clientY-e[1],.0045),e[0]=n.clientX,e[1]=n.clientY)});hi.addEventListener("pointerup",n=>{let e=So[n.pointerId];e&&n.pointerType!=="mouse"&&Math.hypot(n.clientX-e[2],n.clientY-e[3])<8&&al(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),delete So[n.pointerId]});hi.addEventListener("pointercancel",n=>delete So[n.pointerId]);var Sh=St("#st"),fy=St("#nb"),Th=null,aT=n=>{let e=Sh.getBoundingClientRect(),t=(n.clientX-e.left-e.width/2)/(e.width/2),i=(n.clientY-e.top-e.height/2)/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),Ur.x=t,Ur.y=-i,fy.style.transform=`translate(${t*32}px,${i*32}px)`};Sh.addEventListener("pointerdown",n=>{Fr(),Th=n.pointerId,Sh.setPointerCapture(Th),aT(n)});Sh.addEventListener("pointermove",n=>{n.pointerId===Th&&aT(n)});for(let n of["pointerup","pointercancel"])Sh.addEventListener(n,()=>{Th=null,Ur.x=Ur.y=0,fy.style.transform=""});St("#hint").onclick=Dm;var EL={open(){return!Nr||Wi()||At?.busy()?!1:(Fr(),Ch(),xh=!1,document.pointerLockElement&&document.exitPointerLock(),!0)},close(){dy&&Ph()}},Eh=St("#jump");Eh.addEventListener("pointerdown",n=>{n.preventDefault(),Fr(),Im(),Eh.classList.add("on")});for(let n of["pointerup","pointercancel","pointerleave"])Eh.addEventListener(n,()=>Eh.classList.remove("on"));Eh.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===hi;if(n&&!cT()){Mo=++uT,xh=!0,document.exitPointerLock();return}if(!n){let e=Mo;Mo=0,xh&&!e&&ba()}xh=n,n&&(dy=!0)});var dy=!1,oT=0,cT=()=>ga&&!li()&&!Wi()&&!Ox()&&!Tn,lT=()=>{if(cT()&&document.pointerLockElement!==hi)try{let n=Mo;hi.requestPointerLock()?.then?.(()=>{Mo===n&&(Mo=0)},()=>{})}catch{}},Ph=()=>{Ri||(oT=6,lT())},vh=()=>{Fr(),Ph()};document.addEventListener("pointerlockerror",()=>{oT-- >0&&setTimeout(lT,300)});St("#go").onclick=()=>{qu()||vh()};St("#pause").onclick=ba;var Mo=0,uT=0;Gx({walking:()=>ga&&!li()&&!Wi()&&!Tn,free:()=>{let n=document.pointerLockElement===hi;return n&&(Mo=++uT,document.exitPointerLock()),n},lock:Ph,rest:ba,shows:n=>{ov(n==="look"),$c=!0}});cv(()=>Hs("look"));var el=window.LOAD,py=()=>new Promise(n=>{let e=0,t=()=>{e++||n()};requestAnimationFrame(()=>setTimeout(t,0)),setTimeout(t,60)}),da=async(n,e)=>{el.set(n,e),await py()},AL=n=>{el.fail("The campus did not load. Reload the page, or update your browser."),yh(n),console.error(n)},my=n=>new Fd().setMeshoptDecoder(XM).parseAsync(n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),""),Xi=(n,e)=>n.traverse(t=>t.isMesh&&e(t)),RL=Math.min(8,nt.capabilities.getMaxAnisotropy()),kS=new Set;function gy(n){n.traverse(e=>{if(!e.isMesh||kS.has(e.material))return;let t=e.material,i=t.userData.pic;if(kS.add(t),i&&(i.map&&(t.map=Va(i.map),t.map.anisotropy=RL),i.emissive&&(t.emissiveMap=Va(i.emissive)),i.normal)){t.normalMap=Va(i.normal,!0);let s=i.bump??1;t.normalScale.set(s,-s)}t.transparent&&(t.depthWrite=!1,t.map&&(t.polygonOffset=!0,t.polygonOffsetFactor=-2)),t.side=t.transparent?gt:Qn,/^(img|leaf)/.test(t.name)&&(t.side=gt),/^(steelD|tealfl|yline|navyline|lgrey|black|lblue|sofab|teal|grey|p_(line|yel|teal|dark))$/.test(t.name)&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-4),t.name==="lamp"&&(t.emissiveIntensity=5),t.name==="frost"&&(t.opacity=.2,t.roughness=.12),t.name==="lawn"&&t.color.set("#b9ad8c"),t.name==="glow"&&(t.emissiveIntensity=2.2),t.name.startsWith("img:imac")&&(t.emissiveIntensity=.75),/^(leaf|img:yleaf)/.test(t.name)&&(t.side=gt),/^img:o_win/.test(t.name)&&(t.roughness=.14),/^(img:o_(bark|palm):|bark$|o_(boot|core|white|cream|cream2|sand)$)/.test(t.name)&&gL(t),/^img:(foli|fan|fandry|o_frond|o_leaf|o_shade|o_weep):/.test(t.name)&&(bL(t),t.transparent=!1,t.depthWrite=!0,t.alphaTest=.38,t.alphaToCoverage=!0,t.side=gt,t.roughness=.75),/^img:spray/.test(t.name)&&(t.side=gt,t.depthWrite=!1,t.emissive.set("#fff"),t.emissiveIntensity=.35)})}var jv=new Map;function hT(n,e){let t=n.userData.atlas;t&&e[t]&&Xi(n,i=>{if(!i.geometry.attributes.uv1)return;let s=i.material.name,r=t+s;jv.has(r)||jv.set(r,vL(i.material,Va("light:"+t),e[t],yL[s])),i.material=jv.get(r)})}function fT(n,e,t){Xi(e,s=>{let r=s.material.transparent;s.castShadow=!r,s.receiveShadow=!r});let i=/^(\d)_(\w+)\|/.exec(n);i&&i[2]==="Stuff"&&yo[+i[1]].push(e),/^5_/.test(n)&&iy.push(e),(/\|(o_)?water$/.test(n)||/^(o_)?water$/.test(e.material?.name))&&Xi(e,s=>{s.material=/o_water/.test(n+s.material.name)?pp:dp;let r=new Kt().setFromObject(s);tT.push({b:r,y:r.max.y}),_b(s,r.max.y)}),hT(e,t)}async function CL(n){let[e]=await Promise.all([Vt("park").then(mr).then(my),...n.park.map(async t=>K0(t,await Vt(t)))]);gy(e.scene);for(let t of e.scene.children)fT(t.name,t,n.light);e.scene.updateMatrixWorld(!0),by(e.scene),await ol(e.scene),Qe.add(e.scene),sy(_e.position.x,-_e.position.z,_e.position.y-1.6),Fm(["park","tunnel"])}async function PL(){if(window.FILES&&location.protocol==="file:")return el.fail("This page needs a server. Run npx wrangler dev and open the address it prints.");let n=await Vt("core",u=>el.set(.6*u,"Bringing in the campus"));await da(.62,"Opening the model");let e=await mr(n),t=new DataView(e.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=([u,f])=>e.subarray(4+t+u,4+t+u+f),r=i.data;$M(i.files),await da(.69,"Reading the walls and rooms");let[a]=await Promise.all([my(s(i.shell)),...Object.entries(i.small).map(([u,f])=>K0(u,s(f)))]);await da(.79,"Raising the building");let o={};for(let u of a.scene.children)o[u.name]=u;gy(a.scene);let c=o.COLLIDER;c.removeFromParent();let l=new ct;l.add(c),vo.fromGraphNode(l),await da(.84,"Letting the daylight in");for(let u in o){let f=o[u];if(u!=="COLLIDER"){if(u.startsWith("T|")){f.removeFromParent();continue}fT(u,f,i.light)}}for(let u of r.dyn){let f=o[u.n];if(!f)continue;let h={...u,o:f,t:0};if(Xi(f,d=>{d.castShadow=!1}),u.k==="cab")xo.push(f);else if(u.k==="cabpanel")xo.push(f),il.push({o:f,k:"panel"});else if(u.k==="mirror"){f.visible=!1;let d=new pu(new Zn(2.2,1.22),{textureWidth:1024,textureHeight:568,clipBias:.003,color:15331054});{let x=d.getReflectionCamera(_e).layers;x.enable(Hu),x.enable(Nc)}d.position.set(ft,1.61,-17.035);let p=new ct;p.add(d),Qe.add(p),ls=d,xo.push(p)}else u.k==="cabind"||u.k==="ind"?(u.k==="cabind"&&xo.push(f),Xi(f,d=>{d.material=new Jt({map:ay,side:gt,toneMapped:!1});let p=d.geometry.attributes.uv;for(let x=0;x<p.count;x++)p.setY(x,1-p.getY(x))})):u.k==="cabdoor"?Rh.push(h):u.k==="call"?il.push({o:f,k:"call",fl:u.fl}):u.g?Ah[+u.g.slice(4)].push(h):(Ai.push(h),u.man&&il.push({o:f,k:"door",d:h}))}for(let[u,f,h]of[["tree",2.3,1.35],["palm",6.3,1.7],["o_tree",4.4,2.9],["o_weep",4.2,2.8],["o_orch",1.8,1.3],["o_shrub",.1,.75],["o_hedge",.3,.9],["o_bush",.2,.85],["o_bushf",.2,.8],["o_bushg",.5,1.05],["o_thuja",.4,.5]].flatMap(d=>[d,[d[0]+"~lo",d[1],d[2]]]).filter(d=>o["T|"+d[0]]))Xi(o["T|"+u],d=>{if(!/^img:(o_|fan)/.test(d.material.name))return;let p=d.geometry,x=p.attributes.position,g=new Float32Array(x.count*3),m=new Float32Array(x.count*3),v=new I;for(let _=0;_<x.count;_++){v.fromBufferAttribute(x,_),v.y-=f;let y=v.length();if(v.normalize(),u.startsWith("palm")&&v.set(v.x*.6,Math.max(v.y,0)+.5,v.z*.6).normalize(),!u.startsWith("palm")){let M=p.attributes.normal,b=M.getX(_)*v.x+M.getY(_)*v.y+M.getZ(_)*v.z<0?-.55:.55;v.set(v.x+M.getX(_)*b,v.y+M.getY(_)*b+.3,v.z+M.getZ(_)*b).normalize()}g.set([v.x,v.y,v.z],_*3);let w=u.startsWith("palm")?.45+.55*Math.min(1,y/1.7):(.42+.58*Math.min(1,Math.max(0,(y/h-.35)/.6)))*(.8+.2*v.y);m.set([w,w,w],_*3)}p.setAttribute("normal",new rt(g,3)),p.setAttribute("color",new rt(m,3)),d.material.vertexColors=!0});for(let u of wb)for(let f of[u,u+"~lo"])Xi(o["T|"+f]??new ct,h=>Sb(h,f));await da(.89,"Planting the trees"),Qe.add(dT(o,r.inst)),ub(r,Ai,St("#snd")),Av(St("#wallet")),Lv({sc:Qe,cam:_e,touch:Ri,inst:r.inst,hooks:EL});for(let u=0;u<5;u++){let f=new tt(new Nl(.073,.084,40),new Jt({color:"#ffb020",side:gt,toneMapped:!1}));f.position.set(ft+.86,0,-14.822),f.rotation.y=Math.PI,f.visible=!1,Qe.add(f),hy.push(f)}if(await da(.93,"Filling the pools"),Qe.add(a.scene),Qe.updateMatrixWorld(!0),by(a.scene),Eb(),await da(.95,"Drawing the first picture"),ty)try{await pT(r,i,u=>el.set(.95+.03*u,"Walking over to the student residence"))}catch(u){yh(u),console.error(u)}await ol(Qe),_h("all"),nt.shadowMap.needsUpdate=!0,Pm(Dr),sy(0,-30,0),Cx({sc:Qe,cam:_e,L:Le,dyn:Ai,warm:ol,me:()=>({x:Jn(),y:En(),z:gn(),yaw:ui,pitch:Ks,ground:mn,wet:ci!==null,cab:us(),open:$t==="out"||$t==="roof"}),place:LL,go:IL,last:()=>Zv.t,change:()=>{li()&&Mu(!Sr())}}),Pb({R:nt,sc:Qe,dots:Fx,lod:_h,U:zn,level:ry,sky:Qe.userData.sky,canvas:St("#map"),outside:()=>$t==="out"||$t==="roof"||!$t}),zb(St("#way"),{people:()=>Sr()?[...Ex()].filter(u=>u.now):[],reach:_p}),Yx({solid:vo,dyn:Ai,water:ta,block:(...u)=>At?.block(...u),me:()=>[Jn(),En(),gn()],yaw:()=>ui,pitch:()=>Ks,turn:(u,f)=>{ui+=u,Ks+=f},who:Nx,open:ny,say:co,touch:Ri}),Nr=!0,wh(),await da(.99,"Drawing the first picture"),wh(),await py(),el.done(),St("#go").disabled=!1,window.T.ready=!0,sv(),Nm("campus_loaded",{seconds:Math.round(performance.now()/100)/10,touch:Ri,gpu:uL()}),UL(r,i).catch(u=>{yh(u),console.error(u)})}function IL(n,e){Xs(),qu()||vh(),!(At?.busy()&&!At.leave())&&Jx(n,e)}function LL(n){let e=Jn(),t=En();if(!(Math.hypot(e-Dr[0],t-Dr[1])>1))for(let i=0;i<33;i++){let s=i%11,r=(s+1>>1)*(s%2?1:-1)*1.2,a=Math.floor(i/11)*1.2;if(!n(Dr[0]+r,Dr[1]-a)){i&&(He.start.x+=Dr[0]+r-e,He.end.x=He.start.x,He.start.z=He.end.z=a-Dr[1]);return}}}var by=n=>{let e=new Set([...Ai,...Rh,...Ah.flat()].map(t=>t.o).concat(xo));n.traverse(t=>{!e.has(t)&&t!==n&&(t.matrixAutoUpdate=!1)})},DL=$S.fromScene(new xs,0,.1,10,{size:256}).texture;async function ol(n){let e=Qe.environment,t=nt.toneMapping;Qe.environment=null,_o.visible=!0,nt.toneMapping=ei,nt.setRenderTarget(bo),nt.compile(n,_e,Qe),Qe.environment=e??DL,_o.visible=!1,nt.toneMapping=t,nt.compile(n,_e,Qe),nt.setRenderTarget(null);let i=nt.compileAsync(n,_e,Qe);Qe.environment=e,await Promise.race([i,new Promise(s=>setTimeout(s,8e3))])}var NL=[0,1,2,3].map(n=>{let e={visible:!0};return yo[n].push(e),e}),FL={visible:!0};function dT(n,e){let t=new ct,i={};for(let l of e)n["T|"+l[0]]&&(i[l[0]]??=[]).push(l);let s=new nn,r=new I(0,1,0),a=new I(1,1,1),o=new Kt,c=new Ht;for(let l in i){let u=i[l],f=_L[l],h=u.map(y=>new Ie().compose(new I(y[2],y[4],-y[3]),s.setFromAxisAngle(r,y[5]*wo),a.setScalar(y[6]??1))),d=(y,w,M)=>{if(!y)return null;let b=[];return Xi(y,S=>{if(/^o?_?jet$/.test(l)&&/spray/.test(S.material.name))return;let L=new La(S.geometry,S.material,w),R=S.material.transparent;L.castShadow=M&&!R&&!/^(o_house|tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(l),L.receiveShadow=!R,L.frustumCulled=L.matrixAutoUpdate=!1,L.instanceMatrix.setUsage(iu),f&&L.setColorAt(0,a),t.add(L),b.push(L)}),b},p=n["T|"+l+"~lo"],x=p?Math.min(u.length,f?f[2]:70):u.length,g=[d(n["T|"+l],p?x:u.length,!p),d(p,u.length,!0),d(n["T|"+l+"~far"],u.length,!1)];o.makeEmpty(),Xi(n["T|"+l],y=>{y.geometry.computeBoundingBox(),o.union(y.geometry.boundingBox)}),o.getBoundingSphere(c);let m=/^(o_|tree|palm)/.test(l)?1.25:1,v=/^(o_|tree|palm|jet)/.test(l),_={name:l,tier:g,on:u.map(y=>NL[y[1]]??FL),cap:x,m:h,d:f?f[1]:l==="imac"?4.2:5,now:[0,0,0],dirty:[1e9,1e9,1e9],want:[0,1,2].map(()=>new Int32Array(u.length).fill(-1)),p:h.map((y,w)=>{let M=u[w][6]??1;if(f)return[u[w][2],u[w][4]+f[0]*M+.5,-u[w][3],f[3]];let b=c.center.clone().applyMatrix4(y);return[b.x,b.y,b.z,c.radius*M*m,!v&&u[w][1]<4]}),c:f&&u.map((y,w)=>{let M=w*.618%1,b=w*.755%1;return new Me(.84+.3*M,.9+.2*b,.82+.25*M*b)})};Rm.push(_),(l==="jet"||l==="o_jet")&&(l==="jet"?mp(u,"pool",.95,1.9,gp,.1):mp(u,"rill",.35,.25,Math.round(gp*.22),.05))}return t}async function pT(n,e,t){let i=await my(await mr(await Vt("furn",t))),s={};gy(i.scene);for(let o of i.scene.children)s[o.name]=o;for(let o of["T|snack","T|snackc"])Xi(s[o],c=>{/^img:items/.test(c.material.name)&&(c.material=c.material.clone(),c.material.emissive.set("#fff"),c.material.emissiveMap=c.material.map,c.material.emissiveIntensity=.85)});let r=new ct;for(let o in s)if(!o.startsWith("T|")){let c=s[o];Xi(c,l=>{l.castShadow=!1,l.receiveShadow=!l.material.transparent}),hT(c,e.light),c.userData.atlas==="yard"&&Xi(c,l=>Object.assign(l.material,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8})),r.add(c)}r.updateMatrixWorld(!0),by(r),await ol(r),Qe.add(r);let a=dT(s,n.inst);for(let o of Rm)for(let c of o.tier)if(c)for(let l of c)l.visible=!1;await ol(a),Qe.add(a),Dv(s),Em="x",Fm(),mv({cam:_e,lods:Rm,inst:n.inst,model:s["T|imac"],solid:vo,popup:St("#sit"),touch:Ri,calm:Ch,still:matchMedia("(prefers-reduced-motion: reduce)").matches,lock:()=>{dy&&Ph()}}),window.T.furnished=!0}async function UL(n,e){let t=CL(e).catch(s=>{yh(s),console.error(s)});window.T.furnished||await pT(n,e),t.then(lL).catch(s=>{yh(s),console.error(s)}).finally(()=>window.T.garage=!0);let i=["light:yard","light:home"];await QM(nt,ty?[...i,...e.order.filter(s=>!i.includes(s))]:e.order),Qv.push(()=>{Db(),Fm()},()=>{window.T.full=!0})}function Fm(n){for(let e in ma)(!n||n.includes(e))&&(ma[e].dispose(),delete ma[e]);(!n||n.includes($t))&&($t=""),n||(nt.shadowMap.needsUpdate=!0)}var Qv=[],pa=0,OS=[0,0,0,0];function kL(n){let e=[Jn(),En(),ui,Ks],t=!li()&&e.some((r,a)=>Math.abs(r-OS[a])>.002);if(OS=e,pa=t?Math.min(pa,0)-n:Math.max(pa,0)+n,Qv.length){(pa>.4||pa<-6)&&(pa=0,Qv.shift()());return}if(pa<.6||!window.T.full||window.T.pause)return;let i=_e.position,s=oy.filter(r=>r[0]!=="cab").map(r=>[Math.hypot(r[1]-i.x,(r[3]-i.y)*2,r[2]+i.z),r]).sort((r,a)=>r[0]-a[0]).slice(0,4).find(([r,a])=>r<30&&!ma[a[0]]);s&&(pa=0,QS(s[1]))}var OL=()=>document.readyState==="loading"?new Promise(n=>addEventListener("DOMContentLoaded",n,{once:!0})):Promise.resolve();OL().then(PL).catch(AL);window.T={get drive(){return At},getIn:ZS,follow:JS,render:Mh,seat:yv,sound:Hi,lookAt:(n,e,t)=>{let i=_e.position;ui=Math.atan2(-(n-i.x),-(t-i.z)),Ks=Math.atan2(e-i.y,Math.hypot(n-i.x,t-i.z))},sc:Qe,cam:_e,press:il,Q:tl,U:zn,ZONES:oy,envs:ma,pick:uy,click:al,act:Dm,put:Pm,step:VS,draw:wh,jump:Im,ev:mh,nature:Rb,map:Nb,way:Gb,guide:tv,crowd:qp,closet:lv,menu:Vx,vend:Gv,wallet:um,wet:()=>ci,level:()=>ry(gn()),START:Dr,L:Le,call:sl,dyn:Ai,R:nt,pause:!1,go:Fr,stop:ba,paused:li,aim:(n,e)=>{ui=Math.atan2(-(n-He.start.x),e+He.start.z)},pos:()=>[He.start.x,-He.start.z,He.start.y-Ln],view:(n,e,t,i,s)=>{_e.position.set(n,t,-e),_e.rotation.set(s*wo,i*wo,0),Mh()}};YS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
