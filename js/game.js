(()=>{var c_=0,Sd=1,h_=2;var Dl=1,u_=2,ca=3,dr=0,Di=1,Ki=2,ms=0,ha=1,Os=2,wd=3,Ed=4,f_=5;var $r=100,d_=101,p_=102,m_=103,__=104,g_=200,y_=201,v_=202,x_=203,Td=204,Cd=205,b_=206,M_=207,A_=208,S_=209,w_=210,E_=211,T_=212,C_=213,R_=214,Jc=0,$c=1,Zc=2,Ko=3,jc=4,Kc=5,Qc=6,th=7,Bh=0,I_=1,B_=2,Jn=0,Rd=1,Id=2,Bd=3,Nl=4,Pd=5,Ld=6,Dd=7;var Nd=300,pr=301,Zr=302,Ph=303,Lh=304,Fl=306,Qo=1e3,us=1001,eh=1002,Ai=1003,P_=1004;var Ul=1005;var Bi=1006,Dh=1007;var mr=1008;var rn=1009,Fd=1010,Ud=1011,ua=1012,Nh=1013,$n=1014,Cn=1015,Zn=1016,Fh=1017,Uh=1018,fa=1020,Od=35902,Vd=35899,zd=1021,kd=1022,Rn=1023,fs=1026,_r=1027,Oh=1028,Vh=1029,gr=1030,zh=1031;var kh=1033,Ol=33776,Vl=33777,zl=33778,kl=33779,Hh=35840,Gh=35841,Wh=35842,Xh=35843,qh=36196,Yh=37492,Jh=37496,$h=37488,Zh=37489,Hl=37490,jh=37491,Kh=37808,Qh=37809,tu=37810,eu=37811,iu=37812,nu=37813,su=37814,ru=37815,ou=37816,au=37817,lu=37818,cu=37819,hu=37820,uu=37821,fu=36492,du=36494,pu=36495,mu=36283,_u=36284,Gl=36285,gu=36286;var ol=2300,ih=2301,qc=2302,dd=2303,pd=2400,md=2401,_d=2402;var L_=3200;var Wl=0,D_=1,Vs="",Mi="srgb",al="srgb-linear",ll="linear",Re="srgb";var Yc=7680;var N_=519,F_=512,U_=513,O_=514,yu=515,V_=516,z_=517,vu=518,k_=519,H_=35044,Xl=35048;var Hd="300 es",Yn=2e3,ta=2001;function Oy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function cl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function G_(){let n=cl("canvas");return n.style.display="block",n}var Lm={},ea=null;function Gd(...n){let t="THREE."+n.shift();ea?ea("log",t,...n):console.log(t,...n)}function W_(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=W_(n);let t="THREE."+n.shift();if(ea)ea("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=W_(n);let t="THREE."+n.shift();if(ea)ea("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Gr(...n){let t=n.join(" ");t in Lm||(Lm[t]=!0,kt(...n))}function X_(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var q_={[Jc]:$c,[Zc]:Qc,[jc]:th,[Ko]:Kc,[$c]:Jc,[Qc]:Zc,[th]:jc,[Kc]:Ko},ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kf=Math.PI/180,nh=180/Math.PI;function da(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hi[n&255]+Hi[n>>8&255]+Hi[n>>16&255]+Hi[n>>24&255]+"-"+Hi[t&255]+Hi[t>>8&255]+"-"+Hi[t>>16&15|64]+Hi[t>>24&255]+"-"+Hi[e&63|128]+Hi[e>>8&255]+"-"+Hi[e>>16&255]+Hi[e>>24&255]+Hi[i&255]+Hi[i>>8&255]+Hi[i>>16&255]+Hi[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function zy(n,t){return(n%t+t)%t}function Hf(n,t,e){return(1-e)*n+e*t}function Za(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var $d=class $d{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$d.prototype.isVector2=!0;var St=$d,Si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(f!==g||l!==u||c!==d||h!==p){let _=l*u+c*d+h*p+f*g;_<0&&(u=-u,d=-d,p=-p,g=-g,_=-_);let m=1-a;if(_<.9995){let x=Math.acos(_),w=Math.sin(x);m=Math.sin(m*x)/w,a=Math.sin(a*x)/w,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+g*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+g*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zd=class Zd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gf.copy(this).projectOnVector(t),this.sub(Gf)}reflect(t){return this.sub(Gf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zd.prototype.isVector3=!0;var N=Zd,Gf=new N,Dm=new Si,jd=class jd{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],g=s[0],_=s[3],m=s[6],x=s[1],w=s[4],b=s[7],S=s[2],E=s[5],T=s[8];return r[0]=o*g+a*x+l*S,r[3]=o*_+a*w+l*E,r[6]=o*m+a*b+l*T,r[1]=c*g+h*x+f*S,r[4]=c*_+h*w+f*E,r[7]=c*m+h*b+f*T,r[2]=u*g+d*x+p*S,r[5]=u*_+d*w+p*E,r[8]=u*m+d*b+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wf.makeScale(t,e)),this}rotate(t){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wf.makeRotation(-t)),this}translate(t,e){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jd.prototype.isMatrix3=!0;var $t=jd,Wf=new $t,Nm=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fm=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ky(){let n={enabled:!0,workingColorSpace:al,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Zo(s.r),s.g=Zo(s.g),s.b=Zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?ll:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[al]:{primaries:t,whitePoint:i,transfer:ll,toXYZ:Nm,fromXYZ:Fm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:Nm,fromXYZ:Fm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),n}var ue=ky();function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fo,sh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fo===void 0&&(Fo=cl("canvas")),Fo.width=t.width,Fo.height=t.height;let s=Fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ns(e[i]/255)*255):e[i]=Ns(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hy=0,ia=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=da(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xf(s[o].image)):r.push(Xf(s[o]))}else r=Xf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Gy=0,qf=new N,ji=class n extends ds{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=us,s=us,r=Bi,o=mr,a=Rn,l=rn,c=n.DEFAULT_ANISOTROPY,h=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=da(),this.name="",this.source=new ia(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(qf).x}get height(){return this.source.getSize(qf).y}get depth(){return this.source.getSize(qf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case eh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case eh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ji.DEFAULT_IMAGE=null;ji.DEFAULT_MAPPING=Nd;ji.DEFAULT_ANISOTROPY=1;var Kd=class Kd{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],_=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+_)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,S=(m+1)/2,E=(h+u)/4,T=(f+g)/4,y=(p+_)/4;return w>b&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=T/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=y/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=y/r),this.set(i,s,r,e),this}let x=Math.sqrt((_-p)*(_-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(_-p)/x,this.y=(f-g)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kd.prototype.isVector4=!0;var Xe=Kd,rh=class extends ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new ji(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ia(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class extends rh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},hl=class extends ji{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends ji{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ih=class Ih{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,p,g,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,g,_)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,g,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ih().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Uo.setFromMatrixColumn(t,0).length(),r=1/Uo.setFromMatrixColumn(t,1).length(),o=1/Uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u+g*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wy,t,Xy)}lookAt(t,e,i){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),tr.crossVectors(i,fn),tr.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),tr.crossVectors(i,fn)),tr.normalize(),Sc.crossVectors(fn,tr),s[0]=tr.x,s[4]=Sc.x,s[8]=fn.x,s[1]=tr.y,s[5]=Sc.y,s[9]=fn.y,s[2]=tr.z,s[6]=Sc.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],g=i[6],_=i[10],m=i[14],x=i[3],w=i[7],b=i[11],S=i[15],E=s[0],T=s[4],y=s[8],M=s[12],R=s[1],I=s[5],B=s[9],D=s[13],L=s[2],U=s[6],H=s[10],X=s[14],K=s[3],z=s[7],J=s[11],Z=s[15];return r[0]=o*E+a*R+l*L+c*K,r[4]=o*T+a*I+l*U+c*z,r[8]=o*y+a*B+l*H+c*J,r[12]=o*M+a*D+l*X+c*Z,r[1]=h*E+f*R+u*L+d*K,r[5]=h*T+f*I+u*U+d*z,r[9]=h*y+f*B+u*H+d*J,r[13]=h*M+f*D+u*X+d*Z,r[2]=p*E+g*R+_*L+m*K,r[6]=p*T+g*I+_*U+m*z,r[10]=p*y+g*B+_*H+m*J,r[14]=p*M+g*D+_*X+m*Z,r[3]=x*E+w*R+b*L+S*K,r[7]=x*T+w*I+b*U+S*z,r[11]=x*y+w*B+b*H+S*J,r[15]=x*M+w*D+b*X+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],g=t[7],_=t[11],m=t[15],x=l*d-c*u,w=a*d-c*f,b=a*u-l*f,S=o*d-c*h,E=o*u-l*h,T=o*f-a*h;return e*(g*x-_*w+m*b)-i*(p*x-_*S+m*E)+s*(p*w-g*S+m*T)-r*(p*b-g*E+_*T)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],g=t[13],_=t[14],m=t[15],x=e*a-i*o,w=e*l-s*o,b=e*c-r*o,S=i*l-s*a,E=i*c-r*a,T=s*c-r*l,y=h*g-f*p,M=h*_-u*p,R=h*m-d*p,I=f*_-u*g,B=f*m-d*g,D=u*m-d*_,L=x*D-w*B+b*I+S*R-E*M+T*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*D-l*B+c*I)*U,t[1]=(s*B-i*D-r*I)*U,t[2]=(g*T-_*E+m*S)*U,t[3]=(u*E-f*T-d*S)*U,t[4]=(l*R-o*D-c*M)*U,t[5]=(e*D-s*R+r*M)*U,t[6]=(_*b-p*T-m*w)*U,t[7]=(h*T-u*b+d*w)*U,t[8]=(o*B-a*R+c*y)*U,t[9]=(i*R-e*B-r*y)*U,t[10]=(p*E-g*b+m*x)*U,t[11]=(f*b-h*E-d*x)*U,t[12]=(a*M-o*I-l*y)*U,t[13]=(e*I-i*M+s*y)*U,t[14]=(g*w-p*S-_*x)*U,t[15]=(h*S-f*w+u*x)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,g=o*h,_=o*f,m=a*f,x=l*c,w=l*h,b=l*f,S=i.x,E=i.y,T=i.z;return s[0]=(1-(g+m))*S,s[1]=(d+b)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(u+m))*E,s[6]=(_+x)*E,s[7]=0,s[8]=(p+w)*T,s[9]=(_-x)*T,s[10]=(1-(u+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Uo.set(s[0],s[1],s[2]).length(),a=Uo.set(s[4],s[5],s[6]).length(),l=Uo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Yn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ta)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Yn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===ta)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ih.prototype.isMatrix4=!0;var fe=Ih,Uo=new N,Gn=new fe,Wy=new N(0,0,0),Xy=new N(1,1,1),tr=new N,Sc=new N,fn=new N,Um=new fe,Om=new Si,wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Um.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Um,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Om.setFromEuler(this),this.setFromQuaternion(Om,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ul=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qy=0,Vm=new N,Oo=new Si,Is=new fe,wc=new N,ja=new N,Yy=new N,Jy=new Si,zm=new N(1,0,0),km=new N(0,1,0),Hm=new N(0,0,1),Gm={type:"added"},$y={type:"removed"},Vo={type:"childadded",child:null},Yf={type:"childremoved",child:null},wi=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new wn,i=new Si,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new $t}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oo.setFromAxisAngle(t,e),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(t,e){return Oo.setFromAxisAngle(t,e),this.quaternion.premultiply(Oo),this}rotateX(t){return this.rotateOnAxis(zm,t)}rotateY(t){return this.rotateOnAxis(km,t)}rotateZ(t){return this.rotateOnAxis(Hm,t)}translateOnAxis(t,e){return Vm.copy(t).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zm,t)}translateY(t){return this.translateOnAxis(km,t)}translateZ(t){return this.translateOnAxis(Hm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wc.copy(t):wc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(ja,wc,this.up):Is.lookAt(wc,ja,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),Oo.setFromRotationMatrix(Is),this.quaternion.premultiply(Oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gm),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($y),Yf.child=t,this.dispatchEvent(Yf),Yf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Is.multiply(t.parent.matrixWorld)),t.applyMatrix4(Is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gm),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,t,Yy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,Jy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wi.DEFAULT_UP=new N(0,1,0);wi.DEFAULT_MATRIX_AUTO_UPDATE=!0;wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zy={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let _=e.getJointPose(g,i),m=this._getHandJoint(c,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Y_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Ec={h:0,s:0,l:0};function Jf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=zy(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Jf(o,r,t+1/3),this.g=Jf(o,r,t),this.b=Jf(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Mi){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mi){let i=Y_[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=Zo(t.r),this.g=Zo(t.g),this.b=Zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return ue.workingToColorSpace(Gi.copy(this),t),Math.round(re(Gi.r*255,0,255))*65536+Math.round(re(Gi.g*255,0,255))*256+Math.round(re(Gi.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Gi.copy(this),e);let i=Gi.r,s=Gi.g,r=Gi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Gi.copy(this),e),t.r=Gi.r,t.g=Gi.g,t.b=Gi.b,t}getStyle(t=Mi){ue.workingToColorSpace(Gi.copy(this),t);let e=Gi.r,i=Gi.g,s=Gi.b;return t!==Mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(er),this.setHSL(er.h+t,er.s+e,er.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(er),t.getHSL(Ec);let i=Hf(er.h,Ec.h,e),s=Hf(er.s,Ec.s,e),r=Hf(er.l,Ec.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gi=new Ot;Ot.NAMES=Y_;var Fs=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new N,Bs=new N,$f=new N,Ps=new N,zo=new N,ko=new N,Wm=new N,Zf=new N,jf=new N,Kf=new N,Qf=new Xe,td=new Xe,ed=new Xe,rr=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Wn.subVectors(s,e),Bs.subVectors(i,e),$f.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(Bs),l=Wn.dot($f),c=Bs.dot(Bs),h=Bs.dot($f),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ps.x),l.addScaledVector(o,Ps.y),l.addScaledVector(a,Ps.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qf.setScalar(0),td.setScalar(0),ed.setScalar(0),Qf.fromBufferAttribute(t,e),td.fromBufferAttribute(t,i),ed.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qf,r.x),o.addScaledVector(td,r.y),o.addScaledVector(ed,r.z),o}static isFrontFacing(t,e,i,s){return Wn.subVectors(i,e),Bs.subVectors(t,e),Wn.cross(Bs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),Wn.cross(Bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;zo.subVectors(s,i),ko.subVectors(r,i),Zf.subVectors(t,i);let l=zo.dot(Zf),c=ko.dot(Zf);if(l<=0&&c<=0)return e.copy(i);jf.subVectors(t,s);let h=zo.dot(jf),f=ko.dot(jf);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(zo,o);Kf.subVectors(t,r);let d=zo.dot(Kf),p=ko.dot(Kf);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ko,a);let _=h*p-d*f;if(_<=0&&f-h>=0&&d-p>=0)return Wm.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Wm,a);let m=1/(_+g+u);return o=g*m,a=u*m,e.copy(i).addScaledVector(zo,o).addScaledVector(ko,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},En=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(t.matrixWorld),this.union(Tc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ka),Cc.subVectors(this.max,Ka),Ho.subVectors(t.a,Ka),Go.subVectors(t.b,Ka),Wo.subVectors(t.c,Ka),ir.subVectors(Go,Ho),nr.subVectors(Wo,Go),Vr.subVectors(Ho,Wo);let e=[0,-ir.z,ir.y,0,-nr.z,nr.y,0,-Vr.z,Vr.y,ir.z,0,-ir.x,nr.z,0,-nr.x,Vr.z,0,-Vr.x,-ir.y,ir.x,0,-nr.y,nr.x,0,-Vr.y,Vr.x,0];return!id(e,Ho,Go,Wo,Cc)||(e=[1,0,0,0,1,0,0,0,1],!id(e,Ho,Go,Wo,Cc))?!1:(Rc.crossVectors(ir,nr),e=[Rc.x,Rc.y,Rc.z],id(e,Ho,Go,Wo,Cc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ls=[new N,new N,new N,new N,new N,new N,new N,new N],Xn=new N,Tc=new En,Ho=new N,Go=new N,Wo=new N,ir=new N,nr=new N,Vr=new N,Ka=new N,Cc=new N,Rc=new N,zr=new N;function id(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zr.fromArray(n,r);let a=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),l=t.dot(zr),c=e.dot(zr),h=i.dot(zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var oi=new N,Ic=new St,jy=0,Ii=class extends ds{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=H_,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ic.fromBufferAttribute(this,e),Ic.applyMatrix3(t),this.setXY(e,Ic.x,Ic.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix3(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Za(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Za(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Za(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Za(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Za(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var fl=class extends Ii{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var dl=class extends Ii{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Ii{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ky=new En,Qa=new N,nd=new N,or=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ky.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qa.subVectors(t,this.center);let e=Qa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qa.copy(t.center).add(nd)),this.expandByPoint(Qa.copy(t.center).sub(nd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qy=0,Sn=new fe,sd=new wi,Xo=new N,dn=new En,tl=new En,bi=new N,je=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oy(t)?dl:fl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return sd.lookAt(t),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xo).negate(),this.translate(Xo.x,Xo.y,Xo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(bi.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(bi),bi.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(bi)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];tl.setFromBufferAttribute(a),this.morphTargetsRelative?(bi.addVectors(dn.min,tl.min),dn.expandByPoint(bi),bi.addVectors(dn.max,tl.max),dn.expandByPoint(bi)):(dn.expandByPoint(tl.min),dn.expandByPoint(tl.max))}dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)bi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bi.fromBufferAttribute(a,c),l&&(Xo.fromBufferAttribute(t,c),bi.add(Xo)),s=Math.max(s,i.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ii(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new N,l[y]=new N;let c=new N,h=new N,f=new N,u=new St,d=new St,p=new St,g=new N,_=new N;function m(y,M,R){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,R),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,R),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(I),_.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),a[y].add(g),a[M].add(g),a[R].add(g),l[y].add(_),l[M].add(_),l[R].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,M=x.length;y<M;++y){let R=x[y],I=R.start,B=R.count;for(let D=I,L=I+B;D<L;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new N,b=new N,S=new N,E=new N;function T(y){S.fromBufferAttribute(s,y),E.copy(S);let M=a[y];w.copy(M),w.sub(S.multiplyScalar(S.dot(M))).normalize(),b.crossVectors(E,M);let I=b.dot(l[y])<0?-1:1;o.setXYZW(y,w.x,w.y,w.z,I)}for(let y=0,M=x.length;y<M;++y){let R=x[y],I=R.start,B=R.count;for(let D=I,L=I+B;D<L;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ii(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,_=l.length;g<_;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Ii(u,h,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rd=new N,tv=new N,ev=new $t,qn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rd.subVectors(i,e).cross(tv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(rd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ev.getNormalMatrix(t),s=this.coplanarPoint(rd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},iv=0,Us=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=da(),this.name="",this.type="Material",this.blending=ha,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Cd,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=N_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ds=new N,od=new N,Bc=new N,Pc=new N,ah=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ds.copy(this.origin).addScaledVector(this.direction,e),Ds.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){od.copy(t).add(e).multiplyScalar(.5),Bc.copy(e).sub(t).normalize(),Pc.copy(this.origin).sub(od);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bc),a=Pc.dot(this.direction),l=-Pc.dot(Bc),c=Pc.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(od).addScaledVector(Bc,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ds.subVectors(t.center,this.origin);let i=Ds.dot(this.direction),s=Ds.dot(Ds)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ds)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,g=e.y-o.y,_=e.z-o.z,m=i.x-o.x,x=i.y-o.y,w=i.z-o.z,b=Math.abs(l),S=Math.abs(c),E=Math.abs(h),T,y,M,R,I,B,D,L,U,H,X,K;if(b>=S&&b>=E?(M=l,B=f,U=p,K=m,l>=0?(T=c,y=h,R=u,I=d,D=g,L=_,H=x,X=w):(T=h,y=c,R=d,I=u,D=_,L=g,H=w,X=x)):S>=E?(M=c,B=u,U=g,K=x,c>=0?(T=h,y=l,R=d,I=f,D=_,L=p,H=w,X=m):(T=l,y=h,R=f,I=d,D=p,L=_,H=m,X=w)):(M=h,B=d,U=_,K=w,h>=0?(T=l,y=c,R=f,I=u,D=p,L=g,H=m,X=x):(T=c,y=l,R=u,I=f,D=g,L=p,H=x,X=m)),M===0)return null;let z=T/M,J=y/M,Z=1/M,yt=R-z*B,wt=I-J*B,be=D-z*U,ee=L-J*U,_e=H-z*K,Q=X-J*K,rt=_e*ee-Q*be,Et=yt*Q-wt*_e,Wt=be*wt-ee*yt;if(s){if(rt<0||Et<0||Wt<0)return null}else if((rt<0||Et<0||Wt<0)&&(rt>0||Et>0||Wt>0))return null;let vt=rt+Et+Wt;if(vt===0)return null;let se=Z*(rt*B+Et*U+Wt*K);return(vt>0?se<0:se>0)?null:this.at(se/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xm=new fe,kr=new ah,Lc=new or,qm=new N,Dc=new N,Nc=new N,Fc=new N,ad=new N,Uc=new N,Ym=new N,Oc=new N,ct=class extends wi{constructor(t=new je,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Uc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(ad.fromBufferAttribute(f,t),o?Uc.addScaledVector(ad,h):Uc.addScaledVector(ad.sub(e),h))}e.add(Uc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(r),kr.copy(t.ray).recast(t.near),!(Lc.containsPoint(kr.origin)===!1&&(kr.intersectSphere(Lc,qm)===null||kr.origin.distanceToSquared(qm)>(t.far-t.near)**2))&&(Xm.copy(r).invert(),kr.copy(t.ray).applyMatrix4(Xm),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,kr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let _=u[p],m=o[_.materialIndex],x=Math.max(_.start,d.start),w=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let b=x,S=w;b<S;b+=3){let E=a.getX(b),T=a.getX(b+1),y=a.getX(b+2);s=Vc(this,m,t,i,c,h,f,E,T,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let _=p,m=g;_<m;_+=3){let x=a.getX(_),w=a.getX(_+1),b=a.getX(_+2);s=Vc(this,o,t,i,c,h,f,x,w,b),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let _=u[p],m=o[_.materialIndex],x=Math.max(_.start,d.start),w=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let b=x,S=w;b<S;b+=3){let E=b,T=b+1,y=b+2;s=Vc(this,m,t,i,c,h,f,E,T,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let _=p,m=g;_<m;_+=3){let x=_,w=_+1,b=_+2;s=Vc(this,o,t,i,c,h,f,x,w,b),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function nv(n,t,e,i,s,r,o,a){let l;if(t.side===Di?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===dr,a),l===null)return null;Oc.copy(a),Oc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Oc);return c<e.near||c>e.far?null:{distance:c,point:Oc.clone(),object:n}}function Vc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Dc),n.getVertexPosition(l,Nc),n.getVertexPosition(c,Fc);let h=nv(n,t,e,i,Dc,Nc,Fc,Ym);if(h){let f=new N;rr.getBarycoord(Ym,Dc,Nc,Fc,f),s&&(h.uv=rr.getInterpolatedAttribute(s,a,l,c,f,new St)),r&&(h.uv1=rr.getInterpolatedAttribute(r,a,l,c,f,new St)),o&&(h.normal=rr.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};rr.getNormal(Dc,Nc,Fc,u.normal),h.face=u,h.barycoord=f}return h}var pl=class extends ji{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ai,h=Ai,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class extends Ii{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qo=new fe,Jm=new fe,zc=[],$m=new En,sv=new fe,el=new ct,il=new or,Tn=class extends ct{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qo),$m.copy(t.boundingBox).applyMatrix4(qo),this.boundingBox.union($m)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qo),il.copy(t.boundingSphere).applyMatrix4(qo),this.boundingSphere.union(il)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(el.geometry=this.geometry,el.material=this.material,el.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(i),t.ray.intersectsSphere(il)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qo),Jm.multiplyMatrices(i,qo),el.matrixWorld=Jm,el.raycast(t,zc);for(let o=0,a=zc.length;o<a;o++){let l=zc[o];l.instanceId=r,l.object=this,e.push(l)}zc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pl(new Float32Array(s*this.count),s,this.count,Oh,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hr=new or,rv=new St(.5,.5),kc=new N,ra=class{constructor(t=new qn,e=new qn,i=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],g=r[9],_=r[10],m=r[11],x=r[12],w=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,m-p,S-x).normalize(),s[1].setComponents(c+o,d+h,m+p,S+x).normalize(),s[2].setComponents(c+a,d+f,m+g,S+w).normalize(),s[3].setComponents(c-a,d-f,m-g,S-w).normalize(),i)s[4].setComponents(l,u,_,b).normalize(),s[5].setComponents(c-l,d-u,m-_,S-b).normalize();else if(s[4].setComponents(c-l,d-u,m-_,S-b).normalize(),e===Yn)s[5].setComponents(c+l,d+u,m+_,S+b).normalize();else if(e===ta)s[5].setComponents(l,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){Hr.center.set(0,0,0);let e=rv.distanceTo(t.center);return Hr.radius=.7071067811865476+e,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(kc.x=s.normal.x>0?t.max.x:t.min.x,kc.y=s.normal.y>0?t.max.y:t.min.y,kc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ml=class extends ji{constructor(t=[],e=pr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_l=class extends ji{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ar=class extends ji{constructor(t,e,i=$n,s,r,o,a=Ai,l=Ai,c,h=fs,f=1){if(h!==fs&&h!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ia(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lh=class extends ar{constructor(t,e=$n,i=pr,s,r,o=Ai,a=Ai,l,c=fs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gl=class extends ji{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class n extends je{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function p(g,_,m,x,w,b,S,E,T,y,M){let R=b/T,I=S/y,B=b/2,D=S/2,L=E/2,U=T+1,H=y+1,X=0,K=0,z=new N;for(let J=0;J<H;J++){let Z=J*I-D;for(let yt=0;yt<U;yt++){let wt=yt*R-B;z[g]=wt*x,z[_]=Z*w,z[m]=L,c.push(z.x,z.y,z.z),z[g]=0,z[_]=0,z[m]=E>0?1:-1,h.push(z.x,z.y,z.z),f.push(yt/T),f.push(1-J/y),X+=1}}for(let J=0;J<y;J++)for(let Z=0;Z<T;Z++){let yt=u+Z+U*J,wt=u+Z+U*(J+1),be=u+(Z+1)+U*(J+1),ee=u+(Z+1)+U*J;l.push(yt,wt,ee),l.push(wt,be,ee),K+=6}a.addGroup(d,K,M),d+=K,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ps=class n extends je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class n extends je{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,g=[],_=i/2,m=0;x(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function x(){let b=new N,S=new N,E=0,T=(e-t)/i;for(let y=0;y<=r;y++){let M=[],R=y/r,I=R*(e-t)+t;for(let B=0;B<=s;B++){let D=B/s,L=D*l+a,U=Math.sin(L),H=Math.cos(L);S.x=I*U,S.y=-R*i+_,S.z=I*H,f.push(S.x,S.y,S.z),b.set(U,T,H).normalize(),u.push(b.x,b.y,b.z),d.push(D,1-R),M.push(p++)}g.push(M)}for(let y=0;y<s;y++)for(let M=0;M<r;M++){let R=g[M][y],I=g[M+1][y],B=g[M+1][y+1],D=g[M][y+1];(t>0||M!==0)&&(h.push(R,I,D),E+=3),(e>0||M!==r-1)&&(h.push(I,B,D),E+=3)}c.addGroup(m,E,0),m+=E}function w(b){let S=p,E=new St,T=new N,y=0,M=b===!0?t:e,R=b===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,_*R,0),u.push(0,R,0),d.push(.5,.5),p++;let I=p;for(let B=0;B<=s;B++){let L=B/s*l+a,U=Math.cos(L),H=Math.sin(L);T.x=M*H,T.y=_*R,T.z=M*U,f.push(T.x,T.y,T.z),u.push(0,R,0),E.x=U*.5+.5,E.y=H*.5*R+.5,d.push(E.x,E.y),p++}for(let B=0;B<s;B++){let D=S+B,L=I+B;b===!0?h.push(L,L+1,D):h.push(L+1,L,D),y+=3}c.addGroup(m,y,b===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pi=class n extends Ne{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class n extends je{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let w=new N,b=new N,S=new N;for(let E=0;E<e.length;E+=3)d(e[E+0],w),d(e[E+1],b),d(e[E+2],S),l(w,b,S,x)}function l(x,w,b,S){let E=S+1,T=[];for(let y=0;y<=E;y++){T[y]=[];let M=x.clone().lerp(b,y/E),R=w.clone().lerp(b,y/E),I=E-y;for(let B=0;B<=I;B++)B===0&&y===E?T[y][B]=M:T[y][B]=M.clone().lerp(R,B/I)}for(let y=0;y<E;y++)for(let M=0;M<2*(E-y)-1;M++){let R=Math.floor(M/2);M%2===0?(u(T[y][R+1]),u(T[y+1][R]),u(T[y][R])):(u(T[y][R+1]),u(T[y+1][R+1]),u(T[y+1][R]))}}function c(x){let w=new N;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(x),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let x=new N;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let b=_(x)/2/Math.PI+.5,S=m(x)/Math.PI+.5;o.push(b,1-S)}p(),f()}function f(){for(let x=0;x<o.length;x+=6){let w=o[x+0],b=o[x+2],S=o[x+4],E=Math.max(w,b,S),T=Math.min(w,b,S);E>.9&&T<.1&&(w<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,w){let b=x*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function p(){let x=new N,w=new N,b=new N,S=new N,E=new St,T=new St,y=new St;for(let M=0,R=0;M<r.length;M+=9,R+=6){x.set(r[M+0],r[M+1],r[M+2]),w.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),E.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),S.copy(x).add(w).add(b).divideScalar(3);let I=_(S);g(E,R+0,x,I),g(T,R+2,w,I),g(y,R+4,b,I)}}function g(x,w,b,S){S<0&&x.x===1&&(o[w]=x.x-1),b.x===0&&b.z===0&&(o[w]=S/2/Math.PI+.5)}function _(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],a=new N,l=new fe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oa=class extends pn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ch=class extends oa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Zm=new N,jm=new N,ld=new Wd,cd=new Wd,hd=new Wd,hh=class extends pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jm.subVectors(s[0],s[1]).add(s[0]),c=jm);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),ld.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,g,_),cd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,g,_),hd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,g,_)}else this.curveType==="catmullrom"&&(ld.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),cd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),hd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(ld.calc(l),cd.calc(l),hd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Km(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ov(n,t){let e=1-n;return e*e*t}function av(n,t){return 2*(1-n)*n*t}function lv(n,t){return n*n*t}function sl(n,t,e,i){return ov(n,t)+av(n,e)+lv(n,i)}function cv(n,t){let e=1-n;return e*e*e*t}function hv(n,t){let e=1-n;return 3*e*e*n*t}function uv(n,t){return 3*(1-n)*n*n*t}function fv(n,t){return n*n*n*t}function rl(n,t,e,i,s){return cv(n,t)+hv(n,e)+uv(n,i)+fv(n,s)}var vl=class extends pn{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(rl(t,s.x,r.x,o.x,a.x),rl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uh=class extends pn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(rl(t,s.x,r.x,o.x,a.x),rl(t,s.y,r.y,o.y,a.y),rl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends pn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fh=class extends pn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends pn{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(sl(t,s.x,r.x,o.x),sl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dh=class extends pn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(sl(t,s.x,r.x,o.x),sl(t,s.y,r.y,o.y),sl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Km(a,l.x,c.x,h.x,f.x),Km(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Qm=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:hh,CubicBezierCurve:vl,CubicBezierCurve3:uh,EllipseCurve:oa,LineCurve:xl,LineCurve3:fh,QuadraticBezierCurve:bl,QuadraticBezierCurve3:dh,SplineCurve:Ml}),ph=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qm[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Qm[s.type]().fromJSON(s))}return this}},Al=class extends ph{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xl(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new bl(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new vl(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ml(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new oa(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lr=class extends Al{constructor(t){super(t),this.uuid=da(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Al().fromJSON(s))}return this}};function dv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=J_(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=yv(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Sl(r,o,e,a,l,c,0),o}function J_(n,t,e,i,s){let r;if(s===Rv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=t_(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=t_(o/i|0,n[o],n[o+1],r);return r&&aa(r,r.next)&&(El(r),r=r.next),r}function Wr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(aa(e,e.next)||Je(e.prev,e,e.next)===0)){if(El(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Av(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?mv(n,i,s,r):pv(n)){t.push(l.i,n.i,c.i),El(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=_v(Wr(n),t),Sl(n,t,e,i,s,r,2)):o===2&&gv(n,t,e,i,s,r):Sl(Wr(n),t,e,i,s,r,1);break}}}function pv(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&nl(s,a,r,l,o,c,p.x,p.y)&&Je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),g=Math.max(a,l,c),_=Math.max(h,f,u),m=gd(d,p,t,e,i),x=gd(g,_,t,e,i),w=n.prevZ,b=n.nextZ;for(;w&&w.z>=m&&b&&b.z<=x;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=_&&w!==s&&w!==o&&nl(a,h,l,f,c,u,w.x,w.y)&&Je(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=d&&b.x<=g&&b.y>=p&&b.y<=_&&b!==s&&b!==o&&nl(a,h,l,f,c,u,b.x,b.y)&&Je(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=_&&w!==s&&w!==o&&nl(a,h,l,f,c,u,w.x,w.y)&&Je(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=x;){if(b.x>=d&&b.x<=g&&b.y>=p&&b.y<=_&&b!==s&&b!==o&&nl(a,h,l,f,c,u,b.x,b.y)&&Je(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _v(n,t){let e=n;do{let i=e.prev,s=e.next.next;!aa(i,s)&&Z_(i,e,e.next,s)&&wl(i,s)&&wl(s,i)&&(t.push(i.i,e.i,s.i),El(e),El(e.next),e=n=s),e=e.next}while(e!==n);return Wr(e)}function gv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ev(o,a)){let l=j_(o,a);o=Wr(o,o.next),l=Wr(l,l.next),Sl(o,t,e,i,s,r,0),Sl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function yv(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=J_(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(wv(c))}s.sort(vv);for(let r=0;r<s.length;r++)e=xv(s[r],e);return e}function vv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xv(n,t){let e=bv(n,t);if(!e)return t;let i=j_(e,n);return Wr(i,i.next),Wr(e,e.next)}function bv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(aa(n,e))return e;do{if(aa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&$_(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);wl(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Mv(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Mv(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function Av(n,t,e,i){let s=n;do s.z===0&&(s.z=gd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sv(s)}function Sv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function gd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $_(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function nl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&$_(n,t,e,i,s,r,o,a)}function Ev(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Tv(n,t)&&(wl(n,t)&&wl(t,n)&&Cv(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||aa(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function aa(n,t){return n.x===t.x&&n.y===t.y}function Z_(n,t,e,i){let s=Gc(Je(n,t,e)),r=Gc(Je(n,t,i)),o=Gc(Je(e,i,n)),a=Gc(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&Hc(n,e,t)||r===0&&Hc(n,i,t)||o===0&&Hc(e,n,i)||a===0&&Hc(e,t,i))}function Hc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Gc(n){return n>0?1:n<0?-1:0}function Tv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Z_(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wl(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function Cv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function j_(n,t){let e=yd(n.i,n.x,n.y),i=yd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function t_(n,t,e,i){let s=yd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function El(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var vd=class{static triangulate(t,e,i=2){return dv(t,e,i)}},jo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];e_(t),i_(i,t);let o=t.length;e.forEach(e_);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,i_(i,e[l]);let a=vd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function e_(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function i_(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Xr=class n extends yl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Tl=class n extends yl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Xi=class n extends je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],g=[],_=[];for(let m=0;m<h;m++){let x=m*u-o;for(let w=0;w<c;w++){let b=w*f-r;p.push(b,-x,0),g.push(0,0,1),_.push(w/a),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let w=x+c*m,b=x+c*(m+1),S=x+1+c*(m+1),E=x+1+c*m;d.push(w,b,E),d.push(b,S,E)}this.setIndex(d),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qr=class n extends je{constructor(t=new lr([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;jo.isClockWise(d)===!1&&(d=d.reverse());for(let _=0,m=p.length;_<m;_++){let x=p[_];jo.isClockWise(x)===!0&&(p[_]=x.reverse())}let g=jo.triangulateShape(d,p);for(let _=0,m=p.length;_<m;_++){let x=p[_];d=d.concat(x)}for(let _=0,m=d.length;_<m;_++){let x=d[_];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let _=0,m=g.length;_<m;_++){let x=g[_],w=x[0]+f,b=x[1]+f,S=x[2]+f;i.push(w,b,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Iv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Iv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ge=class n extends je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,u=new N,d=[],p=[],g=[],_=[];for(let m=0;m<=i;m++){let x=[],w=m/i,b=o+w*a,S=t*Math.cos(b),E=Math.sqrt(t*t-S*S),T=0;m===0&&o===0?T=.5/e:m===i&&l===Math.PI&&(T=-.5/e);for(let y=0;y<=e;y++){let M=y/e,R=s+M*r;f.x=-E*Math.cos(R),f.y=S,f.z=E*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),_.push(M+T,1-w),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let w=h[m][x+1],b=h[m][x],S=h[m+1][x],E=h[m+1][x+1];(m!==0||o>0)&&d.push(w,b,E),(m!==i-1||l<Math.PI)&&d.push(b,S,E)}this.setIndex(d),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sn=class n extends je{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,d=new N,p=new N;for(let g=0;g<=i;g++){let _=o+g/i*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+e*Math.cos(_))*Math.cos(x),d.y=(t+e*Math.cos(_))*Math.sin(x),d.z=e*Math.sin(_),c.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(g/i)}}for(let g=1;g<=i;g++)for(let _=1;_<=s;_++){let m=(s+1)*g+_-1,x=(s+1)*(g-1)+_-1,w=(s+1)*(g-1)+_,b=(s+1)*g+_;l.push(m,x,b),l.push(x,w,b)}this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function jr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(n_(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(n_(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qi(n){let t={};for(let e=0;e<n.length;e++){let i=jr(n[e]);for(let s in i)t[s]=i[s]}return t}function n_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var K_={clone:jr,merge:qi},Pv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pv,this.fragmentShader=Lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=jr(t.uniforms),this.uniformsGroups=Bv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new St().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mh=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends Us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cl=class extends Jt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Rl=class extends Us{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Bh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_h=class extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gh=class extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ud(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yh=class extends cr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case md:r=t,a=2*e-i;break;case _d:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case md:o=t,l=2*i-e;break;case _d:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),g=p*p,_=g*p,m=-u*_+2*u*g-u*p,x=(1+u)*_+(-1.5-2*u)*g+(-.5+u)*p+1,w=(-1-d)*_+(1.5+d)*g+.5*p,b=d*_-d*g;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+x*o[c+S]+w*o[l+S]+b*o[f+S];return r}},vh=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},xh=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bh=class extends cr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),g=1-p;for(let _=0;_!==a;++_)r[_]=o[c+_]*g+o[l+_]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let g=o[c+p],_=o[l+p],m=d*u+p*2,x=f[m],w=f[m+1],b=t*u+p*2,S=h[b],E=h[b+1],T=Nv(i,e,x,S,s);r[p]=Q_(T,g,w,E,_)}return r}};function Q_(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Dv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Nv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Q_(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Dv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yo(e,this.TimeBufferType),this.values=Yo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Yo(t.times,Array),values:Yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ud(t.settings)&&(i.settings={inTangents:Yo(t.settings.inTangents,Array),outTangents:Yo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ol:e=this.InterpolantFactoryMethodDiscrete;break;case ih:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break;case dd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ol;case this.InterpolantFactoryMethodLinear:return ih;case this.InterpolantFactoryMethodSmooth:return qc;case this.InterpolantFactoryMethodBezier:return dd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ud(this.settings)&&(s_(this.settings.inTangents,t),s_(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Gt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let g=e[f+p];if(g!==e[u+p]||g!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ud(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function s_(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ih;var hr=class extends mn{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=ol;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends mn{constructor(t,e,i,s){super(t,e,i,s)}};Mh.prototype.ValueTypeName="color";var Ah=class extends mn{constructor(t,e,i,s){super(t,e,i,s)}};Ah.prototype.ValueTypeName="number";var Sh=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Si.slerpFlat(r,0,o,c-a,o,c,l);return r}},Il=class extends mn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sh(this.times,this.values,this.getValueSize(),t)}};Il.prototype.ValueTypeName="quaternion";Il.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends mn{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=ol;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends mn{constructor(t,e,i,s){super(t,e,i,s)}};wh.prototype.ValueTypeName="vector";var Eh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},t0=new Eh,Th=class{constructor(t){this.manager=t!==void 0?t:t0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Th.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=class extends wi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yr=class extends la{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fd=new fe,r_=new N,o_=new N,Bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;r_.setFromMatrixPosition(t.matrixWorld),e.position.copy(r_),o_.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(o_),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ta||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(fd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wc=new N,Xc=new Si,hs=new N,Pl=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wc,Xc,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,hs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Wc,Xc,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sr=new N,a_=new St,l_=new St,Ri=class extends Pl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nh*2*Math.atan(Math.tan(kf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,e){return this.getViewBounds(t,a_,l_),e.subVectors(l_,a_)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xd=class extends Bl{constructor(){super(new Ri(90,1,.5,500)),this.isPointLightShadow=!0}},Ll=class extends la{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fr=class extends Pl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bd=class extends Bl{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends la{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Jo=-90,$o=1,Ch=class extends wi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ri(Jo,$o,t,e);s.layers=this.layers,this.add(s);let r=new Ri(Jo,$o,t,e);r.layers=this.layers,this.add(r);let o=new Ri(Jo,$o,t,e);o.layers=this.layers,this.add(o);let a=new Ri(Jo,$o,t,e);a.layers=this.layers,this.add(a);let l=new Ri(Jo,$o,t,e);l.layers=this.layers,this.add(l);let c=new Ri(Jo,$o,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Rh=class extends Ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var qd="\\[\\]\\.:\\/",Fv=new RegExp("["+qd+"]","g"),Yd="[^"+qd+"]",Uv="[^"+qd.replace("\\.","")+"]",Ov=/((?:WC+[\/:])*)/.source.replace("WC",Yd),Vv=/(WCOD+)?/.source.replace("WCOD",Uv),zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yd),kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yd),Hv=new RegExp("^"+Ov+Vv+zv+kv+"$"),Gv=["material","materials","bones","map"],Md=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fv,"")}static parseTrackName(t){let e=Hv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Md;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uw=new Float32Array(1);var Qd=class Qd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Qd.prototype.isMatrix2=!0;var Ad=Qd;function Jd(n,t,e,i){let s=Wv(i);switch(e){case zd:return n*t;case Oh:return n*t/s.components*s.byteLength;case Vh:return n*t/s.components*s.byteLength;case gr:return n*t*2/s.components*s.byteLength;case zh:return n*t*2/s.components*s.byteLength;case kd:return n*t*3/s.components*s.byteLength;case Rn:return n*t*4/s.components*s.byteLength;case kh:return n*t*4/s.components*s.byteLength;case Ol:case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zl:case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:case Xh:return Math.max(n,16)*Math.max(t,8)/4;case Hh:case Wh:return Math.max(n,8)*Math.max(t,8)/2;case qh:case Yh:case $h:case Zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jh:case Hl:case jh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case au:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fu:case du:case pu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mu:case _u:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gl:case gu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wv(n){switch(n){case rn:case Fd:return{byteLength:1,components:1};case ua:case Ud:case Zn:return{byteLength:2,components:1};case Fh:case Uh:return{byteLength:2,components:4};case $n:case Nh:case Cn:return{byteLength:4,components:1};case Od:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function M0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jv(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qv=`#ifdef USE_ALPHAHASH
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
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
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
#endif`,ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ux=`#ifdef USE_IRIDESCENCE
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
#endif`,fx=`#ifdef USE_BUMPMAP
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,Mx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$x=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Zx=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jx=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ib=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ob=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ab=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lb=`#if defined( USE_POINTS_UV )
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
#endif`,cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`#ifdef USE_MORPHTARGETS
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
#endif`,mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bb=`#ifdef USE_NORMALMAP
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
#endif`,Mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ub=`float getShadowMask() {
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
}`,Ob=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vb=`#ifdef USE_SKINNING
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
#endif`,zb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kb=`#ifdef USE_SKINNING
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
#endif`,Hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qb=`#ifdef USE_TRANSMISSION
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
#endif`,Yb=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qb=`uniform sampler2D t2D;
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
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`#include <common>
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
}`,rM=`#if DEPTH_PACKING == 3200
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
}`,oM=`#define DISTANCE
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
}`,aM=`#define DISTANCE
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`uniform float scale;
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
}`,uM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,dM=`uniform vec3 diffuse;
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
}`,pM=`#define LAMBERT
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
}`,mM=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,_M=`#define MATCAP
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
}`,gM=`#define MATCAP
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
}`,yM=`#define NORMAL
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
}`,vM=`#define NORMAL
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
}`,xM=`#define PHONG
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
}`,bM=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,MM=`#define STANDARD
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
}`,AM=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,SM=`#define TOON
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
}`,wM=`#define TOON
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
}`,EM=`uniform float size;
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
}`,TM=`uniform vec3 diffuse;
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
}`,CM=`#include <common>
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
}`,RM=`uniform vec3 color;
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
}`,IM=`uniform float rotation;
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
}`,BM=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Kv,alphahash_pars_fragment:Qv,alphamap_fragment:tx,alphamap_pars_fragment:ex,alphatest_fragment:ix,alphatest_pars_fragment:nx,aomap_fragment:sx,aomap_pars_fragment:rx,batching_pars_vertex:ox,batching_vertex:ax,begin_vertex:lx,beginnormal_vertex:cx,bsdfs:hx,iridescence_fragment:ux,bumpmap_pars_fragment:fx,clipping_planes_fragment:dx,clipping_planes_pars_fragment:px,clipping_planes_pars_vertex:mx,clipping_planes_vertex:_x,color_fragment:gx,color_pars_fragment:yx,color_pars_vertex:vx,color_vertex:xx,common:bx,cube_uv_reflection_fragment:Mx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Sx,displacementmap_vertex:wx,emissivemap_fragment:Ex,emissivemap_pars_fragment:Tx,colorspace_fragment:Cx,colorspace_pars_fragment:Rx,envmap_fragment:Ix,envmap_common_pars_fragment:Bx,envmap_pars_fragment:Px,envmap_pars_vertex:Lx,envmap_physical_pars_fragment:Wx,envmap_vertex:Dx,fog_vertex:Nx,fog_pars_vertex:Fx,fog_fragment:Ux,fog_pars_fragment:Ox,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:zx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Gx,lights_toon_fragment:Xx,lights_toon_pars_fragment:qx,lights_phong_fragment:Yx,lights_phong_pars_fragment:Jx,lights_physical_fragment:$x,lights_physical_pars_fragment:Zx,lights_fragment_begin:jx,lights_fragment_maps:Kx,lights_fragment_end:Qx,lightprobes_pars_fragment:tb,logdepthbuf_fragment:eb,logdepthbuf_pars_fragment:ib,logdepthbuf_pars_vertex:nb,logdepthbuf_vertex:sb,map_fragment:rb,map_pars_fragment:ob,map_particle_fragment:ab,map_particle_pars_fragment:lb,metalnessmap_fragment:cb,metalnessmap_pars_fragment:hb,morphinstance_vertex:ub,morphcolor_vertex:fb,morphnormal_vertex:db,morphtarget_pars_vertex:pb,morphtarget_vertex:mb,normal_fragment_begin:_b,normal_fragment_maps:gb,normal_pars_fragment:yb,normal_pars_vertex:vb,normal_vertex:xb,normalmap_pars_fragment:bb,clearcoat_normal_fragment_begin:Mb,clearcoat_normal_fragment_maps:Ab,clearcoat_pars_fragment:Sb,iridescence_pars_fragment:wb,opaque_fragment:Eb,packing:Tb,premultiplied_alpha_fragment:Cb,project_vertex:Rb,dithering_fragment:Ib,dithering_pars_fragment:Bb,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:Lb,shadowmap_pars_fragment:Db,shadowmap_pars_vertex:Nb,shadowmap_vertex:Fb,shadowmask_pars_fragment:Ub,skinbase_vertex:Ob,skinning_pars_vertex:Vb,skinning_vertex:zb,skinnormal_vertex:kb,specularmap_fragment:Hb,specularmap_pars_fragment:Gb,tonemapping_fragment:Wb,tonemapping_pars_fragment:Xb,transmission_fragment:qb,transmission_pars_fragment:Yb,uv_pars_fragment:Jb,uv_pars_vertex:$b,uv_vertex:Zb,worldpos_vertex:jb,background_vert:Kb,background_frag:Qb,backgroundCube_vert:tM,backgroundCube_frag:eM,cube_vert:iM,cube_frag:nM,depth_vert:sM,depth_frag:rM,distance_vert:oM,distance_frag:aM,equirect_vert:lM,equirect_frag:cM,linedashed_vert:hM,linedashed_frag:uM,meshbasic_vert:fM,meshbasic_frag:dM,meshlambert_vert:pM,meshlambert_frag:mM,meshmatcap_vert:_M,meshmatcap_frag:gM,meshnormal_vert:yM,meshnormal_frag:vM,meshphong_vert:xM,meshphong_frag:bM,meshphysical_vert:MM,meshphysical_frag:AM,meshtoon_vert:SM,meshtoon_frag:wM,points_vert:EM,points_frag:TM,shadow_vert:CM,shadow_frag:RM,sprite_vert:IM,sprite_frag:BM},gt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},gs={basic:{uniforms:qi([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:qi([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:qi([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:qi([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:qi([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:qi([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:qi([gt.points,gt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:qi([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:qi([gt.common,gt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:qi([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:qi([gt.sprite,gt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:qi([gt.common,gt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:qi([gt.lights,gt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};gs.physical={uniforms:qi([gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var xu={r:0,b:0,g:0},PM=new fe,A0=new $t;A0.set(-1,0,0,0,1,0,0,0,1);function LM(n,t,e,i,s,r){let o=new Ot(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let b=x.backgroundBlurriness>0;w=t.get(w,b)}return w}function p(x){let w=!1,b=d(x);b===null?_(o,a):b&&b.isColor&&(_(b,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,w){let b=d(w);b&&(b.isCubeTexture||b.mapping===Fl)?(c===void 0&&(c=new ct(new Ke(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:jr(gs.backgroundCube.uniforms),vertexShader:gs.backgroundCube.vertexShader,fragmentShader:gs.backgroundCube.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PM.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(A0),c.material.toneMapped=ue.getTransfer(b.colorSpace)!==Re,(h!==b||f!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ct(new Xi(2,2),new Li({name:"BackgroundMaterial",uniforms:jr(gs.background.uniforms),vertexShader:gs.background.vertexShader,fragmentShader:gs.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==Re,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function _(x,w){x.getRGB(xu,Xd(n)),e.buffers.color.setClear(xu.r,xu.g,xu.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,w=1){o.set(x),a=w,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,_(o,a)},render:p,addToRenderList:g,dispose:m}}function DM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,B,D,L,U){let H=!1,X=f(I,L,D,B);r!==X&&(r=X,c(r.object)),H=d(I,L,D,U),H&&p(I,L,D,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,b(I,B,D,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,B,D,L){let U=L.wireframe===!0,H=i[B.id];H===void 0&&(H={},i[B.id]=H);let X=I.isInstancedMesh===!0?I.id:0,K=H[X];K===void 0&&(K={},H[X]=K);let z=K[D.id];z===void 0&&(z={},K[D.id]=z);let J=z[U];return J===void 0&&(J=u(l()),z[U]=J),J}function u(I){let B=[],D=[],L=[];for(let U=0;U<e;U++)B[U]=0,D[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,B,D,L){let U=r.attributes,H=B.attributes,X=0,K=D.getAttributes();for(let z in K)if(K[z].location>=0){let Z=U[z],yt=H[z];if(yt===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),Z===void 0||Z.attribute!==yt||yt&&Z.data!==yt.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function p(I,B,D,L){let U={},H=B.attributes,X=0,K=D.getAttributes();for(let z in K)if(K[z].location>=0){let Z=H[z];Z===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let yt={};yt.attribute=Z,Z&&Z.data&&(yt.data=Z.data),U[z]=yt,X++}r.attributes=U,r.attributesNum=X,r.index=L}function g(){let I=r.newAttributes;for(let B=0,D=I.length;B<D;B++)I[B]=0}function _(I){m(I,0)}function m(I,B){let D=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;D[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),U[I]!==B&&(n.vertexAttribDivisor(I,B),U[I]=B)}function x(){let I=r.newAttributes,B=r.enabledAttributes;for(let D=0,L=B.length;D<L;D++)B[D]!==I[D]&&(n.disableVertexAttribArray(D),B[D]=0)}function w(I,B,D,L,U,H,X){X===!0?n.vertexAttribIPointer(I,B,D,U,H):n.vertexAttribPointer(I,B,D,L,U,H)}function b(I,B,D,L){g();let U=L.attributes,H=D.getAttributes(),X=B.defaultAttributeValues;for(let K in H){let z=H[K];if(z.location>=0){let J=U[K];if(J===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let Z=J.normalized,yt=J.itemSize,wt=t.get(J);if(wt===void 0)continue;let be=wt.buffer,ee=wt.type,_e=wt.bytesPerElement,Q=ee===n.INT||ee===n.UNSIGNED_INT||J.gpuType===Nh;if(J.isInterleavedBufferAttribute){let rt=J.data,Et=rt.stride,Wt=J.offset;if(rt.isInstancedInterleavedBuffer){for(let vt=0;vt<z.locationSize;vt++)m(z.location+vt,rt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let vt=0;vt<z.locationSize;vt++)_(z.location+vt);n.bindBuffer(n.ARRAY_BUFFER,be);for(let vt=0;vt<z.locationSize;vt++)w(z.location+vt,yt/z.locationSize,ee,Z,Et*_e,(Wt+yt/z.locationSize*vt)*_e,Q)}else{if(J.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt,J.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let rt=0;rt<z.locationSize;rt++)_(z.location+rt);n.bindBuffer(n.ARRAY_BUFFER,be);for(let rt=0;rt<z.locationSize;rt++)w(z.location+rt,yt/z.locationSize,ee,Z,yt*_e,yt/z.locationSize*rt*_e,Q)}}else if(X!==void 0){let Z=X[K];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(z.location,Z);break;case 3:n.vertexAttrib3fv(z.location,Z);break;case 4:n.vertexAttrib4fv(z.location,Z);break;default:n.vertexAttrib1fv(z.location,Z)}}}}x()}function S(){M();for(let I in i){let B=i[I];for(let D in B){let L=B[D];for(let U in L){let H=L[U];for(let X in H)h(H[X].object),delete H[X];delete L[U]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let B=i[I.id];for(let D in B){let L=B[D];for(let U in L){let H=L[U];for(let X in H)h(H[X].object),delete H[X];delete L[U]}}delete i[I.id]}function T(I){for(let B in i){let D=i[B];for(let L in D){let U=D[L];if(U[I.id]===void 0)continue;let H=U[I.id];for(let X in H)h(H[X].object),delete H[X];delete U[I.id]}}}function y(I){for(let B in i){let D=i[B],L=I.isInstancedMesh===!0?I.id:0,U=D[L];if(U!==void 0){for(let H in U){let X=U[H];for(let K in X)h(X[K].object),delete X[K];delete U[H]}delete D[L],Object.keys(D).length===0&&delete i[B]}}}function M(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:_,disableUnusedAttributes:x}}function NM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function FM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Rn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let y=T===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==rn&&T!==Cn&&!y&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:b,maxSamples:S,samples:E}}function UM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new qn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,_=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!_)r?h(null):c();else{let x=r?0:i,w=x*4,b=m.clippingState||null;l.value=b,b=h(p,u,w,d);for(let S=0;S!==w;++S)b[S]=e[S];m.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,_=null;if(g!==0){if(_=l.value,p!==!0||_===null){let m=d+g*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(_===null||_.length<m)&&(_=new Float32Array(m));for(let w=0,b=d;w!==g;++w,b+=4)o.copy(f[w]).applyMatrix4(x,a),o.normal.toArray(_,b),_[b+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,_}}var ma=4,OM=6,VM=20,zM=256,ql=new fr,e0=new Ot,tp=null,ep=0,ip=0,np=!1,kM=new N,Kr=new N,ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=kM}=r;tp=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),ip=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(tp,ep,ip),this._renderer.xr.enabled=np,t.scissorTest=!1,pa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===Zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tp=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),ip=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Zn,format:Rn,colorSpace:al,depthBuffer:!1},s=i0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i0(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=HM(r)),this._blurMaterial=WM(r,t,e),this._ggxMaterial=GM(r,t,e)}return s}_compileMaterial(t){let e=new ct(new je,t);this._renderer.compile(e,ql)}_sceneToCubeUV(t,e,i,s,r){let l=new Ri(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(e0),f.toneMapping=Jn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ct(new Ke,new $e({name:"PMREM.Background",side:Di,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,_=g.material,m=!1,x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,m=!0):(_.color.copy(e0),m=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let S=this._cubeSize;pa(s,b*S,w>2?S:0,S,S),f.setRenderTarget(s),m&&f.render(g,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===pr||t.mapping===Zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;pa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ql)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,d=f*u,{_lodMax:p}=this,g=this._sizeLods[i],_=3*g*(i>p-ma?i-p+ma:0),m=4*(this._cubeSize-g);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,pa(r,_,m,3*g,2*g),s.setRenderTarget(r),s.render(a,ql),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,pa(t,_,m,3*g,2*g),s.setRenderTarget(t),s.render(a,ql)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-ma?s-this._lodMax+ma:0),u=4*(this._cubeSize-h);pa(e,f,u,3*h,2*h),o.setRenderTarget(e),o.render(l,ql)}};function HM(n){let t=[],e=[],i=n,s=n-ma+1+OM;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,d=3,p=new Float32Array(d*u*f),g=new Float32Array(d*u*f);for(let m=0;m<f;m++){let x=m%3*2/3-1,w=m>2?0:-1,b=[x,w,0,x+2/3,w,0,x+2/3,w+1,0,x,w,0,x+2/3,w+1,0,x,w+1,0];p.set(b,d*u*m);for(let S=0;S<u;S++){let E=h[S*2]*2-1,T=h[S*2+1]*2-1;m===0?Kr.set(1,T,E):m===1?Kr.set(-E,1,-T):m===2?Kr.set(-E,T,1):m===3?Kr.set(-1,T,-E):m===4?Kr.set(-E,-1,T):Kr.set(E,T,-1),Kr.toArray(g,(m*u+S)*d)}}let _=new je;_.setAttribute("position",new Ii(p,d)),_.setAttribute("outputDirection",new Ii(g,d)),e.push(new ct(_,null)),i>ma&&i--}return{lodMeshes:e,sizeLods:t}}function i0(n,t,e){let i=new Wi(n,t,e);return i.texture.mapping=Fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function GM(n,t,e){return new Li({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:zM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Su(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function WM(n,t,e){return new Li({name:"SphericalGaussianBlur",defines:{SAMPLES:VM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Su(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function n0(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function s0(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Su(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Mu=class extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ml(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Di,blending:ms});r.uniforms.tEquirect.value=e;let o=new ct(s,r),a=e.minFilter;return e.minFilter===mr&&(e.minFilter=Bi),new Ch(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function XM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ph||d===Lh)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Mu(p.height);return g.fromEquirectangularTexture(n,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,p=d===Ph||d===Lh,g=d===pr||d===Zr;if(p||g){let _=e.get(u),m=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new ga(n)),_=p?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{let x=u.image;return p&&x&&x.height>0||g&&x&&l(x)?(i===null&&(i=new ga(n)),_=p?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function a(u,d){return d===Ph?u.mapping=pr:d===Lh&&(u.mapping=Zr),u}function l(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function qM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gr("WebGLRenderer: "+i+" extension not supported."),s}}}function YM(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,g=0;if(p===void 0)return;if(d!==null){let x=d.array;g=d.version;for(let w=0,b=x.length;w<b;w+=3){let S=x[w+0],E=x[w+1],T=x[w+2];u.push(S,E,E,T,T,S)}}else{let x=p.array;g=p.version;for(let w=0,b=x.length/3-1;w<b;w+=3){let S=w+0,E=w+1,T=w+2;u.push(S,E,E,T,T,S)}}let _=new(p.count>=65535?dl:fl)(u,1);_.version=g;let m=r.get(f);m&&t.remove(m),r.set(f,_)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function JM(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $M(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ZM(n,t,e){let i=new WeakMap,s=new Xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),g===!0&&(w=3);let b=a.attributes.position.count*w,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*S*4*f),T=new hl(E,b,S,f);T.type=Cn,T.needsUpdate=!0;let y=w*4;for(let R=0;R<f;R++){let I=_[R],B=m[R],D=x[R],L=b*S*4*R;for(let U=0;U<I.count;U++){let H=U*y;d===!0&&(s.fromBufferAttribute(I,U),E[L+H+0]=s.x,E[L+H+1]=s.y,E[L+H+2]=s.z,E[L+H+3]=0),p===!0&&(s.fromBufferAttribute(B,U),E[L+H+4]=s.x,E[L+H+5]=s.y,E[L+H+6]=s.z,E[L+H+7]=0),g===!0&&(s.fromBufferAttribute(D,U),E[L+H+8]=s.x,E[L+H+9]=s.y,E[L+H+10]=s.z,E[L+H+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new St(b,S)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function jM(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var KM={[Rd]:"LINEAR_TONE_MAPPING",[Id]:"REINHARD_TONE_MAPPING",[Bd]:"CINEON_TONE_MAPPING",[Nl]:"ACES_FILMIC_TONE_MAPPING",[Ld]:"AGX_TONE_MAPPING",[Dd]:"NEUTRAL_TONE_MAPPING",[Pd]:"CUSTOM_TONE_MAPPING"};function QM(n,t,e,i,s,r){let o=new Wi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new je;c.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new de([0,2,0,0,2,0],2));let h=new mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ct(c,h),u=new fr(-1,1,1,-1,0,1),d=null,p=null,g=!1,_,m=null,x=[],w=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let E=0;E<x.length;E++){let T=x[E];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){x=b,w=x.length>0&&x[0].isRenderPass===!0;let S=o.width,E=o.height;x.length>0&&a===null&&(a=new Wi(S,E,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new Wi(S,E,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<x.length;T++){let y=x[T];y.setSize&&y.setSize(S,E)}},this.begin=function(b,S){if(g||b.toneMapping===Jn&&x.length===0)return!1;if(m=S,S!==null){let E=S.width,T=S.height;(o.width!==E||o.height!==T)&&this.setSize(E,T)}return w===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=Jn,!0},this.hasRenderPass=function(){return w},this.end=function(b,S){b.toneMapping=_,g=!0;let E=o,T=a;for(let y=0;y<x.length;y++){let M=x[y];M.enabled!==!1&&(M.render(b,T,E,S),M.needsSwap!==!1&&(E=T,T=T===a?l:a))}if(d!==b.outputColorSpace||p!==b.toneMapping){d=b.outputColorSpace,p=b.toneMapping,h.defines={},ue.getTransfer(d)===Re&&(h.defines.SRGB_TRANSFER="");let y=KM[p];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(m),b.render(f,u),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var S0=new ji,op=new ar(1,1),w0=new hl,E0=new oh,T0=new ml,r0=[],o0=[],a0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function ya(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=r0[s];if(r===void 0&&(r=new Float32Array(s),r0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wu(n,t){let e=o0[t];e===void 0&&(e=new Int32Array(t),o0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function eA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2fv(this.addr,t),mi(e,t)}}function iA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pi(e,t))return;n.uniform3fv(this.addr,t),mi(e,t)}}function nA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4fv(this.addr,t),mi(e,t)}}function sA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;c0.set(i),n.uniformMatrix2fv(this.addr,!1,c0),mi(e,i)}}function rA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;l0.set(i),n.uniformMatrix3fv(this.addr,!1,l0),mi(e,i)}}function oA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;a0.set(i),n.uniformMatrix4fv(this.addr,!1,a0),mi(e,i)}}function aA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2iv(this.addr,t),mi(e,t)}}function cA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3iv(this.addr,t),mi(e,t)}}function hA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4iv(this.addr,t),mi(e,t)}}function uA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2uiv(this.addr,t),mi(e,t)}}function dA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3uiv(this.addr,t),mi(e,t)}}function pA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4uiv(this.addr,t),mi(e,t)}}function mA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(op.compareFunction=e.isReversedDepthBuffer()?vu:yu,r=op):r=S0,e.setTexture2D(t||r,s)}function _A(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||E0,s)}function gA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||T0,s)}function yA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||w0,s)}function vA(n){switch(n){case 5126:return tA;case 35664:return eA;case 35665:return iA;case 35666:return nA;case 35674:return sA;case 35675:return rA;case 35676:return oA;case 5124:case 35670:return aA;case 35667:case 35671:return lA;case 35668:case 35672:return cA;case 35669:case 35673:return hA;case 5125:return uA;case 36294:return fA;case 36295:return dA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return _A;case 35680:case 36300:case 36308:case 36293:return gA;case 36289:case 36303:case 36311:case 36292:return yA}}function xA(n,t){n.uniform1fv(this.addr,t)}function bA(n,t){let e=ya(t,this.size,2);n.uniform2fv(this.addr,e)}function MA(n,t){let e=ya(t,this.size,3);n.uniform3fv(this.addr,e)}function AA(n,t){let e=ya(t,this.size,4);n.uniform4fv(this.addr,e)}function SA(n,t){let e=ya(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wA(n,t){let e=ya(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function EA(n,t){let e=ya(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function TA(n,t){n.uniform1iv(this.addr,t)}function CA(n,t){n.uniform2iv(this.addr,t)}function RA(n,t){n.uniform3iv(this.addr,t)}function IA(n,t){n.uniform4iv(this.addr,t)}function BA(n,t){n.uniform1uiv(this.addr,t)}function PA(n,t){n.uniform2uiv(this.addr,t)}function LA(n,t){n.uniform3uiv(this.addr,t)}function DA(n,t){n.uniform4uiv(this.addr,t)}function NA(n,t,e){let i=this.cache,s=t.length,r=wu(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=op:o=S0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function FA(n,t,e){let i=this.cache,s=t.length,r=wu(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||E0,r[o])}function UA(n,t,e){let i=this.cache,s=t.length,r=wu(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||T0,r[o])}function OA(n,t,e){let i=this.cache,s=t.length,r=wu(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||w0,r[o])}function VA(n){switch(n){case 5126:return xA;case 35664:return bA;case 35665:return MA;case 35666:return AA;case 35674:return SA;case 35675:return wA;case 35676:return EA;case 5124:case 35670:return TA;case 35667:case 35671:return CA;case 35668:case 35672:return RA;case 35669:case 35673:return IA;case 5125:return BA;case 36294:return PA;case 36295:return LA;case 36296:return DA;case 35678:case 36198:case 36298:case 36306:case 35682:return NA;case 35679:case 36299:case 36307:return FA;case 35680:case 36300:case 36308:case 36293:return UA;case 36289:case 36303:case 36311:case 36292:return OA}}var ap=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vA(e.type)}},lp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=VA(e.type)}},cp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},sp=/(\w+)(\])?(\[|\.)?/g;function h0(n,t){n.seq.push(t),n.map[t.id]=t}function zA(n,t,e){let i=n.name,s=i.length;for(sp.lastIndex=0;;){let r=sp.exec(i),o=sp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){h0(e,c===void 0?new ap(a,n,t):new lp(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new cp(a),h0(e,f)),e=f}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);zA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function u0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var kA=37297,HA=0;function GA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var f0=new $t;function WA(n){ue._getMatrix(f0,ue.workingColorSpace,n);let t=`mat3( ${f0.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case ll:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function d0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+GA(n.getShaderSource(t),a)}else return r}function XA(n,t){let e=WA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var qA={[Rd]:"Linear",[Id]:"Reinhard",[Bd]:"Cineon",[Nl]:"ACESFilmic",[Ld]:"AgX",[Dd]:"Neutral",[Pd]:"Custom"};function YA(n,t){let e=qA[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bu=new N;function JA(){ue.getLuminanceCoefficients(bu);let n=bu.x.toFixed(4),t=bu.y.toFixed(4),e=bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $A(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jl).join(`
`)}function ZA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Jl(n){return n!==""}function p0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function m0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var KA=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(n){return n.replace(KA,t1)}var QA=new Map;function t1(n,t){let e=ne[t];if(e===void 0){let i=QA.get(t);if(i!==void 0)e=ne[i],kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return hp(e)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(n){return n.replace(e1,i1)}function i1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function g0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var n1={[Dl]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function s1(n){return n1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r1={[pr]:"ENVMAP_TYPE_CUBE",[Zr]:"ENVMAP_TYPE_CUBE",[Fl]:"ENVMAP_TYPE_CUBE_UV"};function o1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":r1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var a1={[Zr]:"ENVMAP_MODE_REFRACTION"};function l1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":a1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[I_]:"ENVMAP_BLENDING_MIX",[B_]:"ENVMAP_BLENDING_ADD"};function h1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":c1[n.combine]||"ENVMAP_BLENDING_NONE"}function u1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function f1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=s1(e),c=o1(e),h=l1(e),f=h1(e),u=u1(e),d=$A(e),p=ZA(r),g=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Jl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Jl).join(`
`),m.length>0&&(m+=`
`)):(_=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jl).join(`
`),m=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Jn?YA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,XA("linearToOutputTexel",e.outputColorSpace),JA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jl).join(`
`)),o=hp(o),o=p0(o,e),o=m0(o,e),a=hp(a),a=p0(a,e),a=m0(a,e),o=_0(o),a=_0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+_+o,b=x+m+a,S=u0(s,s.VERTEX_SHADER,w),E=u0(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(E)||"",U=B.trim(),H=D.trim(),X=L.trim(),K=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,E);else{let J=d0(s,S,"vertex"),Z=d0(s,E,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+J+`
`+Z)}else U!==""?kt("WebGLProgram: Program Info Log:",U):(H===""||X==="")&&(z=!1);z&&(I.diagnostics={runnable:K,programLog:U,vertexShader:{log:H,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(S),s.deleteShader(E),y=new _a(s,g),M=jA(s,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,kA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=HA++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var d1=0,up=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fp(t),e.set(t,i)),i}},fp=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};function p1(n){return n===gr||n===Hl||n===Gl}function m1(n,t,e,i,s,r){let o=new ul,a=new up,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,R,I,B,D){let L=I.fog,U=B.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=t.get(y.envMap||H,X),z=K&&K.mapping===Fl?K.image.height:null,J=d[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&kt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,yt=Z!==void 0?Z.length:0,wt=0;U.morphAttributes.position!==void 0&&(wt=1),U.morphAttributes.normal!==void 0&&(wt=2),U.morphAttributes.color!==void 0&&(wt=3);let be,ee,_e,Q;if(J){let Oe=gs[J];be=Oe.vertexShader,ee=Oe.fragmentShader}else{be=y.vertexShader,ee=y.fragmentShader;let Oe=a.getVertexShaderStage(y),Te=a.getFragmentShaderStage(y);a.update(y,Oe,Te),_e=Oe.id,Q=Te.id}let rt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Wt=B.isInstancedMesh===!0,vt=B.isBatchedMesh===!0,se=!!y.map,di=!!y.matcap,ae=!!K,Me=!!y.aoMap,Ue=!!y.lightMap,he=!!y.bumpMap&&y.wireframe===!1,We=!!y.normalMap,xi=!!y.displacementMap,en=!!y.emissiveMap,Ye=!!y.metalnessMap,si=!!y.roughnessMap,V=y.anisotropy>0,zi=y.clearcoat>0,Be=y.dispersion>0,P=y.retroreflectivity>0,A=y.iridescence>0,k=y.sheen>0,Y=y.transmission>0,tt=V&&!!y.anisotropyMap,ht=zi&&!!y.clearcoatMap,ut=zi&&!!y.clearcoatNormalMap,et=zi&&!!y.clearcoatRoughnessMap,st=A&&!!y.iridescenceMap,ft=A&&!!y.iridescenceThicknessMap,Dt=k&&!!y.sheenColorMap,_t=k&&!!y.sheenRoughnessMap,dt=!!y.specularMap,Nt=!!y.specularColorMap,Vt=!!y.specularIntensityMap,Qt=Y&&!!y.transmissionMap,O=Y&&!!y.thicknessMap,pt=!!y.gradientMap,nt=!!y.alphaMap,mt=y.alphaTest>0,At=!!y.alphaHash,ot=!!y.extensions,Ft=Jn;y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let Bt={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:be,fragmentShader:ee,defines:y.defines,customVertexShaderID:_e,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:vt,batchingColor:vt&&B._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&B.instanceColor!==null,instancingMorph:Wt&&B.morphTexture!==null,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:se,matcap:di,envMap:ae,envMapMode:ae&&K.mapping,envMapCubeUVHeight:z,aoMap:Me,lightMap:Ue,bumpMap:he,normalMap:We,displacementMap:xi,emissiveMap:en,normalMapObjectSpace:We&&y.normalMapType===D_,normalMapTangentSpace:We&&y.normalMapType===Wl,packedNormalMap:We&&y.normalMapType===Wl&&p1(y.normalMap.format),metalnessMap:Ye,roughnessMap:si,anisotropy:V,anisotropyMap:tt,clearcoat:zi,clearcoatMap:ht,clearcoatNormalMap:ut,clearcoatRoughnessMap:et,dispersion:Be,retroreflection:P,iridescence:A,iridescenceMap:st,iridescenceThicknessMap:ft,sheen:k,sheenColorMap:Dt,sheenRoughnessMap:_t,specularMap:dt,specularColorMap:Nt,specularIntensityMap:Vt,transmission:Y,transmissionMap:Qt,thicknessMap:O,gradientMap:pt,opaque:y.transparent===!1&&y.blending===ha&&y.alphaToCoverage===!1,alphaMap:nt,alphaTest:mt,alphaHash:At,combine:y.combine,mapUv:se&&p(y.map.channel),aoMapUv:Me&&p(y.aoMap.channel),lightMapUv:Ue&&p(y.lightMap.channel),bumpMapUv:he&&p(y.bumpMap.channel),normalMapUv:We&&p(y.normalMap.channel),displacementMapUv:xi&&p(y.displacementMap.channel),emissiveMapUv:en&&p(y.emissiveMap.channel),metalnessMapUv:Ye&&p(y.metalnessMap.channel),roughnessMapUv:si&&p(y.roughnessMap.channel),anisotropyMapUv:tt&&p(y.anisotropyMap.channel),clearcoatMapUv:ht&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:_t&&p(y.sheenRoughnessMap.channel),specularMapUv:dt&&p(y.specularMap.channel),specularColorMapUv:Nt&&p(y.specularColorMap.channel),specularIntensityMapUv:Vt&&p(y.specularIntensityMap.channel),transmissionMapUv:Qt&&p(y.transmissionMap.channel),thicknessMapUv:O&&p(y.thicknessMap.channel),alphaMapUv:nt&&p(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(We||V),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(se||nt),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&We===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Et,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:se&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===Re,decodeVideoTextureEmissive:en&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===Re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ki,flipSided:y.side===Di,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ot&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&y.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(M,y),x(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function w(y){let M=d[y.type],R;if(M){let I=gs[M];R=K_.clone(I.uniforms)}else R=y.uniforms;return R}function b(y,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new f1(n,M,y,s),c.push(R),h.set(M,R)),R}function S(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:w,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function _1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function g1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function y0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function v0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,g,_,m){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=o(u),x.groupOrder=g,x.renderOrder=u.renderOrder,x.z=_,x.group=m),t++,x}function l(u,d,p,g,_,m,x){x.reversedDepth===!0&&(_=-_);let w=a(u,d,p,g,_,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,d,p,g,_,m){let x=a(u,d,p,g,_,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,d){e.length>1&&e.sort(u||g1),i.length>1&&i.sort(d||y0),s.length>1&&s.sort(d||y0)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function y1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new v0,n.set(i,[o])):s>=r.length?(o=new v0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function v1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ot};break;case"SpotLight":e={position:new N,direction:new N,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function x1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var b1=0;function M1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function A1(n){let t=new v1,e=x1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new fe,o=new fe;function a(c){let h=0,f=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let d=0,p=0,g=0,_=0,m=0,x=0,w=0,b=0,S=0,E=0,T=0,y=0,M=0,R=0;c.sort(M1);for(let B=0,D=c.length;B<D;B++){let L=c[B],U=L.color,H=L.intensity,X=L.distance,K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===gr?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*H,f+=U.g*H,u+=U.b*H;else if(L.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(L.sh.coefficients[z],H);R++}else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Z=e.get(L);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=K;let yt=J.getViewportCount();for(let wt=0;wt<yt;wt++)i.sunShadowMatrix[g+wt]=J.getMatrix(wt),i.sunShadowCascade[g+wt]=J._cascadeData[wt];g+=yt,p++}i.sun[d]=z,d++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Z=e.get(L);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,i.directionalShadow[_]=Z,i.directionalShadowMap[_]=K,i.directionalShadowMatrix[_]=L.shadow.matrix,S++}i.directional[_]=z,_++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(U).multiplyScalar(H),z.distance=X,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[x]=z;let J=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,J.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[x]=J.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=K,T++}x++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(U).multiplyScalar(H),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=z,w++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let J=L.shadow,Z=e.get(L);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,Z.shadowCameraNear=J.camera.near,Z.shadowCameraFar=J.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=L.shadow.matrix,E++}i.point[m]=z,m++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(H),z.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[b]=z,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==d||I.directionalLength!==_||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==w||I.hemiLength!==b||I.numSunShadows!==p||I.numDirectionalShadows!==S||I.numPointShadows!==E||I.numSpotShadows!==T||I.numSpotMaps!==y||I.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=_,i.spot.length=x,i.rectArea.length=w,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,I.sunLength=d,I.directionalLength=_,I.pointLength=m,I.spotLength=x,I.rectAreaLength=w,I.hemiLength=b,I.numSunShadows=p,I.numDirectionalShadows=S,I.numPointShadows=E,I.numSpotShadows=T,I.numSpotMaps=y,I.numLightProbes=R,i.version=b1++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let b=c[x];if(b.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(b.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let S=i.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function x0(n){let t=new A1(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function o(u){e.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function S1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new x0(n),t.set(s,[a])):r>=o.length?(a=new x0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,T1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],C1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],b0=new fe,Yl=new N,rp=new N;function R1(n,t,e){let i=new ra,s=new St,r=new St,o=new Xe,a=new _h,l=new gh,c={},h=e.maxTextureSize,f={[dr]:Di,[Di]:dr,[Ki]:Ki},u=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:w1,fragmentShader:E1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ct(p,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let m=this.type;this.render=function(E,T,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;this.type===u_&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dl);let M=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ms),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=m!==this.type;D&&T.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=E.length;L<U;L++){let H=E[L],X=H.shadow;if(X===void 0){kt("WebGLShadowMap:",H,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let K=X.getFrameExtents();s.multiply(K),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,X.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=z,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ca){if(H.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Wi(s.x,s.y,{format:gr,type:Zn,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),X.map.texture.name=H.name+".shadowMap",X.map.depthTexture=new ar(s.x,s.y,Cn),X.map.depthTexture.name=H.name+".shadowMapDepth",X.map.depthTexture.format=fs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ai,X.map.depthTexture.magFilter=Ai}else H.isPointLight?(X.map=new Mu(s.x),X.map.depthTexture=new lh(s.x,$n)):(X.map=new Wi(s.x,s.y),X.map.depthTexture=new ar(s.x,s.y,$n)),X.map.depthTexture.name=H.name+".shadowMap",X.map.depthTexture.format=fs,this.type===Dl?(X.map.depthTexture.compareFunction=z?vu:yu,X.map.depthTexture.minFilter=Bi,X.map.depthTexture.magFilter=Bi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ai,X.map.depthTexture.magFilter=Ai);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let J=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();H.isPointLight!==!0&&X.updateMatrices(H,y);for(let Z=0;Z<J;Z++){let yt=X.getCamera(Z);if(H.isPointLight){let wt=X.camera,be=X.matrix,ee=H.distance||wt.far;ee!==wt.far&&(wt.far=ee,wt.updateProjectionMatrix()),Yl.setFromMatrixPosition(H.matrixWorld),wt.position.copy(Yl),rp.copy(wt.position),rp.add(T1[Z]),wt.up.copy(C1[Z]),wt.lookAt(rp),wt.updateMatrixWorld(),be.makeTranslation(-Yl.x,-Yl.y,-Yl.z),b0.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(b0,wt.coordinateSystem,wt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(X.map),n.clear());let wt=X.getViewport(Z);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),B.viewport(o)}i=X.getFrustum(Z),b(T,y,yt,H,this.type)}X.isPointLightShadow!==!0&&this.type===ca&&x(X,y),X.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(M,R,I)};function x(E,T){let y=t.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Wi(s.x,s.y,{format:gr,type:Zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,y,u,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,y,d,g,null)}function w(E,T,y,M){let R=null,I=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=y.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=R.uuid,D=T.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let U=L[D];U===void 0&&(U=R.clone(),L[D]=U,T.addEventListener("dispose",S)),R=U}if(R.visible=T.visible,R.wireframe=T.wireframe,M===ca?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:f[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=y}return R}function b(E,T,y,M,R){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===ca)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let D=t.update(E),L=E.material;if(Array.isArray(L)){let U=D.groups;for(let H=0,X=U.length;H<X;H++){let K=U[H],z=L[K.materialIndex];if(z&&z.visible){let J=w(E,z,M,R);E.onBeforeShadow(n,E,T,y,D,J,K),n.renderBufferDirect(y,null,D,J,E,K),E.onAfterShadow(n,E,T,y,D,J,K)}}}else if(L.visible){let U=w(E,L,M,R);E.onBeforeShadow(n,E,T,y,D,U,null),n.renderBufferDirect(y,null,D,U,E,null),E.onAfterShadow(n,E,T,y,D,U,null)}}let B=E.children;for(let D=0,L=B.length;D<L;D++)b(B[D],T,y,M,R)}function S(E){E.target.removeEventListener("dispose",S);for(let y in c){let M=c[y],R=E.target.uuid;R in M&&(M[R].dispose(),delete M[R])}}}function I1(n,t){function e(){let O=!1,pt=new Xe,nt=null,mt=new Xe(0,0,0,0);return{setMask:function(At){nt!==At&&!O&&(n.colorMask(At,At,At,At),nt=At)},setLocked:function(At){O=At},setClear:function(At,ot,Ft,Bt,Oe){Oe===!0&&(At*=Bt,ot*=Bt,Ft*=Bt),pt.set(At,ot,Ft,Bt),mt.equals(pt)===!1&&(n.clearColor(At,ot,Ft,Bt),mt.copy(pt))},reset:function(){O=!1,nt=null,mt.set(-1,0,0,0)}}}function i(){let O=!1,pt=!1,nt=null,mt=null,At=null;return{setReversed:function(ot){if(pt!==ot){let Ft=t.get("EXT_clip_control");ot?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;let Bt=At;At=null,this.setClear(Bt)}},getReversed:function(){return pt},setTest:function(ot){ot?rt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(ot){nt!==ot&&!O&&(n.depthMask(ot),nt=ot)},setFunc:function(ot){if(pt&&(ot=q_[ot]),mt!==ot){switch(ot){case Jc:n.depthFunc(n.NEVER);break;case $c:n.depthFunc(n.ALWAYS);break;case Zc:n.depthFunc(n.LESS);break;case Ko:n.depthFunc(n.LEQUAL);break;case jc:n.depthFunc(n.EQUAL);break;case Kc:n.depthFunc(n.GEQUAL);break;case Qc:n.depthFunc(n.GREATER);break;case th:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=ot}},setLocked:function(ot){O=ot},setClear:function(ot){At!==ot&&(At=ot,pt&&(ot=1-ot),n.clearDepth(ot))},reset:function(){O=!1,nt=null,mt=null,At=null,pt=!1}}}function s(){let O=!1,pt=null,nt=null,mt=null,At=null,ot=null,Ft=null,Bt=null,Oe=null;return{setTest:function(Te){O||(Te?rt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(Te){pt!==Te&&!O&&(n.stencilMask(Te),pt=Te)},setFunc:function(Te,Hn,ls){(nt!==Te||mt!==Hn||At!==ls)&&(n.stencilFunc(Te,Hn,ls),nt=Te,mt=Hn,At=ls)},setOp:function(Te,Hn,ls){(ot!==Te||Ft!==Hn||Bt!==ls)&&(n.stencilOp(Te,Hn,ls),ot=Te,Ft=Hn,Bt=ls)},setLocked:function(Te){O=Te},setClear:function(Te){Oe!==Te&&(n.clearStencil(Te),Oe=Te)},reset:function(){O=!1,pt=null,nt=null,mt=null,At=null,ot=null,Ft=null,Bt=null,Oe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,x=null,w=null,b=null,S=null,E=null,T=null,y=new Ot(0,0,0),M=0,R=!1,I=null,B=null,D=null,L=null,U=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,K=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=K>=2);let J=null,Z={},yt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),be=new Xe().fromArray(yt),ee=new Xe().fromArray(wt);function _e(O,pt,nt,mt){let At=new Uint8Array(4),ot=n.createTexture();n.bindTexture(O,ot),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<nt;Ft++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(pt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return ot}let Q={};Q[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(Ko),he(!1),We(Sd),rt(n.CULL_FACE),Me(ms);function rt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Et(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Wt(O,pt){return u[O]!==pt?(n.bindFramebuffer(O,pt),u[O]=pt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function vt(O,pt){let nt=p,mt=!1;if(O){nt=d.get(pt),nt===void 0&&(nt=[],d.set(pt,nt));let At=O.textures;if(nt.length!==At.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Ft=At.length;ot<Ft;ot++)nt[ot]=n.COLOR_ATTACHMENT0+ot;nt.length=At.length,mt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,mt=!0);mt&&n.drawBuffers(nt)}function se(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let di={[$r]:n.FUNC_ADD,[d_]:n.FUNC_SUBTRACT,[p_]:n.FUNC_REVERSE_SUBTRACT};di[m_]=n.MIN,di[__]=n.MAX;let ae={[g_]:n.ZERO,[y_]:n.ONE,[v_]:n.SRC_COLOR,[Td]:n.SRC_ALPHA,[w_]:n.SRC_ALPHA_SATURATE,[A_]:n.DST_COLOR,[b_]:n.DST_ALPHA,[x_]:n.ONE_MINUS_SRC_COLOR,[Cd]:n.ONE_MINUS_SRC_ALPHA,[S_]:n.ONE_MINUS_DST_COLOR,[M_]:n.ONE_MINUS_DST_ALPHA,[E_]:n.CONSTANT_COLOR,[T_]:n.ONE_MINUS_CONSTANT_COLOR,[C_]:n.CONSTANT_ALPHA,[R_]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(O,pt,nt,mt,At,ot,Ft,Bt,Oe,Te){if(O===ms){_===!0&&(Et(n.BLEND),_=!1);return}if(_===!1&&(rt(n.BLEND),_=!0),O!==f_){if(O!==m||Te!==R){if((x!==$r||S!==$r)&&(n.blendEquation(n.FUNC_ADD),x=$r,S=$r),Te)switch(O){case ha:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFunc(n.ONE,n.ONE);break;case wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ed:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",O);break}else switch(O){case ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wd:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ed:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",O);break}w=null,b=null,E=null,T=null,y.set(0,0,0),M=0,m=O,R=Te}return}At=At||pt,ot=ot||nt,Ft=Ft||mt,(pt!==x||At!==S)&&(n.blendEquationSeparate(di[pt],di[At]),x=pt,S=At),(nt!==w||mt!==b||ot!==E||Ft!==T)&&(n.blendFuncSeparate(ae[nt],ae[mt],ae[ot],ae[Ft]),w=nt,b=mt,E=ot,T=Ft),(Bt.equals(y)===!1||Oe!==M)&&(n.blendColor(Bt.r,Bt.g,Bt.b,Oe),y.copy(Bt),M=Oe),m=O,R=!1}function Ue(O,pt){O.side===Ki?Et(n.CULL_FACE):rt(n.CULL_FACE);let nt=O.side===Di;pt&&(nt=!nt),he(nt),O.blending===ha&&O.transparent===!1?Me(ms):Me(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let mt=O.stencilWrite;a.setTest(mt),mt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),en(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function We(O){O!==c_?(rt(n.CULL_FACE),O!==B&&(O===Sd?n.cullFace(n.BACK):O===h_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),B=O}function xi(O){O!==D&&(X&&n.lineWidth(O),D=O)}function en(O,pt,nt){O?(rt(n.POLYGON_OFFSET_FILL),(L!==pt||U!==nt)&&(L=pt,U=nt,o.getReversed()&&(pt=-pt),n.polygonOffset(pt,nt))):Et(n.POLYGON_OFFSET_FILL)}function Ye(O){O?rt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function si(O){O===void 0&&(O=n.TEXTURE0+H-1),J!==O&&(n.activeTexture(O),J=O)}function V(O,pt,nt){nt===void 0&&(J===null?nt=n.TEXTURE0+H-1:nt=J);let mt=Z[nt];mt===void 0&&(mt={type:void 0,texture:void 0},Z[nt]=mt),(mt.type!==O||mt.texture!==pt)&&(J!==nt&&(n.activeTexture(nt),J=nt),n.bindTexture(O,pt||Q[O]),mt.type=O,mt.texture=pt)}function zi(){let O=Z[J];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Be(){try{n.compressedTexImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function A(){try{n.texSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function k(){try{n.texSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function ht(){try{n.texStorage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function ut(){try{n.texStorage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function et(){try{n.texImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function st(){try{n.texImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function ft(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function Dt(O,pt){f[O]!==pt&&(n.pixelStorei(O,pt),f[O]=pt)}function _t(O){be.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),be.copy(O))}function dt(O){ee.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ee.copy(O))}function Nt(O,pt){let nt=c.get(pt);nt===void 0&&(nt=new WeakMap,c.set(pt,nt));let mt=nt.get(O);mt===void 0&&(mt=n.getUniformBlockIndex(pt,O.name),nt.set(O,mt))}function Vt(O,pt){let mt=c.get(pt).get(O);l.get(pt)!==mt&&(n.uniformBlockBinding(pt,mt,O.__bindingPointIndex),l.set(pt,mt))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,Z={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,x=null,w=null,b=null,S=null,E=null,T=null,y=new Ot(0,0,0),M=0,R=!1,I=null,B=null,D=null,L=null,U=null,be.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Et,bindFramebuffer:Wt,drawBuffers:vt,useProgram:se,setBlending:Me,setMaterial:Ue,setFlipSided:he,setCullFace:We,setLineWidth:xi,setPolygonOffset:en,setScissorTest:Ye,activeTexture:si,bindTexture:V,unbindTexture:zi,compressedTexImage2D:Be,compressedTexImage3D:P,texImage2D:et,texImage3D:st,pixelStorei:Dt,getParameter:ft,updateUBOMapping:Nt,uniformBlockBinding:Vt,texStorage2D:ht,texStorage3D:ut,texSubImage2D:A,texSubImage3D:k,compressedTexSubImage2D:Y,compressedTexSubImage3D:tt,scissor:_t,viewport:dt,reset:Qt}}function B1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,f=new Set,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return p?new OffscreenCanvas(P,A):cl("canvas")}function _(P,A,k){let Y=1,tt=Be(P);if((tt.width>k||tt.height>k)&&(Y=k/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ht=Math.floor(Y*tt.width),ut=Math.floor(Y*tt.height);u===void 0&&(u=g(ht,ut));let et=A?g(ht,ut):u;return et.width=ht,et.height=ut,et.getContext("2d").drawImage(P,0,0,ht,ut),kt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+ut+")."),et}else return"data"in P&&kt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,A,k,Y,tt,ht=!1){if(P!==null){if(n[P]!==void 0)return n[P];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ut;Y&&(ut=t.get("EXT_texture_norm16"),ut||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===n.RED&&(k===n.FLOAT&&(et=n.R32F),k===n.HALF_FLOAT&&(et=n.R16F),k===n.UNSIGNED_BYTE&&(et=n.R8),k===n.UNSIGNED_SHORT&&ut&&(et=ut.R16_EXT),k===n.SHORT&&ut&&(et=ut.R16_SNORM_EXT)),A===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(et=n.R8UI),k===n.UNSIGNED_SHORT&&(et=n.R16UI),k===n.UNSIGNED_INT&&(et=n.R32UI),k===n.BYTE&&(et=n.R8I),k===n.SHORT&&(et=n.R16I),k===n.INT&&(et=n.R32I)),A===n.RG&&(k===n.FLOAT&&(et=n.RG32F),k===n.HALF_FLOAT&&(et=n.RG16F),k===n.UNSIGNED_BYTE&&(et=n.RG8),k===n.UNSIGNED_SHORT&&ut&&(et=ut.RG16_EXT),k===n.SHORT&&ut&&(et=ut.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(et=n.RG8UI),k===n.UNSIGNED_SHORT&&(et=n.RG16UI),k===n.UNSIGNED_INT&&(et=n.RG32UI),k===n.BYTE&&(et=n.RG8I),k===n.SHORT&&(et=n.RG16I),k===n.INT&&(et=n.RG32I)),A===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(et=n.RGB8UI),k===n.UNSIGNED_SHORT&&(et=n.RGB16UI),k===n.UNSIGNED_INT&&(et=n.RGB32UI),k===n.BYTE&&(et=n.RGB8I),k===n.SHORT&&(et=n.RGB16I),k===n.INT&&(et=n.RGB32I)),A===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),k===n.UNSIGNED_INT&&(et=n.RGBA32UI),k===n.BYTE&&(et=n.RGBA8I),k===n.SHORT&&(et=n.RGBA16I),k===n.INT&&(et=n.RGBA32I)),A===n.RGB&&(k===n.UNSIGNED_SHORT&&ut&&(et=ut.RGB16_EXT),k===n.SHORT&&ut&&(et=ut.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),A===n.RGBA){let st=ht?ll:ue.getTransfer(tt);k===n.FLOAT&&(et=n.RGBA32F),k===n.HALF_FLOAT&&(et=n.RGBA16F),k===n.UNSIGNED_BYTE&&(et=st===Re?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ut&&(et=ut.RGBA16_EXT),k===n.SHORT&&ut&&(et=ut.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function S(P,A){let k;return P?A===null||A===$n||A===fa?k=n.DEPTH24_STENCIL8:A===Cn?k=n.DEPTH32F_STENCIL8:A===ua&&(k=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$n||A===fa?k=n.DEPTH_COMPONENT24:A===Cn?k=n.DEPTH_COMPONENT32F:A===ua&&(k=n.DEPTH_COMPONENT16),k}function E(P,A){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ai&&P.minFilter!==Bi?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=P.target;A.removeEventListener("dispose",T),M(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function y(P){let A=P.target;A.removeEventListener("dispose",y),I(A)}function M(P){let A=i.get(P);if(A.__webglInit===void 0)return;let k=P.source,Y=d.get(k);if(Y){let tt=Y[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&R(P),Object.keys(Y).length===0&&d.delete(k)}i.remove(P)}function R(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let k=P.source,Y=d.get(k);delete Y[A.__cacheKey],o.memory.textures--}function I(P){let A=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let tt=0;tt<A.__webglFramebuffer[Y].length;tt++)n.deleteFramebuffer(A.__webglFramebuffer[Y][tt]);else n.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)n.deleteFramebuffer(A.__webglFramebuffer[Y]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=P.textures;for(let Y=0,tt=k.length;Y<tt;Y++){let ht=i.get(k[Y]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(P)}let B=0;function D(){B=0}function L(){return B}function U(P){B=P}function H(){let P=B;return P>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function X(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function K(P,A){let k=i.get(P);if(P.isVideoTexture&&V(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let Y=P.image;if(Y===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(k,P,A);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+A)}function z(P,A){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Et(k,P,A);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+A)}function J(P,A){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Et(k,P,A);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+A)}function Z(P,A){let k=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&k.__version!==P.version){Wt(k,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+A)}let yt={[Qo]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[eh]:n.MIRRORED_REPEAT},wt={[Ai]:n.NEAREST,[P_]:n.NEAREST_MIPMAP_NEAREST,[Ul]:n.NEAREST_MIPMAP_LINEAR,[Bi]:n.LINEAR,[Dh]:n.LINEAR_MIPMAP_NEAREST,[mr]:n.LINEAR_MIPMAP_LINEAR},be={[F_]:n.NEVER,[k_]:n.ALWAYS,[U_]:n.LESS,[yu]:n.LEQUAL,[O_]:n.EQUAL,[vu]:n.GEQUAL,[V_]:n.GREATER,[z_]:n.NOTEQUAL};function ee(P,A){if(A.type===Cn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Bi||A.magFilter===Dh||A.magFilter===Ul||A.magFilter===mr||A.minFilter===Bi||A.minFilter===Dh||A.minFilter===Ul||A.minFilter===mr)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,yt[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,yt[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,yt[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,wt[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,wt[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,be[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ai||A.minFilter!==Ul&&A.minFilter!==mr||A.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function _e(P,A){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",T));let Y=A.source,tt=d.get(Y);tt===void 0&&(tt={},d.set(Y,tt));let ht=X(A);if(ht!==P.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[ht].usedTimes++;let ut=tt[P.__cacheKey];ut!==void 0&&(tt[P.__cacheKey].usedTimes--,ut.usedTimes===0&&R(A)),P.__cacheKey=ht,P.__webglTexture=tt[ht].texture}return k}function Q(P,A,k){return Math.floor(Math.floor(P/k)/A)}function rt(P,A,k,Y){let ht=P.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,k,Y,A.data);else{ht.sort((Dt,_t)=>Dt.start-_t.start);let ut=0;for(let Dt=1;Dt<ht.length;Dt++){let _t=ht[ut],dt=ht[Dt],Nt=_t.start+_t.count,Vt=Q(dt.start,A.width,4),Qt=Q(_t.start,A.width,4);dt.start<=Nt+1&&Vt===Qt&&Q(dt.start+dt.count-1,A.width,4)===Vt?_t.count=Math.max(_t.count,dt.start+dt.count-_t.start):(++ut,ht[ut]=dt)}ht.length=ut+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Dt=0,_t=ht.length;Dt<_t;Dt++){let dt=ht[Dt],Nt=Math.floor(dt.start/4),Vt=Math.ceil(dt.count/4),Qt=Nt%A.width,O=Math.floor(Nt/A.width),pt=Vt,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),e.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,Qt,O,pt,nt,k,Y,A.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function Et(P,A,k){let Y=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Y=n.TEXTURE_3D);let tt=_e(P,A),ht=A.source;e.bindTexture(Y,P.__webglTexture,n.TEXTURE0+k);let ut=i.get(ht);if(ht.version!==ut.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let nt=ue.getPrimaries(ue.workingColorSpace),mt=A.colorSpace===Vs?null:ue.getPrimaries(A.colorSpace),At=A.colorSpace===Vs||nt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let st=_(A.image,!1,s.maxTextureSize);st=zi(A,st);let ft=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type),_t=b(A.internalFormat,ft,Dt,A.normalized,A.colorSpace,A.isVideoTexture);ee(Y,A);let dt,Nt=A.mipmaps,Vt=A.isVideoTexture!==!0,Qt=ut.__version===void 0||tt===!0,O=ht.dataReady,pt=E(A,st);if(A.isDepthTexture)_t=S(A.format===_r,A.type),Qt&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,_t,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,_t,st.width,st.height,0,ft,Dt,null));else if(A.isDataTexture)if(Nt.length>0){Vt&&Qt&&e.texStorage2D(n.TEXTURE_2D,pt,_t,Nt[0].width,Nt[0].height);for(let nt=0,mt=Nt.length;nt<mt;nt++)dt=Nt[nt],Vt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,dt.width,dt.height,ft,Dt,dt.data):e.texImage2D(n.TEXTURE_2D,nt,_t,dt.width,dt.height,0,ft,Dt,dt.data);A.generateMipmaps=!1}else Vt?(Qt&&e.texStorage2D(n.TEXTURE_2D,pt,_t,st.width,st.height),O&&rt(A,st,ft,Dt)):e.texImage2D(n.TEXTURE_2D,0,_t,st.width,st.height,0,ft,Dt,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Vt&&Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,_t,Nt[0].width,Nt[0].height,st.depth);for(let nt=0,mt=Nt.length;nt<mt;nt++)if(dt=Nt[nt],A.format!==Rn)if(ft!==null)if(Vt){if(O)if(A.layerUpdates.size>0){let At=Jd(dt.width,dt.height,A.format,A.type);for(let ot of A.layerUpdates){let Ft=dt.data.subarray(ot*At/dt.data.BYTES_PER_ELEMENT,(ot+1)*At/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,ot,dt.width,dt.height,1,ft,Ft)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,st.depth,ft,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,_t,dt.width,dt.height,st.depth,0,dt.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,st.depth,ft,Dt,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,_t,dt.width,dt.height,st.depth,0,ft,Dt,dt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Vt&&Qt&&e.texStorage2D(n.TEXTURE_2D,pt,_t,Nt[0].width,Nt[0].height);for(let nt=0,mt=Nt.length;nt<mt;nt++)dt=Nt[nt],A.format!==Rn?ft!==null?Vt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,dt.width,dt.height,ft,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,_t,dt.width,dt.height,0,dt.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,dt.width,dt.height,ft,Dt,dt.data):e.texImage2D(n.TEXTURE_2D,nt,_t,dt.width,dt.height,0,ft,Dt,dt.data)}else if(A.isDataArrayTexture)if(Vt){if(Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,_t,st.width,st.height,st.depth),O)if(A.layerUpdates.size>0){let nt=Jd(st.width,st.height,A.format,A.type);for(let mt of A.layerUpdates){let At=st.data.subarray(mt*nt/st.data.BYTES_PER_ELEMENT,(mt+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,st.width,st.height,1,ft,Dt,At)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,Dt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,_t,st.width,st.height,st.depth,0,ft,Dt,st.data);else if(A.isData3DTexture)Vt?(Qt&&e.texStorage3D(n.TEXTURE_3D,pt,_t,st.width,st.height,st.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,Dt,st.data)):e.texImage3D(n.TEXTURE_3D,0,_t,st.width,st.height,st.depth,0,ft,Dt,st.data);else if(A.isFramebufferTexture){if(Qt)if(Vt)e.texStorage2D(n.TEXTURE_2D,pt,_t,st.width,st.height);else{let nt=st.width,mt=st.height;for(let At=0;At<pt;At++)e.texImage2D(n.TEXTURE_2D,At,_t,nt,mt,0,ft,Dt,null),nt>>=1,mt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let nt=n.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),st.parentNode!==nt){nt.appendChild(st),f.add(A),nt.onpaint=mt=>{let At=mt.changedElements;for(let ot of f)At.includes(ot.image)&&(ot.needsUpdate=!0)},nt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let At=n.RGBA,ot=n.RGBA,Ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,At,ot,Ft,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Vt&&Qt){let nt=Be(Nt[0]);e.texStorage2D(n.TEXTURE_2D,pt,_t,nt.width,nt.height)}for(let nt=0,mt=Nt.length;nt<mt;nt++)dt=Nt[nt],Vt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ft,Dt,dt):e.texImage2D(n.TEXTURE_2D,nt,_t,ft,Dt,dt);A.generateMipmaps=!1}else if(Vt){if(Qt){let nt=Be(st);e.texStorage2D(n.TEXTURE_2D,pt,_t,nt.width,nt.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Dt,st)}else e.texImage2D(n.TEXTURE_2D,0,_t,ft,Dt,st);m(A)&&x(Y),ut.__version=ht.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Wt(P,A,k){if(A.image.length!==6)return;let Y=_e(P,A),tt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);let ht=i.get(tt);if(tt.version!==ht.__version||Y===!0){e.activeTexture(n.TEXTURE0+k);let ut=ue.getPrimaries(ue.workingColorSpace),et=A.colorSpace===Vs?null:ue.getPrimaries(A.colorSpace),st=A.colorSpace===Vs||ut===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ft=A.isCompressedTexture||A.image[0].isCompressedTexture,Dt=A.image[0]&&A.image[0].isDataTexture,_t=[];for(let ot=0;ot<6;ot++)!ft&&!Dt?_t[ot]=_(A.image[ot],!0,s.maxCubemapSize):_t[ot]=Dt?A.image[ot].image:A.image[ot],_t[ot]=zi(A,_t[ot]);let dt=_t[0],Nt=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type),Qt=b(A.internalFormat,Nt,Vt,A.normalized,A.colorSpace),O=A.isVideoTexture!==!0,pt=ht.__version===void 0||Y===!0,nt=tt.dataReady,mt=E(A,dt);ee(n.TEXTURE_CUBE_MAP,A);let At;if(ft){O&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Qt,dt.width,dt.height);for(let ot=0;ot<6;ot++){At=_t[ot].mipmaps;for(let Ft=0;Ft<At.length;Ft++){let Bt=At[Ft];A.format!==Rn?Nt!==null?O?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft,0,0,Bt.width,Bt.height,Nt,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft,Qt,Bt.width,Bt.height,0,Bt.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft,0,0,Bt.width,Bt.height,Nt,Vt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft,Qt,Bt.width,Bt.height,0,Nt,Vt,Bt.data)}}}else{if(At=A.mipmaps,O&&pt){At.length>0&&mt++;let ot=Be(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Dt){O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,_t[ot].width,_t[ot].height,Nt,Vt,_t[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Qt,_t[ot].width,_t[ot].height,0,Nt,Vt,_t[ot].data);for(let Ft=0;Ft<At.length;Ft++){let Oe=At[Ft].image[ot].image;O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft+1,0,0,Oe.width,Oe.height,Nt,Vt,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft+1,Qt,Oe.width,Oe.height,0,Nt,Vt,Oe.data)}}else{O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Nt,Vt,_t[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Qt,Nt,Vt,_t[ot]);for(let Ft=0;Ft<At.length;Ft++){let Bt=At[Ft];O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft+1,0,0,Nt,Vt,Bt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft+1,Qt,Nt,Vt,Bt.image[ot])}}}m(A)&&x(n.TEXTURE_CUBE_MAP),ht.__version=tt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function vt(P,A,k,Y,tt,ht){let ut=r.convert(k.format,k.colorSpace),et=r.convert(k.type),st=b(k.internalFormat,ut,et,k.normalized,k.colorSpace),ft=i.get(A),Dt=i.get(k);if(Dt.__renderTarget=A,!ft.__hasExternalTextures){let _t=Math.max(1,A.width>>ht),dt=Math.max(1,A.height>>ht);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,st,_t,dt,A.depth,0,ut,et,null):e.texImage2D(tt,ht,st,_t,dt,0,ut,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),si(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,tt,Dt.__webglTexture,0,Ye(A)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,tt,Dt.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(P,A,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let Y=A.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,ht=S(A.stencilBuffer,tt),ut=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;si(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(A),ht,A.width,A.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(A),ht,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ht,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,P)}else{let Y=A.textures;for(let tt=0;tt<Y.length;tt++){let ht=Y[tt],ut=r.convert(ht.format,ht.colorSpace),et=r.convert(ht.type),st=b(ht.internalFormat,ut,et,ht.normalized,ht.colorSpace);si(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(A),st,A.width,A.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(A),st,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,st,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function di(P,A,k){let Y=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(A.depthTexture);if(tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Y){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,A.depthTexture.addEventListener("dispose",T)),tt.__webglTexture===void 0){tt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),ee(n.TEXTURE_CUBE_MAP,A.depthTexture);let ft=r.convert(A.depthTexture.format),Dt=r.convert(A.depthTexture.type),_t;A.depthTexture.format===fs?_t=n.DEPTH_COMPONENT24:A.depthTexture.format===_r&&(_t=n.DEPTH24_STENCIL8);for(let dt=0;dt<6;dt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,_t,A.width,A.height,0,ft,Dt,null)}}else K(A.depthTexture,0);let ht=tt.__webglTexture,ut=Ye(A),et=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,st=A.depthTexture.format===_r?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===fs)si(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,ht,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,st,et,ht,0);else if(A.depthTexture.format===_r)si(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,ht,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,st,et,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let A=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let Y=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Y){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=Y}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(k)for(let Y=0;Y<6;Y++)di(A.__webglFramebuffer[Y],P,Y);else{let Y=P.texture.mipmaps;Y&&Y.length>0?di(A.__webglFramebuffer[0],P,0):di(A.__webglFramebuffer,P,0)}else if(k){A.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Y]),A.__webglDepthbuffer[Y]===void 0)A.__webglDepthbuffer[Y]=n.createRenderbuffer(),se(A.__webglDepthbuffer[Y],P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ht)}}else{let Y=P.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),se(A.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ht)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(P,A,k){let Y=i.get(P);A!==void 0&&vt(Y.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ae(P)}function Ue(P){let A=P.texture,k=i.get(P),Y=i.get(A);P.addEventListener("dispose",y);let tt=P.textures,ht=P.isWebGLCubeRenderTarget===!0,ut=tt.length>1;if(ut||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=A.version,o.memory.textures++),ht){k.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[et]=[];for(let st=0;st<A.mipmaps.length;st++)k.__webglFramebuffer[et][st]=n.createFramebuffer()}else k.__webglFramebuffer[et]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)k.__webglFramebuffer[et]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ut)for(let et=0,st=tt.length;et<st;et++){let ft=i.get(tt[et]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&si(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let et=0;et<tt.length;et++){let st=tt[et];k.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[et]);let ft=r.convert(st.format,st.colorSpace),Dt=r.convert(st.type),_t=b(st.internalFormat,ft,Dt,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),dt=Ye(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,_t,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,k.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),se(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),ee(n.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps&&A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)vt(k.__webglFramebuffer[et][st],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,st);else vt(k.__webglFramebuffer[et],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);m(A)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let et=0,st=tt.length;et<st;et++){let ft=tt[et],Dt=i.get(ft),_t=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,Dt.__webglTexture),ee(_t,ft),vt(k.__webglFramebuffer,P,ft,n.COLOR_ATTACHMENT0+et,_t,0),m(ft)&&x(_t)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,Y.__webglTexture),ee(et,A),A.mipmaps&&A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)vt(k.__webglFramebuffer[st],P,A,n.COLOR_ATTACHMENT0,et,st);else vt(k.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,et,0);m(A)&&x(et),e.unbindTexture()}P.depthBuffer&&ae(P)}function he(P){let A=P.textures;for(let k=0,Y=A.length;k<Y;k++){let tt=A[k];if(m(tt)){let ht=w(P),ut=i.get(tt).__webglTexture;e.bindTexture(ht,ut),x(ht),e.unbindTexture()}}}let We=[],xi=[];function en(P){if(P.samples>0){if(si(P)===!1){let A=P.textures,k=P.width,Y=P.height,tt=n.COLOR_BUFFER_BIT,ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(P),et=A.length>1;if(et)for(let ft=0;ft<A.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);let st=P.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ft=0;ft<A.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[ft]);let Dt=i.get(A[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,tt,n.NEAREST),l===!0&&(We.length=0,xi.length=0,We.push(n.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(We.push(ht),xi.push(ht),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xi)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let ft=0;ft<A.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,ut.__webglColorRenderbuffer[ft]);let Dt=i.get(A[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ye(P){return Math.min(s.maxSamples,P.samples)}function si(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function V(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function zi(P,A){let k=P.colorSpace,Y=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==al&&k!==Vs&&(ue.getTransfer(k)===Re?(Y!==Rn||tt!==rn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",k)),A}function Be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=D,this.getTextureUnits=L,this.setTextureUnits=U,this.setTexture2D=K,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=Z,this.rebindTextures=Me,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=si,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function P1(n,t){function e(i,s=Vs){let r,o=ue.getTransfer(s);if(i===rn)return n.UNSIGNED_BYTE;if(i===Fh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fd)return n.BYTE;if(i===Ud)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===Nh)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===zd)return n.ALPHA;if(i===kd)return n.RGB;if(i===Rn)return n.RGBA;if(i===fs)return n.DEPTH_COMPONENT;if(i===_r)return n.DEPTH_STENCIL;if(i===Oh)return n.RED;if(i===Vh)return n.RED_INTEGER;if(i===gr)return n.RG;if(i===zh)return n.RG_INTEGER;if(i===kh)return n.RGBA_INTEGER;if(i===Ol||i===Vl||i===zl||i===kl)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hh||i===Gh||i===Wh||i===Xh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qh||i===Yh||i===Jh||i===$h||i===Zh||i===Hl||i===jh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qh||i===Yh)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$h)return r.COMPRESSED_R11_EAC;if(i===Zh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hl)return r.COMPRESSED_RG11_EAC;if(i===jh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kh||i===Qh||i===tu||i===eu||i===iu||i===nu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===iu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===su)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ru)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ou)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===au)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fu||i===du||i===pu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fu)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mu||i===_u||i===Gl||i===gu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===mu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`,dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new gl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Li({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ct(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pp=class extends ds{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",_=new dp,m={},x=e.getContextAttributes(),w=null,b=null,S=[],E=[],T=new St,y=null,M=null,R=new Ri;R.viewport=new Xe;let I=new Ri;I.viewport=new Xe;let B=[R,I],D=new Rh,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=S[Q];return rt===void 0&&(rt=new na,S[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=S[Q];return rt===void 0&&(rt=new na,S[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=S[Q];return rt===void 0&&(rt=new na,S[Q]=rt),rt.getHandSpace()};function H(Q){let rt=E.indexOf(Q.inputSource);if(rt===-1)return;let Et=S[rt];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,c||o),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",K);for(let Q=0;Q<S.length;Q++){let rt=E[Q];rt!==null&&(E[Q]=null,S[Q].disconnect(rt))}L=null,U=null,_.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(w),d=null,u=null,f=null,s=null,b=null,_e.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(T.width,T.height,!1),M!==null){let Q=M.camera;Q.fov=M.fov,Q.zoom=M.zoom,Q.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Wt=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=x.stencil?_r:fs,Wt=x.stencil?fa:$n);let se={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(se),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Wi(u.textureWidth,u.textureHeight,{format:Rn,type:rn,depthTexture:new ar(u.textureWidth,u.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Wi(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Q){for(let rt=0;rt<Q.removed.length;rt++){let Et=Q.removed[rt],Wt=E.indexOf(Et);Wt>=0&&(E[Wt]=null,S[Wt].disconnect(Et))}for(let rt=0;rt<Q.added.length;rt++){let Et=Q.added[rt],Wt=E.indexOf(Et);if(Wt===-1){for(let se=0;se<S.length;se++)if(se>=E.length){E.push(Et),Wt=se;break}else if(E[se]===null){E[se]=Et,Wt=se;break}if(Wt===-1)break}let vt=S[Wt];vt&&vt.connect(Et)}}let z=new N,J=new N;function Z(Q,rt,Et){z.setFromMatrixPosition(rt.matrixWorld),J.setFromMatrixPosition(Et.matrixWorld);let Wt=z.distanceTo(J),vt=rt.projectionMatrix.elements,se=Et.projectionMatrix.elements,di=vt[14]/(vt[10]-1),ae=vt[14]/(vt[10]+1),Me=(vt[9]+1)/vt[5],Ue=(vt[9]-1)/vt[5],he=(vt[8]-1)/vt[0],We=(se[8]+1)/se[0],xi=di*he,en=di*We,Ye=Wt/(-he+We),si=Ye*-he;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(si),Q.translateZ(Ye),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),vt[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let V=di+Ye,zi=ae+Ye,Be=xi-si,P=en+(Wt-si),A=Me*ae/zi*V,k=Ue*ae/zi*V;Q.projectionMatrix.makePerspective(Be,P,A,k,V,zi),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function yt(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let rt=Q.near,Et=Q.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),D.near=I.near=R.near=rt,D.far=I.far=R.far=Et,(L!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,U=D.far),D.layers.mask=Q.layers.mask|6,R.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Wt=Q.parent,vt=D.cameras;yt(D,Wt);for(let se=0;se<vt.length;se++)yt(vt[se],Wt);vt.length===2?Z(D,R,I):D.projectionMatrix.copy(R.projectionMatrix),M===null&&Q.isPerspectiveCamera&&(M={camera:Q,fov:Q.fov,zoom:Q.zoom}),wt(Q,D,Wt)};function wt(Q,rt,Et){Et===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=nh*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(D)},this.getCameraTexture=function(Q){return m[Q]};let be=null;function ee(Q,rt){if(h=rt.getViewerPose(c||o),p=rt,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Wt=!1;Et.length!==D.cameras.length&&(D.cameras.length=0,Wt=!0);for(let ae=0;ae<Et.length;ae++){let Me=Et[ae],Ue=null;if(d!==null)Ue=d.getViewport(Me);else{let We=f.getViewSubImage(u,Me);Ue=We.viewport,ae===0&&(t.setRenderTargetTextures(b,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(b))}let he=B[ae];he===void 0&&(he=new Ri,he.layers.enable(ae),he.viewport=new Xe,B[ae]=he),he.matrix.fromArray(Me.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Me.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ae===0&&(D.matrix.copy(he.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Wt===!0&&D.cameras.push(he)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let ae=f.getDepthInformation(Et[0]);ae&&ae.isValid&&ae.texture&&_.init(ae,s.renderState)}if(vt&&vt.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let ae=0;ae<Et.length;ae++){let Me=Et[ae].camera;if(Me){let Ue=m[Me];Ue||(Ue=new gl,m[Me]=Ue);let he=f.getCameraImage(Me);Ue.sourceTexture=he}}}}for(let Et=0;Et<S.length;Et++){let Wt=E[Et],vt=S[Et];Wt!==null&&vt!==void 0&&vt.update(Wt,rt,c||o)}be&&be(Q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let _e=new M0;_e.setAnimationLoop(ee),this.setAnimationLoop=function(Q){be=Q},this.dispose=function(){}}},N1=new fe,C0=new $t;C0.set(-1,0,0,0,1,0,0,0,1);function F1(n,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,Xd(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,x,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),f(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),u(_,m),m.isMeshPhysicalMaterial&&d(_,m,b)):m.isMeshMatcapMaterial?(r(_,m),p(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),g(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&a(_,m)):m.isPointsMaterial?l(_,m,x,w):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Di&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Di&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let x=t.get(m),w=x.envMap,b=x.envMapRotation;w&&(_.envMap.value=w,_.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(C0),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function a(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,x,w){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*x,_.scale.value=w*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function f(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function u(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function d(_,m,x){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Di&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function g(_,m){let x=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let E=S.program;i.uniformBlockBinding(b,E)}function c(b,S){let E=s[b.id];E===void 0&&(_(b),E=h(b),s[b.id]=E,b.addEventListener("dispose",x));let T=S.program;i.updateUBOMapping(b,T);let y=t.render.frame;r[b.id]!==y&&(u(b),r[b.id]=y)}function h(b){let S=f();b.__bindingPointIndex=S;let E=n.createBuffer(),T=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,E),E}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return Gt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let S=s[b.id],E=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,M=E.length;y<M;y++){let R=E[y];if(Array.isArray(R))for(let I=0,B=R.length;I<B;I++)d(R[I],y,I,T);else d(R,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,S,E,T){if(g(b,S,E,T)===!0){let y=b.__offset,M=b.value;if(Array.isArray(M)){let R=0;for(let I=0;I<M.length;I++){let B=M[I],D=m(B);p(B,b.__data,R),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(R+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(M,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function p(b,S,E){typeof b=="number"||typeof b=="boolean"?S[0]=b:b.isMatrix3?(S[0]=b.elements[0],S[1]=b.elements[1],S[2]=b.elements[2],S[3]=0,S[4]=b.elements[3],S[5]=b.elements[4],S[6]=b.elements[5],S[7]=0,S[8]=b.elements[6],S[9]=b.elements[7],S[10]=b.elements[8],S[11]=0):ArrayBuffer.isView(b)?S.set(new b.constructor(b.buffer,b.byteOffset,S.length)):b.toArray(S,E)}function g(b,S,E,T){let y=b.value,M=S+"_"+E;if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let R=T[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function _(b){let S=b.uniforms,E=0,T=16;for(let M=0,R=S.length;M<R;M++){let I=Array.isArray(S[M])?S[M]:[S[M]];for(let B=0,D=I.length;B<D;B++){let L=I[B],U=Array.isArray(L.value)?L.value:[L.value];for(let H=0,X=U.length;H<X;H++){let K=U[H],z=m(K),J=E%T,Z=J%z.boundary,yt=J+Z;E+=Z,yt!==0&&T-yt<z.storage&&(E+=T-yt),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=E,E+=z.storage}}}let y=E%T;return y>0&&(E+=T-y),b.__size=E,b.__cache={},this}function m(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",b),S}function x(b){let S=b.target;S.removeEventListener("dispose",x);let E=o.indexOf(S.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function w(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:w}}var O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_s=null;function V1(){return _s===null&&(_s=new pl(O1,16,16,gr,Zn),_s.name="DFG_LUT",_s.minFilter=Bi,_s.magFilter=Bi,_s.wrapS=us,_s.wrapT=us,_s.generateMipmaps=!1,_s.needsUpdate=!0),_s}var Au=class{constructor(t={}){let{canvas:e=G_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=rn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=d,_=new Set([kh,zh,Vh]),m=new Set([rn,$n,ua,fa,Fh,Uh]),x=new Uint32Array(4),w=new Int32Array(4),b=new N,S=null,E=null,T=[],y=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,B=null,D=null,L=null,U=null;this._outputColorSpace=Mi;let H=0,X=0,K=null,z=-1,J=null,Z=new Xe,yt=new Xe,wt=null,be=new Ot(0),ee=0,_e=e.width,Q=e.height,rt=1,Et=null,Wt=null,vt=new Xe(0,0,_e,Q),se=new Xe(0,0,_e,Q),di=!1,ae=new ra,Me=!1,Ue=!1,he=new fe,We=new N,xi=new Xe,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function si(){return K===null?rt:1}let V=i;function zi(C,F){return e.getContext(C,F)}let Be,P,A,k,Y,tt,ht,ut,et,st,ft,Dt,_t,dt,Nt,Vt,Qt,O,pt,nt,mt,At,ot;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Te,!1),e.addEventListener("webglcontextcreationerror",Hn,!1),V===null){let F="webgl2";if(V=zi(F,C),V===null)throw zi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(C){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",Hn,!1),Gt("WebGLRenderer: "+C.message),C}function Ft(){Be=new qM(V),Be.init(),mt=new P1(V,Be),P=new FM(V,Be,t,mt),A=new I1(V,Be),P.reversedDepthBuffer&&u&&A.buffers.depth.setReversed(!0),D=V.createFramebuffer(),L=V.createFramebuffer(),U=V.createFramebuffer(),k=new $M(V),Y=new _1,tt=new B1(V,Be,A,Y,P,mt,k),ht=new XM(R),ut=new jv(V),At=new DM(V,ut),et=new YM(V,ut,k,At),st=new jM(V,et,ut,At,k),O=new ZM(V,P,tt),Nt=new UM(Y),ft=new m1(R,ht,Be,P,At,Nt),Dt=new F1(R,Y),_t=new y1,dt=new S1(Be),Qt=new LM(R,ht,A,st,p,l),Vt=new R1(R,st,P),ot=new U1(V,k,P,A),pt=new NM(V,Be,k),nt=new JM(V,Be,k),k.programs=ft.programs,R.capabilities=P,R.extensions=Be,R.properties=Y,R.renderLists=_t,R.shadowMap=Vt,R.state=A,R.info=k}g!==rn&&(M=new QM(g,e.width,e.height,a,s,r));let Bt=new pp(R,V);this.xr=Bt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=Be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(C){C!==void 0&&(rt=C,this.setSize(_e,Q,!1))},this.getSize=function(C){return C.set(_e,Q)},this.setSize=function(C,F,$=!0){if(Bt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=C,Q=F,e.width=Math.floor(C*rt),e.height=Math.floor(F*rt),$===!0&&(e.style.width=C+"px",e.style.height=F+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(_e*rt,Q*rt).floor()},this.setDrawingBufferSize=function(C,F,$){_e=C,Q=F,rt=$,e.width=Math.floor(C*$),e.height=Math.floor(F*$),this.setViewport(0,0,C,F)},this.setEffects=function(C){if(g===rn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let F=0;F<C.length;F++)if(C[F].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Z)},this.getViewport=function(C){return C.copy(vt)},this.setViewport=function(C,F,$,G){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,F,$,G),A.viewport(Z.copy(vt).multiplyScalar(rt).round())},this.getScissor=function(C){return C.copy(se)},this.setScissor=function(C,F,$,G){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,F,$,G),A.scissor(yt.copy(se).multiplyScalar(rt).round())},this.getScissorTest=function(){return di},this.setScissorTest=function(C){A.setScissorTest(di=C)},this.setOpaqueSort=function(C){Et=C},this.setTransparentSort=function(C){Wt=C},this.getClearColor=function(C){return C.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(C=!0,F=!0,$=!0){let G=0;if(C){let W=!1;if(K!==null){let Mt=K.texture.format;W=_.has(Mt)}if(W){let Mt=K.texture.type,Ct=m.has(Mt),xt=Qt.getClearColor(),Rt=Qt.getClearAlpha(),Pt=xt.r,ie=xt.g,le=xt.b;Ct?(x[0]=Pt,x[1]=ie,x[2]=le,x[3]=Rt,V.clearBufferuiv(V.COLOR,0,x)):(w[0]=Pt,w[1]=ie,w[2]=le,w[3]=Rt,V.clearBufferiv(V.COLOR,0,w))}else G|=V.COLOR_BUFFER_BIT}F&&(G|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&V.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",Hn,!1),Qt.dispose(),_t.dispose(),dt.dispose(),Y.dispose(),ht.dispose(),st.dispose(),At.dispose(),ot.dispose(),ft.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Sm),Bt.removeEventListener("sessionend",wm),Or.stop()};function Oe(C){C.preventDefault(),Gd("WebGLRenderer: Context Lost."),I=!0}function Te(){Gd("WebGLRenderer: Context Restored."),I=!1;let C=k.autoReset,F=Vt.enabled,$=Vt.autoUpdate,G=Vt.needsUpdate,W=Vt.type;Ft(),k.autoReset=C,Vt.enabled=F,Vt.autoUpdate=$,Vt.needsUpdate=G,Vt.type=W}function Hn(C){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ls(C){let F=C.target;F.removeEventListener("dispose",ls),By(F)}function By(C){Py(C),Y.remove(C)}function Py(C){let F=Y.get(C).programs;F!==void 0&&(F.forEach(function($){ft.releaseProgram($)}),C.isShaderMaterial&&ft.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,$,G,W,Mt){F===null&&(F=en);let Ct=W.isMesh&&W.matrixWorld.determinantAffine()<0,xt=Ny(C,F,$,G,W);A.setMaterial(G,Ct);let Rt=$.index,Pt=1;if(G.wireframe===!0){if(Rt=et.getWireframeAttribute($),Rt===void 0)return;Pt=2}let ie=$.drawRange,le=$.attributes.position,It=ie.start*Pt,Ce=(ie.start+ie.count)*Pt;Mt!==null&&(It=Math.max(It,Mt.start*Pt),Ce=Math.min(Ce,(Mt.start+Mt.count)*Pt)),Rt!==null?(It=Math.max(It,0),Ce=Math.min(Ce,Rt.count)):le!=null&&(It=Math.max(It,0),Ce=Math.min(Ce,le.count));let ri=Ce-It;if(ri<0||ri===1/0)return;At.setup(W,G,xt,$,Rt);let ze,De=pt;if(Rt!==null&&(ze=ut.get(Rt),De=nt,De.setIndex(ze)),W.isMesh)G.wireframe===!0?(A.setLineWidth(G.wireframeLinewidth*si()),De.setMode(V.LINES)):De.setMode(V.TRIANGLES);else if(W.isLine){let ki=G.linewidth;ki===void 0&&(ki=1),A.setLineWidth(ki*si()),W.isLineSegments?De.setMode(V.LINES):W.isLineLoop?De.setMode(V.LINE_LOOP):De.setMode(V.LINE_STRIP)}else W.isPoints?De.setMode(V.POINTS):W.isSprite&&De.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))De.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ki=W._multiDrawStarts,Tt=W._multiDrawCounts,Zi=W._multiDrawCount,xe=Rt?ut.get(Rt).bytesPerElement:1,An=Y.get(G).currentProgram.getUniforms();for(let cs=0;cs<Zi;cs++)An.setValue(V,"_gl_DrawID",cs),De.render(ki[cs]/xe,Tt[cs])}else if(W.isInstancedMesh)De.renderInstances(It,ri,W.count);else if($.isInstancedBufferGeometry){let ki=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Tt=Math.min($.instanceCount,ki);De.renderInstances(It,ri,Tt)}else De.render(It,ri)};function Am(C,F,$,G){B!==null&&C.isNodeMaterial&&B.setObject(G,C),Me===!0&&Nt.setState(C,$,!1),C.transparent===!0&&C.side===Ki&&C.forceSinglePass===!1?(C.side=Di,C.needsUpdate=!0,Ac(C,F,G),C.side=dr,C.needsUpdate=!0,Ac(C,F,G),C.side=Ki):Ac(C,F,G)}this.compile=function(C,F,$=null){$===null&&($=C),B!==null&&B.renderStart(C,F,$),E=dt.get($),E.init(F),y.push(E),$.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Ue=this.localClippingEnabled,Me=Nt.init(this.clippingPlanes,Ue),Me===!0&&Nt.setGlobalState(this.clippingPlanes,F),B!==null&&Vt.render(E.state.shadowsArray,$,F);let G=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let xt=Mt[Ct];Am(xt,$,F,W),G.add(xt)}else Am(Mt,$,F,W),G.add(Mt)}),E=y.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(C,F,$=null){let G=this.compile(C,F,$);return new Promise(W=>{function Mt(){if(G.forEach(function(Ct){let Rt=Y.get(Ct).currentProgram;(Rt===void 0||Rt.isReady())&&G.delete(Ct)}),G.size===0){W(C);return}setTimeout(Mt,10)}Be.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Vf=null;function Ly(C){Vf&&Vf(C)}function Sm(){Or.stop()}function wm(){Or.start()}let Or=new M0;Or.setAnimationLoop(Ly),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(C){Vf=C,Bt.setAnimationLoop(C),C===null?Or.stop():Or.start()},Bt.addEventListener("sessionstart",Sm),Bt.addEventListener("sessionend",wm),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(C,F);let $=Bt.enabled===!0&&Bt.isPresenting===!0,G=M!==null&&(K===null||$)&&M.begin(R,K);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(F),F=Bt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,F,K),E=dt.get(C,y.length),E.init(F),E.state.textureUnits=tt.getTextureUnits(),y.push(E),he.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ae.setFromProjectionMatrix(he,Yn,F.reversedDepth),Ue=this.localClippingEnabled,Me=Nt.init(this.clippingPlanes,Ue),S=_t.get(C,T.length),S.init(),T.push(S),Bt.enabled===!0&&Bt.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&zf(Ct,F,-1/0,R.sortObjects)}zf(C,F,0,R.sortObjects),S.finish(),B!==null&&B.updateLights(E.state.lightsArray),R.sortObjects===!0&&S.sort(Et,Wt),Ye=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Ye&&Qt.addToRenderList(S,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Me===!0&&Nt.beginShadows();let W=E.state.shadowsArray;if(Vt.render(W,C,F),Me===!0&&Nt.endShadows(),(G&&M.hasRenderPass())===!1){let Ct=S.opaque,xt=S.transmissive;if(E.setupLights(),F.isArrayCamera){let Rt=F.cameras;if(xt.length>0)for(let Pt=0,ie=Rt.length;Pt<ie;Pt++){let le=Rt[Pt];Tm(Ct,xt,C,le)}Ye&&Qt.render(C);for(let Pt=0,ie=Rt.length;Pt<ie;Pt++){let le=Rt[Pt];Em(S,C,le,le.viewport)}}else xt.length>0&&Tm(Ct,xt,C,F),Ye&&Qt.render(C),Em(S,C,F)}K!==null&&X===0&&(tt.updateMultisampleRenderTarget(K),tt.updateRenderTargetMipmap(K)),G&&M.end(R),C.isScene===!0&&C.onAfterRender(R,C,F),At.resetDefaultState(),z=-1,J=null,y.pop(),y.length>0?(E=y[y.length-1],tt.setTextureUnits(E.state.textureUnits),Me===!0&&Nt.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,T.pop(),T.length>0?S=T[T.length-1]:S=null,B!==null&&B.renderEnd()};function zf(C,F,$,G){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLightProbeGrid)E.pushLightProbeGrid(C);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(ae)){G&&xi.setFromMatrixPosition(C.matrixWorld).applyMatrix4(he);let Ct=st.update(C),xt=C.material;xt.visible&&S.push(C,Ct,xt,$,xi.z,null,F)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(ae))){let Ct=st.update(C),xt=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xi.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),xi.copy(Ct.boundingSphere.center)),xi.applyMatrix4(C.matrixWorld).applyMatrix4(he)),Array.isArray(xt)){let Rt=Ct.groups;for(let Pt=0,ie=Rt.length;Pt<ie;Pt++){let le=Rt[Pt],It=xt[le.materialIndex];It&&It.visible&&S.push(C,Ct,It,$,xi.z,le,F)}}else xt.visible&&S.push(C,Ct,xt,$,xi.z,null,F)}}let Mt=C.children;for(let Ct=0,xt=Mt.length;Ct<xt;Ct++)zf(Mt[Ct],F,$,G)}function Em(C,F,$,G){let{opaque:W,transmissive:Mt,transparent:Ct}=C;E.setupLightsView($),Me===!0&&Nt.setGlobalState(R.clippingPlanes,$),G&&A.viewport(Z.copy(G)),W.length>0&&Mc(W,F,$),Mt.length>0&&Mc(Mt,F,$),Ct.length>0&&Mc(Ct,F,$),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Tm(C,F,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let It=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Wi(1,1,{generateMipmaps:!0,type:It?Zn:rn,minFilter:mr,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[G.id],Ct=G.viewport||Z;Mt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),Rt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(Mt),R.getClearColor(be),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),Ye&&Qt.render($);let ie=R.toneMapping;R.toneMapping=Jn;let le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),Me===!0&&Nt.setGlobalState(R.clippingPlanes,G),Mc(C,$,G),tt.updateMultisampleRenderTarget(Mt),tt.updateRenderTargetMipmap(Mt),Be.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Ce=0,ri=F.length;Ce<ri;Ce++){let ze=F[Ce],{object:De,geometry:ki,material:Tt,group:Zi}=ze;if(Tt.side===Ki&&De.layers.test(G.layers)){let xe=Tt.side;Tt.side=Di,Tt.needsUpdate=!0,Cm(De,$,G,ki,Tt,Zi),Tt.side=xe,Tt.needsUpdate=!0,It=!0}}It===!0&&(tt.updateMultisampleRenderTarget(Mt),tt.updateRenderTargetMipmap(Mt))}R.setRenderTarget(xt,Rt,Pt),R.setClearColor(be,ee),le!==void 0&&(G.viewport=le),R.toneMapping=ie}function Mc(C,F,$){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Mt=C.length;W<Mt;W++){let Ct=C[W],{object:xt,geometry:Rt,group:Pt}=Ct,ie=Ct.material;ie.allowOverride===!0&&G!==null&&(ie=G),xt.layers.test($.layers)&&Cm(xt,F,$,Rt,ie,Pt)}}function Cm(C,F,$,G,W,Mt){B!==null&&W.isNodeMaterial&&B.setObject(C,W),C.onBeforeRender(R,F,$,G,W,Mt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(R,F,$,G,C,Mt),W.transparent===!0&&W.side===Ki&&W.forceSinglePass===!1?(W.side=Di,W.needsUpdate=!0,R.renderBufferDirect($,F,G,W,C,Mt),W.side=dr,W.needsUpdate=!0,R.renderBufferDirect($,F,G,W,C,Mt),W.side=Ki):R.renderBufferDirect($,F,G,W,C,Mt),C.onAfterRender(R,F,$,G,W,Mt)}function Ac(C,F,$){F.isScene!==!0&&(F=en);let G=Y.get(C),W=E.state.lights,Mt=E.state.shadowsArray,Ct=W.state.version,xt=ft.getParameters(C,W.state,Mt,F,$,E.state.lightProbeGridArray),Rt=ft.getProgramCacheKey(xt),Pt=G.programs;G.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let ie=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;G.envMap=ht.get(C.envMap||G.environment,ie),G.envMapRotation=G.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,Pt===void 0&&(C.addEventListener("dispose",ls),Pt=new Map,G.programs=Pt);let le=Pt.get(Rt);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===Ct)return Im(C,xt),le}else xt.uniforms=ft.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,$,xt),C.onBeforeCompile(xt,R),le=ft.acquireProgram(xt,Rt),Pt.set(Rt,le),G.uniforms=xt.uniforms;let It=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(It.clippingPlanes=Nt.uniform),Im(C,xt),G.needsLights=Uy(C),G.lightsStateVersion=Ct,G.needsLights&&(It.ambientLightColor.value=W.state.ambient,It.lightProbe.value=W.state.probe,It.sunLights.value=W.state.sun,It.sunLightShadows.value=W.state.sunShadow,It.directionalLights.value=W.state.directional,It.directionalLightShadows.value=W.state.directionalShadow,It.spotLights.value=W.state.spot,It.spotLightShadows.value=W.state.spotShadow,It.rectAreaLights.value=W.state.rectArea,It.ltc_1.value=W.state.rectAreaLTC1,It.ltc_2.value=W.state.rectAreaLTC2,It.pointLights.value=W.state.point,It.pointLightShadows.value=W.state.pointShadow,It.hemisphereLights.value=W.state.hemi,It.sunShadowMatrix.value=W.state.sunShadowMatrix,It.sunShadowCascade.value=W.state.sunShadowCascade,It.directionalShadowMatrix.value=W.state.directionalShadowMatrix,It.spotLightMatrix.value=W.state.spotLightMatrix,It.spotLightMap.value=W.state.spotLightMap,It.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=E.state.lightProbeGridArray.length>0,G.currentProgram=le,G.uniformsList=null,le}function Rm(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=_a.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Im(C,F){let $=Y.get(C);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Dy(C,F){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;b.setFromMatrixPosition(F.matrixWorld);for(let $=0,G=C.length;$<G;$++){let W=C[$];if(W.texture!==null&&W.boundingBox.containsPoint(b))return W}return null}function Ny(C,F,$,G,W){F.isScene!==!0&&(F=en),tt.resetTextureUnits();let Mt=F.fog,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,xt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ue.workingColorSpace,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pt=ht.get(G.envMap||Ct,Rt),ie=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,le=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!$.morphAttributes.position,Ce=!!$.morphAttributes.normal,ri=!!$.morphAttributes.color,ze=Jn;G.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ze=R.toneMapping);let De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ki=De!==void 0?De.length:0,Tt=Y.get(G),Zi=E.state.lights;if(Me===!0&&(Ue===!0||C!==J)){let Ve=C===J&&G.id===z;Nt.setState(G,C,Ve)}let xe=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Zi.state.version||Tt.outputColorSpace!==xt||W.isBatchedMesh&&Tt.batching===!1||!W.isBatchedMesh&&Tt.batching===!0||W.isBatchedMesh&&Tt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Tt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Tt.instancing===!1||!W.isInstancedMesh&&Tt.instancing===!0||W.isSkinnedMesh&&Tt.skinning===!1||!W.isSkinnedMesh&&Tt.skinning===!0||W.isInstancedMesh&&Tt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Tt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Tt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Tt.instancingMorph===!1&&W.morphTexture!==null||Tt.envMap!==Pt||G.fog===!0&&Tt.fog!==Mt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Nt.numPlanes||Tt.numIntersection!==Nt.numIntersection)||Tt.vertexAlphas!==ie||Tt.vertexTangents!==le||Tt.morphTargets!==It||Tt.morphNormals!==Ce||Tt.morphColors!==ri||Tt.toneMapping!==ze||Tt.morphTargetsCount!==ki||!!Tt.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(xe=!0):(xe=!0,Tt.__version=G.version);let An=Tt.currentProgram;xe===!0&&(An=Ac(G,F,W),B&&G.isNodeMaterial&&B.onUpdateProgram(G,An,Tt));let cs=!1,js=!1,Do=!1,Le=An.getUniforms(),ii=Tt.uniforms;if(A.useProgram(An.program)&&(cs=!0,js=!0,Do=!0),G.id!==z&&(z=G.id,js=!0),Tt.needsLights){let Ve=Dy(E.state.lightProbeGridArray,W);Tt.lightProbeGrid!==Ve&&(Tt.lightProbeGrid=Ve,js=!0)}if(cs||J!==C){A.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Le.setValue(V,"projectionMatrix",C.projectionMatrix),Le.setValue(V,"viewMatrix",C.matrixWorldInverse);let Qs=Le.map.cameraPosition;Qs!==void 0&&Qs.setValue(V,We.setFromMatrixPosition(C.matrixWorld)),P.logarithmicDepthBuffer&&Le.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Le.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,js=!0,Do=!0)}if(Tt.needsLights&&(Zi.state.sunShadowMap.length>0&&Le.setValue(V,"sunShadowMap",Zi.state.sunShadowMap,tt),Zi.state.directionalShadowMap.length>0&&Le.setValue(V,"directionalShadowMap",Zi.state.directionalShadowMap,tt),Zi.state.spotShadowMap.length>0&&Le.setValue(V,"spotShadowMap",Zi.state.spotShadowMap,tt),Zi.state.pointShadowMap.length>0&&Le.setValue(V,"pointShadowMap",Zi.state.pointShadowMap,tt)),W.isSkinnedMesh){Le.setOptional(V,W,"bindMatrix"),Le.setOptional(V,W,"bindMatrixInverse");let Ve=W.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Le.setValue(V,"boneTexture",Ve.boneTexture,tt))}W.isBatchedMesh&&(Le.setOptional(V,W,"batchingTexture"),Le.setValue(V,"batchingTexture",W._matricesTexture,tt),Le.setOptional(V,W,"batchingIdTexture"),Le.setValue(V,"batchingIdTexture",W._indirectTexture,tt),Le.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&Le.setValue(V,"batchingColorTexture",W._colorsTexture,tt));let Ks=$.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&O.update(W,$,An),(js||Tt.receiveShadow!==W.receiveShadow)&&(Tt.receiveShadow=W.receiveShadow,Le.setValue(V,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(ii.envMapIntensity.value=F.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=V1()),js){if(Le.setValue(V,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&Fy(ii,Do),Mt&&G.fog===!0&&Dt.refreshFogUniforms(ii,Mt),Dt.refreshMaterialUniforms(ii,G,rt,Q,E.state.transmissionRenderTarget[C.id]),Tt.needsLights&&Tt.lightProbeGrid){let Ve=Tt.lightProbeGrid;ii.probesSH.value=Ve.texture,ii.probesMin.value.copy(Ve.boundingBox.min),ii.probesMax.value.copy(Ve.boundingBox.max),ii.probesResolution.value.copy(Ve.resolution)}_a.upload(V,Rm(Tt),ii,tt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_a.upload(V,Rm(Tt),ii,tt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Le.setValue(V,"center",W.center),Le.setValue(V,"modelViewMatrix",W.modelViewMatrix),Le.setValue(V,"normalMatrix",W.normalMatrix),Le.setValue(V,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Ve=G.uniformsGroups;for(let Qs=0,No=Ve.length;Qs<No;Qs++){let Pm=Ve[Qs];ot.update(Pm,An),ot.bind(Pm,An)}}return An}function Fy(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.sunLights.needsUpdate=F,C.sunLightShadows.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function Uy(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(C,F,$){let G=Y.get(C);G.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Y.get(C.texture).__webglTexture=F,Y.get(C.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,F){let $=Y.get(C);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,$=0){K=C,H=F,X=$;let G=null,W=!1,Mt=!1;if(C){let xt=Y.get(C);if(xt.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(V.FRAMEBUFFER,xt.__webglFramebuffer),Z.copy(C.viewport),yt.copy(C.scissor),wt=C.scissorTest,A.viewport(Z),A.scissor(yt),A.setScissorTest(wt),z=-1;return}else if(xt.__webglFramebuffer===void 0)tt.setupRenderTarget(C);else if(xt.__hasExternalTextures)tt.rebindTextures(C,Y.get(C.texture).__webglTexture,Y.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ie=C.depthTexture;if(xt.__boundDepthTexture!==ie){if(ie!==null&&Y.has(ie)&&(C.width!==ie.image.width||C.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(C)}}let Rt=C.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);let Pt=Y.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Pt[F])?G=Pt[F][$]:G=Pt[F],W=!0):C.samples>0&&tt.useMultisampledRTT(C)===!1?G=Y.get(C).__webglMultisampledFramebuffer:Array.isArray(Pt)?G=Pt[$]:G=Pt,Z.copy(C.viewport),yt.copy(C.scissor),wt=C.scissorTest}else Z.copy(vt).multiplyScalar(rt).floor(),yt.copy(se).multiplyScalar(rt).floor(),wt=di;if($!==0&&(G=D),A.bindFramebuffer(V.FRAMEBUFFER,G)&&A.drawBuffers(C,G),A.viewport(Z),A.scissor(yt),A.setScissorTest(wt),W){let xt=Y.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,$)}else if(Mt){let xt=F;for(let Rt=0;Rt<C.textures.length;Rt++){let Pt=Y.get(C.textures[Rt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Rt,Pt.__webglTexture,$,xt)}}else if(C!==null&&$!==0){let xt=Y.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,$)}z=-1};function Bm(C){let F=Y.get(C);return(F.__readFormat!==C.format||F.__readType!==C.type)&&(F.__readFormat=C.format,F.__readType=C.type,F.__formatReadable=P.textureFormatReadable(C.format),F.__typeReadable=P.textureTypeReadable(C.type)),F}this.readRenderTargetPixels=function(C,F,$,G,W,Mt,Ct,xt=0){if(!(C&&C.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Rt=Rt[Ct]),Rt){A.bindFramebuffer(V.FRAMEBUFFER,Rt);try{let Pt=C.textures[xt],ie=Pt.format,le=Pt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let It=Bm(Pt);if(It.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-G&&$>=0&&$<=C.height-W&&V.readPixels(F,$,G,W,mt.convert(ie),mt.convert(le),Mt)}finally{let Pt=K!==null?Y.get(K).__webglFramebuffer:null;A.bindFramebuffer(V.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(C,F,$,G,W,Mt,Ct,xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Rt=Rt[Ct]),Rt)if(F>=0&&F<=C.width-G&&$>=0&&$<=C.height-W){A.bindFramebuffer(V.FRAMEBUFFER,Rt);let Pt=C.textures[xt],ie=Pt.format,le=Pt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let It=Bm(Pt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ce),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),V.readPixels(F,$,G,W,mt.convert(ie),mt.convert(le),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let ri=K!==null?Y.get(K).__webglFramebuffer:null;A.bindFramebuffer(V.FRAMEBUFFER,ri);let ze=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await X_(V,ze,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ce),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ce),V.deleteSync(ze),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,F=null,$=0){let G=Math.pow(2,-$),W=Math.floor(C.image.width*G),Mt=Math.floor(C.image.height*G),Ct=F!==null?F.x:0,xt=F!==null?F.y:0;tt.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Ct,xt,W,Mt),A.unbindTexture()},this.copyTextureToTexture=function(C,F,$=null,G=null,W=0,Mt=0){let Ct,xt,Rt,Pt,ie,le,It,Ce,ri,ze=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if($!==null)Ct=$.max.x-$.min.x,xt=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,Pt=$.min.x,ie=$.min.y,le=$.isBox3?$.min.z:0;else{let ii=Math.pow(2,-W);Ct=Math.floor(ze.width*ii),xt=Math.floor(ze.height*ii),C.isDataArrayTexture?Rt=ze.depth:C.isData3DTexture?Rt=Math.floor(ze.depth*ii):Rt=1,Pt=0,ie=0,le=0}G!==null?(It=G.x,Ce=G.y,ri=G.z):(It=0,Ce=0,ri=0);let De=mt.convert(F.format),ki=mt.convert(F.type),Tt;F.isData3DTexture?(tt.setTexture3D(F,0),Tt=V.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(tt.setTexture2DArray(F,0),Tt=V.TEXTURE_2D_ARRAY):(tt.setTexture2D(F,0),Tt=V.TEXTURE_2D),A.activeTexture(V.TEXTURE0),A.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(V.UNPACK_ALIGNMENT,F.unpackAlignment);let Zi=A.getParameter(V.UNPACK_ROW_LENGTH),xe=A.getParameter(V.UNPACK_IMAGE_HEIGHT),An=A.getParameter(V.UNPACK_SKIP_PIXELS),cs=A.getParameter(V.UNPACK_SKIP_ROWS),js=A.getParameter(V.UNPACK_SKIP_IMAGES);A.pixelStorei(V.UNPACK_ROW_LENGTH,ze.width),A.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ze.height),A.pixelStorei(V.UNPACK_SKIP_PIXELS,Pt),A.pixelStorei(V.UNPACK_SKIP_ROWS,ie),A.pixelStorei(V.UNPACK_SKIP_IMAGES,le);let Do=C.isDataArrayTexture||C.isData3DTexture,Le=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){let ii=Y.get(C),Ks=Y.get(F),Ve=Y.get(ii.__renderTarget),Qs=Y.get(Ks.__renderTarget);A.bindFramebuffer(V.READ_FRAMEBUFFER,Ve.__webglFramebuffer),A.bindFramebuffer(V.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let No=0;No<Rt;No++)Do&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(C).__webglTexture,W,le+No),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(F).__webglTexture,Mt,ri+No)),V.blitFramebuffer(Pt,ie,Ct,xt,It,Ce,Ct,xt,V.DEPTH_BUFFER_BIT,V.NEAREST);A.bindFramebuffer(V.READ_FRAMEBUFFER,null),A.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||Y.has(C)){let ii=Y.get(C),Ks=Y.get(F);A.bindFramebuffer(V.READ_FRAMEBUFFER,L),A.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let Ve=0;Ve<Rt;Ve++)Do?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ii.__webglTexture,W,le+Ve):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ii.__webglTexture,W),Le?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ks.__webglTexture,Mt,ri+Ve):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ks.__webglTexture,Mt),W!==0?V.blitFramebuffer(Pt,ie,Ct,xt,It,Ce,Ct,xt,V.COLOR_BUFFER_BIT,V.NEAREST):Le?V.copyTexSubImage3D(Tt,Mt,It,Ce,ri+Ve,Pt,ie,Ct,xt):V.copyTexSubImage2D(Tt,Mt,It,Ce,Pt,ie,Ct,xt);A.bindFramebuffer(V.READ_FRAMEBUFFER,null),A.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Le?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Tt,Mt,It,Ce,ri,Ct,xt,Rt,De,ki,ze.data):F.isCompressedArrayTexture?V.compressedTexSubImage3D(Tt,Mt,It,Ce,ri,Ct,xt,Rt,De,ze.data):V.texSubImage3D(Tt,Mt,It,Ce,ri,Ct,xt,Rt,De,ki,ze):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,It,Ce,Ct,xt,De,ki,ze.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,It,Ce,ze.width,ze.height,De,ze.data):V.texSubImage2D(V.TEXTURE_2D,Mt,It,Ce,Ct,xt,De,ki,ze);A.pixelStorei(V.UNPACK_ROW_LENGTH,Zi),A.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xe),A.pixelStorei(V.UNPACK_SKIP_PIXELS,An),A.pixelStorei(V.UNPACK_SKIP_ROWS,cs),A.pixelStorei(V.UNPACK_SKIP_IMAGES,js),Mt===0&&F.generateMipmaps&&V.generateMipmap(Tt),A.unbindTexture()},this.initRenderTarget=function(C){Y.get(C).__webglFramebuffer===void 0&&tt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?tt.setTextureCube(C,0):C.isData3DTexture?tt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?tt.setTexture2DArray(C,0):tt.setTexture2D(C,0),A.unbindTexture()},this.resetState=function(){H=0,X=0,K=null,A.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Eu=class extends Fs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ke;t.deleteAttribute("uv");let e=new Jt({side:Di}),i=new Jt,s=new Ll(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ct(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Tn(t,i,6),a=new wi;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ct(t,va(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ct(t,va(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ct(t,va(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ct(t,va(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ct(t,va(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new ct(t,va(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function va(n){return new Rl({color:0,emissive:16777215,emissiveIntensity:n})}var Tu=.008333333333333333,oe={TERRAIN:1,BLOB:2,GERM:4,PROP:8,BEE:16},xa=65535,Cu={a:.2,b:.28,c:.36,d:.48,e:.62,f:.8},Ru={"@":.45,1:.36,2:.56,3:.7},mp=.34,$l=.8,ba=.97,_p=[{key:"garden",name:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629",sky:["#7fd3ff","#d8f6ff"],sand:["#c98b52","#a8693a"],back:"#4a2f1f",rock:"#8c8f99",deco:"hills",hill:["#6cc86a","#4fae5d"]},{key:"beach",name:"\u0627\u0644\u0634\u0627\u0637\u0626",sky:["#3fc4f0","#c9f3ff"],sand:["#f1cf8c","#dcb06c"],back:"#6b4a2c",rock:"#c97b63",deco:"sea",hill:["#25b3c9","#1a93b5"]},{key:"forest",name:"\u0627\u0644\u063A\u0627\u0628\u0629",sky:["#9fe3b0","#effbe0"],sand:["#9a6b45","#7a5034"],back:"#33231a",rock:"#7d8a76",deco:"trees",hill:["#3f9a52","#2f7d46"]},{key:"cave",name:"\u0627\u0644\u0643\u0647\u0641",sky:["#2b1d4a","#5b3f8c"],sand:["#8d7aa8","#6e5c8c"],back:"#211833",rock:"#5c5f7a",deco:"crystals",hill:["#3b2a63","#2c1f4d"]},{key:"volcano",name:"\u0627\u0644\u0628\u0631\u0643\u0627\u0646",sky:["#ff8a4c","#ffd9a0"],sand:["#7a5a4e","#5e4239"],back:"#2a1a16",rock:"#4a3f3d",deco:"volcano",hill:["#6b3a2e","#4f2a22"]},{key:"snow",name:"\u0627\u0644\u062B\u0644\u062C",sky:["#4b9cf0","#cfe6ff"],sand:["#a3bfe6","#7493c4"],back:"#243656",rock:"#5f6f8c",deco:"snow",hill:["#b6cff0","#8badde"]}];var at={},I0=16*Math.PI/180,Ma=Math.cos(I0),Iu=Math.sin(I0);function B0(n){let t=new Au({canvas:n,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Mi,t.toneMapping=Nl,t.toneMappingExposure=1.05;let e=new Fs,i=new ga(t);e.environment=i.fromScene(new Eu,.04).texture,e.environmentIntensity=.55;let s=new fr(-1,1,1,-1,1,400),r=new Yr("#ffffff","#806040",1.1),o=new Jr("#fff4e0",2);return o.position.set(-5,9,12),e.add(r,o,o.target),Object.assign(at,{gl:t,scene:e,cam:s,hemi:r,sun:o,W:1,H:1,s:40,cx:9/2,cy:16/2,shake:0}),at.level=new Ht,e.add(at.level),at.backdrop=new Ht,e.add(at.backdrop),at.fx=new xp(e),at.glow=new bp(e),at}function P0(n,t,e,i={x:0,y:0,w:9,h:16}){let s=Math.min(devicePixelRatio||1,2);at.gl.setPixelRatio(s),at.gl.setSize(n,t,!1);let r=e.l+6,o=n-e.r-6,a=e.t,l=t-e.b,c=Math.min((o-r)/(i.w+.5),(l-a)/(i.h*Ma+1.6*Iu+.4)),h=(r+o)/2,f=(a+l)/2;at.W=n,at.H=t,at.s=c,at.cx=i.x+i.w/2+(n/2-h)/c,at.cy=i.y+i.h/2+1.6/2*Iu/Ma-(t/2-f)/(c*Ma);let u=at.cam;u.left=-n/2/c,u.right=n/2/c,u.top=t/2/c,u.bottom=-t/2/c,u.updateProjectionMatrix(),at.dist=150,L0(0,0),at.backdrop.position.set(at.cx-9/2,at.cy-16/2,0)}function L0(n,t){at.cam.position.set(at.cx+n,at.cy+t+Iu*at.dist,Ma*at.dist),at.cam.lookAt(at.cx+n,at.cy+t,0)}var D0=(n,t)=>({x:at.cx+(n-at.W/2)/at.s,y:at.cy-(t-at.H/2)/(at.s*Ma)}),Pu=(n,t,e=0)=>({x:at.W/2+(n-at.cx)*at.s,y:at.H/2-((t-at.cy)*Ma-e*Iu)*at.s});function N0(n){at.shake=Math.max(0,at.shake-n*2.5);let t=at.shake*at.shake*.25;L0((Math.random()-.5)*t,(Math.random()-.5)*t),at.fx.update(n),at.glow.update(n),at.gl.render(at.scene,at.cam)}var Fi=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();function yr(n,t,e=!0){let i=document.createElement("canvas");i.width=i.height=n;let s=i.getContext("2d");t(s,n);let r=new _l(i);return r.colorSpace=Mi,e&&(r.wrapS=r.wrapT=Qo),r.anisotropy=4,r}var Ni=(n,t)=>{let e=new Ot(n);return e.multiplyScalar(t),"#"+e.getHexString()};function to(n,t,e,i,s,r){for(let o=0;o<t;o++){let a=Fi()*e,l=Fi()*e,c=s+Fi()*(r-s);n.fillStyle=i[Fi()*i.length|0];for(let h of[-e,0,e])for(let f of[-e,0,e])n.beginPath(),n.ellipse(a+h,l+f,c,c*(.7+Fi()*.3),Fi()*3,0,7),n.fill()}}function z1(n){let t=yr(512,(s,r)=>{s.fillStyle=n.sand[0],s.fillRect(0,0,r,r),to(s,70,r,[Ni(n.sand[1],1)+"30",Ni(n.sand[0],1.08)+"30"],30,70),to(s,3200,r,[Ni(n.sand[0],1.14)+"cc",Ni(n.sand[1],.84)+"aa",Ni(n.sand[0],.9)+"cc"],.8,2.2),to(s,90,r,[Ni(n.sand[1],.72)+"ee",Ni(n.sand[0],1.22)+"ee",Ni(n.rock,1.05)+"ee"],2.5,6)}),e=yr(512,(s,r)=>{s.fillStyle=n.back,s.fillRect(0,0,r,r),to(s,1400,r,[Ni(n.back,1.25)+"99",Ni(n.back,.7)+"aa"],1,3),to(s,80,r,[Ni(n.back,1.45)+"cc",Ni(n.back,1.2)+"cc"],5,14)}),i=yr(512,(s,r)=>{s.fillStyle=n.rock,s.fillRect(0,0,r,r),to(s,260,r,[Ni(n.rock,1.12)+"66",Ni(n.rock,.86)+"66"],10,40),to(s,1600,r,[Ni(n.rock,1.3)+"88",Ni(n.rock,.7)+"88"],.8,2),s.strokeStyle=Ni(n.rock,.6)+"99",s.lineWidth=2;for(let o=0;o<14;o++){let a=Fi()*r,l=Fi()*r;s.beginPath(),s.moveTo(a,l);for(let c=0;c<5;c++)a+=(Fi()-.5)*60,l+=(Fi()-.5)*60,s.lineTo(a,l);s.stroke()}});return{sand:t,back:e,rock:i}}var Mp=(()=>{let n;return()=>n||(n=yr(256,(t,e)=>{t.fillStyle="#c98a4b",t.fillRect(0,0,e,e);for(let i=0;i<40;i++){t.strokeStyle=(Fi()>.5?"#a86b35":"#dda066")+"88",t.lineWidth=1+Fi()*3,t.beginPath();let s=Fi()*e;t.moveTo(0,s),t.bezierCurveTo(e/3,s+(Fi()-.5)*12,e*2/3,s+(Fi()-.5)*12,e,s),t.stroke()}t.fillStyle="#8a5428";for(let i=0;i<3;i++)t.beginPath(),t.ellipse(Fi()*e,Fi()*e,9,4,0,0,7),t.fill()}))})(),F0=(()=>{let n;return()=>n||(n=yr(256,(t,e)=>{t.drawImage(Mp().image,0,0),t.strokeStyle="#7a4a22",t.lineWidth=26,t.strokeRect(13,13,e-26,e-26),t.beginPath(),t.moveTo(20,20),t.lineTo(e-20,e-20),t.stroke(),t.fillStyle="#d9d9d9";for(let[i,s]of[[13,13],[e-13,13],[13,e-13],[e-13,e-13]])t.beginPath(),t.arc(i,s,7,0,7),t.fill()},!1))})(),U0=(()=>{let n;return()=>n||(n=yr(256,(t,e)=>{t.fillStyle="#e8d6c0",t.fillRect(0,0,e,e);let i=e/4;for(let s=0;s<4;s++)for(let r=-1;r<3;r++){let o=s%2*e/4,a=r*e/2+o;t.fillStyle=["#c4573a","#b54a31","#cf6444"][(s+r+3)%3],t.fillRect(a+4,s*i+4,e/2-8,i-8),t.fillStyle="#ffffff22",t.fillRect(a+4,s*i+4,e/2-8,6)}}))})(),Lu=(()=>{let n;return()=>n||(n=yr(128,(t,e)=>{let i=t.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);i.addColorStop(0,"#ffffffff"),i.addColorStop(.35,"#ffffff88"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i,t.fillRect(0,0,e,e)},!1))})(),Du=(()=>{let n;return()=>n||(n=yr(128,(t,e)=>{let i=t.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);i.addColorStop(0,"#000000aa"),i.addColorStop(.6,"#00000044"),i.addColorStop(1,"#00000000"),t.fillStyle=i,t.fillRect(0,0,e,e)},!1))})(),eo=null;function O0(n){if(eo?.key===n.key)return eo;if(eo)for(let i of["sand","back","rock"])eo.mats[i].map.dispose(),eo.mats[i].dispose();at.backdrop.traverse(i=>{i.geometry?.dispose(),i.material?.dispose()}),at.backdrop.clear();let t=z1(n),e={sand:new Jt({map:t.sand,vertexColors:!0,roughness:.92,metalness:0}),back:new Jt({map:t.back,roughness:1,metalness:0}),rock:new Jt({map:t.rock,vertexColors:!0,roughness:.78,metalness:.02})};return k1(n),at.hemi.color.set(n.key==="cave"?"#c9b8ff":"#ffffff"),at.hemi.groundColor.set(n.key==="volcano"?"#a04020":"#806040"),eo={key:n.key,mats:e,w:n},eo}function k1(n){let t=new ct(new Xi(400,260),new Li({uniforms:{a:{value:new Ot(n.sky[0])},b:{value:new Ot(n.sky[1])}},vertexShader:"varying float vy; void main(){ vy = (position.y + 130.0) / 260.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 a; uniform vec3 b; varying float vy; void main(){ float t = smoothstep(0.45, 0.6, vy); gl_FragColor = vec4(mix(b, a, t), 1.0);
#include <colorspace_fragment>
}`,depthWrite:!1}));t.position.set(9/2,16/2,-60),t.renderOrder=-10,at.backdrop.add(t);let e=r=>new Jt({color:r,roughness:1}),i=(r,o,a,l,c)=>{let h=new lr;h.moveTo(-60,-40);for(let u=-60;u<=70;u+=2)h.lineTo(u,o+Math.sin(u*.11+c)*a+Math.sin(u*.27+c*2)*a*.4);h.lineTo(70,-40);let f=new ct(new qr(h,4),e(l));f.position.z=r,at.backdrop.add(f)};i(-24,8.4,1.8,n.hill[1],1),i(-14,10,1.3,n.hill[0],4);let s=(r,o,a,l,c,h=1)=>{let f=new ct(r,o);return f.position.set(a,l,c),f.scale.setScalar(h),at.backdrop.add(f),f};if(n.deco==="hills"||n.deco==="sea"||n.deco==="snow"||n.deco==="trees"){let r=new Jt({color:"#ffffff",roughness:.9,emissive:"#ffffff",emissiveIntensity:.25}),o=new ge(1,16,12);at.clouds=[];for(let a=0;a<5;a++){let l=new Ht;for(let c=0;c<5;c++){let h=new ct(o,r);h.position.set(c*.9-1.8,Math.sin(c*1.7)*.3+(c===2?.4:0),0),h.scale.set(1+c%2*.3,.75+c%3*.15,.6),l.add(h)}l.position.set(-14+a*8.5,9.4+a%3*1.3,-28),l.scale.setScalar(.9+a%2*.4),at.backdrop.add(l),at.clouds.push(l)}}else at.clouds=[];if(n.deco==="trees"){let r=new Jt({color:"#2f8a4a",roughness:.9}),o=new Jt({color:"#6b4a2f"});for(let a=0;a<9;a++){let l=-16+a*5+a%2*1.3;s(new Pi(1.4,4,8),r,l,11.8+a%3*.4,-14),s(new Ne(.25,.3,1.2,6),o,l,9.4+a%3*.4,-14)}}if(n.deco==="crystals"){let r=new Jt({color:"#b48cff",emissive:"#7b4dff",emissiveIntensity:.8,roughness:.2,flatShading:!0});for(let o=0;o<12;o++){let a=s(new Tl(.8),r,-18+o*3.6,10.2+o%4*.5,-14,.8+o%3*.5);a.scale.y*=2,a.rotation.z=(o%5-2)*.2}}if(n.deco==="volcano"){let r=s(new Pi(9,9,24,1,!0),new Jt({color:"#5a3328",roughness:1}),14,5.5,-36);r.scale.y=.9,s(new ge(2.4,16,10),new $e({color:"#ff7a2a"}),14,9.6,-36.5).scale.y=.3}n.deco==="sea"&&s(new Xi(200,6),new Jt({color:"#1fa7d6",roughness:.2,metalness:.1}),4,7.4,-24)}var Bu=new fe,gp=new Si,R0=new wn,yp=new N,vp=new N,Aa=new Ot,xp=class{constructor(t){this.max=700,this.solid=new Tn(new Xr(1,0),new Jt({roughness:.7}),this.max),this.solid.instanceMatrix.setUsage(Xl),this.solid.frustumCulled=!1,this.solid.setColorAt(0,Aa.set("#fff")),t.add(this.solid),this.list=[]}spawn(t,e,i,s,r,o,a,l,c,h=1,f=!1){this.list.length>=this.max&&this.list.shift(),this.list.push({x:t,y:e,z:i,vx:s,vy:r,vz:o,size:a,color:Aa.set(l).getHex(),life:c,t:0,grav:h,rx:Math.random()*6,ry:Math.random()*6,vr:(Math.random()-.5)*12,flat:f})}burst(t,e,i,s,r,o,a,l=.8,c=1,h=!1){for(let f=0;f<s;f++){let u=Math.random()*Math.PI*2,d=r*(.35+Math.random()*.65);this.spawn(t,e,i,Math.cos(u)*d,Math.sin(u)*d+r*.3,(Math.random()-.3)*r*.5,o*(.6+Math.random()*.6),a[Math.random()*a.length|0],l*(.7+Math.random()*.6),c,h)}}clear(){this.list.length=0}update(t){let e=0;for(let i=this.list.length-1;i>=0;i--){let s=this.list[i];if(s.t+=t,s.t>=s.life){this.list.splice(i,1);continue}s.vy-=13*s.grav*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.rx+=s.vr*t,s.ry+=s.vr*t*.7,s.flat&&(s.vx*=1-t*1.5,s.vy=Math.max(s.vy,-3));let r=1-Math.pow(s.t/s.life,3);yp.set(s.x,s.y,s.z),R0.set(s.rx,s.ry,0),gp.setFromEuler(R0),vp.set(s.size*r,s.size*r*(s.flat?.25:1),s.size*r),Bu.compose(yp,gp,vp),this.solid.setMatrixAt(e,Bu),this.solid.setColorAt(e,Aa.setHex(s.color)),e++}this.solid.count=e,this.solid.instanceMatrix.needsUpdate=!0,this.solid.instanceColor&&(this.solid.instanceColor.needsUpdate=!0)}},bp=class{constructor(t){this.max=80,this.mesh=new Tn(new Xi(1,1),new $e({map:Lu(),transparent:!0,blending:Os,depthWrite:!1}),this.max),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.setColorAt(0,Aa.set("#fff")),t.add(this.mesh),this.list=[]}add(t,e,i,s,r,o,a=1){this.list.length>=this.max&&this.list.shift(),this.list.push({x:t,y:e,z:i,size:s,color:Aa.set(r).getHex(),life:o,t:0,grow:a})}clear(){this.list.length=0}update(t){let e=0;for(let i=this.list.length-1;i>=0;i--){let s=this.list[i];if(s.t+=t,s.t>=s.life){this.list.splice(i,1);continue}let r=s.t/s.life,o=s.size*(1+(s.grow-1)*r),a=1-r;Bu.compose(yp.set(s.x,s.y,s.z),gp.identity(),vp.set(o,o,1)),this.mesh.setMatrixAt(e,Bu),this.mesh.setColorAt(e,Aa.setHex(s.color).multiplyScalar(a)),e++}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}};var Hp=function(n,t){return Hp=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,i){e.__proto__=i}||function(e,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(e[s]=i[s])},Hp(n,t)};function $i(n,t){if(typeof t!="function"&&t!==null)throw new TypeError("Class extends value "+String(t)+" is not a constructor or null");Hp(n,t);function e(){this.constructor=n}n.prototype=t===null?Object.create(t):(e.prototype=t.prototype,new e)}var Ji=function(){return Ji=Object.assign||function(t){for(var e,i=1,s=arguments.length;i<s;i++){e=arguments[i];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},Ji.apply(this,arguments)};var Mn=function(n,t){(n===null||typeof n>"u")&&(n={});var e=Ji({},n);for(var i in t)t.hasOwnProperty(i)&&typeof n[i]>"u"&&(e[i]=t[i]);if(typeof Object.getOwnPropertySymbols=="function")for(var s=Object.getOwnPropertySymbols(t),r=0;r<s.length;r++){var o=s[r];t.propertyIsEnumerable(o)&&typeof n[o]>"u"&&(e[o]=t[o])}return e},H1=Math.random,tn=1e-9,G1=Number.isFinite;function W1(n){return n|=n>>1,n|=n>>2,n|=n>>4,n|=n>>8,n|=n>>16,n+1}function X1(n){return n>0&&(n&n-1)===0}function Wg(n,t,e){return typeof t>"u"?(e=1,t=0):typeof e>"u"&&(e=t,t=0),e>t?(n=(n-t)%(e-t),n+(n<0?e:t)):(n=(n-e)%(t-e),n+(n<=0?t:e))}function Ti(n,t,e){return n<t?t:n>e?e:n}function q1(n,t){return typeof n>"u"?(t=1,n=0):typeof t>"u"&&(t=n,n=0),n===t?n:H1()*(t-n)+n}var xo=Object.create(Math);xo.EPSILON=tn;xo.isFinite=G1;xo.nextPowerOfTwo=W1;xo.isPowerOfTwo=X1;xo.mod=Wg;xo.clamp=Ti;xo.random=q1;var V0=Math.abs,Ap=Math.sqrt,z0=Math.max,k0=Math.min,v=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);typeof t>"u"?(this.x=0,this.y=0):typeof t=="object"?(this.x=t.x,this.y=t.y):(this.x=t,this.y=e)}return n.prototype._serialize=function(){return{x:this.x,y:this.y}},n._deserialize=function(t){var e=Object.create(n.prototype);return e.x=t.x,e.y=t.y,e},n.zero=function(){var t=Object.create(n.prototype);return t.x=0,t.y=0,t},n.neo=function(t,e){var i=Object.create(n.prototype);return i.x=t,i.y=e,i},n.clone=function(t){return n.neo(t.x,t.y)},n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.x)&&Number.isFinite(t.y)},n.assert=function(t){},n.prototype.clone=function(){return n.clone(this)},n.prototype.setZero=function(){return this.x=0,this.y=0,this},n.prototype.set=function(t,e){return typeof t=="object"?(this.x=t.x,this.y=t.y):(this.x=t,this.y=e),this},n.prototype.setNum=function(t,e){return this.x=t,this.y=e,this},n.prototype.setVec2=function(t){return this.x=t.x,this.y=t.y,this},n.prototype.wSet=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.setCombine(t,e,i,s):this.setMul(t,e)},n.prototype.setCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x=r,this.y=o,this},n.prototype.setMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x=i,this.y=s,this},n.prototype.add=function(t){return this.x+=t.x,this.y+=t.y,this},n.prototype.wAdd=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.addCombine(t,e,i,s):this.addMul(t,e)},n.prototype.addCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x+=r,this.y+=o,this},n.prototype.addMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x+=i,this.y+=s,this},n.prototype.wSub=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.subCombine(t,e,i,s):this.subMul(t,e)},n.prototype.subCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x-=r,this.y-=o,this},n.prototype.subMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x-=i,this.y-=s,this},n.prototype.sub=function(t){return this.x-=t.x,this.y-=t.y,this},n.prototype.mul=function(t){return this.x*=t,this.y*=t,this},n.prototype.length=function(){return n.lengthOf(this)},n.prototype.lengthSquared=function(){return n.lengthSquared(this)},n.prototype.normalize=function(){var t=this.length();if(t<tn)return 0;var e=1/t;return this.x*=e,this.y*=e,t},n.normalize=function(t){var e=n.lengthOf(t);if(e<tn)return n.zero();var i=1/e;return n.neo(t.x*i,t.y*i)},n.lengthOf=function(t){return Ap(t.x*t.x+t.y*t.y)},n.lengthSquared=function(t){return t.x*t.x+t.y*t.y},n.distance=function(t,e){var i=t.x-e.x,s=t.y-e.y;return Ap(i*i+s*s)},n.distanceSquared=function(t,e){var i=t.x-e.x,s=t.y-e.y;return i*i+s*s},n.areEqual=function(t,e){return t===e||typeof e=="object"&&e!==null&&t.x===e.x&&t.y===e.y},n.skew=function(t){return n.neo(-t.y,t.x)},n.dot=function(t,e){return t.x*e.x+t.y*e.y},n.cross=function(t,e){return typeof e=="number"?n.neo(e*t.y,-e*t.x):typeof t=="number"?n.neo(-t*e.y,t*e.x):t.x*e.y-t.y*e.x},n.crossVec2Vec2=function(t,e){return t.x*e.y-t.y*e.x},n.crossVec2Num=function(t,e){return n.neo(e*t.y,-e*t.x)},n.crossNumVec2=function(t,e){return n.neo(-t*e.y,t*e.x)},n.addCross=function(t,e,i){if(typeof i=="number")return n.neo(i*e.y+t.x,-i*e.x+t.y);if(typeof e=="number")return n.neo(-e*i.y+t.x,e*i.x+t.y)},n.addCrossVec2Num=function(t,e,i){return n.neo(i*e.y+t.x,-i*e.x+t.y)},n.addCrossNumVec2=function(t,e,i){return n.neo(-e*i.y+t.x,e*i.x+t.y)},n.add=function(t,e){return n.neo(t.x+e.x,t.y+e.y)},n.wAdd=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?n.combine(t,e,i,s):n.mulNumVec2(t,e)},n.combine=function(t,e,i,s){return n.zero().setCombine(t,e,i,s)},n.sub=function(t,e){return n.neo(t.x-e.x,t.y-e.y)},n.mul=function(t,e){if(typeof t=="object")return n.neo(t.x*e,t.y*e);if(typeof e=="object")return n.neo(t*e.x,t*e.y)},n.mulVec2Num=function(t,e){return n.neo(t.x*e,t.y*e)},n.mulNumVec2=function(t,e){return n.neo(t*e.x,t*e.y)},n.prototype.neg=function(){return this.x=-this.x,this.y=-this.y,this},n.neg=function(t){return n.neo(-t.x,-t.y)},n.abs=function(t){return n.neo(V0(t.x),V0(t.y))},n.mid=function(t,e){return n.neo((t.x+e.x)*.5,(t.y+e.y)*.5)},n.upper=function(t,e){return n.neo(z0(t.x,e.x),z0(t.y,e.y))},n.lower=function(t,e){return n.neo(k0(t.x,e.x),k0(t.y,e.y))},n.prototype.clamp=function(t){var e=this.x*this.x+this.y*this.y;if(e>t*t){var i=t/Ap(e);this.x*=i,this.y*=i}return this},n.clamp=function(t,e){var i=n.neo(t.x,t.y);return i.clamp(e),i},n.clampVec2=function(t,e,i){return{x:Ti(t.x,e?.x,i?.x),y:Ti(t.y,e?.y,i?.y)}},n.scaleFn=function(t,e){return function(i){return n.neo(i.x*t,i.y*e)}},n.translateFn=function(t,e){return function(i){return n.neo(i.x+t,i.y+e)}},n})(),Bn=Math.max,Pn=Math.min,Oi=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);this.lowerBound=v.zero(),this.upperBound=v.zero(),typeof t=="object"&&this.lowerBound.setVec2(t),typeof e=="object"?this.upperBound.setVec2(e):typeof t=="object"&&this.upperBound.setVec2(t)}return n.prototype.isValid=function(){return n.isValid(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:v.isValid(t.lowerBound)&&v.isValid(t.upperBound)&&v.sub(t.upperBound,t.lowerBound).lengthSquared()>=0},n.assert=function(t){},n.prototype.getCenter=function(){return v.neo((this.lowerBound.x+this.upperBound.x)*.5,(this.lowerBound.y+this.upperBound.y)*.5)},n.prototype.getExtents=function(){return v.neo((this.upperBound.x-this.lowerBound.x)*.5,(this.upperBound.y-this.lowerBound.y)*.5)},n.prototype.getPerimeter=function(){return 2*(this.upperBound.x-this.lowerBound.x+this.upperBound.y-this.lowerBound.y)},n.prototype.combine=function(t,e){e=e||this;var i=t.lowerBound,s=t.upperBound,r=e.lowerBound,o=e.upperBound,a=Pn(i.x,r.x),l=Pn(i.y,r.y),c=Bn(o.x,s.x),h=Bn(o.y,s.y);this.lowerBound.setNum(a,l),this.upperBound.setNum(c,h)},n.prototype.combinePoints=function(t,e){this.lowerBound.setNum(Pn(t.x,e.x),Pn(t.y,e.y)),this.upperBound.setNum(Bn(t.x,e.x),Bn(t.y,e.y))},n.prototype.set=function(t){this.lowerBound.setNum(t.lowerBound.x,t.lowerBound.y),this.upperBound.setNum(t.upperBound.x,t.upperBound.y)},n.prototype.contains=function(t){var e=!0;return e=e&&this.lowerBound.x<=t.lowerBound.x,e=e&&this.lowerBound.y<=t.lowerBound.y,e=e&&t.upperBound.x<=this.upperBound.x,e=e&&t.upperBound.y<=this.upperBound.y,e},n.prototype.extend=function(t){return n.extend(this,t),this},n.extend=function(t,e){return t.lowerBound.x-=e,t.lowerBound.y-=e,t.upperBound.x+=e,t.upperBound.y+=e,t},n.testOverlap=function(t,e){var i=e.lowerBound.x-t.upperBound.x,s=t.lowerBound.x-e.upperBound.x,r=e.lowerBound.y-t.upperBound.y,o=t.lowerBound.y-e.upperBound.y;return!(i>0||r>0||s>0||o>0)},n.areEqual=function(t,e){return v.areEqual(t.lowerBound,e.lowerBound)&&v.areEqual(t.upperBound,e.upperBound)},n.diff=function(t,e){var i=Bn(0,Pn(t.upperBound.x,e.upperBound.x)-Bn(e.lowerBound.x,t.lowerBound.x)),s=Bn(0,Pn(t.upperBound.y,e.upperBound.y)-Bn(e.lowerBound.y,t.lowerBound.y)),r=t.upperBound.x-t.lowerBound.x,o=t.upperBound.y-t.lowerBound.y,a=e.upperBound.x-e.lowerBound.x,l=e.upperBound.y-e.lowerBound.y;return r*o+a*l-i*s},n.prototype.rayCast=function(t,e){var i=-1/0,s=1/0,r=e.p1,o=v.sub(e.p2,e.p1),a=v.abs(o),l=v.zero();if(a.x<tn){if(r.x<this.lowerBound.x||this.upperBound.x<r.x)return!1}else{var c=1/o.x,h=(this.lowerBound.x-r.x)*c,f=(this.upperBound.x-r.x)*c,u=-1;if(h>f){var d=h;h=f,f=d,u=1}if(h>i&&(l.setZero(),l.x=u,i=h),s=Pn(s,f),i>s)return!1}if(a.y<tn){if(r.y<this.lowerBound.y||this.upperBound.y<r.y)return!1}else{var c=1/o.y,h=(this.lowerBound.y-r.y)*c,f=(this.upperBound.y-r.y)*c,u=-1;if(h>f){var d=h;h=f,f=d,u=1}if(h>i&&(l.setZero(),l.y=u,i=h),s=Pn(s,f),i>s)return!1}return i<0||e.maxFraction<i?!1:(t.fraction=i,t.normal=l,!0)},n.prototype.toString=function(){return JSON.stringify(this)},n.combinePoints=function(t,e,i){return t.lowerBound.x=Pn(e.x,i.x),t.lowerBound.y=Pn(e.y,i.y),t.upperBound.x=Bn(e.x,i.x),t.upperBound.y=Bn(e.y,i.y),t},n.combinedPerimeter=function(t,e){var i=Pn(t.lowerBound.x,e.lowerBound.x),s=Pn(t.lowerBound.y,e.lowerBound.y),r=Bn(t.upperBound.x,e.upperBound.x),o=Bn(t.upperBound.y,e.upperBound.y);return 2*(r-i+o-s)},n})(),Nu=Math.PI,jt=(function(){function n(){}return Object.defineProperty(n,"polygonRadius",{get:function(){return 2*n.linearSlop},enumerable:!1,configurable:!0}),n.lengthUnitsPerMeter=1,n.maxManifoldPoints=2,n.maxPolygonVertices=12,n.aabbExtension=.1,n.aabbMultiplier=2,n.linearSlop=.005,n.angularSlop=2/180*Nu,n.maxSubSteps=8,n.maxTOIContacts=32,n.maxTOIIterations=20,n.maxDistanceIterations=20,n.velocityThreshold=1,n.maxLinearCorrection=.2,n.maxAngularCorrection=8/180*Nu,n.maxTranslation=2,n.maxRotation=.5*Nu,n.baumgarte=.2,n.toiBaugarte=.75,n.timeToSleep=.5,n.linearSleepTolerance=.01,n.angularSleepTolerance=2/180*Nu,n})(),bt=(function(){function n(){}return Object.defineProperty(n,"maxManifoldPoints",{get:function(){return jt.maxManifoldPoints},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxPolygonVertices",{get:function(){return jt.maxPolygonVertices},enumerable:!1,configurable:!0}),Object.defineProperty(n,"aabbExtension",{get:function(){return jt.aabbExtension*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"aabbMultiplier",{get:function(){return jt.aabbMultiplier},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSlop",{get:function(){return jt.linearSlop*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSlopSquared",{get:function(){return jt.linearSlop*jt.lengthUnitsPerMeter*jt.linearSlop*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSlop",{get:function(){return jt.angularSlop},enumerable:!1,configurable:!0}),Object.defineProperty(n,"polygonRadius",{get:function(){return 2*jt.linearSlop},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxSubSteps",{get:function(){return jt.maxSubSteps},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTOIContacts",{get:function(){return jt.maxTOIContacts},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTOIIterations",{get:function(){return jt.maxTOIIterations},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxDistanceIterations",{get:function(){return jt.maxDistanceIterations},enumerable:!1,configurable:!0}),Object.defineProperty(n,"velocityThreshold",{get:function(){return jt.velocityThreshold*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxLinearCorrection",{get:function(){return jt.maxLinearCorrection*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxAngularCorrection",{get:function(){return jt.maxAngularCorrection},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTranslation",{get:function(){return jt.maxTranslation*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTranslationSquared",{get:function(){return jt.maxTranslation*jt.lengthUnitsPerMeter*jt.maxTranslation*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxRotation",{get:function(){return jt.maxRotation},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxRotationSquared",{get:function(){return jt.maxRotation*jt.maxRotation},enumerable:!1,configurable:!0}),Object.defineProperty(n,"baumgarte",{get:function(){return jt.baumgarte},enumerable:!1,configurable:!0}),Object.defineProperty(n,"toiBaugarte",{get:function(){return jt.toiBaugarte},enumerable:!1,configurable:!0}),Object.defineProperty(n,"timeToSleep",{get:function(){return jt.timeToSleep},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSleepTolerance",{get:function(){return jt.linearSleepTolerance*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSleepToleranceSqr",{get:function(){return jt.linearSleepTolerance*jt.lengthUnitsPerMeter*jt.linearSleepTolerance*jt.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSleepTolerance",{get:function(){return jt.angularSleepTolerance},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSleepToleranceSqr",{get:function(){return jt.angularSleepTolerance*jt.angularSleepTolerance},enumerable:!1,configurable:!0}),n})(),ac=(function(){function n(t){this._list=[],this._max=1/0,this._hasCreateFn=!1,this._createCount=0,this._hasAllocateFn=!1,this._allocateCount=0,this._hasReleaseFn=!1,this._releaseCount=0,this._hasDisposeFn=!1,this._disposeCount=0,this._list=[],this._max=t.max||this._max,this._createFn=t.create,this._hasCreateFn=typeof this._createFn=="function",this._allocateFn=t.allocate,this._hasAllocateFn=typeof this._allocateFn=="function",this._releaseFn=t.release,this._hasReleaseFn=typeof this._releaseFn=="function",this._disposeFn=t.dispose,this._hasDisposeFn=typeof this._disposeFn=="function"}return n.prototype.max=function(t){return typeof t=="number"?(this._max=t,this):this._max},n.prototype.size=function(){return this._list.length},n.prototype.allocate=function(){var t;return this._list.length>0?t=this._list.shift():(this._createCount++,this._hasCreateFn?t=this._createFn():t={}),this._allocateCount++,this._hasAllocateFn&&this._allocateFn(t),t},n.prototype.release=function(t){this._list.length<this._max?(this._releaseCount++,this._hasReleaseFn&&this._releaseFn(t),this._list.push(t)):(this._disposeCount++,this._hasDisposeFn&&(t=this._disposeFn(t)))},n.prototype.toString=function(){return" +"+this._createCount+" >"+this._allocateCount+" <"+this._releaseCount+" -"+this._disposeCount+" ="+this._list.length+"/"+this._max},n})(),H0=Math.abs,_n=Math.max,Y1=(function(){function n(t){this.aabb=new Oi,this.userData=null,this.parent=null,this.child1=null,this.child2=null,this.height=-1,this.id=t}return n.prototype.toString=function(){return this.id+": "+this.userData},n.prototype.isLeaf=function(){return this.child1==null},n})(),G0=new ac({create:function(){return new Y1},release:function(n){n.userData=null,n.parent=null,n.child1=null,n.child2=null,n.height=-1,n.id=void 0}}),J1=(function(){function n(){this.inputPool=new ac({create:function(){return{}},release:function(t){}}),this.stackPool=new ac({create:function(){return[]},release:function(t){t.length=0}}),this.iteratorPool=new ac({create:function(){return new $1},release:function(t){t.close()}}),this.m_root=null,this.m_nodes={},this.m_lastProxyId=0}return n.prototype.getUserData=function(t){var e=this.m_nodes[t];return e.userData},n.prototype.getFatAABB=function(t){var e=this.m_nodes[t];return e.aabb},n.prototype.allocateNode=function(){var t=G0.allocate();return t.id=++this.m_lastProxyId,this.m_nodes[t.id]=t,t},n.prototype.freeNode=function(t){delete this.m_nodes[t.id],G0.release(t)},n.prototype.createProxy=function(t,e){var i=this.allocateNode();return i.aabb.set(t),Oi.extend(i.aabb,bt.aabbExtension),i.userData=e,i.height=0,this.insertLeaf(i),i.id},n.prototype.destroyProxy=function(t){var e=this.m_nodes[t];this.removeLeaf(e),this.freeNode(e)},n.prototype.moveProxy=function(t,e,i){var s=this.m_nodes[t];return s.aabb.contains(e)?!1:(this.removeLeaf(s),s.aabb.set(e),e=s.aabb,Oi.extend(e,bt.aabbExtension),i.x<0?e.lowerBound.x+=i.x*bt.aabbMultiplier:e.upperBound.x+=i.x*bt.aabbMultiplier,i.y<0?e.lowerBound.y+=i.y*bt.aabbMultiplier:e.upperBound.y+=i.y*bt.aabbMultiplier,this.insertLeaf(s),!0)},n.prototype.insertLeaf=function(t){if(this.m_root==null){this.m_root=t,this.m_root.parent=null;return}for(var e=t.aabb,i=this.m_root;!i.isLeaf();){var s=i.child1,r=i.child2,o=i.aabb.getPerimeter(),a=Oi.combinedPerimeter(i.aabb,e),l=2*a,c=2*(a-o),h=Oi.combinedPerimeter(e,s.aabb),f=h+c;if(!s.isLeaf()){var u=s.aabb.getPerimeter();f-=u}var d=Oi.combinedPerimeter(e,r.aabb),p=d+c;if(!r.isLeaf()){var u=r.aabb.getPerimeter();p-=u}if(l<f&&l<p)break;f<p?i=s:i=r}var g=i,_=g.parent,m=this.allocateNode();for(m.parent=_,m.userData=null,m.aabb.combine(e,g.aabb),m.height=g.height+1,_!=null?(_.child1===g?_.child1=m:_.child2=m,m.child1=g,m.child2=t,g.parent=m,t.parent=m):(m.child1=g,m.child2=t,g.parent=m,t.parent=m,this.m_root=m),i=t.parent;i!=null;){i=this.balance(i);var s=i.child1,r=i.child2;i.height=1+_n(s.height,r.height),i.aabb.combine(s.aabb,r.aabb),i=i.parent}},n.prototype.removeLeaf=function(t){if(t===this.m_root){this.m_root=null;return}var e=t.parent,i=e.parent,s;if(e.child1===t?s=e.child2:s=e.child1,i!=null){i.child1===e?i.child1=s:i.child2=s,s.parent=i,this.freeNode(e);for(var r=i;r!=null;){r=this.balance(r);var o=r.child1,a=r.child2;r.aabb.combine(o.aabb,a.aabb),r.height=1+_n(o.height,a.height),r=r.parent}}else this.m_root=s,s.parent=null,this.freeNode(e)},n.prototype.balance=function(t){var e=t;if(e.isLeaf()||e.height<2)return t;var i=e.child1,s=e.child2,r=s.height-i.height;if(r>1){var o=s.child1,a=s.child2;return s.child1=e,s.parent=e.parent,e.parent=s,s.parent!=null?s.parent.child1===t?s.parent.child1=s:s.parent.child2=s:this.m_root=s,o.height>a.height?(s.child2=o,e.child2=a,a.parent=e,e.aabb.combine(i.aabb,a.aabb),s.aabb.combine(e.aabb,o.aabb),e.height=1+_n(i.height,a.height),s.height=1+_n(e.height,o.height)):(s.child2=a,e.child2=o,o.parent=e,e.aabb.combine(i.aabb,o.aabb),s.aabb.combine(e.aabb,a.aabb),e.height=1+_n(i.height,o.height),s.height=1+_n(e.height,a.height)),s}if(r<-1){var l=i.child1,c=i.child2;return i.child1=e,i.parent=e.parent,e.parent=i,i.parent!=null?i.parent.child1===e?i.parent.child1=i:i.parent.child2=i:this.m_root=i,l.height>c.height?(i.child2=l,e.child1=c,c.parent=e,e.aabb.combine(s.aabb,c.aabb),i.aabb.combine(e.aabb,l.aabb),e.height=1+_n(s.height,c.height),i.height=1+_n(e.height,l.height)):(i.child2=c,e.child1=l,l.parent=e,e.aabb.combine(s.aabb,l.aabb),i.aabb.combine(e.aabb,c.aabb),e.height=1+_n(s.height,l.height),i.height=1+_n(e.height,c.height)),i}return e},n.prototype.getHeight=function(){return this.m_root==null?0:this.m_root.height},n.prototype.getAreaRatio=function(){if(this.m_root==null)return 0;for(var t=this.m_root,e=t.aabb.getPerimeter(),i=0,s,r=this.iteratorPool.allocate().preorder(this.m_root);s=r.next();)s.height<0||(i+=s.aabb.getPerimeter());return this.iteratorPool.release(r),i/e},n.prototype.computeHeight=function(t){var e;if(typeof t<"u"?e=this.m_nodes[t]:e=this.m_root,e.isLeaf())return 0;var i=this.computeHeight(e.child1.id),s=this.computeHeight(e.child2.id);return 1+_n(i,s)},n.prototype.validateStructure=function(t){if(t!=null){this.m_root;var e=t.child1,i=t.child2;t.isLeaf()||(this.validateStructure(e),this.validateStructure(i))}},n.prototype.validateMetrics=function(t){if(t!=null){var e=t.child1,i=t.child2;t.isLeaf()||(this.validateMetrics(e),this.validateMetrics(i))}},n.prototype.validate=function(){},n.prototype.getMaxBalance=function(){for(var t=0,e,i=this.iteratorPool.allocate().preorder(this.m_root);e=i.next();)if(!(e.height<=1)){var s=H0(e.child2.height-e.child1.height);t=_n(t,s)}return this.iteratorPool.release(i),t},n.prototype.rebuildBottomUp=function(){for(var t=[],e=0,i,s=this.iteratorPool.allocate().preorder(this.m_root);i=s.next();)i.height<0||(i.isLeaf()?(i.parent=null,t[e]=i,++e):this.freeNode(i));for(this.iteratorPool.release(s);e>1;){for(var r=1/0,o=-1,a=-1,l=0;l<e;++l)for(var c=t[l].aabb,h=l+1;h<e;++h){var f=t[h].aabb,u=Oi.combinedPerimeter(c,f);u<r&&(o=l,a=h,r=u)}var d=t[o],p=t[a],g=this.allocateNode();g.child1=d,g.child2=p,g.height=1+_n(d.height,p.height),g.aabb.combine(d.aabb,p.aabb),g.parent=null,d.parent=g,p.parent=g,t[a]=t[e-1],t[o]=g,--e}this.m_root=t[0]},n.prototype.shiftOrigin=function(t){for(var e,i=this.iteratorPool.allocate().preorder(this.m_root);e=i.next();){var s=e.aabb;s.lowerBound.x-=t.x,s.lowerBound.y-=t.y,s.upperBound.x-=t.x,s.upperBound.y-=t.y}this.iteratorPool.release(i)},n.prototype.query=function(t,e){var i=this.stackPool.allocate();for(i.push(this.m_root);i.length>0;){var s=i.pop();if(s!=null&&Oi.testOverlap(s.aabb,t))if(s.isLeaf()){var r=e(s.id);if(r===!1)return}else i.push(s.child1),i.push(s.child2)}this.stackPool.release(i)},n.prototype.rayCast=function(t,e){var i=t.p1,s=t.p2,r=v.sub(s,i);r.normalize();var o=v.crossNumVec2(1,r),a=v.abs(o),l=t.maxFraction,c=new Oi,h=v.combine(1-l,i,l,s);c.combinePoints(i,h);var f=this.stackPool.allocate(),u=this.inputPool.allocate();for(f.push(this.m_root);f.length>0;){var d=f.pop();if(d!=null&&Oi.testOverlap(d.aabb,c)!==!1){var p=d.aabb.getCenter(),g=d.aabb.getExtents(),_=H0(v.dot(o,v.sub(i,p)))-v.dot(a,g);if(!(_>0))if(d.isLeaf()){u.p1=v.clone(t.p1),u.p2=v.clone(t.p2),u.maxFraction=l;var m=e(u,d.id);if(m===0)break;m>0&&(l=m,h=v.combine(1-l,i,l,s),c.combinePoints(i,h))}else f.push(d.child1),f.push(d.child2)}}this.stackPool.release(f),this.inputPool.release(u)},n})(),$1=(function(){function n(){this.parents=[],this.states=[]}return n.prototype.preorder=function(t){return this.parents.length=0,this.parents.push(t),this.states.length=0,this.states.push(0),this},n.prototype.next=function(){for(;this.parents.length>0;){var t=this.parents.length-1,e=this.parents[t];if(this.states[t]===0)return this.states[t]=1,e;if(this.states[t]===1&&(this.states[t]=2,e.child1))return this.parents.push(e.child1),this.states.push(1),e.child1;if(this.states[t]===2&&(this.states[t]=3,e.child2))return this.parents.push(e.child2),this.states.push(1),e.child2;this.parents.pop(),this.states.pop()}},n.prototype.close=function(){this.parents.length=0},n})(),Z1=Math.max,j1=Math.min,K1=(function(){function n(){var t=this;this.m_tree=new J1,this.m_moveBuffer=[],this.query=function(e,i){t.m_tree.query(e,i)},this.queryCallback=function(e){if(e===t.m_queryProxyId)return!0;var i=j1(e,t.m_queryProxyId),s=Z1(e,t.m_queryProxyId),r=t.m_tree.getUserData(i),o=t.m_tree.getUserData(s);return t.m_callback(r,o),!0}}return n.prototype.getUserData=function(t){return this.m_tree.getUserData(t)},n.prototype.testOverlap=function(t,e){var i=this.m_tree.getFatAABB(t),s=this.m_tree.getFatAABB(e);return Oi.testOverlap(i,s)},n.prototype.getFatAABB=function(t){return this.m_tree.getFatAABB(t)},n.prototype.getProxyCount=function(){return this.m_moveBuffer.length},n.prototype.getTreeHeight=function(){return this.m_tree.getHeight()},n.prototype.getTreeBalance=function(){return this.m_tree.getMaxBalance()},n.prototype.getTreeQuality=function(){return this.m_tree.getAreaRatio()},n.prototype.rayCast=function(t,e){this.m_tree.rayCast(t,e)},n.prototype.shiftOrigin=function(t){this.m_tree.shiftOrigin(t)},n.prototype.createProxy=function(t,e){var i=this.m_tree.createProxy(t,e);return this.bufferMove(i),i},n.prototype.destroyProxy=function(t){this.unbufferMove(t),this.m_tree.destroyProxy(t)},n.prototype.moveProxy=function(t,e,i){var s=this.m_tree.moveProxy(t,e,i);s&&this.bufferMove(t)},n.prototype.touchProxy=function(t){this.bufferMove(t)},n.prototype.bufferMove=function(t){this.m_moveBuffer.push(t)},n.prototype.unbufferMove=function(t){for(var e=0;e<this.m_moveBuffer.length;++e)this.m_moveBuffer[e]===t&&(this.m_moveBuffer[e]=null)},n.prototype.updatePairs=function(t){for(this.m_callback=t;this.m_moveBuffer.length>0;)if(this.m_queryProxyId=this.m_moveBuffer.pop(),this.m_queryProxyId!==null){var e=this.m_tree.getFatAABB(this.m_queryProxyId);this.m_tree.query(e,this.queryCallback)}},n})(),Xg=Math.sin,qg=Math.cos,Gp=Math.sqrt;function j(n,t){return{x:n,y:t}}function Q1(n){return{s:Xg(n),c:qg(n)}}function Ei(n,t,e){return n.x=t,n.y=e,n}function q(n,t){return n.x=t.x,n.y=t.y,n}function Ut(n){return n.x=0,n.y=0,n}function cc(n){return n.x=-n.x,n.y=-n.y,n}function Un(n,t){return n.x+=t.x,n.y+=t.y,n}function tS(n,t,e){return n.x=t.x+e.x,n.y=t.y+e.y,n}function Ys(n,t){return n.x-=t.x,n.y-=t.y,n}function Yt(n,t,e){return n.x=t.x-e.x,n.y=t.y-e.y,n}function W0(n,t){return n.x*=t,n.y*=t,n}function zt(n,t,e){return n.x=t*e.x,n.y=t*e.y,n}function is(n,t,e){return n.x+=t*e.x,n.y+=t*e.y,n}function oc(n,t,e){return n.x-=t*e.x,n.y-=t*e.y,n}function He(n,t,e,i,s){return n.x=t*e.x+i*s.x,n.y=t*e.y+i*s.y,n}function As(n,t,e,i,s,r,o){return n.x=t*e.x+i*s.x+r*o.x,n.y=t*e.y+i*s.y+r*o.y,n}function eS(n){var t=Gp(n.x*n.x+n.y*n.y);if(t!==0){var e=1/t;n.x*=e,n.y*=e}return t}function ns(n){var t=Gp(n.x*n.x+n.y*n.y);if(t>0){var e=1/t;n.x*=e,n.y*=e}return n}function _o(n,t,e){var i=e*t.y,s=-e*t.x;return n.x=i,n.y=s,n}function vn(n,t,e){var i=-t*e.y,s=t*e.x;return n.x=i,n.y=s,n}function Kt(n,t){return n.x*t.y-n.y*t.x}function lt(n,t){return n.x*t.x+n.y*t.y}function go(n){return n.x*n.x+n.y*n.y}function Yg(n,t){var e=n.x-t.x,i=n.y-t.y;return Gp(e*e+i*i)}function yo(n,t){var e=n.x-t.x,i=n.y-t.y;return e*e+i*i}function iS(n,t){return n.c=qg(t),n.s=Xg(t),n}function On(n,t,e){return n.x=t.c*e.x-t.s*e.y,n.y=t.s*e.x+t.c*e.y,n}function Oa(n,t,e){var i=t.c*e.x+t.s*e.y,s=-t.s*e.x+t.c*e.y;return n.x=i,n.y=s,n}function nS(n,t,e,i){var s=t.c*i.x+t.s*i.y,r=-t.s*i.x+t.c*i.y,o=e.c*s-e.s*r,a=e.s*s+e.c*r;return n.x=o,n.y=a,n}function bo(n,t,e){return{p:j(n,t),q:Q1(e)}}function cf(n,t){return n.p.x=t.p.x,n.p.y=t.p.y,n.q.s=t.q.s,n.q.c=t.q.c,n}function qt(n,t,e){var i=t.q.c*e.x-t.q.s*e.y+t.p.x,s=t.q.s*e.x+t.q.c*e.y+t.p.y;return n.x=i,n.y=s,n}function Wp(n,t,e){var i=e.x-t.p.x,s=e.y-t.p.y,r=t.q.c*i+t.q.s*s,o=-t.q.s*i+t.q.c*s;return n.x=r,n.y=o,n}function Jg(n,t,e,i){var s=t.q.c*i.x-t.q.s*i.y+t.p.x,r=t.q.s*i.x+t.q.c*i.y+t.p.y,o=s-e.p.x,a=r-e.p.y,l=e.q.c*o+e.q.s*a,c=-e.q.s*o+e.q.c*a;return n.x=l,n.y=c,n}function $g(n,t,e){var i=t.q.c*e.q.c+t.q.s*e.q.s,s=t.q.c*e.q.s-t.q.s*e.q.c,r=t.q.c*(e.p.x-t.p.x)+t.q.s*(e.p.y-t.p.y),o=-t.q.s*(e.p.x-t.p.x)+t.q.c*(e.p.y-t.p.y);return n.q.c=i,n.q.s=s,n.p.x=r,n.p.y=o,n}var X0=Math.sin,q0=Math.cos,sS=Math.atan2,it=(function(){function n(t){if(!(this instanceof n))return new n(t);typeof t=="number"?this.setAngle(t):typeof t=="object"?this.setRot(t):this.setIdentity()}return n.neo=function(t){var e=Object.create(n.prototype);return e.setAngle(t),e},n.clone=function(t){var e=Object.create(n.prototype);return e.s=t.s,e.c=t.c,e},n.identity=function(){var t=Object.create(n.prototype);return t.s=0,t.c=1,t},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.s)&&Number.isFinite(t.c)},n.assert=function(t){},n.prototype.setIdentity=function(){this.s=0,this.c=1},n.prototype.set=function(t){typeof t=="object"?(this.s=t.s,this.c=t.c):(this.s=X0(t),this.c=q0(t))},n.prototype.setRot=function(t){this.s=t.s,this.c=t.c},n.prototype.setAngle=function(t){this.s=X0(t),this.c=q0(t)},n.prototype.getAngle=function(){return sS(this.s,this.c)},n.prototype.getXAxis=function(){return v.neo(this.c,this.s)},n.prototype.getYAxis=function(){return v.neo(-this.s,this.c)},n.mul=function(t,e){if("c"in e&&"s"in e){var i=n.identity();return i.s=t.s*e.c+t.c*e.s,i.c=t.c*e.c-t.s*e.s,i}else if("x"in e&&"y"in e)return v.neo(t.c*e.x-t.s*e.y,t.s*e.x+t.c*e.y)},n.mulRot=function(t,e){var i=n.identity();return i.s=t.s*e.c+t.c*e.s,i.c=t.c*e.c-t.s*e.s,i},n.mulVec2=function(t,e){return v.neo(t.c*e.x-t.s*e.y,t.s*e.x+t.c*e.y)},n.mulSub=function(t,e,i){var s=t.c*(e.x-i.x)-t.s*(e.y-i.y),r=t.s*(e.x-i.x)+t.c*(e.y-i.y);return v.neo(s,r)},n.mulT=function(t,e){if("c"in e&&"s"in e){var i=n.identity();return i.s=t.c*e.s-t.s*e.c,i.c=t.c*e.c+t.s*e.s,i}else if("x"in e&&"y"in e)return v.neo(t.c*e.x+t.s*e.y,-t.s*e.x+t.c*e.y)},n.mulTRot=function(t,e){var i=n.identity();return i.s=t.c*e.s-t.s*e.c,i.c=t.c*e.c+t.s*e.s,i},n.mulTVec2=function(t,e){return v.neo(t.c*e.x+t.s*e.y,-t.s*e.x+t.c*e.y)},n})(),rS=Math.atan2,Y0=Math.PI,io=j(0,0),Va=(function(){function n(){this.localCenter=v.zero(),this.c=v.zero(),this.a=0,this.alpha0=0,this.c0=v.zero(),this.a0=0}return n.prototype.recycle=function(){Ut(this.localCenter),Ut(this.c),this.a=0,this.alpha0=0,Ut(this.c0),this.a0=0},n.prototype.setTransform=function(t){qt(io,t,this.localCenter),q(this.c,io),q(this.c0,io),this.a=this.a0=rS(t.q.s,t.q.c)},n.prototype.setLocalCenter=function(t,e){q(this.localCenter,t),qt(io,e,this.localCenter),q(this.c,io),q(this.c0,io)},n.prototype.getTransform=function(t,e){e===void 0&&(e=0),iS(t.q,(1-e)*this.a0+e*this.a),He(t.p,1-e,this.c0,e,this.c),Ys(t.p,On(io,t.q,this.localCenter))},n.prototype.advance=function(t){var e=(t-this.alpha0)/(1-this.alpha0);He(this.c0,e,this.c,1-e,this.c0),this.a0=e*this.a+(1-e)*this.a0,this.alpha0=t},n.prototype.forward=function(){this.a0=this.a,q(this.c0,this.c)},n.prototype.normalize=function(){var t=Wg(this.a0,-Y0,+Y0);this.a-=this.a0-t,this.a0=t},n.prototype.isValid=function(){return Number.isFinite(this.localCenter.x)&&Number.isFinite(this.localCenter.y)&&Number.isFinite(this.c0.x)&&Number.isFinite(this.c0.y)&&Number.isFinite(this.c.x)&&Number.isFinite(this.c.y)&&Number.isFinite(this.a0)&&Number.isFinite(this.a)&&Number.isFinite(this.alpha0)},n.prototype.set=function(t){q(this.localCenter,t.localCenter),q(this.c,t.c),this.a=t.a,this.alpha0=t.alpha0,q(this.c0,t.c0),this.a0=t.a0},n})(),ss=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);this.p=v.zero(),this.q=it.identity(),typeof t<"u"&&this.p.setVec2(t),typeof e<"u"&&this.q.setAngle(e)}return n.clone=function(t){var e=Object.create(n.prototype);return e.p=v.clone(t.p),e.q=it.clone(t.q),e},n.neo=function(t,e){var i=Object.create(n.prototype);return i.p=v.clone(t),i.q=it.clone(e),i},n.identity=function(){var t=Object.create(n.prototype);return t.p=v.zero(),t.q=it.identity(),t},n.prototype.setIdentity=function(){this.p.setZero(),this.q.setIdentity()},n.prototype.set=function(t,e){typeof e>"u"?(this.p.set(t.p),this.q.set(t.q)):(this.p.set(t),this.q.set(e))},n.prototype.setNum=function(t,e){this.p.setVec2(t),this.q.setAngle(e)},n.prototype.setTransform=function(t){this.p.setVec2(t.p),this.q.setRot(t.q)},n.isValid=function(t){return t===null||typeof t>"u"?!1:v.isValid(t.p)&&it.isValid(t.q)},n.assert=function(t){},n.mul=function(t,e){if(Array.isArray(e)){for(var i=[],s=0;s<e.length;s++)i[s]=n.mul(t,e[s]);return i}else{if("x"in e&&"y"in e)return n.mulVec2(t,e);if("p"in e&&"q"in e)return n.mulXf(t,e)}},n.mulAll=function(t,e){for(var i=[],s=0;s<e.length;s++)i[s]=n.mul(t,e[s]);return i},n.mulFn=function(t){return function(e){return n.mul(t,e)}},n.mulVec2=function(t,e){var i=t.q.c*e.x-t.q.s*e.y+t.p.x,s=t.q.s*e.x+t.q.c*e.y+t.p.y;return v.neo(i,s)},n.mulXf=function(t,e){var i=n.identity();return i.q=it.mulRot(t.q,e.q),i.p=v.add(it.mulVec2(t.q,e.p),t.p),i},n.mulT=function(t,e){if("x"in e&&"y"in e)return n.mulTVec2(t,e);if("p"in e&&"q"in e)return n.mulTXf(t,e)},n.mulTVec2=function(t,e){var i=e.x-t.p.x,s=e.y-t.p.y,r=t.q.c*i+t.q.s*s,o=-t.q.s*i+t.q.c*s;return v.neo(r,o)},n.mulTXf=function(t,e){var i=n.identity();return i.q.setRot(it.mulTRot(t.q,e.q)),i.p.setVec2(it.mulTVec2(t.q,v.sub(e.p,t.p))),i},n})(),oS=(function(){function n(){this.v=v.zero(),this.w=0}return n})(),Zg=Math.sin,jg=Math.cos,aS=(function(){function n(){this.c=v.zero(),this.a=0}return n.prototype.getTransform=function(t,e){return t.q.c=jg(this.a),t.q.s=Zg(this.a),t.p.x=this.c.x-(t.q.c*e.x-t.q.s*e.y),t.p.y=this.c.y-(t.q.s*e.x+t.q.c*e.y),t},n})();function Fu(n,t,e,i){return n.q.c=jg(i),n.q.s=Zg(i),n.p.x=e.x-(n.q.c*t.x-n.q.s*t.y),n.p.y=e.y-(n.q.s*t.x+n.q.c*t.y),n}var Mo=(function(){function n(){this.style={},this.appData={}}return n.isValid=function(t){return t===null||typeof t>"u"?!1:typeof t.m_type=="string"&&typeof t.m_radius=="number"},n})(),J0=new Oi,$0=new Oi,Z0=j(0,0),lS={userData:null,friction:.2,restitution:0,density:0,isSensor:!1,filterGroupIndex:0,filterCategoryBits:1,filterMaskBits:65535},j0=(function(){function n(t,e){this.aabb=new Oi,this.fixture=t,this.childIndex=e}return n})(),hf=(function(){function n(t,e,i){this.style={},this.appData={},e.shape?(i=e,e=e.shape):typeof i=="number"&&(i={density:i}),i=Mn(i,lS),this.m_body=t,this.m_friction=i.friction,this.m_restitution=i.restitution,this.m_density=i.density,this.m_isSensor=i.isSensor,this.m_filterGroupIndex=i.filterGroupIndex,this.m_filterCategoryBits=i.filterCategoryBits,this.m_filterMaskBits=i.filterMaskBits,this.m_shape=e,this.m_next=null,this.m_proxies=[],this.m_proxyCount=0;for(var s=this.m_shape.getChildCount(),r=0;r<s;++r)this.m_proxies[r]=new j0(this,r);this.m_userData=i.userData,typeof i.style=="object"&&i.style!==null&&(this.style=i.style)}return n.prototype._reset=function(){var t=this.getBody(),e=t.m_world.m_broadPhase;this.destroyProxies(e),this.m_shape._reset&&this.m_shape._reset();for(var i=this.m_shape.getChildCount(),s=0;s<i;++s)this.m_proxies[s]=new j0(this,s);this.createProxies(e,t.m_xf),t.resetMassData()},n.prototype._serialize=function(){return{friction:this.m_friction,restitution:this.m_restitution,density:this.m_density,isSensor:this.m_isSensor,filterGroupIndex:this.m_filterGroupIndex,filterCategoryBits:this.m_filterCategoryBits,filterMaskBits:this.m_filterMaskBits,shape:this.m_shape}},n._deserialize=function(t,e,i){var s=i(Mo,t.shape),r=s&&new n(e,s,t);return r},n.prototype.getType=function(){return this.m_shape.m_type},n.prototype.getShape=function(){return this.m_shape},n.prototype.isSensor=function(){return this.m_isSensor},n.prototype.setSensor=function(t){t!=this.m_isSensor&&(this.m_body.setAwake(!0),this.m_isSensor=t)},n.prototype.getUserData=function(){return this.m_userData},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getBody=function(){return this.m_body},n.prototype.getNext=function(){return this.m_next},n.prototype.getDensity=function(){return this.m_density},n.prototype.setDensity=function(t){this.m_density=t},n.prototype.getFriction=function(){return this.m_friction},n.prototype.setFriction=function(t){this.m_friction=t},n.prototype.getRestitution=function(){return this.m_restitution},n.prototype.setRestitution=function(t){this.m_restitution=t},n.prototype.testPoint=function(t){return this.m_shape.testPoint(this.m_body.getTransform(),t)},n.prototype.rayCast=function(t,e,i){return this.m_shape.rayCast(t,e,this.m_body.getTransform(),i)},n.prototype.getMassData=function(t){this.m_shape.computeMass(t,this.m_density)},n.prototype.getAABB=function(t){return this.m_proxies[t].aabb},n.prototype.createProxies=function(t,e){this.m_proxyCount=this.m_shape.getChildCount();for(var i=0;i<this.m_proxyCount;++i){var s=this.m_proxies[i];this.m_shape.computeAABB(s.aabb,e,i),s.proxyId=t.createProxy(s.aabb,s)}},n.prototype.destroyProxies=function(t){for(var e=0;e<this.m_proxyCount;++e){var i=this.m_proxies[e];t.destroyProxy(i.proxyId),i.proxyId=null}this.m_proxyCount=0},n.prototype.synchronize=function(t,e,i){for(var s=0;s<this.m_proxyCount;++s){var r=this.m_proxies[s];this.m_shape.computeAABB(J0,e,r.childIndex),this.m_shape.computeAABB($0,i,r.childIndex),r.aabb.combine(J0,$0),Yt(Z0,i.p,e.p),t.moveProxy(r.proxyId,r.aabb,Z0)}},n.prototype.setFilterData=function(t){this.m_filterGroupIndex=t.groupIndex,this.m_filterCategoryBits=t.categoryBits,this.m_filterMaskBits=t.maskBits,this.refilter()},n.prototype.getFilterGroupIndex=function(){return this.m_filterGroupIndex},n.prototype.setFilterGroupIndex=function(t){this.m_filterGroupIndex=t,this.refilter()},n.prototype.getFilterCategoryBits=function(){return this.m_filterCategoryBits},n.prototype.setFilterCategoryBits=function(t){this.m_filterCategoryBits=t,this.refilter()},n.prototype.getFilterMaskBits=function(){return this.m_filterMaskBits},n.prototype.setFilterMaskBits=function(t){this.m_filterMaskBits=t,this.refilter()},n.prototype.refilter=function(){if(this.m_body!=null){for(var t=this.m_body.getContactList();t;){var e=t.contact,i=e.getFixtureA(),s=e.getFixtureB();(i==this||s==this)&&e.flagForFiltering(),t=t.next}var r=this.m_body.getWorld();if(r!=null)for(var o=r.m_broadPhase,a=0;a<this.m_proxyCount;++a)o.touchProxy(this.m_proxies[a].proxyId)}},n.prototype.shouldCollide=function(t){if(t.m_filterGroupIndex===this.m_filterGroupIndex&&t.m_filterGroupIndex!==0)return t.m_filterGroupIndex>0;var e=(t.m_filterMaskBits&this.m_filterCategoryBits)!==0,i=(t.m_filterCategoryBits&this.m_filterMaskBits)!==0,s=e&&i;return s},n})(),Ua="static",K0="kinematic",jn="dynamic",Uu=j(0,0),no=j(0,0),Ou=j(0,0),Vu=j(0,0),Q0=bo(0,0,0),cS={type:Ua,position:v.zero(),angle:0,linearVelocity:v.zero(),angularVelocity:0,linearDamping:0,angularDamping:0,fixedRotation:!1,bullet:!1,gravityScale:1,allowSleep:!0,awake:!0,active:!0,userData:null},Ae=(function(){function n(t,e){this.style={},this.appData={},e=Mn(e,cS),this.m_world=t,this.m_awakeFlag=e.awake,this.m_autoSleepFlag=e.allowSleep,this.m_bulletFlag=e.bullet,this.m_fixedRotationFlag=e.fixedRotation,this.m_activeFlag=e.active,this.m_islandFlag=!1,this.m_toiFlag=!1,this.m_userData=e.userData,this.m_type=e.type,this.m_type==jn?(this.m_mass=1,this.m_invMass=1):(this.m_mass=0,this.m_invMass=0),this.m_I=0,this.m_invI=0,this.m_xf=ss.identity(),this.m_xf.p.setVec2(e.position),this.m_xf.q.setAngle(e.angle),this.m_sweep=new Va,this.m_sweep.setTransform(this.m_xf),this.c_velocity=new oS,this.c_position=new aS,this.m_force=v.zero(),this.m_torque=0,this.m_linearVelocity=v.clone(e.linearVelocity),this.m_angularVelocity=e.angularVelocity,this.m_linearDamping=e.linearDamping,this.m_angularDamping=e.angularDamping,this.m_gravityScale=e.gravityScale,this.m_sleepTime=0,this.m_jointList=null,this.m_contactList=null,this.m_fixtureList=null,this.m_prev=null,this.m_next=null,this.m_destroyed=!1,typeof e.style=="object"&&e.style!==null&&(this.style=e.style)}return n.prototype._serialize=function(){for(var t=[],e=this.m_fixtureList;e;e=e.m_next)t.push(e);return{type:this.m_type,bullet:this.m_bulletFlag,fixedRotation:this.m_fixedRotationFlag,position:this.m_xf.p,angle:this.m_xf.q.getAngle(),linearVelocity:this.m_linearVelocity,angularVelocity:this.m_angularVelocity,fixtures:t}},n._deserialize=function(t,e,i){var s=new n(e,t);if(t.fixtures)for(var r=t.fixtures.length-1;r>=0;r--){var o=i(hf,t.fixtures[r],s);s._addFixture(o)}return s},n.prototype.isWorldLocked=function(){return!!(this.m_world&&this.m_world.isLocked())},n.prototype.getWorld=function(){return this.m_world},n.prototype.getNext=function(){return this.m_next},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getUserData=function(){return this.m_userData},n.prototype.getFixtureList=function(){return this.m_fixtureList},n.prototype.getJointList=function(){return this.m_jointList},n.prototype.getContactList=function(){return this.m_contactList},n.prototype.isStatic=function(){return this.m_type==Ua},n.prototype.isDynamic=function(){return this.m_type==jn},n.prototype.isKinematic=function(){return this.m_type==K0},n.prototype.setStatic=function(){return this.setType(Ua),this},n.prototype.setDynamic=function(){return this.setType(jn),this},n.prototype.setKinematic=function(){return this.setType(K0),this},n.prototype.getType=function(){return this.m_type},n.prototype.setType=function(t){if(this.isWorldLocked()!=!0&&this.m_type!=t){this.m_type=t,this.resetMassData(),this.m_type==Ua&&(this.m_linearVelocity.setZero(),this.m_angularVelocity=0,this.m_sweep.forward(),this.synchronizeFixtures()),this.setAwake(!0),this.m_force.setZero(),this.m_torque=0;for(var e=this.m_contactList;e;){var i=e;e=e.next,this.m_world.destroyContact(i.contact)}this.m_contactList=null;for(var s=this.m_world.m_broadPhase,r=this.m_fixtureList;r;r=r.m_next)for(var o=0;o<r.m_proxyCount;++o)s.touchProxy(r.m_proxies[o].proxyId)}},n.prototype.isBullet=function(){return this.m_bulletFlag},n.prototype.setBullet=function(t){this.m_bulletFlag=!!t},n.prototype.isSleepingAllowed=function(){return this.m_autoSleepFlag},n.prototype.setSleepingAllowed=function(t){this.m_autoSleepFlag=!!t,this.m_autoSleepFlag==!1&&this.setAwake(!0)},n.prototype.isAwake=function(){return this.m_awakeFlag},n.prototype.setAwake=function(t){t?(this.m_awakeFlag=!0,this.m_sleepTime=0):(this.m_awakeFlag=!1,this.m_sleepTime=0,this.m_linearVelocity.setZero(),this.m_angularVelocity=0,this.m_force.setZero(),this.m_torque=0)},n.prototype.isActive=function(){return this.m_activeFlag},n.prototype.setActive=function(t){if(t!=this.m_activeFlag)if(this.m_activeFlag=!!t,this.m_activeFlag){for(var e=this.m_world.m_broadPhase,i=this.m_fixtureList;i;i=i.m_next)i.createProxies(e,this.m_xf);this.m_world.m_newFixture=!0}else{for(var e=this.m_world.m_broadPhase,i=this.m_fixtureList;i;i=i.m_next)i.destroyProxies(e);for(var s=this.m_contactList;s;){var r=s;s=s.next,this.m_world.destroyContact(r.contact)}this.m_contactList=null}},n.prototype.isFixedRotation=function(){return this.m_fixedRotationFlag},n.prototype.setFixedRotation=function(t){this.m_fixedRotationFlag!=t&&(this.m_fixedRotationFlag=!!t,this.m_angularVelocity=0,this.resetMassData())},n.prototype.getTransform=function(){return this.m_xf},n.prototype.setTransform=function(t,e){if(this.isWorldLocked()!=!0){typeof e=="number"?this.m_xf.setNum(t,e):this.m_xf.setTransform(t),this.m_sweep.setTransform(this.m_xf);for(var i=this.m_world.m_broadPhase,s=this.m_fixtureList;s;s=s.m_next)s.synchronize(i,this.m_xf,this.m_xf);this.setAwake(!0)}},n.prototype.synchronizeTransform=function(){this.m_sweep.getTransform(this.m_xf,1)},n.prototype.synchronizeFixtures=function(){this.m_sweep.getTransform(Q0,0);for(var t=this.m_world.m_broadPhase,e=this.m_fixtureList;e;e=e.m_next)e.synchronize(t,Q0,this.m_xf)},n.prototype.advance=function(t){this.m_sweep.advance(t),q(this.m_sweep.c,this.m_sweep.c0),this.m_sweep.a=this.m_sweep.a0,this.m_sweep.getTransform(this.m_xf,1)},n.prototype.getPosition=function(){return this.m_xf.p},n.prototype.setPosition=function(t){this.setTransform(t,this.m_sweep.a)},n.prototype.getAngle=function(){return this.m_sweep.a},n.prototype.setAngle=function(t){this.setTransform(this.m_xf.p,t)},n.prototype.getWorldCenter=function(){return this.m_sweep.c},n.prototype.getLocalCenter=function(){return this.m_sweep.localCenter},n.prototype.getLinearVelocity=function(){return this.m_linearVelocity},n.prototype.getLinearVelocityFromWorldPoint=function(t){var e=v.sub(t,this.m_sweep.c);return v.add(this.m_linearVelocity,v.crossNumVec2(this.m_angularVelocity,e))},n.prototype.getLinearVelocityFromLocalPoint=function(t){return this.getLinearVelocityFromWorldPoint(this.getWorldPoint(t))},n.prototype.setLinearVelocity=function(t){this.m_type!=Ua&&(v.dot(t,t)>0&&this.setAwake(!0),this.m_linearVelocity.setVec2(t))},n.prototype.getAngularVelocity=function(){return this.m_angularVelocity},n.prototype.setAngularVelocity=function(t){this.m_type!=Ua&&(t*t>0&&this.setAwake(!0),this.m_angularVelocity=t)},n.prototype.getLinearDamping=function(){return this.m_linearDamping},n.prototype.setLinearDamping=function(t){this.m_linearDamping=t},n.prototype.getAngularDamping=function(){return this.m_angularDamping},n.prototype.setAngularDamping=function(t){this.m_angularDamping=t},n.prototype.getGravityScale=function(){return this.m_gravityScale},n.prototype.setGravityScale=function(t){this.m_gravityScale=t},n.prototype.getMass=function(){return this.m_mass},n.prototype.getInertia=function(){return this.m_I+this.m_mass*v.dot(this.m_sweep.localCenter,this.m_sweep.localCenter)},n.prototype.getMassData=function(t){t.mass=this.m_mass,t.I=this.getInertia(),q(t.center,this.m_sweep.localCenter)},n.prototype.resetMassData=function(){if(this.m_mass=0,this.m_invMass=0,this.m_I=0,this.m_invI=0,Ut(this.m_sweep.localCenter),this.isStatic()||this.isKinematic()){q(this.m_sweep.c0,this.m_xf.p),q(this.m_sweep.c,this.m_xf.p),this.m_sweep.a0=this.m_sweep.a;return}Ut(no);for(var t=this.m_fixtureList;t;t=t.m_next)if(t.m_density!=0){var e={mass:0,center:j(0,0),I:0};t.getMassData(e),this.m_mass+=e.mass,is(no,e.mass,e.center),this.m_I+=e.I}this.m_mass>0?(this.m_invMass=1/this.m_mass,zt(no,this.m_invMass,no)):(this.m_mass=1,this.m_invMass=1),this.m_I>0&&this.m_fixedRotationFlag==!1?(this.m_I-=this.m_mass*lt(no,no),this.m_invI=1/this.m_I):(this.m_I=0,this.m_invI=0),q(Uu,this.m_sweep.c),this.m_sweep.setLocalCenter(no,this.m_xf),Yt(Ou,this.m_sweep.c,Uu),vn(Vu,this.m_angularVelocity,Ou),Un(this.m_linearVelocity,Vu)},n.prototype.setMassData=function(t){this.isWorldLocked()!=!0&&this.m_type==jn&&(this.m_invMass=0,this.m_I=0,this.m_invI=0,this.m_mass=t.mass,this.m_mass<=0&&(this.m_mass=1),this.m_invMass=1/this.m_mass,t.I>0&&this.m_fixedRotationFlag==!1&&(this.m_I=t.I-this.m_mass*lt(t.center,t.center),this.m_invI=1/this.m_I),q(Uu,this.m_sweep.c),this.m_sweep.setLocalCenter(t.center,this.m_xf),Yt(Ou,this.m_sweep.c,Uu),vn(Vu,this.m_angularVelocity,Ou),Un(this.m_linearVelocity,Vu))},n.prototype.applyForce=function(t,e,i){i===void 0&&(i=!0),this.m_type==jn&&(i&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_force.add(t),this.m_torque+=v.crossVec2Vec2(v.sub(e,this.m_sweep.c),t)))},n.prototype.applyForceToCenter=function(t,e){e===void 0&&(e=!0),this.m_type==jn&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&this.m_force.add(t))},n.prototype.applyTorque=function(t,e){e===void 0&&(e=!0),this.m_type==jn&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_torque+=t))},n.prototype.applyLinearImpulse=function(t,e,i){i===void 0&&(i=!0),this.m_type==jn&&(i&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_linearVelocity.addMul(this.m_invMass,t),this.m_angularVelocity+=this.m_invI*v.crossVec2Vec2(v.sub(e,this.m_sweep.c),t)))},n.prototype.applyAngularImpulse=function(t,e){e===void 0&&(e=!0),this.m_type==jn&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_angularVelocity+=this.m_invI*t))},n.prototype.shouldCollide=function(t){if(this.m_type!=jn&&t.m_type!=jn)return!1;for(var e=this.m_jointList;e;e=e.next)if(e.other==t&&e.joint.m_collideConnected==!1)return!1;return!0},n.prototype._addFixture=function(t){if(this.isWorldLocked()==!0)return null;if(this.m_activeFlag){var e=this.m_world.m_broadPhase;t.createProxies(e,this.m_xf)}return t.m_next=this.m_fixtureList,this.m_fixtureList=t,t.m_density>0&&this.resetMassData(),this.m_world.m_newFixture=!0,t},n.prototype.createFixture=function(t,e){if(this.isWorldLocked()==!0)return null;var i=new hf(this,t,e);return this._addFixture(i),this.m_world.publish("add-fixture",i),i},n.prototype.destroyFixture=function(t){if(this.isWorldLocked()!=!0){if(this.m_fixtureList===t)this.m_fixtureList=t.m_next;else for(var e=this.m_fixtureList;e!=null;){if(e.m_next===t){e.m_next=t.m_next;break}e=e.m_next}for(var i=this.m_contactList;i;){var s=i.contact;i=i.next;var r=s.getFixtureA(),o=s.getFixtureB();(t==r||t==o)&&this.m_world.destroyContact(s)}if(this.m_activeFlag){var a=this.m_world.m_broadPhase;t.destroyProxies(a)}t.m_body=null,t.m_next=null,this.m_world.publish("remove-fixture",t),this.resetMassData()}},n.prototype.getWorldPoint=function(t){return ss.mulVec2(this.m_xf,t)},n.prototype.getWorldVector=function(t){return it.mulVec2(this.m_xf.q,t)},n.prototype.getLocalPoint=function(t){return ss.mulTVec2(this.m_xf,t)},n.prototype.getLocalVector=function(t){return it.mulTVec2(this.m_xf.q,t)},n.STATIC="static",n.KINEMATIC="kinematic",n.DYNAMIC="dynamic",n})(),tg=(function(){function n(){this.other=null,this.joint=null,this.prev=null,this.next=null}return n})(),Yi=(function(){function n(t,e,i){this.m_type="unknown-joint",this.m_prev=null,this.m_next=null,this.m_edgeA=new tg,this.m_edgeB=new tg,this.m_islandFlag=!1,this.style={},this.appData={},e="bodyA"in t?t.bodyA:e,i="bodyB"in t?t.bodyB:i,this.m_bodyA=e,this.m_bodyB=i,this.m_collideConnected=!!t.collideConnected,this.m_userData=t.userData,typeof t.style=="object"&&t.style!==null&&(this.style=t.style)}return n.prototype.isActive=function(){return this.m_bodyA.isActive()&&this.m_bodyB.isActive()},n.prototype.getType=function(){return this.m_type},n.prototype.getBodyA=function(){return this.m_bodyA},n.prototype.getBodyB=function(){return this.m_bodyB},n.prototype.getNext=function(){return this.m_next},n.prototype.getUserData=function(){return this.m_userData},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getCollideConnected=function(){return this.m_collideConnected},n.prototype.shiftOrigin=function(t){},n.prototype._resetAnchors=function(t){return this._reset(t)},n})(),qe={gjkCalls:0,gjkIters:0,gjkMaxIters:0,toiTime:0,toiMaxTime:0,toiCalls:0,toiIters:0,toiMaxIters:0,toiRootIters:0,toiMaxRootIters:0,toString:function(n){n=typeof n=="string"?n:`
`;var t="";for(var e in this)typeof this[e]!="function"&&typeof this[e]!="object"&&(t+=e+": "+this[e]+n);return t}},hS=function(){return Date.now()},uS=function(n){return Date.now()-n},eg={now:hS,diff:uS},fS=Math.max,zu=j(0,0),ku=j(0,0),gn=j(0,0),Hu=j(0,0),Sp=j(0,0),dS=j(0,0),pS=j(0,0);qe.gjkCalls=0;qe.gjkIters=0;qe.gjkMaxIters=0;var Xp=(function(){function n(){this.proxyA=new vo,this.proxyB=new vo,this.transformA=ss.identity(),this.transformB=ss.identity(),this.useRadii=!1}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.transformA.setIdentity(),this.transformB.setIdentity(),this.useRadii=!1},n})(),qp=(function(){function n(){this.pointA=j(0,0),this.pointB=j(0,0),this.distance=0,this.iterations=0}return n.prototype.recycle=function(){Ut(this.pointA),Ut(this.pointB),this.distance=0,this.iterations=0},n})(),Yp=(function(){function n(){this.metric=0,this.indexA=[],this.indexB=[],this.count=0}return n.prototype.recycle=function(){this.metric=0,this.indexA.length=0,this.indexB.length=0,this.count=0},n})(),Ao=function(n,t,e){++qe.gjkCalls;var i=e.proxyA,s=e.proxyB,r=e.transformA,o=e.transformB;Kn.recycle(),Kn.readCache(t,i,r,s,o);for(var a=Kn.m_v,l=bt.maxDistanceIterations,c=[],h=[],f=0,u=0;u<l;){f=Kn.m_count;for(var d=0;d<f;++d)c[d]=a[d].indexA,h[d]=a[d].indexB;if(Kn.solve(),Kn.m_count===3)break;var p=Kn.getSearchDirection();if(go(p)<tn*tn)break;var g=a[Kn.m_count];g.indexA=i.getSupport(Oa(zu,r.q,zt(zu,-1,p))),qt(g.wA,r,i.getVertex(g.indexA)),g.indexB=s.getSupport(Oa(zu,o.q,p)),qt(g.wB,o,s.getVertex(g.indexB)),Yt(g.w,g.wB,g.wA),++u,++qe.gjkIters;for(var _=!1,d=0;d<f;++d)if(g.indexA===c[d]&&g.indexB===h[d]){_=!0;break}if(_)break;++Kn.m_count}if(qe.gjkMaxIters=fS(qe.gjkMaxIters,u),Kn.getWitnessPoints(n.pointA,n.pointB),n.distance=Yg(n.pointA,n.pointB),n.iterations=u,Kn.writeCache(t),e.useRadii){var m=i.m_radius,x=s.m_radius;if(n.distance>m+x&&n.distance>tn)n.distance-=m+x,Yt(ku,n.pointB,n.pointA),ns(ku),is(n.pointA,m,ku),oc(n.pointB,x,ku);else{var w=Yt(zu,n.pointA,n.pointB);q(n.pointA,w),q(n.pointB,w),n.distance=0}}},vo=(function(){function n(){this.m_vertices=[],this.m_count=0,this.m_radius=0}return n.prototype.recycle=function(){this.m_vertices.length=0,this.m_count=0,this.m_radius=0},n.prototype.getVertexCount=function(){return this.m_count},n.prototype.getVertex=function(t){return this.m_vertices[t]},n.prototype.getSupport=function(t){for(var e=0,i=-1/0,s=0;s<this.m_count;++s){var r=lt(this.m_vertices[s],t);r>i&&(e=s,i=r)}return e},n.prototype.getSupportVertex=function(t){return this.m_vertices[this.getSupport(t)]},n.prototype.set=function(t,e){t.computeDistanceProxy(this,e)},n.prototype.setVertices=function(t,e,i){this.m_vertices=t,this.m_count=e,this.m_radius=i},n})(),wp=(function(){function n(){this.wA=j(0,0),this.indexA=0,this.wB=j(0,0),this.indexB=0,this.w=j(0,0),this.a=0}return n.prototype.recycle=function(){this.indexA=0,this.indexB=0,Ut(this.wA),Ut(this.wB),Ut(this.w),this.a=0},n.prototype.set=function(t){this.indexA=t.indexA,this.indexB=t.indexB,q(this.wA,t.wA),q(this.wB,t.wB),q(this.w,t.w),this.a=t.a},n})(),Gu=j(0,0),Zl=j(0,0),mS=(function(){function n(){this.m_v1=new wp,this.m_v2=new wp,this.m_v3=new wp,this.m_v=[this.m_v1,this.m_v2,this.m_v3]}return n.prototype.recycle=function(){this.m_v1.recycle(),this.m_v2.recycle(),this.m_v3.recycle(),this.m_count=0},n.prototype.toString=function(){return this.m_count===3?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y,this.m_v2.a,this.m_v2.wA.x,this.m_v2.wA.y,this.m_v2.wB.x,this.m_v2.wB.y,this.m_v3.a,this.m_v3.wA.x,this.m_v3.wA.y,this.m_v3.wB.x,this.m_v3.wB.y].toString():this.m_count===2?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y,this.m_v2.a,this.m_v2.wA.x,this.m_v2.wA.y,this.m_v2.wB.x,this.m_v2.wB.y].toString():this.m_count===1?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y].toString():"+"+this.m_count},n.prototype.readCache=function(t,e,i,s,r){this.m_count=t.count;for(var o=0;o<this.m_count;++o){var a=this.m_v[o];a.indexA=t.indexA[o],a.indexB=t.indexB[o];var l=e.getVertex(a.indexA),c=s.getVertex(a.indexB);qt(a.wA,i,l),qt(a.wB,r,c),Yt(a.w,a.wB,a.wA),a.a=0}if(this.m_count>1){var h=t.metric,f=this.getMetric();(f<.5*h||2*h<f||f<tn)&&(this.m_count=0)}if(this.m_count===0){var a=this.m_v[0];a.indexA=0,a.indexB=0;var l=e.getVertex(0),c=s.getVertex(0);qt(a.wA,i,l),qt(a.wB,r,c),Yt(a.w,a.wB,a.wA),a.a=1,this.m_count=1}},n.prototype.writeCache=function(t){t.metric=this.getMetric(),t.count=this.m_count;for(var e=0;e<this.m_count;++e)t.indexA[e]=this.m_v[e].indexA,t.indexB[e]=this.m_v[e].indexB},n.prototype.getSearchDirection=function(){var t=this.m_v1,e=this.m_v2;switch(this.m_count){case 1:return Ei(Gu,-t.w.x,-t.w.y);case 2:{Yt(gn,e.w,t.w);var i=-Kt(gn,t.w);return i>0?Ei(Gu,-gn.y,gn.x):Ei(Gu,gn.y,-gn.x)}default:return Ut(Gu)}},n.prototype.getClosestPoint=function(){var t=this.m_v1,e=this.m_v2;switch(this.m_count){case 0:return Ut(Zl);case 1:return q(Zl,t.w);case 2:return He(Zl,t.a,t.w,e.a,e.w);case 3:return Ut(Zl);default:return Ut(Zl)}},n.prototype.getWitnessPoints=function(t,e){var i=this.m_v1,s=this.m_v2,r=this.m_v3;switch(this.m_count){case 0:break;case 1:q(t,i.wA),q(e,i.wB);break;case 2:He(t,i.a,i.wA,s.a,s.wA),He(e,i.a,i.wB,s.a,s.wB);break;case 3:As(t,i.a,i.wA,s.a,s.wA,r.a,r.wA),q(e,t);break}},n.prototype.getMetric=function(){switch(this.m_count){case 0:return 0;case 1:return 0;case 2:return Yg(this.m_v1.w,this.m_v2.w);case 3:return Kt(Yt(dS,this.m_v2.w,this.m_v1.w),Yt(pS,this.m_v3.w,this.m_v1.w));default:return 0}},n.prototype.solve=function(){switch(this.m_count){case 1:break;case 2:this.solve2();break;case 3:this.solve3();break}},n.prototype.solve2=function(){var t=this.m_v1.w,e=this.m_v2.w;Yt(gn,e,t);var i=-lt(t,gn);if(i<=0){this.m_v1.a=1,this.m_count=1;return}var s=lt(e,gn);if(s<=0){this.m_v2.a=1,this.m_count=1,this.m_v1.set(this.m_v2);return}var r=1/(s+i);this.m_v1.a=s*r,this.m_v2.a=i*r,this.m_count=2},n.prototype.solve3=function(){var t=this.m_v1.w,e=this.m_v2.w,i=this.m_v3.w;Yt(gn,e,t);var s=lt(t,gn),r=lt(e,gn),o=r,a=-s;Yt(Hu,i,t);var l=lt(t,Hu),c=lt(i,Hu),h=c,f=-l;Yt(Sp,i,e);var u=lt(e,Sp),d=lt(i,Sp),p=d,g=-u,_=Kt(gn,Hu),m=_*Kt(e,i),x=_*Kt(i,t),w=_*Kt(t,e);if(a<=0&&f<=0){this.m_v1.a=1,this.m_count=1;return}if(o>0&&a>0&&w<=0){var b=1/(o+a);this.m_v1.a=o*b,this.m_v2.a=a*b,this.m_count=2;return}if(h>0&&f>0&&x<=0){var S=1/(h+f);this.m_v1.a=h*S,this.m_v3.a=f*S,this.m_count=2,this.m_v2.set(this.m_v3);return}if(o<=0&&g<=0){this.m_v2.a=1,this.m_count=1,this.m_v1.set(this.m_v2);return}if(h<=0&&p<=0){this.m_v3.a=1,this.m_count=1,this.m_v1.set(this.m_v3);return}if(p>0&&g>0&&m<=0){var E=1/(p+g);this.m_v2.a=p*E,this.m_v3.a=g*E,this.m_count=2,this.m_v1.set(this.m_v3);return}var T=1/(m+x+w);this.m_v1.a=m*T,this.m_v2.a=x*T,this.m_v3.a=w*T,this.m_count=3},n})(),Kn=new mS,so=new Xp,ig=new Yp,Ep=new qp,Kg=function(n,t,e,i,s,r){return so.recycle(),so.proxyA.set(n,t),so.proxyB.set(e,i),cf(so.transformA,s),cf(so.transformB,r),so.useRadii=!0,Ep.recycle(),ig.recycle(),Ao(Ep,ig,so),Ep.distance<10*tn};Ao.testOverlap=Kg;Ao.Input=Xp;Ao.Output=qp;Ao.Proxy=vo;Ao.Cache=Yp;var YC=(function(){function n(){this.proxyA=new vo,this.proxyB=new vo,this.transformA=ss.identity(),this.transformB=ss.identity(),this.translationB=v.zero()}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.transformA.setIdentity(),this.transformB.setIdentity(),Ut(this.translationB)},n})();var _S=Math.abs,Wu=Math.max,Qg=(function(){function n(){this.proxyA=new vo,this.proxyB=new vo,this.sweepA=new Va,this.sweepB=new Va}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.sweepA.recycle(),this.sweepB.recycle(),this.tMax=-1},n})(),xn;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_unknown=0]="e_unknown",n[n.e_failed=1]="e_failed",n[n.e_overlapped=2]="e_overlapped",n[n.e_touching=3]="e_touching",n[n.e_separated=4]="e_separated"})(xn||(xn={}));var ty=(function(){function n(){this.state=xn.e_unset,this.t=-1}return n.prototype.recycle=function(){this.state=xn.e_unset,this.t=-1},n})();qe.toiTime=0;qe.toiMaxTime=0;qe.toiCalls=0;qe.toiIters=0;qe.toiMaxIters=0;qe.toiRootIters=0;qe.toiMaxRootIters=0;var Sa=new Xp,Tp=new qp,Cp=new Yp,an=bo(0,0,0),ln=bo(0,0,0),jl=j(0,0),ys=j(0,0),Ln=j(0,0),on=j(0,0),Xu=j(0,0),qu=j(0,0),Yu=j(0,0),Ju=j(0,0),Jp=function(n,t){var e=eg.now();++qe.toiCalls,n.state=xn.e_unknown,n.t=t.tMax;var i=t.proxyA,s=t.proxyB,r=t.sweepA,o=t.sweepB;if(r.normalize(),o.normalize(),!r.isValid()||!o.isValid()){n.state=xn.e_failed;return}var a=t.tMax,l=i.m_radius+s.m_radius,c=Wu(bt.linearSlop,l-3*bt.linearSlop),h=.25*bt.linearSlop,f=0,u=bt.maxTOIIterations,d=0;for(Cp.recycle(),Sa.proxyA.setVertices(i.m_vertices,i.m_count,i.m_radius),Sa.proxyB.setVertices(s.m_vertices,s.m_count,s.m_radius),Sa.useRadii=!1;;){if(r.getTransform(an,f),o.getTransform(ln,f),cf(Sa.transformA,an),cf(Sa.transformB,ln),Ao(Tp,Cp,Sa),Tp.distance<=0){n.state=xn.e_overlapped,n.t=0;break}if(Tp.distance<c+h){n.state=xn.e_touching,n.t=f;break}Kl.initialize(Cp,i,r,s,o,f);for(var p=!1,g=a,_=0;;){var m=Kl.findMinSeparation(g);if(m>c+h){n.state=xn.e_separated,n.t=a,p=!0;break}if(m>c-h){f=g;break}var x=Kl.evaluate(f);if(x<c-h){n.state=xn.e_failed,n.t=f,p=!0;break}if(x<=c+h){n.state=xn.e_touching,n.t=f,p=!0;break}for(var w=0,b=f,S=g;;){var E=void 0;w&1?E=b+(c-x)*(S-b)/(m-x):E=.5*(b+S),++w,++qe.toiRootIters;var T=Kl.evaluate(E);if(_S(T-c)<h){g=E;break}if(T>c?(b=E,x=T):(S=E,m=T),w===50)break}if(qe.toiMaxRootIters=Wu(qe.toiMaxRootIters,w),++_,_===bt.maxPolygonVertices)break}if(++d,++qe.toiIters,p)break;if(d===u){n.state=xn.e_failed,n.t=f;break}}qe.toiMaxIters=Wu(qe.toiMaxIters,d);var y=eg.diff(e);qe.toiMaxTime=Wu(qe.toiMaxTime,y),qe.toiTime+=y,Kl.recycle()},Ss;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_points=1]="e_points",n[n.e_faceA=2]="e_faceA",n[n.e_faceB=3]="e_faceB"})(Ss||(Ss={}));var gS=(function(){function n(){this.m_proxyA=null,this.m_proxyB=null,this.m_sweepA=null,this.m_sweepB=null,this.m_type=Ss.e_unset,this.m_localPoint=j(0,0),this.m_axis=j(0,0),this.indexA=-1,this.indexB=-1}return n.prototype.recycle=function(){this.m_proxyA=null,this.m_proxyB=null,this.m_sweepA=null,this.m_sweepB=null,this.m_type=Ss.e_unset,Ut(this.m_localPoint),Ut(this.m_axis),this.indexA=-1,this.indexB=-1},n.prototype.initialize=function(t,e,i,s,r,o){var a=t.count;if(this.m_proxyA=e,this.m_proxyB=s,this.m_sweepA=i,this.m_sweepB=r,this.m_sweepA.getTransform(an,o),this.m_sweepB.getTransform(ln,o),a===1){this.m_type=Ss.e_points;var l=this.m_proxyA.getVertex(t.indexA[0]),c=this.m_proxyB.getVertex(t.indexB[0]);qt(ys,an,l),qt(Ln,ln,c),Yt(this.m_axis,Ln,ys);var h=eS(this.m_axis);return h}else if(t.indexA[0]===t.indexA[1]){this.m_type=Ss.e_faceB;var f=s.getVertex(t.indexB[0]),u=s.getVertex(t.indexB[1]);_o(this.m_axis,Yt(jl,u,f),1),ns(this.m_axis),On(on,ln.q,this.m_axis),He(this.m_localPoint,.5,f,.5,u),qt(Ln,ln,this.m_localPoint);var d=e.getVertex(t.indexA[0]),p=ss.mulVec2(an,d),h=lt(p,on)-lt(Ln,on);return h<0&&(cc(this.m_axis),h=-h),h}else{this.m_type=Ss.e_faceA;var g=this.m_proxyA.getVertex(t.indexA[0]),_=this.m_proxyA.getVertex(t.indexA[1]);_o(this.m_axis,Yt(jl,_,g),1),ns(this.m_axis),On(on,an.q,this.m_axis),He(this.m_localPoint,.5,g,.5,_),qt(ys,an,this.m_localPoint);var m=this.m_proxyB.getVertex(t.indexB[0]);qt(Ln,ln,m);var h=lt(Ln,on)-lt(ys,on);return h<0&&(cc(this.m_axis),h=-h),h}},n.prototype.compute=function(t,e){switch(this.m_sweepA.getTransform(an,e),this.m_sweepB.getTransform(ln,e),this.m_type){case Ss.e_points:{t&&(Oa(Xu,an.q,this.m_axis),Oa(qu,ln.q,zt(jl,-1,this.m_axis)),this.indexA=this.m_proxyA.getSupport(Xu),this.indexB=this.m_proxyB.getSupport(qu)),q(Yu,this.m_proxyA.getVertex(this.indexA)),q(Ju,this.m_proxyB.getVertex(this.indexB)),qt(ys,an,Yu),qt(Ln,ln,Ju);var i=lt(Ln,this.m_axis)-lt(ys,this.m_axis);return i}case Ss.e_faceA:{On(on,an.q,this.m_axis),qt(ys,an,this.m_localPoint),t&&(Oa(qu,ln.q,zt(jl,-1,on)),this.indexA=-1,this.indexB=this.m_proxyB.getSupport(qu)),q(Ju,this.m_proxyB.getVertex(this.indexB)),qt(Ln,ln,Ju);var i=lt(Ln,on)-lt(ys,on);return i}case Ss.e_faceB:{On(on,ln.q,this.m_axis),qt(Ln,ln,this.m_localPoint),t&&(Oa(Xu,an.q,zt(jl,-1,on)),this.indexB=-1,this.indexA=this.m_proxyA.getSupport(Xu)),q(Yu,this.m_proxyA.getVertex(this.indexA)),qt(ys,an,Yu);var i=lt(ys,on)-lt(Ln,on);return i}default:return t&&(this.indexA=-1,this.indexB=-1),0}},n.prototype.findMinSeparation=function(t){return this.compute(!0,t)},n.prototype.evaluate=function(t){return this.compute(!1,t)},n})(),Kl=new gS;Jp.Input=Qg;Jp.Output=ty;var ng=Math.abs,sg=Math.sqrt,$u=Math.min,$p=(function(){function n(){this.dt=0,this.inv_dt=0,this.velocityIterations=0,this.positionIterations=0,this.warmStarting=!1,this.blockSolve=!0,this.inv_dt0=0,this.dtRatio=1}return n.prototype.reset=function(t){this.dt>0&&(this.inv_dt0=this.inv_dt),this.dt=t,this.inv_dt=t==0?0:1/t,this.dtRatio=t*this.inv_dt0},n})(),wa=new $p,zs=j(0,0),Ui=j(0,0),Zu=j(0,0),Ea=new Qg,Rp=new ty,rg=new Va,og=new Va,ag=new Va,yS=(function(){function n(t){this.contact=t,this.normals=[],this.tangents=[]}return n.prototype.recycle=function(){this.normals.length=0,this.tangents.length=0},Object.defineProperty(n.prototype,"normalImpulses",{get:function(){var t=this.contact,e=this.normals;e.length=0;for(var i=0;i<t.v_points.length;++i)e.push(t.v_points[i].normalImpulse);return e},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,"tangentImpulses",{get:function(){var t=this.contact,e=this.tangents;e.length=0;for(var i=0;i<t.v_points.length;++i)e.push(t.v_points[i].tangentImpulse);return e},enumerable:!1,configurable:!0}),n})(),ey=(function(){function n(t){this.m_world=t,this.m_stack=[],this.m_bodies=[],this.m_contacts=[],this.m_joints=[]}return n.prototype.clear=function(){this.m_stack.length=0,this.m_bodies.length=0,this.m_contacts.length=0,this.m_joints.length=0},n.prototype.addBody=function(t){this.m_bodies.push(t)},n.prototype.addContact=function(t){this.m_contacts.push(t)},n.prototype.addJoint=function(t){this.m_joints.push(t)},n.prototype.solveWorld=function(t){for(var e=this.m_world,i=e.m_bodyList;i;i=i.m_next)i.m_islandFlag=!1;for(var s=e.m_contactList;s;s=s.m_next)s.m_islandFlag=!1;for(var r=e.m_jointList;r;r=r.m_next)r.m_islandFlag=!1;for(var o=this.m_stack,a=e.m_bodyList;a;a=a.m_next)if(!a.m_islandFlag&&!(a.isAwake()==!1||a.isActive()==!1)&&!a.isStatic()){for(this.clear(),o.push(a),a.m_islandFlag=!0;o.length>0;){var i=o.pop();if(this.addBody(i),i.m_awakeFlag=!0,!i.isStatic()){for(var l=i.m_contactList;l;l=l.next){var c=l.contact;if(!c.m_islandFlag&&!(c.isEnabled()==!1||c.isTouching()==!1)){var h=c.m_fixtureA.m_isSensor,f=c.m_fixtureB.m_isSensor;if(!(h||f)){this.addContact(c),c.m_islandFlag=!0;var u=l.other;u.m_islandFlag||(o.push(u),u.m_islandFlag=!0)}}}for(var d=i.m_jointList;d;d=d.next)if(d.joint.m_islandFlag!=!0){var u=d.other;u.isActive()!=!1&&(this.addJoint(d.joint),d.joint.m_islandFlag=!0,!u.m_islandFlag&&(o.push(u),u.m_islandFlag=!0))}}}this.solveIsland(t);for(var p=0;p<this.m_bodies.length;++p){var i=this.m_bodies[p];i.isStatic()&&(i.m_islandFlag=!1)}}},n.prototype.solveIsland=function(t){for(var e=this.m_world,i=e.m_gravity,s=e.m_allowSleep,r=t.dt,o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];q(zs,a.m_sweep.c);var l=a.m_sweep.a;q(Ui,a.m_linearVelocity);var c=a.m_angularVelocity;q(a.m_sweep.c0,a.m_sweep.c),a.m_sweep.a0=a.m_sweep.a,a.isDynamic()&&(is(Ui,r*a.m_gravityScale,i),is(Ui,r*a.m_invMass,a.m_force),c+=r*a.m_invI*a.m_torque,zt(Ui,1/(1+r*a.m_linearDamping),Ui),c*=1/(1+r*a.m_angularDamping)),q(a.c_position.c,zs),a.c_position.a=l,q(a.c_velocity.v,Ui),a.c_velocity.w=c}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.initConstraint(t)}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.initVelocityConstraint(t)}if(t.warmStarting)for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.warmStartConstraint(t)}for(var o=0;o<this.m_joints.length;++o){var f=this.m_joints[o];f.initVelocityConstraints(t)}for(var o=0;o<t.velocityIterations;++o){for(var u=0;u<this.m_joints.length;++u){var f=this.m_joints[u];f.solveVelocityConstraints(t)}for(var u=0;u<this.m_contacts.length;++u){var h=this.m_contacts[u];h.solveVelocityConstraint(t)}}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.storeConstraintImpulses(t)}for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];q(zs,a.c_position.c);var l=a.c_position.a;q(Ui,a.c_velocity.v);var c=a.c_velocity.w;zt(Zu,r,Ui);var d=go(Zu);if(d>bt.maxTranslationSquared){var p=bt.maxTranslation/sg(d);W0(Ui,p)}var g=r*c;if(g*g>bt.maxRotationSquared){var p=bt.maxRotation/ng(g);c*=p}is(zs,r,Ui),l+=r*c,q(a.c_position.c,zs),a.c_position.a=l,q(a.c_velocity.v,Ui),a.c_velocity.w=c}for(var _=!1,o=0;o<t.positionIterations;++o){for(var m=0,u=0;u<this.m_contacts.length;++u){var h=this.m_contacts[u],x=h.solvePositionConstraint(t);m=$u(m,x)}for(var w=m>=-3*bt.linearSlop,b=!0,u=0;u<this.m_joints.length;++u){var f=this.m_joints[u],S=f.solvePositionConstraints(t);b=b&&S}if(w&&b){_=!0;break}}for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];q(a.m_sweep.c,a.c_position.c),a.m_sweep.a=a.c_position.a,q(a.m_linearVelocity,a.c_velocity.v),a.m_angularVelocity=a.c_velocity.w,a.synchronizeTransform()}if(this.postSolveIsland(),s){for(var E=1/0,T=bt.linearSleepToleranceSqr,y=bt.angularSleepToleranceSqr,o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];a.isStatic()||(a.m_autoSleepFlag==!1||a.m_angularVelocity*a.m_angularVelocity>y||go(a.m_linearVelocity)>T?(a.m_sleepTime=0,E=0):(a.m_sleepTime+=r,E=$u(E,a.m_sleepTime)))}if(E>=bt.timeToSleep&&_)for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];a.setAwake(!1)}}},n.prototype.solveWorldTOI=function(t){var e=this.m_world;if(e.m_stepComplete){for(var i=e.m_bodyList;i;i=i.m_next)i.m_islandFlag=!1,i.m_sweep.alpha0=0;for(var s=e.m_contactList;s;s=s.m_next)s.m_toiFlag=!1,s.m_islandFlag=!1,s.m_toiCount=0,s.m_toi=1}for(;;){for(var r=null,o=1,a=e.m_contactList;a;a=a.m_next)if(a.isEnabled()!=!1&&!(a.m_toiCount>bt.maxSubSteps)){var l=1;if(a.m_toiFlag)l=a.m_toi;else{var c=a.getFixtureA(),h=a.getFixtureB();if(c.isSensor()||h.isSensor())continue;var f=c.getBody(),u=h.getBody(),d=f.isAwake()&&!f.isStatic(),p=u.isAwake()&&!u.isStatic();if(d==!1&&p==!1)continue;var g=f.isBullet()||!f.isDynamic(),_=u.isBullet()||!u.isDynamic();if(g==!1&&_==!1)continue;var m=f.m_sweep.alpha0;f.m_sweep.alpha0<u.m_sweep.alpha0?(m=u.m_sweep.alpha0,f.m_sweep.advance(m)):u.m_sweep.alpha0<f.m_sweep.alpha0&&(m=f.m_sweep.alpha0,u.m_sweep.advance(m));var x=a.getChildIndexA(),w=a.getChildIndexB();Ea.proxyA.set(c.getShape(),x),Ea.proxyB.set(h.getShape(),w),Ea.sweepA.set(f.m_sweep),Ea.sweepB.set(u.m_sweep),Ea.tMax=1,Jp(Rp,Ea);var b=Rp.t;Rp.state==xn.e_touching?l=$u(m+(1-m)*b,1):l=1,a.m_toi=l,a.m_toiFlag=!0}l<o&&(r=a,o=l)}if(r==null||1-10*tn<o){e.m_stepComplete=!0;break}var S=r.getFixtureA(),E=r.getFixtureB(),T=S.getBody(),y=E.getBody();if(og.set(T.m_sweep),ag.set(y.m_sweep),T.advance(o),y.advance(o),r.update(e),r.m_toiFlag=!1,++r.m_toiCount,r.isEnabled()==!1||r.isTouching()==!1){r.setEnabled(!1),T.m_sweep.set(og),y.m_sweep.set(ag),T.synchronizeTransform(),y.synchronizeTransform();continue}T.setAwake(!0),y.setAwake(!0),this.clear(),this.addBody(T),this.addBody(y),this.addContact(r),T.m_islandFlag=!0,y.m_islandFlag=!0,r.m_islandFlag=!0;for(var M=[T,y],R=0;R<M.length;++R){var I=M[R];if(I.isDynamic())for(var B=I.m_contactList;B;B=B.next){var D=B.contact;if(!D.m_islandFlag){var L=B.other;if(!(L.isDynamic()&&!I.isBullet()&&!L.isBullet())){var U=D.m_fixtureA.m_isSensor,H=D.m_fixtureB.m_isSensor;if(!(U||H)){if(rg.set(L.m_sweep),L.m_islandFlag==!1&&L.advance(o),D.update(e),D.isEnabled()==!1||D.isTouching()==!1){L.m_sweep.set(rg),L.synchronizeTransform();continue}D.m_islandFlag=!0,this.addContact(D),!L.m_islandFlag&&(L.m_islandFlag=!0,L.isStatic()||L.setAwake(!0),this.addBody(L))}}}}}wa.reset((1-o)*t.dt),wa.dtRatio=1,wa.positionIterations=20,wa.velocityIterations=t.velocityIterations,wa.warmStarting=!1,this.solveIslandTOI(wa,T,y);for(var R=0;R<this.m_bodies.length;++R){var I=this.m_bodies[R];if(I.m_islandFlag=!1,!!I.isDynamic()){I.synchronizeFixtures();for(var B=I.m_contactList;B;B=B.next)B.contact.m_toiFlag=!1,B.contact.m_islandFlag=!1}}if(e.findNewContacts(),e.m_subStepping){e.m_stepComplete=!1;break}}},n.prototype.solveIslandTOI=function(t,e,i){for(var h=0;h<this.m_bodies.length;++h){var s=this.m_bodies[h];q(s.c_position.c,s.m_sweep.c),s.c_position.a=s.m_sweep.a,q(s.c_velocity.v,s.m_linearVelocity),s.c_velocity.w=s.m_angularVelocity}for(var h=0;h<this.m_contacts.length;++h){var r=this.m_contacts[h];r.initConstraint(t)}for(var h=0;h<t.positionIterations;++h){for(var o=0,a=0;a<this.m_contacts.length;++a){var r=this.m_contacts[a],l=r.solvePositionConstraintTOI(t,e,i);o=$u(o,l)}var c=o>=-1.5*bt.linearSlop;if(c)break}var h;q(e.m_sweep.c0,e.c_position.c),e.m_sweep.a0=e.c_position.a,q(i.m_sweep.c0,i.c_position.c),i.m_sweep.a0=i.c_position.a;for(var h=0;h<this.m_contacts.length;++h){var r=this.m_contacts[h];r.initVelocityConstraint(t)}for(var h=0;h<t.velocityIterations;++h)for(var a=0;a<this.m_contacts.length;++a){var r=this.m_contacts[a];r.solveVelocityConstraint(t)}for(var f=t.dt,h=0;h<this.m_bodies.length;++h){var s=this.m_bodies[h];q(zs,s.c_position.c);var u=s.c_position.a;q(Ui,s.c_velocity.v);var d=s.c_velocity.w;zt(Zu,f,Ui);var p=go(Zu);if(p>bt.maxTranslationSquared){var g=bt.maxTranslation/sg(p);W0(Ui,g)}var _=f*d;if(_*_>bt.maxRotationSquared){var g=bt.maxRotation/ng(_);d*=g}is(zs,f,Ui),u+=f*d,q(s.c_position.c,zs),s.c_position.a=u,q(s.c_velocity.v,Ui),s.c_velocity.w=d,q(s.m_sweep.c,zs),s.m_sweep.a=u,q(s.m_linearVelocity,Ui),s.m_angularVelocity=d,s.synchronizeTransform()}this.postSolveIsland()},n.prototype.postSolveIsland=function(){for(var t=0;t<this.m_contacts.length;++t){var e=this.m_contacts[t];this.m_world.postSolve(e,e.m_impulse)}},n})();ey.TimeStep=$p;var rs=(function(){function n(t,e,i,s){typeof t=="object"&&t!==null?(this.ex=v.clone(t),this.ey=v.clone(e)):typeof t=="number"?(this.ex=v.neo(t,i),this.ey=v.neo(e,s)):(this.ex=v.zero(),this.ey=v.zero())}return n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:v.isValid(t.ex)&&v.isValid(t.ey)},n.assert=function(t){},n.prototype.set=function(t,e,i,s){typeof t=="number"&&typeof e=="number"&&typeof i=="number"&&typeof s=="number"?(this.ex.setNum(t,i),this.ey.setNum(e,s)):typeof t=="object"&&typeof e=="object"?(this.ex.setVec2(t),this.ey.setVec2(e)):typeof t=="object"&&(this.ex.setVec2(t.ex),this.ey.setVec2(t.ey))},n.prototype.setIdentity=function(){this.ex.x=1,this.ey.x=0,this.ex.y=0,this.ey.y=1},n.prototype.setZero=function(){this.ex.x=0,this.ey.x=0,this.ex.y=0,this.ey.y=0},n.prototype.getInverse=function(){var t=this.ex.x,e=this.ey.x,i=this.ex.y,s=this.ey.y,r=t*s-e*i;r!==0&&(r=1/r);var o=new n;return o.ex.x=r*s,o.ey.x=-r*e,o.ex.y=-r*i,o.ey.y=r*t,o},n.prototype.solve=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o);var a=v.zero();return a.x=o*(r*t.x-i*t.y),a.y=o*(e*t.y-s*t.x),a},n.mul=function(t,e){if(e&&"x"in e&&"y"in e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return v.neo(i,s)}else if(e&&"ex"in e&&"ey"in e){var r=t.ex.x*e.ex.x+t.ey.x*e.ex.y,o=t.ex.x*e.ey.x+t.ey.x*e.ey.y,a=t.ex.y*e.ex.x+t.ey.y*e.ex.y,l=t.ex.y*e.ey.x+t.ey.y*e.ey.y;return new n(r,o,a,l)}},n.mulVec2=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return v.neo(i,s)},n.mulMat22=function(t,e){var i=t.ex.x*e.ex.x+t.ey.x*e.ex.y,s=t.ex.x*e.ey.x+t.ey.x*e.ey.y,r=t.ex.y*e.ex.x+t.ey.y*e.ex.y,o=t.ex.y*e.ey.x+t.ey.y*e.ey.y;return new n(i,s,r,o)},n.mulT=function(t,e){if(e&&"x"in e&&"y"in e)return v.neo(v.dot(e,t.ex),v.dot(e,t.ey));if(e&&"ex"in e&&"ey"in e){var i=v.neo(v.dot(t.ex,e.ex),v.dot(t.ey,e.ex)),s=v.neo(v.dot(t.ex,e.ey),v.dot(t.ey,e.ey));return new n(i,s)}},n.mulTVec2=function(t,e){return v.neo(v.dot(e,t.ex),v.dot(e,t.ey))},n.mulTMat22=function(t,e){var i=v.neo(v.dot(t.ex,e.ex),v.dot(t.ey,e.ex)),s=v.neo(v.dot(t.ex,e.ey),v.dot(t.ey,e.ey));return new n(i,s)},n.abs=function(t){return new n(v.abs(t.ex),v.abs(t.ey))},n.add=function(t,e){return new n(v.add(t.ex,e.ex),v.add(t.ey,e.ey))},n})(),vS=Math.sqrt,Ip=j(0,0),Bp=j(0,0),Ql=j(0,0),ks=j(0,0),Hs=j(0,0),Pp=j(0,0),ju=j(0,0),xr=j(0,0),Ze;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_circles=0]="e_circles",n[n.e_faceA=1]="e_faceA",n[n.e_faceB=2]="e_faceB"})(Ze||(Ze={}));var pe;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_vertex=0]="e_vertex",n[n.e_face=1]="e_face"})(pe||(pe={}));var mo;(function(n){n[n.nullState=0]="nullState",n[n.addState=1]="addState",n[n.persistState=2]="persistState",n[n.removeState=3]="removeState"})(mo||(mo={}));var bn=(function(){function n(){this.v=j(0,0),this.id=new ny}return n.prototype.set=function(t){q(this.v,t.v),this.id.set(t.id)},n.prototype.recycle=function(){Ut(this.v),this.id.recycle()},n})(),iy=(function(){function n(){this.localNormal=j(0,0),this.localPoint=j(0,0),this.points=[new lg,new lg],this.pointCount=0}return n.prototype.set=function(t){this.type=t.type,q(this.localNormal,t.localNormal),q(this.localPoint,t.localPoint),this.pointCount=t.pointCount,this.points[0].set(t.points[0]),this.points[1].set(t.points[1])},n.prototype.recycle=function(){this.type=Ze.e_unset,Ut(this.localNormal),Ut(this.localPoint),this.pointCount=0,this.points[0].recycle(),this.points[1].recycle()},n.prototype.getWorldManifold=function(t,e,i,s,r){if(this.pointCount==0)return t;t=t||new sy,t.pointCount=this.pointCount;var o=t.normal,a=t.points,l=t.separations;switch(this.type){case Ze.e_circles:{Ei(o,1,0);var c=this.points[0];qt(Ip,e,this.localPoint),qt(Bp,s,c.localPoint),Yt(Pp,Bp,Ip);var h=go(Pp);if(h>tn*tn){var f=vS(h);zt(o,1/f,Pp)}He(ks,1,Ip,i,o),He(Hs,1,Bp,-r,o),He(a[0],.5,ks,.5,Hs),l[0]=lt(Yt(Ql,Hs,ks),o);break}case Ze.e_faceA:{On(o,e.q,this.localNormal),qt(ju,e,this.localPoint);for(var u=0;u<this.pointCount;++u){var c=this.points[u];qt(xr,s,c.localPoint),He(ks,1,xr,i-lt(Yt(Ql,xr,ju),o),o),He(Hs,1,xr,-r,o),He(a[u],.5,ks,.5,Hs),l[u]=lt(Yt(Ql,Hs,ks),o)}break}case Ze.e_faceB:{On(o,s.q,this.localNormal),qt(ju,s,this.localPoint);for(var u=0;u<this.pointCount;++u){var c=this.points[u];qt(xr,e,c.localPoint),He(Hs,1,xr,r-lt(Yt(Ql,xr,ju),o),o),He(ks,1,xr,-i,o),He(a[u],.5,ks,.5,Hs),l[u]=lt(Yt(Ql,ks,Hs),o)}cc(o);break}}return t},n.clipSegmentToLine=hc,n.ClipVertex=bn,n.getPointStates=xS,n.PointState=mo,n})(),lg=(function(){function n(){this.localPoint=j(0,0),this.normalImpulse=0,this.tangentImpulse=0,this.id=new ny}return n.prototype.set=function(t){q(this.localPoint,t.localPoint),this.normalImpulse=t.normalImpulse,this.tangentImpulse=t.tangentImpulse,this.id.set(t.id)},n.prototype.recycle=function(){Ut(this.localPoint),this.normalImpulse=0,this.tangentImpulse=0,this.id.recycle()},n})(),ny=(function(){function n(){this.key=-1,this.indexA=-1,this.indexB=-1,this.typeA=pe.e_unset,this.typeB=pe.e_unset}return n.prototype.setFeatures=function(t,e,i,s){this.indexA=t,this.indexB=i,this.typeA=e,this.typeB=s,this.key=this.indexA+this.indexB*256+this.typeA*65536+this.typeB*16777216},n.prototype.set=function(t){this.indexA=t.indexA,this.indexB=t.indexB,this.typeA=t.typeA,this.typeB=t.typeB,this.key=this.indexA+this.indexB*256+this.typeA*65536+this.typeB*16777216},n.prototype.swapFeatures=function(){var t=this.indexA,e=this.indexB,i=this.typeA,s=this.typeB;this.indexA=e,this.indexB=t,this.typeA=s,this.typeB=i,this.key=this.indexA+this.indexB*256+this.typeA*65536+this.typeB*16777216},n.prototype.recycle=function(){this.indexA=0,this.indexB=0,this.typeA=pe.e_unset,this.typeB=pe.e_unset,this.key=-1},n})(),sy=(function(){function n(){this.normal=j(0,0),this.points=[j(0,0),j(0,0)],this.separations=[0,0],this.pointCount=0}return n.prototype.recycle=function(){Ut(this.normal),Ut(this.points[0]),Ut(this.points[1]),this.separations[0]=0,this.separations[1]=0,this.pointCount=0},n})();function xS(n,t,e,i){for(var s=0;s<e.pointCount;++s){var r=e.points[s].id;n[s]=mo.removeState;for(var o=0;o<i.pointCount;++o)if(i.points[o].id.key===r.key){n[s]=mo.persistState;break}}for(var s=0;s<i.pointCount;++s){var r=i.points[s].id;t[s]=mo.addState;for(var o=0;o<e.pointCount;++o)if(e.points[o].id.key===r.key){t[s]=mo.persistState;break}}}function hc(n,t,e,i,s){var r=0,o=lt(e,t[0].v)-i,a=lt(e,t[1].v)-i;if(o<=0&&n[r++].set(t[0]),a<=0&&n[r++].set(t[1]),o*a<0){var l=o/(o-a);He(n[r].v,1-l,t[0].v,l,t[1].v),n[r].id.setFeatures(s,pe.e_vertex,t[0].id.indexB,pe.e_face),++r}return r}var bS=Math.sqrt,MS=Math.max,AS=Math.min,cg=new ac({create:function(){return new ws},release:function(n){n.recycle()}}),Ta=new iy,Ku=new sy,hg=(function(){function n(t){this.prev=null,this.next=null,this.other=null,this.contact=t}return n.prototype.recycle=function(){this.prev=null,this.next=null,this.other=null},n})();function ug(n,t){return bS(n*t)}function fg(n,t){return n>t?n:t}var ro=[],dg=(function(){function n(){this.rA=j(0,0),this.rB=j(0,0),this.normalImpulse=0,this.tangentImpulse=0,this.normalMass=0,this.tangentMass=0,this.velocityBias=0}return n.prototype.recycle=function(){Ut(this.rA),Ut(this.rB),this.normalImpulse=0,this.tangentImpulse=0,this.normalMass=0,this.tangentMass=0,this.velocityBias=0},n})(),Gs=j(0,0),Qe=j(0,0),Ws=j(0,0),ti=j(0,0),br=j(0,0),oo=bo(0,0,0),ao=bo(0,0,0),Qu=j(0,0),tf=j(0,0),Ca=j(0,0),ef=j(0,0),Lp=j(0,0),Dp=j(0,0),ai=j(0,0),we=j(0,0),tc=j(0,0),Dn=j(0,0),Ra=j(0,0),Ia=j(0,0),yn=j(0,0),Xs=j(0,0),Fe=j(0,0),Nn=j(0,0),li=j(0,0),ci=j(0,0),vs=j(0,0),ws=(function(){function n(){this.m_nodeA=new hg(this),this.m_nodeB=new hg(this),this.m_fixtureA=null,this.m_fixtureB=null,this.m_indexA=-1,this.m_indexB=-1,this.m_evaluateFcn=null,this.m_manifold=new iy,this.m_prev=null,this.m_next=null,this.m_toi=1,this.m_toiCount=0,this.m_toiFlag=!1,this.m_friction=0,this.m_restitution=0,this.m_tangentSpeed=0,this.m_enabledFlag=!0,this.m_islandFlag=!1,this.m_touchingFlag=!1,this.m_filterFlag=!1,this.m_bulletHitFlag=!1,this.m_impulse=new yS(this),this.v_points=[new dg,new dg],this.v_normal=j(0,0),this.v_normalMass=new rs,this.v_K=new rs,this.v_pointCount=0,this.v_tangentSpeed=0,this.v_friction=0,this.v_restitution=0,this.v_invMassA=0,this.v_invMassB=0,this.v_invIA=0,this.v_invIB=0,this.p_localPoints=[j(0,0),j(0,0)],this.p_localNormal=j(0,0),this.p_localPoint=j(0,0),this.p_localCenterA=j(0,0),this.p_localCenterB=j(0,0),this.p_type=Ze.e_unset,this.p_radiusA=0,this.p_radiusB=0,this.p_pointCount=0,this.p_invMassA=0,this.p_invMassB=0,this.p_invIA=0,this.p_invIB=0}return n.prototype.initialize=function(t,e,i,s,r){this.m_fixtureA=t,this.m_fixtureB=i,this.m_indexA=e,this.m_indexB=s,this.m_evaluateFcn=r,this.m_friction=ug(this.m_fixtureA.m_friction,this.m_fixtureB.m_friction),this.m_restitution=fg(this.m_fixtureA.m_restitution,this.m_fixtureB.m_restitution)},n.prototype.recycle=function(){this.m_nodeA.recycle(),this.m_nodeB.recycle(),this.m_fixtureA=null,this.m_fixtureB=null,this.m_indexA=-1,this.m_indexB=-1,this.m_evaluateFcn=null,this.m_manifold.recycle(),this.m_prev=null,this.m_next=null,this.m_toi=1,this.m_toiCount=0,this.m_toiFlag=!1,this.m_friction=0,this.m_restitution=0,this.m_tangentSpeed=0,this.m_enabledFlag=!0,this.m_islandFlag=!1,this.m_touchingFlag=!1,this.m_filterFlag=!1,this.m_bulletHitFlag=!1,this.m_impulse.recycle();for(var t=0,e=this.v_points;t<e.length;t++){var i=e[t];i.recycle()}Ut(this.v_normal),this.v_normalMass.setZero(),this.v_K.setZero(),this.v_pointCount=0,this.v_tangentSpeed=0,this.v_friction=0,this.v_restitution=0,this.v_invMassA=0,this.v_invMassB=0,this.v_invIA=0,this.v_invIB=0;for(var s=0,r=this.p_localPoints;s<r.length;s++){var o=r[s];Ut(o)}Ut(this.p_localNormal),Ut(this.p_localPoint),Ut(this.p_localCenterA),Ut(this.p_localCenterB),this.p_type=Ze.e_unset,this.p_radiusA=0,this.p_radiusB=0,this.p_pointCount=0,this.p_invMassA=0,this.p_invMassB=0,this.p_invIA=0,this.p_invIB=0},n.prototype.initConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null)){var l=this.m_manifold,c=l.pointCount;this.v_invMassA=s.m_invMass,this.v_invMassB=r.m_invMass,this.v_invIA=s.m_invI,this.v_invIB=r.m_invI,this.v_friction=this.m_friction,this.v_restitution=this.m_restitution,this.v_tangentSpeed=this.m_tangentSpeed,this.v_pointCount=c,this.v_K.setZero(),this.v_normalMass.setZero(),this.p_invMassA=s.m_invMass,this.p_invMassB=r.m_invMass,this.p_invIA=s.m_invI,this.p_invIB=r.m_invI,q(this.p_localCenterA,s.m_sweep.localCenter),q(this.p_localCenterB,r.m_sweep.localCenter),this.p_radiusA=o.m_radius,this.p_radiusB=a.m_radius,this.p_type=l.type,q(this.p_localNormal,l.localNormal),q(this.p_localPoint,l.localPoint),this.p_pointCount=c;for(var h=0;h<bt.maxManifoldPoints;++h)this.v_points[h].recycle(),Ut(this.p_localPoints[h]);for(var h=0;h<c;++h){var f=l.points[h],u=this.v_points[h];t.warmStarting&&(u.normalImpulse=t.dtRatio*f.normalImpulse,u.tangentImpulse=t.dtRatio*f.tangentImpulse),q(this.p_localPoints[h],f.localPoint)}}}}},n.prototype.getManifold=function(){return this.m_manifold},n.prototype.getWorldManifold=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null))return this.m_manifold.getWorldManifold(t,s.getTransform(),o.m_radius,r.getTransform(),a.m_radius)}}},n.prototype.setEnabled=function(t){this.m_enabledFlag=!!t},n.prototype.isEnabled=function(){return this.m_enabledFlag},n.prototype.isTouching=function(){return this.m_touchingFlag},n.prototype.getNext=function(){return this.m_next},n.prototype.getFixtureA=function(){return this.m_fixtureA},n.prototype.getFixtureB=function(){return this.m_fixtureB},n.prototype.getChildIndexA=function(){return this.m_indexA},n.prototype.getChildIndexB=function(){return this.m_indexB},n.prototype.flagForFiltering=function(){this.m_filterFlag=!0},n.prototype.setFriction=function(t){this.m_friction=t},n.prototype.getFriction=function(){return this.m_friction},n.prototype.resetFriction=function(){var t=this.m_fixtureA,e=this.m_fixtureB;t===null||e===null||(this.m_friction=ug(t.m_friction,e.m_friction))},n.prototype.setRestitution=function(t){this.m_restitution=t},n.prototype.getRestitution=function(){return this.m_restitution},n.prototype.resetRestitution=function(){var t=this.m_fixtureA,e=this.m_fixtureB;t===null||e===null||(this.m_restitution=fg(t.m_restitution,e.m_restitution))},n.prototype.setTangentSpeed=function(t){this.m_tangentSpeed=t},n.prototype.getTangentSpeed=function(){return this.m_tangentSpeed},n.prototype.evaluate=function(t,e,i){var s=this.m_fixtureA,r=this.m_fixtureB;s===null||r===null||this.m_evaluateFcn(t,e,s,this.m_indexA,i,r,this.m_indexB)},n.prototype.update=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null)){this.m_enabledFlag=!0;var l=!1,c=this.m_touchingFlag,h=e.m_isSensor,f=i.m_isSensor,u=h||f,d=s.m_xf,p=r.m_xf;if(u)l=Kg(o,this.m_indexA,a,this.m_indexB,d,p),this.m_manifold.pointCount=0;else{Ta.recycle(),Ta.set(this.m_manifold),this.m_manifold.recycle(),this.evaluate(this.m_manifold,d,p),l=this.m_manifold.pointCount>0;for(var g=0;g<this.m_manifold.pointCount;++g){var _=this.m_manifold.points[g];_.normalImpulse=0,_.tangentImpulse=0;for(var m=0;m<Ta.pointCount;++m){var x=Ta.points[m];if(x.id.key===_.id.key){_.normalImpulse=x.normalImpulse,_.tangentImpulse=x.tangentImpulse;break}}}l!==c&&(s.setAwake(!0),r.setAwake(!0))}this.m_touchingFlag=l;var w=typeof t=="object"&&t!==null;!c&&l&&w&&t.beginContact(this),c&&!l&&w&&t.endContact(this),!u&&l&&w&&Ta&&t.preSolve(this,Ta)}}}},n.prototype.solvePositionConstraint=function(t){return this._solvePositionConstraint(t,null,null)},n.prototype.solvePositionConstraintTOI=function(t,e,i){return this._solvePositionConstraint(t,e,i)},n.prototype._solvePositionConstraint=function(t,e,i){var s=e!==null&&i!==null,r=0,o=this.m_fixtureA,a=this.m_fixtureB;if(o===null||a===null)return r;var l=o.m_body,c=a.m_body;if(l===null||c===null)return r;var h=l.c_position,f=c.c_position,u=this.p_localCenterA,d=this.p_localCenterB,p=0,g=0;(!s||l===e||l===i)&&(p=this.p_invMassA,g=this.p_invIA);var _=0,m=0;(!s||c===e||c===i)&&(_=this.p_invMassB,m=this.p_invIB),q(Gs,h.c);var x=h.a;q(Ws,f.c);for(var w=f.a,b=0;b<this.p_pointCount;++b){Fu(oo,u,Gs,x),Fu(ao,d,Ws,w);var S=void 0;switch(this.p_type){case Ze.e_circles:{qt(Qu,oo,this.p_localPoint),qt(tf,ao,this.p_localPoints[0]),Yt(we,tf,Qu),ns(we),He(tc,.5,Qu,.5,tf),S=lt(tf,we)-lt(Qu,we)-this.p_radiusA-this.p_radiusB;break}case Ze.e_faceA:{On(we,oo.q,this.p_localNormal),qt(ef,oo,this.p_localPoint),qt(Ca,ao,this.p_localPoints[b]),S=lt(Ca,we)-lt(ef,we)-this.p_radiusA-this.p_radiusB,q(tc,Ca);break}case Ze.e_faceB:{On(we,ao.q,this.p_localNormal),qt(ef,ao,this.p_localPoint),qt(Ca,oo,this.p_localPoints[b]),S=lt(Ca,we)-lt(ef,we)-this.p_radiusA-this.p_radiusB,q(tc,Ca),cc(we);break}default:return r}Yt(Lp,tc,Gs),Yt(Dp,tc,Ws),r=AS(r,S);var E=s?bt.toiBaugarte:bt.baumgarte,T=bt.linearSlop,y=bt.maxLinearCorrection,M=Ti(E*(S+T),-y,0),R=Kt(Lp,we),I=Kt(Dp,we),B=p+_+g*R*R+m*I*I,D=B>0?-M/B:0;zt(ai,D,we),oc(Gs,p,ai),x-=g*Kt(Lp,ai),is(Ws,_,ai),w+=m*Kt(Dp,ai)}return q(h.c,Gs),h.a=x,q(f.c,Ws),f.a=w,r},n.prototype.initVelocityConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=s.c_position,c=r.c_position,h=this.p_radiusA,f=this.p_radiusB,u=this.m_manifold,d=this.v_invMassA,p=this.v_invMassB,g=this.v_invIA,_=this.v_invIB,m=this.p_localCenterA,x=this.p_localCenterB;q(Gs,l.c);var w=l.a;q(Qe,o.v);var b=o.w;q(Ws,c.c);var S=c.a;q(ti,a.v);var E=a.w;Fu(oo,m,Gs,w),Fu(ao,x,Ws,S),Ku.recycle(),u.getWorldManifold(Ku,oo,h,ao,f),q(this.v_normal,Ku.normal);for(var T=0;T<this.v_pointCount;++T){var y=this.v_points[T],M=Ku.points[T];Yt(y.rA,M,Gs),Yt(y.rB,M,Ws);var R=Kt(y.rA,this.v_normal),I=Kt(y.rB,this.v_normal),B=d+p+g*R*R+_*I*I;y.normalMass=B>0?1/B:0,_o(br,this.v_normal,1);var D=Kt(y.rA,br),L=Kt(y.rB,br),U=d+p+g*D*D+_*L*L;y.tangentMass=U>0?1/U:0,y.velocityBias=0;var H=0;H+=lt(this.v_normal,ti),H+=lt(this.v_normal,vn(vs,E,y.rB)),H-=lt(this.v_normal,Qe),H-=lt(this.v_normal,vn(vs,b,y.rA)),H<-bt.velocityThreshold&&(y.velocityBias=-this.v_restitution*H)}if(this.v_pointCount==2&&t.blockSolve){var X=this.v_points[0],K=this.v_points[1],z=Kt(X.rA,this.v_normal),J=Kt(X.rB,this.v_normal),Z=Kt(K.rA,this.v_normal),yt=Kt(K.rB,this.v_normal),wt=d+p+g*z*z+_*J*J,be=d+p+g*Z*Z+_*yt*yt,ee=d+p+g*z*Z+_*J*yt,_e=1e3;if(wt*wt<_e*(wt*be-ee*ee)){this.v_K.ex.setNum(wt,ee),this.v_K.ey.setNum(ee,be);var Q=this.v_K.ex.x,rt=this.v_K.ey.x,Et=this.v_K.ex.y,Wt=this.v_K.ey.y,vt=Q*Wt-rt*Et;vt!==0&&(vt=1/vt),this.v_normalMass.ex.x=vt*Wt,this.v_normalMass.ey.x=-vt*rt,this.v_normalMass.ex.y=-vt*Et,this.v_normalMass.ey.y=vt*Q}else this.v_pointCount=1}q(l.c,Gs),l.a=w,q(o.v,Qe),o.w=b,q(c.c,Ws),c.a=S,q(a.v,ti),a.w=E}}},n.prototype.warmStartConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=this.v_invMassA,c=this.v_invIA,h=this.v_invMassB,f=this.v_invIB;q(Qe,o.v);var u=o.w;q(ti,a.v);var d=a.w;q(we,this.v_normal),_o(br,we,1);for(var p=0;p<this.v_pointCount;++p){var g=this.v_points[p];He(ai,g.normalImpulse,we,g.tangentImpulse,br),u-=c*Kt(g.rA,ai),oc(Qe,l,ai),d+=f*Kt(g.rB,ai),is(ti,h,ai)}q(o.v,Qe),o.w=u,q(a.v,ti),a.w=d}}},n.prototype.storeConstraintImpulses=function(t){for(var e=this.m_manifold,i=0;i<this.v_pointCount;++i)e.points[i].normalImpulse=this.v_points[i].normalImpulse,e.points[i].tangentImpulse=this.v_points[i].tangentImpulse},n.prototype.solveVelocityConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=this.v_invMassA,c=this.v_invIA,h=this.v_invMassB,f=this.v_invIB;q(Qe,o.v);var u=o.w;q(ti,a.v);var d=a.w;q(we,this.v_normal),_o(br,we,1);for(var p=this.v_friction,g=0;g<this.v_pointCount;++g){var _=this.v_points[g];Ut(Dn),Un(Dn,ti),Un(Dn,vn(vs,d,_.rB)),Ys(Dn,Qe),Ys(Dn,vn(vs,u,_.rA));var m=lt(Dn,br)-this.v_tangentSpeed,x=_.tangentMass*-m,w=p*_.normalImpulse,b=Ti(_.tangentImpulse+x,-w,w);x=b-_.tangentImpulse,_.tangentImpulse=b,zt(ai,x,br),oc(Qe,l,ai),u-=c*Kt(_.rA,ai),is(ti,h,ai),d+=f*Kt(_.rB,ai)}if(this.v_pointCount==1||t.blockSolve==!1)for(var S=0;S<this.v_pointCount;++S){var _=this.v_points[S];Ut(Dn),Un(Dn,ti),Un(Dn,vn(vs,d,_.rB)),Ys(Dn,Qe),Ys(Dn,vn(vs,u,_.rA));var E=lt(Dn,we),x=-_.normalMass*(E-_.velocityBias),b=MS(_.normalImpulse+x,0);x=b-_.normalImpulse,_.normalImpulse=b,zt(ai,x,we),oc(Qe,l,ai),u-=c*Kt(_.rA,ai),is(ti,h,ai),d+=f*Kt(_.rB,ai)}else{var T=this.v_points[0],y=this.v_points[1];Ei(Xs,T.normalImpulse,y.normalImpulse),Ut(Ra),Un(Ra,ti),Un(Ra,vn(vs,d,T.rB)),Ys(Ra,Qe),Ys(Ra,vn(vs,u,T.rA)),Ut(Ia),Un(Ia,ti),Un(Ia,vn(vs,d,y.rB)),Ys(Ia,Qe),Ys(Ia,vn(vs,u,y.rA));var M=lt(Ra,we),R=lt(Ia,we);for(Ei(yn,M-T.velocityBias,R-y.velocityBias),yn.x-=this.v_K.ex.x*Xs.x+this.v_K.ey.x*Xs.y,yn.y-=this.v_K.ex.y*Xs.x+this.v_K.ey.y*Xs.y;;){if(Ut(Fe),Fe.x=-(this.v_normalMass.ex.x*yn.x+this.v_normalMass.ey.x*yn.y),Fe.y=-(this.v_normalMass.ex.y*yn.x+this.v_normalMass.ey.y*yn.y),Fe.x>=0&&Fe.y>=0){Yt(Nn,Fe,Xs),zt(li,Nn.x,we),zt(ci,Nn.y,we),As(Qe,-l,li,-l,ci,1,Qe),u-=c*(Kt(T.rA,li)+Kt(y.rA,ci)),As(ti,h,li,h,ci,1,ti),d+=f*(Kt(T.rB,li)+Kt(y.rB,ci)),T.normalImpulse=Fe.x,y.normalImpulse=Fe.y;break}if(Fe.x=-T.normalMass*yn.x,Fe.y=0,M=0,R=this.v_K.ex.y*Fe.x+yn.y,Fe.x>=0&&R>=0){Yt(Nn,Fe,Xs),zt(li,Nn.x,we),zt(ci,Nn.y,we),As(Qe,-l,li,-l,ci,1,Qe),u-=c*(Kt(T.rA,li)+Kt(y.rA,ci)),As(ti,h,li,h,ci,1,ti),d+=f*(Kt(T.rB,li)+Kt(y.rB,ci)),T.normalImpulse=Fe.x,y.normalImpulse=Fe.y;break}if(Fe.x=0,Fe.y=-y.normalMass*yn.y,M=this.v_K.ey.x*Fe.y+yn.x,R=0,Fe.y>=0&&M>=0){Yt(Nn,Fe,Xs),zt(li,Nn.x,we),zt(ci,Nn.y,we),As(Qe,-l,li,-l,ci,1,Qe),u-=c*(Kt(T.rA,li)+Kt(y.rA,ci)),As(ti,h,li,h,ci,1,ti),d+=f*(Kt(T.rB,li)+Kt(y.rB,ci)),T.normalImpulse=Fe.x,y.normalImpulse=Fe.y;break}if(Fe.x=0,Fe.y=0,M=yn.x,R=yn.y,M>=0&&R>=0){Yt(Nn,Fe,Xs),zt(li,Nn.x,we),zt(ci,Nn.y,we),As(Qe,-l,li,-l,ci,1,Qe),u-=c*(Kt(T.rA,li)+Kt(y.rA,ci)),As(ti,h,li,h,ci,1,ti),d+=f*(Kt(T.rB,li)+Kt(y.rB,ci)),T.normalImpulse=Fe.x,y.normalImpulse=Fe.y;break}break}}q(o.v,Qe),o.w=u,q(a.v,ti),a.w=d}}},n.addType=function(t,e,i){ro[t]=ro[t]||{},ro[t][e]=i},n.create=function(t,e,i,s){var r=t.m_shape.m_type,o=i.m_shape.m_type,a=cg.allocate(),l;if(l=ro[r]&&ro[r][o])a.initialize(t,e,i,s,l);else if(l=ro[o]&&ro[o][r])a.initialize(i,s,t,e,l);else return null;t=a.m_fixtureA,i=a.m_fixtureB,e=a.getChildIndexA(),s=a.getChildIndexB();var c=t.m_body,h=i.m_body;return a.m_nodeA.contact=a,a.m_nodeA.other=h,a.m_nodeA.prev=null,a.m_nodeA.next=c.m_contactList,c.m_contactList!=null&&(c.m_contactList.prev=a.m_nodeA),c.m_contactList=a.m_nodeA,a.m_nodeB.contact=a,a.m_nodeB.other=c,a.m_nodeB.prev=null,a.m_nodeB.next=h.m_contactList,h.m_contactList!=null&&(h.m_contactList.prev=a.m_nodeB),h.m_contactList=a.m_nodeB,t.isSensor()==!1&&i.isSensor()==!1&&(c.setAwake(!0),h.setAwake(!0)),a},n.destroy=function(t,e){var i=t.m_fixtureA,s=t.m_fixtureB;if(!(i===null||s===null)){var r=i.m_body,o=s.m_body;r===null||o===null||(t.isTouching()&&e.endContact(t),t.m_nodeA.prev&&(t.m_nodeA.prev.next=t.m_nodeA.next),t.m_nodeA.next&&(t.m_nodeA.next.prev=t.m_nodeA.prev),t.m_nodeA==r.m_contactList&&(r.m_contactList=t.m_nodeA.next),t.m_nodeB.prev&&(t.m_nodeB.prev.next=t.m_nodeB.next),t.m_nodeB.next&&(t.m_nodeB.next.prev=t.m_nodeB.prev),t.m_nodeB==o.m_contactList&&(o.m_contactList=t.m_nodeB.next),t.m_manifold.pointCount>0&&!i.m_isSensor&&!s.m_isSensor&&(r.setAwake(!0),o.setAwake(!0)),cg.release(t))}},n})(),SS={gravity:v.zero(),allowSleep:!0,warmStarting:!0,continuousPhysics:!0,subStepping:!1,blockSolve:!0,velocityIterations:8,positionIterations:3},za=(function(){function n(t){if(!(this instanceof n))return new n(t);this.s_step=new $p,t?v.isValid(t)&&(t={gravity:t}):t={},t=Mn(t,SS),this.m_solver=new ey(this),this.m_broadPhase=new K1,this.m_contactList=null,this.m_contactCount=0,this.m_bodyList=null,this.m_bodyCount=0,this.m_jointList=null,this.m_jointCount=0,this.m_stepComplete=!0,this.m_allowSleep=t.allowSleep,this.m_gravity=v.clone(t.gravity),this.m_clearForces=!0,this.m_newFixture=!1,this.m_locked=!1,this.m_warmStarting=t.warmStarting,this.m_continuousPhysics=t.continuousPhysics,this.m_subStepping=t.subStepping,this.m_blockSolve=t.blockSolve,this.m_velocityIterations=t.velocityIterations,this.m_positionIterations=t.positionIterations,this.m_t=0,this.m_step_callback=[]}return n.prototype._serialize=function(){for(var t=[],e=[],i=this.getBodyList();i;i=i.getNext())t.push(i);for(var s=this.getJointList();s;s=s.getNext())typeof s._serialize=="function"&&e.push(s);return{gravity:this.m_gravity,bodies:t,joints:e}},n._deserialize=function(t,e,i){if(!t)return new n;var s=new n(t.gravity);if(t.bodies)for(var r=t.bodies.length-1;r>=0;r-=1)s._addBody(i(Ae,t.bodies[r],s));if(t.joints)for(var r=t.joints.length-1;r>=0;r--)s.createJoint(i(Yi,t.joints[r],s));return s},n.prototype.getBodyList=function(){return this.m_bodyList},n.prototype.getJointList=function(){return this.m_jointList},n.prototype.getContactList=function(){return this.m_contactList},n.prototype.getBodyCount=function(){return this.m_bodyCount},n.prototype.getJointCount=function(){return this.m_jointCount},n.prototype.getContactCount=function(){return this.m_contactCount},n.prototype.setGravity=function(t){this.m_gravity.set(t)},n.prototype.getGravity=function(){return this.m_gravity},n.prototype.isLocked=function(){return this.m_locked},n.prototype.setAllowSleeping=function(t){if(t!=this.m_allowSleep&&(this.m_allowSleep=t,this.m_allowSleep==!1))for(var e=this.m_bodyList;e;e=e.m_next)e.setAwake(!0)},n.prototype.getAllowSleeping=function(){return this.m_allowSleep},n.prototype.setWarmStarting=function(t){this.m_warmStarting=t},n.prototype.getWarmStarting=function(){return this.m_warmStarting},n.prototype.setContinuousPhysics=function(t){this.m_continuousPhysics=t},n.prototype.getContinuousPhysics=function(){return this.m_continuousPhysics},n.prototype.setSubStepping=function(t){this.m_subStepping=t},n.prototype.getSubStepping=function(){return this.m_subStepping},n.prototype.setAutoClearForces=function(t){this.m_clearForces=t},n.prototype.getAutoClearForces=function(){return this.m_clearForces},n.prototype.clearForces=function(){for(var t=this.m_bodyList;t;t=t.getNext())t.m_force.setZero(),t.m_torque=0},n.prototype.queryAABB=function(t,e){var i=this.m_broadPhase;this.m_broadPhase.query(t,function(s){var r=i.getUserData(s);return e(r.fixture)})},n.prototype.rayCast=function(t,e,i){var s=this.m_broadPhase;this.m_broadPhase.rayCast({maxFraction:1,p1:t,p2:e},function(r,o){var a=s.getUserData(o),l=a.fixture,c=a.childIndex,h={},f=l.rayCast(h,r,c);if(f){var u=h.fraction,d=v.add(v.mulNumVec2(1-u,r.p1),v.mulNumVec2(u,r.p2));return i(l,d,h.normal,u)}return r.maxFraction})},n.prototype.getProxyCount=function(){return this.m_broadPhase.getProxyCount()},n.prototype.getTreeHeight=function(){return this.m_broadPhase.getTreeHeight()},n.prototype.getTreeBalance=function(){return this.m_broadPhase.getTreeBalance()},n.prototype.getTreeQuality=function(){return this.m_broadPhase.getTreeQuality()},n.prototype.shiftOrigin=function(t){if(!this.isLocked()){for(var e=this.m_bodyList;e;e=e.m_next)e.m_xf.p.sub(t),e.m_sweep.c0.sub(t),e.m_sweep.c.sub(t);for(var i=this.m_jointList;i;i=i.m_next)i.shiftOrigin(t);this.m_broadPhase.shiftOrigin(t)}},n.prototype._addBody=function(t){this.isLocked()||(t.m_prev=null,t.m_next=this.m_bodyList,this.m_bodyList&&(this.m_bodyList.m_prev=t),this.m_bodyList=t,++this.m_bodyCount,this.publish("add-body",t))},n.prototype.createBody=function(t,e){if(this.isLocked())return null;var i={};t&&(v.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t));var s=new Ae(this,i);return this._addBody(s),s},n.prototype.createDynamicBody=function(t,e){var i={};return t&&(v.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t)),i.type="dynamic",this.createBody(i)},n.prototype.createKinematicBody=function(t,e){var i={};return t&&(v.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t)),i.type="kinematic",this.createBody(i)},n.prototype.destroyBody=function(t){if(!this.isLocked()){if(t.m_destroyed)return!1;for(var e=t.m_jointList;e;){var i=e;e=e.next,this.publish("remove-joint",i.joint),this.destroyJoint(i.joint),t.m_jointList=e}t.m_jointList=null;for(var s=t.m_contactList;s;){var r=s;s=s.next,this.destroyContact(r.contact),t.m_contactList=s}t.m_contactList=null;for(var o=t.m_fixtureList;o;){var a=o;o=o.m_next,this.publish("remove-fixture",a),a.destroyProxies(this.m_broadPhase),t.m_fixtureList=o}return t.m_fixtureList=null,t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_bodyList&&(this.m_bodyList=t.m_next),t.m_destroyed=!0,--this.m_bodyCount,this.publish("remove-body",t),!0}},n.prototype.createJoint=function(t){if(this.isLocked())return null;if(t.m_prev=null,t.m_next=this.m_jointList,this.m_jointList&&(this.m_jointList.m_prev=t),this.m_jointList=t,++this.m_jointCount,t.m_edgeA.joint=t,t.m_edgeA.other=t.m_bodyB,t.m_edgeA.prev=null,t.m_edgeA.next=t.m_bodyA.m_jointList,t.m_bodyA.m_jointList&&(t.m_bodyA.m_jointList.prev=t.m_edgeA),t.m_bodyA.m_jointList=t.m_edgeA,t.m_edgeB.joint=t,t.m_edgeB.other=t.m_bodyA,t.m_edgeB.prev=null,t.m_edgeB.next=t.m_bodyB.m_jointList,t.m_bodyB.m_jointList&&(t.m_bodyB.m_jointList.prev=t.m_edgeB),t.m_bodyB.m_jointList=t.m_edgeB,t.m_collideConnected==!1)for(var e=t.m_bodyB.getContactList();e;e=e.next)e.other==t.m_bodyA&&e.contact.flagForFiltering();return this.publish("add-joint",t),t},n.prototype.destroyJoint=function(t){if(!this.isLocked()){t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_jointList&&(this.m_jointList=t.m_next);var e=t.m_bodyA,i=t.m_bodyB;if(e.setAwake(!0),i.setAwake(!0),t.m_edgeA.prev&&(t.m_edgeA.prev.next=t.m_edgeA.next),t.m_edgeA.next&&(t.m_edgeA.next.prev=t.m_edgeA.prev),t.m_edgeA==e.m_jointList&&(e.m_jointList=t.m_edgeA.next),t.m_edgeA.prev=null,t.m_edgeA.next=null,t.m_edgeB.prev&&(t.m_edgeB.prev.next=t.m_edgeB.next),t.m_edgeB.next&&(t.m_edgeB.next.prev=t.m_edgeB.prev),t.m_edgeB==i.m_jointList&&(i.m_jointList=t.m_edgeB.next),t.m_edgeB.prev=null,t.m_edgeB.next=null,--this.m_jointCount,t.m_collideConnected==!1)for(var s=i.getContactList();s;)s.other==e&&s.contact.flagForFiltering(),s=s.next;this.publish("remove-joint",t)}},n.prototype.step=function(t,e,i){if(this.publish("pre-step",t),(e|0)!==e&&(e=0),e=e||this.m_velocityIterations,i=i||this.m_positionIterations,this.m_newFixture&&(this.findNewContacts(),this.m_newFixture=!1),this.m_locked=!0,this.s_step.reset(t),this.s_step.velocityIterations=e,this.s_step.positionIterations=i,this.s_step.warmStarting=this.m_warmStarting,this.s_step.blockSolve=this.m_blockSolve,this.updateContacts(),this.m_stepComplete&&t>0){this.m_solver.solveWorld(this.s_step);for(var s=this.m_bodyList;s;s=s.getNext())s.m_islandFlag!=!1&&(s.isStatic()||s.synchronizeFixtures());this.findNewContacts()}this.m_continuousPhysics&&t>0&&this.m_solver.solveWorldTOI(this.s_step),this.m_clearForces&&this.clearForces(),this.m_locked=!1;for(var r;r=this.m_step_callback.shift();)r(this);this.publish("post-step",t)},n.prototype.queueUpdate=function(t){this.isLocked()?this.m_step_callback.push(t):t(this)},n.prototype.findNewContacts=function(){var t=this;this.m_broadPhase.updatePairs(function(e,i){return t.createContact(e,i)})},n.prototype.createContact=function(t,e){var i=t.fixture,s=e.fixture,r=t.childIndex,o=e.childIndex,a=i.getBody(),l=s.getBody();if(a!=l){for(var c=l.getContactList();c;){if(c.other==a){var h=c.contact.getFixtureA(),f=c.contact.getFixtureB(),u=c.contact.getChildIndexA(),d=c.contact.getChildIndexB();if(h==i&&f==s&&u==r&&d==o||h==s&&f==i&&u==o&&d==r)return}c=c.next}if(l.shouldCollide(a)!=!1&&s.shouldCollide(i)!=!1){var p=ws.create(i,r,s,o);p!=null&&(p.m_prev=null,this.m_contactList!=null&&(p.m_next=this.m_contactList,this.m_contactList.m_prev=p),this.m_contactList=p,++this.m_contactCount)}}},n.prototype.updateContacts=function(){for(var t,e=this.m_contactList;t=e;){e=t.getNext();var i=t.getFixtureA(),s=t.getFixtureB(),r=t.getChildIndexA(),o=t.getChildIndexB(),a=i.getBody(),l=s.getBody();if(t.m_filterFlag){if(l.shouldCollide(a)==!1){this.destroyContact(t);continue}if(s.shouldCollide(i)==!1){this.destroyContact(t);continue}t.m_filterFlag=!1}var c=a.isAwake()&&!a.isStatic(),h=l.isAwake()&&!l.isStatic();if(!(c==!1&&h==!1)){var f=i.m_proxies[r].proxyId,u=s.m_proxies[o].proxyId,d=this.m_broadPhase.testOverlap(f,u);if(d==!1){this.destroyContact(t);continue}t.update(this)}}},n.prototype.destroyContact=function(t){t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_contactList&&(this.m_contactList=t.m_next),ws.destroy(t,this),--this.m_contactCount},n.prototype.on=function(t,e){return typeof t!="string"||typeof e!="function"?this:(this._listeners||(this._listeners={}),this._listeners[t]||(this._listeners[t]=[]),this._listeners[t].push(e),this)},n.prototype.off=function(t,e){if(typeof t!="string"||typeof e!="function")return this;var i=this._listeners&&this._listeners[t];if(!i||!i.length)return this;var s=i.indexOf(e);return s>=0&&i.splice(s,1),this},n.prototype.publish=function(t,e,i,s){var r=this._listeners&&this._listeners[t];if(!r||!r.length)return 0;for(var o=0;o<r.length;o++)r[o].call(this,e,i,s);return r.length},n.prototype.beginContact=function(t){this.publish("begin-contact",t)},n.prototype.endContact=function(t){this.publish("end-contact",t)},n.prototype.preSolve=function(t,e){this.publish("pre-solve",t,e)},n.prototype.postSolve=function(t,e){this.publish("post-solve",t,e)},n})(),ye=(function(){function n(t,e,i){if(!(this instanceof n))return new n(t,e,i);typeof t>"u"?(this.x=0,this.y=0,this.z=0):typeof t=="object"?(this.x=t.x,this.y=t.y,this.z=t.z):(this.x=t,this.y=e,this.z=i)}return n.prototype._serialize=function(){return{x:this.x,y:this.y,z:this.z}},n._deserialize=function(t){var e=Object.create(n.prototype);return e.x=t.x,e.y=t.y,e.z=t.z,e},n.neo=function(t,e,i){var s=Object.create(n.prototype);return s.x=t,s.y=e,s.z=i,s},n.zero=function(){var t=Object.create(n.prototype);return t.x=0,t.y=0,t.z=0,t},n.clone=function(t){return n.neo(t.x,t.y,t.z)},n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)},n.assert=function(t){},n.prototype.setZero=function(){return this.x=0,this.y=0,this.z=0,this},n.prototype.set=function(t,e,i){return this.x=t,this.y=e,this.z=i,this},n.prototype.add=function(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this},n.prototype.sub=function(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this},n.prototype.mul=function(t){return this.x*=t,this.y*=t,this.z*=t,this},n.areEqual=function(t,e){return t===e||typeof t=="object"&&t!==null&&typeof e=="object"&&e!==null&&t.x===e.x&&t.y===e.y&&t.z===e.z},n.dot=function(t,e){return t.x*e.x+t.y*e.y+t.z*e.z},n.cross=function(t,e){return new n(t.y*e.z-t.z*e.y,t.z*e.x-t.x*e.z,t.x*e.y-t.y*e.x)},n.add=function(t,e){return new n(t.x+e.x,t.y+e.y,t.z+e.z)},n.sub=function(t,e){return new n(t.x-e.x,t.y-e.y,t.z-e.z)},n.mul=function(t,e){return new n(e*t.x,e*t.y,e*t.z)},n.prototype.neg=function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this},n.neg=function(t){return new n(-t.x,-t.y,-t.z)},n})(),pg=j(0,0),mg=j(0,0),Tr=(function(n){$i(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_radius=bt.polygonRadius,s.m_vertex1=e?v.clone(e):v.zero(),s.m_vertex2=i?v.clone(i):v.zero(),s.m_vertex0=v.zero(),s.m_vertex3=v.zero(),s.m_hasVertex0=!1,s.m_hasVertex3=!1,s):new t(e,i)}return t.prototype._serialize=function(){return{type:this.m_type,vertex1:this.m_vertex1,vertex2:this.m_vertex2,vertex0:this.m_vertex0,vertex3:this.m_vertex3}},t._deserialize=function(e){var i=new t(e.vertex1,e.vertex2);return i.m_hasVertex0&&i.setPrevVertex(e.vertex0),i.m_hasVertex3&&i.setNextVertex(e.vertex3),i},t.prototype._reset=function(){},t.prototype.getRadius=function(){return this.m_radius},t.prototype.getType=function(){return this.m_type},t.prototype.setNext=function(e){return this.setNextVertex(e)},t.prototype.setNextVertex=function(e){return e?(this.m_vertex3.setVec2(e),this.m_hasVertex3=!0):(this.m_vertex3.setZero(),this.m_hasVertex3=!1),this},t.prototype.getNextVertex=function(){return this.m_vertex3},t.prototype.setPrev=function(e){return this.setPrevVertex(e)},t.prototype.setPrevVertex=function(e){return e?(this.m_vertex0.setVec2(e),this.m_hasVertex0=!0):(this.m_vertex0.setZero(),this.m_hasVertex0=!1),this},t.prototype.getPrevVertex=function(){return this.m_vertex0},t.prototype._set=function(e,i){return this.m_vertex1.setVec2(e),this.m_vertex2.setVec2(i),this.m_hasVertex0=!1,this.m_hasVertex3=!1,this},t.prototype._clone=function(){var e=new t;return e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_vertex1.setVec2(this.m_vertex1),e.m_vertex2.setVec2(this.m_vertex2),e.m_vertex0.setVec2(this.m_vertex0),e.m_vertex3.setVec2(this.m_vertex3),e.m_hasVertex0=this.m_hasVertex0,e.m_hasVertex3=this.m_hasVertex3,e},t.prototype.getChildCount=function(){return 1},t.prototype.testPoint=function(e,i){return!1},t.prototype.rayCast=function(e,i,s,r){var o=it.mulTVec2(s.q,v.sub(i.p1,s.p)),a=it.mulTVec2(s.q,v.sub(i.p2,s.p)),l=v.sub(a,o),c=this.m_vertex1,h=this.m_vertex2,f=v.sub(h,c),u=v.neo(f.y,-f.x);u.normalize();var d=v.dot(u,v.sub(c,o)),p=v.dot(u,l);if(p==0)return!1;var g=d/p;if(g<0||i.maxFraction<g)return!1;var _=v.add(o,v.mulNumVec2(g,l)),m=v.sub(h,c),x=v.dot(m,m);if(x==0)return!1;var w=v.dot(v.sub(_,c),m)/x;return w<0||1<w?!1:(e.fraction=g,d>0?e.normal=it.mulVec2(s.q,u).neg():e.normal=it.mulVec2(s.q,u),!0)},t.prototype.computeAABB=function(e,i,s){qt(pg,i,this.m_vertex1),qt(mg,i,this.m_vertex2),Oi.combinePoints(e,pg,mg),Oi.extend(e,this.m_radius)},t.prototype.computeMass=function(e,i){e.mass=0,He(e.center,.5,this.m_vertex1,.5,this.m_vertex2),e.I=0},t.prototype.computeDistanceProxy=function(e){e.m_vertices[0]=this.m_vertex1,e.m_vertices[1]=this.m_vertex2,e.m_vertices.length=2,e.m_count=2,e.m_radius=this.m_radius},t.TYPE="edge",t})(Mo),_g=j(0,0),gg=j(0,0),Js=(function(n){$i(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_radius=bt.polygonRadius,s.m_vertices=[],s.m_count=0,s.m_prevVertex=null,s.m_nextVertex=null,s.m_hasPrevVertex=!1,s.m_hasNextVertex=!1,s.m_isLoop=!!i,e&&e.length&&(i?s._createLoop(e):s._createChain(e)),s):new t(e,i)}return t.prototype._serialize=function(){var e={type:this.m_type,vertices:this.m_isLoop?this.m_vertices.slice(0,this.m_vertices.length-1):this.m_vertices,isLoop:this.m_isLoop,hasPrevVertex:this.m_hasPrevVertex,hasNextVertex:this.m_hasNextVertex,prevVertex:null,nextVertex:null};return this.m_prevVertex&&(e.prevVertex=this.m_prevVertex),this.m_nextVertex&&(e.nextVertex=this.m_nextVertex),e},t._deserialize=function(e,i,s){var r=[];if(e.vertices)for(var o=0;o<e.vertices.length;o++)r.push(e.vertices[o]);var a=new t(r,e.isLoop);return e.prevVertex&&a.setPrevVertex(e.prevVertex),e.nextVertex&&a.setNextVertex(e.nextVertex),a},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype._createLoop=function(e){if(!(e.length<3)){var i;this.m_vertices=[],this.m_count=e.length+1;for(var i=0;i<e.length;++i)this.m_vertices[i]=v.clone(e[i]);return this.m_vertices[e.length]=v.clone(e[0]),this.m_prevVertex=this.m_vertices[this.m_count-2],this.m_nextVertex=this.m_vertices[1],this.m_hasPrevVertex=!0,this.m_hasNextVertex=!0,this}},t.prototype._createChain=function(e){var i;this.m_vertices=[],this.m_count=e.length;for(var i=0;i<e.length;++i)this.m_vertices[i]=v.clone(e[i]);return this.m_prevVertex=null,this.m_nextVertex=null,this.m_hasPrevVertex=!1,this.m_hasNextVertex=!1,this},t.prototype._reset=function(){this.m_isLoop?this._createLoop(this.m_vertices.slice(0,this.m_vertices.length-1)):this._createChain(this.m_vertices)},t.prototype.setPrevVertex=function(e){this.m_prevVertex=e,this.m_hasPrevVertex=!0},t.prototype.getPrevVertex=function(){return this.m_prevVertex},t.prototype.setNextVertex=function(e){this.m_nextVertex=e,this.m_hasNextVertex=!0},t.prototype.getNextVertex=function(){return this.m_nextVertex},t.prototype._clone=function(){var e=new t;return e._createChain(this.m_vertices),e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_prevVertex=this.m_prevVertex,e.m_nextVertex=this.m_nextVertex,e.m_hasPrevVertex=this.m_hasPrevVertex,e.m_hasNextVertex=this.m_hasNextVertex,e},t.prototype.getChildCount=function(){return this.m_count-1},t.prototype.getChildEdge=function(e,i){e.m_type=Tr.TYPE,e.m_radius=this.m_radius,e.m_vertex1=this.m_vertices[i],e.m_vertex2=this.m_vertices[i+1],i>0?(e.m_vertex0=this.m_vertices[i-1],e.m_hasVertex0=!0):(e.m_vertex0=this.m_prevVertex,e.m_hasVertex0=this.m_hasPrevVertex),i<this.m_count-2?(e.m_vertex3=this.m_vertices[i+2],e.m_hasVertex3=!0):(e.m_vertex3=this.m_nextVertex,e.m_hasVertex3=this.m_hasNextVertex)},t.prototype.getVertex=function(e){return e<this.m_count?this.m_vertices[e]:this.m_vertices[0]},t.prototype.isLoop=function(){return this.m_isLoop},t.prototype.testPoint=function(e,i){return!1},t.prototype.rayCast=function(e,i,s,r){var o=new Tr(this.getVertex(r),this.getVertex(r+1));return o.rayCast(e,i,s,0)},t.prototype.computeAABB=function(e,i,s){qt(_g,i,this.getVertex(s)),qt(gg,i,this.getVertex(s+1)),Oi.combinePoints(e,_g,gg)},t.prototype.computeMass=function(e,i){e.mass=0,Ut(e.center),e.I=0},t.prototype.computeDistanceProxy=function(e,i){e.m_vertices[0]=this.getVertex(i),e.m_vertices[1]=this.getVertex(i+1),e.m_count=2,e.m_radius=this.m_radius},t.TYPE="chain",t})(Mo),yg=Math.max,Np=Math.min,po=j(0,0),vg=j(0,0),ec=j(0,0),Ba=j(0,0),lo=j(0,0),Mr=j(0,0),$s=(function(n){$i(t,n);function t(e){var i=this;return i instanceof t?(i=n.call(this)||this,i.m_type=t.TYPE,i.m_radius=bt.polygonRadius,i.m_centroid=v.zero(),i.m_vertices=[],i.m_normals=[],i.m_count=0,e&&e.length&&i._set(e),i):new t(e)}return t.prototype._serialize=function(){return{type:this.m_type,vertices:this.m_vertices}},t._deserialize=function(e,i,s){var r=[];if(e.vertices)for(var o=0;o<e.vertices.length;o++)r.push(e.vertices[o]);var a=new t(r);return a},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype._clone=function(){var e=new t;e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_count=this.m_count,e.m_centroid.setVec2(this.m_centroid);for(var i=0;i<this.m_count;i++)e.m_vertices.push(this.m_vertices[i].clone());for(var i=0;i<this.m_normals.length;i++)e.m_normals.push(this.m_normals[i].clone());return e},t.prototype.getChildCount=function(){return 1},t.prototype._reset=function(){this._set(this.m_vertices)},t.prototype._set=function(e){if(e.length<3){this._setAsBox(1,1);return}for(var i=Np(e.length,bt.maxPolygonVertices),s=[],r=0;r<i;++r){for(var o=e[r],a=!0,l=0;l<s.length;++l)if(v.distanceSquared(o,s[l])<.25*bt.linearSlopSquared){a=!1;break}a&&s.push(v.clone(o))}if(i=s.length,i<3){this._setAsBox(1,1);return}for(var c=0,h=s[0].x,r=1;r<i;++r){var f=s[r].x;(f>h||f===h&&s[r].y<s[c].y)&&(c=r,h=f)}for(var u=[],d=0,p=c;;){u[d]=p;for(var g=0,l=1;l<i;++l){if(g===p){g=l;continue}var _=v.sub(s[g],s[u[d]]),o=v.sub(s[l],s[u[d]]),m=v.crossVec2Vec2(_,o);m<0&&(g=l),m===0&&o.lengthSquared()>_.lengthSquared()&&(g=l)}if(++d,p=g,g===c)break}if(d<3){this._setAsBox(1,1);return}this.m_count=d,this.m_vertices=[];for(var r=0;r<d;++r)this.m_vertices[r]=s[u[r]];for(var r=0;r<d;++r){var x=r,w=r+1<d?r+1:0,b=v.sub(this.m_vertices[w],this.m_vertices[x]);this.m_normals[r]=v.crossVec2Num(b,1),this.m_normals[r].normalize()}this.m_centroid=wS(this.m_vertices,d)},t.prototype._setAsBox=function(e,i,s,r){if(this.m_vertices[0]=v.neo(e,-i),this.m_vertices[1]=v.neo(e,i),this.m_vertices[2]=v.neo(-e,i),this.m_vertices[3]=v.neo(-e,-i),this.m_normals[0]=v.neo(1,0),this.m_normals[1]=v.neo(0,1),this.m_normals[2]=v.neo(-1,0),this.m_normals[3]=v.neo(0,-1),this.m_count=4,s&&v.isValid(s)){r=r||0,q(this.m_centroid,s);var o=ss.identity();o.p.setVec2(s),o.q.setAngle(r);for(var a=0;a<this.m_count;++a)this.m_vertices[a]=ss.mulVec2(o,this.m_vertices[a]),this.m_normals[a]=it.mulVec2(o.q,this.m_normals[a])}},t.prototype.testPoint=function(e,i){for(var s=Wp(po,e,i),r=0;r<this.m_count;++r){var o=lt(this.m_normals[r],s)-lt(this.m_normals[r],this.m_vertices[r]);if(o>0)return!1}return!0},t.prototype.rayCast=function(e,i,s,r){for(var o=it.mulTVec2(s.q,v.sub(i.p1,s.p)),a=it.mulTVec2(s.q,v.sub(i.p2,s.p)),l=v.sub(a,o),c=0,h=i.maxFraction,f=-1,u=0;u<this.m_count;++u){var d=v.dot(this.m_normals[u],v.sub(this.m_vertices[u],o)),p=v.dot(this.m_normals[u],l);if(p==0){if(d<0)return!1}else p<0&&d<c*p?(c=d/p,f=u):p>0&&d<h*p&&(h=d/p);if(h<c)return!1}return f>=0?(e.fraction=c,e.normal=it.mulVec2(s.q,this.m_normals[f]),!0):!1},t.prototype.computeAABB=function(e,i,s){for(var r=1/0,o=1/0,a=-1/0,l=-1/0,c=0;c<this.m_count;++c){var h=qt(po,i,this.m_vertices[c]);r=Np(r,h.x),a=yg(a,h.x),o=Np(o,h.y),l=yg(l,h.y)}Ei(e.lowerBound,r-this.m_radius,o-this.m_radius),Ei(e.upperBound,a+this.m_radius,l+this.m_radius)},t.prototype.computeMass=function(e,i){Ut(lo);var s=0,r=0;Ut(Mr);for(var o=0;o<this.m_count;++o)Un(Mr,this.m_vertices[o]);zt(Mr,1/this.m_count,Mr);for(var a=1/3,o=0;o<this.m_count;++o){Yt(ec,this.m_vertices[o],Mr),o+1<this.m_count?Yt(Ba,this.m_vertices[o+1],Mr):Yt(Ba,this.m_vertices[0],Mr);var l=Kt(ec,Ba),c=.5*l;s+=c,He(po,c*a,ec,c*a,Ba),Un(lo,po);var h=ec.x,f=ec.y,u=Ba.x,d=Ba.y,p=h*h+u*h+u*u,g=f*f+d*f+d*d;r+=.25*a*l*(p+g)}e.mass=i*s,zt(lo,1/s,lo),tS(e.center,lo,Mr),e.I=i*r,e.I+=e.mass*(lt(e.center,e.center)-lt(lo,lo))},t.prototype.validate=function(){for(var e=0;e<this.m_count;++e){var i=e,s=e<this.m_count-1?i+1:0,r=this.m_vertices[i];Yt(vg,this.m_vertices[s],r);for(var o=0;o<this.m_count;++o)if(!(o==i||o==s)){var a=Kt(vg,Yt(po,this.m_vertices[o],r));if(a<0)return!1}}return!0},t.prototype.computeDistanceProxy=function(e){for(var i=0;i<this.m_count;++i)e.m_vertices[i]=this.m_vertices[i];e.m_vertices.length=this.m_count,e.m_count=this.m_count,e.m_radius=this.m_radius},t.TYPE="polygon",t})(Mo);function wS(n,t){for(var e=v.zero(),i=0,s=v.zero(),r,o=1/3,r=0;r<t;++r){var a=s,l=n[r],c=r+1<t?n[r+1]:n[0],h=v.sub(l,a),f=v.sub(c,a),u=v.crossVec2Vec2(h,f),d=.5*u;i+=d,As(po,1,a,1,l,1,c),is(e,d*o,po)}return e.mul(1/i),e}var ES=Math.sqrt,TS=Math.PI,xg=j(0,0),Vi=(function(n){$i(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_p=v.zero(),s.m_radius=1,typeof e=="object"&&v.isValid(e)?(s.m_p.setVec2(e),typeof i=="number"&&(s.m_radius=i)):typeof e=="number"&&(s.m_radius=e),s):new t(e,i)}return t.prototype._serialize=function(){return{type:this.m_type,p:this.m_p,radius:this.m_radius}},t._deserialize=function(e){return new t(e.p,e.radius)},t.prototype._reset=function(){},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype.getCenter=function(){return this.m_p},t.prototype._clone=function(){var e=new t;return e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_p=this.m_p.clone(),e},t.prototype.getChildCount=function(){return 1},t.prototype.testPoint=function(e,i){var s=qt(xg,e,this.m_p);return yo(i,s)<=this.m_radius*this.m_radius},t.prototype.rayCast=function(e,i,s,r){var o=v.add(s.p,it.mulVec2(s.q,this.m_p)),a=v.sub(i.p1,o),l=v.dot(a,a)-this.m_radius*this.m_radius,c=v.sub(i.p2,i.p1),h=v.dot(a,c),f=v.dot(c,c),u=h*h-f*l;if(u<0||f<tn)return!1;var d=-(h+ES(u));return 0<=d&&d<=i.maxFraction*f?(d/=f,e.fraction=d,e.normal=v.add(a,v.mulNumVec2(d,c)),e.normal.normalize(),!0):!1},t.prototype.computeAABB=function(e,i,s){var r=qt(xg,i,this.m_p);Ei(e.lowerBound,r.x-this.m_radius,r.y-this.m_radius),Ei(e.upperBound,r.x+this.m_radius,r.y+this.m_radius)},t.prototype.computeMass=function(e,i){e.mass=i*TS*this.m_radius*this.m_radius,q(e.center,this.m_p),e.I=e.mass*(.5*this.m_radius*this.m_radius+go(this.m_p))},t.prototype.computeDistanceProxy=function(e){e.m_vertices[0]=this.m_p,e.m_vertices.length=1,e.m_count=1,e.m_radius=this.m_radius},t.TYPE="circle",t})(Mo),CS=Math.abs,RS=Math.PI,IS={frequencyHz:0,dampingRatio:0},uf=(function(n){$i(t,n);function t(e,i,s,r,o){var a=this;if(!(a instanceof t))return new t(e,i,s,r,o);if(s&&r&&"m_type"in r&&"x"in s&&"y"in s){var l=s;s=r,r=l}return e=Mn(e,IS),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_type=t.TYPE,a.m_localAnchorA=v.clone(r?i.getLocalPoint(r):e.localAnchorA||v.zero()),a.m_localAnchorB=v.clone(o?s.getLocalPoint(o):e.localAnchorB||v.zero()),a.m_length=Number.isFinite(e.length)?e.length:v.distance(i.getWorldPoint(a.m_localAnchorA),s.getWorldPoint(a.m_localAnchorB)),a.m_frequencyHz=e.frequencyHz,a.m_dampingRatio=e.dampingRatio,a.m_impulse=0,a.m_gamma=0,a.m_bias=0,a}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,length:this.m_length}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.length>0?this.m_length=+e.length:e.length<0||(e.anchorA||e.anchorA||e.anchorA||e.anchorA)&&(this.m_length=v.distance(this.m_bodyA.getWorldPoint(this.m_localAnchorA),this.m_bodyB.getWorldPoint(this.m_localAnchorB))),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setLength=function(e){this.m_length=e},t.prototype.getLength=function(){return this.m_length},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.mulNumVec2(this.m_impulse,this.m_u).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,f=it.neo(s),u=it.neo(l);this.m_rA=it.mulVec2(f,v.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=it.mulVec2(u,v.sub(this.m_localAnchorB,this.m_localCenterB)),this.m_u=v.sub(v.add(a,this.m_rB),v.add(i,this.m_rA));var d=this.m_u.length();d>bt.linearSlop?this.m_u.mul(1/d):this.m_u.setNum(0,0);var p=v.crossVec2Vec2(this.m_rA,this.m_u),g=v.crossVec2Vec2(this.m_rB,this.m_u),_=this.m_invMassA+this.m_invIA*p*p+this.m_invMassB+this.m_invIB*g*g;if(this.m_mass=_!=0?1/_:0,this.m_frequencyHz>0){var m=d-this.m_length,x=2*RS*this.m_frequencyHz,w=2*this.m_mass*this.m_dampingRatio*x,b=this.m_mass*x*x,S=e.dt;this.m_gamma=S*(w+S*b),this.m_gamma=this.m_gamma!=0?1/this.m_gamma:0,this.m_bias=m*S*b*this.m_gamma,_+=this.m_gamma,this.m_mass=_!=0?1/_:0}else this.m_gamma=0,this.m_bias=0;if(e.warmStarting){this.m_impulse*=e.dtRatio;var E=v.mulNumVec2(this.m_impulse,this.m_u);r.subMul(this.m_invMassA,E),o-=this.m_invIA*v.crossVec2Vec2(this.m_rA,E),c.addMul(this.m_invMassB,E),h+=this.m_invIB*v.crossVec2Vec2(this.m_rB,E)}else this.m_impulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=v.add(i,v.crossNumVec2(s,this.m_rA)),l=v.add(r,v.crossNumVec2(o,this.m_rB)),c=v.dot(this.m_u,l)-v.dot(this.m_u,a),h=-this.m_mass*(c+this.m_bias+this.m_gamma*this.m_impulse);this.m_impulse+=h;var f=v.mulNumVec2(h,this.m_u);i.subMul(this.m_invMassA,f),s-=this.m_invIA*v.crossVec2Vec2(this.m_rA,f),r.addMul(this.m_invMassB,f),o+=this.m_invIB*v.crossVec2Vec2(this.m_rB,f),this.m_bodyA.c_velocity.v.setVec2(i),this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v.setVec2(r),this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){if(this.m_frequencyHz>0)return!0;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=it.neo(s),l=it.neo(o),c=it.mulSub(a,this.m_localAnchorA,this.m_localCenterA),h=it.mulSub(l,this.m_localAnchorB,this.m_localCenterB),f=v.sub(v.add(r,h),v.add(i,c)),u=f.normalize(),d=Ti(u-this.m_length,-bt.maxLinearCorrection,bt.maxLinearCorrection),p=-this.m_mass*d,g=v.mulNumVec2(p,f);return i.subMul(this.m_invMassA,g),s-=this.m_invIA*v.crossVec2Vec2(c,g),r.addMul(this.m_invMassB,g),o+=this.m_invIB*v.crossVec2Vec2(h,g),this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,CS(d)<bt.linearSlop},t.TYPE="distance-joint",t})(Yi),BS={maxForce:0,maxTorque:0},bg=(function(n){$i(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=Mn(e,BS),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=v.clone(r?i.getLocalPoint(r):e.localAnchorA||v.zero()),o.m_localAnchorB=v.clone(r?s.getLocalPoint(r):e.localAnchorB||v.zero()),o.m_linearImpulse=v.zero(),o.m_angularImpulse=0,o.m_maxForce=e.maxForce,o.m_maxTorque=e.maxTorque,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,maxForce:this.m_maxForce,maxTorque:this.m_maxTorque,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.maxTorque)&&(this.m_maxTorque=e.maxTorque)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setMaxTorque=function(e){this.m_maxTorque=e},t.prototype.getMaxTorque=function(){return this.m_maxTorque},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.mulNumVec2(e,this.m_linearImpulse)},t.prototype.getReactionTorque=function(e){return e*this.m_angularImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=it.neo(i),h=it.neo(o);this.m_rA=it.mulVec2(c,v.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=it.mulVec2(h,v.sub(this.m_localAnchorB,this.m_localCenterB));var f=this.m_invMassA,u=this.m_invMassB,d=this.m_invIA,p=this.m_invIB,g=new rs;if(g.ex.x=f+u+d*this.m_rA.y*this.m_rA.y+p*this.m_rB.y*this.m_rB.y,g.ex.y=-d*this.m_rA.x*this.m_rA.y-p*this.m_rB.x*this.m_rB.y,g.ey.x=g.ex.y,g.ey.y=f+u+d*this.m_rA.x*this.m_rA.x+p*this.m_rB.x*this.m_rB.x,this.m_linearMass=g.getInverse(),this.m_angularMass=d+p,this.m_angularMass>0&&(this.m_angularMass=1/this.m_angularMass),e.warmStarting){this.m_linearImpulse.mul(e.dtRatio),this.m_angularImpulse*=e.dtRatio;var _=v.neo(this.m_linearImpulse.x,this.m_linearImpulse.y);s.subMul(f,_),r-=d*(v.crossVec2Vec2(this.m_rA,_)+this.m_angularImpulse),a.addMul(u,_),l+=p*(v.crossVec2Vec2(this.m_rB,_)+this.m_angularImpulse)}else this.m_linearImpulse.setZero(),this.m_angularImpulse=0;this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,f=e.dt;{var u=o-s,d=-this.m_angularMass*u,p=this.m_angularImpulse,g=f*this.m_maxTorque;this.m_angularImpulse=Ti(this.m_angularImpulse+d,-g,g),d=this.m_angularImpulse-p,s-=c*d,o+=h*d}{var u=v.sub(v.add(r,v.crossNumVec2(o,this.m_rB)),v.add(i,v.crossNumVec2(s,this.m_rA))),d=v.neg(rs.mulVec2(this.m_linearMass,u)),p=this.m_linearImpulse;this.m_linearImpulse.add(d);var g=f*this.m_maxForce;this.m_linearImpulse.lengthSquared()>g*g&&(this.m_linearImpulse.normalize(),this.m_linearImpulse.mul(g)),d=v.sub(this.m_linearImpulse,p),i.subMul(a,d),s-=c*v.crossVec2Vec2(this.m_rA,d),r.addMul(l,d),o+=h*v.crossVec2Vec2(this.m_rB,d)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="friction-joint",t})(Yi),Er=(function(){function n(t,e,i){typeof t=="object"&&t!==null?(this.ex=ye.clone(t),this.ey=ye.clone(e),this.ez=ye.clone(i)):(this.ex=ye.zero(),this.ey=ye.zero(),this.ez=ye.zero())}return n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:ye.isValid(t.ex)&&ye.isValid(t.ey)&&ye.isValid(t.ez)},n.assert=function(t){},n.prototype.setZero=function(){return this.ex.setZero(),this.ey.setZero(),this.ez.setZero(),this},n.prototype.solve33=function(t){var e=this.ey.y*this.ez.z-this.ey.z*this.ez.y,i=this.ey.z*this.ez.x-this.ey.x*this.ez.z,s=this.ey.x*this.ez.y-this.ey.y*this.ez.x,r=this.ex.x*e+this.ex.y*i+this.ex.z*s;r!==0&&(r=1/r);var o=new ye;return e=this.ey.y*this.ez.z-this.ey.z*this.ez.y,i=this.ey.z*this.ez.x-this.ey.x*this.ez.z,s=this.ey.x*this.ez.y-this.ey.y*this.ez.x,o.x=r*(t.x*e+t.y*i+t.z*s),e=t.y*this.ez.z-t.z*this.ez.y,i=t.z*this.ez.x-t.x*this.ez.z,s=t.x*this.ez.y-t.y*this.ez.x,o.y=r*(this.ex.x*e+this.ex.y*i+this.ex.z*s),e=this.ey.y*t.z-this.ey.z*t.y,i=this.ey.z*t.x-this.ey.x*t.z,s=this.ey.x*t.y-this.ey.y*t.x,o.z=r*(this.ex.x*e+this.ex.y*i+this.ex.z*s),o},n.prototype.solve22=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o);var a=v.zero();return a.x=o*(r*t.x-i*t.y),a.y=o*(e*t.y-s*t.x),a},n.prototype.getInverse22=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o),t.ex.x=o*r,t.ey.x=-o*i,t.ex.z=0,t.ex.y=-o*s,t.ey.y=o*e,t.ey.z=0,t.ez.x=0,t.ez.y=0,t.ez.z=0},n.prototype.getSymInverse33=function(t){var e=ye.dot(this.ex,ye.cross(this.ey,this.ez));e!==0&&(e=1/e);var i=this.ex.x,s=this.ey.x,r=this.ez.x,o=this.ey.y,a=this.ez.y,l=this.ez.z;t.ex.x=e*(o*l-a*a),t.ex.y=e*(r*a-s*l),t.ex.z=e*(s*a-r*o),t.ey.x=t.ex.y,t.ey.y=e*(i*l-r*r),t.ey.z=e*(r*s-i*a),t.ez.x=t.ex.z,t.ez.y=t.ey.z,t.ez.z=e*(i*o-s*s)},n.mul=function(t,e){if(e&&"z"in e&&"y"in e&&"x"in e){var i=t.ex.x*e.x+t.ey.x*e.y+t.ez.x*e.z,s=t.ex.y*e.x+t.ey.y*e.y+t.ez.y*e.z,r=t.ex.z*e.x+t.ey.z*e.y+t.ez.z*e.z;return new ye(i,s,r)}else if(e&&"y"in e&&"x"in e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return v.neo(i,s)}},n.mulVec3=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y+t.ez.x*e.z,s=t.ex.y*e.x+t.ey.y*e.y+t.ez.y*e.z,r=t.ex.z*e.x+t.ey.z*e.y+t.ez.z*e.z;return new ye(i,s,r)},n.mulVec2=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return v.neo(i,s)},n.add=function(t,e){return new n(ye.add(t.ex,e.ex),ye.add(t.ey,e.ey),ye.add(t.ez,e.ez))},n})(),Mg=Math.abs,yi;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(yi||(yi={}));var Pa={lowerAngle:0,upperAngle:0,maxMotorTorque:0,motorSpeed:0,enableLimit:!1,enableMotor:!1},es=(function(n){$i(t,n);function t(e,i,s,r){var o=this,a,l,c,h,f,u;return o instanceof t?(e=e??{},o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_mass=new Er,o.m_limitState=yi.inactiveLimit,o.m_type=t.TYPE,v.isValid(r)?o.m_localAnchorA=i.getLocalPoint(r):v.isValid(e.localAnchorA)?o.m_localAnchorA=v.clone(e.localAnchorA):o.m_localAnchorA=v.zero(),v.isValid(r)?o.m_localAnchorB=s.getLocalPoint(r):v.isValid(e.localAnchorB)?o.m_localAnchorB=v.clone(e.localAnchorB):o.m_localAnchorB=v.zero(),Number.isFinite(e.referenceAngle)?o.m_referenceAngle=e.referenceAngle:o.m_referenceAngle=s.getAngle()-i.getAngle(),o.m_impulse=new ye,o.m_motorImpulse=0,o.m_lowerAngle=(a=e.lowerAngle)!==null&&a!==void 0?a:Pa.lowerAngle,o.m_upperAngle=(l=e.upperAngle)!==null&&l!==void 0?l:Pa.upperAngle,o.m_maxMotorTorque=(c=e.maxMotorTorque)!==null&&c!==void 0?c:Pa.maxMotorTorque,o.m_motorSpeed=(h=e.motorSpeed)!==null&&h!==void 0?h:Pa.motorSpeed,o.m_enableLimit=(f=e.enableLimit)!==null&&f!==void 0?f:Pa.enableLimit,o.m_enableMotor=(u=e.enableMotor)!==null&&u!==void 0?u:Pa.enableMotor,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,lowerAngle:this.m_lowerAngle,upperAngle:this.m_upperAngle,maxMotorTorque:this.m_maxMotorTorque,motorSpeed:this.m_motorSpeed,enableLimit:this.m_enableLimit,enableMotor:this.m_enableMotor,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.referenceAngle)&&(this.m_referenceAngle=e.referenceAngle),e.enableLimit!==void 0&&(this.m_enableLimit=e.enableLimit),Number.isFinite(e.lowerAngle)&&(this.m_lowerAngle=e.lowerAngle),Number.isFinite(e.upperAngle)&&(this.m_upperAngle=e.upperAngle),Number.isFinite(e.maxMotorTorque)&&(this.m_maxMotorTorque=e.maxMotorTorque),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed),e.enableMotor!==void 0&&(this.m_enableMotor=e.enableMotor)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.getJointAngle=function(){var e=this.m_bodyA,i=this.m_bodyB;return i.m_sweep.a-e.m_sweep.a-this.m_referenceAngle},t.prototype.getJointSpeed=function(){var e=this.m_bodyA,i=this.m_bodyB;return i.m_angularVelocity-e.m_angularVelocity},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.getMotorTorque=function(e){return e*this.m_motorImpulse},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.setMaxMotorTorque=function(e){e!=this.m_maxMotorTorque&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorTorque=e)},t.prototype.getMaxMotorTorque=function(){return this.m_maxMotorTorque},t.prototype.isLimitEnabled=function(){return this.m_enableLimit},t.prototype.enableLimit=function(e){e!=this.m_enableLimit&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableLimit=e,this.m_impulse.z=0)},t.prototype.getLowerLimit=function(){return this.m_lowerAngle},t.prototype.getUpperLimit=function(){return this.m_upperAngle},t.prototype.setLimits=function(e,i){(e!=this.m_lowerAngle||i!=this.m_upperAngle)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_impulse.z=0,this.m_lowerAngle=e,this.m_upperAngle=i)},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.neo(this.m_impulse.x,this.m_impulse.y).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.z},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=it.neo(i),h=it.neo(o);this.m_rA=it.mulVec2(c,v.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=it.mulVec2(h,v.sub(this.m_localAnchorB,this.m_localCenterB));var f=this.m_invMassA,u=this.m_invMassB,d=this.m_invIA,p=this.m_invIB,g=d+p===0;if(this.m_mass.ex.x=f+u+this.m_rA.y*this.m_rA.y*d+this.m_rB.y*this.m_rB.y*p,this.m_mass.ey.x=-this.m_rA.y*this.m_rA.x*d-this.m_rB.y*this.m_rB.x*p,this.m_mass.ez.x=-this.m_rA.y*d-this.m_rB.y*p,this.m_mass.ex.y=this.m_mass.ey.x,this.m_mass.ey.y=f+u+this.m_rA.x*this.m_rA.x*d+this.m_rB.x*this.m_rB.x*p,this.m_mass.ez.y=this.m_rA.x*d+this.m_rB.x*p,this.m_mass.ex.z=this.m_mass.ez.x,this.m_mass.ey.z=this.m_mass.ez.y,this.m_mass.ez.z=d+p,this.m_motorMass=d+p,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass),(this.m_enableMotor==!1||g)&&(this.m_motorImpulse=0),this.m_enableLimit&&g==!1){var _=o-i-this.m_referenceAngle;Mg(this.m_upperAngle-this.m_lowerAngle)<2*bt.angularSlop?this.m_limitState=yi.equalLimits:_<=this.m_lowerAngle?(this.m_limitState!=yi.atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=yi.atLowerLimit):_>=this.m_upperAngle?(this.m_limitState!=yi.atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=yi.atUpperLimit):(this.m_limitState=yi.inactiveLimit,this.m_impulse.z=0)}else this.m_limitState=yi.inactiveLimit;if(e.warmStarting){this.m_impulse.mul(e.dtRatio),this.m_motorImpulse*=e.dtRatio;var m=v.neo(this.m_impulse.x,this.m_impulse.y);s.subMul(f,m),r-=d*(v.crossVec2Vec2(this.m_rA,m)+this.m_motorImpulse+this.m_impulse.z),a.addMul(u,m),l+=p*(v.crossVec2Vec2(this.m_rB,m)+this.m_motorImpulse+this.m_impulse.z)}else this.m_impulse.setZero(),this.m_motorImpulse=0;this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,f=c+h===0;if(this.m_enableMotor&&this.m_limitState!=yi.equalLimits&&f==!1){var u=o-s-this.m_motorSpeed,d=-this.m_motorMass*u,p=this.m_motorImpulse,g=e.dt*this.m_maxMotorTorque;this.m_motorImpulse=Ti(this.m_motorImpulse+d,-g,g),d=this.m_motorImpulse-p,s-=c*d,o+=h*d}if(this.m_enableLimit&&this.m_limitState!=yi.inactiveLimit&&f==!1){var _=v.zero();_.addCombine(1,r,1,v.crossNumVec2(o,this.m_rB)),_.subCombine(1,i,1,v.crossNumVec2(s,this.m_rA));var m=o-s,u=new ye(_.x,_.y,m),d=ye.neg(this.m_mass.solve33(u));if(this.m_limitState==yi.equalLimits)this.m_impulse.add(d);else if(this.m_limitState==yi.atLowerLimit){var x=this.m_impulse.z+d.z;if(x<0){var w=v.combine(-1,_,this.m_impulse.z,v.neo(this.m_mass.ez.x,this.m_mass.ez.y)),b=this.m_mass.solve22(w);d.x=b.x,d.y=b.y,d.z=-this.m_impulse.z,this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,this.m_impulse.z=0}else this.m_impulse.add(d)}else if(this.m_limitState==yi.atUpperLimit){var x=this.m_impulse.z+d.z;if(x>0){var w=v.combine(-1,_,this.m_impulse.z,v.neo(this.m_mass.ez.x,this.m_mass.ez.y)),b=this.m_mass.solve22(w);d.x=b.x,d.y=b.y,d.z=-this.m_impulse.z,this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,this.m_impulse.z=0}else this.m_impulse.add(d)}var S=v.neo(d.x,d.y);i.subMul(a,S),s-=c*(v.crossVec2Vec2(this.m_rA,S)+d.z),r.addMul(l,S),o+=h*(v.crossVec2Vec2(this.m_rB,S)+d.z)}else{var u=v.zero();u.addCombine(1,r,1,v.crossNumVec2(o,this.m_rB)),u.subCombine(1,i,1,v.crossNumVec2(s,this.m_rA));var d=this.m_mass.solve22(v.neg(u));this.m_impulse.x+=d.x,this.m_impulse.y+=d.y,i.subMul(a,d),s-=c*v.crossVec2Vec2(this.m_rA,d),r.addMul(l,d),o+=h*v.crossVec2Vec2(this.m_rB,d)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=it.neo(s),l=it.neo(o),c=0,h=0,f=this.m_invIA+this.m_invIB==0;if(this.m_enableLimit&&this.m_limitState!=yi.inactiveLimit&&f==!1){var u=o-s-this.m_referenceAngle,d=0;if(this.m_limitState==yi.equalLimits){var p=Ti(u-this.m_lowerAngle,-bt.maxAngularCorrection,bt.maxAngularCorrection);d=-this.m_motorMass*p,c=Mg(p)}else if(this.m_limitState==yi.atLowerLimit){var p=u-this.m_lowerAngle;c=-p,p=Ti(p+bt.angularSlop,-bt.maxAngularCorrection,0),d=-this.m_motorMass*p}else if(this.m_limitState==yi.atUpperLimit){var p=u-this.m_upperAngle;c=p,p=Ti(p-bt.angularSlop,0,bt.maxAngularCorrection),d=-this.m_motorMass*p}s-=this.m_invIA*d,o+=this.m_invIB*d}{a.setAngle(s),l.setAngle(o);var g=it.mulVec2(a,v.sub(this.m_localAnchorA,this.m_localCenterA)),_=it.mulVec2(l,v.sub(this.m_localAnchorB,this.m_localCenterB)),p=v.zero();p.addCombine(1,r,1,_),p.subCombine(1,i,1,g),h=p.length();var m=this.m_invMassA,x=this.m_invMassB,w=this.m_invIA,b=this.m_invIB,S=new rs;S.ex.x=m+x+w*g.y*g.y+b*_.y*_.y,S.ex.y=-w*g.x*g.y-b*_.x*_.y,S.ey.x=S.ex.y,S.ey.y=m+x+w*g.x*g.x+b*_.x*_.x;var E=v.neg(S.solve(p));i.subMul(m,E),s-=w*v.crossVec2Vec2(g,E),r.addMul(x,E),o+=b*v.crossVec2Vec2(_,E)}return this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,h<=bt.linearSlop&&c<=bt.angularSlop},t.TYPE="revolute-joint",t})(Yi),ic=Math.abs,Ag=Math.max,PS=Math.min,cn;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(cn||(cn={}));var LS={enableLimit:!1,lowerTranslation:0,upperTranslation:0,enableMotor:!1,maxMotorForce:0,motorSpeed:0},Sg=(function(n){$i(t,n);function t(e,i,s,r,o){var a=this;return a instanceof t?(e=Mn(e,LS),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_type=t.TYPE,a.m_localAnchorA=v.clone(r?i.getLocalPoint(r):e.localAnchorA||v.zero()),a.m_localAnchorB=v.clone(r?s.getLocalPoint(r):e.localAnchorB||v.zero()),a.m_localXAxisA=v.clone(o?i.getLocalVector(o):e.localAxisA||v.neo(1,0)),a.m_localXAxisA.normalize(),a.m_localYAxisA=v.crossNumVec2(1,a.m_localXAxisA),a.m_referenceAngle=Number.isFinite(e.referenceAngle)?e.referenceAngle:s.getAngle()-i.getAngle(),a.m_impulse=new ye,a.m_motorMass=0,a.m_motorImpulse=0,a.m_lowerTranslation=e.lowerTranslation,a.m_upperTranslation=e.upperTranslation,a.m_maxMotorForce=e.maxMotorForce,a.m_motorSpeed=e.motorSpeed,a.m_enableLimit=e.enableLimit,a.m_enableMotor=e.enableMotor,a.m_limitState=cn.inactiveLimit,a.m_axis=v.zero(),a.m_perp=v.zero(),a.m_K=new Er,a):new t(e,i,s,r,o)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,lowerTranslation:this.m_lowerTranslation,upperTranslation:this.m_upperTranslation,maxMotorForce:this.m_maxMotorForce,motorSpeed:this.m_motorSpeed,enableLimit:this.m_enableLimit,enableMotor:this.m_enableMotor,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,localAxisA:this.m_localXAxisA,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i),e.localAxisA=v.clone(e.localAxisA);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.localAxisA&&(this.m_localXAxisA.setVec2(e.localAxisA),this.m_localYAxisA.setVec2(v.crossNumVec2(1,e.localAxisA))),Number.isFinite(e.referenceAngle)&&(this.m_referenceAngle=e.referenceAngle),typeof e.enableLimit<"u"&&(this.m_enableLimit=!!e.enableLimit),Number.isFinite(e.lowerTranslation)&&(this.m_lowerTranslation=e.lowerTranslation),Number.isFinite(e.upperTranslation)&&(this.m_upperTranslation=e.upperTranslation),typeof e.enableMotor<"u"&&(this.m_enableMotor=!!e.enableMotor),Number.isFinite(e.maxMotorForce)&&(this.m_maxMotorForce=e.maxMotorForce),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getLocalAxisA=function(){return this.m_localXAxisA},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.getJointTranslation=function(){var e=this.m_bodyA.getWorldPoint(this.m_localAnchorA),i=this.m_bodyB.getWorldPoint(this.m_localAnchorB),s=v.sub(i,e),r=this.m_bodyA.getWorldVector(this.m_localXAxisA),o=v.dot(s,r);return o},t.prototype.getJointSpeed=function(){var e=this.m_bodyA,i=this.m_bodyB,s=it.mulVec2(e.m_xf.q,v.sub(this.m_localAnchorA,e.m_sweep.localCenter)),r=it.mulVec2(i.m_xf.q,v.sub(this.m_localAnchorB,i.m_sweep.localCenter)),o=v.add(e.m_sweep.c,s),a=v.add(i.m_sweep.c,r),l=v.sub(a,o),c=it.mulVec2(e.m_xf.q,this.m_localXAxisA),h=e.m_linearVelocity,f=i.m_linearVelocity,u=e.m_angularVelocity,d=i.m_angularVelocity,p=v.dot(l,v.crossNumVec2(u,c))+v.dot(c,v.sub(v.addCrossNumVec2(f,d,r),v.addCrossNumVec2(h,u,s)));return p},t.prototype.isLimitEnabled=function(){return this.m_enableLimit},t.prototype.enableLimit=function(e){e!=this.m_enableLimit&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableLimit=e,this.m_impulse.z=0)},t.prototype.getLowerLimit=function(){return this.m_lowerTranslation},t.prototype.getUpperLimit=function(){return this.m_upperTranslation},t.prototype.setLimits=function(e,i){(e!=this.m_lowerTranslation||i!=this.m_upperTranslation)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_lowerTranslation=e,this.m_upperTranslation=i,this.m_impulse.z=0)},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.setMaxMotorForce=function(e){e!=this.m_maxMotorForce&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorForce=e)},t.prototype.getMaxMotorForce=function(){return this.m_maxMotorForce},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.getMotorForce=function(e){return e*this.m_motorImpulse},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.combine(this.m_impulse.x,this.m_perp,this.m_motorImpulse+this.m_impulse.z,this.m_axis).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.y},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,f=it.neo(s),u=it.neo(l),d=it.mulVec2(f,v.sub(this.m_localAnchorA,this.m_localCenterA)),p=it.mulVec2(u,v.sub(this.m_localAnchorB,this.m_localCenterB)),g=v.zero();g.addCombine(1,a,1,p),g.subCombine(1,i,1,d);var _=this.m_invMassA,m=this.m_invMassB,x=this.m_invIA,w=this.m_invIB;this.m_axis=it.mulVec2(f,this.m_localXAxisA),this.m_a1=v.crossVec2Vec2(v.add(g,d),this.m_axis),this.m_a2=v.crossVec2Vec2(p,this.m_axis),this.m_motorMass=_+m+x*this.m_a1*this.m_a1+w*this.m_a2*this.m_a2,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass);{this.m_perp=it.mulVec2(f,this.m_localYAxisA),this.m_s1=v.crossVec2Vec2(v.add(g,d),this.m_perp),this.m_s2=v.crossVec2Vec2(p,this.m_perp),v.crossVec2Vec2(d,this.m_perp);var b=_+m+x*this.m_s1*this.m_s1+w*this.m_s2*this.m_s2,S=x*this.m_s1+w*this.m_s2,E=x*this.m_s1*this.m_a1+w*this.m_s2*this.m_a2,T=x+w;T==0&&(T=1);var y=x*this.m_a1+w*this.m_a2,M=_+m+x*this.m_a1*this.m_a1+w*this.m_a2*this.m_a2;this.m_K.ex.set(b,S,E),this.m_K.ey.set(S,T,y),this.m_K.ez.set(E,y,M)}if(this.m_enableLimit){var R=v.dot(this.m_axis,g);ic(this.m_upperTranslation-this.m_lowerTranslation)<2*bt.linearSlop?this.m_limitState=cn.equalLimits:R<=this.m_lowerTranslation?this.m_limitState!=cn.atLowerLimit&&(this.m_limitState=cn.atLowerLimit,this.m_impulse.z=0):R>=this.m_upperTranslation?this.m_limitState!=cn.atUpperLimit&&(this.m_limitState=cn.atUpperLimit,this.m_impulse.z=0):(this.m_limitState=cn.inactiveLimit,this.m_impulse.z=0)}else this.m_limitState=cn.inactiveLimit,this.m_impulse.z=0;if(this.m_enableMotor==!1&&(this.m_motorImpulse=0),e.warmStarting){this.m_impulse.mul(e.dtRatio),this.m_motorImpulse*=e.dtRatio;var I=v.combine(this.m_impulse.x,this.m_perp,this.m_motorImpulse+this.m_impulse.z,this.m_axis),B=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,D=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a2;r.subMul(_,I),o-=x*B,c.addMul(m,I),h+=w*D}else this.m_impulse.setZero(),this.m_motorImpulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB;if(this.m_enableMotor&&this.m_limitState!=cn.equalLimits){var f=v.dot(this.m_axis,v.sub(r,i))+this.m_a2*o-this.m_a1*s,u=this.m_motorMass*(this.m_motorSpeed-f),d=this.m_motorImpulse,p=e.dt*this.m_maxMotorForce;this.m_motorImpulse=Ti(this.m_motorImpulse+u,-p,p),u=this.m_motorImpulse-d;var g=v.mulNumVec2(u,this.m_axis),_=u*this.m_a1,m=u*this.m_a2;i.subMul(a,g),s-=c*_,r.addMul(l,g),o+=h*m}var x=v.zero();if(x.x+=v.dot(this.m_perp,r)+this.m_s2*o,x.x-=v.dot(this.m_perp,i)+this.m_s1*s,x.y=o-s,this.m_enableLimit&&this.m_limitState!=cn.inactiveLimit){var w=0;w+=v.dot(this.m_axis,r)+this.m_a2*o,w-=v.dot(this.m_axis,i)+this.m_a1*s;var f=new ye(x.x,x.y,w),b=ye.clone(this.m_impulse),S=this.m_K.solve33(ye.neg(f));this.m_impulse.add(S),this.m_limitState==cn.atLowerLimit?this.m_impulse.z=Ag(this.m_impulse.z,0):this.m_limitState==cn.atUpperLimit&&(this.m_impulse.z=PS(this.m_impulse.z,0));var E=v.combine(-1,x,-(this.m_impulse.z-b.z),v.neo(this.m_K.ez.x,this.m_K.ez.y)),T=v.add(this.m_K.solve22(E),v.neo(b.x,b.y));this.m_impulse.x=T.x,this.m_impulse.y=T.y,S=ye.sub(this.m_impulse,b);var g=v.combine(S.x,this.m_perp,S.z,this.m_axis),_=S.x*this.m_s1+S.y+S.z*this.m_a1,m=S.x*this.m_s2+S.y+S.z*this.m_a2;i.subMul(a,g),s-=c*_,r.addMul(l,g),o+=h*m}else{var S=this.m_K.solve22(v.neg(x));this.m_impulse.x+=S.x,this.m_impulse.y+=S.y;var g=v.mulNumVec2(S.x,this.m_perp),_=S.x*this.m_s1+S.y,m=S.x*this.m_s2+S.y;i.subMul(a,g),s-=c*_,r.addMul(l,g),o+=h*m}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=it.neo(s),l=it.neo(o),c=this.m_invMassA,h=this.m_invMassB,f=this.m_invIA,u=this.m_invIB,d=it.mulVec2(a,v.sub(this.m_localAnchorA,this.m_localCenterA)),p=it.mulVec2(l,v.sub(this.m_localAnchorB,this.m_localCenterB)),g=v.sub(v.add(r,p),v.add(i,d)),_=it.mulVec2(a,this.m_localXAxisA),m=v.crossVec2Vec2(v.add(g,d),_),x=v.crossVec2Vec2(p,_),w=it.mulVec2(a,this.m_localYAxisA),b=v.crossVec2Vec2(v.add(g,d),w),S=v.crossVec2Vec2(p,w),E=new ye,T=v.zero();T.x=v.dot(w,g),T.y=o-s-this.m_referenceAngle;var y=ic(T.x),M=ic(T.y),R=bt.linearSlop,I=bt.maxLinearCorrection,B=!1,D=0;if(this.m_enableLimit){var L=v.dot(_,g);ic(this.m_upperTranslation-this.m_lowerTranslation)<2*R?(D=Ti(L,-I,I),y=Ag(y,ic(L)),B=!0):L<=this.m_lowerTranslation?(D=Ti(L-this.m_lowerTranslation+R,-I,0),y=Math.max(y,this.m_lowerTranslation-L),B=!0):L>=this.m_upperTranslation&&(D=Ti(L-this.m_upperTranslation-R,0,I),y=Math.max(y,L-this.m_upperTranslation),B=!0)}if(B){var U=c+h+f*b*b+u*S*S,H=f*b+u*S,X=f*b*m+u*S*x,K=f+u;K==0&&(K=1);var z=f*m+u*x,J=c+h+f*m*m+u*x*x,Z=new Er;Z.ex.set(U,H,X),Z.ey.set(H,K,z),Z.ez.set(X,z,J);var yt=new ye;yt.x=T.x,yt.y=T.y,yt.z=D,E=Z.solve33(ye.neg(yt))}else{var U=c+h+f*b*b+u*S*S,H=f*b+u*S,K=f+u;K==0&&(K=1);var Z=new rs;Z.ex.setNum(U,H),Z.ey.setNum(H,K);var wt=Z.solve(v.neg(T));E.x=wt.x,E.y=wt.y,E.z=0}var be=v.combine(E.x,w,E.z,_),ee=E.x*b+E.y+E.z*m,_e=E.x*S+E.y+E.z*x;return i.subMul(c,be),s-=f*ee,r.addMul(h,be),o+=u*_e,this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,y<=bt.linearSlop&&M<=bt.angularSlop},t.TYPE="prismatic-joint",t})(Yi),DS={ratio:1},wg=(function(n){$i(t,n);function t(e,i,s,r,o,a){var l=this;if(!(l instanceof t))return new t(e,i,s,r,o,a);e=Mn(e,DS),l=n.call(this,e,i,s)||this,i=l.m_bodyA,s=l.m_bodyB,l.m_type=t.TYPE,l.m_joint1=r||e.joint1,l.m_joint2=o||e.joint2,l.m_ratio=Number.isFinite(a)?a:e.ratio,l.m_type1=l.m_joint1.getType(),l.m_type2=l.m_joint2.getType();var c,h;l.m_bodyC=l.m_joint1.getBodyA(),l.m_bodyA=l.m_joint1.getBodyB();var f=l.m_bodyA.m_xf,u=l.m_bodyA.m_sweep.a,d=l.m_bodyC.m_xf,p=l.m_bodyC.m_sweep.a;if(l.m_type1===es.TYPE){var g=l.m_joint1;l.m_localAnchorC=g.m_localAnchorA,l.m_localAnchorA=g.m_localAnchorB,l.m_referenceAngleA=g.m_referenceAngle,l.m_localAxisC=v.zero(),c=u-p-l.m_referenceAngleA}else{var _=l.m_joint1;l.m_localAnchorC=_.m_localAnchorA,l.m_localAnchorA=_.m_localAnchorB,l.m_referenceAngleA=_.m_referenceAngle,l.m_localAxisC=_.m_localXAxisA;var m=l.m_localAnchorC,x=it.mulTVec2(d.q,v.add(it.mulVec2(f.q,l.m_localAnchorA),v.sub(f.p,d.p)));c=v.dot(x,l.m_localAxisC)-v.dot(m,l.m_localAxisC)}l.m_bodyD=l.m_joint2.getBodyA(),l.m_bodyB=l.m_joint2.getBodyB();var w=l.m_bodyB.m_xf,b=l.m_bodyB.m_sweep.a,S=l.m_bodyD.m_xf,E=l.m_bodyD.m_sweep.a;if(l.m_type2===es.TYPE){var g=l.m_joint2;l.m_localAnchorD=g.m_localAnchorA,l.m_localAnchorB=g.m_localAnchorB,l.m_referenceAngleB=g.m_referenceAngle,l.m_localAxisD=v.zero(),h=b-E-l.m_referenceAngleB}else{var _=l.m_joint2;l.m_localAnchorD=_.m_localAnchorA,l.m_localAnchorB=_.m_localAnchorB,l.m_referenceAngleB=_.m_referenceAngle,l.m_localAxisD=_.m_localXAxisA;var T=l.m_localAnchorD,y=it.mulTVec2(S.q,v.add(it.mulVec2(w.q,l.m_localAnchorB),v.sub(w.p,S.p)));h=v.dot(y,l.m_localAxisD)-v.dot(T,l.m_localAxisD)}return l.m_constant=c+l.m_ratio*h,l.m_impulse=0,l}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,joint1:this.m_joint1,joint2:this.m_joint2,ratio:this.m_ratio}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i),e.joint1=s(Yi,e.joint1,i),e.joint2=s(Yi,e.joint2,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.ratio)&&(this.m_ratio=e.ratio)},t.prototype.getJoint1=function(){return this.m_joint1},t.prototype.getJoint2=function(){return this.m_joint2},t.prototype.setRatio=function(e){this.m_ratio=e},t.prototype.getRatio=function(){return this.m_ratio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.mulNumVec2(this.m_impulse,this.m_JvAC).mul(e)},t.prototype.getReactionTorque=function(e){var i=this.m_impulse*this.m_JwA;return e*i},t.prototype.initVelocityConstraints=function(e){this.m_lcA=this.m_bodyA.m_sweep.localCenter,this.m_lcB=this.m_bodyB.m_sweep.localCenter,this.m_lcC=this.m_bodyC.m_sweep.localCenter,this.m_lcD=this.m_bodyD.m_sweep.localCenter,this.m_mA=this.m_bodyA.m_invMass,this.m_mB=this.m_bodyB.m_invMass,this.m_mC=this.m_bodyC.m_invMass,this.m_mD=this.m_bodyD.m_invMass,this.m_iA=this.m_bodyA.m_invI,this.m_iB=this.m_bodyB.m_invI,this.m_iC=this.m_bodyC.m_invI,this.m_iD=this.m_bodyD.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=this.m_bodyC.c_position.a,h=this.m_bodyC.c_velocity.v,f=this.m_bodyC.c_velocity.w,u=this.m_bodyD.c_position.a,d=this.m_bodyD.c_velocity.v,p=this.m_bodyD.c_velocity.w,g=it.neo(i),_=it.neo(o),m=it.neo(c),x=it.neo(u);if(this.m_mass=0,this.m_type1==es.TYPE)this.m_JvAC=v.zero(),this.m_JwA=1,this.m_JwC=1,this.m_mass+=this.m_iA+this.m_iC;else{var w=it.mulVec2(m,this.m_localAxisC),b=it.mulSub(m,this.m_localAnchorC,this.m_lcC),S=it.mulSub(g,this.m_localAnchorA,this.m_lcA);this.m_JvAC=w,this.m_JwC=v.crossVec2Vec2(b,w),this.m_JwA=v.crossVec2Vec2(S,w),this.m_mass+=this.m_mC+this.m_mA+this.m_iC*this.m_JwC*this.m_JwC+this.m_iA*this.m_JwA*this.m_JwA}if(this.m_type2==es.TYPE)this.m_JvBD=v.zero(),this.m_JwB=this.m_ratio,this.m_JwD=this.m_ratio,this.m_mass+=this.m_ratio*this.m_ratio*(this.m_iB+this.m_iD);else{var w=it.mulVec2(x,this.m_localAxisD),E=it.mulSub(x,this.m_localAnchorD,this.m_lcD),T=it.mulSub(_,this.m_localAnchorB,this.m_lcB);this.m_JvBD=v.mulNumVec2(this.m_ratio,w),this.m_JwD=this.m_ratio*v.crossVec2Vec2(E,w),this.m_JwB=this.m_ratio*v.crossVec2Vec2(T,w),this.m_mass+=this.m_ratio*this.m_ratio*(this.m_mD+this.m_mB)+this.m_iD*this.m_JwD*this.m_JwD+this.m_iB*this.m_JwB*this.m_JwB}this.m_mass=this.m_mass>0?1/this.m_mass:0,e.warmStarting?(s.addMul(this.m_mA*this.m_impulse,this.m_JvAC),r+=this.m_iA*this.m_impulse*this.m_JwA,a.addMul(this.m_mB*this.m_impulse,this.m_JvBD),l+=this.m_iB*this.m_impulse*this.m_JwB,h.subMul(this.m_mC*this.m_impulse,this.m_JvAC),f-=this.m_iC*this.m_impulse*this.m_JwC,d.subMul(this.m_mD*this.m_impulse,this.m_JvBD),p-=this.m_iD*this.m_impulse*this.m_JwD):this.m_impulse=0,this.m_bodyA.c_velocity.v.setVec2(s),this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v.setVec2(a),this.m_bodyB.c_velocity.w=l,this.m_bodyC.c_velocity.v.setVec2(h),this.m_bodyC.c_velocity.w=f,this.m_bodyD.c_velocity.v.setVec2(d),this.m_bodyD.c_velocity.w=p},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_bodyC.c_velocity.v,l=this.m_bodyC.c_velocity.w,c=this.m_bodyD.c_velocity.v,h=this.m_bodyD.c_velocity.w,f=v.dot(this.m_JvAC,i)-v.dot(this.m_JvAC,a)+v.dot(this.m_JvBD,r)-v.dot(this.m_JvBD,c);f+=this.m_JwA*s-this.m_JwC*l+(this.m_JwB*o-this.m_JwD*h);var u=-this.m_mass*f;this.m_impulse+=u,i.addMul(this.m_mA*u,this.m_JvAC),s+=this.m_iA*u*this.m_JwA,r.addMul(this.m_mB*u,this.m_JvBD),o+=this.m_iB*u*this.m_JwB,a.subMul(this.m_mC*u,this.m_JvAC),l-=this.m_iC*u*this.m_JwC,c.subMul(this.m_mD*u,this.m_JvBD),h-=this.m_iD*u*this.m_JwD,this.m_bodyA.c_velocity.v.setVec2(i),this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v.setVec2(r),this.m_bodyB.c_velocity.w=o,this.m_bodyC.c_velocity.v.setVec2(a),this.m_bodyC.c_velocity.w=l,this.m_bodyD.c_velocity.v.setVec2(c),this.m_bodyD.c_velocity.w=h},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=this.m_bodyC.c_position.c,l=this.m_bodyC.c_position.a,c=this.m_bodyD.c_position.c,h=this.m_bodyD.c_position.a,f=it.neo(s),u=it.neo(o),d=it.neo(l),p=it.neo(h),g=0,_,m,x,w,b,S,E,T,y=0;if(this.m_type1==es.TYPE)x=v.zero(),b=1,E=1,y+=this.m_iA+this.m_iC,_=s-l-this.m_referenceAngleA;else{var M=it.mulVec2(d,this.m_localAxisC),R=it.mulSub(d,this.m_localAnchorC,this.m_lcC),I=it.mulSub(f,this.m_localAnchorA,this.m_lcA);x=M,E=v.crossVec2Vec2(R,M),b=v.crossVec2Vec2(I,M),y+=this.m_mC+this.m_mA+this.m_iC*E*E+this.m_iA*b*b;var B=v.sub(this.m_localAnchorC,this.m_lcC),D=it.mulTVec2(d,v.add(I,v.sub(i,a)));_=v.dot(v.sub(D,B),this.m_localAxisC)}if(this.m_type2==es.TYPE)w=v.zero(),S=this.m_ratio,T=this.m_ratio,y+=this.m_ratio*this.m_ratio*(this.m_iB+this.m_iD),m=o-h-this.m_referenceAngleB;else{var M=it.mulVec2(p,this.m_localAxisD),L=it.mulSub(p,this.m_localAnchorD,this.m_lcD),U=it.mulSub(u,this.m_localAnchorB,this.m_lcB);w=v.mulNumVec2(this.m_ratio,M),T=this.m_ratio*v.crossVec2Vec2(L,M),S=this.m_ratio*v.crossVec2Vec2(U,M),y+=this.m_ratio*this.m_ratio*(this.m_mD+this.m_mB)+this.m_iD*T*T+this.m_iB*S*S;var H=v.sub(this.m_localAnchorD,this.m_lcD),X=it.mulTVec2(p,v.add(U,v.sub(r,c)));m=v.dot(X,this.m_localAxisD)-v.dot(H,this.m_localAxisD)}var K=_+this.m_ratio*m-this.m_constant,z=0;return y>0&&(z=-K/y),i.addMul(this.m_mA*z,x),s+=this.m_iA*z*b,r.addMul(this.m_mB*z,w),o+=this.m_iB*z*S,a.subMul(this.m_mC*z,x),l-=this.m_iC*z*E,c.subMul(this.m_mD*z,w),h-=this.m_iD*z*T,this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,this.m_bodyC.c_position.c.setVec2(a),this.m_bodyC.c_position.a=l,this.m_bodyD.c_position.c.setVec2(c),this.m_bodyD.c_position.a=h,g<bt.linearSlop},t.TYPE="gear-joint",t})(Yi),NS={maxForce:1,maxTorque:1,correctionFactor:.3},Eg=(function(n){$i(t,n);function t(e,i,s){var r=this;return r instanceof t?(e=Mn(e,NS),r=n.call(this,e,i,s)||this,i=r.m_bodyA,s=r.m_bodyB,r.m_type=t.TYPE,r.m_linearOffset=v.isValid(e.linearOffset)?v.clone(e.linearOffset):i.getLocalPoint(s.getPosition()),r.m_angularOffset=Number.isFinite(e.angularOffset)?e.angularOffset:s.getAngle()-i.getAngle(),r.m_linearImpulse=v.zero(),r.m_angularImpulse=0,r.m_maxForce=e.maxForce,r.m_maxTorque=e.maxTorque,r.m_correctionFactor=e.correctionFactor,r):new t(e,i,s)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,maxForce:this.m_maxForce,maxTorque:this.m_maxTorque,correctionFactor:this.m_correctionFactor,linearOffset:this.m_linearOffset,angularOffset:this.m_angularOffset}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.angularOffset)&&(this.m_angularOffset=e.angularOffset),Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.maxTorque)&&(this.m_maxTorque=e.maxTorque),Number.isFinite(e.correctionFactor)&&(this.m_correctionFactor=e.correctionFactor),v.isValid(e.linearOffset)&&this.m_linearOffset.set(e.linearOffset)},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setMaxTorque=function(e){this.m_maxTorque=e},t.prototype.getMaxTorque=function(){return this.m_maxTorque},t.prototype.setCorrectionFactor=function(e){this.m_correctionFactor=e},t.prototype.getCorrectionFactor=function(){return this.m_correctionFactor},t.prototype.setLinearOffset=function(e){(e.x!=this.m_linearOffset.x||e.y!=this.m_linearOffset.y)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_linearOffset.set(e))},t.prototype.getLinearOffset=function(){return this.m_linearOffset},t.prototype.setAngularOffset=function(e){e!=this.m_angularOffset&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_angularOffset=e)},t.prototype.getAngularOffset=function(){return this.m_angularOffset},t.prototype.getAnchorA=function(){return this.m_bodyA.getPosition()},t.prototype.getAnchorB=function(){return this.m_bodyB.getPosition()},t.prototype.getReactionForce=function(e){return v.mulNumVec2(e,this.m_linearImpulse)},t.prototype.getReactionTorque=function(e){return e*this.m_angularImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,f=it.neo(s),u=it.neo(l);this.m_rA=it.mulVec2(f,v.sub(this.m_linearOffset,this.m_localCenterA)),this.m_rB=it.mulVec2(u,v.neg(this.m_localCenterB));var d=this.m_invMassA,p=this.m_invMassB,g=this.m_invIA,_=this.m_invIB,m=new rs;if(m.ex.x=d+p+g*this.m_rA.y*this.m_rA.y+_*this.m_rB.y*this.m_rB.y,m.ex.y=-g*this.m_rA.x*this.m_rA.y-_*this.m_rB.x*this.m_rB.y,m.ey.x=m.ex.y,m.ey.y=d+p+g*this.m_rA.x*this.m_rA.x+_*this.m_rB.x*this.m_rB.x,this.m_linearMass=m.getInverse(),this.m_angularMass=g+_,this.m_angularMass>0&&(this.m_angularMass=1/this.m_angularMass),this.m_linearError=v.zero(),this.m_linearError.addCombine(1,a,1,this.m_rB),this.m_linearError.subCombine(1,i,1,this.m_rA),this.m_angularError=l-s-this.m_angularOffset,e.warmStarting){this.m_linearImpulse.mul(e.dtRatio),this.m_angularImpulse*=e.dtRatio;var x=v.neo(this.m_linearImpulse.x,this.m_linearImpulse.y);r.subMul(d,x),o-=g*(v.crossVec2Vec2(this.m_rA,x)+this.m_angularImpulse),c.addMul(p,x),h+=_*(v.crossVec2Vec2(this.m_rB,x)+this.m_angularImpulse)}else this.m_linearImpulse.setZero(),this.m_angularImpulse=0;this.m_bodyA.c_velocity.v=r,this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v=c,this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,f=e.dt,u=e.inv_dt;{var d=o-s+u*this.m_correctionFactor*this.m_angularError,p=-this.m_angularMass*d,g=this.m_angularImpulse,_=f*this.m_maxTorque;this.m_angularImpulse=Ti(this.m_angularImpulse+p,-_,_),p=this.m_angularImpulse-g,s-=c*p,o+=h*p}{var d=v.zero();d.addCombine(1,r,1,v.crossNumVec2(o,this.m_rB)),d.subCombine(1,i,1,v.crossNumVec2(s,this.m_rA)),d.addMul(u*this.m_correctionFactor,this.m_linearError);var p=v.neg(rs.mulVec2(this.m_linearMass,d)),g=v.clone(this.m_linearImpulse);this.m_linearImpulse.add(p);var _=f*this.m_maxForce;this.m_linearImpulse.clamp(_),p=v.sub(this.m_linearImpulse,g),i.subMul(a,p),s-=c*v.crossVec2Vec2(this.m_rA,p),r.addMul(l,p),o+=h*v.crossVec2Vec2(this.m_rB,p)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="motor-joint",t})(Yi),FS=Math.PI,US={maxForce:0,frequencyHz:5,dampingRatio:.7},Tg=(function(n){$i(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=Mn(e,US),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,v.isValid(r)?o.m_targetA=v.clone(r):v.isValid(e.target)?o.m_targetA=v.clone(e.target):o.m_targetA=v.zero(),o.m_localAnchorB=ss.mulTVec2(s.getTransform(),o.m_targetA),o.m_maxForce=e.maxForce,o.m_impulse=v.zero(),o.m_frequencyHz=e.frequencyHz,o.m_dampingRatio=e.dampingRatio,o.m_beta=0,o.m_gamma=0,o.m_rB=v.zero(),o.m_localCenterB=v.zero(),o.m_invMassB=0,o.m_invIB=0,o.m_mass=new rs,o.m_C=v.zero(),o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,target:this.m_targetA,maxForce:this.m_maxForce,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,_localAnchorB:this.m_localAnchorB}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i),e.target=v.clone(e.target);var r=new t(e);return e._localAnchorB&&(r.m_localAnchorB=e._localAnchorB),r},t.prototype._reset=function(e){Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.setTarget=function(e){v.areEqual(e,this.m_targetA)||(this.m_bodyB.setAwake(!0),this.m_targetA.set(e))},t.prototype.getTarget=function(){return this.m_targetA},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return v.clone(this.m_targetA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.mulNumVec2(e,this.m_impulse)},t.prototype.getReactionTorque=function(e){return e*0},t.prototype.shiftOrigin=function(e){this.m_targetA.sub(e)},t.prototype.initVelocityConstraints=function(e){this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyB.c_position,s=this.m_bodyB.c_velocity,r=i.c,o=i.a,a=s.v,l=s.w,c=it.neo(o),h=this.m_bodyB.getMass(),f=2*FS*this.m_frequencyHz,u=2*h*this.m_dampingRatio*f,d=h*(f*f),p=e.dt;this.m_gamma=p*(u+p*d),this.m_gamma!=0&&(this.m_gamma=1/this.m_gamma),this.m_beta=p*d*this.m_gamma,this.m_rB=it.mulVec2(c,v.sub(this.m_localAnchorB,this.m_localCenterB));var g=new rs;g.ex.x=this.m_invMassB+this.m_invIB*this.m_rB.y*this.m_rB.y+this.m_gamma,g.ex.y=-this.m_invIB*this.m_rB.x*this.m_rB.y,g.ey.x=g.ex.y,g.ey.y=this.m_invMassB+this.m_invIB*this.m_rB.x*this.m_rB.x+this.m_gamma,this.m_mass=g.getInverse(),this.m_C.setVec2(r),this.m_C.addCombine(1,this.m_rB,-1,this.m_targetA),this.m_C.mul(this.m_beta),l*=.98,e.warmStarting?(this.m_impulse.mul(e.dtRatio),a.addMul(this.m_invMassB,this.m_impulse),l+=this.m_invIB*v.crossVec2Vec2(this.m_rB,this.m_impulse)):this.m_impulse.setZero(),s.v.setVec2(a),s.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyB.c_velocity,s=v.clone(i.v),r=i.w,o=v.crossNumVec2(r,this.m_rB);o.add(s),o.addCombine(1,this.m_C,this.m_gamma,this.m_impulse),o.neg();var a=rs.mulVec2(this.m_mass,o),l=v.clone(this.m_impulse);this.m_impulse.add(a);var c=e.dt*this.m_maxForce;this.m_impulse.clamp(c),a=v.sub(this.m_impulse,l),s.addMul(this.m_invMassB,a),r+=this.m_invIB*v.crossVec2Vec2(this.m_rB,a),i.v.setVec2(s),i.w=r},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="mouse-joint",t})(Yi),OS=Math.abs,VS={collideConnected:!0},Cg=(function(n){$i(t,n);function t(e,i,s,r,o,a,l,c){var h=this;return h instanceof t?(e=Mn(e,VS),h=n.call(this,e,i,s)||this,i=h.m_bodyA,s=h.m_bodyB,h.m_type=t.TYPE,h.m_groundAnchorA=v.clone(r||e.groundAnchorA||v.neo(-1,1)),h.m_groundAnchorB=v.clone(o||e.groundAnchorB||v.neo(1,1)),h.m_localAnchorA=v.clone(a?i.getLocalPoint(a):e.localAnchorA||v.neo(-1,0)),h.m_localAnchorB=v.clone(l?s.getLocalPoint(l):e.localAnchorB||v.neo(1,0)),h.m_lengthA=Number.isFinite(e.lengthA)?e.lengthA:v.distance(a,r),h.m_lengthB=Number.isFinite(e.lengthB)?e.lengthB:v.distance(l,o),h.m_ratio=Number.isFinite(c)?c:e.ratio,h.m_constant=h.m_lengthA+h.m_ratio*h.m_lengthB,h.m_impulse=0,h):new t(e,i,s,r,o,a,l,c)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,groundAnchorA:this.m_groundAnchorA,groundAnchorB:this.m_groundAnchorB,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,lengthA:this.m_lengthA,lengthB:this.m_lengthB,ratio:this.m_ratio}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){v.isValid(e.groundAnchorA)&&this.m_groundAnchorA.set(e.groundAnchorA),v.isValid(e.groundAnchorB)&&this.m_groundAnchorB.set(e.groundAnchorB),v.isValid(e.localAnchorA)?this.m_localAnchorA.set(e.localAnchorA):v.isValid(e.anchorA)&&this.m_localAnchorA.set(this.m_bodyA.getLocalPoint(e.anchorA)),v.isValid(e.localAnchorB)?this.m_localAnchorB.set(e.localAnchorB):v.isValid(e.anchorB)&&this.m_localAnchorB.set(this.m_bodyB.getLocalPoint(e.anchorB)),Number.isFinite(e.lengthA)&&(this.m_lengthA=e.lengthA),Number.isFinite(e.lengthB)&&(this.m_lengthB=e.lengthB),Number.isFinite(e.ratio)&&(this.m_ratio=e.ratio)},t.prototype.getGroundAnchorA=function(){return this.m_groundAnchorA},t.prototype.getGroundAnchorB=function(){return this.m_groundAnchorB},t.prototype.getLengthA=function(){return this.m_lengthA},t.prototype.getLengthB=function(){return this.m_lengthB},t.prototype.getRatio=function(){return this.m_ratio},t.prototype.getCurrentLengthA=function(){var e=this.m_bodyA.getWorldPoint(this.m_localAnchorA),i=this.m_groundAnchorA;return v.distance(e,i)},t.prototype.getCurrentLengthB=function(){var e=this.m_bodyB.getWorldPoint(this.m_localAnchorB),i=this.m_groundAnchorB;return v.distance(e,i)},t.prototype.shiftOrigin=function(e){this.m_groundAnchorA.sub(e),this.m_groundAnchorB.sub(e)},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.mulNumVec2(this.m_impulse,this.m_uB).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,f=it.neo(s),u=it.neo(l);this.m_rA=it.mulVec2(f,v.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=it.mulVec2(u,v.sub(this.m_localAnchorB,this.m_localCenterB)),this.m_uA=v.sub(v.add(i,this.m_rA),this.m_groundAnchorA),this.m_uB=v.sub(v.add(a,this.m_rB),this.m_groundAnchorB);var d=this.m_uA.length(),p=this.m_uB.length();d>10*bt.linearSlop?this.m_uA.mul(1/d):this.m_uA.setZero(),p>10*bt.linearSlop?this.m_uB.mul(1/p):this.m_uB.setZero();var g=v.crossVec2Vec2(this.m_rA,this.m_uA),_=v.crossVec2Vec2(this.m_rB,this.m_uB),m=this.m_invMassA+this.m_invIA*g*g,x=this.m_invMassB+this.m_invIB*_*_;if(this.m_mass=m+this.m_ratio*this.m_ratio*x,this.m_mass>0&&(this.m_mass=1/this.m_mass),e.warmStarting){this.m_impulse*=e.dtRatio;var w=v.mulNumVec2(-this.m_impulse,this.m_uA),b=v.mulNumVec2(-this.m_ratio*this.m_impulse,this.m_uB);r.addMul(this.m_invMassA,w),o+=this.m_invIA*v.crossVec2Vec2(this.m_rA,w),c.addMul(this.m_invMassB,b),h+=this.m_invIB*v.crossVec2Vec2(this.m_rB,b)}else this.m_impulse=0;this.m_bodyA.c_velocity.v=r,this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v=c,this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=v.add(i,v.crossNumVec2(s,this.m_rA)),l=v.add(r,v.crossNumVec2(o,this.m_rB)),c=-v.dot(this.m_uA,a)-this.m_ratio*v.dot(this.m_uB,l),h=-this.m_mass*c;this.m_impulse+=h;var f=v.mulNumVec2(-h,this.m_uA),u=v.mulNumVec2(-this.m_ratio*h,this.m_uB);i.addMul(this.m_invMassA,f),s+=this.m_invIA*v.crossVec2Vec2(this.m_rA,f),r.addMul(this.m_invMassB,u),o+=this.m_invIB*v.crossVec2Vec2(this.m_rB,u),this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=it.neo(s),l=it.neo(o),c=it.mulVec2(a,v.sub(this.m_localAnchorA,this.m_localCenterA)),h=it.mulVec2(l,v.sub(this.m_localAnchorB,this.m_localCenterB)),f=v.sub(v.add(i,this.m_rA),this.m_groundAnchorA),u=v.sub(v.add(r,this.m_rB),this.m_groundAnchorB),d=f.length(),p=u.length();d>10*bt.linearSlop?f.mul(1/d):f.setZero(),p>10*bt.linearSlop?u.mul(1/p):u.setZero();var g=v.crossVec2Vec2(c,f),_=v.crossVec2Vec2(h,u),m=this.m_invMassA+this.m_invIA*g*g,x=this.m_invMassB+this.m_invIB*_*_,w=m+this.m_ratio*this.m_ratio*x;w>0&&(w=1/w);var b=this.m_constant-d-this.m_ratio*p,S=OS(b),E=-w*b,T=v.mulNumVec2(-E,f),y=v.mulNumVec2(-this.m_ratio*E,u);return i.addMul(this.m_invMassA,T),s+=this.m_invIA*v.crossVec2Vec2(c,T),r.addMul(this.m_invMassB,y),o+=this.m_invIB*v.crossVec2Vec2(h,y),this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,S<bt.linearSlop},t.TYPE="pulley-joint",t})(Yi),zS=Math.min,lc;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(lc||(lc={}));var kS={maxLength:0},Rg=(function(n){$i(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=Mn(e,kS),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=v.clone(r?i.getLocalPoint(r):e.localAnchorA||v.neo(-1,0)),o.m_localAnchorB=v.clone(r?s.getLocalPoint(r):e.localAnchorB||v.neo(1,0)),o.m_maxLength=e.maxLength,o.m_mass=0,o.m_impulse=0,o.m_length=0,o.m_state=lc.inactiveLimit,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,maxLength:this.m_maxLength}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.maxLength)&&(this.m_maxLength=e.maxLength)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setMaxLength=function(e){this.m_maxLength=e},t.prototype.getMaxLength=function(){return this.m_maxLength},t.prototype.getLimitState=function(){return this.m_state},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.mulNumVec2(this.m_impulse,this.m_u).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,f=it.neo(s),u=it.neo(l);this.m_rA=it.mulSub(f,this.m_localAnchorA,this.m_localCenterA),this.m_rB=it.mulSub(u,this.m_localAnchorB,this.m_localCenterB),this.m_u=v.zero(),this.m_u.addCombine(1,a,1,this.m_rB),this.m_u.subCombine(1,i,1,this.m_rA),this.m_length=this.m_u.length();var d=this.m_length-this.m_maxLength;if(d>0?this.m_state=lc.atUpperLimit:this.m_state=lc.inactiveLimit,this.m_length>bt.linearSlop)this.m_u.mul(1/this.m_length);else{this.m_u.setZero(),this.m_mass=0,this.m_impulse=0;return}var p=v.crossVec2Vec2(this.m_rA,this.m_u),g=v.crossVec2Vec2(this.m_rB,this.m_u),_=this.m_invMassA+this.m_invIA*p*p+this.m_invMassB+this.m_invIB*g*g;if(this.m_mass=_!=0?1/_:0,e.warmStarting){this.m_impulse*=e.dtRatio;var m=v.mulNumVec2(this.m_impulse,this.m_u);r.subMul(this.m_invMassA,m),o-=this.m_invIA*v.crossVec2Vec2(this.m_rA,m),c.addMul(this.m_invMassB,m),h+=this.m_invIB*v.crossVec2Vec2(this.m_rB,m)}else this.m_impulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=v.addCrossNumVec2(i,s,this.m_rA),l=v.addCrossNumVec2(r,o,this.m_rB),c=this.m_length-this.m_maxLength,h=v.dot(this.m_u,v.sub(l,a));c<0&&(h+=e.inv_dt*c);var f=-this.m_mass*h,u=this.m_impulse;this.m_impulse=zS(0,this.m_impulse+f),f=this.m_impulse-u;var d=v.mulNumVec2(f,this.m_u);i.subMul(this.m_invMassA,d),s-=this.m_invIA*v.crossVec2Vec2(this.m_rA,d),r.addMul(this.m_invMassB,d),o+=this.m_invIB*v.crossVec2Vec2(this.m_rB,d),this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=it.neo(s),l=it.neo(o),c=it.mulSub(a,this.m_localAnchorA,this.m_localCenterA),h=it.mulSub(l,this.m_localAnchorB,this.m_localCenterB),f=v.zero();f.addCombine(1,r,1,h),f.subCombine(1,i,1,c);var u=f.normalize(),d=u-this.m_maxLength;d=Ti(d,0,bt.maxLinearCorrection);var p=-this.m_mass*d,g=v.mulNumVec2(p,f);return i.subMul(this.m_invMassA,g),s-=this.m_invIA*v.crossVec2Vec2(c,g),r.addMul(this.m_invMassB,g),o+=this.m_invIB*v.crossVec2Vec2(h,g),this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,u-this.m_maxLength<bt.linearSlop},t.TYPE="rope-joint",t})(Yi),HS=Math.abs,GS=Math.PI,WS={frequencyHz:0,dampingRatio:0},Ig=(function(n){$i(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=Mn(e,WS),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=v.clone(r?i.getLocalPoint(r):e.localAnchorA||v.zero()),o.m_localAnchorB=v.clone(r?s.getLocalPoint(r):e.localAnchorB||v.zero()),o.m_referenceAngle=Number.isFinite(e.referenceAngle)?e.referenceAngle:s.getAngle()-i.getAngle(),o.m_frequencyHz=e.frequencyHz,o.m_dampingRatio=e.dampingRatio,o.m_impulse=new ye,o.m_bias=0,o.m_gamma=0,o.m_mass=new Er,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.neo(this.m_impulse.x,this.m_impulse.y).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.z},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=it.neo(i),h=it.neo(o);this.m_rA=it.mulVec2(c,v.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=it.mulVec2(h,v.sub(this.m_localAnchorB,this.m_localCenterB));var f=this.m_invMassA,u=this.m_invMassB,d=this.m_invIA,p=this.m_invIB,g=new Er;if(g.ex.x=f+u+this.m_rA.y*this.m_rA.y*d+this.m_rB.y*this.m_rB.y*p,g.ey.x=-this.m_rA.y*this.m_rA.x*d-this.m_rB.y*this.m_rB.x*p,g.ez.x=-this.m_rA.y*d-this.m_rB.y*p,g.ex.y=g.ey.x,g.ey.y=f+u+this.m_rA.x*this.m_rA.x*d+this.m_rB.x*this.m_rB.x*p,g.ez.y=this.m_rA.x*d+this.m_rB.x*p,g.ex.z=g.ez.x,g.ey.z=g.ez.y,g.ez.z=d+p,this.m_frequencyHz>0){g.getInverse22(this.m_mass);var _=d+p,m=_>0?1/_:0,x=o-i-this.m_referenceAngle,w=2*GS*this.m_frequencyHz,b=2*m*this.m_dampingRatio*w,S=m*w*w,E=e.dt;this.m_gamma=E*(b+E*S),this.m_gamma=this.m_gamma!=0?1/this.m_gamma:0,this.m_bias=x*E*S*this.m_gamma,_+=this.m_gamma,this.m_mass.ez.z=_!=0?1/_:0}else g.ez.z==0?(g.getInverse22(this.m_mass),this.m_gamma=0,this.m_bias=0):(g.getSymInverse33(this.m_mass),this.m_gamma=0,this.m_bias=0);if(e.warmStarting){this.m_impulse.mul(e.dtRatio);var T=v.neo(this.m_impulse.x,this.m_impulse.y);s.subMul(f,T),r-=d*(v.crossVec2Vec2(this.m_rA,T)+this.m_impulse.z),a.addMul(u,T),l+=p*(v.crossVec2Vec2(this.m_rB,T)+this.m_impulse.z)}else this.m_impulse.setZero();this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB;if(this.m_frequencyHz>0){var f=o-s,u=-this.m_mass.ez.z*(f+this.m_bias+this.m_gamma*this.m_impulse.z);this.m_impulse.z+=u,s-=c*u,o+=h*u;var d=v.zero();d.addCombine(1,r,1,v.crossNumVec2(o,this.m_rB)),d.subCombine(1,i,1,v.crossNumVec2(s,this.m_rA));var p=v.neg(Er.mulVec2(this.m_mass,d));this.m_impulse.x+=p.x,this.m_impulse.y+=p.y;var g=v.clone(p);i.subMul(a,g),s-=c*v.crossVec2Vec2(this.m_rA,g),r.addMul(l,g),o+=h*v.crossVec2Vec2(this.m_rB,g)}else{var d=v.zero();d.addCombine(1,r,1,v.crossNumVec2(o,this.m_rB)),d.subCombine(1,i,1,v.crossNumVec2(s,this.m_rA));var f=o-s,_=new ye(d.x,d.y,f),m=ye.neg(Er.mulVec3(this.m_mass,_));this.m_impulse.add(m);var g=v.neo(m.x,m.y);i.subMul(a,g),s-=c*(v.crossVec2Vec2(this.m_rA,g)+m.z),r.addMul(l,g),o+=h*(v.crossVec2Vec2(this.m_rB,g)+m.z)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=it.neo(s),l=it.neo(o),c=this.m_invMassA,h=this.m_invMassB,f=this.m_invIA,u=this.m_invIB,d=it.mulVec2(a,v.sub(this.m_localAnchorA,this.m_localCenterA)),p=it.mulVec2(l,v.sub(this.m_localAnchorB,this.m_localCenterB)),g,_,m=new Er;if(m.ex.x=c+h+d.y*d.y*f+p.y*p.y*u,m.ey.x=-d.y*d.x*f-p.y*p.x*u,m.ez.x=-d.y*f-p.y*u,m.ex.y=m.ey.x,m.ey.y=c+h+d.x*d.x*f+p.x*p.x*u,m.ez.y=d.x*f+p.x*u,m.ex.z=m.ez.x,m.ey.z=m.ez.y,m.ez.z=f+u,this.m_frequencyHz>0){var x=v.zero();x.addCombine(1,r,1,p),x.subCombine(1,i,1,d),g=x.length(),_=0;var w=v.neg(m.solve22(x));i.subMul(c,w),s-=f*v.crossVec2Vec2(d,w),r.addMul(h,w),o+=u*v.crossVec2Vec2(p,w)}else{var x=v.zero();x.addCombine(1,r,1,p),x.subCombine(1,i,1,d);var b=o-s-this.m_referenceAngle;g=x.length(),_=HS(b);var S=new ye(x.x,x.y,b),E=new ye;if(m.ez.z>0)E=ye.neg(m.solve33(S));else{var T=v.neg(m.solve22(x));E.set(T.x,T.y,0)}var w=v.neo(E.x,E.y);i.subMul(c,w),s-=f*(v.crossVec2Vec2(d,w)+E.z),r.addMul(h,w),o+=u*(v.crossVec2Vec2(p,w)+E.z)}return this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,g<=bt.linearSlop&&_<=bt.angularSlop},t.TYPE="weld-joint",t})(Yi),XS=Math.abs,qS=Math.PI,YS={enableMotor:!1,maxMotorTorque:0,motorSpeed:0,frequencyHz:2,dampingRatio:.7},Bg=(function(n){$i(t,n);function t(e,i,s,r,o){var a=this;return a instanceof t?(e=Mn(e,YS),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_ax=v.zero(),a.m_ay=v.zero(),a.m_type=t.TYPE,a.m_localAnchorA=v.clone(r?i.getLocalPoint(r):e.localAnchorA||v.zero()),a.m_localAnchorB=v.clone(r?s.getLocalPoint(r):e.localAnchorB||v.zero()),v.isValid(o)?a.m_localXAxisA=i.getLocalVector(o):v.isValid(e.localAxisA)?a.m_localXAxisA=v.clone(e.localAxisA):v.isValid(e.localAxis)?a.m_localXAxisA=v.clone(e.localAxis):a.m_localXAxisA=v.neo(1,0),a.m_localYAxisA=v.crossNumVec2(1,a.m_localXAxisA),a.m_mass=0,a.m_impulse=0,a.m_motorMass=0,a.m_motorImpulse=0,a.m_springMass=0,a.m_springImpulse=0,a.m_maxMotorTorque=e.maxMotorTorque,a.m_motorSpeed=e.motorSpeed,a.m_enableMotor=e.enableMotor,a.m_frequencyHz=e.frequencyHz,a.m_dampingRatio=e.dampingRatio,a.m_bias=0,a.m_gamma=0,a):new t(e,i,s,r,o)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,enableMotor:this.m_enableMotor,maxMotorTorque:this.m_maxMotorTorque,motorSpeed:this.m_motorSpeed,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,localAxisA:this.m_localXAxisA}},t._deserialize=function(e,i,s){e=Ji({},e),e.bodyA=s(Ae,e.bodyA,i),e.bodyB=s(Ae,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.localAxisA&&(this.m_localXAxisA.setVec2(e.localAxisA),this.m_localYAxisA.setVec2(v.crossNumVec2(1,e.localAxisA))),e.enableMotor!==void 0&&(this.m_enableMotor=e.enableMotor),Number.isFinite(e.maxMotorTorque)&&(this.m_maxMotorTorque=e.maxMotorTorque),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getLocalAxisA=function(){return this.m_localXAxisA},t.prototype.getJointTranslation=function(){var e=this.m_bodyA,i=this.m_bodyB,s=e.getWorldPoint(this.m_localAnchorA),r=i.getWorldPoint(this.m_localAnchorB),o=v.sub(r,s),a=e.getWorldVector(this.m_localXAxisA),l=v.dot(o,a);return l},t.prototype.getJointSpeed=function(){var e=this.m_bodyA.m_angularVelocity,i=this.m_bodyB.m_angularVelocity;return i-e},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.setMaxMotorTorque=function(e){e!=this.m_maxMotorTorque&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorTorque=e)},t.prototype.getMaxMotorTorque=function(){return this.m_maxMotorTorque},t.prototype.getMotorTorque=function(e){return e*this.m_motorImpulse},t.prototype.setSpringFrequencyHz=function(e){this.m_frequencyHz=e},t.prototype.getSpringFrequencyHz=function(){return this.m_frequencyHz},t.prototype.setSpringDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getSpringDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return v.combine(this.m_impulse,this.m_ay,this.m_springImpulse,this.m_ax).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_motorImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_invMassA,s=this.m_invMassB,r=this.m_invIA,o=this.m_invIB,a=this.m_bodyA.c_position.c,l=this.m_bodyA.c_position.a,c=this.m_bodyA.c_velocity.v,h=this.m_bodyA.c_velocity.w,f=this.m_bodyB.c_position.c,u=this.m_bodyB.c_position.a,d=this.m_bodyB.c_velocity.v,p=this.m_bodyB.c_velocity.w,g=it.neo(l),_=it.neo(u),m=it.mulVec2(g,v.sub(this.m_localAnchorA,this.m_localCenterA)),x=it.mulVec2(_,v.sub(this.m_localAnchorB,this.m_localCenterB)),w=v.zero();if(w.addCombine(1,f,1,x),w.subCombine(1,a,1,m),this.m_ay=it.mulVec2(g,this.m_localYAxisA),this.m_sAy=v.crossVec2Vec2(v.add(w,m),this.m_ay),this.m_sBy=v.crossVec2Vec2(x,this.m_ay),this.m_mass=i+s+r*this.m_sAy*this.m_sAy+o*this.m_sBy*this.m_sBy,this.m_mass>0&&(this.m_mass=1/this.m_mass),this.m_springMass=0,this.m_bias=0,this.m_gamma=0,this.m_frequencyHz>0){this.m_ax=it.mulVec2(g,this.m_localXAxisA),this.m_sAx=v.crossVec2Vec2(v.add(w,m),this.m_ax),this.m_sBx=v.crossVec2Vec2(x,this.m_ax);var b=i+s+r*this.m_sAx*this.m_sAx+o*this.m_sBx*this.m_sBx;if(b>0){this.m_springMass=1/b;var S=v.dot(w,this.m_ax),E=2*qS*this.m_frequencyHz,T=2*this.m_springMass*this.m_dampingRatio*E,y=this.m_springMass*E*E,M=e.dt;this.m_gamma=M*(T+M*y),this.m_gamma>0&&(this.m_gamma=1/this.m_gamma),this.m_bias=S*M*y*this.m_gamma,this.m_springMass=b+this.m_gamma,this.m_springMass>0&&(this.m_springMass=1/this.m_springMass)}}else this.m_springImpulse=0;if(this.m_enableMotor?(this.m_motorMass=r+o,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass)):(this.m_motorMass=0,this.m_motorImpulse=0),e.warmStarting){this.m_impulse*=e.dtRatio,this.m_springImpulse*=e.dtRatio,this.m_motorImpulse*=e.dtRatio;var R=v.combine(this.m_impulse,this.m_ay,this.m_springImpulse,this.m_ax),I=this.m_impulse*this.m_sAy+this.m_springImpulse*this.m_sAx+this.m_motorImpulse,B=this.m_impulse*this.m_sBy+this.m_springImpulse*this.m_sBx+this.m_motorImpulse;c.subMul(this.m_invMassA,R),h-=this.m_invIA*I,d.addMul(this.m_invMassB,R),p+=this.m_invIB*B}else this.m_impulse=0,this.m_springImpulse=0,this.m_motorImpulse=0;this.m_bodyA.c_velocity.v.setVec2(c),this.m_bodyA.c_velocity.w=h,this.m_bodyB.c_velocity.v.setVec2(d),this.m_bodyB.c_velocity.w=p},t.prototype.solveVelocityConstraints=function(e){var i=this.m_invMassA,s=this.m_invMassB,r=this.m_invIA,o=this.m_invIB,a=this.m_bodyA.c_velocity.v,l=this.m_bodyA.c_velocity.w,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w;{var f=v.dot(this.m_ax,c)-v.dot(this.m_ax,a)+this.m_sBx*h-this.m_sAx*l,u=-this.m_springMass*(f+this.m_bias+this.m_gamma*this.m_springImpulse);this.m_springImpulse+=u;var d=v.mulNumVec2(u,this.m_ax),p=u*this.m_sAx,g=u*this.m_sBx;a.subMul(i,d),l-=r*p,c.addMul(s,d),h+=o*g}{var f=h-l-this.m_motorSpeed,u=-this.m_motorMass*f,_=this.m_motorImpulse,m=e.dt*this.m_maxMotorTorque;this.m_motorImpulse=Ti(this.m_motorImpulse+u,-m,m),u=this.m_motorImpulse-_,l-=r*u,h+=o*u}{var f=v.dot(this.m_ay,c)-v.dot(this.m_ay,a)+this.m_sBy*h-this.m_sAy*l,u=-this.m_mass*f;this.m_impulse+=u;var d=v.mulNumVec2(u,this.m_ay),p=u*this.m_sAy,g=u*this.m_sBy;a.subMul(i,d),l-=r*p,c.addMul(s,d),h+=o*g}this.m_bodyA.c_velocity.v.setVec2(a),this.m_bodyA.c_velocity.w=l,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=it.neo(s),l=it.neo(o),c=it.mulVec2(a,v.sub(this.m_localAnchorA,this.m_localCenterA)),h=it.mulVec2(l,v.sub(this.m_localAnchorB,this.m_localCenterB)),f=v.zero();f.addCombine(1,r,1,h),f.subCombine(1,i,1,c);var u=it.mulVec2(a,this.m_localYAxisA),d=v.crossVec2Vec2(v.add(f,c),u),p=v.crossVec2Vec2(h,u),g=v.dot(f,u),_=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_sAy*this.m_sAy+this.m_invIB*this.m_sBy*this.m_sBy,m=_!=0?-g/_:0,x=v.mulNumVec2(m,u),w=m*d,b=m*p;return i.subMul(this.m_invMassA,x),s-=this.m_invIA*w,r.addMul(this.m_invMassB,x),o+=this.m_invIB*b,this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,XS(g)<=bt.linearSlop},t.TYPE="wheel-joint",t})(Yi),hi,JS=0,Pg={World:za,Body:Ae,Joint:Yi,Fixture:hf,Shape:Mo},Lg={Vec2:v,Vec3:ye,World:za,Body:Ae,Joint:Yi,Fixture:hf,Shape:Mo},$S=(hi={},hi[Ae.STATIC]=Ae,hi[Ae.DYNAMIC]=Ae,hi[Ae.KINEMATIC]=Ae,hi[Js.TYPE]=Js,hi[$s.TYPE]=$s,hi[Tr.TYPE]=Tr,hi[Vi.TYPE]=Vi,hi[uf.TYPE]=uf,hi[bg.TYPE]=bg,hi[wg.TYPE]=wg,hi[Eg.TYPE]=Eg,hi[Tg.TYPE]=Tg,hi[Sg.TYPE]=Sg,hi[Cg.TYPE]=Cg,hi[es.TYPE]=es,hi[Rg.TYPE]=Rg,hi[Ig.TYPE]=Ig,hi[Bg.TYPE]=Bg,hi),ZS={rootClass:za,preSerialize:function(n){return n},postSerialize:function(n,t){return n},preDeserialize:function(n){return n},postDeserialize:function(n,t){return n}},Zp=(function(){function n(t){var e=this;this.toJson=function(i){var s=e.options.preSerialize,r=e.options.postSerialize,o=[],a=[i],l={};function c(p,g){if(p.__sid=p.__sid||++JS,!l[p.__sid]){a.push(p);var _=o.length+a.length,m={refIndex:_,refType:g};l[p.__sid]=m}return l[p.__sid]}function h(p){p=s(p);var g=p._serialize();return g=r(g,p),g}function f(p,g){if(g===void 0&&(g=!1),typeof p!="object"||p===null)return p;if(typeof p._serialize=="function"){if(!g){for(var _ in Pg)if(p instanceof Pg[_])return c(p,_)}p=h(p)}if(Array.isArray(p)){for(var m=[],x=0;x<p.length;x++)m[x]=f(p[x]);p=m}else{var m={};for(var x in p)p.hasOwnProperty(x)&&(m[x]=f(p[x]));p=m}return p}for(;a.length;){var u=a.shift(),d=f(u,!0);o.push(d)}return o},this.fromJson=function(i){var s=e.options.preDeserialize,r=e.options.postDeserialize,o=e.options.rootClass,a={};function l(f,u,d){(!f||!f._deserialize)&&(f=$S[u.type]);var p=f&&f._deserialize;if(p){u=s(u);var g=f._deserialize,_=g(u,d,c);return _=r(_,u),_}}function c(f,u,d){var p=u.refIndex&&u.refType;if(!p)return l(f,u,d);var g=u;Lg[g.refType]&&(f=Lg[g.refType]);var _=g.refIndex;if(!a[_]){var m=i[_],x=l(f,m,d);a[_]=x}return a[_]}var h=l(o,i[0],null);return h},this.options=Ji(Ji({},ZS),t)}return n})(),ry=new Zp({rootClass:za});Zp.fromJson=ry.fromJson;Zp.toJson=ry.toJson;var JC=(function(){function n(){}return n.mount=function(t){throw new Error("Not implemented")},n.start=function(t){var e=n.mount();return e.start(t),e},n})();var Cr=(function(n){$i(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(o=n.call(this)||this,o._setAsBox(e,i,s,r),o):new t(e,i,s,r)}return t.TYPE="polygon",t})($s);ws.addType(Vi.TYPE,Vi.TYPE,jS);function jS(n,t,e,i,s,r,o){KS(n,e.getShape(),t,r.getShape(),s)}var Dg=j(0,0),Ng=j(0,0),KS=function(n,t,e,i,s){n.pointCount=0,qt(Dg,e,t.m_p),qt(Ng,s,i.m_p);var r=yo(Ng,Dg),o=t.m_radius,a=i.m_radius,l=o+a;r>l*l||(n.type=Ze.e_circles,q(n.localPoint,t.m_p),Ut(n.localNormal),n.pointCount=1,q(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,pe.e_vertex,0,pe.e_vertex))};ws.addType(Tr.TYPE,Vi.TYPE,QS);ws.addType(Js.TYPE,Vi.TYPE,tw);function QS(n,t,e,i,s,r,o){var a=e.getShape(),l=r.getShape();oy(n,a,t,l,s)}function tw(n,t,e,i,s,r,o){var a=e.getShape(),l=new Tr;a.getChildEdge(l,i);var c=l,h=r.getShape();oy(n,c,t,h,s)}var co=j(0,0),Fp=j(0,0),Up=j(0,0),qs=j(0,0),ho=j(0,0),La=j(0,0),oy=function(n,t,e,i,s){n.pointCount=0,Jg(qs,s,e,i.m_p);var r=t.m_vertex1,o=t.m_vertex2;Yt(co,o,r);var a=lt(co,o)-lt(co,qs),l=lt(co,qs)-lt(co,r),c=t.m_radius+i.m_radius;if(l<=0){q(ho,r);var h=yo(qs,r);if(h>c*c)return;if(t.m_hasVertex0){var f=t.m_vertex0,u=r;Yt(Fp,u,f);var d=lt(Fp,u)-lt(Fp,qs);if(d>0)return}n.type=Ze.e_circles,Ut(n.localNormal),q(n.localPoint,ho),n.pointCount=1,q(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,pe.e_vertex,0,pe.e_vertex);return}if(a<=0){q(ho,o);var p=yo(qs,ho);if(p>c*c)return;if(t.m_hasVertex3){var g=t.m_vertex3,_=o;Yt(Up,g,_);var m=lt(Up,qs)-lt(Up,_);if(m>0)return}n.type=Ze.e_circles,Ut(n.localNormal),q(n.localPoint,ho),n.pointCount=1,q(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(1,pe.e_vertex,0,pe.e_vertex);return}var x=go(co);He(ho,a/x,r,l/x,o);var w=yo(qs,ho);w>c*c||(vn(La,1,co),lt(La,qs)-lt(La,r)<0&&cc(La),ns(La),n.type=Ze.e_faceA,q(n.localNormal,La),q(n.localPoint,r),n.pointCount=1,q(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,pe.e_face,0,pe.e_vertex))},nf=[new bn,new bn],sf=[new bn,new bn],uo=[new bn,new bn],rf=j(0,0),Fg=j(0,0),Op=j(0,0),Vp=bo(0,0,0),fo=j(0,0),Da=j(0,0),of=j(0,0),Ug=j(0,0),Og=j(0,0),Ar=j(0,0),zp=j(0,0),Vg=j(0,0);ws.addType($s.TYPE,$s.TYPE,ew);function ew(n,t,e,i,s,r,o){nw(n,e.getShape(),t,r.getShape(),s)}function zg(n,t,e,i,s){var r=n.m_count,o=e.m_count,a=n.m_normals,l=n.m_vertices,c=e.m_vertices;$g(Vp,i,t);for(var h=0,f=-1/0,u=0;u<r;++u){On(Op,Vp.q,a[u]),qt(Fg,Vp,l[u]);for(var d=1/0,p=0;p<o;++p){var g=lt(Op,c[p])-lt(Op,Fg);g<d&&(d=g)}d>f&&(f=d,h=u)}s.maxSeparation=f,s.bestIndex=h}function iw(n,t,e,i,s,r){var o=t.m_normals,a=s.m_count,l=s.m_vertices,c=s.m_normals;nS(Vg,r.q,e.q,o[i]);for(var h=0,f=1/0,u=0;u<a;++u){var d=lt(Vg,c[u]);d<f&&(f=d,h=u)}var p=h,g=p+1<a?p+1:0;qt(n[0].v,r,l[p]),n[0].id.setFeatures(i,pe.e_face,p,pe.e_vertex),qt(n[1].v,r,l[g]),n[1].id.setFeatures(i,pe.e_face,g,pe.e_vertex)}var Na={maxSeparation:0,bestIndex:0},nw=function(n,t,e,i,s){n.pointCount=0;var r=t.m_radius+i.m_radius;zg(t,e,i,s,Na);var o=Na.bestIndex,a=Na.maxSeparation;if(!(a>r)){zg(i,s,t,e,Na);var l=Na.bestIndex,c=Na.maxSeparation;if(!(c>r)){var h,f,u,d,p,g,_=.1*bt.linearSlop;c>a+_?(h=i,f=t,u=s,d=e,p=l,n.type=Ze.e_faceB,g=!0):(h=t,f=i,u=e,d=s,p=o,n.type=Ze.e_faceA,g=!1),nf[0].recycle(),nf[1].recycle(),iw(nf,h,u,p,f,d);var m=h.m_count,x=h.m_vertices,w=p,b=p+1<m?p+1:0;q(fo,x[w]),q(Da,x[b]),Yt(of,Da,fo),ns(of),_o(Ug,of,1),He(Og,.5,fo,.5,Da),On(Ar,u.q,of),_o(zp,Ar,1),qt(fo,u,fo),qt(Da,u,Da);var S=lt(zp,fo),E=-lt(Ar,fo)+r,T=lt(Ar,Da)+r;sf[0].recycle(),sf[1].recycle(),uo[0].recycle(),uo[1].recycle(),Ei(rf,-Ar.x,-Ar.y);var y=hc(sf,nf,rf,E,w);if(!(y<2)){Ei(rf,Ar.x,Ar.y);var M=hc(uo,sf,rf,T,b);if(!(M<2)){q(n.localNormal,Ug),q(n.localPoint,Og);for(var R=0,I=0;I<uo.length;++I){var B=lt(zp,uo[I].v)-S;if(B<=r){var D=n.points[R];Wp(D.localPoint,d,uo[I].v),D.id.set(uo[I].id),g&&D.id.swapFeatures(),++R}}n.pointCount=R}}}}};ws.addType($s.TYPE,Vi.TYPE,sw);function sw(n,t,e,i,s,r,o){rw(n,e.getShape(),t,r.getShape(),s)}var Qn=j(0,0),kp=j(0,0),rw=function(n,t,e,i,s){n.pointCount=0,Jg(Qn,s,e,i.m_p);for(var r=0,o=-1/0,a=t.m_radius+i.m_radius,l=t.m_count,c=t.m_vertices,h=t.m_normals,f=0;f<l;++f){var u=lt(h[f],Qn)-lt(h[f],c[f]);if(u>a)return;u>o&&(o=u,r=f)}var d=r,p=d+1<l?d+1:0,g=c[d],_=c[p];if(o<tn){n.pointCount=1,n.type=Ze.e_faceA,q(n.localNormal,h[r]),He(n.localPoint,.5,g,.5,_),q(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,pe.e_vertex,0,pe.e_vertex);return}var m=lt(Qn,_)-lt(Qn,g)-lt(g,_)+lt(g,g),x=lt(Qn,g)-lt(Qn,_)-lt(_,g)+lt(_,_);if(m<=0){if(yo(Qn,g)>a*a)return;n.pointCount=1,n.type=Ze.e_faceA,Yt(n.localNormal,Qn,g),ns(n.localNormal),q(n.localPoint,g),q(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,pe.e_vertex,0,pe.e_vertex)}else if(x<=0){if(yo(Qn,_)>a*a)return;n.pointCount=1,n.type=Ze.e_faceA,Yt(n.localNormal,Qn,_),ns(n.localNormal),q(n.localPoint,_),q(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,pe.e_vertex,0,pe.e_vertex)}else{He(kp,.5,g,.5,_);var w=lt(Qn,h[d])-lt(kp,h[d]);if(w>a)return;n.pointCount=1,n.type=Ze.e_faceA,q(n.localNormal,h[d]),q(n.localPoint,kp),q(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,pe.e_vertex,0,pe.e_vertex)}},ow=Math.min;ws.addType(Tr.TYPE,$s.TYPE,aw);ws.addType(Js.TYPE,$s.TYPE,lw);function aw(n,t,e,i,s,r,o){ly(n,e.getShape(),t,r.getShape(),s)}var kg=new Tr;function lw(n,t,e,i,s,r,o){var a=e.getShape();a.getChildEdge(kg,i),ly(n,kg,t,r.getShape(),s)}var Fn;(function(n){n[n.e_unknown=-1]="e_unknown",n[n.e_edgeA=1]="e_edgeA",n[n.e_edgeB=2]="e_edgeB"})(Fn||(Fn={}));var Hg;(function(n){n[n.e_isolated=0]="e_isolated",n[n.e_concave=1]="e_concave",n[n.e_convex=2]="e_convex"})(Hg||(Hg={}));var ay=(function(){function n(){}return n})(),cw=(function(){function n(){this.vertices=[],this.normals=[],this.count=0;for(var t=0;t<bt.maxPolygonVertices;t++)this.vertices.push(j(0,0)),this.normals.push(j(0,0))}return n})(),hw=(function(){function n(){this.v1=j(0,0),this.v2=j(0,0),this.normal=j(0,0),this.sideNormal1=j(0,0),this.sideNormal2=j(0,0)}return n.prototype.recycle=function(){Ut(this.v1),Ut(this.v2),Ut(this.normal),Ut(this.sideNormal1),Ut(this.sideNormal2)},n})(),af=[new bn,new bn],Sr=[new bn,new bn],ts=[new bn,new bn],xs=new ay,Qi=new ay,gi=new cw,Zt=new hw,lf=j(0,0),nc=j(0,0),Fa=j(0,0),sc=j(0,0),rc=bo(0,0,0),Pe=j(0,0),bs=j(0,0),Xt=j(0,0),Ms=j(0,0),ui=j(0,0),fi=j(0,0),Gg=j(0,0),wr=j(0,0),ly=function(n,t,e,i,s){$g(rc,e,s),qt(lf,rc,i.m_centroid);var r=t.m_vertex0,o=t.m_vertex1,a=t.m_vertex2,l=t.m_vertex3,c=t.m_hasVertex0,h=t.m_hasVertex3;Yt(Fa,a,o),ns(Fa),Ei(Xt,Fa.y,-Fa.x);var f=lt(Xt,lf)-lt(Xt,o),u=0,d=0,p=!1,g=!1;Ut(bs),Ut(Ms),c&&(Yt(nc,o,r),ns(nc),Ei(bs,nc.y,-nc.x),p=Kt(nc,Fa)>=0,u=v.dot(bs,lf)-v.dot(bs,r)),h&&(Yt(sc,l,a),ns(sc),Ei(Ms,sc.y,-sc.x),g=v.crossVec2Vec2(Fa,sc)>0,d=v.dot(Ms,lf)-v.dot(Ms,a));var _;Ut(Pe),Ut(ui),Ut(fi),c&&h?p&&g?(_=u>=0||f>=0||d>=0,_?(q(Pe,Xt),q(ui,bs),q(fi,Ms)):(zt(Pe,-1,Xt),zt(ui,-1,Xt),zt(fi,-1,Xt))):p?(_=u>=0||f>=0&&d>=0,_?(q(Pe,Xt),q(ui,bs),q(fi,Xt)):(zt(Pe,-1,Xt),zt(ui,-1,Ms),zt(fi,-1,Xt))):g?(_=d>=0||u>=0&&f>=0,_?(q(Pe,Xt),q(ui,Xt),q(fi,Ms)):(zt(Pe,-1,Xt),zt(ui,-1,Xt),zt(fi,-1,bs))):(_=u>=0&&f>=0&&d>=0,_?(q(Pe,Xt),q(ui,Xt),q(fi,Xt)):(zt(Pe,-1,Xt),zt(ui,-1,Ms),zt(fi,-1,bs))):c?p?(_=u>=0||f>=0,_?(q(Pe,Xt),q(ui,bs),zt(fi,-1,Xt)):(zt(Pe,-1,Xt),q(ui,Xt),zt(fi,-1,Xt))):(_=u>=0&&f>=0,_?(q(Pe,Xt),q(ui,Xt),zt(fi,-1,Xt)):(zt(Pe,-1,Xt),q(ui,Xt),zt(fi,-1,bs))):h?g?(_=f>=0||d>=0,_?(q(Pe,Xt),zt(ui,-1,Xt),q(fi,Ms)):(zt(Pe,-1,Xt),zt(ui,-1,Xt),q(fi,Xt))):(_=f>=0&&d>=0,_?(q(Pe,Xt),zt(ui,-1,Xt),q(fi,Xt)):(zt(Pe,-1,Xt),zt(ui,-1,Ms),q(fi,Xt))):(_=f>=0,_?(q(Pe,Xt),zt(ui,-1,Xt),zt(fi,-1,Xt)):(zt(Pe,-1,Xt),q(ui,Xt),q(fi,Xt))),gi.count=i.m_count;for(var m=0;m<i.m_count;++m)qt(gi.vertices[m],rc,i.m_vertices[m]),On(gi.normals[m],rc.q,i.m_normals[m]);var x=i.m_radius+t.m_radius;n.pointCount=0;{xs.type=Fn.e_edgeA,xs.index=_?0:1,xs.separation=1/0;for(var m=0;m<gi.count;++m){var w=gi.vertices[m],b=lt(Pe,w)-lt(Pe,o);b<xs.separation&&(xs.separation=b)}}if(xs.type!=Fn.e_unknown&&!(xs.separation>x)){{Qi.type=Fn.e_unknown,Qi.index=-1,Qi.separation=-1/0,Ei(Gg,-Pe.y,Pe.x);for(var m=0;m<gi.count;++m){zt(wr,-1,gi.normals[m]);var S=lt(wr,gi.vertices[m])-lt(wr,o),E=lt(wr,gi.vertices[m])-lt(wr,a),b=ow(S,E);if(b>x){Qi.type=Fn.e_edgeB,Qi.index=m,Qi.separation=b;break}if(lt(wr,Gg)>=0){if(lt(wr,Pe)-lt(fi,Pe)<-bt.angularSlop)continue}else if(lt(wr,Pe)-lt(ui,Pe)<-bt.angularSlop)continue;b>Qi.separation&&(Qi.type=Fn.e_edgeB,Qi.index=m,Qi.separation=b)}}if(!(Qi.type!=Fn.e_unknown&&Qi.separation>x)){var T=.98,y=.001,M;if(Qi.type==Fn.e_unknown?M=xs:Qi.separation>T*xs.separation+y?M=Qi:M=xs,ts[0].recycle(),ts[1].recycle(),M.type==Fn.e_edgeA){n.type=Ze.e_faceA;for(var R=0,I=lt(Pe,gi.normals[0]),m=1;m<gi.count;++m){var B=lt(Pe,gi.normals[m]);B<I&&(I=B,R=m)}var D=R,L=D+1<gi.count?D+1:0;q(ts[0].v,gi.vertices[D]),ts[0].id.setFeatures(0,pe.e_face,D,pe.e_vertex),q(ts[1].v,gi.vertices[L]),ts[1].id.setFeatures(0,pe.e_face,L,pe.e_vertex),_?(Zt.i1=0,Zt.i2=1,q(Zt.v1,o),q(Zt.v2,a),q(Zt.normal,Xt)):(Zt.i1=1,Zt.i2=0,q(Zt.v1,a),q(Zt.v2,o),zt(Zt.normal,-1,Xt))}else n.type=Ze.e_faceB,q(ts[0].v,o),ts[0].id.setFeatures(M.index,pe.e_face,0,pe.e_vertex),q(ts[1].v,a),ts[1].id.setFeatures(M.index,pe.e_face,1,pe.e_vertex),Zt.i1=M.index,Zt.i2=Zt.i1+1<gi.count?Zt.i1+1:0,q(Zt.v1,gi.vertices[Zt.i1]),q(Zt.v2,gi.vertices[Zt.i2]),q(Zt.normal,gi.normals[Zt.i1]);Ei(Zt.sideNormal1,Zt.normal.y,-Zt.normal.x),Ei(Zt.sideNormal2,-Zt.sideNormal1.x,-Zt.sideNormal1.y),Zt.sideOffset1=lt(Zt.sideNormal1,Zt.v1),Zt.sideOffset2=lt(Zt.sideNormal2,Zt.v2),af[0].recycle(),af[1].recycle(),Sr[0].recycle(),Sr[1].recycle();var U=hc(af,ts,Zt.sideNormal1,Zt.sideOffset1,Zt.i1);if(!(U<bt.maxManifoldPoints)){var H=hc(Sr,af,Zt.sideNormal2,Zt.sideOffset2,Zt.i2);if(!(H<bt.maxManifoldPoints)){M.type==Fn.e_edgeA?(q(n.localNormal,Zt.normal),q(n.localPoint,Zt.v1)):(q(n.localNormal,i.m_normals[Zt.i1]),q(n.localPoint,i.m_vertices[Zt.i1]));for(var X=0,m=0;m<bt.maxManifoldPoints;++m){var K=lt(Zt.normal,Sr[m].v)-lt(Zt.normal,Zt.v1);if(K<=x){var z=n.points[X];M.type==Fn.e_edgeA?(Wp(z.localPoint,rc,Sr[m].v),z.id.set(Sr[m].id)):(q(z.localPoint,Sr[m].v),z.id.set(Sr[m].id),z.id.swapFeatures()),++X}}n.pointCount=X}}}}};var $C=(function(){function n(t,e){this._refMap={},this._map={},this._xmap={},this._data=[],this._entered=[],this._exited=[],this._key=t,this._listener=e}return n.prototype.update=function(t){if(!Array.isArray(t))throw"Invalid data: "+t;this._entered.length=0,this._exited.length=0,this._data.length=t.length;for(var e=0;e<t.length;e++)if(!(typeof t[e]!="object"||t[e]===null)){var i=t[e],s=this._key(i);this._map[s]?delete this._map[s]:this._entered.push(i),this._data[e]=i,this._xmap[s]=i}for(var s in this._map)this._exited.push(this._map[s]),delete this._map[s];var r=this._map;this._map=this._xmap,this._xmap=r;for(var e=0;e<this._exited.length;e++){var i=this._exited[e],o=this._key(i),a=this._refMap[o];this._listener.exit(i,a),delete this._refMap[o]}for(var e=0;e<this._entered.length;e++){var i=this._entered[e],o=this._key(i),a=this._listener.enter(i);a&&(this._refMap[o]=a)}for(var e=0;e<this._data.length;e++)if(!(typeof t[e]!="object"||t[e]===null)){var i=this._data[e],o=this._key(i),a=this._refMap[o];this._listener.update(i,a)}this._entered.length=0,this._exited.length=0,this._data.length=0},n.prototype.ref=function(t){return this._refMap[this._key(t)]},n})();var hn=.5,Es=16,ka=class{constructor(t,e,i,s){Object.assign(this,{x0:t,y0:e,nx:i,ny:s}),this.v=new Float32Array(i*s)}at(t,e){let i=(t-this.x0)/.1,s=(e-this.y0)/.1,r=Math.floor(i),o=Math.floor(s);if(r<0||o<0||r>=this.nx-1||o>=this.ny-1)return 0;let a=i-r,l=s-o,c=this.v,h=this.nx,f=o*h+r;return(c[f]*(1-a)+c[f+1]*a)*(1-l)+(c[f+h]*(1-a)+c[f+h+1]*a)*l}blur(t,e){let{nx:i,ny:s}=this,r=this.v,o=new Float32Array(r.length),a=2*t+1;for(let l=0;l<e;l++){for(let c=0;c<s;c++)for(let h=0;h<i;h++){let f=0;for(let u=-t;u<=t;u++)f+=r[c*i+Math.min(i-1,Math.max(0,h+u))];o[c*i+h]=f/a}for(let c=0;c<s;c++)for(let h=0;h<i;h++){let f=0;for(let u=-t;u<=t;u++)f+=o[Math.min(s-1,Math.max(0,c+u))*i+h];r[c*i+h]=f/a}}}};function jp(n,t,e,i,s,r,o,a){let l=[],c=[],h=[],f=[],u=[],{v:d,nx:p,x0:g,y0:_}=n,m=.22,x=y=>g+y*.1,w=y=>_+y*.1,b=(y,M)=>{let R=d[M*p+y],I=d[M*p+y+1];return g+(y+(hn-R)/(I-R))*.1},S=(y,M)=>{let R=d[M*p+y],I=d[(M+1)*p+y];return _+(M+(hn-R)/(I-R))*.1},E=y=>{for(let M=1;M<y.length-1;M++)for(let R of[y[0],y[M],y[M+1]])l.push(R[0],R[1],r),c.push(0,0,1),h.push(1,1,1),f.push(R[0]*m,R[1]*m)},T=(y,M)=>{if(u.push([y[0],y[1],M[0],M[1],y[2],M[2]]),!a)return;let R=M[0]-y[0],I=M[1]-y[1],B=Math.hypot(R,I)||1,D=I/B,L=-R/B,U=Math.hypot(D,L,.6),H=[y[0],y[1],r],X=[M[0],M[1],r],K=[y[0],y[1],o],z=[M[0],M[1],o],J=(Z,yt)=>{l.push(Z[0],Z[1],Z[2]),yt?c.push(D/U,L/U,.6/U):c.push(D,L,0);let wt=yt?1:.42;h.push(wt,wt,wt),f.push((Z[0]+Z[1])*m,Z[2]*m*1.6)};J(H,1),J(K,0),J(z,0),J(H,1),J(z,0),J(X,1)};for(let y=e;y<s;y++)for(let M=t;M<i;M++){let R=d[y*p+M],I=d[y*p+M+1],B=d[(y+1)*p+M+1],D=d[(y+1)*p+M],L=R>hn|(I>hn)<<1|(B>hn)<<2|(D>hn)<<3;if(!L)continue;let U=[[x(M),w(y)],[x(M+1),w(y)],[x(M+1),w(y+1)],[x(M),w(y+1)]];if(L===15){E([U[0],U[1],U[2],U[3]]);continue}let H=(J,Z,yt)=>(yt*p+Z)*2+J,X=[()=>[b(M,y),w(y),H(0,M,y)],()=>[x(M+1),S(M+1,y),H(1,M+1,y)],()=>[b(M,y+1),w(y+1),H(0,M,y+1)],()=>[x(M),S(M,y),H(1,M,y)]],K=[R>hn,I>hn,B>hn,D>hn];if((L===5||L===10)&&(R+I+B+D)/4<=hn){for(let J of L===5?[0,2]:[1,3]){let Z=X[J](),yt=X[(J+3)%4]();E([U[J],Z,yt]),T(Z,yt)}continue}let z=[];for(let J=0;J<4;J++)if(K[J]&&z.push(U[J]),K[J]!==K[(J+1)%4]){let Z=X[J]();Z.exit=K[J],z.push(Z)}E(z);for(let J=0;J<z.length;J++)z[J].exit&&T(z[J],z[(J+1)%z.length])}return{P:l,N:c,C:h,U:f,S:u}}function cy(n){let t=new Map;for(let o of n)t.set(o[4],o);let e=new Set(n.map(o=>o[5])),i=new Set,s=[],r=o=>{let a=[[o[0],o[1]]],l=o,c=!1;for(;l&&!i.has(l);){i.add(l),a.push([l[2],l[3]]);let h=t.get(l[5]);h===o&&(c=!0),l=h}c&&a.pop(),s.push({pts:uw(a,c),loop:c})};for(let o of n)!e.has(o[4])&&!i.has(o)&&r(o);for(let o of n)i.has(o)||r(o);return s.filter(o=>o.pts.length>=(o.loop?3:2))}function uw(n,t){let i=new Uint8Array(n.length),s=(o,a)=>{let l=0,c=-1,[h,f]=n[o],[u,d]=n[a],p=u-h,g=d-f,_=Math.hypot(p,g)||1e-9;for(let m=o+1;m<a;m++){let x=Math.abs((n[m][0]-h)*g-(n[m][1]-f)*p)/_;x>l&&(l=x,c=m)}l>.012&&(i[c]=1,s(o,c),s(c,a))};if(i[0]=i[n.length-1]=1,t&&n.length>3){let o=n.length>>1;i[o]=1,s(0,o),s(o,n.length-1)}else s(0,n.length-1);let r=[];for(let o=0;o<n.length;o++)if(i[o]){let a=n[o],l=r[r.length-1];(!l||Math.hypot(a[0]-l[0],a[1]-l[1])>.02)&&r.push(a)}if(t&&r.length>2){let o=r[0],a=r[r.length-1];Math.hypot(o[0]-a[0],o[1]-a[1])<=.02&&r.pop()}return r}function Kp(n){let t=new je;return t.setAttribute("position",new de(n.P,3)),t.setAttribute("normal",new de(n.N,3)),t.setAttribute("color",new de(n.C,3)),t.setAttribute("uv",new de(n.U,2)),t}var ff=class{constructor(t,e,i,s,r,o){Object.assign(this,{sand:t,rock:e,back:i,ground:s,mats:r,group:o});let{nx:a,ny:l}=t;this.cw=Math.ceil((a-1)/Es),this.chh=Math.ceil((l-1)/Es),this.chunks=[];for(let h=0;h<this.chh;h++)for(let f=0;f<this.cw;f++){let u={i0:f*Es,j0:h*Es,i1:Math.min(a-1,(f+1)*Es),j1:Math.min(l-1,(h+1)*Es),mesh:null,fix:[],dirty:!0,cdirty:!0};this.chunks.push(u);let d=jp(e,u.i0,u.j0,u.i1,u.j1,.28,-1.6,!0);d.P.length&&o.add(new ct(Kp(d),r.rock));for(let p of cy(d.S))s.createFixture({shape:new Js(p.pts.map(g=>({x:g[0],y:g[1]})),p.loop),friction:.7,filterCategoryBits:oe.TERRAIN,userData:"rock"})}let c=jp(i,0,0,a-1,l-1,-1.6,-1.6,!1);c.P.length&&o.add(new ct(Kp(c),r.back)),this.rebuild(!0)}dig(t,e,i,s,r){let o=this.sand,{nx:a,ny:l,x0:c,y0:h,v:f}=o,u=this.rock.v,d=r+.12,p=Math.max(0,Math.floor((Math.min(t,i)-d-c)/.1)),g=Math.min(a-1,Math.ceil((Math.max(t,i)+d-c)/.1)),_=Math.max(0,Math.floor((Math.min(e,s)-d-h)/.1)),m=Math.min(l-1,Math.ceil((Math.max(e,s)+d-h)/.1)),x=i-t,w=s-e,b=x*x+w*w||1e-9,S=0,E=1e9,T=-1,y=1e9,M=-1;for(let R=_;R<=m;R++)for(let I=p;I<=g;I++){let B=R*a+I;if(f[B]<=.001||u[B]>hn)continue;let D=c+I*.1,L=h+R*.1,U=Math.max(0,Math.min(1,((D-t)*x+(L-e)*w)/b)),H=Math.hypot(D-t-x*U,L-e-w*U),X=Math.max(0,Math.min(1,(H-r+.08)/.16)),K=X*X*(3-2*X);K<f[B]&&(S+=f[B]-K,f[B]=K,E=Math.min(E,I),T=Math.max(T,I),y=Math.min(y,R),M=Math.max(M,R))}return T>=0&&this.markDirty(E,y,T,M),S*.1*.1}markDirty(t,e,i,s){for(let r=Math.max(0,Math.floor((e-1)/Es));r<=Math.min(this.chh-1,Math.floor(s/Es));r++)for(let o=Math.max(0,Math.floor((t-1)/Es));o<=Math.min(this.cw-1,Math.floor(i/Es));o++){let a=this.chunks[r*this.cw+o];a.dirty=a.cdirty=!0}}rebuild(t){for(let e of this.chunks){if(!e.dirty&&!(t&&e.cdirty))continue;let i=jp(this.sand,e.i0,e.j0,e.i1,e.j1,0,-1.6,!0);if(e.dirty&&(e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh=null),i.P.length&&(e.mesh=new ct(Kp(i),this.mats.sand),this.group.add(e.mesh)),e.dirty=!1),t&&e.cdirty){for(let s of e.fix)this.ground.destroyFixture(s);e.fix=cy(i.S).map(s=>this.ground.createFixture({shape:new Js(s.pts.map(r=>({x:r[0],y:r[1]})),s.loop),friction:.7,filterCategoryBits:oe.TERRAIN,userData:"sand"})),e.cdirty=!1}}}isSolid(t,e){return this.sand.at(t,e)>hn||this.rock.at(t,e)>hn}dispose(){for(let t of this.chunks)t.mesh?.geometry.dispose();this.group.traverse(t=>t.geometry?.dispose())}};function pf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new je,c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=hy(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][u]);let p=hy(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function hy(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ii(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let g=h.getComponent(u,p);a.setComponent(u+f,p,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var un=class{constructor(t){this.g=t,this.alive=!0,this.id=t.ents.length,t.ents.push(this)}bodies(){return[]}step(){}sync(){}save(){return{alive:this.alive,b:this.bodies().map(fw)}}load(t){if(!t.alive){this.vanish();return}this.bodies().forEach((e,i)=>dw(e,t.b[i]))}vanish(){let t=this.bodies();this.alive=!1;for(let e of t)e&&this.g.world.destroyBody(e);this.dropBodies?.(),this.obj&&this.obj.removeFromParent(),this.shadow&&this.shadow.removeFromParent()}},fw=n=>{let t=n.getPosition(),e=n.getLinearVelocity();return[t.x,t.y,n.getAngle(),e.x,e.y,n.getAngularVelocity(),n.isActive()?1:0]};function dw(n,t){n.setTransform({x:t[0],y:t[1]},t[2]),n.setLinearVelocity({x:t[3],y:t[4]}),n.setAngularVelocity(t[5]),!!t[6]!==n.isActive()&&n.setActive(!!t[6]),n.setAwake(!0)}var So=Math.PI*2,ei=(n,t,e)=>Math.max(t,Math.min(e,n)),uc=(n,t,e)=>n+(t-n)*e;var wo=.22,fc=380,mf=2*.45*Math.sqrt(fc),vi={},ni={};function Qp(){if(vi.white)return;vi.white=new Jt({color:"#ffffff",roughness:.22}),vi.black=new Jt({color:"#16121f",roughness:.25}),vi.mouth=new Jt({color:"#3d0f2a",roughness:.5}),vi.tongue=new Jt({color:"#ff6f91",roughness:.5}),vi.blush=new $e({color:"#ff6fa3",transparent:!0,opacity:.4,depthWrite:!1}),vi.tooth=new Jt({color:"#fffdf2",roughness:.3}),vi.shadow=new $e({map:Du(),transparent:!0,depthWrite:!1}),ni.sphere=new ge(1,20,14),ni.disc=new ps(1,24),ni.plane=new Xi(1,1);let n=new lr;n.moveTo(-.3,.03),n.quadraticCurveTo(0,-.32,.3,.03),n.quadraticCurveTo(0,-.13,-.3,.03),ni.smile=new qr(n,12),ni.brow=new Ke(.28,.07,.06),ni.fang=new Pi(.045,.11,8),ni.fang.rotateZ(Math.PI);let t=[new ge(1,28,18)],e=(i,s)=>{let r=new N(Math.cos(i)*Math.cos(s),Math.sin(i)*Math.cos(s),Math.sin(s)),o=new Ne(.07,.11,.4,8);o.translate(0,1.05,0);let a=new ge(.17,10,8);a.translate(0,1.3,0);let l=new Si().setFromUnitVectors(new N(0,1,0),r);for(let c of[o,a])c.applyQuaternion(l),t.push(c)};for(let i=0;i<11;i++)e(i/11*So+.2,0);for(let i=0;i<5;i++)e(i/5*So,.75);ni.germ=pf(t.map(i=>i.toNonIndexed()))}var _f=class{constructor({eye:t=.24,gap:e=.36,brows:i=!1,fangs:s=!1,blush:r=!0}={}){Qp(),this.root=new Ht,this.eye=t,this.gap=e,this.blinkT=2+Math.random()*3,this.blink=0,this.eyes=[-1,1].map(l=>{let c=new Ht,h=new ct(ni.sphere,vi.white);h.scale.set(t,t*1.15,t*.55);let f=new ct(ni.sphere,vi.black);f.scale.set(t*.52,t*.58,t*.3);let u=new ct(ni.sphere,vi.white);return u.scale.setScalar(t*.17),c.add(h,f,u),this.root.add(c),{g:c,w:h,p:f,h:u,s:l}}),this.smile=new ct(ni.smile,vi.mouth),this.root.add(this.smile),this.open=new Ht;let o=new ct(ni.disc,vi.mouth),a=new ct(ni.disc,vi.tongue);a.scale.set(.6,.45,1),a.position.set(0,-.42,.01),this.open.add(o,a),this.root.add(this.open),r&&(this.blush=[-1,1].map(l=>{let c=new ct(ni.disc,vi.blush);return c.scale.set(.13,.08,1),this.root.add(c),c.userData.s=l,c})),i&&(this.brows=[-1,1].map(l=>{let c=new ct(ni.brow,vi.black);return this.root.add(c),c.userData.s=l,c})),s&&(this.fangs=[-1,1].map(l=>{let c=new ct(ni.fang,vi.tooth);return this.root.add(c),c.userData.s=l,c}))}update(t,e,i,s,r,o,a){this.blinkT-=t,this.blinkT<0&&(this.blink=.14,this.blinkT=2.5+Math.random()*3.5),this.blink=Math.max(0,this.blink-t);let l=o==="drool"||o==="scared"?1.15:1,c=this.blink>0?.12:o==="happy"||o==="laugh"?.35:1,h=o==="scared"?Math.sin(a*60)*.015:0;for(let p of this.eyes){p.g.position.set(p.s*this.gap*e+h,.14*i,.05),p.g.scale.set(l,l*c,1);let g=o==="scared"?.75:1;p.p.scale.set(this.eye*.52*g,this.eye*.58*g,this.eye*.3),p.p.position.set(s*this.eye*.38,r*this.eye*.4,this.eye*.38),p.h.position.set(p.p.position.x-this.eye*.15,p.p.position.y+this.eye*.2,this.eye*.52)}let f=0,u=1;if(o==="drool"?(f=.24+Math.sin(a*8)*.02,u=0):o==="scared"?(f=.12,u=0):o==="chew"?(f=Math.max(0,Math.sin(a*22))*.22,u=f>.05?0:1):o==="laugh"?(f=.18+Math.abs(Math.sin(a*14))*.1,u=0):o==="happy"&&(u=1.35),this.smile.visible=u>0,this.smile.scale.set(u*e,u,1),this.smile.position.set(0,-.2*i,.12),this.open.visible=f>.01,this.open.scale.set(f*(o==="scared"?.85:1.1)*e,f,1),this.open.position.set(0,-.26*i,.12),this.blush)for(let p of this.blush)p.position.set(p.userData.s*(this.gap+.18)*e,-.12*i,.06);let d=o!=="scared";if(this.brows)for(let p of this.brows)p.position.set(p.userData.s*this.gap*.95*e,.42*i,.08),p.rotation.z=p.userData.s*(d?.42:-.35);if(this.fangs)for(let p of this.fangs)p.position.set(p.userData.s*.09*e,(f>.01?-.14:-.2)*i,.14),p.visible=o!=="scared"}},dc=class extends un{constructor(t,e,i,s,r="player"){super(t),Object.assign(this,{kind:r,R:s,Rt:s,wait:0,N:16,mood:"idle",moodT:0,look:[0,0],suck:null,transit:!1}),this.grp=-++t.groupSeq,this.build(e,i),Qp(),this.obj=new Ht,t.group.add(this.obj);let o=3,a=this.N*o,l=6;this.S=o,this.KR=l;let c=new Float32Array((a*l+1)*3),h=[];for(let d=0;d<l-1;d++)for(let p=0;p<a;p++){let g=d*a+p,_=d*a+(p+1)%a,m=(d+1)*a+p,x=(d+1)*a+(p+1)%a;h.push(g,_,x,g,x,m)}let f=a*l;for(let d=0;d<a;d++)h.push((l-1)*a+d,(l-1)*a+(d+1)%a,f);this.geo=new je,this.geo.setIndex(h),this.geo.setAttribute("position",new Ii(c,3).setUsage(Xl));let u=r==="baby"?"#ff8cc6":t.skin?.color||"#8a4dff";if(this.mat=new Cl({color:u,roughness:.32,clearcoat:1,clearcoatRoughness:.18,sheen:.35,sheenColor:new Ot(u).lerp(new Ot("#ffffff"),.45),sheenRoughness:.5}),this.mesh=new ct(this.geo,this.mat),this.mesh.frustumCulled=!1,this.obj.add(this.mesh),this.face=new _f(r==="baby"?{eye:.3,gap:.33}:{eye:.24,gap:.36}),this.obj.add(this.face.root),r==="baby"){let d=new ct(new sn(.16,.045,8,20),new Jt({color:"#7fd4ff",roughness:.3})),p=new ct(ni.sphere,new Jt({color:"#ffe066",roughness:.3}));p.scale.set(.2,.13,.06),d.position.set(0,-.12,.08),this.pacifier=new Ht,this.pacifier.add(p,d),this.face.root.add(this.pacifier),this.face.smile.visible=!1}r==="player"&&t.skin?.hat&&(this.hat=t.skin.hat(),this.obj.add(this.hat)),this.shadow=new ct(ni.plane,vi.shadow),t.group.add(this.shadow),this.outline=[];for(let d=0;d<this.N;d++)this.outline.push([0,0]);this.t=Math.random()*10}build(t,e){let i=this.g.world,s=this.N,r=this.R,o=r*wo,a=r-o,l={filterGroupIndex:this.grp,filterCategoryBits:oe.BLOB,filterMaskBits:oe.TERRAIN|oe.GERM|oe.PROP|oe.BLOB};this.core=i.createBody({type:"dynamic",position:{x:t,y:e},allowSleep:!1,linearDamping:.05}),this.coreFix=this.core.createFixture({shape:new Vi(r*.45),density:1,friction:.4,...l,userData:this}),this.ring=[],this.fix=[],this.dir=[];for(let c=0;c<s;c++){let h=c/s*So,f=i.createBody({type:"dynamic",position:{x:t+Math.cos(h)*a,y:e+Math.sin(h)*a},allowSleep:!1,linearDamping:.05});this.fix.push(f.createFixture({shape:new Vi(o),density:1,friction:.8,restitution:.05,...l,userData:this})),this.ring.push(f),this.dir.push([Math.cos(h),Math.sin(h)])}this.joints=this.ring.map((c,h)=>{let f=this.ring[(h+1)%s];return i.createJoint(new uf({frequencyHz:12,dampingRatio:.5},c,f,c.getPosition(),f.getPosition()))})}bodies(){return this.core?[this.core,...this.ring]:[]}dropBodies(){this.core=null,this.ring=[],this.joints=[]}center(){let t=0,e=0;for(let i of this.ring){let s=i.getPosition();t+=s.x,e+=s.y}return{x:t/this.N,y:e/this.N}}velocity(){let t=this.core.getLinearVelocity();return{x:t.x,y:t.y}}reach(t){let e=0;for(let i of this.ring){let s=i.getPosition();e+=Math.hypot(s.x-t.x,s.y-t.y)}return e/this.N+this.R*wo}touches(t,e){let i=e+this.R*wo+.04;for(let r of this.ring){let o=r.getPosition();if((o.x-t.x)**2+(o.y-t.y)**2<i*i)return!0}let s=this.core.getPosition();return Math.hypot(s.x-t.x,s.y-t.y)<e+this.R*.6}touchesBlob(t){let e=t.R*wo;return t.ring.some(i=>this.touches(i.getPosition(),e))}save(){return{...super.save(),R:this.R,Rt:this.Rt,wait:this.wait}}load(t){t.alive&&(this.R=t.R,this.Rt=t.Rt,this.wait=t.wait,this.resize()),super.load(t)}resize(){let t=this.R,e=t*wo,i=t-e,s=2*i*Math.sin(Math.PI/this.N);this.coreFix.getShape().m_radius=t*.45,this.core.resetMassData();for(let r of this.fix)r.getShape().m_radius=e;for(let r of this.ring)r.resetMassData();for(let r of this.joints)r.setLength(s)}grow(t,e=.25){this.Rt=Math.sqrt(this.Rt*this.Rt+t),this.wait=Math.max(this.wait,e)}step(t){if(!this.alive||this.transit)return;this.wait>0?this.wait-=t:Math.abs(this.R-this.Rt)>1e-4&&(this.R+=(this.Rt-this.R)*Math.min(1,t*7),Math.abs(this.R-this.Rt)<2e-4&&(this.R=this.Rt),this.resize());let e=this.N,i=this.R*(1-wo),s=0,r=0,o=0,a=0;for(let S of this.ring){let E=S.getPosition(),T=S.getLinearVelocity();s+=E.x,r+=E.y,o+=T.x,a+=T.y}s/=e,r/=e,o/=e,a/=e;let l=0,c=0,h=0,f=0;for(let S=0;S<e;S++){let E=this.ring[S].getPosition(),T=this.ring[S].getLinearVelocity(),y=E.x-s,M=E.y-r,[R,I]=this.dir[S];l+=R*y+I*M,c+=R*M-I*y,h+=y*(T.y-a)-M*(T.x-o),f+=y*y+M*M}let u=Math.atan2(c,l),d=Math.cos(u),p=Math.sin(u),g=f>1e-6?h/f:0,_=this.core.getPosition(),m=this.core.getLinearVelocity(),x=this.core.getMass(),w=x*(fc*(s-_.x)-mf*(m.x-o)),b=x*(fc*(r-_.y)-mf*(m.y-a));this.core.applyForceToCenter({x:w,y:b});for(let S=0;S<e;S++){let E=this.ring[S],T=E.getPosition(),y=E.getLinearVelocity(),M=E.getMass(),[R,I]=this.dir[S],B=s+(d*R-p*I)*i,D=r+(p*R+d*I)*i,L=T.x-s,U=T.y-r;E.applyForceToCenter({x:M*(fc*(B-T.x)-mf*(y.x-(o-g*U)))-w/e,y:M*(fc*(D-T.y)-mf*(y.y-(a+g*L)))-b/e})}for(let S of this.bodies()){let E=S.getLinearVelocity(),T=Math.hypot(E.x,E.y);T>16&&S.setLinearVelocity({x:E.x*16/T,y:E.y*16/T})}}push(t,e){for(let i of this.bodies()){let s=i.getMass();i.applyForceToCenter({x:t*s,y:e*s})}}setTransit(t){this.transit=t;for(let e of this.bodies())e.setActive(!t);this.obj.visible=this.shadow.visible=!t}moveTo(t,e,i,s){let r=this.center();for(let o of this.bodies()){let a=o.getPosition();o.setTransform({x:a.x-r.x+t,y:a.y-r.y+e},o.getAngle()),o.setLinearVelocity({x:i,y:s}),o.setAngularVelocity(0)}}kill(){if(!this.alive)return;let t=this.center();this.last=t;let e=this.bodies();this.alive=!1;for(let i of e)this.g.world.destroyBody(i);this.dropBodies()}sync(t){if(this.t+=t,!this.alive){if(this.suck){this.suck.t+=t;let T=Math.min(1,this.suck.t/.35),y=this.suck.to();this.obj.position.set(uc(0,y.x-this.last.x,T*T),uc(0,y.y-this.last.y,T*T),.05*T),this.obj.scale.setScalar(1-T*.95),this.shadow.visible=!1,T>=1&&(this.obj.visible=!1,this.suck=null)}return}let e=this.N,i=this.S,s=e*i,r=this.KR,o=this.R*wo,a=this.center(),l=this.outline,c=1e9,h=-1e9,f=1e9,u=-1e9;for(let T=0;T<e;T++){let y=this.ring[T].getPosition(),M=y.x-a.x,R=y.y-a.y,I=Math.hypot(M,R)||1;l[T][0]=y.x+M/I*o,l[T][1]=y.y+R/I*o,c=Math.min(c,l[T][0]),h=Math.max(h,l[T][0]),f=Math.min(f,l[T][1]),u=Math.max(u,l[T][1])}let d=this.geo.attributes.position.array,p=Math.min(this.R*.95,1.6/2-.04),g=-.8;for(let T=0;T<e;T++){let y=l[(T+e-1)%e],M=l[T],R=l[(T+1)%e],I=l[(T+2)%e];for(let B=0;B<i;B++){let D=B/i,L=D*D,U=L*D,H=.5*(2*M[0]+(-y[0]+R[0])*D+(2*y[0]-5*M[0]+4*R[0]-I[0])*L+(-y[0]+3*M[0]-3*R[0]+I[0])*U),X=.5*(2*M[1]+(-y[1]+R[1])*D+(2*y[1]-5*M[1]+4*R[1]-I[1])*L+(-y[1]+3*M[1]-3*R[1]+I[1])*U),K=T*i+B;for(let z=0;z<r;z++){let J=z/r*Math.PI/2,Z=Math.pow(Math.cos(J),.6),yt=(z*s+K)*3;d[yt]=a.x+(H-a.x)*Z,d[yt+1]=a.y+(X-a.y)*Z,d[yt+2]=g+p*Math.sin(J)}}}let _=s*r*3;d[_]=a.x,d[_+1]=a.y,d[_+2]=g+p,this.geo.attributes.position.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere();let m=ei((h-c)/(2*this.R),.7,1.35),x=ei((u-f)/(2*this.R),.7,1.35),w=this.face.root;w.position.set(a.x,(f+u)/2+.02*this.R,g+p*.9),w.scale.setScalar(this.R);let[b,S]=this.look;if(this.face.update(t,m,x,b,S,this.mood,this.t),this.pacifier&&(this.face.smile.visible=!1,this.face.open.visible=!1,this.pacifier.position.y=-.2*x+(this.mood==="scared"?Math.sin(this.t*50)*.015:0)),this.hat){this.hat.position.set(a.x,u-this.R*.18,g+p*.55),this.hat.scale.setScalar(this.R/.45),this.hat.rotation.z=ei(((c+h)/2-a.x)*-1.2,-.3,.3);let T=this.hat.getObjectByName("spin");T&&(T.rotation.y=this.t*14)}let E=this.g.terrain.back.at(a.x,a.y)>.5;this.shadow.visible=E,E&&(this.shadow.position.set(a.x+.12,a.y-.16,-1.6+.015),this.shadow.scale.set((h-c)*1.35,(u-f)*1.25,1))}},uy=new Ot("#25c7a5"),pw=new Ot("#ff4f6a"),Ha=class extends un{constructor(t,e,i,s){super(t),Qp(),this.r=s,this.rt=s,this.mood="idle",this.look=[0,0],this.t=Math.random()*10,this.danger=0,this.squash=0,this.transit=!1,this.body=t.world.createBody({type:"dynamic",position:{x:e,y:i},allowSleep:!1,angularDamping:1.4,linearDamping:.05}),this.fixture=this.body.createFixture({shape:new Vi(s),density:1,friction:.5,restitution:.15,filterCategoryBits:oe.GERM,filterMaskBits:oe.TERRAIN|oe.BLOB|oe.GERM|oe.PROP,userData:this}),this.obj=new Ht,t.group.add(this.obj),this.mat=new Jt({color:uy.clone(),roughness:.45,metalness:.05}),this.mesh=new ct(ni.germ,this.mat),this.obj.add(this.mesh),this.face=new _f({eye:.27,gap:.33,brows:!0,fangs:!0,blush:!1}),this.obj.add(this.face.root),this.shadow=new ct(ni.plane,vi.shadow),t.group.add(this.shadow),this.lastV=0}bodies(){return this.body?[this.body]:[]}dropBodies(){this.body=null}center(){let t=this.body.getPosition();return{x:t.x,y:t.y}}velocity(){let t=this.body.getLinearVelocity();return{x:t.x,y:t.y}}reach(){return this.r}touches(t,e){let i=this.center();return Math.hypot(i.x-t.x,i.y-t.y)<this.r+e+.04}save(){return{...super.save(),r:this.r,rt:this.rt}}load(t){t.alive&&(this.r=t.r,this.rt=t.rt,this.resize()),super.load(t)}resize(){this.fixture.getShape().m_radius=this.r,this.body.resetMassData()}grow(t){this.rt=Math.sqrt(this.rt*this.rt+t)}step(t){if(!this.alive||this.transit)return;Math.abs(this.r-this.rt)>1e-4&&(this.r+=(this.rt-this.r)*Math.min(1,t*7),this.resize());let e=this.body.getLinearVelocity(),i=Math.hypot(e.x,e.y);i>16&&this.body.setLinearVelocity({x:e.x*16/i,y:e.y*16/i})}push(t,e){let i=this.body.getMass();this.body.applyForceToCenter({x:t*i,y:e*i})}setTransit(t){this.transit=t,this.body.setActive(!t),this.obj.visible=this.shadow.visible=!t}moveTo(t,e,i,s){this.body.setTransform({x:t,y:e},this.body.getAngle()),this.body.setLinearVelocity({x:i,y:s})}kill(){this.alive&&(this.last=this.center(),this.alive=!1,this.g.world.destroyBody(this.body),this.body=null)}sync(t){if(this.t+=t,!this.alive){if(this.suck){this.suck.t+=t;let l=Math.min(1,this.suck.t/.3),c=this.suck.to();this.obj.position.set(uc(this.last.x,c.x,l*l),uc(this.last.y,c.y,l*l),-.8+.1*l),this.obj.scale.setScalar(this.r*(1-.9*l)),this.shadow.visible=!1,l>=1&&(this.obj.visible=!1,this.suck=null)}return}let e=this.body.getPosition(),i=this.body.getLinearVelocity(),s=Math.hypot(i.x,i.y);this.lastV-s>3&&(this.squash=Math.min(.35,(this.lastV-s)*.04)),this.lastV=s,this.squash*=Math.exp(-t*6);let r=Math.sin(this.t*30)*this.squash,o=1+Math.sin(this.t*3)*.03;this.obj.position.set(e.x,e.y,-.8),this.obj.scale.set(this.r*(o+r),this.r*(o-r),Math.min(this.r,.7)),this.mesh.rotation.z=this.body.getAngle(),this.mat.color.copy(uy).lerp(pw,this.danger),this.face.root.position.set(0,0,.88),this.face.root.scale.setScalar(1),this.face.update(t,1,1,this.look[0],this.look[1],this.mood,this.t);let a=this.g.terrain.back.at(e.x,e.y)>.5;this.shadow.visible=a,a&&(this.shadow.position.set(e.x+.12,e.y-.16,-1.6+.015),this.shadow.scale.setScalar(this.r*2.8))}};var Lt={};function Vn(){return Lt.metal||(Lt.metal=new Jt({color:"#8d97a8",metalness:.7,roughness:.32}),Lt.dark=new Jt({color:"#3a3f4c",metalness:.6,roughness:.4}),Lt.wood=new Jt({map:Mp(),roughness:.75}),Lt.crate=new Jt({map:F0(),roughness:.75}),Lt.stone=new Jt({color:"#8a8580",roughness:.85,flatShading:!0}),Lt.bomb=new Jt({color:"#262a36",metalness:.3,roughness:.25}),Lt.red=new Jt({color:"#ff2a3d",emissive:"#ff1030",emissiveIntensity:1.5}),Lt.beam=new $e({color:"#ff3048",transparent:!0,opacity:.85,blending:Os,depthWrite:!1}),Lt.beamCore=new $e({color:"#fff0f0"}),Lt.glow=new $e({map:Lu(),color:"#ff5060",transparent:!0,blending:Os,depthWrite:!1}),Lt.spike=new Jt({color:"#a7b0bf",metalness:.8,roughness:.25}),Lt.brick=new Jt({map:U0(),roughness:.85}),Lt.hive=new Jt({color:"#f2b53a",roughness:.6}),Lt.bee=new Jt({color:"#ffd23a",roughness:.4}),Lt.wing=new $e({color:"#ffffff",transparent:!0,opacity:.6,side:Ki,depthWrite:!1}),Lt.shadow=new $e({map:Du(),transparent:!0,depthWrite:!1}),Lt.pipe=["#3ccf6e","#3aa8ff","#ffb43a"].map(n=>new Jt({color:n,metalness:.35,roughness:.35,side:Ki})),Lt.hole=new $e({color:"#0b0b12"}),Lt.fanBlade=new Jt({color:"#e8eef7",metalness:.3,roughness:.3})),Lt}var tm=n=>Math.atan2(n[1],n[0]),Rr=class extends un{bodies(){return this.body?[this.body]:[]}dropBodies(){this.body=null}center(){let t=this.body.getPosition();return{x:t.x,y:t.y}}push(t,e){let i=this.body.getMass();this.body.applyForceToCenter({x:t*i,y:e*i})}reach(){return .3}velocity(){let t=this.body.getLinearVelocity();return{x:t.x,y:t.y}}setTransit(t){this.transit=t,this.body.setActive(!t),this.obj.visible=!t,this.shadow&&(this.shadow.visible=!t)}moveTo(t,e,i,s){this.body.setTransform({x:t,y:e},this.body.getAngle()),this.body.setLinearVelocity({x:i,y:s})}sync(){if(!this.alive)return;let t=this.body.getPosition();if(this.obj.position.set(t.x,t.y,-.8),this.obj.rotation.z=this.body.getAngle(),this.shadow){let e=this.g.terrain.back.at(t.x,t.y)>.5;this.shadow.visible=e,this.shadow.position.set(t.x+.12,t.y-.16,-1.6+.015)}}addShadow(t,e){this.shadow=new ct(new Xi(t,e),Lt.shadow),this.g.group.add(this.shadow)}smash(t){if(!this.alive)return;let e=this.center();at.fx.burst(e.x,e.y,-.8+.3,14,6,.09,t,1.1),this.vanish()}},pc=class extends Rr{constructor(t,e,i){super(t),Vn(),this.blockWind=!1,this.body=t.world.createBody({type:"dynamic",position:{x:e,y:i},allowSleep:!1}),this.body.createFixture({shape:new Cr(.36,.36),density:.6,friction:.6,filterCategoryBits:oe.PROP,filterMaskBits:xa,userData:this}),this.obj=new ct(new Ke(.72,.72,.85),Lt.crate),t.group.add(this.obj),this.addShadow(1.1,1.1)}},gf=class extends Rr{constructor(t,e,i){super(t),Vn(),this.blockWind=!0,this.body=t.world.createBody({type:"dynamic",position:{x:e,y:i},allowSleep:!1,angularDamping:.6}),this.body.createFixture({shape:new Vi(.45),density:4,friction:.9,restitution:.05,filterCategoryBits:oe.PROP,filterMaskBits:xa,userData:this});let s=new Xr(.5,1),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=.9+Math.sin(r.getX(o)*9+r.getY(o)*5)*.06+Math.cos(r.getZ(o)*11)*.05;r.setXYZ(o,r.getX(o)*a,r.getY(o)*a,r.getZ(o)*a*.85)}s.computeVertexNormals(),this.obj=new ct(s,Lt.stone),t.group.add(this.obj),this.addShadow(1.3,1.3)}},mc=class extends Rr{constructor(t,e,i,s,r){super(t),Vn(),this.blockWind=!0,this.body=t.world.createBody({type:"dynamic",position:{x:e,y:i},allowSleep:!1,angularDamping:r?.4:.1}),this.body.createFixture({shape:new Cr(s/2,.11),density:.8,friction:.7,filterCategoryBits:oe.PROP,filterMaskBits:xa,userData:this}),this.obj=new Ht,t.group.add(this.obj);let o=new ct(new Ke(s,.22,.8),Lt.wood);this.obj.add(o),r&&(t.world.createJoint(new es({},fy(t,r.x,r.y),this.body,{x:r.x,y:r.y})),this.bolt=new ct(new Ne(.13,.13,1.7,16),Lt.metal),this.bolt.rotation.x=Math.PI/2,this.bolt.position.set(r.x,r.y,-.8),t.group.add(this.bolt)),this.addShadow(s+.3,.5)}sync(){super.sync(),this.shadow&&(this.shadow.rotation.z=this.obj.rotation.z)}},fy=(n,t,e)=>n.world.createBody({type:"static",position:{x:t,y:e}}),yf=class extends Rr{constructor(t,e,i,s){super(t),Vn(),this.blockWind=!0,this.body=t.world.createBody({type:"dynamic",position:{x:e,y:i},allowSleep:!1,angularDamping:.3});for(let o of[0,Math.PI/2])this.body.createFixture({shape:new Cr(s/2,.11,{x:0,y:0},o),density:.7,friction:.6,filterCategoryBits:oe.PROP,filterMaskBits:xa,userData:this});t.world.createJoint(new es({},fy(t,e,i),this.body,{x:e,y:i})),this.obj=new Ht,t.group.add(this.obj);for(let o of[0,Math.PI/2]){let a=new ct(new Ke(s,.22,.8),Lt.wood);a.rotation.z=o,this.obj.add(a)}let r=new ct(new Ne(.14,.14,1.7,16),Lt.metal);r.rotation.x=Math.PI/2,this.obj.add(r)}},vf=class extends un{constructor(t,e,i){if(super(t),Vn(),this.x=e,this.y=i,this.r=.34,t.ground.createFixture({shape:new Vi({x:e,y:i},this.r),friction:.5,filterCategoryBits:oe.TERRAIN,userData:"spike"}),!Lt.spikeGeo){let s=[new ge(.26,16,12)];for(let r=0;r<26;r++){let o=1-(r+.5)/26*2,a=Math.sqrt(1-o*o),l=r*2.4,c=new N(Math.cos(l)*a,o,Math.sin(l)*a),h=new Pi(.07,.22,8);h.translate(0,.34,0),h.applyQuaternion(new Si().setFromUnitVectors(new N(0,1,0),c)),s.push(h.toNonIndexed())}s[0]=s[0].toNonIndexed(),Lt.spikeGeo=pf(s)}this.obj=new ct(Lt.spikeGeo,Lt.spike),this.obj.position.set(e,i,-.8),t.group.add(this.obj),this.t=Math.random()*6}sync(t){this.t+=t,this.obj.rotation.set(this.t*.4,this.t*.7,0)}save(){return{alive:!0,b:[]}}},Eo=class extends Rr{constructor(t,e,i){super(t),Vn(),this.blockWind=!1,this.armT=.5,this.t=0,this.armed=!1,this.hit=!1,this.fuse=-1,this.body=t.world.createBody({type:"dynamic",position:{x:e,y:i},allowSleep:!1,angularDamping:.8}),this.body.createFixture({shape:new Vi(.3),density:2,friction:.6,restitution:.1,filterCategoryBits:oe.PROP,filterMaskBits:xa,userData:this}),this.obj=new Ht,t.group.add(this.obj);let s=new ct(new ge(.31,24,16),Lt.bomb);this.obj.add(s);let r=new ct(new Ne(.1,.12,.12,12),Lt.metal);r.position.y=.32,this.obj.add(r),this.led=new ct(new ge(.06,10,8),Lt.red.clone()),this.led.position.set(0,.05,.3),this.obj.add(this.led),this.spark=new ct(new Xi(.5,.5),Lt.glow.clone()),this.spark.position.set(0,.42,.2),this.spark.material.color.set("#ffb030"),this.obj.add(this.spark),this.addShadow(.9,.9)}save(){return{...super.save(),t:this.t,armed:this.armed}}load(t){super.load(t),t.alive&&(this.t=t.t,this.armed=t.armed,this.hit=!1,this.fuse=-1,this.pv=null)}ignite(){this.alive&&this.fuse<0&&(this.fuse=.06)}step(t){if(!this.alive)return;if(this.t+=t,!this.armed&&this.t>=this.armT&&(this.armed=!0,this.hit=!1),this.fuse>=0){this.fuse-=t,this.fuse<0&&this.g.explode(this);return}let e=this.body.getLinearVelocity(),i=this.pv||e;this.pv={x:e.x,y:e.y},this.armed&&(this.hit||Math.hypot(e.x-i.x,e.y-i.y)>3.5)&&(this.fuse=.06)}sync(t){if(super.sync(t),!this.alive)return;let e=this.armed&&(this.fuse>=0||Math.sin(this.t*9)>0);this.led.material.emissiveIntensity=e?3:.2,this.spark.visible=this.armed,this.spark.scale.setScalar(.7+Math.random()*.6)}},xf=class extends un{constructor(t,e){super(t),Vn(),this.cells=e.map(([r,o])=>({x:r,y:o,on:!0,fix:null}));let i=1.6+.28;this.obj=new Tn(new Ke(.5,.5,i),Lt.brick,Math.max(1,this.cells.length)),t.group.add(this.obj);let s=new fe;this.cells.forEach((r,o)=>{r.fix=t.ground.createFixture({shape:new Cr(.25,.25,{x:r.x,y:r.y},0),friction:.7,filterCategoryBits:oe.TERRAIN,userData:"brick"}),s.makeTranslation(r.x,r.y,.28-i/2),this.obj.setMatrixAt(o,s)}),this.obj.count=this.cells.length}blast(t,e,i){let s=new fe().makeScale(0,0,0);this.cells.forEach((r,o)=>{!r.on||Math.hypot(r.x-t,r.y-e)>i||(r.on=!1,this.g.ground.destroyFixture(r.fix),r.fix=null,this.obj.setMatrixAt(o,s),at.fx.burst(r.x,r.y,0,5,5,.1,["#c4573a","#e8d6c0","#9c3f2a"],1.2))}),this.obj.instanceMatrix.needsUpdate=!0}save(){return{alive:!0,b:[],on:this.cells.map(t=>t.on)}}load(t){if(t.on){let e=new fe().makeScale(0,0,0);t.on.forEach((i,s)=>{if(!i&&this.cells[s].on){let r=this.cells[s];r.on=!1,this.g.ground.destroyFixture(r.fix),r.fix=null,this.obj.setMatrixAt(s,e)}}),this.obj.instanceMatrix.needsUpdate=!0}}},mw={uniforms:{t:{value:0}},vertexShader:"varying vec3 wp; void main(){ wp = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(wp,1.0); }",fragmentShader:`uniform float t; varying vec3 wp;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    void main(){ vec2 p = wp.xy * 1.6 + vec2(wp.z, 0.0);
      float v = n(p + vec2(t*0.35, t*0.2)) * 0.6 + n(p*2.3 - vec2(t*0.5, -t*0.3)) * 0.4;
      vec3 c = mix(vec3(0.85,0.12,0.02), vec3(1.0,0.62,0.08), smoothstep(0.35,0.75,v));
      c = mix(c, vec3(1.0,0.93,0.55), smoothstep(0.78,0.95,v));
      gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
    }`},bf=class extends un{constructor(t,e){super(t),this.rects=e,this.mat=new Li({...mw,uniforms:{t:{value:0}}}),this.obj=new Ht,t.group.add(this.obj);for(let i of e){let s=i.x1-i.x0,r=i.y1-i.y0,o=new ct(new Ke(s,r-.1,1.6+.1),this.mat);o.position.set((i.x0+i.x1)/2,i.y0+(r-.1)/2,-1.6/2+.05),this.obj.add(o);let a=new ct(new Xi(s+.6,1.4),new $e({map:Lu(),color:"#ff7a20",transparent:!0,opacity:.55,blending:Os,depthWrite:!1}));a.position.set((i.x0+i.x1)/2,i.y1-.1,.12),a.scale.y=.6,this.obj.add(a)}this.t=0}inside(t,e,i){for(let s of this.rects)if(t>s.x0-i*.3&&t<s.x1+i*.3&&e<s.y1-.1+i*.35&&e>s.y0-.5)return!0;return!1}sync(t){if(this.t+=t,this.mat.uniforms.t.value=this.t,Math.random()<t*3*this.rects.length){let e=this.rects[Math.random()*this.rects.length|0];at.fx.spawn(e.x0+Math.random()*(e.x1-e.x0),e.y1-.05,.1,0,1.2,0,.07,"#ffb347",.6,.6)}}save(){return{alive:!0,b:[]}}},Mf=class extends un{constructor(t,e,i,s,r){super(t),Vn(),Object.assign(this,{x:e,y:i,a:tm(s),spin:r?.6:0,len:0}),t.ground.createFixture({shape:new Cr(.24,.24,{x:e,y:i},0),friction:.5,filterCategoryBits:oe.TERRAIN,userData:"gun"}),this.obj=new Ht,this.obj.position.set(e,i,-.8),t.group.add(this.obj);let o=new ct(new Ke(.52,.52,1.1),Lt.dark);this.obj.add(o),this.head=new Ht,this.obj.add(this.head);let a=new ct(new Ne(.1,.15,.5,14),Lt.metal);a.rotation.z=-Math.PI/2,a.position.x=.3,this.head.add(a);let l=new ct(new ge(.08,12,8),Lt.red);if(l.position.x=.55,this.head.add(l),r){let c=new ct(new sn(.3,.05,8,24),Lt.metal);c.position.z=.56,this.obj.add(c)}this.beam=new ct(new Ne(1,1,1,10,1,!0),Lt.beam),this.beam.renderOrder=4,this.core=new ct(new Ne(1,1,1,8,1,!0),Lt.beamCore),this.hit=new ct(new Xi(1,1),Lt.glow),this.hit.renderOrder=6,t.group.add(this.beam,this.core,this.hit),this.ex=e,this.ey=i}save(){return{alive:!0,b:[],a:this.a}}load(t){this.a=t.a}step(t){this.a+=this.spin*t;let e=Math.cos(this.a),i=Math.sin(this.a),s=this.x,r=this.y,o=1,a=null;this.g.world.rayCast({x:s,y:r},{x:s+e*40,y:r+i*40},(l,c,h,f)=>l.getFilterCategoryBits()&(oe.BLOB|oe.GERM|oe.BEE)||l.getUserData()==="gun"?-1:(f<o&&(o=f,a=l.getUserData()),f)),this.sx=s,this.sy=r,this.ex=s+e*40*o,this.ey=r+i*40*o,a instanceof Eo&&a.ignite();for(let l of this.g.living()){let c=l.center(),h=ei((c.x-s)*e+(c.y-r)*i,0,40*o);Math.hypot(c.x-s-e*h,c.y-r-i*h)<l.reach(c)*.8&&this.g.hurt(l,"laser")}}sync(t){let e=this.ex-this.sx,i=this.ey-this.sy,s=Math.hypot(e,i),r=Math.atan2(i,e);this.head.rotation.z=this.a;let o=.07+Math.sin(performance.now()/40)*.012;for(let[a,l]of[[this.beam,o],[this.core,.022]])a.position.set(this.sx+e/2,this.sy+i/2,-.8),a.rotation.z=r-Math.PI/2,a.scale.set(l,s,l);this.hit.position.set(this.ex,this.ey,-.8+.5),this.hit.scale.setScalar(.7+Math.random()*.3),Math.random()<t*14&&at.fx.spawn(this.ex,this.ey,-.8+.3,(Math.random()-.5)*3,Math.random()*3,.5,.035,"#ffcf6a",.35)}},Af=class extends un{constructor(t,e,i,s){super(t),Vn(),Object.assign(this,{x:e,y:i,d:s,lanes:[0,0,0],t:0});let r=tm(s);t.ground.createFixture({shape:new Cr(.22,.45,{x:e,y:i},r),friction:.5,filterCategoryBits:oe.TERRAIN,userData:"fan"}),this.obj=new Ht,this.obj.position.set(e,i,-.8),t.group.add(this.obj);let o=new ct(new Ke(.9,.9,1.2),Lt.metal);this.obj.add(o);let a=new ct(new sn(.36,.05,10,28),Lt.dark);a.position.z=.61,this.obj.add(a);let l=new ct(new ps(.36,28),Lt.hole);l.position.z=.605,this.obj.add(l),this.blades=new Ht,this.blades.position.z=.64,this.obj.add(this.blades);for(let f=0;f<4;f++){let u=new ct(new ge(1,12,8),Lt.fanBlade);u.scale.set(.09,.17,.03),u.position.y=.17;let d=new Ht;d.rotation.z=f/4*So,u.rotation.y=.4,d.add(u),this.blades.add(d)}let c=new ct(new ge(.07,12,8),Lt.red);c.position.z=.66,this.obj.add(c);let h=new ct(new Pi(.16,.26,4),new $e({color:"#ffffff"}));h.position.set(s[0]*.3,s[1]*.3,.68),h.rotation.z=r-Math.PI/2,this.obj.add(h)}save(){return{alive:!0,b:[]}}step(t){let[e,i]=this.d,s=-i,r=e,o=this.x+e*.3,a=this.y+i*.3,l=6.5;this.lanes=[-.3,0,.3].map(c=>{let h=o+s*c,f=a+r*c,u=1;return this.g.world.rayCast({x:h,y:f},{x:h+e*l,y:f+i*l},(d,p,g,_)=>{let m=d.getUserData();return d.getFilterCategoryBits()&(oe.BLOB|oe.GERM|oe.BEE)||m&&m.blockWind===!1?-1:(_<u&&(u=_),_)}),u*l});for(let c of this.g.windTargets()){let h=c.center(),f=(h.x-o)*e+(h.y-a)*i,u=(h.x-o)*s+(h.y-a)*r;if(Math.abs(u)>.7||f<-.2)continue;let d=this.lanes[u<-.15?0:u>.15?2:1];if(f>d)continue;let p=c.velocity?c.velocity():{x:0,y:0},g=p.x*s+p.y*r,_=p.x*e+p.y*i,m=11*(1-.5*f/l)-Math.max(0,_-5)*3,x=g*2.5+u*9;c.push(e*m-s*x,13+i*m-r*x)}}sync(t){this.t+=t,this.blades.rotation.z=-this.t*18;let[e,i]=this.d,s=-i,r=e;if(Math.random()<t*22){let o=Math.random()*3|0,a=(o-1)*.3+(Math.random()-.5)*.25,l=this.lanes[o],c=6;l>.4&&at.fx.spawn(this.x+e*.4+s*a,this.y+i*.4+r*a,-.8+.4,e*c,i*c,0,.06,"#ffffff",l/c,0,!1)}}},Sf=class extends un{constructor(t,e,i,s,r,o){super(t),Vn(),Object.assign(this,{x:e,y:i,d:s,kind:r,pair:o,other:null,queue:[]});let a=tm(s);t.ground.createFixture({shape:new Cr(.3,.46,{x:e-s[0]*.05,y:i-s[1]*.05},a),friction:.5,filterCategoryBits:oe.TERRAIN,userData:"pipe"}),this.mx=e+s[0]*.4,this.my=i+s[1]*.4,this.obj=new Ht,this.obj.position.set(e,i,-.8),this.obj.rotation.z=a,t.group.add(this.obj);let l=Lt.pipe[o%3],c=new ct(new Ne(.42,.42,.7,28,1,!0),l);c.rotation.z=Math.PI/2,this.obj.add(c);let h=new ct(new sn(.44,.09,10,28),l);h.rotation.y=Math.PI/2,h.position.x=.36,this.obj.add(h);let f=new ct(new ps(.4,24),Lt.hole);f.rotation.y=Math.PI/2,f.position.x=.1,this.obj.add(f);let u=new ct(new Pi(.14,.26,3),new $e({color:"#ffffff"}));u.rotation.z=r==="in"?Math.PI/2:-Math.PI/2,u.position.set(0,0,.58),this.obj.add(u),this.t=0}save(){return{alive:!0,b:[],q:this.queue.map(t=>[t.e.id,t.t])}}load(t){this.queue=(t.q||[]).map(([e,i])=>{let s=this.g.ents[e];return s.setTransit(!0),{e:s,t:i}})}step(t){if(!(this.kind!=="in"||!this.other)){for(let e of this.g.travellers()){if(e.transit)continue;let i=e.center();Math.hypot(i.x-this.mx,i.y-this.my)<.5+e.reach(i)*.5&&(e.setTransit(!0),this.queue.push({e,t:.45}),this.g.sfx("suck"),at.fx.burst(this.mx,this.my,-.8+.4,8,3,.07,["#ffffff","#c8f7ff"],.5,0))}for(let e=this.queue.length-1;e>=0;e--){let i=this.queue[e];if(i.t-=t,i.t>0)continue;let s=this.other,r=i.e.reach?i.e.reach(i.e.center()):.4;if(!i.e.alive){this.queue.splice(e,1);continue}i.e.moveTo(s.mx+s.d[0]*(r+.15),s.my+s.d[1]*(r+.15),s.d[0]*5.5,s.d[1]*5.5),i.e.setTransit(!1),this.queue.splice(e,1),this.g.sfx("pop"),at.fx.burst(s.mx,s.my,-.8+.4,10,4,.08,["#ffffff","#d6fbff"],.6,.3)}}}sync(t){if(this.t+=t,this.kind==="in"&&Math.random()<t*8){let e=Math.random()*So;at.fx.spawn(this.mx+Math.cos(e)*.9,this.my+Math.sin(e)*.9,-.8+.3,-Math.cos(e)*2,-Math.sin(e)*2,0,.04,"#ffffff",.4,0)}}},wf=class extends un{constructor(t,e,i){super(t),Vn(),this.x=e,this.y=i,t.ground.createFixture({shape:new Vi({x:e,y:i},.34),friction:.5,filterCategoryBits:oe.TERRAIN,userData:"hive"}),this.obj=new Ht,this.obj.position.set(e,i,-.8),t.group.add(this.obj);for(let r=0;r<4;r++){let o=new ct(new Ne(.42-Math.abs(r-1.5)*.08,.42-Math.abs(r-1.5)*.08,.2,6),Lt.hive);o.position.y=(r-1.5)*.19,o.scale.z=1.3,this.obj.add(o)}let s=new ct(new ps(.11,16),Lt.hole);s.position.set(0,-.05,.5),this.obj.add(s)}save(){return{alive:!0,b:[]}}},Ga=class extends Rr{constructor(t,e,i){super(t),Vn(),this.phase=0,this.timer=Math.random()*.4,this.dir=[0,1],this.t=Math.random()*5,this.blockWind=!1,this.body=t.world.createBody({type:"dynamic",position:{x:e,y:i},allowSleep:!1,gravityScale:0,linearDamping:1.4,fixedRotation:!0}),this.body.createFixture({shape:new Vi(.13),density:1,friction:.2,restitution:.4,filterCategoryBits:oe.BEE,filterMaskBits:oe.TERRAIN|oe.PROP,userData:this}),this.obj=new Ht,t.group.add(this.obj);let s=new ct(new ge(.15,14,10),Lt.bee);s.scale.set(1.25,1,1),this.obj.add(s);for(let o of[-.06,.06]){let a=new ct(new sn(.135,.028,6,16),Lt.dark);a.rotation.y=Math.PI/2,a.position.x=o,this.obj.add(a)}let r=new ct(new ge(.04,8,6),Lt.dark);r.position.set(.15,.04,.08),this.obj.add(r),this.wings=[-1,1].map(o=>{let a=new ct(new ps(.12,12),Lt.wing);return a.position.set(-.02,.15,o*.05),a.scale.set(1,.6,1),this.obj.add(a),a})}reach(){return .13}velocity(){let t=this.body.getLinearVelocity();return{x:t.x,y:t.y}}save(){return{...super.save(),phase:this.phase,timer:this.timer,dir:this.dir}}load(t){super.load(t),t.alive&&Object.assign(this,{phase:t.phase,timer:t.timer,dir:t.dir})}kill(){this.alive&&(this.last=this.center(),this.vanish())}step(t){if(!this.alive)return;let e=this.center(),i=this.g.nearestPlayer(e);if(this.timer-=t,this.timer<=0)if(this.phase=(this.phase+1)%2,this.phase===0){let a=0,l=1;if(i){let h=i.center();a=h.x-e.x,l=h.y-e.y}let c=Math.atan2(l,a)+(this.g.rand()-.5)*1.8;this.dir=[Math.cos(c),Math.sin(c)],this.timer=.5}else this.timer=.28;let s=this.phase===0?16:-9;this.push(this.dir[0]*s,this.dir[1]*s);let r=this.body.getLinearVelocity(),o=Math.hypot(r.x,r.y);o>4.2&&this.body.setLinearVelocity({x:r.x*4.2/o,y:r.y*4.2/o})}sync(t){if(!this.alive)return;this.t+=t,super.sync(t);let e=this.body.getLinearVelocity();this.obj.rotation.z=0,this.obj.scale.x=e.x<0?-1:1,this.obj.position.z=-.8+.2+Math.sin(this.t*7)*.05;for(let i of this.wings)i.rotation.x=Math.sin(this.t*90)*.9}};var _w="#X%~",_c=n=>n*.5+.5/2,Tf=n=>16-(n*.5+.5/2),gw=(n,t)=>({x:_c(n),y:Tf(t)});function yw(n){let t=n.g.split(`
`).filter(e=>e.length).map(e=>e.padEnd(18," ").slice(0,18));if(t.length!==32)throw new Error("level rows "+t.length);return t}var Cf=class{constructor(t={}){this.hooks=t,this.group=new Ht,at.level.add(this.group),this.world=null}load(t,e={}){this.dispose();let i=yw(t),s=(y,M)=>i[ei(M,0,31)][ei(y,0,17)];this.lv=t,this.rows=i,this.skin=e.skin,this.demo=!!e.demo,this.ents=[],this.groupSeq=0,this.t=0,this.state="play",this.endT=0,this.cause=null,this.acc=0,this.stroke=null,this.colT=0,this.undoStack=e.undo||[],this.seed=12345,this.hintStep=0,this.world=new za({gravity:{x:0,y:-13}}),this.ground=this.world.createBody();let r=e.view||{x0:-.5,x1:9+.5,y0:-.5,y1:16+.5},o=Math.floor(ei(r.x0-.4,-20,-.6)/.1)*.1,a=Math.ceil(ei(r.x1+.4,9+.6,29)/.1)*.1,l=Math.floor(ei(r.y0-.4,-10,-.6)/.1)*.1,c=Math.ceil(ei(r.y1+.4,16+.6,21)/.1)*.1,h=Math.round((a-o)/.1)+1,f=Math.round((c-l)/.1)+1;this.bounds={x0:o,y0:l,x1:o+(h-1)*.1,y1:l+(f-1)*.1};let u=new ka(o,l,h,f),d=new ka(o,l,h,f),p=new ka(o,l,h,f),g=i.map(y=>[...y].map(()=>!1));for(let y=0;y<18;y++)for(let M=0;M<32&&!_w.includes(i[M][y]);M++)g[M][y]=!0;for(let y=0;y<f;y++)for(let M=0;M<h;M++){let R=o+M*.1,I=l+y*.1,B=Math.floor(R/.5),D=Math.floor((16-I)/.5),L=y*h+M,U=s(B,D);u.v[L]=U==="#"?1:0,d.v[L]=U==="X"?1:0,p.v[L]=g[ei(D,0,31)][ei(B,0,17)]?0:1}u.blur(2,2),d.blur(2,2),p.blur(2,2),this.sandF=u;let _=[...t.dirs||[]],m={in:[],out:[]},x=[],w=[],b=(y,M)=>{let R=_.length?{u:[0,1],d:[0,-1],l:[-1,0],r:[1,0]}[_.shift()]:null;if(R)return R;for(let[I,B,D]of[[0,1,[0,1]],[-1,0,[1,0]],[1,0,[-1,0]],[0,-1,[0,-1]]])if("#X%".includes(s(y+I,M+B)))return D;return[0,1]};this.players=[],this.germs=[],this.babies=[],this.bees=[],this.lasers=[],this.fans=[],this.pipes=[],this.bombs=[],this.props=[],this.spikes=[];let S=i.map(y=>[...y].map(()=>!1)),E=(y,M,R)=>{let I=y;for(;I+1<18&&R.includes(i[M][I+1]);)I++;for(let B=y;B<=I;B++)S[M][B]=!0;return I};for(let y=0;y<32;y++)for(let M=0;M<18;M++){if(S[y][M])continue;let R=i[y][M],I=_c(M),B=Tf(y);if(R in Ru)this.carve(I,B,I,B,Ru[R]+.1),this.players.push(new dc(this,I,B,Ru[R],"player"));else if(R==="n")this.carve(I,B,I,B,mp+.1),this.babies.push(new dc(this,I,B,mp,"baby"));else if(R in Cu)this.carve(I,B,I,B,Cu[R]+.08),this.germs.push(new Ha(this,I,B,Cu[R]));else if(R==="C")this.carve(I,B,I,B,.62),this.props.push(new pc(this,I,B));else if(R==="O")this.carve(I,B,I,B,.55),this.props.push(new gf(this,I,B));else if(R==="B"){this.carve(I,B,I,B,.4);let D=new Eo(this,I,B);this.bombs.push(D),this.props.push(D)}else if(R==="*")this.carve(I,B,I,B,.42),this.spikes.push(new vf(this,I,B));else if(R==="L"||R==="R")this.carve(I,B,I,B,.36),this.lasers.push(new Mf(this,I,B,b(M,y),R==="R"));else if(R==="F")this.carve(I,B,I,B,.5),this.fans.push(new Af(this,I,B,b(M,y)));else if(R==="I"||R==="U"){this.carve(I,B,I,B,.5);let D=R==="I"?"in":"out",L=new Sf(this,I,B,b(M,y),D,m[D].length);m[D].push(L),this.pipes.push(L)}else if(R==="h"){this.carve(I,B,I,B,.5),new wf(this,I,B);for(let D=0;D<3;D++){let L=D/3*Math.PI*2+.5;this.bees.push(new Ga(this,I+Math.cos(L)*.62,B+Math.sin(L)*.62))}}else if(R==="="||R==="-"||R==="+"||R==="x"){let D=R==="x"?"x":R==="="?"=":"-+",L=E(M,y,D),U=_c(M)-.25,H=_c(L)+.25,X=(U+H)/2,K=H-U;if(this.carve(U+.15,B,H-.15,B,.3),R==="x")this.carve(X,B,X,B,K/2+.1),this.props.push(new yf(this,X,B,K));else{let z=i[y].slice(M,L+1).indexOf("+");this.props.push(new mc(this,X,B,K,D==="-+"&&z>=0?{x:_c(M+z),y:B}:null))}}else if(R==="|"){let D=y;for(;D+1<32&&i[D+1][M]==="|";)D++;for(let X=y;X<=D;X++)S[X][M]=!0;let L=Tf(D)-.25,U=Tf(y)+.25;this.carve(I,L+.15,I,U-.15,.3);let H=new mc(this,I,(L+U)/2,U-L,null);H.body.setTransform(H.body.getPosition(),Math.PI/2),this.props.push(H)}else R==="%"?x.push([I,B]):R==="~"&&w.push([M,y])}x.length&&(this.bricks=new xf(this,x)),w.length&&(this.lava=new bf(this,this.lavaRects(w))),m.in.forEach((y,M)=>{y.other=m.out[M]||null});let T=this.bounds;this.ground.createFixture({shape:new Js([{x:T.x0,y:T.y0},{x:T.x1,y:T.y0},{x:T.x1,y:T.y1+3},{x:T.x0,y:T.y1+3}],!0),friction:.6,filterCategoryBits:oe.TERRAIN,userData:"edge"}),this.terrain=new ff(u,d,p,this.ground,e.mats,this.group),this.frame(),this.world.on("begin-contact",y=>{let M=y.getFixtureA().getUserData(),R=y.getFixtureB().getUserData();for(let[I,B]of[[M,R],[R,M]])I instanceof Eo&&I.armed&&B!=="sand"&&(I.hit=!0)}),this.hints=(t.h||[]).map(y=>y.trim().split(/\s+/).map(M=>{let[R,I]=M.split(",").map(Number);return gw(R,I)})),e.snap&&this.restore(e.snap)}lavaRects(t){let e=this.bounds,i=[],s=new Map;for(let[o,a]of t)s.has(a)||s.set(a,[]),s.get(a).push(o);for(let[o,a]of s){a.sort((l,c)=>l-c);for(let l=0;l<a.length;){let c=l;for(;c+1<a.length&&a[c+1]===a[c]+1;)c++;i.push({c0:a[l],c1:a[c],r0:o,r1:o}),l=c+1}}i.sort((o,a)=>o.c0-a.c0||o.r0-a.r0);let r=[];for(let o of i){let a=r.find(l=>l.c0===o.c0&&l.c1===o.c1&&l.r1===o.r0-1);a?a.r1=o.r1:r.push({...o})}return r.map(o=>({x0:o.c0===0?e.x0:o.c0*.5,x1:o.c1===17?e.x1:(o.c1+1)*.5,y0:o.r1===31?e.y0:16-(o.r1+1)*.5,y1:16-o.r0*.5}))}frame(){let t=this.bounds,e=new Jt({color:"#2b2622",roughness:1}),i=60;for(let[s,r,o,a]of[[t.x0-i/2,(t.y0+t.y1)/2,i,200],[t.x1+i/2,(t.y0+t.y1)/2,i,200],[(t.x0+t.x1)/2,t.y0-i/2,t.x1-t.x0,i]]){let l=new ct(new Ke(o,a,1.6+.3),e);l.position.set(s,r,-1.6/2+.15),this.group.add(l)}}carve(t,e,i,s,r){let o=this.sandF,{nx:a,ny:l,x0:c,y0:h,v:f}=o,u=r+.12,d=Math.max(0,Math.floor((Math.min(t,i)-u-c)/.1)),p=Math.min(a-1,Math.ceil((Math.max(t,i)+u-c)/.1)),g=Math.max(0,Math.floor((Math.min(e,s)-u-h)/.1)),_=Math.min(l-1,Math.ceil((Math.max(e,s)+u-h)/.1)),m=i-t,x=s-e,w=m*m+x*x||1e-9;for(let b=g;b<=_;b++)for(let S=d;S<=p;S++){let E=c+S*.1,T=h+b*.1,y=ei(((E-t)*m+(T-e)*x)/w,0,1),M=Math.hypot(E-t-m*y,T-e-x*y),R=ei((M-r+.08)/.16,0,1),I=b*a+S;f[I]=Math.min(f[I],R*R*(3-2*R))}}dispose(){this.world&&(this.terrain?.dispose(),this.group.traverse(t=>{t.geometry&&!t.geometry.userData?.shared&&t.geometry.dispose()}),this.group.clear(),at.fx.clear(),at.glow.clear(),this.world=null,this.ents=[],this.bricks=this.lava=null)}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}sfx(t,e){this.hooks.sfx?.(t,e)}alivePlayers(){return this.players.filter(t=>t.alive)}clear(t,e){let i=!1;return this.world.rayCast(t,e,s=>s.getFilterCategoryBits()&oe.TERRAIN?(i=!0,0):-1),!i}living(){return[...this.players,...this.babies,...this.germs,...this.bees].filter(t=>t.alive&&!t.transit)}travellers(){return[...this.players,...this.babies,...this.germs,...this.bombs].filter(t=>t.alive)}windTargets(){return[...this.players,...this.babies,...this.germs,...this.props].filter(t=>t.alive&&!t.transit&&t.push&&!t.blockWind)}nearestPlayer(t){let e=null,i=1e9;for(let s of this.players)if(s.alive&&!s.transit){let r=s.center(),o=Math.hypot(r.x-t.x,r.y-t.y);o<i&&(i=o,e=s)}return e}maxR(){return Math.max(.3,...this.alivePlayers().map(t=>t.R))}brush(){return ei(.05+.95*this.maxR(),.48,.95)}strokeStart(t,e){if(this.state!=="play"||this.demo)return!1;this.undoStack.push(this.snapshot()),this.undoStack.length>20&&this.undoStack.shift();let i=this.players.find(s=>s.alive&&!s.transit&&Math.hypot(s.center().x-t,s.center().y-e)<s.R+.25);return this.stroke={x:t,y:e,y0:e,oy:i?Math.min(0,i.center().y-e):0},this.stroke.y=this.lift(e),this.digTo(t,this.stroke.y),!0}lift(t){let e=this.stroke;return t+e.oy*ei(e.y0+1-t,0,1)}strokeMove(t,e){this.stroke&&this.digTo(t,this.lift(e))}strokeEnd(){this.stroke&&(this.stroke=null,this.terrain.rebuild(!0))}digTo(t,e){let i=this.stroke,s=this.brush(),r=Math.hypot(t-i.x,e-i.y),o=Math.max(1,Math.ceil(r/.12)),a=0,l=i.x,c=i.y;for(let h=1;h<=o;h++){let f=i.x+(t-i.x)*h/o,u=i.y+(e-i.y)*h/o;a+=this.terrain.dig(l,c,f,u,s),l=f,c=u}r===0&&(a+=this.terrain.dig(t,e,t,e,s)),i.x=t,i.y=e,a>.002&&(this.lv&&this.hooks.dust)?.(t,e,a)}update(t){this.acc+=Math.min(t,.1);let e=0;for(;this.acc>=Tu&&e<10;)this.acc-=Tu,this.stepOnce(),e++;e===10&&(this.acc=0)}stepOnce(){let t=Tu;this.t+=t,this.stroke&&(this.colT+=t,this.colT>.08&&(this.colT=0,this.terrain.rebuild(!0)));for(let e of this.ents)e.alive&&e.step(t);if(this.tilt)for(let e of this.players)e.alive&&!e.transit&&e.push(this.tilt,0);this.world.step(t,8,3),this.rules(t)}rules(t){let e=this.players.filter(r=>r.alive&&!r.transit),i=this.germs.filter(r=>r.alive&&!r.transit),s=this.maxR();for(let r of e)if(r.alive){for(let o of i){if(!o.alive||!r.alive)continue;let a=o.center();if(r.touches(a,o.r))o.r<r.R*ba?this.eat(r,o):o.r*ba>r.R&&this.germEats(o,r);else if(o.r<r.R*ba&&r.touches(a,o.r+.35)&&this.clear(a,r.center())){let l=r.center(),c=Math.hypot(l.x-a.x,l.y-a.y)||1,h=o.body.getMass();o.body.applyForceToCenter({x:(l.x-a.x)/c*22*h,y:(l.y-a.y)/c*22*h- -13*h*.6}),r.mood==="idle"&&(r.mood="drool",r.moodT=.4)}}for(let o of e)o===r||!o.alive||!r.alive||r.touchesBlob(o)&&this.merge(r,o)}for(let r of this.babies)if(!(!r.alive||r.transit)){for(let o of i)if(o.alive&&r.touches(o.center(),o.r)){o.grow($l*r.R*r.R),o.mood="laugh",o.moodT=1.5,r.kill(),r.suck={t:0,to:()=>o.alive?o.center():r.last},this.sfx("gulp"),this.lose("baby");break}}for(let r of this.living()){let o=r.center(),a=r.reach(o);if(this.lava?.inside(o.x,o.y,a)){this.hurt(r,"lava");continue}for(let l of this.spikes)if(r.touches?r.touches(l,l.r):Math.hypot(o.x-l.x,o.y-l.y)<a+l.r+.03){this.hurt(r,"spike");break}}for(let r of this.bees){if(!r.alive)continue;let o=r.center();for(let a of[...e,...this.babies])a.alive&&!a.transit&&a.touches(o,.12)&&this.hurt(a,"bee")}for(let r of this.germs)r.alive&&(r.danger+=((r.r>s*ba?1:0)-r.danger)*Math.min(1,t*6));this.state==="play"&&this.germs.every(r=>!r.alive)&&this.cause===null&&e.length&&this.win(),this.endT>0&&(this.endT-=t,this.endT<=0&&this.hooks.end?.(this.state,this.cause))}eat(t,e){e.kill(),e.suck={t:0,to:()=>t.alive?t.mouth?.()||t.center():e.last},t.grow($l*e.r*e.r,.28),t.mood="chew",t.moodT=.7,this.sfx("gulp"),at.glow.add(e.last.x,e.last.y,-.8+.6,1.4,"#9effe0",.35,1.6)}germEats(t,e){e.kill(),e.suck={t:0,to:()=>t.alive?t.center():e.last},t.grow($l*e.R*e.R),t.mood="laugh",t.moodT=2,this.sfx("gulp"),this.lose("eaten")}merge(t,e){let[i,s]=t.R>=e.R?[t,e]:[e,t];s.kill(),s.suck={t:0,to:()=>i.alive?i.center():s.last},i.grow(s.R*s.R*1.05,.25),i.mood="happy",i.moodT=.8,this.sfx("merge"),at.glow.add(s.last.x,s.last.y,-.8+.6,2,"#d8b8ff",.4,1.8)}hurt(t,e){if(!t.alive)return;t.kill();let i=t.last||t.center(),s=t instanceof Ha?["#25c7a5","#bff5e8","#178a74"]:t instanceof Ga?["#ffd23a","#262a36"]:t.kind==="baby"?["#ff8cc6","#ffd1e8"]:[t.mat?.color.getStyle()||"#8a4dff","#d9c2ff","#ffffff"];e==="lava"?(at.fx.burst(i.x,i.y,-.8+.3,16,3,.12,["#ffb347","#ff6a00","#555555"],1.2,-.3),this.sfx("sizzle")):e==="laser"?(at.fx.burst(i.x,i.y,-.8+.3,18,5,.09,["#ff3048","#ffd0d0",...s],.9),this.sfx("zap")):(at.fx.burst(i.x,i.y,-.8+.3,22,6,.11,s,1),this.sfx("pop")),at.glow.add(i.x,i.y,-.8+.6,2.2,e==="lava"?"#ff8a30":"#ffffff",.3,1.5),!(t instanceof Ga)&&(t.obj&&(t.obj.visible=!1),t.shadow&&(t.shadow.visible=!1),this.lose(t instanceof Ha?"germ":t.kind==="baby"?"baby":e))}explode(t){if(!t.alive)return;let e=t.center();t.vanish();let i=1.5;this.terrain.dig(e.x,e.y,e.x,e.y,1.25),this.terrain.rebuild(!0),this.bricks?.blast(e.x,e.y,i+.3);for(let s of this.living()){let r=s.center();Math.hypot(r.x-e.x,r.y-e.y)<i+s.reach(r)*.3&&this.hurt(s,"bomb")}for(let s of this.props)if(s.alive&&s!==t){let r=s.center(),o=Math.hypot(r.x-e.x,r.y-e.y);if(s instanceof Eo&&o<i+.2){s.ignite(),s.fuse=.15;continue}if(s instanceof pc&&o<i){s.smash(["#c98a4b","#7a4a22","#e0b07a"]);continue}if(o<3.2){let a=(1-o/3.2)*9*s.body.getMass();s.body.applyLinearImpulse({x:(r.x-e.x)/(o||1)*a,y:(r.y-e.y)/(o||1)*a+a*.3},s.body.getWorldCenter(),!0)}}at.fx.burst(e.x,e.y,-.8+.5,30,8,.14,["#ffb347","#ff5a1f","#ffe08a","#4a4a4a"],1,.6),at.fx.burst(e.x,e.y,-.8+.3,16,3,.22,["#6b6b6b","#8a8a8a","#4d4d4d"],1.6,-.15),at.glow.add(e.x,e.y,-.8+.8,5,"#ffc06a",.45,1.5),at.glow.add(e.x,e.y,-.8+.9,2.5,"#ffffff",.2,1.3),at.shake=Math.max(at.shake,1),this.sfx("boom")}win(){this.state="won",this.endT=1.9;for(let t of this.alivePlayers())t.mood="happy",t.moodT=99;for(let t of this.babies)t.alive&&(t.mood="happy",t.moodT=99);this.sfx("win")}lose(t){if(this.state==="play"){this.state="lost",this.cause=t,this.endT=1.3,this.stroke=null;for(let e of this.alivePlayers())e.mood="scared",e.moodT=99;this.sfx("lose")}}snapshot(){return{t:this.t,seed:this.seed,sand:this.terrain.sand.v.slice(),ents:this.ents.map(t=>t.save()),hint:this.hintStep}}restore(t){this.terrain.sand.v.set(t.sand),this.terrain.markDirty(0,0,this.terrain.sand.nx,this.terrain.sand.ny),this.terrain.rebuild(!0),this.ents.forEach((e,i)=>e.load(t.ents[i])),this.t=t.t,this.seed=t.seed,this.hintStep=t.hint}sync(t){this.terrain.rebuild(!1);let e=this.germs.filter(i=>i.alive);for(let i of[...this.players,...this.babies]){if(!i.alive)continue;i.moodT=(i.moodT||0)-t;let s=i.center(),r=null,o=1e9;for(let a of e){let l=a.center(),c=Math.hypot(l.x-s.x,l.y-s.y)-a.r-i.R;c<o&&(o=c,r=a)}if(r){let a=r.center(),l=Math.hypot(a.x-s.x,a.y-s.y)||1;i.look=[(a.x-s.x)/l,(a.y-s.y)/l]}else i.look=[0,-.2];i.moodT<=0&&(i.mood=!r||o>2.2?"idle":i.kind==="baby"||r.r>i.R*ba?"scared":"drool")}for(let i of e){i.moodT=(i.moodT||0)-t;let s=i.center(),r=this.nearestPlayer(s)||this.babies.find(o=>o.alive);if(r){let o=r.center(),a=Math.hypot(o.x-s.x,o.y-s.y)||1;i.look=[(o.x-s.x)/a,(o.y-s.y)/a],i.moodT<=0&&(i.mood=i.danger<.5&&a<2.6?"scared":"idle")}}for(let i of this.ents)i.sync(t)}hintDone(t){let e=this.hints[t];if(!e)return!0;let i=0,s=0;for(let r=0;r<e.length-1;r++){let o=e[r],a=e[r+1],l=Math.max(1,Math.ceil(Math.hypot(a.x-o.x,a.y-o.y)/.3));for(let c=0;c<l;c++){let h=o.x+(a.x-o.x)*c/l,f=o.y+(a.y-o.y)*c/l;i++,this.terrain.isSolid(h,f)||s++}}return s>=i*.85}settled(){for(let t of[...this.players,...this.germs,...this.babies,...this.props])if(t.alive&&!t.transit&&t.velocity){let e=t.velocity();if(Math.hypot(e.x,e.y)>.12)return!1}for(let t of this.props)if(t.alive&&t.body){let e=t.body.getLinearVelocity();if(Math.hypot(e.x,e.y)>.12||Math.abs(t.body.getAngularVelocity())>.15)return!1}return!this.pipes.some(t=>t.queue.length)}};var dy={dig:["\u0627\u062D\u0641\u0631 \u0628\u0625\u0635\u0628\u0639\u0643","\u0627\u0631\u0633\u0645 \u0639\u0644\u0649 \u0627\u0644\u0631\u0645\u0644 \u0648\u0628\u0648\u0628\u0648 \u064A\u0646\u0632\u0644 \u064A\u0627\u0643\u0644 \u0627\u0644\u062C\u0631\u062B\u0648\u0645\u0629"],size:["\u0627\u0644\u0635\u063A\u064A\u0631 \u0623\u0648\u0644","\u0628\u0648\u0628\u0648 \u064A\u0627\u0643\u0644 \u0627\u0644\u0623\u0635\u063A\u0631 \u0645\u0646\u0647 \u0628\u0633\u060C \u0648\u0643\u0644 \u0645\u0627 \u064A\u0627\u0643\u0644 \u064A\u0643\u0628\u0631. \u0627\u0644\u062C\u0631\u062B\u0648\u0645\u0629 \u0627\u0644\u062D\u0645\u0631\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646\u0647\u060C \u0641\u062E\u0644\u0651\u064A\u0647 \u064A\u0627\u0643\u0644 \u0627\u0644\u0635\u063A\u0627\u0631 \u0623\u0648\u0644"],rock:["\u0627\u0644\u0635\u062E\u0631 \u0645\u0627 \u064A\u0646\u062D\u0641\u0631","\u0627\u0644\u0635\u062E\u0631 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0642\u0648\u064A. \u0627\u062D\u0641\u0631 \u062C\u0646\u0628\u0647 \u062D\u062A\u0649 \u064A\u0644\u0641 \u0628\u0648\u0628\u0648 \u0645\u0646 \u062D\u0648\u0644\u0647"],merge:["\u0628\u0648\u0628\u0648 \u0648\u0628\u0648\u0628\u0648","\u0644\u0645\u0651\u0627 \u064A\u062A\u0644\u0627\u0642\u0648\u0646 \u064A\u0635\u064A\u0631\u0648\u0646 \u0628\u0648\u0628\u0648 \u0648\u0627\u062D\u062F \u0623\u0643\u0628\u0631"],roll:["\u0627\u0644\u062C\u0631\u0627\u062B\u064A\u0645 \u062A\u062A\u062F\u062D\u0631\u062C","\u0627\u062D\u0641\u0631 \u062A\u062D\u062A \u0627\u0644\u062C\u0631\u062B\u0648\u0645\u0629 \u0648\u0647\u064A \u062A\u0646\u0632\u0644 \u0644\u0628\u0648\u0628\u0648"],lava:["\u0627\u0646\u062A\u0628\u0647 \u0645\u0646 \u0627\u0644\u062D\u0645\u0645","\u0627\u0644\u062D\u0645\u0645 \u062A\u062D\u0631\u0642 \u0628\u0648\u0628\u0648 \u0648\u0627\u0644\u062C\u0631\u0627\u062B\u064A\u0645. \u0625\u0630\u0627 \u0648\u0642\u0639\u062A \u062C\u0631\u062B\u0648\u0645\u0629 \u0628\u064A\u0647\u0627 \u062A\u062E\u0633\u0631"],spike:["\u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0634\u0648\u0643\u064A\u0629","\u0627\u0644\u0634\u0648\u0643 \u064A\u0641\u0642\u0651\u0639 \u0628\u0648\u0628\u0648. \u0627\u0628\u0639\u062F \u0639\u0646\u0647"],baby:["\u0627\u062D\u0645\u064A \u0627\u0644\u0635\u063A\u064A\u0651\u0631","\u0627\u0644\u0635\u063A\u064A\u0651\u0631 \u0627\u0644\u0648\u0631\u062F\u064A \u0635\u062F\u064A\u0642 \u0628\u0648\u0628\u0648. \u0644\u0627 \u062A\u062E\u0644\u0651\u064A \u0627\u0644\u062C\u0631\u0627\u062B\u064A\u0645 \u062A\u0648\u0635\u0644\u0647"],wood:["\u0627\u0644\u062E\u0634\u0628 \u064A\u062A\u062D\u0631\u0643","\u0627\u0644\u062E\u0634\u0628 \u0645\u0627 \u064A\u0646\u062D\u0641\u0631\u060C \u0628\u0633 \u064A\u0645\u064A\u0644 \u0648\u064A\u0637\u064A\u062D. \u0628\u0648\u0628\u0648 \u064A\u062A\u0632\u062D\u0644\u0642 \u0639\u0644\u064A\u0647"],crate:["\u0627\u0644\u0635\u0646\u062F\u0648\u0642","\u0627\u062D\u0641\u0631 \u062A\u062D\u062A \u0627\u0644\u0635\u0646\u062F\u0648\u0642 \u0648\u0647\u0648 \u064A\u0637\u064A\u062D"],boulder:["\u0627\u0644\u0635\u062E\u0631\u0629 \u0627\u0644\u0645\u062F\u0648\u0631\u0629","\u0627\u0644\u0635\u062E\u0631\u0629 \u062B\u0642\u064A\u0644\u0629 \u0648\u062A\u062A\u062F\u062D\u0631\u062C. \u062E\u0644\u0651\u064A\u0647\u0627 \u062A\u0631\u0648\u062D \u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642"],laser:["\u0627\u0644\u0644\u064A\u0632\u0631","\u0627\u0644\u0636\u0648\u0621 \u0627\u0644\u0623\u062D\u0645\u0631 \u064A\u062D\u0631\u0642. \u0627\u0644\u0631\u0645\u0644 \u0648\u0627\u0644\u0635\u062E\u0631 \u0648\u0627\u0644\u0635\u0646\u062F\u0648\u0642 \u064A\u0633\u062F\u0651\u0648\u0646\u0647"],spin:["\u0627\u0644\u0644\u064A\u0632\u0631 \u0627\u0644\u062F\u0648\u0651\u0627\u0631","\u064A\u062F\u0648\u0631 \u0648\u064A\u062D\u0631\u0642 \u0643\u0644 \u0634\u064A \u064A\u0634\u0648\u0641\u0647. \u0644\u0627 \u062A\u0641\u062A\u062D \u0639\u0644\u064A\u0647 \u0628\u0627\u0628"],bomb:["\u0627\u0644\u0642\u0646\u0628\u0644\u0629","\u0625\u0630\u0627 \u0637\u0627\u062D\u062A \u0623\u0648 \u0627\u0646\u0636\u0631\u0628\u062A \u062A\u0646\u0641\u062C\u0631 \u0648\u062A\u0643\u0633\u0651\u0631 \u0627\u0644\u0637\u0627\u0628\u0648\u0642. \u0628\u0639\u0651\u062F \u0628\u0648\u0628\u0648 \u0639\u0646\u0647\u0627"],chain:["\u0642\u0646\u0628\u0644\u0629 \u062A\u0641\u062C\u0651\u0631 \u0642\u0646\u0628\u0644\u0629","\u0625\u0630\u0627 \u0627\u0646\u0641\u062C\u0631\u062A \u0648\u062D\u062F\u0629\u060C \u0627\u0644\u064A \u062C\u0646\u0628\u0647\u0627 \u062A\u0646\u0641\u062C\u0631 \u0648\u064A\u0627\u0647\u0627"],fan:["\u0627\u0644\u0645\u0631\u0648\u062D\u0629","\u0627\u0644\u0647\u0648\u0627 \u064A\u0634\u064A\u0644 \u0628\u0648\u0628\u0648 \u0648\u064A\u062F\u0641\u0639\u0647. \u0627\u0644\u0631\u0645\u0644 \u0648\u0627\u0644\u0635\u062E\u0631 \u064A\u0633\u062F\u0651\u0648\u0646 \u0627\u0644\u0647\u0648\u0627"],pipe:["\u0627\u0644\u0623\u0646\u0628\u0648\u0628","\u0627\u0644\u064A \u064A\u062F\u062E\u0644 \u0627\u0644\u0623\u0646\u0628\u0648\u0628 \u064A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u062B\u0627\u0646\u064A"],bee:["\u0627\u0644\u0646\u062D\u0644","\u0627\u0644\u0646\u062D\u0644\u0629 \u062A\u0644\u0633\u0639 \u0628\u0648\u0628\u0648. \u062E\u0644\u0651\u064A \u0627\u0644\u0631\u0645\u0644 \u0628\u064A\u0646\u0647 \u0648\u0628\u064A\u0646 \u0627\u0644\u062E\u0644\u064A\u0629"]},py={g:`
..................
..................
..................
..................
..................
..................
..................
..................
..................
..................
........@.........
..................
.....########.....
...############...
.#################
##################
######b#####c#####
##################
##################
##################
###c#########d####
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################`},os=[{tip:"dig",g:`
..................
..................
..................
........@.........
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
########c#########
##################
##################
##################
##################
##################
##################
##################`,h:["8,5 8,24"]},{g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
############b#####
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################`,h:["3,5 3,9 12,21"]},{g:`
..................
..................
..................
.........@........
..................
##################
##################
##################
###b##############
##################
####XXXXXXXXX#####
####X#############
##################
##################
#########a########
##################
##################
##################
##################
##################
##################
##################
###############b##
##################
##################
##################
##################
##################
##################
##################
##################
##################`,h:["9,5 3,8","3,8 3,12 9,14","9,14 15,22"]},{tip:"size",g:`
..................
..................
..................
.........@........
..................
##################
##################
##################
##b###############
##################
##################
##################
#########e########
##################
##################
##################
##################
##############c###
##################
##################
##################
##################
##################
#########c########
##################
##################
##################
##################
##################
##################
##################
##################`,h:["9,5 4,6 2,8","2,8 3,15 14,17","14,17 9,23","9,13 9,22"]},{tip:"rock",g:`
..................
..................
..................
.........@........
..................
##################
##################
##################
##################
##################
##################
##################
####XXXXXXXXXX####
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
#########c########
##################
##################
##################
##################
##################
##################
##################
##################`,h:["9,5 9,9 15,12 15,17 9,23"]},{tip:"merge",g:`
..................
..................
..................
...@..........@...
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
#########d########
##################
##################
##################
##################
##################
##################`,h:["3,5 8,14","14,5 9,14","9,15 9,24"]},{g:`
..................
..................
..................
.........1........
..................
##################
##################
##################
##XXXXXX##########
##################
####a#############
##################
##################
##################
###########XXXXXX#
##################
##############b###
##################
##################
##################
##################
##################
##################
###XXXXXXXX#######
##################
######c###########
##################
##################
##################
##################
##################
##################`,h:["9,5 9,9 4,10","4,10 9,15 14,16","14,16 12,24 6,25"]},{tip:"roll",g:`
..................
..................
..................
..................
..................
##################
##################
##################
#########c########
##################
##############c###
##################
##################
###b##############
##################
##################
##################
##################
######XXXXXXX#####
##################
##################
##################
##################
##################
##################
######......######
#####........#####
#####........#####
######...@..######
#######....#######
##################
##################`,h:["14,9 13,15 11,24","3,12 5,18 7,24","9,8 13,13 13,19 11,24"]},{g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##############b###
##################
##################
##################
##XXXXXXX#########
########X#########
##################
#####a############
##################
##################
##################
########*#########
##################
##################
##################
##################
##################
############c#####
##################
##################
##################
##################
##################`,h:["3,5 9,7 14,9","14,9 11,15 5,16","5,16 6,23 12,26"]},{g:`
..................
..................
..................
..1............@..
..................
##################
##################
##################
##################
##################
##################
####a#############
##############b###
##################
##################
##################
##################
##################
##################
##################
##################
#####XXXXXXXXX####
##################
##################
##################
##################
##################
#########e########
##################
##################
##################
##################`,h:["2,5 4,11","15,5 14,12","4,12 9,17","14,13 9,17","9,18 4,21 4,24 9,27"]},{tip:"lava",g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
########b#########
##################
##################
##################
##################
##############c###
#######~~~~~######
#######~~~~~######
#######~~~~~######
#######~~~~~######
##################
##################
####b#############
##################
##################
##################
##################
##################
##################
##################
##################
##################`,h:["3,5 8,10","8,10 14,15","14,15 13,21 4,22"]},{g:`
..................
..................
..................
.........@........
..................
##################
##################
##################
##################
###a##############
#######~~~~~######
#######~~~~~######
#######~~~~~######
##################
##################
###############c##
##################
########XXX#######
########XXX#######
########XXX#######
########XXX#######
##################
##################
#####b############
##################
##################
##################
##################
###########d######
##################
##################
##################`,h:["9,5 3,9","3,9 5,14 15,15","15,15 12,22 5,23","5,23 11,28"]},{tip:"spike",g:`
..................
..................
..................
.........@........
..................
##################
##################
##################
##################
##################
##################
##################
##################
#########*########
##################
##################
##################
##################
##################
#####*############
##################
##################
##################
##################
##################
#########c########
##################
##################
##################
##################
##################
##################`,h:["9,5 9,8 13,12 13,19 9,24"]},{tip:"baby",g:`
..................
..................
..................
.........@........
..................
##################
##################
##################
###############b##
##################
##################
##################
####a#############
##################
##################
##################
##################
##################
########n#########
##################
##################
##################
##################
##################
##################
##################
#############c####
##################
##################
##################
##################
##################`,h:["9,5 15,8","15,8 4,12","4,12 4,23 13,26"]},{g:`
..................
..................
..................
..............@...
..................
##################
##################
##################
##############e###
##################
####c#############
##################
##################
##############b###
##################
##################
##################
##################
##################
##################
####c#############
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################`,h:["14,5 9,6 4,10","4,10 4,20","14,13 8,17 5,20","14,9 14,13"]},{g:`
..................
..................
..................
.........@........
..................
##################
##################
##################
##################
###b##############
##################
#########*########
##################
##################
###############c##
##################
##################
##################
############*#####
##################
##################
##################
#########a########
##################
##################
######*###########
##################
##################
##################
####c#############
##################
##################`,h:["9,5 3,9","3,9 6,14 15,14","15,14 15,20 9,22","9,22 9,27 4,29"]},{g:`
..................
..................
..................
..................
..................
##################
##################
##################
##################
#############c####
##################
##################
######b###########
##################
##################
##################
##################
##################
##############a###
##################
##################
##########~~~~~~~#
##########~~~~~~~#
##########~~~~~~~#
##################
##################
##.....###########
#.......##########
#...@...##########
##.....###########
##################
##################`,h:["14,18 9,19 5,26","6,12 5,26","13,9 7,13 5,18"]},{g:`
..................
..................
..................
.........@........
..................
##################
##################
##################
##################
##################
###a##############
##################
##################
###############b##
##################
##################
##################
##################
####*#############
##################
#########n########
##################
##################
##################
##################
##################
#####c############
##################
##################
##################
##################
##################`,h:["9,5 3,10","3,10 15,13","15,13 14,24 5,26"]},{g:`
..................
..................
..................
..@............@..
..................
##################
##################
##################
##################
#######....#######
#######....#######
#######....#######
#######~~~~#######
#######~~~~#######
######XXXXXX######
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
#########e########
##################
##################
##################
##################
##################`,h:["2,5 2,12 9,19","15,5 15,12 9,19","9,20 9,25"]},{g:`
..................
..................
..................
.........1........
..................
##################
##################
###a##############
##################
##################
##################
#########*########
##################
##################
##################
##############b###
##################
##################
##################
####XXXXX#########
########X#########
##################
#####c############
##################
#######~~~~#######
#######~~~~#######
#######~~~~#######
##################
##################
############d#####
##################
##################`,h:["9,5 3,7","3,7 5,14 14,15","14,15 11,21 5,22","5,22 5,27 12,29"]},{tip:"wood",g:`
..................
..................
..................
............@.....
..................
##################
##################
##################
##################
##################
###............###
###............###
###............###
###............###
###..c.........###
###.-----+----.###
###............###
##################
##################
###########XXXXXX#
##################
##################
##############a###
##################
##################
#########*########
##################
##################
##################
#####c############
##################
##################`,h:["12,5 12,10","3,16 3,19 7,21 14,22","14,22 14,27 5,29"]},{tip:"crate",g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
###############C##
##################
##################
##################
#########C########
##################
##################
##################
##################
##################
##########c#######
##################
###e##############
##################
##################
######*#######a###
##################
##################
################b#
##################
###########c######
##################`,h:["3,5 3,10 9,19","10,21 14,25","13,25 16,28","16,28 11,30","3,22 3,27 10,30"]},{g:`
..................
..................
..................
....@.............
..................
##################
##################
##################
##################
##################
##...............#
##...............#
##.+-----------..#
##...............#
##...............#
##...............#
##..............c#
##...........#####
##...........#####
##~~~~~~~~~~~#####
##~~~~~~~~~~~#####
##~~~~~~~~~~~#####
##################
##################
##################
##################
##################
####b#############
##########XXXXXX##
###############X##
############a#####
##################`,h:["4,5 4,10","15,17 14,24 4,27","4,27 7,30 12,30"]},{g:`
..................
..................
..................
.........@........
..................
##################
#####*############
##################
##################
##################
##a###############
########...#######
#######.....######
######.......#####
#####.........####
#####.xxxxxxx.####
#####.........####
######.......#####
#######.....######
########...#######
##################
##################
##################
##################
##################
##################
#########c########
##################
##################
##################
##################
##################`,h:["9,5 9,8 2,10","2,10 8,12","9,19 9,25"]},{g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
#########C########
##################
########...#######
########...#######
########.*.#######
##################
###############c##
##################
#######~~~~#######
#######~~~~#######
#######~~~~#######
##################
##################
##################
##################
####b#############
##################
##################`,h:["8,15.3 10,15.3","3,5 3,10 8,14 11,15 15,19","15,20 14,26 4,29"]},{tip:"boulder",g:`
..................
..................
..................
........@.........
..................
##################
##################
##################
##################
##################
##################
##################
##################
########O#########
##################
#XXXXXX####XXXXXX#
##..............##
##..............##
##..............##
##..............##
##.b............##
#############...##
#############...##
#############.d.##
##################
##################
########*#########
##################
##################
##################
###b##############
##################`,h:["8,14 8,17","8,5 8,13","5,17 3,19","3,21 13,23","13,24 12,28 3,30"]},{g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
#############b####
##################
##################
##################
##################
##################
#########c########
##################
##################
##################
######=======#####
#######.....######
######*.....######
#######..n..######
#######.....######
##################
##################
###a##############
##################
##################
##################`,h:["3,5 3,7 12,11","13,12 13,14 10,17","10,17 4,19 3,28"]},{g:`
..................
..................
..................
...@..........@...
..................
##################
##################
##################
##################
#########.########
#######.....######
######.......#####
######.......#####
#####..xxxxx..####
######.......#####
######.......#####
#######.....######
#########.########
##################
##################
##################
#########*########
##################
##################
##################
##################
#########e########
##################
##################
##################
##################
##################`,h:["3,5 3,8 6,11","14,5 14,8 12,11","9,17 13,21 10,25"]},{g:`
..................
..................
..................
.............@....
..................
##################
##################
#############b####
##################
##################
#...............##
#...............##
#..-----------+.##
#...............##
#...............##
#...............##
#d..............##
#####...........##
#####...........##
#####~~~~~~~~~~~##
#####~~~~~~~~~~~##
#####~~~~~~~~~~~##
##################
##################
###a##############
##################
##################
##################
#######*##########
##################
##############c###
##################`,h:["13,5 13,10","2,17 3,24","3,24 9,25 14,30"]},{g:`
..................
..................
..................
....@.............
..................
##################
##################
####b#############
##################
##################
##...............#
##...............#
##.+-----------..#
##...............#
##...............#
##...............#
##..............d#
##...........#####
##...........#####
##~~~~~~~~~~~#####
##~~~~~~~~~~~#####
##~~~~~~~~~~~#####
##################
##################
##################
###############n##
###*##############
##########c#######
##################
################*#
##################
##################`,h:["4,5 4,10","16,18 10,27"]},{tip:"laser",g:`
..................
..................
..................
.....@............
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##..........######
#L..........######
##..........######
##################
##################
##################
##################
##################
##################
##################
##########XXXXXXX#
#####c############
##############b###
########~~~#######
########~~~#######
##################
####c#############
##################`,h:["5,5 5,8 15,13 15,18 5,25","6,25 14,25 14,26","14,26 14,31 4,31 4,30"],dirs:"r"},{g:`
..................
..................
..................
............@.....
..................
##################
##################
##################
##################
##################
##################
##################
##################
########C#########
##################
##..............##
##..............##
#L..............##
##################
##################
##################
##################
##################
##################
################a#
##################
############c#####
##################
##################
########~~~#######
###d####~~~#######
########~~~#######`,h:["7,14.3 9,14.3","12,5 12,25","12,26 16,24","12,26 4,26 3,30"],dirs:"r"},{g:`
..................
..................
..................
...@..............
..................
##################
##################
#######XXXXX######
#########L########
########...#######
########...#######
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
#########c#####c##
##################
##################
##################
#####~~~~~~~######
##b##~~~~~~~######
##################`,h:["3,5 3,12 8,24","9,26 15,25","9,26 3,27 2,30"],dirs:"d"},{tip:"spin",g:`
..................
..................
..................
..@...............
..................
##################
##################
##################
##################
##################
########...#######
#######.....######
######.......#####
######...R...#####
######.......#####
#######.....######
########...#######
##################
##################
##################
####b#############
##################
##################
##################
##################
##################
##############d###
########~~~#######
########~~~#######
########~~~#######
###b##############
##################`,h:["2,5 2,10 4,19","4,21 14,26","13,26 13,30 11,31 3,30"]},{g:`
..................
..................
..................
..............@...
..................
##################
##################
##################
##################
##################
##########C#######
##################
##...............#
#L...............#
##################
##################
##################
##################
##############b###
##################
##################
##################
##################
##################
##################
##################
##################
#####d############
#########*########
##################
##############c###
##################`,h:["9,11.3 11,11.3","14,5 14,17","14,19 5,27","6,27 6,30 14,30"],dirs:"r"},{g:`
..................
..................
..................
...............@..
..................
##################
##################
##################
##################
##################
##################
##################
####a#############
##################
##################
##################
##################
##################
##################
##################
#L..#####n########
##################
##################
##################
##################
##################
##################
#########c########
###########XXXXXX#
#############*####
###############b##
##################`,h:["15,5 15,8 5,12","4,13 4,16 15,22 15,24 10,27","10,27 9,29 9,31 15,31 15,30"],dirs:"r"},{g:`
..................
..................
..................
..............@...
..................
##################
##################
##################
##################
##################
##.........XX...##
##.........XX...##
##.........XX...##
##.........XX...##
##....R....XX...##
##.........XX...##
##.........XX...##
##.........XX...##
##.........XX...##
##XXXXXXXXXXX#####
##################
##################
##############c###
##################
##################
##################
##################
####d#############
##################
#########*########
###############b##
##################`,h:["14,5 14,21","14,23 5,27","5,27 5,31 15,31 15,30"]},{g:`
..................
..................
..................
...@.........@....
..................
##################
##################
##################
##################
##################
##################
##################
##################
#########C########
##################
#................#
#................L
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
########e#########
###########*######
##################
##################
###############c##`,h:["8,14.3 10,14.3","13,5 13,8 9,10","3,5 3,9 8,10","9,10 7,13 6,19 8,26","8,27 10,31 15,31"],dirs:"l"},{g:`
..................
..................
..................
..................
.........b........
##################
##################
##################
##################
##################
#############c####
##################
##################
##################
##################
##################
##################
##################
##################
##################
############...###
###########.....##
########~~~..R..##
########~~~.....##
####.###~~~#...###
##.....###########
##..@..###########
##.....###########
####.#############
##################
#########c########
##################`,h:["13,10 8,15 5,24","9,4 7,10 5,24","4,28 4,30 9,30"]},{g:`
..................
..................
..................
............@.....
..................
##################
##################
##################
##################
#######C##########
##################
##..............##
#L..............##
##################
##################
############b#####
##################
##################
##################
##################
####...########*##
###.....##########
###..R..##########
###.....##########
####...#####n#####
##################
##################
##################
#########c########
###############d##
##################
##################`,h:["6,10.3 8,10.3","12,5 12,14","12,16 9,19 9,27","9,29 14,29"],dirs:"r"},{tip:"bomb",g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
##################
#########B########
##################
##################
##################
##################
######%%%%%%%#####
######%.....%#####
######%.....%#####
######%.....%#####
######%..c..%#####
######%.....%#####
######%%%%%%%#####
##################
##################
##################
##################
##################
##################
##################
##################`,h:["9,13 9,15","3,5 3,10 9,16 9,20"]},{g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
######b###########
##################
##################
#############B####
##################
##################
##################
#%%%%%%%%%%%%%%%%#
##################
##################
##################
##################
##################
##################
##################
##################
#############d####
##################
##################
##################
##################`,h:["3,5 3,7 6,10","13,15 13,17","6,12 12,17 13,26"]},{g:`
..................
..................
..................
................@.
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
#L..########B#####
##################
##########%%%%%###
##########%...%###
##########%...%###
##########%...%###
##########%.c.%###
##########%...%###
##########%%%%%###
##################
##################
##################
##################
##################
##################
##################
##################`,h:["3,15 11,15","16,5 16,16 12,18 12,20"],dirs:"r"},{tip:"chain",g:`
..................
..................
..................
...............@..
..................
##################
##################
##################
##################
##################
##################
###############b##
##################
##################
#######B##B#######
##################
##################
####%%%%%%%%%%####
####%........%####
####%........%####
####%........%####
####%...d....%####
####%........%####
####%%%%%%%%%%####
##################
##################
##################
##################
##################
##################
##################
##################`,h:["15,5 15,10","7,15 7,16","15,12 10,17 9,20"]},{g:`
..................
..................
..................
......@...........
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
######B###########
##################
##################
###n##############
##################
##################
##################
#######c##########
##################
##################
##################
##################
##################
##################
##################`,h:["6,5 6,9 11,14 11,20 7,24"]},{g:`
..................
..................
..................
..................
..................
##################
##################
##################
##############c###
##################
###B##############
##################
##################
##################
##################
##################
##################
XXXXXXXX%%%XXXXXXX
##################
##################
##################
##################
##################
##################
########...#######
#######.....######
######...@...#####
#######.....######
########...#######
##################
##################
##################`,h:["3,11 8,16","14,8 10,14 9,17 9,23"]},{g:`
..................
..................
..................
..............@...
..................
##################
##################
##################
##################
##################
##################
##################
#########B########
##################
##################
##################
###########c######
######XXXXX#######
##################
########b#########
##################
##################
##########~~~~####
##########~~~~####
##########~~~~####
##################
##################
##################
#############c####
##################
##################
##################`,h:["9,13 5,17 4,20","14,5 14,10 11,15","11,15 12,18 8,19","8,19 6,27 13,28"]},{g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
############B#####
##################
%%%%%%%%%%%%%%%%%%
#####..........###
#####..........###
#####..........###
#####..........###
#######..@..######
########...#######
##################
##################
##################
##################
##################
##############d###
##################
##################
##################`,h:["12,15 12,15.6","3,5 3,10 10,15","9,22 14,27"]},{g:`
..................
..................
..................
........@.........
..................
##################
##################
##################
##################
##################
########b#########
##################
##################
##################
##################
##n#B########B####
##################
##################
#%%%%%%%%%%%%%%%%#
##################
##################
##################
##################
##################
##################
##################
##################
#############d####
##################
##################
##################
##################`,h:["8,5 8,9","13,16 13,17","8,11 13,17 13,26"]},{g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
###b##############
##################
#######c##########
##################
##################
##################
##################
###n##############
###########B##B###
##################
#%%%%%%%%%%%%%%%%#
##..............##
##..............##
##..............##
##..............##
##............d.##
##~~~~~~~~~#######
##~~~~~~~~~#######
############*#####
##################
##################
##################
############b#####`,h:["3,5 3,8","3,10 7,11","11,18 11,18.6","7,12 12,18 13,23","14,25 15,27 15,29 12,31"]},{tip:"fan",g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
#######XXXXX######
#########c########
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
#########F########
##################
##################
##################`,h:["3,5 3,22 9,25","9,24 9,18"],dirs:"u"},{g:`
..................
..................
..................
..@...............
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
###XXXXXXXXXXXXXX#
##...............#
#F.............c.#
##...............#
######.......#####
######~~~~~~~#####
######~~~~~~~#####
##################
##################
##################
##################
##################
##################
##################`,h:["2,5 2,18"],dirs:"r"},{tip:"pipe",g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
#########XXXXXXXX#
#########X......X#
#########X.U....X#
###I#####X......X#
#########X......X#
#########X......X#
#########X......X#
#########X...c..X#
#########XXXXXXXX#
##################
##################
##################
##################
##################
##################`,h:["3,5 3,18"],dirs:"ru"},{tip:"bee",g:`
..................
..................
..................
............@.....
..................
##################
##################
##################
##################
##################
##################
##################
##################
#########........#
#########........#
#########....h...#
#########........#
#########........#
#########........#
##################
####XXXXXXX#######
##################
##################
##################
##################
##################
####c#############
##################
##################
##################
##################
##################`,h:["12,5 12,9 5,13 3,19 3,22 4,25"]},{g:`
..................
..................
..................
..................
..................
#########X########
#########X####c###
#########X########
#########X########
#########X########
#########X########
#########X########
#########X########
#########X########
#########X########
#########X########
#########X########
#########X########
#########X########
#########X########
#########X####I###
#########X########
#########X########
####U####X########
###...###X########
##.....##X########
#.......#X########
##..@..##X########
###...###X########
#########X########
#########X########
##################`,h:["14,6 14,19"],dirs:"ud"},{g:`
..................
..................
..................
..................
..................
##################
##################
##################
##################
##################
##################
#########*########
##################
##################
##################
#F###c########@###
##################
##################
#########*########
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################
##################`,h:["2,15 13,15"],dirs:"r"},{g:`
..................
..................
..................
......@...........
..................
##################
##################
##################
###########......#
###########......#
###########...h..#
###########......#
###########......#
###########......#
##################
##################
###n##############
##################
##################
##################
##################
##################
#######XXXXXX#####
##################
##################
##################
#########c########
##################
##################
##################
##################
##################`,h:["6,5 6,12 6,24 9,25"]},{g:`
..................
..................
..................
...@..............
..................
##################
##################
##################
##################
##################
##################
##################
##################
##################
#######XXXXXXXXXX#
#######X........X#
#######X......U.X#
#######X........X#
#######X.@......X#
#######X########X#
###I###X########X#
#######X########X#
#######X########X#
#######X########X#
#######X########X#
#######X######d#X#
#######X########X#
#######X########X#
#######XXXXXXXXXX#
##################
##################
##################`,h:["3,5 3,18","10,19 14,24"],dirs:"lu"},{g:`
..................
..................
..................
...@..............
..................
########X#########
########X#########
########X#########
########X#########
########X#########
########X####c####
########X#########
###I####X#########
########X#########
########X#########
########X#########
########X#########
########X#########
########X#########
########X#########
########X#########
########X#########
########X#########
########X#########
########X#########
########X##U######
########X#########
########X#########
########X####F####
########X#########
########X#########
##################`,h:["13,27 13,11","3,5 3,10"],dirs:"uru"},{g:`
..................
..................
..................
..@...............
..................
##################
###########......#
###########......#
###########....U.#
###########.c....#
##b###############
##################
######.....#######
######.....#######
##I###..h..#######
######.....#######
######.....#######
##################
##################
##################
#................#
#.d.............F#
#................#
#####........#####
#####~~~~~~~~#####
#####~~~~~~~~#####
##################
##################
########n#########
##################
##################
##################`,h:["2,5 2,13","12,10 14,15 14,19"],dirs:"lul"}];var te=null,gc,Co,vc,Rf,yc,Xa,my=null,Br={sound:!0,music:!0};function im(){if(te){te.state!=="running"&&te.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;te=new n,gc=te.createGain(),gc.gain.value=.9,gc.connect(te.destination),Co=te.createGain(),Co.connect(gc),vc=te.createGain(),vc.gain.value=.16,vc.connect(gc),Rf=te.createBuffer(1,te.sampleRate*2,te.sampleRate);let t=Rf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;yc=te.createBufferSource(),yc.buffer=Rf,yc.loop=!0;let e=te.createBiquadFilter();e.type="bandpass",e.frequency.value=900,e.Q.value=.8,Xa=te.createGain(),Xa.gain.value=0,yc.connect(e),e.connect(Xa),Xa.connect(Co),yc.start(),nm(Br.music),If(Br.sound)}function If(n){Br.sound=n,Co&&(Co.gain.value=n?1:0)}function nm(n){Br.music=n,te&&(vc.gain.setTargetAtTime(n?.16:0,te.currentTime,.2),n&&!my&&vw())}function _y(n){if(!te)return;let t=Math.min(.5,n*9);Xa.gain.setTargetAtTime(t,te.currentTime,.03),Xa.gain.setTargetAtTime(0,te.currentTime+.08,.06)}function Ci(n,t,e,i,s,r=0,o){let a=te.currentTime+r,l=te.createOscillator(),c=te.createGain();l.type=n,l.frequency.setValueAtTime(t,a),e!==t&&l.frequency.exponentialRampToValueAtTime(e,a+i),c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(s,a+.012),c.gain.exponentialRampToValueAtTime(8e-4,a+i);let h=l;if(o){let f=te.createBiquadFilter();f.type="lowpass",f.frequency.value=o,l.connect(f),h=f}return h.connect(c),c.connect(Co),l.start(a),l.stop(a+i+.05),l}function Wa(n,t,e,i,s="lowpass",r=0){let o=te.currentTime+r,a=te.createBufferSource(),l=te.createBiquadFilter(),c=te.createGain();a.buffer=Rf,l.type=s,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(i,o+n),c.gain.setValueAtTime(t,o),c.gain.exponentialRampToValueAtTime(8e-4,o+n),a.connect(l),l.connect(c),c.connect(Co),a.start(o,Math.random()),a.stop(o+n+.05)}var em={};function zn(n){if(!te||!Br.sound)return;let t=te.currentTime;if(!(em[n]&&t-em[n]<.05))switch(em[n]=t,n){case"gulp":Ci("sine",520,140,.16,.5),Ci("sine",300,90,.18,.35,.12),Wa(.08,.15,2500,600,"bandpass",.02);break;case"burp":{let e=Ci("sawtooth",110,70,.55,.28,0,700),i=te.createOscillator(),s=te.createGain();i.frequency.value=28,s.gain.value=18,i.connect(s),s.connect(e.frequency),i.start(),i.stop(t+.6);break}case"merge":Ci("sine",300,600,.25,.35),Ci("triangle",450,900,.3,.2,.08);break;case"pop":Ci("sine",700,120,.14,.45),Wa(.12,.3,4e3,500);break;case"zap":Ci("square",1400,180,.22,.18,0,3e3),Wa(.2,.2,6e3,1500,"highpass");break;case"sizzle":Wa(.6,.35,5e3,2500,"highpass"),Ci("sine",300,80,.3,.2);break;case"boom":Wa(1,.9,1800,60),Ci("sine",90,35,.7,.8);break;case"suck":Wa(.3,.3,300,3e3,"bandpass"),Ci("sine",200,600,.3,.15);break;case"win":[523,659,784,1047].forEach((e,i)=>{Ci("triangle",e,e,.32,.28,i*.09),Ci("sine",e*2,e*2,.25,.08,i*.09)});break;case"lose":Ci("triangle",420,300,.3,.3),Ci("triangle",320,200,.5,.3,.28);break;case"tap":Ci("sine",880,660,.07,.18);break;case"undo":Ci("sine",600,900,.12,.2);break;case"hint":[880,1175].forEach((e,i)=>Ci("sine",e,e,.18,.18,i*.08));break;case"star":Ci("triangle",1047,1568,.25,.25);break}}function vw(){let n=[0,2,4,7,9,12,14,16],t=261.63,e=60/96/2,i=0,s=te.currentTime+.1,r=3,o=()=>(r=r*16807%2147483647)/2147483647,a=Array.from({length:32},()=>o()<.55?n[o()*n.length|0]:null),l=[0,0,5,5,7,7,4,4],c=(h,f,u,d)=>{let p=te.createOscillator(),g=te.createOscillator(),_=te.createGain();p.type="sine",g.type="sine",p.frequency.value=h,g.frequency.value=h*4;let m=te.createGain();m.gain.value=.15,g.connect(m),m.connect(_),_.gain.setValueAtTime(0,f),_.gain.linearRampToValueAtTime(u,f+.005),_.gain.exponentialRampToValueAtTime(5e-4,f+d),p.connect(_),_.connect(vc),p.start(f),g.start(f),p.stop(f+d+.05),g.stop(f+d+.05)};my=setInterval(()=>{if(te.state!=="running"||!Br.music){s=te.currentTime+.1;return}for(;s<te.currentTime+.5;){let h=a[i%32];h!==null&&c(t*Math.pow(2,h/12),s,.5,.5),i%4===0&&c(t/2*Math.pow(2,l[i/4%8]/12),s,.45,.9),i%32===31&&o()<.5&&(a[o()*32|0]=o()<.6?n[o()*n.length|0]:null),i++,s+=e}},120)}function gy(n){te&&(n?te.suspend():te.resume())}var Ge=(n,t={})=>new Jt({color:n,roughness:.45,...t}),Ie=(n,t,e=0,i=0,s=0)=>{let r=new ct(n,t);return r.position.set(e,i,s),r},yy={party(){let n=new Ht,t=Ie(new Pi(.18,.42,24),Ge("#ff4fa0"),0,.2);n.add(t,Ie(new ge(.06,12,8),Ge("#ffe14d"),0,.44));for(let e=0;e<3;e++)n.add(Ie(new sn(.17-e*.05,.018,6,20),Ge("#7fe3ff"),0,.06+e*.12)).children;return n.children.slice(2).forEach(e=>e.rotation.x=Math.PI/2),n},crown(){let n=new Ht,t=Ge("#ffcc33",{metalness:.8,roughness:.25});n.add(Ie(new Ne(.22,.22,.12,24,1,!0),t,0,.06));for(let e=0;e<5;e++){let i=e/5*Math.PI*2,s=Ie(new Pi(.05,.14,8),t,Math.sin(i)*.2,.18,Math.cos(i)*.2);n.add(s),n.add(Ie(new ge(.025,8,6),Ge("#ff3b5c"),Math.sin(i)*.205,.07,Math.cos(i)*.205))}return n.children[0].material.side=Ki,n},cap(){let n=new Ht,t=Ge("#2e7bff"),e=Ie(new ge(.24,20,12,0,Math.PI*2,0,Math.PI/2),t),i=Ie(new Ne(.2,.2,.025,20),t,.17,.01,.05);return i.scale.set(1.2,1,.8),n.add(e,i,Ie(new ge(.03,8,6),Ge("#ffffff"),0,.24)),n},flower(){let n=new Ht;for(let t=0;t<6;t++){let e=t/6*Math.PI*2,i=Ie(new ge(.075,12,8),Ge("#ff8ad0"),Math.cos(e)*.1,.12+Math.sin(e)*.1,.05);i.scale.z=.4,n.add(i)}return n.add(Ie(new ge(.06,12,8),Ge("#ffd23a"),0,.12,.08)),n.add(Ie(new Ne(.015,.015,.1,6),Ge("#3fa34d"),0,.02,0)),n},beanie(){let n=new Ht,t=Ge("#ff7a3d",{roughness:.9});n.add(Ie(new ge(.25,20,12,0,Math.PI*2,0,Math.PI/2),t));let e=Ie(new sn(.235,.05,8,24),Ge("#ffe0c8",{roughness:.9}));return e.rotation.x=Math.PI/2,n.add(e,Ie(new ge(.08,12,8),Ge("#ffffff",{roughness:1}),0,.28)),n},pirate(){let n=new Ht,t=Ge("#222631"),e=Ie(new Ne(.12,.3,.2,3),t,0,.1);e.rotation.y=Math.PI/6,e.scale.z=.5,n.add(e);let i=Ie(new ge(.045,10,8),Ge("#ffffff"),0,.1,.09);return n.add(i),n},chef(){let n=new Ht,t=Ge("#ffffff",{roughness:.8});n.add(Ie(new Ne(.17,.17,.18,20),t,0,.09));for(let[e,i]of[[-.1,.26],[.1,.26],[0,.32]])n.add(Ie(new ge(.12,14,10),t,e,i));return n},viking(){let n=new Ht;n.add(Ie(new ge(.24,20,12,0,Math.PI*2,0,Math.PI/2),Ge("#9aa3b5",{metalness:.7,roughness:.3})));for(let t of[-1,1]){let e=Ie(new Pi(.06,.26,10),Ge("#fff3d6"),t*.26,.16);e.rotation.z=-t*.7,n.add(e)}return n},bow(){let n=new Ht,t=Ge("#ff3b6b");for(let e of[-1,1]){let i=Ie(new Pi(.1,.18,12),t,e*.09,.06,.05);i.rotation.z=e*Math.PI/2,n.add(i)}return n.add(Ie(new ge(.045,10,8),t,0,.06,.06)),n.position.x=.12,n},halo(){let n=new Ht,t=Ie(new sn(.2,.035,10,32),Ge("#ffe680",{emissive:"#ffd23a",emissiveIntensity:.9}),0,.3);return t.rotation.x=Math.PI/2.3,n.add(t),n},propeller(){let n=new Ht;n.add(Ie(new ge(.22,20,12,0,Math.PI*2,0,Math.PI/2),Ge("#ffd23a"))),n.add(Ie(new Ne(.015,.015,.12,6),Ge("#333"),0,.26));let t=new Ht;t.position.y=.32,t.name="spin";for(let e of["#ff4f6a","#2e7bff"]){let i=Ie(new Ke(.34,.012,.06),Ge(e));i.rotation.y=e==="#ff4f6a"?0:Math.PI/2,t.add(i)}return n.add(t),n},tophat(){let n=new Ht,t=Ge("#1d1d26",{roughness:.3});return n.add(Ie(new Ne(.26,.26,.03,24),t,0,.015),Ie(new Ne(.16,.17,.3,24),t,0,.17),Ie(new Ne(.172,.172,.06,24),Ge("#d9263f"),0,.06)),n}},sm=[{id:"none",at:0},{id:"party",at:4},{id:"flower",at:8},{id:"cap",at:12},{id:"beanie",at:16},{id:"crown",at:20},{id:"pirate",at:26},{id:"chef",at:32},{id:"viking",at:38},{id:"bow",at:44},{id:"propeller",at:50},{id:"tophat",at:55},{id:"halo",at:60}],Bf=[{id:"#8a4dff",at:0},{id:"#2f8bff",at:10},{id:"#ff8a1f",at:20},{id:"#ff4f8b",at:30},{id:"#18b8a0",at:40},{id:"#ffcc1a",at:50},{id:"#ff3b3b",at:60}],rm=n=>yy[n]?()=>{let t=yy[n]();return t.traverse(e=>{e.isMesh&&(e.renderOrder=1)}),t}:null;var Se=n=>document.getElementById(n),bw=new Intl.NumberFormat("ar",{numberingSystem:"arab"}),Rs=n=>bw.format(n),Ro=10,Ay="hungrybobo.save",Ff=/[?&]test/.test(location.search),ce=Object.assign({done:[],hat:"none",color:Bf[0].id,sound:!0,music:!0,tilt:!1,tips:{}},(()=>{try{return JSON.parse(localStorage.getItem(Ay))||{}}catch{return{}}})()),Bo=()=>{if(!Ff)try{localStorage.setItem(Ay,JSON.stringify(ce))}catch{}},hm=()=>ce.done.filter(Boolean).length,Mw=n=>n===0||!!ce.done[n-1]||!!ce.done[n],Uf=()=>{for(let n=0;n<os.length;n++)if(!ce.done[n])return n;return 0};If(ce.sound);Br.music=ce.music;var Fr=Se("c");B0(Fr);var kn="boot",as=!1,Dr=0,um=null,Nr=!1,dm=!1,me=new Cf({sfx:n=>zn(n),dust:(n,t,e)=>{_y(e),Math.random()<.6&&at.fx.spawn(n+(Math.random()-.5)*.6,t+(Math.random()-.5)*.6,.1,(Math.random()-.5)*3,Math.random()*3,1+Math.random(),.05+Math.random()*.05,um?.w.sand[Math.random()<.5?0:1]||"#c98b52",.7)},end:(n,t)=>{kn==="play"&&Ry(n,t)}}),Aw=()=>({color:ce.color,hat:rm(ce.hat)}),pm=document.createElement("div");pm.style.cssText="position:absolute;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";document.body.appendChild(pm);function Sw(){let n=getComputedStyle(pm),t=parseFloat(n.paddingTop)||0,e=parseFloat(n.paddingBottom)||0,i=parseFloat(n.paddingLeft)||0,s=parseFloat(n.paddingRight)||0,r=innerHeight;return kn==="ward"?{t:t+64,b:r*.56,l:i,r:s}:kn==="home"?{t:t+r*.16,b:e+210,l:i,r:s}:{t:t+70,b:e+96,l:i,r:s}}var ww={x:2.35,y:9.85,w:3.8,h:2.6};function mm(){P0(innerWidth,innerHeight,Sw(),kn==="ward"?ww:void 0)}addEventListener("resize",()=>{mm(),Sy()});var Ew={x0:-20,x1:29,y0:-10,y1:21};function _m(n,t={}){um=O0(_p[t.world??0]),me.load(n,{view:t.view||Ew,mats:um.mats,skin:Aw(),demo:t.demo,snap:t.snap,undo:t.undo})}function xc(){_m(py,{demo:!0,world:0})}var om=!1;function Po(n){if(Ff){n();return}om||(om=!0,Se("fade").classList.add("on"),setTimeout(()=>{n(),requestAnimationFrame(()=>{Se("fade").classList.remove("on"),om=!1})},230))}function Ja(n){kn=n;for(let t of["home","levels","ward"])Se(t).hidden=t!==n;Se("hud").hidden=n!=="play",mm()}function $a(n,t={}){n=ei(n,0,os.length-1),Dr=n,Ur(),as=!1,Ja("play"),_m(os[n],{world:Math.floor(n/Ro),snap:t.snap,undo:t.undo||[]}),Se("lvl").textContent="\u0627\u0644\u0645\u0631\u062D\u0644\u0629 "+Rs(n+1),Se("germs").innerHTML=me.germs.map(()=>"<i></i>").join(""),Nr=!t.snap&&n<2&&!ce.done[n],dm=Nr&&n===0,ym();let e=os[n].tip;e&&!ce.tips[e]&&!t.snap&&(ce.tips[e]=1,Bo(),setTimeout(()=>Pw(e),350))}function Lf(){zn("tap"),Po(()=>$a(Dr))}function gm(){let n=me.undoStack;if(!n.length){Tw(Se("bUndo"));return}zn("undo");let t=n.pop();Ur(),as=!1,_m(os[Dr],{world:Math.floor(Dr/Ro),snap:t,undo:n}),Se("germs").innerHTML=me.germs.map(()=>"<i></i>").join(""),ym()}function Tw(n){n.animate([{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(0)"}],{duration:220})}var Lr=null,fm=[],Ya=[];function ym(){Lr&&(Lr.removeFromParent(),Lr.traverse(t=>t.geometry?.dispose())),Ya.forEach(t=>t.remove()),Ya=[],fm=[],Lr=new Ht,at.level.add(Lr);let n=new ge(.075,10,8);me.hints.forEach((t,e)=>{let i=[];for(let c=0;c<t.length-1;c++){let h=t[c],f=t[c+1],u=Math.max(1,Math.round(Math.hypot(f.x-h.x,f.y-h.y)/.3));for(let d=0;d<u;d++)i.push([h.x+(f.x-h.x)*d/u,h.y+(f.y-h.y)*d/u])}let s=t[t.length-1];i.push([s.x,s.y]);let r=new $e({color:"#ffffff",transparent:!0,depthTest:!1}),o=new Tn(n,r,i.length);o.renderOrder=9;let a=new fe;i.forEach((c,h)=>{a.makeTranslation(c[0],c[1],.2),o.setMatrixAt(h,a)}),Lr.add(o),fm.push({im:o,list:i,mat:r});let l=document.createElement("div");l.className="hn",l.textContent=Rs(e+1),Se("app").appendChild(l),Ya.push(l)}),Sy()}function Sy(){Ya.forEach((n,t)=>{let e=me.hints[t][0],i=Pu(e.x,e.y);n.style.left=i.x+"px",n.style.top=i.y+"px"})}var am=0;function Cw(n,t){if(!Lr)return;if(am-=n,am<0&&me.state==="play")for(am=.2;me.hintStep<me.hints.length&&me.hintDone(me.hintStep);)me.hintStep++;let e=Nr&&kn==="play";Lr.visible=e,Se("bHint").classList.toggle("on",Nr);let i=new fe,s=new Si,r=new N,o=new N;fm.forEach((h,f)=>{let u=f===me.hintStep,d=f<me.hintStep;h.im.visible=e&&!d,Ya[f].hidden=!e||d,Ya[f].classList.toggle("dim",!u),h.im.visible&&(h.mat.color.set(u?"#ffe14d":"#ffffff"),h.mat.opacity=u?1:.4,h.list.forEach((p,g)=>{let _=u?.75+.45*Math.max(0,Math.sin(t*6-g*.5)):.6;i.compose(r.set(p[0],p[1],.2),s,o.set(_,_,_)),h.im.setMatrixAt(g,i)}),h.im.instanceMatrix.needsUpdate=!0)});let a=Se("hand"),l=me.hints[me.hintStep],c=!!(dm&&e&&l&&!me.stroke);if(a.toggleAttribute("hidden",!c),c){let h=[],f=0;for(let x=1;x<l.length;x++){let w=Math.hypot(l[x].x-l[x-1].x,l[x].y-l[x-1].y);h.push(w),f+=w}let u=t%2.2/1.6*f,d=0;for(u=Math.min(u,f);d<h.length-1&&u>h[d];)u-=h[d],d++;let p=l[d],g=l[d+1]||p,_=h[d]?u/h[d]:0,m=Pu(p.x+(g.x-p.x)*_,p.y+(g.y-p.y)*_);a.style.left=m.x+"px",a.style.top=m.y+"px"}}var Zs=null,Df=new Map,wy=n=>{let t=Fr.getBoundingClientRect();return D0(n.clientX-t.left,n.clientY-t.top)};function Ey(n,t){let e=wy(t);me.strokeStart(e.x,e.y)&&(Zs=n,dm=!1)}Fr.addEventListener("pointerdown",n=>{im(),!(kn!=="play"||as)&&(Df.set(n.pointerId,{clientX:n.clientX,clientY:n.clientY,lx:n.clientX,ly:n.clientY,moved:!1,t:performance.now()}),Fr.setPointerCapture(n.pointerId),Zs===null&&Ey(n.pointerId,n))});Fr.addEventListener("pointermove",n=>{let t=Df.get(n.pointerId);if(!t||kn!=="play"||as)return;let e=performance.now();if(Math.hypot(n.clientX-t.lx,n.clientY-t.ly)>2&&(t.t=e),t.lx=n.clientX,t.ly=n.clientY,Math.hypot(n.clientX-t.clientX,n.clientY-t.clientY)>12&&(t.moved=!0),n.pointerId!==Zs){let i=Df.get(Zs);if(!t.moved||i&&e-i.t<250||(me.strokeEnd(),Zs=null,Ey(n.pointerId,t),Zs===null))return}for(let i of n.getCoalescedEvents?.()||[n]){let s=wy(i);me.strokeMove(s.x,s.y)}});var vm=n=>{Df.delete(n.pointerId),n.pointerId===Zs&&(Zs=null,me.strokeEnd())};Fr.addEventListener("pointerup",vm);Fr.addEventListener("pointercancel",vm);Fr.addEventListener("lostpointercapture",vm);var vy=!1;document.addEventListener("pointerdown",()=>{im(),ce.tilt&&!vy&&window.DeviceOrientationEvent?.requestPermission&&(vy=!0,DeviceOrientationEvent.requestPermission().catch(()=>{}))},{capture:!0});var Pf=0;addEventListener("deviceorientation",n=>{let t=(screen.orientation?.angle??window.orientation??0)%360,e=n.gamma||0,i=n.beta||0;Pf=t===90?i:t===270||t===-90?-i:t===180?-e:e});async function Rw(n){if(n&&typeof DeviceOrientationEvent<"u"&&DeviceOrientationEvent.requestPermission)try{n=await DeviceOrientationEvent.requestPermission()==="granted"}catch{n=!1}return ce.tilt=n,Bo(),n}var Io={sound:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',music:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5V6l10-2v11.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="6.5" cy="17.5" r="2.8"/><circle cx="16.5" cy="15.5" r="2.8"/></svg>',tilt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2.5" transform="rotate(-18 12 12)"/><path d="M3 20h18" stroke-linecap="round"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'},Iw=Se("splash").querySelector("svg").outerHTML.replace('class="blob"','class="face"');function bc(n,t={}){let e=Se("card");e.innerHTML=n;let i=performance.now();e.querySelectorAll("[data-a]").forEach(s=>s.addEventListener("click",()=>{!Ff&&performance.now()-i<700||(zn("tap"),t[s.dataset.a]?.(s))})),Se("sheet").classList.add("on")}function Ur(){Se("sheet").classList.remove("on")}var Ty=()=>`<div class="toggles">
  <button class="tg ${ce.sound?"":"off"}" data-a="snd" aria-label="\u0627\u0644\u0623\u0635\u0648\u0627\u062A">${Io.sound}</button>
  <button class="tg ${ce.music?"":"off"}" data-a="mus" aria-label="\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649">${Io.music}</button>
  <button class="tg ${ce.tilt?"":"off"}" data-a="tlt" aria-label="\u0627\u0644\u0625\u0645\u0627\u0644\u0629">${Io.tilt}</button></div>`,Cy={snd:n=>{ce.sound=!ce.sound,If(ce.sound),n.classList.toggle("off",!ce.sound),Bo()},mus:n=>{ce.music=!ce.music,nm(ce.music),n.classList.toggle("off",!ce.music),Bo()},tlt:async n=>{n.classList.toggle("off",!await Rw(!ce.tilt))}};function xm(){kn!=="play"||me.state!=="play"||(as=!0,me.strokeEnd(),Zs=null,bc(`<h2>\u0627\u0633\u062A\u0631\u0627\u062D\u0629</h2><p>\u0627\u0644\u0645\u0631\u062D\u0644\u0629 ${Rs(Dr+1)}</p>${Ty()}
    <button class="btn main" data-a="go">\u0643\u0645\u0651\u0644</button>
    <div class="row2"><button class="btn" data-a="re">\u0645\u0646 \u062C\u062F\u064A\u062F</button><button class="btn" data-a="map">\u0627\u0644\u0645\u0631\u0627\u062D\u0644</button></div>
    <button class="btn" data-a="home">\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629</button>`,{...Cy,go:()=>{Ur(),as=!1},re:Lf,map:()=>Po(bm),home:()=>Po(Of)}))}function Bw(){bc(`<h2>\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A</h2><p>\u0627\u0644\u0625\u0645\u0627\u0644\u0629: \u0645\u064A\u0651\u0644 \u0627\u0644\u062C\u0647\u0627\u0632 \u062D\u062A\u0649 \u064A\u062A\u062F\u062D\u0631\u062C \u0628\u0648\u0628\u0648</p>${Ty()}<button class="btn main" data-a="ok">\u062A\u0645\u0627\u0645</button>`,{...Cy,ok:Ur})}function Pw(n){let t=dy[n];!t||kn!=="play"||(as=!0,bc(`<h2>${t[0]}</h2><p>${t[1]}</p><button class="btn main" data-a="ok">\u0641\u0647\u0645\u062A</button>`,{ok:()=>{Ur(),as=!1}}))}var xy=["\u0623\u062D\u0633\u0646\u062A","\u0634\u0627\u0637\u0631","\u0639\u0627\u0634\u062A \u0625\u064A\u062F\u0643","\u0628\u0648\u0628\u0648 \u0634\u0628\u0639","\u0631\u0648\u0639\u0629"],Lw={eaten:"\u0627\u0644\u062C\u0631\u062B\u0648\u0645\u0629 \u0627\u0644\u062D\u0645\u0631\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0628\u0648\u0628\u0648 \u0641\u0623\u0643\u0644\u062A\u0647. \u062E\u0644\u0651\u064A\u0647 \u064A\u0627\u0643\u0644 \u0627\u0644\u0635\u063A\u0627\u0631 \u0623\u0648\u0644 \u062D\u062A\u0649 \u064A\u0643\u0628\u0631",laser:"\u0627\u0644\u0644\u064A\u0632\u0631 \u062D\u0631\u0642 \u0628\u0648\u0628\u0648",lava:"\u0628\u0648\u0628\u0648 \u0648\u0642\u0639 \u0628\u0627\u0644\u062D\u0645\u0645",spike:"\u0627\u0644\u0634\u0648\u0643 \u0641\u0642\u0651\u0639 \u0628\u0648\u0628\u0648",bomb:"\u0627\u0644\u0642\u0646\u0628\u0644\u0629 \u0641\u062C\u0651\u0631\u062A \u0628\u0648\u0628\u0648",bee:"\u0627\u0644\u0646\u062D\u0644\u0629 \u0644\u0633\u0639\u062A \u0628\u0648\u0628\u0648",germ:"\u0631\u0627\u062D\u062A \u062C\u0631\u062B\u0648\u0645\u0629 \u0642\u0628\u0644 \u0644\u0627 \u064A\u0627\u0643\u0644\u0647\u0627 \u0628\u0648\u0628\u0648. \u0644\u0627\u0632\u0645 \u064A\u0627\u0643\u0644\u0647\u0646 \u0643\u0644\u0647\u0646",baby:"\u0627\u0644\u062C\u0631\u062B\u0648\u0645\u0629 \u0648\u0635\u0644\u062A \u0644\u0644\u0635\u063A\u064A\u0651\u0631"};function Ry(n,t){if(n==="won"){let e=hm();ce.done[Dr]=!0,Bo();let i=hm();Dw();let s=i>e?[...sm.filter(o=>o.at===i&&o.id!=="none").map(o=>`<img src="${Mm(o.id)}" alt="">`),...Bf.filter(o=>o.at===i).map(o=>`<span class="sw" style="background:${o.id}"></span>`)]:[],r=Dr===os.length-1;bc(`${Iw}<h2>${r?"\u062E\u0644\u0651\u0635\u062A \u0643\u0644 \u0627\u0644\u0645\u0631\u0627\u062D\u0644":xy[Math.random()*xy.length|0]}</h2>
      ${r?"<p>\u0628\u0648\u0628\u0648 \u0641\u062E\u0648\u0631 \u0628\u064A\u0643</p>":"<p></p>"}
      ${s.length?`<div class="new">${s.join("")}<span>\u0644\u0628\u0633\u0629 \u062C\u062F\u064A\u062F\u0629 \u0628\u0627\u0644\u062E\u0632\u0627\u0646\u0629</span></div>`:""}
      <button class="btn main" data-a="next">${r?"\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629":"\u0627\u0644\u062A\u0627\u0644\u064A"}</button>
      <button class="btn" data-a="re">\u0625\u0639\u0627\u062F\u0629</button>`,{next:()=>Po(()=>r?Of():$a(Dr+1)),re:Lf}),setTimeout(()=>zn("burp"),150)}else bc(`<h2>\u0623\u0648\u0648\u0648\u0647</h2><p>${Lw[t]||""}</p>
      <button class="btn main" data-a="undo">\u0631\u062C\u0648\u0639 \u062E\u0637\u0648\u0629</button>
      <button class="btn" data-a="re">\u0645\u0646 \u062C\u062F\u064A\u062F</button>`,{undo:gm,re:Lf})}function bm(){Ja("levels"),Ur();let n=Uf();Se("map").innerHTML=_p.map((t,e)=>{let i=os.slice(e*Ro,e*Ro+Ro);if(!i.length)return"";let s=i.filter((r,o)=>ce.done[e*Ro+o]).length;return`<div class="world"><h3>${t.name}<small>${Rs(s)} \u0645\u0646 ${Rs(i.length)}</small></h3><div class="grid">${i.map((r,o)=>{let a=e*Ro+o,l=Mw(a);return`<button class="lv ${ce.done[a]?"done":a===n?"now":l?"open":""}" data-i="${a}" ${l?"":"disabled"}>${l?Rs(a+1):Io.lock}${ce.done[a]?`<span class="ok">${Io.check}</span>`:""}</button>`}).join("")}</div></div>`}).join(""),Se("map").querySelectorAll(".lv").forEach(t=>t.addEventListener("click",()=>{zn("tap"),Po(()=>$a(+t.dataset.i))})),requestAnimationFrame(()=>Se("map").querySelector(".now")?.scrollIntoView({block:"center"}))}function Of(){Ur(),as=!1,Nr=!1,ym(),Ja("home"),xc(),Se("playLv").textContent="\u0627\u0644\u0645\u0631\u062D\u0644\u0629 "+Rs(Uf()+1)}function Nf(){Ja("ward");let n=hm();Se("hats").innerHTML=sm.map(t=>`<button class="item ${ce.hat===t.id?"sel":""} ${n>=t.at?"":"lock"}" data-h="${t.id}" ${n>=t.at?"":"disabled"}>${t.id==="none"?'<span class="none"></span>':`<img src="${Mm(t.id)}" alt="">`}${n>=t.at?"":`<span class="lk">${Io.lock}${Rs(t.at)}</span>`}</button>`).join(""),Se("colors").innerHTML=Bf.map(t=>`<button class="item ${ce.color===t.id?"sel":""} ${n>=t.at?"":"lock"}" data-c="${t.id}" ${n>=t.at?"":"disabled"}><span class="sw" style="background:${t.id}"></span>${n>=t.at?"":`<span class="lk">${Io.lock}${Rs(t.at)}</span>`}</button>`).join(""),Se("ward").querySelectorAll("[data-h]").forEach(t=>t.addEventListener("click",()=>{zn("tap"),ce.hat=t.dataset.h,Bo(),Nf(),xc()})),Se("ward").querySelectorAll("[data-c]").forEach(t=>t.addEventListener("click",()=>{zn("tap"),ce.color=t.dataset.c,Bo(),Nf(),xc()}))}var lm={};function Mm(n){if(lm[n])return lm[n];let t=rm(n);if(!t)return"";let e=128,i=new Wi(e,e,{colorSpace:Mi}),s=new Fs;s.environment=at.scene.environment,s.add(new Yr("#fff","#888",1.5));let r=new Jr("#fff",2);r.position.set(-2,3,4),s.add(r);let o=t();o.rotation.set(.25,-.5,0),s.add(o);let a=new En().setFromObject(o),l=a.getCenter(new N),c=a.getSize(new N).length()/2,h=new Ri(30,1,.01,50);h.position.set(l.x,l.y,l.z+c/Math.tan(15*Math.PI/180)*1.05),h.lookAt(l),at.gl.setRenderTarget(i),at.gl.setClearColor(0,0),at.gl.clear(),at.gl.render(s,h),at.gl.setRenderTarget(null);let f=new Uint8Array(e*e*4);at.gl.readRenderTargetPixels(i,0,0,e,e,f),i.dispose();let u=document.createElement("canvas");u.width=u.height=e;let d=u.getContext("2d"),p=d.createImageData(e,e);for(let g=0;g<e;g++)p.data.set(f.subarray((e-1-g)*e*4,(e-g)*e*4),g*e*4);return d.putImageData(p,0,0),o.traverse(g=>g.geometry?.dispose()),lm[n]=u.toDataURL()}var Cs=Se("confetti"),Pr=Cs.getContext("2d"),qa=[];function Dw(){Cs.width=innerWidth*2,Cs.height=innerHeight*2;let n=["#ffcc1a","#25c7a5","#ff4f8b","#7a3dff","#2f8bff","#ff8a1f"];qa=Array.from({length:140},()=>({x:Math.random()*Cs.width,y:-Math.random()*Cs.height*.5,vx:(Math.random()-.5)*6,vy:4+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:n[Math.random()*n.length|0],s:10+Math.random()*12}))}function Nw(){if(qa.length){Pr.clearRect(0,0,Cs.width,Cs.height),qa=qa.filter(n=>n.y<Cs.height+40);for(let n of qa)n.x+=n.vx,n.y+=n.vy,n.vy+=.12,n.r+=n.vr,Pr.save(),Pr.translate(n.x,n.y),Pr.rotate(n.r),Pr.fillStyle=n.c,Pr.fillRect(-n.s/2,-n.s/4,n.s,n.s/2),Pr.restore();qa.length||Pr.clearRect(0,0,Cs.width,Cs.height)}}var Lo=(n,t)=>Se(n).addEventListener("click",()=>{zn("tap"),t()});Lo("bPause",xm);Lo("bRestart",()=>{me.state!=="won"&&Lf()});Se("bUndo").addEventListener("click",()=>{(me.state==="play"||me.state==="lost")&&gm()});Lo("bHint",()=>{Nr=!Nr,Nr&&zn("hint")});Lo("bPlay",()=>Po(()=>$a(Uf())));Lo("bLevels",()=>Po(bm));Lo("bWard",Nf);Lo("bGear",Bw);document.querySelectorAll("[data-back]").forEach(n=>n.addEventListener("click",()=>{zn("tap"),Of()}));document.addEventListener("visibilitychange",()=>{gy(document.hidden),document.hidden&&xm()});var by=performance.now(),My=0,cm=2;function Iy(n){let t=Math.min(.05,(n-by)/1e3);if(by=n,My+=t,me.world&&!as&&(me.tilt=ce.tilt&&kn==="play"&&Math.abs(Pf)>7?Math.sign(Pf)*ei((Math.abs(Pf)-7)/18,0,1)*8:0,me.update(t),me.demo&&(cm-=t,cm<0))){cm=2.5+Math.random()*2;let e=me.players[0];e?.alive&&e.bodies().forEach(i=>i.applyLinearImpulse({x:0,y:i.getMass()*5},i.getWorldCenter(),!0))}if(me.world&&(me.sync(t),kn==="play")){let e=Se("germs").children;me.germs.forEach((i,s)=>e[s]?.classList.toggle("gone",!i.alive))}Cw(t,My),Nw();for(let e of at.clouds||[])e.position.x+=t*.25,e.position.x>26&&(e.position.x=-18);N0(t),requestAnimationFrame(Iy)}Ja("home");xc();Se("playLv").textContent="\u0627\u0644\u0645\u0631\u062D\u0644\u0629 "+Rs(Uf()+1);Ff?(window.HB={game:me,LEVELS:os,R:at,S:ce,toScreen:Pu,startLevel:$a,solve:Fw,relayout:mm,setMode:Ja,openWard:Nf,openMap:bm,goHome:Of,thumb:Mm,onEnd:Ry,pause:xm,showDemo:xc,undo:gm},Se("splash").remove()):setTimeout(()=>{Se("splash").classList.add("out"),setTimeout(()=>Se("splash").remove(),600)},500);requestAnimationFrame(Iy);"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js");function Fw(n,t=9,e=0,i=1){let s=i*9973+n*31,r=()=>(s=s*16807%2147483647)/2147483647;os[n].tip&&(ce.tips[os[n].tip]=1),$a(n),Ur(),as=!0;let o=me,a=f=>{for(let u=0;u<f*120&&(o.state==="play"||o.endT>0);u++)o.stepOnce()};a(.8);let l=[],c=o.hints.map(f=>f.map(u=>({x:u.x+(r()-.5)*e,y:u.y+(r()-.5)*e})));for(let f of c){if(o.state!=="play")break;o.strokeStart(f[0].x,f[0].y),o.stepOnce();for(let d=1;d<f.length;d++){let p=f[d-1],g=f[d],_=Math.max(1,Math.ceil(Math.hypot(g.x-p.x,g.y-p.y)/(t/120)));for(let m=1;m<=_;m++)o.strokeMove(p.x+(g.x-p.x)*m/_,p.y+(g.y-p.y)*m/_),o.stepOnce()}o.strokeEnd();let u=0;do a(.1),u+=.1;while(u<7&&o.state==="play"&&!(u>.4&&o.settled()));l.push(o.players.filter(d=>d.alive).map(d=>{let p=d.center();return[+(p.x/.5-.5).toFixed(1),+((16-p.y)/.5-.5).toFixed(1),+d.R.toFixed(2)]}))}let h=0;for(;h<14&&o.state==="play";)a(.1),h+=.1;return{level:n+1,state:o.state,cause:o.cause,time:+o.t.toFixed(1),left:o.germs.filter(f=>f.alive).length,steps:o.hints.length,log:l}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

planck/dist/planck.mjs:
  (**
   * Planck.js v1.5.1
   * @license The MIT license
   * @copyright Copyright (c) 2026 Erin Catto, Ali Shakiba
   *
   * Permission is hereby granted, free of charge, to any person obtaining a copy
   * of this software and associated documentation files (the "Software"), to deal
   * in the Software without restriction, including without limitation the rights
   * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   * copies of the Software, and to permit persons to whom the Software is
   * furnished to do so, subject to the following conditions:
   *
   * The above copyright notice and this permission notice shall be included in all
   * copies or substantial portions of the Software.
   *
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   * SOFTWARE.
   *)
*/
