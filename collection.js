(()=>{var vf=0,gh=1,yf=2;var _h=1,yl=2,ii=3,hn=0,Ne=1,si=2,Gn=0,vs=1,xh=2,vh=3,yh=4,Mf=5,Hi=100,bf=101,Sf=102,wf=103,Tf=104,Ef=200,Af=201,Cf=202,Rf=203,Ya=204,Za=205,If=206,Pf=207,Lf=208,Df=209,Uf=210,Nf=211,Ff=212,Bf=213,Of=214,Ml=0,bl=1,Sl=2,ys=3,wl=4,Tl=5,El=6,Al=7,Mh=0,zf=1,kf=2,Ti=0,Vf=1,Hf=2,Gf=3,Cl=4,Wf=5,Xf=6,qf=7;var bh=300,Rs=301,Is=302,Tr=303,Rl=304,ko=306,dr=1e3,Vi=1001,Ja=1002,Ge=1003,Yf=1004;var Vo=1005;var We=1006,Il=1007;var Mn=1008;var Wn=1009,Sh=1010,wh=1011,Er=1012,Pl=1013,Ji=1014,bn=1015,Ar=1016,Ll=1017,Dl=1018,Cr=1020,Th=35902,Eh=35899,Ah=1021,Ch=1022,qe=1023,pr=1026,Rr=1027,Rh=1028,Ul=1029,Ih=1030,Nl=1031;var Fl=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,Bl=35840,Ol=35841,zl=35842,kl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,Jl=37813,$l=37814,Kl=37815,jl=37816,Ql=37817,tc=37818,ec=37819,nc=37820,ic=37821,sc=36492,rc=36494,oc=36495,ac=36283,lc=36284,cc=36285,hc=36286;var po=2300,$a=2301,qa=2302,ih=2400,sh=2401,rh=2402;var Zf=3200,Jf=3201;var Ph=0,$f=1,Ei="",nn="srgb",Ms="srgb-linear",mo="linear",le="srgb";var xs=7680;var oh=519,Kf=512,jf=513,Qf=514,Lh=515,td=516,ed=517,nd=518,id=519,ah=35044,qo=35048;var Dh="300 es",Bn=2e3,go=2001;var yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,co=Math.PI/180,mr=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Uh(i,t){return(i%t+t)%t}function Jp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $p(i,t,e){return i!==t?(e-i)/(t-i):0}function ho(i,t,e){return(1-e)*i+e*t}function Kp(i,t,e,n){return ho(i,t,1-Math.exp(-e*n))}function jp(i,t=1){return t-Math.abs(Uh(i,t*2)-t)}function Qp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function em(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nm(i,t){return i+Math.random()*(t-i)}function im(i){return i*(.5-Math.random())}function sm(i){i!==void 0&&(qu=i);let t=qu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rm(i){return i*co}function om(i){return i*mr}function am(i){return(i&i-1)===0&&i!==0}function lm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ur(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $i={DEG2RAD:co,RAD2DEG:mr,generateUUID:Ps,clamp:Qt,euclideanModulo:Uh,mapLinear:Jp,inverseLerp:$p,lerp:ho,damp:Kp,pingpong:jp,smoothstep:Qp,smootherstep:tm,randInt:em,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:rm,radToDeg:om,isPowerOfTwo:am,ceilPowerOfTwo:lm,floorPowerOfTwo:cm,setQuaternionFromProperEuler:hm,normalize:en,denormalize:ur},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),S=Math.atan2(T,p*x);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let v=a*x;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new O,Yu=new On,Yt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],M=s[4],v=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*_+a*x+l*T,r[3]=o*m+a*M+l*S,r[6]=o*p+a*v+l*A,r[1]=c*_+h*x+u*T,r[4]=c*m+h*M+u*S,r[7]=c*p+h*v+u*A,r[2]=f*_+d*x+g*T,r[5]=f*m+d*M+g*S,r[8]=f*p+d*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Yt;function Nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=_o("canvas");return i.style.display="block",i}var Zu={};function gr(i){i in Zu||(Zu[i]=!0,console.warn(i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ju=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:t,whitePoint:n,transfer:mo,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var oe=um();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=_o("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fm=0,_r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dm=0,Nc=new O,Xe=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=We,o=Mn,a=qe,l=Wn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Ps(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=bh;Xe.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,T=(p+1)/2,S=(h+f)/4,A=(u+_)/4,R=(g+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=A/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Xe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xo=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),wa.subVectors(this.max,so),tr.subVectors(t.a,so),er.subVectors(t.b,so),nr.subVectors(t.c,so),Ui.subVectors(er,tr),Ni.subVectors(nr,er),ps.subVectors(tr,nr);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-ps.z,ps.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,ps.z,0,-ps.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-ps.y,ps.x,0];return!Fc(e,tr,er,nr,wa)||(e=[1,0,0,0,1,0,0,0,1],!Fc(e,tr,er,nr,wa))?!1:(Ta.crossVectors(Ui,Ni),e=[Ta.x,Ta.y,Ta.z],Fc(e,tr,er,nr,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,Sa=new Gi,tr=new O,er=new O,nr=new O,Ui=new O,Ni=new O,ps=new O,so=new O,wa=new O,Ta=new O,ms=new O;function Fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pm=new Gi,ro=new O,Bc=new O,bs=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Bc)),this.expandByPoint(ro.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mi=new O,Oc=new O,Ea=new O,Fi=new O,zc=new O,Aa=new O,kc=new O,vo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oc.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ea),a=Fi.dot(this.direction),l=-Fi.dot(Ea),c=Fi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oc).addScaledVector(Ea,f),d}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){zc.subVectors(e,t),Aa.subVectors(n,t),kc.crossVectors(zc,Aa);let o=this.direction.dot(kc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);let l=a*this.direction.dot(Aa.crossVectors(Fi,Aa));if(l<0)return null;let c=a*this.direction.dot(zc.cross(Fi));if(c<0||l+c>o)return null;let h=-a*Fi.dot(kc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),o=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mm,t,gm)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Bi.crossVectors(n,ln),Bi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Bi.crossVectors(n,ln)),Bi.normalize(),Ca.crossVectors(ln,Bi),s[0]=Bi.x,s[4]=Ca.x,s[8]=ln.x,s[1]=Bi.y,s[5]=Ca.y,s[9]=ln.y,s[2]=Bi.z,s[6]=Ca.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],T=n[15],S=s[0],A=s[4],R=s[8],y=s[12],b=s[1],E=s[5],D=s[9],F=s[13],H=s[2],z=s[6],q=s[10],j=s[14],U=s[3],B=s[7],I=s[11],N=s[15];return r[0]=o*S+a*b+l*H+c*U,r[4]=o*A+a*E+l*z+c*B,r[8]=o*R+a*D+l*q+c*I,r[12]=o*y+a*F+l*j+c*N,r[1]=h*S+u*b+f*H+d*U,r[5]=h*A+u*E+f*z+d*B,r[9]=h*R+u*D+f*q+d*I,r[13]=h*y+u*F+f*j+d*N,r[2]=g*S+_*b+m*H+p*U,r[6]=g*A+_*E+m*z+p*B,r[10]=g*R+_*D+m*q+p*I,r[14]=g*y+_*F+m*j+p*N,r[3]=x*S+M*b+v*H+T*U,r[7]=x*A+M*E+v*z+T*B,r[11]=x*R+M*D+v*q+T*I,r[15]=x*y+M*F+v*j+T*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,T=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,S=e*x+n*M+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=x*A,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*A,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*A,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,t[4]=M*A,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=T*A,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*A,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,x=l*c,M=l*h,v=l*u,T=n.x,S=n.y,A=n.z;return s[0]=(1-(_+p))*T,s[1]=(d+v)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+M)*A,s[9]=(m-x)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);let c=1/r,h=1/o,u=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Bn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===go)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Bn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===go)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ir=new O,Nn=new he,mm=new O(0,0,0),gm=new O(1,1,1),Bi=new O,Ca=new O,ln=new O,Ku=new he,ju=new On,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ju.setFromEuler(this),this.setFromQuaternion(ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_m=0,Qu=new O,sr=new On,gi=new he,Ra=new O,oo=new O,xm=new O,vm=new On,tf=new O(1,0,0),ef=new O(0,1,0),nf=new O(0,0,1),sf={type:"added"},ym={type:"removed"},rr={type:"childadded",child:null},Vc={type:"childremoved",child:null},De=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new zn,n=new On,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Yt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(tf,t)}rotateY(t){return this.rotateOnAxis(ef,t)}rotateZ(t){return this.rotateOnAxis(nf,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tf,t)}translateY(t){return this.translateOnAxis(ef,t)}translateZ(t){return this.translateOnAxis(nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(oo,Ra,this.up):gi.lookAt(Ra,oo,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(gi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sf),rr.child=t,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ym),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sf),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new O(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new O,_i=new O,Hc=new O,xi=new O,or=new O,ar=new O,rf=new O,Gc=new O,Wc=new O,Xc=new O,qc=new de,Yc=new de,Zc=new de,ki=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),_i.subVectors(n,e),Hc.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(_i),l=Fn.dot(Hc),c=_i.dot(_i),h=_i.dot(Hc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),_i.subVectors(t,e),Fn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Fn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,n),ar.subVectors(r,n),Gc.subVectors(t,n);let l=or.dot(Gc),c=ar.dot(Gc);if(l<=0&&c<=0)return e.copy(n);Wc.subVectors(t,s);let h=or.dot(Wc),u=ar.dot(Wc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(or,o);Xc.subVectors(t,r);let d=or.dot(Xc),g=ar.dot(Xc);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ar,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return rf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(rf,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(or,o).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Uh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jc(o,r,t+1/3),this.g=Jc(o,r,t),this.b=Jc(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return oe.workingToColorSpace(Ve.copy(this),t),Math.round(Qt(Ve.r*255,0,255))*65536+Math.round(Qt(Ve.g*255,0,255))*256+Math.round(Qt(Ve.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=nn){oe.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Ia);let n=ho(Oi.h,Ia.h,e),s=ho(Oi.s,Ia.s,e),r=ho(Oi.l,Ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Zt;Zt.NAMES=od;var Mm=0,Mi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=vs,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ei=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new O,Pa=new ft,bm=0,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ur(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ah&&(t.usage=this.usage),t}};var Mo=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bo=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sm=0,xn=new he,$c=new De,lr=new O,cn=new Gi,ao=new Gi,Pe=new O,ee=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?bo:Mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(cn.min,ao.min),cn.expandByPoint(Pe),Pe.addVectors(cn.max,ao.max),cn.expandByPoint(Pe)):(cn.expandByPoint(ao.min),cn.expandByPoint(ao.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pe.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(t,c),Pe.add(lr)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new O,l[R]=new O;let c=new O,h=new O,u=new O,f=new ft,d=new ft,g=new ft,_=new O,m=new O;function p(R,y,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[R].add(_),a[y].add(_),a[b].add(_),l[R].add(m),l[y].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,y=x.length;R<y;++R){let b=x[R],E=b.start,D=b.count;for(let F=E,H=E+D;F<H;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new O,v=new O,T=new O,S=new O;function A(R){T.fromBufferAttribute(s,R),S.copy(T);let y=a[R];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(S,y);let E=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,E)}for(let R=0,y=x.length;R<y;++R){let b=x[R],E=b.start,D=b.count;for(let F=E,H=E+D;F<H;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new _e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new he,gs=new vo,La=new bs,af=new O,Da=new O,Ua=new O,Na=new O,Kc=new O,Fa=new O,lf=new O,Ba=new O,pe=class extends De{constructor(t=new ee,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Kc.fromBufferAttribute(u,t),o?Fa.addScaledVector(Kc,h):Fa.addScaledVector(Kc.sub(e),h))}e.add(Fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(La.containsPoint(gs.origin)===!1&&(gs.intersectSphere(La,af)===null||gs.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(of.copy(r).invert(),gs.copy(t.ray).applyMatrix4(of),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=M;v<T;v+=3){let S=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=Oa(this,p,t,n,c,h,u,S,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Oa(this,o,t,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=M;v<T;v+=3){let S=v,A=v+1,R=v+2;s=Oa(this,p,t,n,c,h,u,S,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=m,M=m+1,v=m+2;s=Oa(this,o,t,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wm(i,t,e,n,s,r,o,a){let l;if(t.side===Ne?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===hn,a),l===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:i}}function Oa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Da),i.getVertexPosition(l,Ua),i.getVertexPosition(c,Na);let h=wm(i,t,e,n,Da,Ua,Na,lf);if(h){let u=new O;ki.getBarycoord(lf,Da,Ua,Na,u),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,u,new ft)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,u,new ft)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};ki.getNormal(Da,Ua,Na,f.normal),h.face=f,h.barycoord=u}return h}var Wi=class i extends ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(_,m,p,x,M,v,T,S,A,R,y){let b=v/A,E=T/R,D=v/2,F=T/2,H=S/2,z=A+1,q=R+1,j=0,U=0,B=new O;for(let I=0;I<q;I++){let N=I*E-F;for(let X=0;X<z;X++){let Q=X*b-D;B[_]=Q*x,B[m]=N*M,B[p]=H,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[p]=S>0?1:-1,h.push(B.x,B.y,B.z),u.push(X/A),u.push(1-I/R),j+=1}}for(let I=0;I<R;I++)for(let N=0;N<A;N++){let X=f+N+z*I,Q=f+N+z*(I+1),$=f+(N+1)+z*(I+1),st=f+(N+1)+z*I;l.push(X,Q,st),l.push(Q,$,st),U+=6}a.addGroup(d,U,y),d+=U,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var ad={clone:Ls,merge:Ye},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},bi=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new O,cf=new ft,hf=new ft,He=class extends bi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cr=-90,hr=1,tl=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new He(cr,hr,t,e);r.layers=this.layers,this.add(r);let o=new He(cr,hr,t,e);o.layers=this.layers,this.add(o);let a=new He(cr,hr,t,e);a.layers=this.layers,this.add(a);let l=new He(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new He(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},So=class extends Xe{constructor(t=[],e=Rs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},el=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wi(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Gn});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===Mn&&(e.minFilter=We),new tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ge=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Si=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ss=class extends Xe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ge,h=Ge,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jc=new O,Rm=new O,Im=new Yt,Qn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross(Rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Im.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new bs,Pm=new ft(.5,.5),za=new O,vr=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,p-g,T-x).normalize(),s[1].setComponents(c+o,d+h,p+g,T+x).normalize(),s[2].setComponents(c+a,d+u,p+_,T+M).normalize(),s[3].setComponents(c-a,d-u,p-_,T-M).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,T-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,T-v).normalize(),e===Bn)s[5].setComponents(c+l,d+f,p+m,T+v).normalize();else if(e===go)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Pm.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nl=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uf=new he,lh=new vo,ka=new bs,Va=new O,wo=class extends De{constructor(t=new ee,e=new nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;uf.copy(s).invert(),lh.copy(t.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);Va.fromBufferAttribute(u,m),ff(Va,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Va.fromBufferAttribute(u,g),ff(Va,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ff(i,t,e,n,s,r,o){let a=lh.distanceSqToPoint(i);if(a<e){let l=new O;lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var To=class extends Xe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ge,this.minFilter=Ge,this.generateMipmaps=!1,this.needsUpdate=!0}};var Eo=class extends Xe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends Xe{constructor(t,e,n=Ji,s,r,o,a=Ge,l=Ge,c,h=pr,u=1){if(h!==pr&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Co=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ro=class i extends ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,_=s+1,m=new O,p=new O;for(let x=0;x<=g;x++){let M=0,v=0,T=0,S=0;if(x<=n){let y=x/n,b=y*Math.PI/2;v=-h-t*Math.cos(b),T=t*Math.sin(b),S=-t*Math.cos(b),M=y*u}else if(x<=n+r){let y=(x-n)/r;v=-h+y*e,T=t,S=0,M=u+y*f}else{let y=(x-n-r)/n,b=y*Math.PI/2;v=h+t*Math.sin(b),T=t*Math.cos(b),S=t*Math.sin(b),M=u+f+y*u}let A=Math.max(0,Math.min(1,M/d)),R=0;x===0?R=.5/s:x===g&&(R=-.5/s);for(let y=0;y<=s;y++){let b=y/s,E=b*Math.PI*2,D=Math.sin(E),F=Math.cos(E);p.x=-T*F,p.y=v,p.z=T*D,a.push(p.x,p.y,p.z),m.set(-T*F,S,T*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+R,A)}if(x>0){let y=(x-1)*_;for(let b=0;b<s;b++){let E=y+b,D=y+b+1,F=x*_+b,H=x*_+b+1;o.push(E,D,F),o.push(D,H,F)}}}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xi=class i extends ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class i extends ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function x(){let v=new O,T=new O,S=0,A=(e-t)/n;for(let R=0;R<=r;R++){let y=[],b=R/r,E=b*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,H=F*l+a,z=Math.sin(H),q=Math.cos(H);T.x=E*z,T.y=-b*n+m,T.z=E*q,u.push(T.x,T.y,T.z),v.set(z,A,q).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-b),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let b=_[y][R],E=_[y+1][R],D=_[y+1][R+1],F=_[y][R+1];(t>0||y!==0)&&(h.push(b,E,F),S+=3),(e>0||y!==r-1)&&(h.push(E,D,F),S+=3)}c.addGroup(p,S,0),p+=S}function M(v){let T=g,S=new ft,A=new O,R=0,y=v===!0?t:e,b=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let E=g;for(let D=0;D<=s;D++){let H=D/s*l+a,z=Math.cos(H),q=Math.sin(H);A.x=y*q,A.y=m*b,A.z=y*z,u.push(A.x,A.y,A.z),f.push(0,b,0),S.x=z*.5+.5,S.y=q*.5*b+.5,d.push(S.x,S.y),g++}for(let D=0;D<s;D++){let F=T+D,H=E+D;v===!0?h.push(H,H+1,F):h.push(H+1,H,F),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new he;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},yr=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},il=class extends yr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ha=new O,Qc=new Bh,th=new Bh,eh=new Bh,sl=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),c=Ha);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),th.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),eh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),th.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Qc.calc(l),th.calc(l),eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function df(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Lm(i,t){let e=1-i;return e*e*t}function Dm(i,t){return 2*(1-i)*i*t}function Um(i,t){return i*i*t}function uo(i,t,e,n){return Lm(i,t)+Dm(i,e)+Um(i,n)}function Nm(i,t){let e=1-i;return e*e*e*t}function Fm(i,t){let e=1-i;return 3*e*e*i*t}function Bm(i,t){return 3*(1-i)*i*i*t}function Om(i,t){return i*i*i*t}function fo(i,t,e,n,s){return Nm(i,t)+Fm(i,e)+Bm(i,n)+Om(i,s)}var wi=class extends un{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends un{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y),fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends un{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends un{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends un{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends un{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y),uo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(df(a,l.x,c.x,h.x,u.x),df(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:sl,CubicBezierCurve:wi,CubicBezierCurve3:rl,EllipseCurve:yr,LineCurve:Io,LineCurve3:ol,QuadraticBezierCurve:Po,QuadraticBezierCurve3:al,SplineCurve:Lo}),Mr=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ch[s.type]().fromJSON(s))}return this}},Vn=class extends Mr{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Io(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Po(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new wi(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new yr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yn=class extends Vn{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Vn().fromJSON(s))}return this}};function zm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ld(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wm(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Do(r,o,e,a,l,c,0),o}function ld(i,t,e,n,s){let r;if(s===e0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=pf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=pf(o/n|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(No(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||xe(e.prev,e,e.next)===0)){if(No(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Do(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vm(i,n,s,r):km(i)){t.push(l.i,i.i,c.i),No(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hm(ws(i),t),Do(i,t,e,n,s,r,2)):o===2&&Gm(i,t,e,n,s,r):Do(ws(i),t,e,n,s,r,1);break}}}function km(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&lo(s,a,r,l,o,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),p=hh(d,g,t,e,n),x=hh(_,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=x;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&lo(a,h,l,u,c,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&lo(a,h,l,u,c,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&lo(a,h,l,u,c,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&lo(a,h,l,u,c,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!br(n,s)&&hd(n,e,e.next,s)&&Uo(n,s)&&Uo(s,n)&&(t.push(n.i,e.i,s.i),No(e),No(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function Gm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jm(o,a)){let l=ud(o,a);o=ws(o,o.next),l=ws(l,l.next),Do(o,t,e,n,s,r,0),Do(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ld(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Km(c))}s.sort(Xm);for(let r=0;r<s.length;r++)e=qm(s[r],e);return e}function Xm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qm(i,t){let e=Ym(i,t);if(!e)return t;let n=ud(e,i);return ws(n,n.next),ws(e,e.next)}function Ym(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Uo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Zm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Zm(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Jm(i,t,e,n){let s=i;do s.z===0&&(s.z=hh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$m(s)}function $m(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function hh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&cd(i,t,e,n,s,r,o,a)}function jm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qm(i,t)&&(Uo(i,t)&&Uo(t,i)&&t0(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||br(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){let s=Wa(xe(i,t,e)),r=Wa(xe(i,t,n)),o=Wa(xe(e,n,i)),a=Wa(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Ga(i,e,t)||r===0&&Ga(i,n,t)||o===0&&Ga(e,i,n)||a===0&&Ga(e,t,n))}function Ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wa(i){return i>0?1:i<0?-1:0}function Qm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Uo(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function t0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){let e=uh(i.i,i.x,i.y),n=uh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pf(i,t,e,n){let s=uh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fh=class{static triangulate(t,e,n=2){return zm(t,e,n)}},ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];mf(t),gf(n,t);let o=t.length;e.forEach(mf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,gf(n,e[l]);let a=fh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function mf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ni=class i extends ee{constructor(t=new yn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:n0,M,v=!1,T,S,A,R;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),S=new O,A=new O,R=new O),f||(m=0,d=0,g=0,_=0);let y=a.extractPoints(c),b=y.shape,E=y.holes;if(!ti.isClockWise(b)){b=b.reverse();for(let lt=0,it=E.length;lt<it;lt++){let rt=E[lt];ti.isClockWise(rt)&&(E[lt]=rt.reverse())}}function F(lt){let rt=10000000000000001e-36,K=lt[0];for(let pt=1;pt<=lt.length;pt++){let ut=pt%lt.length,_t=lt[ut],Vt=_t.x-K.x,zt=_t.y-K.y,P=Vt*Vt+zt*zt,w=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(K.x),Math.abs(K.y)),Z=rt*w*w;if(P<=Z){lt.splice(ut,1),pt--;continue}K=_t}}F(b),E.forEach(F);let H=E.length,z=b;for(let lt=0;lt<H;lt++){let it=E[lt];b=b.concat(it)}function q(lt,it,rt){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(it,rt)}let j=b.length;function U(lt,it,rt){let K,pt,ut,_t=lt.x-it.x,Vt=lt.y-it.y,zt=rt.x-lt.x,P=rt.y-lt.y,w=_t*_t+Vt*Vt,Z=_t*P-Vt*zt;if(Math.abs(Z)>Number.EPSILON){let nt=Math.sqrt(w),dt=Math.sqrt(zt*zt+P*P),ot=it.x-Vt/nt,It=it.y+_t/nt,Mt=rt.x-P/dt,Lt=rt.y+zt/dt,Dt=((Mt-ot)*P-(Lt-It)*zt)/(_t*P-Vt*zt);K=ot+_t*Dt-lt.x,pt=It+Vt*Dt-lt.y;let xt=K*K+pt*pt;if(xt<=2)return new ft(K,pt);ut=Math.sqrt(xt/2)}else{let nt=!1;_t>Number.EPSILON?zt>Number.EPSILON&&(nt=!0):_t<-Number.EPSILON?zt<-Number.EPSILON&&(nt=!0):Math.sign(Vt)===Math.sign(P)&&(nt=!0),nt?(K=-Vt,pt=_t,ut=Math.sqrt(w)):(K=_t,pt=Vt,ut=Math.sqrt(w/2))}return new ft(K/ut,pt/ut)}let B=[];for(let lt=0,it=z.length,rt=it-1,K=lt+1;lt<it;lt++,rt++,K++)rt===it&&(rt=0),K===it&&(K=0),B[lt]=U(z[lt],z[rt],z[K]);let I=[],N,X=B.concat();for(let lt=0,it=H;lt<it;lt++){let rt=E[lt];N=[];for(let K=0,pt=rt.length,ut=pt-1,_t=K+1;K<pt;K++,ut++,_t++)ut===pt&&(ut=0),_t===pt&&(_t=0),N[K]=U(rt[K],rt[ut],rt[_t]);I.push(N),X=X.concat(N)}let Q;if(m===0)Q=ti.triangulateShape(z,E);else{let lt=[],it=[];for(let rt=0;rt<m;rt++){let K=rt/m,pt=d*Math.cos(K*Math.PI/2),ut=g*Math.sin(K*Math.PI/2)+_;for(let _t=0,Vt=z.length;_t<Vt;_t++){let zt=q(z[_t],B[_t],ut);ht(zt.x,zt.y,-pt),K===0&&lt.push(zt)}for(let _t=0,Vt=H;_t<Vt;_t++){let zt=E[_t];N=I[_t];let P=[];for(let w=0,Z=zt.length;w<Z;w++){let nt=q(zt[w],N[w],ut);ht(nt.x,nt.y,-pt),K===0&&P.push(nt)}K===0&&it.push(P)}}Q=ti.triangulateShape(lt,it)}let $=Q.length,st=g+_;for(let lt=0;lt<j;lt++){let it=f?q(b[lt],X[lt],st):b[lt];v?(A.copy(T.normals[0]).multiplyScalar(it.x),S.copy(T.binormals[0]).multiplyScalar(it.y),R.copy(M[0]).add(A).add(S),ht(R.x,R.y,R.z)):ht(it.x,it.y,0)}for(let lt=1;lt<=h;lt++)for(let it=0;it<j;it++){let rt=f?q(b[it],X[it],st):b[it];v?(A.copy(T.normals[lt]).multiplyScalar(rt.x),S.copy(T.binormals[lt]).multiplyScalar(rt.y),R.copy(M[lt]).add(A).add(S),ht(R.x,R.y,R.z)):ht(rt.x,rt.y,u/h*lt)}for(let lt=m-1;lt>=0;lt--){let it=lt/m,rt=d*Math.cos(it*Math.PI/2),K=g*Math.sin(it*Math.PI/2)+_;for(let pt=0,ut=z.length;pt<ut;pt++){let _t=q(z[pt],B[pt],K);ht(_t.x,_t.y,u+rt)}for(let pt=0,ut=E.length;pt<ut;pt++){let _t=E[pt];N=I[pt];for(let Vt=0,zt=_t.length;Vt<zt;Vt++){let P=q(_t[Vt],N[Vt],K);v?ht(P.x,P.y+M[h-1].y,M[h-1].x+rt):ht(P.x,P.y,u+rt)}}}k(),V();function k(){let lt=s.length/3;if(f){let it=0,rt=j*it;for(let K=0;K<$;K++){let pt=Q[K];at(pt[2]+rt,pt[1]+rt,pt[0]+rt)}it=h+m*2,rt=j*it;for(let K=0;K<$;K++){let pt=Q[K];at(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let it=0;it<$;it++){let rt=Q[it];at(rt[2],rt[1],rt[0])}for(let it=0;it<$;it++){let rt=Q[it];at(rt[0]+j*h,rt[1]+j*h,rt[2]+j*h)}}n.addGroup(lt,s.length/3-lt,0)}function V(){let lt=s.length/3,it=0;J(z,it),it+=z.length;for(let rt=0,K=E.length;rt<K;rt++){let pt=E[rt];J(pt,it),it+=pt.length}n.addGroup(lt,s.length/3-lt,1)}function J(lt,it){let rt=lt.length;for(;--rt>=0;){let K=rt,pt=rt-1;pt<0&&(pt=lt.length-1);for(let ut=0,_t=h+m*2;ut<_t;ut++){let Vt=j*ut,zt=j*(ut+1),P=it+K+Vt,w=it+pt+Vt,Z=it+pt+zt,nt=it+K+zt;vt(P,w,Z,nt)}}}function ht(lt,it,rt){l.push(lt),l.push(it),l.push(rt)}function at(lt,it,rt){Nt(lt),Nt(it),Nt(rt);let K=s.length/3,pt=x.generateTopUV(n,s,K-3,K-2,K-1);L(pt[0]),L(pt[1]),L(pt[2])}function vt(lt,it,rt,K){Nt(lt),Nt(it),Nt(K),Nt(it),Nt(rt),Nt(K);let pt=s.length/3,ut=x.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);L(ut[0]),L(ut[1]),L(ut[3]),L(ut[1]),L(ut[2]),L(ut[3])}function Nt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function L(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ch[s.type]().fromJSON(s)),new i(n,t.options)}},n0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-u),new ft(f,1-g),new ft(_,1-p)]:[new ft(a,1-l),new ft(h,1-u),new ft(d,1-g),new ft(m,1-p)]}};function i0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qi=class i extends ee{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new O,f=new ft,d=new O,g=new O,_=new O,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let x=0;x<=e;x++){let M=n+x*h*s,v=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),f.x=x/e,f.y=S/(t.length-1),a.push(f.x,f.y);let A=l[3*S+0]*v,R=l[3*S+1],y=l[3*S+0]*T;c.push(A,R,y)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let v=M+x*t.length,T=v,S=v+t.length,A=v+t.length+1,R=v+1;r.push(T,S,R),r.push(A,R,S)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ts=class i extends ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let M=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),S=x+1+c*p;d.push(M,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Es=class i extends ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new O,g=new ft;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let x=p+m,M=x,v=x+n+1,T=x+n+2,S=x+1;a.push(M,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Fo=class i extends ee{constructor(t=new yn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;ti.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];ti.isClockWise(x)===!0&&(g[m]=x.reverse())}let _=ti.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=_.length;m<p;m++){let x=_[m],M=x[0]+u,v=x[1]+u,T=x[2]+u;n.push(M,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return s0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function s0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Hn=class i extends ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(S+v,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let M=h[p][x+1],v=h[p][x],T=h[p+1][x],S=h[p+1][x+1];(p!==0||o>0)&&d.push(M,v,S),(p!==n-1||l<Math.PI)&&d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sr=class i extends ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fn=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ll=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function r0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hl=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*_+.5*g,v=d*m-d*_;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+x*o[c+T]+M*o[l+T]+v*o[u+T];return r}},ul=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&r0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=$a;var Yi=class extends dn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=po;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="color";var pl=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="number";var ml=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)On.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends dn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=po;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fd=new _l,xl=class{constructor(t){this.manager=t!==void 0?t:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oo=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zo=class extends Oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nh=new he,_f=new O,xf=new O,dh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;_f.setFromMatrixPosition(t.matrixWorld),e.position.copy(_f),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cs=class extends bi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ph=class extends dh{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new ph}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vl=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Oh="\\[\\]\\.:\\/",o0=new RegExp("["+Oh+"]","g"),zh="[^"+Oh+"]",a0="[^"+Oh.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",zh),c0=/(WCOD+)?/.source.replace("WCOD",a0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),f0=new RegExp("^"+l0+c0+h0+u0+"$"),d0=["material","materials","bones","map"],mh=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);d0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=mh;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);function kh(i,t,e,n){let s=p0(n);switch(e){case Ah:return i*t;case Rh:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case Ih:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case qe:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case kl:return Math.max(i,16)*Math.max(t,8)/4;case Bl:case zl:return Math.max(i,8)*Math.max(t,8)/2;case Vl:case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sc:case rc:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ac:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p0(i){switch(i){case Wn:case Sh:return{byteLength:1,components:1};case Er:case wh:case Ar:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Ji:case Pl:case bn:return{byteLength:4,components:1};case Th:case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Fd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,q0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Mg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,o_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,a_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,f_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,P_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,O_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,k_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,H_=`#define NORMAL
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
}`,G_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,W_=`#define PHONG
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
}`,X_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Z_=`#define TOON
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
}`,J_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:S0,alphahash_pars_fragment:w0,alphamap_fragment:T0,alphamap_pars_fragment:E0,alphatest_fragment:A0,alphatest_pars_fragment:C0,aomap_fragment:R0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:B0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:V0,color_fragment:H0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:$0,emissivemap_fragment:K0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:_g,lights_phong_fragment:xg,lights_phong_pars_fragment:vg,lights_physical_fragment:yg,lights_physical_pars_fragment:Mg,lights_fragment_begin:bg,lights_fragment_maps:Sg,lights_fragment_end:wg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Cg,map_fragment:Rg,map_pars_fragment:Ig,map_particle_fragment:Pg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Bg,morphtarget_pars_vertex:Og,morphtarget_vertex:zg,normal_fragment_begin:kg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Gg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:$g,packing:Kg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:t_,dithering_pars_fragment:e_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:i_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:r_,shadowmap_vertex:o_,shadowmask_pars_fragment:a_,skinbase_vertex:l_,skinning_pars_vertex:c_,skinning_vertex:h_,skinnormal_vertex:u_,specularmap_fragment:f_,specularmap_pars_fragment:d_,tonemapping_fragment:p_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:__,uv_pars_fragment:x_,uv_pars_vertex:v_,uv_vertex:y_,worldpos_vertex:M_,background_vert:b_,background_frag:S_,backgroundCube_vert:w_,backgroundCube_frag:T_,cube_vert:E_,cube_frag:A_,depth_vert:C_,depth_frag:R_,distanceRGBA_vert:I_,distanceRGBA_frag:P_,equirect_vert:L_,equirect_frag:D_,linedashed_vert:U_,linedashed_frag:N_,meshbasic_vert:F_,meshbasic_frag:B_,meshlambert_vert:O_,meshlambert_frag:z_,meshmatcap_vert:k_,meshmatcap_frag:V_,meshnormal_vert:H_,meshnormal_frag:G_,meshphong_vert:W_,meshphong_frag:X_,meshphysical_vert:q_,meshphysical_frag:Y_,meshtoon_vert:Z_,meshtoon_frag:J_,points_vert:$_,points_frag:K_,shadow_vert:j_,shadow_frag:Q_,sprite_vert:tx,sprite_frag:ex},Ct={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ri={basic:{uniforms:Ye([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Ye([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Ye([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Ye([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Ye([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Ye([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Ye([Ct.points,Ct.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Ye([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Ye([Ct.common,Ct.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Ye([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Ye([Ct.sprite,Ct.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Ye([Ct.common,Ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Ye([Ct.lights,Ct.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ri.physical={uniforms:Ye([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var uc={r:0,b:0,g:0},Ds=new zn,nx=new he;function ix(i,t,e,n,s,r,o){let a=new Zt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1,T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===ko)?(h===void 0&&(h=new pe(new Wi(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ls(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ds.copy(v.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(Ds)),h.material.toneMapped=oe.getTransfer(T.colorSpace)!==le,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new pe(new Ts(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ls(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(uc,Fh(i)),n.buffers.color.setClear(uc.r,uc.g,uc.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:x}}function sx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,E,D,F,H){let z=!1,q=u(F,D,E);r!==q&&(r=q,c(r.object)),z=d(b,F,D,H),z&&g(b,F,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(b,E,D,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,E,D){let F=D.wireframe===!0,H=n[b.id];H===void 0&&(H={},n[b.id]=H);let z=H[E.id];z===void 0&&(z={},H[E.id]=z);let q=z[F];return q===void 0&&(q=f(l()),z[F]=q),q}function f(b){let E=[],D=[],F=[];for(let H=0;H<e;H++)E[H]=0,D[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,E,D,F){let H=r.attributes,z=E.attributes,q=0,j=D.getAttributes();for(let U in j)if(j[U].location>=0){let I=H[U],N=z[U];if(N===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(N=b.instanceColor)),I===void 0||I.attribute!==N||N&&I.data!==N.data)return!0;q++}return r.attributesNum!==q||r.index!==F}function g(b,E,D,F){let H={},z=E.attributes,q=0,j=D.getAttributes();for(let U in j)if(j[U].location>=0){let I=z[U];I===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(I=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(I=b.instanceColor));let N={};N.attribute=I,I&&I.data&&(N.data=I.data),H[U]=N,q++}r.attributes=H,r.attributesNum=q,r.index=F}function _(){let b=r.newAttributes;for(let E=0,D=b.length;E<D;E++)b[E]=0}function m(b){p(b,0)}function p(b,E){let D=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;D[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),H[b]!==E&&(i.vertexAttribDivisor(b,E),H[b]=E)}function x(){let b=r.newAttributes,E=r.enabledAttributes;for(let D=0,F=E.length;D<F;D++)E[D]!==b[D]&&(i.disableVertexAttribArray(D),E[D]=0)}function M(b,E,D,F,H,z,q){q===!0?i.vertexAttribIPointer(b,E,D,H,z):i.vertexAttribPointer(b,E,D,F,H,z)}function v(b,E,D,F){_();let H=F.attributes,z=D.getAttributes(),q=E.defaultAttributeValues;for(let j in z){let U=z[j];if(U.location>=0){let B=H[j];if(B===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),B!==void 0){let I=B.normalized,N=B.itemSize,X=t.get(B);if(X===void 0)continue;let Q=X.buffer,$=X.type,st=X.bytesPerElement,k=$===i.INT||$===i.UNSIGNED_INT||B.gpuType===Pl;if(B.isInterleavedBufferAttribute){let V=B.data,J=V.stride,ht=B.offset;if(V.isInstancedInterleavedBuffer){for(let at=0;at<U.locationSize;at++)p(U.location+at,V.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<U.locationSize;at++)m(U.location+at);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let at=0;at<U.locationSize;at++)M(U.location+at,N/U.locationSize,$,I,J*st,(ht+N/U.locationSize*at)*st,k)}else{if(B.isInstancedBufferAttribute){for(let V=0;V<U.locationSize;V++)p(U.location+V,B.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let V=0;V<U.locationSize;V++)m(U.location+V);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let V=0;V<U.locationSize;V++)M(U.location+V,N/U.locationSize,$,I,N*st,N/U.locationSize*V*st,k)}}else if(q!==void 0){let I=q[j];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(U.location,I);break;case 3:i.vertexAttrib3fv(U.location,I);break;case 4:i.vertexAttrib4fv(U.location,I);break;default:i.vertexAttrib1fv(U.location,I)}}}}x()}function T(){R();for(let b in n){let E=n[b];for(let D in E){let F=E[D];for(let H in F)h(F[H].object),delete F[H];delete E[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let D in E){let F=E[D];for(let H in F)h(F[H].object),delete F[H];delete E[D]}delete n[b.id]}function A(b){for(let E in n){let D=n[E];if(D[b.id]===void 0)continue;let F=D[b.id];for(let H in F)h(F[H].object),delete F[H];delete D[b.id]}}function R(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function rx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ox(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==qe&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function ax(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,M=x*4,v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let T=0;T!==M;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function lx(i){let t=new WeakMap;function e(o,a){return a===Tr?o.mapping=Rs:a===Rl&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tr||a===Rl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new el(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pr=4,dd=[.125,.215,.35,.446,.526,.582],Fs=20,Vh=new Cs,pd=new Zt,Hh=null,Gh=0,Wh=0,Xh=!1,Ns=(1+Math.sqrt(5))/2,Ir=1/Ns,md=[new O(-Ns,Ir,0),new O(Ns,Ir,0),new O(-Ir,0,Ns),new O(Ir,0,Ns),new O(0,Ns,-Ir),new O(0,Ns,Ir),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],cx=new O,Dr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cx}=r;Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hh,Gh,Wh),this._renderer.xr.enabled=Xh,t.scissorTest=!1,fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Ar,format:qe,colorSpace:Ms,depthBuffer:!1},s=gd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(r)),this._blurMaterial=ux(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Vh)}_sceneToCubeUV(t,e,n,s,r){let l=new He(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(pd),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new ei({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),m=new pe(new Wi,_),p=!1,x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(pd),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let T=this._cubeSize;fc(s,v*T,M>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Rs||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Vh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=md[(s-r-1)%md.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Fs;m>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);let p=[],x=0;for(let A=0;A<Fs;++A){let R=A/_,y=Math.exp(-R*R/2);p.push(y),A===0?x+=y:A<m&&(x+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[s],T=3*v*(s>M-Pr?s-M+Pr:0),S=4*(this._cubeSize-v);fc(e,T,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Vh)}};function hx(i){let t=[],e=[],n=[],s=i,r=i-Pr+1+dd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Pr?l=dd[o-i+Pr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,R=S>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(y,_*g*S),M.set(f,m*g*S);let b=[S,S,S,S,S,S];v.set(b,p*g*S)}let T=new ee;T.setAttribute("position",new _e(x,_)),T.setAttribute("uv",new _e(M,m)),T.setAttribute("faceIndex",new _e(v,p)),t.push(T),s>Pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gd(i,t,e){let n=new vn(i,t,e);return n.texture.mapping=ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ux(i,t,e){let n=new Float32Array(Fs),s=new O(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function _d(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function xd(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function fx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Tr||l===Rl,h=l===Rs||l===Is;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Dr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Dr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function dx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){let T=x[M+0],S=x[M+1],A=x[M+2];f.push(T,S,S,A,A,T)}}else if(g!==void 0){let x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){let T=M+0,S=M+1,A=M+2;f.push(T,S,S,A,A,T)}}else return;let m=new(Nh(f)?bo:Mo)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _x(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*u),A=new xo(S,v,T,u);A.type=bn,A.needsUpdate=!0;let R=M*4;for(let b=0;b<u;b++){let E=m[b],D=p[b],F=x[b],H=v*T*4*b;for(let z=0;z<E.count;z++){let q=z*R;d===!0&&(s.fromBufferAttribute(E,z),S[H+q+0]=s.x,S[H+q+1]=s.y,S[H+q+2]=s.z,S[H+q+3]=0),g===!0&&(s.fromBufferAttribute(D,z),S[H+q+4]=s.x,S[H+q+5]=s.y,S[H+q+6]=s.z,S[H+q+7]=0),_===!0&&(s.fromBufferAttribute(F,z),S[H+q+8]=s.x,S[H+q+9]=s.y,S[H+q+10]=s.z,S[H+q+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ft(v,T)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Bd=new Xe,vd=new Ao(1,1),Od=new xo,zd=new Qa,kd=new So,yd=[],Md=[],bd=new Float32Array(16),Sd=new Float32Array(9),wd=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yd[s];if(r===void 0&&(r=new Float32Array(s),yd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pc(i,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;wd.set(n),i.uniformMatrix2fv(this.addr,!1,wd),Ce(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Sd.set(n),i.uniformMatrix3fv(this.addr,!1,Sd),Ce(e,n)}}function Tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;bd.set(n),i.uniformMatrix4fv(this.addr,!1,bd),Ce(e,n)}}function Ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vd.compareFunction=Lh,r=vd):r=Bd,e.setTexture2D(t||r,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zd,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kd,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Od,s)}function Ox(i){switch(i){case 5126:return vx;case 35664:return yx;case 35665:return Mx;case 35666:return bx;case 35674:return Sx;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ex;case 35667:case 35671:return Ax;case 35668:case 35672:return Cx;case 35669:case 35673:return Rx;case 5125:return Ix;case 36294:return Px;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Bx}}function zx(i,t){i.uniform1fv(this.addr,t)}function kx(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function Vx(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hx(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function Gx(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wx(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xx(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qx(i,t){i.uniform1iv(this.addr,t)}function Yx(i,t){i.uniform2iv(this.addr,t)}function Zx(i,t){i.uniform3iv(this.addr,t)}function Jx(i,t){i.uniform4iv(this.addr,t)}function $x(i,t){i.uniform1uiv(this.addr,t)}function Kx(i,t){i.uniform2uiv(this.addr,t)}function jx(i,t){i.uniform3uiv(this.addr,t)}function Qx(i,t){i.uniform4uiv(this.addr,t)}function tv(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bd,r[o])}function ev(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zd,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||kd,r[o])}function iv(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Od,r[o])}function sv(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Vx;case 35666:return Hx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return $x;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ox(e.type)}},Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Td(i,t){i.seq.push(t),i.map[t.id]=t}function rv(i,t,e){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Td(e,c===void 0?new Yh(a,i,t):new Zh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Jh(a),Td(e,u)),e=u}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);rv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ed(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ov=37297,av=0;function lv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ad=new Yt;function cv(i){oe._getMatrix(Ad,oe.workingColorSpace,i);let t=`mat3( ${Ad.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case mo:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(t),a)}else return r}function hv(i,t){let e=cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uv(i,t){let e;switch(t){case Vf:e="Linear";break;case Hf:e="Reinhard";break;case Gf:e="Cineon";break;case Cl:e="ACESFilmic";break;case Xf:e="AgX";break;case qf:e="Neutral";break;case Wf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new O;function fv(){oe.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function pv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Yo(i){return i!==""}function Rd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(gv,xv)}var _v=new Map;function xv(i,t){let e=Kt[t];if(e===void 0){let n=_v.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $h(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(i){return i.replace(vv,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ld(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Mv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function bv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Is:t="ENVMAP_TYPE_CUBE";break;case ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function wv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mh:t="ENVMAP_BLENDING_MULTIPLY";break;case zf:t="ENVMAP_BLENDING_MIX";break;case kf:t="ENVMAP_BLENDING_ADD";break}return t}function Tv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ev(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Mv(e),c=bv(e),h=Sv(e),u=wv(e),f=Tv(e),d=dv(e),g=pv(r),_=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(m=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),o=$h(o),o=Rd(o,e),o=Id(o,e),a=$h(a),a=Rd(a,e),a=Id(a,e),o=Pd(o),a=Pd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+m+o,v=x+p+a,T=Ed(s,s.VERTEX_SHADER,M),S=Ed(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(S)||"",z=D.trim(),q=F.trim(),j=H.trim(),U=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,S);else{let I=Cd(s,T,"vertex"),N=Cd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+I+`
`+N)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(q===""||j==="")&&(B=!1);B&&(E.diagnostics={runnable:U,programLog:z,vertexShader:{log:q,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(T),s.deleteShader(S),R=new Lr(s,_),y=mv(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,ov)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=S,this}var Av=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}};function Cv(i,t,e,n,s,r,o){let a=new yo,l=new Kh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,E,D,F){let H=D.fog,z=F.geometry,q=y.isMeshStandardMaterial?D.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),U=j&&j.mapping===ko?j.image.height:null,B=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let I=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,N=I!==void 0?I.length:0,X=0;z.morphAttributes.position!==void 0&&(X=1),z.morphAttributes.normal!==void 0&&(X=2),z.morphAttributes.color!==void 0&&(X=3);let Q,$,st,k;if(B){let te=ri[B];Q=te.vertexShader,$=te.fragmentShader}else Q=y.vertexShader,$=y.fragmentShader,l.update(y),st=l.getVertexShaderID(y),k=l.getFragmentShaderID(y);let V=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ht=F.isInstancedMesh===!0,at=F.isBatchedMesh===!0,vt=!!y.map,Nt=!!y.matcap,L=!!j,lt=!!y.aoMap,it=!!y.lightMap,rt=!!y.bumpMap,K=!!y.normalMap,pt=!!y.displacementMap,ut=!!y.emissiveMap,_t=!!y.metalnessMap,Vt=!!y.roughnessMap,zt=y.anisotropy>0,P=y.clearcoat>0,w=y.dispersion>0,Z=y.iridescence>0,nt=y.sheen>0,dt=y.transmission>0,ot=zt&&!!y.anisotropyMap,It=P&&!!y.clearcoatMap,Mt=P&&!!y.clearcoatNormalMap,Lt=P&&!!y.clearcoatRoughnessMap,Dt=Z&&!!y.iridescenceMap,xt=Z&&!!y.iridescenceThicknessMap,Et=nt&&!!y.sheenColorMap,Gt=nt&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,Tt=!!y.specularColorMap,Wt=!!y.specularIntensityMap,W=dt&&!!y.transmissionMap,yt=dt&&!!y.thicknessMap,bt=!!y.gradientMap,Rt=!!y.alphaMap,gt=y.alphaTest>0,ct=!!y.alphaHash,Pt=!!y.extensions,Xt=Ti;y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let ce={shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:$,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:k,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:at,batchingColor:at&&F._colorsTexture!==null,instancing:ht,instancingColor:ht&&F.instanceColor!==null,instancingMorph:ht&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ms,alphaToCoverage:!!y.alphaToCoverage,map:vt,matcap:Nt,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:U,aoMap:lt,lightMap:it,bumpMap:rt,normalMap:K,displacementMap:f&&pt,emissiveMap:ut,normalMapObjectSpace:K&&y.normalMapType===$f,normalMapTangentSpace:K&&y.normalMapType===Ph,metalnessMap:_t,roughnessMap:Vt,anisotropy:zt,anisotropyMap:ot,clearcoat:P,clearcoatMap:It,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Lt,dispersion:w,iridescence:Z,iridescenceMap:Dt,iridescenceThicknessMap:xt,sheen:nt,sheenColorMap:Et,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:Tt,specularIntensityMap:Wt,transmission:dt,transmissionMap:W,thicknessMap:yt,gradientMap:bt,opaque:y.transparent===!1&&y.blending===vs&&y.alphaToCoverage===!1,alphaMap:Rt,alphaTest:gt,alphaHash:ct,combine:y.combine,mapUv:vt&&_(y.map.channel),aoMapUv:lt&&_(y.aoMap.channel),lightMapUv:it&&_(y.lightMap.channel),bumpMapUv:rt&&_(y.bumpMap.channel),normalMapUv:K&&_(y.normalMap.channel),displacementMapUv:pt&&_(y.displacementMap.channel),emissiveMapUv:ut&&_(y.emissiveMap.channel),metalnessMapUv:_t&&_(y.metalnessMap.channel),roughnessMapUv:Vt&&_(y.roughnessMap.channel),anisotropyMapUv:ot&&_(y.anisotropyMap.channel),clearcoatMapUv:It&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(y.sheenRoughnessMap.channel),specularMapUv:Ft&&_(y.specularMap.channel),specularColorMapUv:Tt&&_(y.specularColorMap.channel),specularIntensityMapUv:Wt&&_(y.specularIntensityMap.channel),transmissionMapUv:W&&_(y.transmissionMap.channel),thicknessMapUv:yt&&_(y.thicknessMap.channel),alphaMapUv:Rt&&_(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(K||zt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(vt||Rt),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:F.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:X,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:vt&&y.map.isVideoTexture===!0&&oe.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:ut&&y.emissiveMap.isVideoTexture===!0&&oe.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===si,flipSided:y.side===Ne,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&y.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)b.push(E),b.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(x(b,y),M(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let b=g[y.type],E;if(b){let D=ri[b];E=ad.clone(D.uniforms)}else E=y.uniforms;return E}function T(y,b){let E;for(let D=0,F=h.length;D<F;D++){let H=h[D];if(H.cacheKey===b){E=H,++E.usedTimes;break}}return E===void 0&&(E=new Ev(i,b,y,r),h.push(E)),E}function S(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:R}}function Rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ud(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Iv),n.length>1&&n.sort(f||Dd),s.length>1&&s.sort(f||Dd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ud,i.set(n,[o])):s>=r.length?(o=new Ud,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Zt};break;case"SpotLight":e={position:new O,direction:new O,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uv=0;function Nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fv(i){let t=new Lv,e=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new he,o=new he;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,x=0,M=0,v=0,T=0,S=0,A=0;c.sort(Nv);for(let y=0,b=c.length;y<b;y++){let E=c[y],D=E.color,F=E.intensity,H=E.distance,z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*F,u+=D.g*F,f+=D.b*F;else if(E.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(E.sh.coefficients[q],F);A++}else if(E.isDirectionalLight){let q=t.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,U=e.get(E);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=E.shadow.matrix,x++}n.directional[d]=q,d++}else if(E.isSpotLight){let q=t.get(E);q.position.setFromMatrixPosition(E.matrixWorld),q.color.copy(D).multiplyScalar(F),q.distance=H,q.coneCos=Math.cos(E.angle),q.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),q.decay=E.decay,n.spot[_]=q;let j=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,j.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[_]=j.matrix,E.castShadow){let U=e.get(E);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=z,v++}_++}else if(E.isRectAreaLight){let q=t.get(E);q.color.copy(D).multiplyScalar(F),q.halfWidth.set(E.width*.5,0,0),q.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=q,m++}else if(E.isPointLight){let q=t.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),q.distance=E.distance,q.decay=E.decay,E.castShadow){let j=E.shadow,U=e.get(E);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,U.shadowCameraNear=j.camera.near,U.shadowCameraFar=j.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=q,g++}else if(E.isHemisphereLight){let q=t.get(E);q.skyColor.copy(E.color).multiplyScalar(F),q.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=A,n.version=Uv++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Nd(i){let t=new Fv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Bv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nd(i),t.set(s,[a])):r>=o.length?(a=new Nd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function kv(i,t,e){let n=new vr,s=new ft,r=new ft,o=new de,a=new ll({depthPacking:Jf}),l=new cl,c={},h=e.maxTextureSize,u={[hn]:Ne,[Ne]:hn,[si]:si},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Ov,fragmentShader:zv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ee;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(S,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Gn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==ii&&this.type===ii,H=p===ii&&this.type!==ii;for(let z=0,q=S.length;z<q;z++){let j=S[z],U=j.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let B=U.getFrameExtents();if(s.multiply(B),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,U.mapSize.y=r.y)),U.map===null||F===!0||H===!0){let N=this.type!==ii?{minFilter:Ge,magFilter:Ge}:{};U.map!==null&&U.map.dispose(),U.map=new vn(s.x,s.y,N),U.map.texture.name=j.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let I=U.getViewportCount();for(let N=0;N<I;N++){let X=U.getViewport(N);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(o),U.updateMatrices(j,N),n=U.getFrustum(),v(A,R,U.camera,j,this.type)}U.isPointLightShadow!==!0&&this.type===ii&&x(U,R),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,E)};function x(S,A){let R=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new vn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,R,d,_,null)}function M(S,A,R,y){let b=null,E=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)b=E;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=b.uuid,F=A.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let z=H[F];z===void 0&&(z=b.clone(),H[F]=z,A.addEventListener("dispose",T)),b=z}if(b.visible=A.visible,b.wireframe=A.wireframe,y===ii?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=R}return b}function v(S,A,R,y,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ii)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let F=t.update(S),H=S.material;if(Array.isArray(H)){let z=F.groups;for(let q=0,j=z.length;q<j;q++){let U=z[q],B=H[U.materialIndex];if(B&&B.visible){let I=M(S,B,y,b);S.onBeforeShadow(i,S,A,R,F,I,U),i.renderBufferDirect(R,null,F,I,S,U),S.onAfterShadow(i,S,A,R,F,I,U)}}}else if(H.visible){let z=M(S,H,y,b);S.onBeforeShadow(i,S,A,R,F,z,null),i.renderBufferDirect(R,null,F,z,S,null),S.onAfterShadow(i,S,A,R,F,z,null)}}let D=S.children;for(let F=0,H=D.length;F<H;F++)v(D[F],A,R,y,b)}function T(S){S.target.removeEventListener("dispose",T);for(let R in c){let y=c[R],b=S.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var Vv={[Ml]:bl,[Sl]:El,[wl]:Al,[ys]:Tl,[bl]:Ml,[El]:Sl,[Al]:wl,[Tl]:ys};function Hv(i,t){function e(){let W=!1,yt=new de,bt=null,Rt=new de(0,0,0,0);return{setMask:function(gt){bt!==gt&&!W&&(i.colorMask(gt,gt,gt,gt),bt=gt)},setLocked:function(gt){W=gt},setClear:function(gt,ct,Pt,Xt,ce){ce===!0&&(gt*=Xt,ct*=Xt,Pt*=Xt),yt.set(gt,ct,Pt,Xt),Rt.equals(yt)===!1&&(i.clearColor(gt,ct,Pt,Xt),Rt.copy(yt))},reset:function(){W=!1,bt=null,Rt.set(-1,0,0,0)}}}function n(){let W=!1,yt=!1,bt=null,Rt=null,gt=null;return{setReversed:function(ct){if(yt!==ct){let Pt=t.get("EXT_clip_control");ct?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),yt=ct;let Xt=gt;gt=null,this.setClear(Xt)}},getReversed:function(){return yt},setTest:function(ct){ct?V(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(ct){bt!==ct&&!W&&(i.depthMask(ct),bt=ct)},setFunc:function(ct){if(yt&&(ct=Vv[ct]),Rt!==ct){switch(ct){case Ml:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=ct}},setLocked:function(ct){W=ct},setClear:function(ct){gt!==ct&&(yt&&(ct=1-ct),i.clearDepth(ct),gt=ct)},reset:function(){W=!1,bt=null,Rt=null,gt=null,yt=!1}}}function s(){let W=!1,yt=null,bt=null,Rt=null,gt=null,ct=null,Pt=null,Xt=null,ce=null;return{setTest:function(te){W||(te?V(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(te){yt!==te&&!W&&(i.stencilMask(te),yt=te)},setFunc:function(te,rn,je){(bt!==te||Rt!==rn||gt!==je)&&(i.stencilFunc(te,rn,je),bt=te,Rt=rn,gt=je)},setOp:function(te,rn,je){(ct!==te||Pt!==rn||Xt!==je)&&(i.stencilOp(te,rn,je),ct=te,Pt=rn,Xt=je)},setLocked:function(te){W=te},setClear:function(te){ce!==te&&(i.clearStencil(te),ce=te)},reset:function(){W=!1,yt=null,bt=null,Rt=null,gt=null,ct=null,Pt=null,Xt=null,ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,T=null,S=null,A=new Zt(0,0,0),R=0,y=!1,b=null,E=null,D=null,F=null,H=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(U)[1]),q=j>=1):U.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),q=j>=2);let B=null,I={},N=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),Q=new de().fromArray(N),$=new de().fromArray(X);function st(W,yt,bt,Rt){let gt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(W,ct),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<bt;Pt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(yt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return ct}let k={};k[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(ys),rt(!1),K(gh),V(i.CULL_FACE),lt(Gn);function V(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function J(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function ht(W,yt){return u[W]!==yt?(i.bindFramebuffer(W,yt),u[W]=yt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function at(W,yt){let bt=d,Rt=!1;if(W){bt=f.get(yt),bt===void 0&&(bt=[],f.set(yt,bt));let gt=W.textures;if(bt.length!==gt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Pt=gt.length;ct<Pt;ct++)bt[ct]=i.COLOR_ATTACHMENT0+ct;bt.length=gt.length,Rt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(bt)}function vt(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let Nt={[Hi]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};Nt[wf]=i.MIN,Nt[Tf]=i.MAX;let L={[Ef]:i.ZERO,[Af]:i.ONE,[Cf]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(W,yt,bt,Rt,gt,ct,Pt,Xt,ce,te){if(W===Gn){_===!0&&(J(i.BLEND),_=!1);return}if(_===!1&&(V(i.BLEND),_=!0),W!==Mf){if(W!==m||te!==y){if((p!==Hi||v!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,v=Hi),te)switch(W){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xh:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}x=null,M=null,T=null,S=null,A.set(0,0,0),R=0,m=W,y=te}return}gt=gt||yt,ct=ct||bt,Pt=Pt||Rt,(yt!==p||gt!==v)&&(i.blendEquationSeparate(Nt[yt],Nt[gt]),p=yt,v=gt),(bt!==x||Rt!==M||ct!==T||Pt!==S)&&(i.blendFuncSeparate(L[bt],L[Rt],L[ct],L[Pt]),x=bt,M=Rt,T=ct,S=Pt),(Xt.equals(A)===!1||ce!==R)&&(i.blendColor(Xt.r,Xt.g,Xt.b,ce),A.copy(Xt),R=ce),m=W,y=!1}function it(W,yt){W.side===si?J(i.CULL_FACE):V(i.CULL_FACE);let bt=W.side===Ne;yt&&(bt=!bt),rt(bt),W.blending===vs&&W.transparent===!1?lt(Gn):lt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Rt=W.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ut(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(W){b!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),b=W)}function K(W){W!==vf?(V(i.CULL_FACE),W!==E&&(W===gh?i.cullFace(i.BACK):W===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),E=W}function pt(W){W!==D&&(q&&i.lineWidth(W),D=W)}function ut(W,yt,bt){W?(V(i.POLYGON_OFFSET_FILL),(F!==yt||H!==bt)&&(i.polygonOffset(yt,bt),F=yt,H=bt)):J(i.POLYGON_OFFSET_FILL)}function _t(W){W?V(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Vt(W){W===void 0&&(W=i.TEXTURE0+z-1),B!==W&&(i.activeTexture(W),B=W)}function zt(W,yt,bt){bt===void 0&&(B===null?bt=i.TEXTURE0+z-1:bt=B);let Rt=I[bt];Rt===void 0&&(Rt={type:void 0,texture:void 0},I[bt]=Rt),(Rt.type!==W||Rt.texture!==yt)&&(B!==bt&&(i.activeTexture(bt),B=bt),i.bindTexture(W,yt||k[W]),Rt.type=W,Rt.texture=yt)}function P(){let W=I[B];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function nt(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(W){Q.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Q.copy(W))}function Gt(W){$.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),$.copy(W))}function Ft(W,yt){let bt=c.get(yt);bt===void 0&&(bt=new WeakMap,c.set(yt,bt));let Rt=bt.get(W);Rt===void 0&&(Rt=i.getUniformBlockIndex(yt,W.name),bt.set(W,Rt))}function Tt(W,yt){let Rt=c.get(yt).get(W);l.get(yt)!==Rt&&(i.uniformBlockBinding(yt,Rt,W.__bindingPointIndex),l.set(yt,Rt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,I={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,T=null,S=null,A=new Zt(0,0,0),R=0,y=!1,b=null,E=null,D=null,F=null,H=null,Q.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:J,bindFramebuffer:ht,drawBuffers:at,useProgram:vt,setBlending:lt,setMaterial:it,setFlipSided:rt,setCullFace:K,setLineWidth:pt,setPolygonOffset:ut,setScissorTest:_t,activeTexture:Vt,bindTexture:zt,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:Dt,texImage3D:xt,updateUBOMapping:Ft,uniformBlockBinding:Tt,texStorage2D:Mt,texStorage3D:Lt,texSubImage2D:nt,texSubImage3D:dt,compressedTexSubImage2D:ot,compressedTexSubImage3D:It,scissor:Et,viewport:Gt,reset:Wt}}function Gv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):_o("canvas")}function _(P,w,Z){let nt=1,dt=zt(P);if((dt.width>Z||dt.height>Z)&&(nt=Z/Math.max(dt.width,dt.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ot=Math.floor(nt*dt.width),It=Math.floor(nt*dt.height);u===void 0&&(u=g(ot,It));let Mt=w?g(ot,It):u;return Mt.width=ot,Mt.height=It,Mt.getContext("2d").drawImage(P,0,0,ot,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ot+"x"+It+")."),Mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,w,Z,nt,dt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ot=w;if(w===i.RED&&(Z===i.FLOAT&&(ot=i.R32F),Z===i.HALF_FLOAT&&(ot=i.R16F),Z===i.UNSIGNED_BYTE&&(ot=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.R8UI),Z===i.UNSIGNED_SHORT&&(ot=i.R16UI),Z===i.UNSIGNED_INT&&(ot=i.R32UI),Z===i.BYTE&&(ot=i.R8I),Z===i.SHORT&&(ot=i.R16I),Z===i.INT&&(ot=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(ot=i.RG32F),Z===i.HALF_FLOAT&&(ot=i.RG16F),Z===i.UNSIGNED_BYTE&&(ot=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Z===i.UNSIGNED_INT&&(ot=i.RG32UI),Z===i.BYTE&&(ot=i.RG8I),Z===i.SHORT&&(ot=i.RG16I),Z===i.INT&&(ot=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Z===i.UNSIGNED_INT&&(ot=i.RGB32UI),Z===i.BYTE&&(ot=i.RGB8I),Z===i.SHORT&&(ot=i.RGB16I),Z===i.INT&&(ot=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Z===i.BYTE&&(ot=i.RGBA8I),Z===i.SHORT&&(ot=i.RGBA16I),Z===i.INT&&(ot=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),w===i.RGBA){let It=dt?mo:oe.getTransfer(nt);Z===i.FLOAT&&(ot=i.RGBA32F),Z===i.HALF_FLOAT&&(ot=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ot=It===le?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(P,w){let Z;return P?w===null||w===Ji||w===Cr?Z=i.DEPTH24_STENCIL8:w===bn?Z=i.DEPTH32F_STENCIL8:w===Er&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ji||w===Cr?Z=i.DEPTH_COMPONENT24:w===bn?Z=i.DEPTH_COMPONENT32F:w===Er&&(Z=i.DEPTH_COMPONENT16),Z}function T(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ge&&P.minFilter!==We?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){let w=P.target;w.removeEventListener("dispose",S),R(w),w.isVideoTexture&&h.delete(w)}function A(P){let w=P.target;w.removeEventListener("dispose",A),b(w)}function R(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Z=P.source,nt=f.get(Z);if(nt){let dt=nt[w.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&y(P),Object.keys(nt).length===0&&f.delete(Z)}n.remove(P)}function y(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let Z=P.source,nt=f.get(Z);delete nt[w.__cacheKey],o.memory.textures--}function b(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let dt=0;dt<w.__webglFramebuffer[nt].length;dt++)i.deleteFramebuffer(w.__webglFramebuffer[nt][dt]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Z=P.textures;for(let nt=0,dt=Z.length;nt<dt;nt++){let ot=n.get(Z[nt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(Z[nt])}n.remove(P)}let E=0;function D(){E=0}function F(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function H(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function z(P,w){let Z=n.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Z,P,w);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function q(P,w){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){k(Z,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function j(P,w){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){k(Z,P,w);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function U(P,w){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){V(Z,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let B={[dr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},I={[Ge]:i.NEAREST,[Yf]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Mn]:i.LINEAR_MIPMAP_LINEAR},N={[Kf]:i.NEVER,[id]:i.ALWAYS,[jf]:i.LESS,[Lh]:i.LEQUAL,[Qf]:i.EQUAL,[nd]:i.GEQUAL,[td]:i.GREATER,[ed]:i.NOTEQUAL};function X(P,w){if(w.type===bn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===We||w.magFilter===Il||w.magFilter===Vo||w.magFilter===Mn||w.minFilter===We||w.minFilter===Il||w.minFilter===Vo||w.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,B[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,B[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,B[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,I[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,I[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ge||w.minFilter!==Vo&&w.minFilter!==Mn||w.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Q(P,w){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S));let nt=w.source,dt=f.get(nt);dt===void 0&&(dt={},f.set(nt,dt));let ot=H(w);if(ot!==P.__cacheKey){dt[ot]===void 0&&(dt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[ot].usedTimes++;let It=dt[P.__cacheKey];It!==void 0&&(dt[P.__cacheKey].usedTimes--,It.usedTimes===0&&y(w)),P.__cacheKey=ot,P.__webglTexture=dt[ot].texture}return Z}function $(P,w,Z){return Math.floor(Math.floor(P/Z)/w)}function st(P,w,Z,nt){let ot=P.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,nt,w.data);else{ot.sort((xt,Et)=>xt.start-Et.start);let It=0;for(let xt=1;xt<ot.length;xt++){let Et=ot[It],Gt=ot[xt],Ft=Et.start+Et.count,Tt=$(Gt.start,w.width,4),Wt=$(Et.start,w.width,4);Gt.start<=Ft+1&&Tt===Wt&&$(Gt.start+Gt.count-1,w.width,4)===Tt?Et.count=Math.max(Et.count,Gt.start+Gt.count-Et.start):(++It,ot[It]=Gt)}ot.length=It+1;let Mt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let xt=0,Et=ot.length;xt<Et;xt++){let Gt=ot[xt],Ft=Math.floor(Gt.start/4),Tt=Math.ceil(Gt.count/4),Wt=Ft%w.width,W=Math.floor(Ft/w.width),yt=Tt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Wt,W,yt,bt,Z,nt,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function k(P,w,Z){let nt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=i.TEXTURE_3D);let dt=Q(P,w),ot=w.source;e.bindTexture(nt,P.__webglTexture,i.TEXTURE0+Z);let It=n.get(ot);if(ot.version!==It.__version||dt===!0){e.activeTexture(i.TEXTURE0+Z);let Mt=oe.getPrimaries(oe.workingColorSpace),Lt=w.colorSpace===Ei?null:oe.getPrimaries(w.colorSpace),Dt=w.colorSpace===Ei||Mt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let xt=_(w.image,!1,s.maxTextureSize);xt=Vt(w,xt);let Et=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type),Ft=M(w.internalFormat,Et,Gt,w.colorSpace,w.isVideoTexture);X(nt,w);let Tt,Wt=w.mipmaps,W=w.isVideoTexture!==!0,yt=It.__version===void 0||dt===!0,bt=ot.dataReady,Rt=T(w,xt);if(w.isDepthTexture)Ft=v(w.format===Rr,w.type),yt&&(W?e.texStorage2D(i.TEXTURE_2D,1,Ft,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,xt.width,xt.height,0,Et,Gt,null));else if(w.isDataTexture)if(Wt.length>0){W&&yt&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,Wt[0].width,Wt[0].height);for(let gt=0,ct=Wt.length;gt<ct;gt++)Tt=Wt[gt],W?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,Et,Gt,Tt.data):e.texImage2D(i.TEXTURE_2D,gt,Ft,Tt.width,Tt.height,0,Et,Gt,Tt.data);w.generateMipmaps=!1}else W?(yt&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,xt.width,xt.height),bt&&st(w,xt,Et,Gt)):e.texImage2D(i.TEXTURE_2D,0,Ft,xt.width,xt.height,0,Et,Gt,xt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){W&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Ft,Wt[0].width,Wt[0].height,xt.depth);for(let gt=0,ct=Wt.length;gt<ct;gt++)if(Tt=Wt[gt],w.format!==qe)if(Et!==null)if(W){if(bt)if(w.layerUpdates.size>0){let Pt=kh(Tt.width,Tt.height,w.format,w.type);for(let Xt of w.layerUpdates){let ce=Tt.data.subarray(Xt*Pt/Tt.data.BYTES_PER_ELEMENT,(Xt+1)*Pt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Xt,Tt.width,Tt.height,1,Et,ce)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Tt.width,Tt.height,xt.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Ft,Tt.width,Tt.height,xt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Tt.width,Tt.height,xt.depth,Et,Gt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Ft,Tt.width,Tt.height,xt.depth,0,Et,Gt,Tt.data)}else{W&&yt&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,Wt[0].width,Wt[0].height);for(let gt=0,ct=Wt.length;gt<ct;gt++)Tt=Wt[gt],w.format!==qe?Et!==null?W?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Ft,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,Et,Gt,Tt.data):e.texImage2D(i.TEXTURE_2D,gt,Ft,Tt.width,Tt.height,0,Et,Gt,Tt.data)}else if(w.isDataArrayTexture)if(W){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Ft,xt.width,xt.height,xt.depth),bt)if(w.layerUpdates.size>0){let gt=kh(xt.width,xt.height,w.format,w.type);for(let ct of w.layerUpdates){let Pt=xt.data.subarray(ct*gt/xt.data.BYTES_PER_ELEMENT,(ct+1)*gt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,xt.width,xt.height,1,Et,Gt,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Et,Gt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,xt.width,xt.height,xt.depth,0,Et,Gt,xt.data);else if(w.isData3DTexture)W?(yt&&e.texStorage3D(i.TEXTURE_3D,Rt,Ft,xt.width,xt.height,xt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Et,Gt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,xt.width,xt.height,xt.depth,0,Et,Gt,xt.data);else if(w.isFramebufferTexture){if(yt)if(W)e.texStorage2D(i.TEXTURE_2D,Rt,Ft,xt.width,xt.height);else{let gt=xt.width,ct=xt.height;for(let Pt=0;Pt<Rt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Ft,gt,ct,0,Et,Gt,null),gt>>=1,ct>>=1}}else if(Wt.length>0){if(W&&yt){let gt=zt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Ft,gt.width,gt.height)}for(let gt=0,ct=Wt.length;gt<ct;gt++)Tt=Wt[gt],W?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Et,Gt,Tt):e.texImage2D(i.TEXTURE_2D,gt,Ft,Et,Gt,Tt);w.generateMipmaps=!1}else if(W){if(yt){let gt=zt(xt);e.texStorage2D(i.TEXTURE_2D,Rt,Ft,gt.width,gt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Gt,xt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Et,Gt,xt);m(w)&&p(nt),It.__version=ot.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function V(P,w,Z){if(w.image.length!==6)return;let nt=Q(P,w),dt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let ot=n.get(dt);if(dt.version!==ot.__version||nt===!0){e.activeTexture(i.TEXTURE0+Z);let It=oe.getPrimaries(oe.workingColorSpace),Mt=w.colorSpace===Ei?null:oe.getPrimaries(w.colorSpace),Lt=w.colorSpace===Ei||It===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,xt=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let ct=0;ct<6;ct++)!Dt&&!xt?Et[ct]=_(w.image[ct],!0,s.maxCubemapSize):Et[ct]=xt?w.image[ct].image:w.image[ct],Et[ct]=Vt(w,Et[ct]);let Gt=Et[0],Ft=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),Wt=M(w.internalFormat,Ft,Tt,w.colorSpace),W=w.isVideoTexture!==!0,yt=ot.__version===void 0||nt===!0,bt=dt.dataReady,Rt=T(w,Gt);X(i.TEXTURE_CUBE_MAP,w);let gt;if(Dt){W&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Wt,Gt.width,Gt.height);for(let ct=0;ct<6;ct++){gt=Et[ct].mipmaps;for(let Pt=0;Pt<gt.length;Pt++){let Xt=gt[Pt];w.format!==qe?Ft!==null?W?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,0,0,Xt.width,Xt.height,Ft,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,Wt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,0,0,Xt.width,Xt.height,Ft,Tt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,Wt,Xt.width,Xt.height,0,Ft,Tt,Xt.data)}}}else{if(gt=w.mipmaps,W&&yt){gt.length>0&&Rt++;let ct=zt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Wt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(xt){W?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Et[ct].width,Et[ct].height,Ft,Tt,Et[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,Et[ct].width,Et[ct].height,0,Ft,Tt,Et[ct].data);for(let Pt=0;Pt<gt.length;Pt++){let ce=gt[Pt].image[ct].image;W?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,0,0,ce.width,ce.height,Ft,Tt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,Wt,ce.width,ce.height,0,Ft,Tt,ce.data)}}else{W?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ft,Tt,Et[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,Ft,Tt,Et[ct]);for(let Pt=0;Pt<gt.length;Pt++){let Xt=gt[Pt];W?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,0,0,Ft,Tt,Xt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,Wt,Ft,Tt,Xt.image[ct])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),ot.__version=dt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function J(P,w,Z,nt,dt,ot){let It=r.convert(Z.format,Z.colorSpace),Mt=r.convert(Z.type),Lt=M(Z.internalFormat,It,Mt,Z.colorSpace),Dt=n.get(w),xt=n.get(Z);if(xt.__renderTarget=w,!Dt.__hasExternalTextures){let Et=Math.max(1,w.width>>ot),Gt=Math.max(1,w.height>>ot);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ot,Lt,Et,Gt,w.depth,0,It,Mt,null):e.texImage2D(dt,ot,Lt,Et,Gt,0,It,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,dt,xt.__webglTexture,0,pt(w)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,dt,xt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(P,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let nt=w.depthTexture,dt=nt&&nt.isDepthTexture?nt.type:null,ot=v(w.stencilBuffer,dt),It=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=pt(w);ut(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,ot,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,P)}else{let nt=w.textures;for(let dt=0;dt<nt.length;dt++){let ot=nt[dt],It=r.convert(ot.format,ot.colorSpace),Mt=r.convert(ot.type),Lt=M(ot.internalFormat,It,Mt,ot.colorSpace),Dt=pt(w);Z&&ut(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Lt,w.width,w.height):ut(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,Lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(w.depthTexture);nt.__renderTarget=w,(!nt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let dt=nt.__webglTexture,ot=pt(w);if(w.depthTexture.format===pr)ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(w.depthTexture.format===Rr)ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function vt(P){let w=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let dt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",dt)};nt.addEventListener("dispose",dt),w.__depthDisposeCallback=dt}w.__boundDepthTexture=nt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let nt=P.texture.mipmaps;nt&&nt.length>0?at(w.__webglFramebuffer[0],P):at(w.__webglFramebuffer,P)}else if(Z){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=i.createRenderbuffer(),ht(w.__webglDepthbuffer[nt],P,!1);else{let dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ot)}}else{let nt=P.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ht(w.__webglDepthbuffer,P,!1);else{let dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ot)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(P,w,Z){let nt=n.get(P);w!==void 0&&J(nt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&vt(P)}function L(P){let w=P.texture,Z=n.get(P),nt=n.get(w);P.addEventListener("dispose",A);let dt=P.textures,ot=P.isWebGLCubeRenderTarget===!0,It=dt.length>1;if(It||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=w.version,o.memory.textures++),ot){Z.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Mt]=[];for(let Lt=0;Lt<w.mipmaps.length;Lt++)Z.__webglFramebuffer[Mt][Lt]=i.createFramebuffer()}else Z.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)Z.__webglFramebuffer[Mt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(It)for(let Mt=0,Lt=dt.length;Mt<Lt;Mt++){let Dt=n.get(dt[Mt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ut(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Mt=0;Mt<dt.length;Mt++){let Lt=dt[Mt];Z.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt]);let Dt=r.convert(Lt.format,Lt.colorSpace),xt=r.convert(Lt.type),Et=M(Lt.internalFormat,Dt,xt,Lt.colorSpace,P.isXRRenderTarget===!0),Gt=pt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Et,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),X(i.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)J(Z.__webglFramebuffer[Mt][Lt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Lt);else J(Z.__webglFramebuffer[Mt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Mt=0,Lt=dt.length;Mt<Lt;Mt++){let Dt=dt[Mt],xt=n.get(Dt),Et=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,xt.__webglTexture),X(Et,Dt),J(Z.__webglFramebuffer,P,Dt,i.COLOR_ATTACHMENT0+Mt,Et,0),m(Dt)&&p(Et)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,nt.__webglTexture),X(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)J(Z.__webglFramebuffer[Lt],P,w,i.COLOR_ATTACHMENT0,Mt,Lt);else J(Z.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Mt,0);m(w)&&p(Mt),e.unbindTexture()}P.depthBuffer&&vt(P)}function lt(P){let w=P.textures;for(let Z=0,nt=w.length;Z<nt;Z++){let dt=w[Z];if(m(dt)){let ot=x(P),It=n.get(dt).__webglTexture;e.bindTexture(ot,It),p(ot),e.unbindTexture()}}}let it=[],rt=[];function K(P){if(P.samples>0){if(ut(P)===!1){let w=P.textures,Z=P.width,nt=P.height,dt=i.COLOR_BUFFER_BIT,ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(P),Mt=w.length>1;if(Mt)for(let Dt=0;Dt<w.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Dt=0;Dt<w.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);let xt=n.get(w[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,dt,i.NEAREST),l===!0&&(it.length=0,rt.length=0,it.push(i.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(it.push(ot),rt.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Dt=0;Dt<w.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);let xt=n.get(w[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function pt(P){return Math.min(s.maxSamples,P.samples)}function ut(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Vt(P,w){let Z=P.colorSpace,nt=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==Ms&&Z!==Ei&&(oe.getTransfer(Z)===le?(nt!==qe||dt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=U,this.rebindTextures=Nt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ut}function Wv(i,t){function e(n,s=Ei){let r,o=oe.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===wh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Ar)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Ch)return i.RGB;if(n===qe)return i.RGBA;if(n===pr)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===Rh)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Ih)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Ho||n===Go||n===Wo||n===Xo)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===Ol||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Qh,p={},x=e.getContextAttributes(),M=null,v=null,T=[],S=[],A=new ft,R=null,y=new He;y.viewport=new de;let b=new He;b.viewport=new de;let E=[y,b],D=new vl,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let V=T[k];return V===void 0&&(V=new xr,T[k]=V),V.getTargetRaySpace()},this.getControllerGrip=function(k){let V=T[k];return V===void 0&&(V=new xr,T[k]=V),V.getGripSpace()},this.getHand=function(k){let V=T[k];return V===void 0&&(V=new xr,T[k]=V),V.getHandSpace()};function z(k){let V=S.indexOf(k.inputSource);if(V===-1)return;let J=T[V];J!==void 0&&(J.update(k.inputSource,k.frame,c||o),J.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",j);for(let k=0;k<T.length;k++){let V=S[k];V!==null&&(S[k]=null,T[k].disconnect(V))}F=null,H=null,m.reset();for(let k in p)delete p[k];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ht=null,at=null;x.depth&&(at=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=x.stencil?Rr:pr,ht=x.stencil?Cr:Ji);let vt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new vn(f.textureWidth,f.textureHeight,{format:qe,type:Wn,depthTexture:new Ao(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new vn(d.framebufferWidth,d.framebufferHeight,{format:qe,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(k){for(let V=0;V<k.removed.length;V++){let J=k.removed[V],ht=S.indexOf(J);ht>=0&&(S[ht]=null,T[ht].disconnect(J))}for(let V=0;V<k.added.length;V++){let J=k.added[V],ht=S.indexOf(J);if(ht===-1){for(let vt=0;vt<T.length;vt++)if(vt>=S.length){S.push(J),ht=vt;break}else if(S[vt]===null){S[vt]=J,ht=vt;break}if(ht===-1)break}let at=T[ht];at&&at.connect(J)}}let U=new O,B=new O;function I(k,V,J){U.setFromMatrixPosition(V.matrixWorld),B.setFromMatrixPosition(J.matrixWorld);let ht=U.distanceTo(B),at=V.projectionMatrix.elements,vt=J.projectionMatrix.elements,Nt=at[14]/(at[10]-1),L=at[14]/(at[10]+1),lt=(at[9]+1)/at[5],it=(at[9]-1)/at[5],rt=(at[8]-1)/at[0],K=(vt[8]+1)/vt[0],pt=Nt*rt,ut=Nt*K,_t=ht/(-rt+K),Vt=_t*-rt;if(V.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Vt),k.translateZ(_t),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),at[10]===-1)k.projectionMatrix.copy(V.projectionMatrix),k.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let zt=Nt+_t,P=L+_t,w=pt-Vt,Z=ut+(ht-Vt),nt=lt*L/P*zt,dt=it*L/P*zt;k.projectionMatrix.makePerspective(w,Z,nt,dt,zt,P),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function N(k,V){V===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(V.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let V=k.near,J=k.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(J=m.depthFar)),D.near=b.near=y.near=V,D.far=b.far=y.far=J,(F!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,H=D.far),D.layers.mask=k.layers.mask|6,y.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let ht=k.parent,at=D.cameras;N(D,ht);for(let vt=0;vt<at.length;vt++)N(at[vt],ht);at.length===2?I(D,y,b):D.projectionMatrix.copy(y.projectionMatrix),X(k,D,ht)};function X(k,V,J){J===null?k.matrix.copy(V.matrixWorld):(k.matrix.copy(J.matrixWorld),k.matrix.invert(),k.matrix.multiply(V.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(V.projectionMatrix),k.projectionMatrixInverse.copy(V.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=mr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(k){return p[k]};let Q=null;function $(k,V){if(h=V.getViewerPose(c||o),g=V,h!==null){let J=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ht=!1;J.length!==D.cameras.length&&(D.cameras.length=0,ht=!0);for(let L=0;L<J.length;L++){let lt=J[L],it=null;if(d!==null)it=d.getViewport(lt);else{let K=u.getViewSubImage(f,lt);it=K.viewport,L===0&&(t.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(v))}let rt=E[L];rt===void 0&&(rt=new He,rt.layers.enable(L),rt.viewport=new de,E[L]=rt),rt.matrix.fromArray(lt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(lt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(it.x,it.y,it.width,it.height),L===0&&(D.matrix.copy(rt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ht===!0&&D.cameras.push(rt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let L=u.getDepthInformation(J[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<J.length;L++){let lt=J[L].camera;if(lt){let it=p[lt];it||(it=new Co,p[lt]=it);let rt=u.getCameraImage(lt);it.sourceTexture=rt}}}}for(let J=0;J<T.length;J++){let ht=S[J],at=T[J];ht!==null&&at!==void 0&&at.update(ht,V,c||o)}Q&&Q(k,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let st=new Fd;st.setAnimationLoop($),this.setAnimationLoop=function(k){Q=k},this.dispose=function(){}}},Us=new zn,Yv=new he;function Zv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),m.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(Us)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){let v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(x,T);let S=t.render.frame;r[x.id]!==S&&(f(x),r[x.id]=S)}function h(x){let M=u();x.__bindingPointIndex=M;let v=i.createBuffer(),T=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let M=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,A=v.length;S<A;S++){let R=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,b=R.length;y<b;y++){let E=R[y];if(d(E,S,y,T)===!0){let D=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],H=0;for(let z=0;z<F.length;z++){let q=F[z],j=_(q);typeof q=="number"||typeof q=="boolean"?(E.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,D+H,E.__data)):q.isMatrix3?(E.__data[0]=q.elements[0],E.__data[1]=q.elements[1],E.__data[2]=q.elements[2],E.__data[3]=0,E.__data[4]=q.elements[3],E.__data[5]=q.elements[4],E.__data[6]=q.elements[5],E.__data[7]=0,E.__data[8]=q.elements[6],E.__data[9]=q.elements[7],E.__data[10]=q.elements[8],E.__data[11]=0):(q.toArray(E.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,v,T){let S=x.value,A=M+"_"+v;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let R=T[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(x){let M=x.uniforms,v=0,T=16;for(let A=0,R=M.length;A<R;A++){let y=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,E=y.length;b<E;b++){let D=y[b],F=Array.isArray(D.value)?D.value:[D.value];for(let H=0,z=F.length;H<z;H++){let q=F[H],j=_(q),U=v%T,B=U%j.boundary,I=U+B;v+=B,I!==0&&T-I<j.storage&&(v+=T-I),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=j.storage}}}let S=v%T;return S>0&&(v+=T-S),x.__size=v,x.__cache={},this}function _(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){let M=x.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ur=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=nn;let S=0,A=0,R=null,y=-1,b=null,E=new de,D=new de,F=null,H=new Zt(0),z=0,q=e.width,j=e.height,U=1,B=null,I=null,N=new de(0,0,q,j),X=new de(0,0,q,j),Q=!1,$=new vr,st=!1,k=!1,V=new he,J=new O,ht=new de,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Nt(){return R===null?U:1}let L=n;function lt(C,Y){return e.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),L===null){let Y="webgl2";if(L=lt(Y,C),L===null)throw lt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let it,rt,K,pt,ut,_t,Vt,zt,P,w,Z,nt,dt,ot,It,Mt,Lt,Dt,xt,Et,Gt,Ft,Tt,Wt;function W(){it=new dx(L),it.init(),Ft=new Wv(L,it),rt=new ox(L,it,t,Ft),K=new Hv(L,it),rt.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),pt=new gx(L),ut=new Rv,_t=new Gv(L,it,K,ut,rt,Ft,pt),Vt=new lx(v),zt=new fx(v),P=new b0(L),Tt=new sx(L,P),w=new px(L,P,pt,Tt),Z=new xx(L,w,P,pt),xt=new _x(L,rt,_t),Mt=new ax(ut),nt=new Cv(v,Vt,zt,it,rt,Tt,Mt),dt=new Zv(v,ut),ot=new Pv,It=new Bv(it),Dt=new ix(v,Vt,zt,K,Z,d,l),Lt=new kv(v,Z,rt),Wt=new Jv(L,pt,rt,K),Et=new rx(L,it,pt),Gt=new mx(L,it,pt),pt.programs=nt.programs,v.capabilities=rt,v.extensions=it,v.properties=ut,v.renderLists=ot,v.shadowMap=Lt,v.state=K,v.info=pt}W();let yt=new tu(v,L);this.xr=yt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(q,j,!1))},this.getSize=function(C){return C.set(q,j)},this.setSize=function(C,Y,tt=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,j=Y,e.width=Math.floor(C*U),e.height=Math.floor(Y*U),tt===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(q*U,j*U).floor()},this.setDrawingBufferSize=function(C,Y,tt){q=C,j=Y,U=tt,e.width=Math.floor(C*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(N)},this.setViewport=function(C,Y,tt,et){C.isVector4?N.set(C.x,C.y,C.z,C.w):N.set(C,Y,tt,et),K.viewport(E.copy(N).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(X)},this.setScissor=function(C,Y,tt,et){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,Y,tt,et),K.scissor(D.copy(X).multiplyScalar(U).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(C){K.setScissorTest(Q=C)},this.setOpaqueSort=function(C){B=C},this.setTransparentSort=function(C){I=C},this.getClearColor=function(C){return C.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,tt=!0){let et=0;if(C){let G=!1;if(R!==null){let mt=R.texture.format;G=mt===Fl||mt===Nl||mt===Ul}if(G){let mt=R.texture.type,wt=mt===Wn||mt===Ji||mt===Er||mt===Cr||mt===Ll||mt===Dl,At=Dt.getClearColor(),St=Dt.getClearAlpha(),Ot=At.r,Ht=At.g,Bt=At.b;wt?(g[0]=Ot,g[1]=Ht,g[2]=Bt,g[3]=St,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ot,_[1]=Ht,_[2]=Bt,_[3]=St,L.clearBufferiv(L.COLOR,0,_))}else et|=L.COLOR_BUFFER_BIT}Y&&(et|=L.DEPTH_BUFFER_BIT),tt&&(et|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt.dispose(),ot.dispose(),It.dispose(),ut.dispose(),Vt.dispose(),zt.dispose(),Z.dispose(),Tt.dispose(),Wt.dispose(),nt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",je),yt.removeEventListener("sessionend",hs),mn.stop()};function bt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=pt.autoReset,Y=Lt.enabled,tt=Lt.autoUpdate,et=Lt.needsUpdate,G=Lt.type;W(),pt.autoReset=C,Lt.enabled=Y,Lt.autoUpdate=tt,Lt.needsUpdate=et,Lt.type=G}function gt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){let Y=C.target;Y.removeEventListener("dispose",ct),Pt(Y)}function Pt(C){Xt(C),ut.remove(C)}function Xt(C){let Y=ut.get(C).programs;Y!==void 0&&(Y.forEach(function(tt){nt.releaseProgram(tt)}),C.isShaderMaterial&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,tt,et,G,mt){Y===null&&(Y=at);let wt=G.isMesh&&G.matrixWorld.determinant()<0,At=ba(C,Y,tt,et,G);K.setMaterial(et,wt);let St=tt.index,Ot=1;if(et.wireframe===!0){if(St=w.getWireframeAttribute(tt),St===void 0)return;Ot=2}let Ht=tt.drawRange,Bt=tt.attributes.position,Jt=Ht.start*Ot,$t=(Ht.start+Ht.count)*Ot;mt!==null&&(Jt=Math.max(Jt,mt.start*Ot),$t=Math.min($t,(mt.start+mt.count)*Ot)),St!==null?(Jt=Math.max(Jt,0),$t=Math.min($t,St.count)):Bt!=null&&(Jt=Math.max(Jt,0),$t=Math.min($t,Bt.count));let ie=$t-Jt;if(ie<0||ie===1/0)return;Tt.setup(G,et,At,tt,St);let jt,ne=Et;if(St!==null&&(jt=P.get(St),ne=Gt,ne.setIndex(jt)),G.isMesh)et.wireframe===!0?(K.setLineWidth(et.wireframeLinewidth*Nt()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(G.isLine){let Ut=et.linewidth;Ut===void 0&&(Ut=1),K.setLineWidth(Ut*Nt()),G.isLineSegments?ne.setMode(L.LINES):G.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else G.isPoints?ne.setMode(L.POINTS):G.isSprite&&ne.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ne.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ut=G._multiDrawStarts,se=G._multiDrawCounts,qt=G._multiDrawCount,Me=St?P.get(St).bytesPerElement:1,on=ut.get(et).currentProgram.getUniforms();for(let Ee=0;Ee<qt;Ee++)on.setValue(L,"_gl_DrawID",Ee),ne.render(Ut[Ee]/Me,se[Ee])}else if(G.isInstancedMesh)ne.renderInstances(Jt,ie,G.count);else if(tt.isInstancedBufferGeometry){let Ut=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,se=Math.min(tt.instanceCount,Ut);ne.renderInstances(Jt,ie,se)}else ne.render(Jt,ie)};function ce(C,Y,tt){C.transparent===!0&&C.side===si&&C.forceSinglePass===!1?(C.side=Ne,C.needsUpdate=!0,Pn(C,Y,tt),C.side=hn,C.needsUpdate=!0,Pn(C,Y,tt),C.side=si):Pn(C,Y,tt)}this.compile=function(C,Y,tt=null){tt===null&&(tt=C),p=It.get(tt),p.init(Y),M.push(p),tt.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),C!==tt&&C.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let et=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let At=mt[wt];ce(At,tt,G),et.add(At)}else ce(mt,tt,G),et.add(mt)}),p=M.pop(),et},this.compileAsync=function(C,Y,tt=null){let et=this.compile(C,Y,tt);return new Promise(G=>{function mt(){if(et.forEach(function(wt){ut.get(wt).currentProgram.isReady()&&et.delete(wt)}),et.size===0){G(C);return}setTimeout(mt,10)}it.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let te=null;function rn(C){te&&te(C)}function je(){mn.stop()}function hs(){mn.start()}let mn=new Fd;mn.setAnimationLoop(rn),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(C){te=C,yt.setAnimationLoop(C),C===null?mn.stop():mn.start()},yt.addEventListener("sessionstart",je),yt.addEventListener("sessionend",hs),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Y),Y=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,Y,R),p=It.get(C,M.length),p.init(Y),M.push(p),V.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),$.setFromProjectionMatrix(V,Bn,Y.reversedDepth),k=this.localClippingEnabled,st=Mt.init(this.clippingPlanes,k),m=ot.get(C,x.length),m.init(),x.push(m),yt.enabled===!0&&yt.isPresenting===!0){let mt=v.xr.getDepthSensingMesh();mt!==null&&Di(mt,Y,-1/0,v.sortObjects)}Di(C,Y,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(B,I),vt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,vt&&Dt.addToRenderList(m,C),this.info.render.frame++,st===!0&&Mt.beginShadows();let tt=p.state.shadowsArray;Lt.render(tt,C,Y),st===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,G=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let mt=Y.cameras;if(G.length>0)for(let wt=0,At=mt.length;wt<At;wt++){let St=mt[wt];Js(et,G,C,St)}vt&&Dt.render(C);for(let wt=0,At=mt.length;wt<At;wt++){let St=mt[wt];us(m,C,St,St.viewport)}}else G.length>0&&Js(et,G,C,Y),vt&&Dt.render(C),us(m,C,Y);R!==null&&A===0&&(_t.updateMultisampleRenderTarget(R),_t.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,Y),Tt.resetDefaultState(),y=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],st===!0&&Mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Di(C,Y,tt,et){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)tt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){et&&ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);let wt=Z.update(C),At=C.material;At.visible&&m.push(C,wt,At,tt,ht.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){let wt=Z.update(C),At=C.material;if(et&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ht.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ht.copy(wt.boundingSphere.center)),ht.applyMatrix4(C.matrixWorld).applyMatrix4(V)),Array.isArray(At)){let St=wt.groups;for(let Ot=0,Ht=St.length;Ot<Ht;Ot++){let Bt=St[Ot],Jt=At[Bt.materialIndex];Jt&&Jt.visible&&m.push(C,wt,Jt,tt,ht.z,Bt)}}else At.visible&&m.push(C,wt,At,tt,ht.z,null)}}let mt=C.children;for(let wt=0,At=mt.length;wt<At;wt++)Di(mt[wt],Y,tt,et)}function us(C,Y,tt,et){let G=C.opaque,mt=C.transmissive,wt=C.transparent;p.setupLightsView(tt),st===!0&&Mt.setGlobalState(v.clippingPlanes,tt),et&&K.viewport(E.copy(et)),G.length>0&&$s(G,Y,tt),mt.length>0&&$s(mt,Y,tt),wt.length>0&&$s(wt,Y,tt),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Js(C,Y,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new vn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ar:Wn,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let mt=p.state.transmissionRenderTarget[et.id],wt=et.viewport||E;mt.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);let At=v.getRenderTarget(),St=v.getActiveCubeFace(),Ot=v.getActiveMipmapLevel();v.setRenderTarget(mt),v.getClearColor(H),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),vt&&Dt.render(tt);let Ht=v.toneMapping;v.toneMapping=Ti;let Bt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),st===!0&&Mt.setGlobalState(v.clippingPlanes,et),$s(C,tt,et),_t.updateMultisampleRenderTarget(mt),_t.updateRenderTargetMipmap(mt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let $t=0,ie=Y.length;$t<ie;$t++){let jt=Y[$t],ne=jt.object,Ut=jt.geometry,se=jt.material,qt=jt.group;if(se.side===si&&ne.layers.test(et.layers)){let Me=se.side;se.side=Ne,se.needsUpdate=!0,Ma(ne,tt,et,Ut,se,qt),se.side=Me,se.needsUpdate=!0,Jt=!0}}Jt===!0&&(_t.updateMultisampleRenderTarget(mt),_t.updateRenderTargetMipmap(mt))}v.setRenderTarget(At,St,Ot),v.setClearColor(H,z),Bt!==void 0&&(et.viewport=Bt),v.toneMapping=Ht}function $s(C,Y,tt){let et=Y.isScene===!0?Y.overrideMaterial:null;for(let G=0,mt=C.length;G<mt;G++){let wt=C[G],At=wt.object,St=wt.geometry,Ot=wt.group,Ht=wt.material;Ht.allowOverride===!0&&et!==null&&(Ht=et),At.layers.test(tt.layers)&&Ma(At,Y,tt,St,Ht,Ot)}}function Ma(C,Y,tt,et,G,mt){C.onBeforeRender(v,Y,tt,et,G,mt),C.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(v,Y,tt,et,C,mt),G.transparent===!0&&G.side===si&&G.forceSinglePass===!1?(G.side=Ne,G.needsUpdate=!0,v.renderBufferDirect(tt,Y,et,G,C,mt),G.side=hn,G.needsUpdate=!0,v.renderBufferDirect(tt,Y,et,G,C,mt),G.side=si):v.renderBufferDirect(tt,Y,et,G,C,mt),C.onAfterRender(v,Y,tt,et,G,mt)}function Pn(C,Y,tt){Y.isScene!==!0&&(Y=at);let et=ut.get(C),G=p.state.lights,mt=p.state.shadowsArray,wt=G.state.version,At=nt.getParameters(C,G.state,mt,Y,tt),St=nt.getProgramCacheKey(At),Ot=et.programs;et.environment=C.isMeshStandardMaterial?Y.environment:null,et.fog=Y.fog,et.envMap=(C.isMeshStandardMaterial?zt:Vt).get(C.envMap||et.environment),et.envMapRotation=et.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Ot===void 0&&(C.addEventListener("dispose",ct),Ot=new Map,et.programs=Ot);let Ht=Ot.get(St);if(Ht!==void 0){if(et.currentProgram===Ht&&et.lightsStateVersion===wt)return gn(C,At),Ht}else At.uniforms=nt.getUniforms(C),C.onBeforeCompile(At,v),Ht=nt.acquireProgram(At,St),Ot.set(St,Ht),et.uniforms=At.uniforms;let Bt=et.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=Mt.uniform),gn(C,At),et.needsLights=_n(C),et.lightsStateVersion=wt,et.needsLights&&(Bt.ambientLightColor.value=G.state.ambient,Bt.lightProbe.value=G.state.probe,Bt.directionalLights.value=G.state.directional,Bt.directionalLightShadows.value=G.state.directionalShadow,Bt.spotLights.value=G.state.spot,Bt.spotLightShadows.value=G.state.spotShadow,Bt.rectAreaLights.value=G.state.rectArea,Bt.ltc_1.value=G.state.rectAreaLTC1,Bt.ltc_2.value=G.state.rectAreaLTC2,Bt.pointLights.value=G.state.point,Bt.pointLightShadows.value=G.state.pointShadow,Bt.hemisphereLights.value=G.state.hemi,Bt.directionalShadowMap.value=G.state.directionalShadowMap,Bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Bt.spotShadowMap.value=G.state.spotShadowMap,Bt.spotLightMatrix.value=G.state.spotLightMatrix,Bt.spotLightMap.value=G.state.spotLightMap,Bt.pointShadowMap.value=G.state.pointShadowMap,Bt.pointShadowMatrix.value=G.state.pointShadowMatrix),et.currentProgram=Ht,et.uniformsList=null,Ht}function fs(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Lr.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function gn(C,Y){let tt=ut.get(C);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.batchingColor=Y.batchingColor,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.instancingMorph=Y.instancingMorph,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function ba(C,Y,tt,et,G){Y.isScene!==!0&&(Y=at),_t.resetTextureUnits();let mt=Y.fog,wt=et.isMeshStandardMaterial?Y.environment:null,At=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ms,St=(et.isMeshStandardMaterial?zt:Vt).get(et.envMap||wt),Ot=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Ht=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Bt=!!tt.morphAttributes.position,Jt=!!tt.morphAttributes.normal,$t=!!tt.morphAttributes.color,ie=Ti;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ie=v.toneMapping);let jt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ne=jt!==void 0?jt.length:0,Ut=ut.get(et),se=p.state.lights;if(st===!0&&(k===!0||C!==b)){let fe=C===b&&et.id===y;Mt.setState(et,C,fe)}let qt=!1;et.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==se.state.version||Ut.outputColorSpace!==At||G.isBatchedMesh&&Ut.batching===!1||!G.isBatchedMesh&&Ut.batching===!0||G.isBatchedMesh&&Ut.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ut.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ut.instancing===!1||!G.isInstancedMesh&&Ut.instancing===!0||G.isSkinnedMesh&&Ut.skinning===!1||!G.isSkinnedMesh&&Ut.skinning===!0||G.isInstancedMesh&&Ut.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ut.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ut.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ut.instancingMorph===!1&&G.morphTexture!==null||Ut.envMap!==St||et.fog===!0&&Ut.fog!==mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Mt.numPlanes||Ut.numIntersection!==Mt.numIntersection)||Ut.vertexAlphas!==Ot||Ut.vertexTangents!==Ht||Ut.morphTargets!==Bt||Ut.morphNormals!==Jt||Ut.morphColors!==$t||Ut.toneMapping!==ie||Ut.morphTargetsCount!==ne)&&(qt=!0):(qt=!0,Ut.__version=et.version);let Me=Ut.currentProgram;qt===!0&&(Me=Pn(et,Y,G));let on=!1,Ee=!1,Dn=!1,re=Me.getUniforms(),Ie=Ut.uniforms;if(K.useProgram(Me.program)&&(on=!0,Ee=!0,Dn=!0),et.id!==y&&(y=et.id,Ee=!0),on||b!==C){K.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),re.setValue(L,"projectionMatrix",C.projectionMatrix),re.setValue(L,"viewMatrix",C.matrixWorldInverse);let ze=re.map.cameraPosition;ze!==void 0&&ze.setValue(L,J.setFromMatrixPosition(C.matrixWorld)),rt.logarithmicDepthBuffer&&re.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&re.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Ee=!0,Dn=!0)}if(G.isSkinnedMesh){re.setOptional(L,G,"bindMatrix"),re.setOptional(L,G,"bindMatrixInverse");let fe=G.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),re.setValue(L,"boneTexture",fe.boneTexture,_t))}G.isBatchedMesh&&(re.setOptional(L,G,"batchingTexture"),re.setValue(L,"batchingTexture",G._matricesTexture,_t),re.setOptional(L,G,"batchingIdTexture"),re.setValue(L,"batchingIdTexture",G._indirectTexture,_t),re.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&re.setValue(L,"batchingColorTexture",G._colorsTexture,_t));let tn=tt.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&xt.update(G,tt,Me),(Ee||Ut.receiveShadow!==G.receiveShadow)&&(Ut.receiveShadow=G.receiveShadow,re.setValue(L,"receiveShadow",G.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ie.envMap.value=St,Ie.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&Y.environment!==null&&(Ie.envMapIntensity.value=Y.environmentIntensity),Ee&&(re.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&jn(Ie,Dn),mt&&et.fog===!0&&dt.refreshFogUniforms(Ie,mt),dt.refreshMaterialUniforms(Ie,et,U,j,p.state.transmissionRenderTarget[C.id]),Lr.upload(L,fs(Ut),Ie,_t)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Lr.upload(L,fs(Ut),Ie,_t),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&re.setValue(L,"center",G.center),re.setValue(L,"modelViewMatrix",G.modelViewMatrix),re.setValue(L,"normalMatrix",G.normalMatrix),re.setValue(L,"modelMatrix",G.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let fe=et.uniformsGroups;for(let ze=0,js=fe.length;ze<js;ze++){let ds=fe[ze];Wt.update(ds,Me),Wt.bind(ds,Me)}}return Me}function jn(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function _n(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,Y,tt){let et=ut.get(C);et.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ut.get(C.texture).__webglTexture=Y,ut.get(C.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let tt=ut.get(C);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0};let Ln=L.createFramebuffer();this.setRenderTarget=function(C,Y=0,tt=0){R=C,S=Y,A=tt;let et=!0,G=null,mt=!1,wt=!1;if(C){let St=ut.get(C);if(St.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),et=!1;else if(St.__webglFramebuffer===void 0)_t.setupRenderTarget(C);else if(St.__hasExternalTextures)_t.rebindTextures(C,ut.get(C.texture).__webglTexture,ut.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Bt=C.depthTexture;if(St.__boundDepthTexture!==Bt){if(Bt!==null&&ut.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(C)}}let Ot=C.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(wt=!0);let Ht=ut.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[Y])?G=Ht[Y][tt]:G=Ht[Y],mt=!0):C.samples>0&&_t.useMultisampledRTT(C)===!1?G=ut.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?G=Ht[tt]:G=Ht,E.copy(C.viewport),D.copy(C.scissor),F=C.scissorTest}else E.copy(N).multiplyScalar(U).floor(),D.copy(X).multiplyScalar(U).floor(),F=Q;if(tt!==0&&(G=Ln),K.bindFramebuffer(L.FRAMEBUFFER,G)&&et&&K.drawBuffers(C,G),K.viewport(E),K.scissor(D),K.setScissorTest(F),mt){let St=ut.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Y,St.__webglTexture,tt)}else if(wt){let St=Y;for(let Ot=0;Ot<C.textures.length;Ot++){let Ht=ut.get(C.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,Ht.__webglTexture,tt,St)}}else if(C!==null&&tt!==0){let St=ut.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,tt)}y=-1},this.readRenderTargetPixels=function(C,Y,tt,et,G,mt,wt,At=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt]),St){K.bindFramebuffer(L.FRAMEBUFFER,St);try{let Ot=C.textures[At],Ht=Ot.format,Bt=Ot.type;if(!rt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-et&&tt>=0&&tt<=C.height-G&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(Y,tt,et,G,Ft.convert(Ht),Ft.convert(Bt),mt))}finally{let Ot=R!==null?ut.get(R).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,Y,tt,et,G,mt,wt,At=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt]),St)if(Y>=0&&Y<=C.width-et&&tt>=0&&tt<=C.height-G){K.bindFramebuffer(L.FRAMEBUFFER,St);let Ot=C.textures[At],Ht=Ot.format,Bt=Ot.type;if(!rt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.bufferData(L.PIXEL_PACK_BUFFER,mt.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(Y,tt,et,G,Ft.convert(Ht),Ft.convert(Bt),0);let $t=R!==null?ut.get(R).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,$t);let ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rd(L,ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,mt),L.deleteBuffer(Jt),L.deleteSync(ie),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,tt=0){let et=Math.pow(2,-tt),G=Math.floor(C.image.width*et),mt=Math.floor(C.image.height*et),wt=Y!==null?Y.x:0,At=Y!==null?Y.y:0;_t.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,tt,0,0,wt,At,G,mt),K.unbindTexture()};let Qe=L.createFramebuffer(),Ks=L.createFramebuffer();this.copyTextureToTexture=function(C,Y,tt=null,et=null,G=0,mt=null){mt===null&&(G!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=G,G=0):mt=0);let wt,At,St,Ot,Ht,Bt,Jt,$t,ie,jt=C.isCompressedTexture?C.mipmaps[mt]:C.image;if(tt!==null)wt=tt.max.x-tt.min.x,At=tt.max.y-tt.min.y,St=tt.isBox3?tt.max.z-tt.min.z:1,Ot=tt.min.x,Ht=tt.min.y,Bt=tt.isBox3?tt.min.z:0;else{let tn=Math.pow(2,-G);wt=Math.floor(jt.width*tn),At=Math.floor(jt.height*tn),C.isDataArrayTexture?St=jt.depth:C.isData3DTexture?St=Math.floor(jt.depth*tn):St=1,Ot=0,Ht=0,Bt=0}et!==null?(Jt=et.x,$t=et.y,ie=et.z):(Jt=0,$t=0,ie=0);let ne=Ft.convert(Y.format),Ut=Ft.convert(Y.type),se;Y.isData3DTexture?(_t.setTexture3D(Y,0),se=L.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(_t.setTexture2DArray(Y,0),se=L.TEXTURE_2D_ARRAY):(_t.setTexture2D(Y,0),se=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment);let qt=L.getParameter(L.UNPACK_ROW_LENGTH),Me=L.getParameter(L.UNPACK_IMAGE_HEIGHT),on=L.getParameter(L.UNPACK_SKIP_PIXELS),Ee=L.getParameter(L.UNPACK_SKIP_ROWS),Dn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,jt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt);let re=C.isDataArrayTexture||C.isData3DTexture,Ie=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let tn=ut.get(C),fe=ut.get(Y),ze=ut.get(tn.__renderTarget),js=ut.get(fe.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,ze.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,js.__webglFramebuffer);for(let ds=0;ds<St;ds++)re&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(C).__webglTexture,G,Bt+ds),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(Y).__webglTexture,mt,ie+ds)),L.blitFramebuffer(Ot,Ht,wt,At,Jt,$t,wt,At,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||ut.has(C)){let tn=ut.get(C),fe=ut.get(Y);K.bindFramebuffer(L.READ_FRAMEBUFFER,Qe),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ks);for(let ze=0;ze<St;ze++)re?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,G,Bt+ze):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,G),Ie?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fe.__webglTexture,mt,ie+ze):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fe.__webglTexture,mt),G!==0?L.blitFramebuffer(Ot,Ht,wt,At,Jt,$t,wt,At,L.COLOR_BUFFER_BIT,L.NEAREST):Ie?L.copyTexSubImage3D(se,mt,Jt,$t,ie+ze,Ot,Ht,wt,At):L.copyTexSubImage2D(se,mt,Jt,$t,Ot,Ht,wt,At);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ie?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(se,mt,Jt,$t,ie,wt,At,St,ne,Ut,jt.data):Y.isCompressedArrayTexture?L.compressedTexSubImage3D(se,mt,Jt,$t,ie,wt,At,St,ne,jt.data):L.texSubImage3D(se,mt,Jt,$t,ie,wt,At,St,ne,Ut,jt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,mt,Jt,$t,wt,At,ne,Ut,jt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,mt,Jt,$t,jt.width,jt.height,ne,jt.data):L.texSubImage2D(L.TEXTURE_2D,mt,Jt,$t,wt,At,ne,Ut,jt);L.pixelStorei(L.UNPACK_ROW_LENGTH,qt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me),L.pixelStorei(L.UNPACK_SKIP_PIXELS,on),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ee),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Dn),mt===0&&Y.generateMipmaps&&L.generateMipmap(se),K.unbindTexture()},this.initRenderTarget=function(C){ut.get(C).__webglFramebuffer===void 0&&_t.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?_t.setTextureCube(C,0):C.isData3DTexture?_t.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?_t.setTexture2DArray(C,0):_t.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,K.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Zo=new O;function Sn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Zo.copy(t),Zo[n]=0,Zo.normalize();let c=.5*o/(o+a),h=1-Zo.angleTo(i)/l;return Math.sign(Zo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Fr=class i extends Wi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new O,m=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[x+0]=Sn(_,c,"z","y",r,n),d[x+1]=1-Sn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[x+0]=1-Sn(_,c,"z","y",r,n),d[x+1]=1-Sn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[x+0]=1-Sn(_,c,"x","z",r,t),d[x+1]=Sn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-Sn(_,c,"x","z",r,t),d[x+1]=1-Sn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-Sn(_,c,"x","y",r,t),d[x+1]=1-Sn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[x+0]=Sn(_,c,"x","y",r,t),d[x+1]=1-Sn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ki(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ee,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=Vd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Vd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new _e(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function nu(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let x=0,M=a.length;x<M;x++){let v=a[x],T=i.attributes[v];l[v]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let S=i.morphAttributes[v];S&&(c[v]||(c[v]=[]),S.forEach((A,R)=>{let y=new A.array.constructor(A.count*A.itemSize);c[v][R]=new A.constructor(y,A.itemSize,A.normalized)}))}let d=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=d*_;for(let x=0;x<r;x++){let M=n?n.getX(x):x,v="";for(let T=0,S=a.length;T<S;T++){let A=a[T],R=i.getAttribute(A),y=R.itemSize;for(let b=0;b<y;b++)v+=`${~~(R[u[b]](M)*_+m)},`}if(v in e)h.push(e[v]);else{for(let T=0,S=a.length;T<S;T++){let A=a[T],R=i.getAttribute(A),y=i.morphAttributes[A],b=R.itemSize,E=l[A],D=c[A];for(let F=0;F<b;F++){let H=u[F],z=f[F];if(E[z](o,R[H](M)),y)for(let q=0,j=y.length;q<j;q++)D[q][z](o,y[q][H](M))}}e[v]=o,h.push(o),o++}}let p=i.clone();for(let x in i.attributes){let M=l[x];if(p.setAttribute(x,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),x in c)for(let v=0;v<c[x].length;v++){let T=c[x][v];p.morphAttributes[x][v]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(h),p}function*Hd(i,t,e){let n=i,{PI:s,sin:r,cos:o}=Math,a=2*s,l=e/1e3,c=t===0,h=t===1,u=t===2,f=h?"#15161a":"#f4f5f1";n.save(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e,e),n.translate(e/2,e/2),n.scale(l,l),n.globalAlpha=1,n.lineJoin="round",n.lineCap="butt",n.textBaseline="alphabetic",n.textAlign="center";let d=(I,N)=>{for(let X=0;X<N.length;X+=2)I.addColorStop(N[X],N[X+1]);return I},g=(I,N,X,Q,...$)=>d(n.createLinearGradient(I,N,X,Q),$),_=(I,N,X,...Q)=>d(n.createRadialGradient(I,N,0,I,N,X),Q);function m(I,N,X,Q){n.save(),n.translate(I,N),X&&n.rotate(X),Q(),n.restore()}function p(I){n.fillStyle=I,n.fill()}function x(I,N){n.strokeStyle=I,n.lineWidth=N,n.stroke()}function M(I,N,X,Q){n.beginPath(),n.arc(I,N,X,0,a),Q&&p(Q)}function v(I,N,X=1,Q=0,$=a){n.beginPath(),n.arc(0,0,I,Q,$),x(N,X)}function T(I,N,X,Q,$){n.fillStyle=$,n.fillRect(I,N,X,Q)}function S(I,N,X,Q){let $=I/2,st=N/2;n.beginPath(),n.moveTo(X-$,-st),n.lineTo($-X,-st),n.arcTo($,-st,$,st,X),n.arcTo($,st,-$,st,X),n.arcTo(-$,st,-$,-st,X),n.arcTo(-$,-st,$,-st,X),n.closePath(),Q&&p(Q)}function A(I,N){n.beginPath(),n.moveTo(I[0],I[1]);for(let X=2;X<I.length;X+=2)n.lineTo(I[X],I[X+1]);n.closePath(),p(N)}function R(I=6,N=4,X=.75){n.shadowBlur=I*l,n.shadowOffsetX=1.6*l,n.shadowOffsetY=N*l,n.shadowColor="rgba(0,0,0,"+X+")"}function y(I,N,X,Q,$=f,st=0,k=0){n.save(),n.translate(k,N),n.font=X,n.fillStyle=$;let V=Array.from(I,at=>n.measureText(at).width),J=V.reduce((at,vt)=>at+vt,0)+st*(I.length-1);n.scale(Q/J,1);let ht=-J/2;for(let at=0;at<I.length;at++){let vt=ht+V[at]/2;Q>80&&(n.fillStyle=h?"rgba(255,255,252,.68)":"rgba(0,0,0,.59)",n.fillText(I[at],vt+.34,.85),n.fillStyle=$),n.fillText(I[at],vt,0),ht+=V[at]+st}n.restore()}let b=(I,N=600)=>N+" "+I+"px Arial, sans-serif",E=I=>g(-I,-I*.42,I,I*.42,0,"#20252a",.09,"#c5cacc",.19,"#fff",.31,"#868b90",.42,"#343538",.48,"#090d11",.5,"#a6afb5",.575,"#fff",.76,"#bfc4c5",.89,"#43484c",1,"#eff3f2"),D=1576231,F=()=>(D=Math.imul(D,1664525)+1013904223>>>0,D/4294967296);function*H(){let I=n.getImageData(0,0,e,e),N=I.data,X=new Float32Array(8192),Q=e/2;if(u)for(let st=0;st<X.length;st++)X[st]=(F()+F()+F()-1.5)*18;let $=u?96:160;for(let st=0;st<e;st++){st%$===0&&(yield);let k=st-Q+.5,V=Math.sqrt(Q*Q-k*k),J=Math.ceil(Q-V),ht=Math.floor(Q+V);for(let at=J,vt=(st*e+J)*4;at<ht;at++,vt+=4){let Nt=(F()+F()-1)*(h?4:u?4.4:2.75);if(u){let L=at-Q+.5,lt=(Math.atan2(k,L)+s)*8192/a,it=lt|0,rt=lt-it,K=(1-rt)*X[it&8191]+rt*X[it+1&8191],pt=Math.min(1,(L*L+k*k)/(Q*Q)*3.9);Nt+=pt*(.69*K+.27*X[it>>2]+.18*X[it>>5])}N[vt]+=Nt*(u?.69:1),N[vt+1]+=Nt,N[vt+2]+=Nt*(u?1.15:1)}}n.putImageData(I,0,0)}if(M(0,0,500),n.clip(),u){M(0,0,501,_(65,-49,558,0,"#2866a4",.66,"#12467e",1,"#061f44"));let I=[0,"#103264",.062,"#245e99",.127,"#669ac9",.176,"#2c70ad",.24,"#11447f",.309,"#061f47",.366,"#0c3268",.435,"#1a467c",.5,"#103264",.562,"#215b96",.627,"#5b90bf",.676,"#2c70ad",.74,"#11447f",.809,"#061f47",.866,"#0c3268",.935,"#1a467c",1,"#103264"];if(n.createConicGradient)M(0,0,502,d(n.createConicGradient(-1.23,0,0),I));else for(let N=0;N<720;N++){let X=a*N/720,Q=o(X+.43)**4;A([0,0,502*o(X),502*r(X),502*o(X+.011),502*r(X+.011)],"hsl(211,62%,"+(17+35*Q)+"%)")}M(0,0,500,_(0,0,500,0,"rgba(4,24,57,.58)",.38,"rgba(10,37,70,.12)",.75,"rgba(5,14,29,0)",1,"rgba(0,10,29,.37)"))}else h?(M(0,0,501,g(-360,-414,295,470,0,"#d8d9d6",.26,"#fdfdf9",.54,"#edecea",.79,"#f9f9f6",1,"#cbcfce")),M(0,0,501,_(-103,-205,707,0,"rgba(255,255,255,.45)",.63,"rgba(241,246,253,.025)",1,"rgba(80,88,103,.21)"))):(M(0,0,502,g(-281,-438,363,421,0,"#0b0f13",.22,"#171b1e",.54,"#040507",.84,"#070a0c",1,"#171a1d")),M(0,0,501,_(-183,-248,452,0,"rgba(91,104,109,.115)",.72,"rgba(42,58,61,0)",1,"rgba(3,6,8,.13)")));yield*H(),yield,M(0,0,502,_(0,0,500,0,"transparent",.875,"transparent",.936,"rgba(5,10,14,.055)",.975,"rgba(0,0,0,.21)",1,"rgba(0,0,0,.62)")),v(491.7,"rgba(255,255,255,.47)",.86,-2.82,-.69),v(490,"rgba(255,255,255,.32)",.84,.19,1.09),v(498,E(485),3),v(494,"rgba(5,10,12,.58)",1.5);function z(I,N,X,Q=!1){m(I,N,0,()=>{n.scale(X/100,X/100);let $=Q?f:"rgba(5,8,10,.65)";n.save(),Q||R(5.6,4.1,.72),n.beginPath(),n.moveTo(-28,30),n.lineTo(-45,-24),n.lineTo(-23,9),n.lineTo(-24,-38),n.lineTo(-10,6),n.lineTo(0,-44),n.lineTo(9,6),n.lineTo(24,-38),n.lineTo(23,9),n.lineTo(45,-24),n.lineTo(28,30),n.bezierCurveTo(24,43,-24,43,-28,30),n.closePath(),n.moveTo(22,29),n.ellipse(0,29,22,6.3,0,0,a,!0),n.closePath(),n.fillStyle=$,n.fill("evenodd"),n.restore();for(let[st,k]of[[-45,-24],[-24,-38],[0,-44],[24,-38],[45,-24]])M(st,k,5.6,$)})}function q(I){(c||u)&&I===3||!c&&I===0||m(0,0,I*a/12,()=>{let N=h?"#3c3f44":"#080a0d";if(R(h?7.1:9.3,h?4:5,h?.48:.86),c&&I===0)A([-66,-437,66,-437,0,-315],N);else if(c&&I%3!==0)M(0,-397,42.5,N);else{let X=c?113:u?122:I%3===0?45:88;n.translate(0,c?-383:-439+X/2),S(c?58:u?39:36,X,h?3:1.5,N)}n.shadowBlur=2.5*l,n.shadowOffsetX=.7*l,n.shadowOffsetY=1.35*l,n.shadowColor="rgba(0,0,0,.61)",x("rgba(10,12,17,.63)",1.4)})}let j=h?300:60;for(let I=0;I<j;I++){let N=I%(j/12)===0,X=I%(j/60)===0;if(!h&&(I===29||I===30||I===31)||h&&I>=141&&I<=159||u&&N)continue;let Q=h?N?36:X?28:12:u?23:N?34:31,$=h?N?6.6:X?3.7:1.45:u?3.8:N?7.9:4.1;m(0,0,a*I/j,()=>T(-$/2,-483,$,Q,f))}if(u)for(let I=0;I<12;I++)I!==6&&m(0,0,I*a/12,()=>{let N=I>=4&&I<=8;m(0,-467,N?s:0,()=>y(String(I?I*5:60).padStart(2,"0"),8,b(23),31))});function U(I,N,X,Q){m(I,N,0,()=>{n.save(),R(6.2,3.1,.56),M(0,0,132+2.8,E(132)),n.restore(),M(0,0,132,g(-65,-113,64,110,0,"#08080a",.21,"#242427",.48,"#08090b",.74,"#18191b",1,"#060609"));for(let V=0;V<19;V++)v(92+2*V,"rgba(220,220,222,.15)",.59);if(v(130.4,"#050508",1.9),v(128.7,"rgba(243,245,247,.52)",.83),v(127.4,"rgba(255,255,255,.36)",1.21,1.18,2.59),v(126.3,"rgba(255,255,255,.28)",.82,-1.87,-.92),v(94.3,"rgba(0,0,0,.82)",3.4),v(93.2,"rgba(249,248,250,.62)",.85),M(0,0,92,E(87)),M(0,0,89,g(-52,-88,40,80,0,"#575a5b",.071,"#c6c7c4",.34,"#fafaf6",.73,"#dadbd9",1,"#f5f5ef")),n.createConicGradient){let V=n.createConicGradient(-.56+I*7e-4,0,0);for(let J=0;J<2;J++)V.addColorStop(.5*J,"rgba(41,47,52,.23)"),V.addColorStop(.5*J+.12,"rgba(170,180,184,.08)"),V.addColorStop(.5*J+.204,"rgba(255,255,252,.73)"),V.addColorStop(.5*J+.29,"rgba(255,255,252,.19)"),V.addColorStop(.5*J+.374,"rgba(58,62,66,.16)");V.addColorStop(1,"rgba(41,47,52,.23)"),M(0,0,89,V)}M(0,0,89,_(0,0,89,0,"rgba(22,24,29,.42)",.19,"rgba(45,44,48,.02)",.77,"transparent",.925,"rgba(37,41,44,.13)",1,"rgba(13,17,22,.52)"));for(let V=0;V<32;V++){let J=3+2.65*V;v(J,"rgba(45,47,50,.25)",.67),v(J+.86,"rgba(250,250,250,.35)",.63)}v(86.4,"rgba(255,255,255,.76)",1.23,.3,1.8),v(89,"#56585a",1.7);let st=X===12?36:X;for(let V=0;V<st;V++){let J=V%(X===12?3:5)===0,ht=V%(X===12?9:X/3)===0;m(0,0,a*V/st,()=>{T(J?-1.56:-.82,-126,J?3.12:1.64,ht?3.2:J?18.3:9.6,"#f4f5f3")})}let k=X===12?4:3;for(let V=0;V<k;V++){let J=V*a/k,ht=String(V===0?X:V*X/k);y(ht,-o(J)*108+8.1,b(23.5,600),ht.length===1?13.4:25.1,"#fafbf8",.26,r(J)*108)}m(0,0,Q,()=>{n.save(),R(4.4,3.1,.53),A([-1,-119,1,-119,3.6,-11,3,40,-3,40,-3.6,-11],"rgba(6,9,11,.76)"),M(0,0,10.6,"#222629"),n.restore()})})}if(h){U(-235,-35,12,-.46),U(235,-35,30,.48),U(0,235,60,2.29);let I="DAYTONA";for(let N=0;N<I.length;N++)m(0,235,(N-3)*.135,()=>y(I[N],-148,b(23.8,700),17,"#b8121b"))}for(let I=0;I<12;I++)q(I);c?(z(0,-256,72),y("ROLEX",-171,'bold 52px "Times New Roman", serif',203,f,1.7),y("OYSTER PERPETUAL DATE",-137,b(23.3),315,f,.77),y("SUBMARINER",163,b(26),204,f,1.2),y("1000",195,b(26),64,f,1.1,-70),y("ft",195,'bold italic 25px "Times New Roman", serif',18,f,.3,-25),y("=",194,b(22),15,f,0,3),y("300",195,b(26),48.5,f,1.12,46),y("m",195,'bold italic 25px "Times New Roman", serif',22,f,.25,88),y("SUPERLATIVE CHRONOMETER",227,b(21.5),348,f,.64),y("OFFICIALLY CERTIFIED",258,b(21.5),270,f,.6)):(z(0,-383,u?109:99),y("ROLEX",-274,'bold 54px "Times New Roman", serif',217,f,1.7),y("OYSTER PERPETUAL",-237,b(24),273,f,.9),u?(y("DATEJUST",-200,b(26),159,f,1.3),y("SUPERLATIVE CHRONOMETER",223,b(21),344,f,.76),y("OFFICIALLY CERTIFIED",254,b(21),261,f,.75)):(y("SUPERLATIVE CHRONOMETER",-205,b(20.8),339,f,.67),y("OFFICIALLY CERTIFIED",-175,b(20.8),264,f,.78),y("COSMOGRAPH",-143,b(22.8),187,f,.96)));let B=468;for(let I of[-1,1])m(I*48,Math.sqrt(B*B-2304),-.102*I,()=>{y(I<0?"SWISS":"MADE",6,b(15),I<0?55:52,f,1.08)});z(0,B+1,17,!0),M(1.3,2,52,_(1.3,2,52,0,"rgba(0,2,6,.68)",.39,"rgba(0,2,6,.46)",.65,"rgba(0,2,6,.077)",1,"transparent")),h||m(351,0,0,()=>{n.save(),R(7.7,4.5,.74),S(149,112.5,4.5,"#090c0e"),n.restore(),S(137,101,1,g(0,-51,0,51,0,"#8d8e8d",.065,"#d3d2ce",.22,"#f8f8f4",.65,"#fffefa",1,"#e6e6e2")),S(137,101,1,g(-68,0,68,0,0,"rgba(39,44,42,.32)",.073,"rgba(92,94,96,.02)",.8,"rgba(33,41,55,0)",1,"rgba(4,5,6,.13)")),S(137,101,1,g(-45,-50,-38,-22,0,"rgba(13,15,19,.37)",.48,"rgba(30,33,37,.07)",1,"rgba(33,41,55,0)")),y("28",33,b(93,500),102,"#090b0e",.26),S(135.5,99.5,1),x("rgba(30,36,40,.52)",1.1)}),n.restore()}var ai=(i,t)=>new ft(i,t),Jo=new Mr,Wd=ai(.883,-.024),Xd=ai(1.81,-.45),qd=ai(2.224,-1.34),$v=ai(.78,-2.628);Jo.add(new wi(Wd,ai(1.215,-.039),ai(1.55,-.2),Xd));Jo.add(new wi(Xd,ai(2.07,-.7),ai(2.224,-.99),qd));Jo.add(new wi(qd,ai(2.224,-2.09),ai(1.655,-2.5),$v));var ru=Jo.getLength(),ou=i=>Jo.getPoint($i.clamp(i/ru,0,1)),Bs=$i.smoothstep;function iu(i){let t=ou(i+.012).sub(ou(i-.012));return Math.atan2(t.y,t.x)}var su=new Map;function Kv(i,t,e,n,s,r,o){if(!su.has(o)){let u=new Fr(4,4,4,o,1);u.deleteAttribute("uv"),su.set(o,nu(u)),u.dispose()}let a=su.get(o).clone(),{position:l,normal:c}=a.attributes,h=new O;for(let u=0;u<l.count;++u){h.fromBufferAttribute(c,u),l.setXYZ(u,Math.sign(l.getX(u))*(i/2-n)+h.x*n,Math.sign(l.getY(u))*(t/2-s)+h.y*s,Math.sign(l.getZ(u))*(e/2-r)+h.z*r);let f=Math.abs(h.z)>.99;h.set(h.x/n,h.y/s,h.z/r).normalize(),f&&(h.x+=l.getX(u)/i*.14,h.y+=l.getY(u)/t*.23,h.normalize()),c.setXYZ(u,h.x,h.y,h.z)}return a}function Br(i,t){let e=new Uint8Array(3*i.attributes.position.count);if(typeof t=="number")e.fill(Math.round(t*255));else for(let n=0;n<e.length;n+=3){let s=Math.round(t(n/3)*255);e[n]=e[n+1]=e[n+2]=s}return i.setAttribute("color",new _e(e,3,!0)),i}function Gd(i,t){let e=new ee,n=new Int32Array(i.attributes.position.count).fill(-1),s=[],r=t.map(o=>(n[o]===-1&&(n[o]=s.push(o)-1),n[o]));for(let[o,a]of Object.entries(i.attributes)){let l=a.itemSize,c=new a.array.constructor(s.length*l);for(let h=0;h<s.length;h++)for(let u=0;u<l;u++)c[l*h+u]=a.array[s[h]*l+u];e.setAttribute(o,new _e(c,l,a.normalized))}return e.setIndex(r)}function wn(i,t,e,n,s,r){let o=[],a=[],l=[],c=Math.max(2,Math.ceil((e-t)/.14)),h=12,u=Math.min(r,s*.46,i*.46,(e-t)*.36);for(let g=-1;g<=c+1;++g){let _=g<0||g>c,m=_?g<0?t:e:t+u+(e-t-2*u)*g/c,p=n+.115*m*m;for(let x=0;x<h;++x){let M=Math.floor(x/3),v=(M+x%3*.5)*Math.PI/2,T=_?u*.2:u,S=(M===0||M===3?1:-1)*(i/2-u)+T*Math.cos(v),A=(M<2?1:-1)*(s/2-u)+T*Math.sin(v);o.push(S,m,p+A);let R=n>-2.65,y=Math.sin(v)*(R?1:-1),b=n<-2.7&&n>-2.75&&m>.28&&m<.42;if(l.push((.62+.38*Bs(y,-.88,.88))*(R?.84:1)*(_?.84:1)*(b?.89:1)),g<c+1){let E=(g+1)*h+x,D=(g+1)*h+(x+1)%h;a.push(E,E+h,D,D,E+h,D+h)}}}let f=(c+2)*h;for(let g=1;g<h-1;++g)a.push(0,g,g+1,f,f+g+1,f+g);let d=new ee;return d.setAttribute("position",new kt(o,3)),d.setIndex(a),d.computeVertexNormals(),Br(d,g=>l[g])}function jv(i,t,e,n,s){let r=s?.193:.245,o=s?.664:.584,a=s?-2.77:-2.7905,l=new yn;l.moveTo(-.264,-.334);let c=[[-.453,.255],[-.236,.396],[0,.459],[.236,.396],[.453,.255]],h=[[-.209,-.078],[-.082,-.036],[.082,-.036],[.209,-.078]];for(let m=0;m<c.length;++m){let[p,x]=c[m];l.lineTo(p-.012,x),l.lineTo(p+.012,x),m<h.length&&l.lineTo(...h[m])}l.lineTo(.264,-.334),l.bezierCurveTo(.228,-.493,-.228,-.493,-.264,-.334);let u=new Vn;u.absellipse(0,-.316,.182,.063,0,2*Math.PI,!1),l.holes.push(u);function f(m,p=!0){m.scale(r,r*.88,r).rotateY(Math.PI).translate(0,o,a);let{position:x,normal:M}=m.attributes,v=new O;for(let T=0;T<x.count;T++){let S=x.getX(T),A=x.getY(T),R=p?.24:0;x.setZ(T,x.getZ(T)+.115*A*A+R*S*S),v.fromBufferAttribute(M,T),v.x-=2*R*S*v.z,v.y-=.23*A*v.z,v.normalize(),M.setXYZ(T,v.x,v.y,v.z)}return m}let d=new Fo(l,5);d.scale(1.035,1.035,1).translate(0,0,.006),i(n,f(d,!1));let g=new ni(l,{depth:.04,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:5,steps:1}),_=nu(g);g.dispose(),Br(_,m=>.56+.44*Bs(_.attributes.position.getZ(m),0,.042)),i(t,f(_));for(let[m,p]of c){let x=new Hn(.051,9,5);x.scale(1,1.136,.65).translate(m,p,.032),Br(x,M=>.6+.4*Bs(x.attributes.position.getZ(M),0,.039)),i(e,f(x))}}function*Yd(i,t){let e=new ge,n=i===2;e.name=n?"Jubilee":"Oyster";let{steel:s,polish:r,dark:o,brush:a}=t,l=i===0?s:r,c=new Map;function h(S,A,R=!1){c.has(S)||c.set(S,[]),A.deleteAttribute("uv"),A.hasAttribute("color")||Br(A,S===o?.68:1);let y=c.get(S);y.push(A),R&&y.push(A.clone().rotateZ(Math.PI))}let u=.286,f=n?16:10,d=(ru-u)/f,g=n?.478:.455,_=g/2+.005,m=S=>.495-(n?.098:.095)*$i.smoothstep(S,u,2.19);function p(S,A){let R=ou(A);return S.rotateX(iu(A)).translate(0,R.x,R.y)}function x(S,A,R,y=0){let b=R!==0,E=(S+A)/2,D=b?m(E)-_:n?(g-.01)/3:g,F=A-S-(n?.005:.007),H=b?n?.163:.182:n?.177:.189,z=n&&!b?.013:.009,q=Math.min(F*.47,n?b?.061:.107:b?.063:.076),U=Kv(D,F,H,z,q,n&&!b?.082:.047,E<1.45?2:1),{position:B,normal:I}=U.attributes,N=new O,X=b?new Float32Array(B.count):null,Q=new Float32Array(B.count),$=(iu(E-.045)-iu(E+.045))/.09;for(let J=0;J<B.count;++J){let ht=B.getX(J),at=B.getY(J),vt=B.getZ(J);N.fromBufferAttribute(I,J);let Nt=Bs(Math.abs(at),F/2-q,F/2),L=Bs(Math.abs(ht),D/2-z,D/2),lt=Bs(-vt,-.008,H/2),it=b&&R*ht>0,rt=1-Bs(E+at,u-.08,u+.04),K=it?.075+.28*rt:.425,pt=S===0&&at<0?.11:0;if(Q[J]=(1-.155*lt)*(1-K*L)*(1-(.33+pt)*Nt)*(1-pt*.47),b){X[J]=it?L:0;let w=.5+R*ht/D,Z=m(E+at)-_,nt=(m(E+at+.002)-m(E+at-.002))/.004;ht=R*(_+w*Z),N.x*=D/Z,N.y-=N.x*R*nt*w}else ht+=y,vt+=n?.009:.003;S===0&&at<0&&(at+=Math.max(0,Math.sqrt(.993**2-ht*ht)-Wd.x)*Math.min(1,-2*at/F));let ut=$*at,_t=1+vt*$;B.setXYZ(J,ht,at*_t,vt-ut*at*.45);let Vt=N.y,zt=N.z,P=_t+.9*ut*ut;N.y=(Vt+.9*ut*zt)/P,N.z=(_t*zt-ut*Vt)/P,N.normalize(),I.setXYZ(J,N.x,N.y,N.z)}if(Br(U,J=>Q[J]),p(U,E),!b){h(l,U,!0);return}let st=[],k=[],V=U.index.array;for(let J=0;J<V.length;J+=3){let ht=V[J],at=V[J+1],vt=V[J+2];(X[ht]+X[at]+X[vt]>2.58?k:st).push(ht,at,vt)}h(a,Gd(U,st),!0),h(r,Gd(U,k),!0),U.dispose()}function M(S,A,R,y,b,E,D,F){let H=new O(Math.sign(S),-b,0).normalize(),z=new On().setFromUnitVectors(new O(0,0,1),H),q=(B,I)=>D(B.translate(0,0,I).applyQuaternion(z).translate(S,A,R)),j=new kn(y*.744,y*.892,.004,12,1,!0),U=new Xi(y*.745,12);if(j.rotateX(Math.PI/2),Br(j,B=>j.attributes.position.getZ(B)<0?.65:1),h(r,q(j,.0036),!0),h(s,q(U,.0056),!0),F){let B=new Ts(y*1.45,y*.197);B.rotateZ(E),h(o,q(B,.006),!0)}}function v(S){let A=m(S),R=S<1.63,y=n?.027:.033,b=new kn(y,y,2*A+(R?-.044:.004),12);if(h(o,p(b.rotateZ(Math.PI/2),S),!0),R)return;let E=(m(S+.002)-m(S-.002))/.004;for(let D of[-1,1])M(D*A,0,0,y,E,8.7*S,F=>p(F,S),D>0)}for(let S=0;S<=f;++S){let A=S?u+(S-1)*d:0,R=u+S*d;x(A,R,-1),x(A,R,1),n&&x(A,R,0),S&&v((A+R)/2),(S===Math.floor(f/3)||S===Math.floor(2*f/3))&&(yield)}yield;for(let S=0;S<=f;++S){let A=S?u+(S-.5)*d:0,R=S<f?u+(S+.5)*d:ru;if(n){let y=(g+.005)/3;x(A,R,0,-y),x(A,R,0,y),S===f/2&&(yield)}else x(A,R,0)}yield,h(s,wn(.716,-.865,.866,-2.626,.064,.021)),h(o,wn(.763,-.789,.789,-2.665,.037,.012)),h(r,wn(.829,-.787,.787,-2.695,.068,.023)),h(a,wn(.801,-.774,.774,-2.729,.027,.011)),i&&h(r,wn(g,-.757,.757,-2.744,.013,.005));for(let S of[-1,1]){let A=wn(.021,-.688,.657,-2.594,.009,.003);h(s,A.translate(.294*S,0,0));let R=wn(.013,-.721,n?.507:.343,-2.742,.006,.0026);h(r,R.translate(.382*S,0,0))}n?h(s,wn(.782,.548,.779,-2.751,.037,.015)):(h(o,wn(.824,.368,.762,-2.748,.024,.011)),h(i===1?r:s,wn(.846,.385,.775,-2.767,.046,.017)),h(o,wn(.464,.378,.408,-2.783,.017,.007)),h(r,wn(.628,.393,.43,-2.789,.022,.01))),jv(h,r,s,o,n);let T=new kn(.043,.043,.836,16);h(s,T.rotateZ(Math.PI/2).translate(0,.786,-2.626),!0);for(let S of[-1,1]){let A=new kn(.046,.046,.158,16);h(r,A.rotateZ(Math.PI/2).translate(S*.325,.786,-2.626),!0);let R=new Xi(.033,12);h(o,R.rotateY(S*Math.PI/2).translate(S*.419,.786,-2.626),!0),M(S*.418,.786,-2.626,.033,0,.53,y=>y,S<0)}yield;for(let[S,A]of c){let R=Ki(A,!1);R.computeBoundingSphere();let y=S.clone();y.vertexColors=!0,y.userData.bracelet=!0;let b=new pe(R,y),E=Object.keys(t).find(D=>t[D]===S);y.name=E,b.name=e.name+" / "+E,e.add(b);for(let D of A)D.dispose()}return e}var{PI:Jd,cos:Qv,sin:ty}=Math,cu=(i,t,e)=>new fn({color:i,emissive:t,emissiveIntensity:e,roughness:.5,metalness:.015}),ey=cu(15791854,14148312,.61),ny=cu(15070191,13624540,.59),lu=cu(11978175,10268584,.32),$o=new fn({color:1382171,metalness:.28,roughness:.28}),mc=new fn({color:1184792,metalness:.12,roughness:.39}),$d=new ei({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1});function gc(i){let t=new Map;function e(s,r){let o=r.index?r.toNonIndexed():r;o.deleteAttribute("uv"),o.attributes.normal||o.computeVertexNormals(),t.has(s)||t.set(s,[]),t.get(s).push(o)}function n(){let s=new ge;s.name=i;for(let[r,o]of t){let a=Ki(o,!1),l=new pe(a,r);r===$d&&(l.renderOrder=-3),s.add(l);for(let c of o)c.dispose()}return s}return{add:e,build:n}}function Kd(i,t){let e=new ee;return e.setAttribute("position",new kt(i,3)),t&&e.setAttribute("color",new kt(t,4)),e}function Xn(i,t,e,n,s,r,o,a=0,l=0){let c=ty(a),h=Qv(a),u=[[-.86,0],[.86,0],[1,.21],[1,.44],[.95,.62],[.81,.8],[0,1],[-.81,.8],[-.95,.62],[-1,.44],[-1,.21]],f=[o,o,o,r,r,s,s,r,r,o,o],d=t.map(([x,M])=>u.map(([v,T])=>[v*M*h-x*c,l+v*M*c+x*h,e+n*T])),g=new Map;function _(x,M,v,T){g.has(x)||g.set(x,[]),g.get(x).push(...M,...v,...T)}for(let x=1;x<d.length;x++){let M=d[x-1],v=d[x];for(let T=0;T<u.length;T++){let S=(T+1)%u.length;_(f[T],M[T],v[T],v[S]),_(f[T],M[T],v[S],M[S])}}let m=d[0],p=d[d.length-1];for(let x=1;x<u.length-1;x++)_(o,m[0],m[x],m[x+1]),_(r,p[0],p[x+1],p[x]);for(let[x,M]of g)i.add(x,Kd(M))}function Ai(i,t,e,n,s=32){let r=new qi(n.map(([o,a])=>new ft(o,a)),s);r.rotateX(Jd/2),r.translate(0,e,0),i.add(t,r)}function _c(i,t,e,n,s,r=32){let o=new Xi(n,r);o.translate(0,e,s),i.add(t,o)}function Zd(i,t,e,n,s,r=36){Ai(i,lu,e,[[n,s],[n-.0018,s+42e-5],[n-.003,s+57e-5]],r),Ai(i,t,e,[[n-.003,s+57e-5],[n*.66,s+76e-5],[0,s+85e-5]],r)}function Or(i,t,e,n,s){let r=t[0],o=t[t.length-1],l=[[r[0]-n,r[1],0],[r[0]-.5*n,r[1],.19],...t,[o[0]+n*.5,o[1],.19],[o[0]+n,o[1],0]].map(([f,d,g=1])=>[[-d-n,f,0],[-d-.6*n,f,.1*g],[-d-.28*n,f,.45*g],[-d*.78,f,g],[d*.78,f,g],[d+.28*n,f,.45*g],[d+.6*n,f,.1*g],[d+n,f,0]]),c=[],h=[];function u([f,d,g]){c.push(f,d,e),h.push(0,0,0,s*g)}for(let f=1;f<l.length;f++){let d=l[f-1],g=l[f];for(let _=0;_<d.length-1;_++)u(d[_]),u(d[_+1]),u(g[_+1]),u(d[_]),u(g[_+1]),u(g[_])}i.add($d,Kd(c,h))}function au(i,t,e,n,s,r,o,a,l){let c=n,h=s,u=[[t-.003,c*.82],[t,c+.0015],[e,h+.0015],[e+l+.002,l?45e-5:h*.84]];Xn(i,u,r,.0016,a,a,a);let f=[[t+.0015,c*.86],[t+.003,c],[e-.002,h],[e+l,l?28e-5:h*.82]];Xn(i,f,r+.0013,.0012,o,lu,lu)}function jd(i,t,e){let{steel:n,polish:s,brush:r,dark:o}=e,a=i===0,l=i===1,c=l?$o:n,h=l?o:s,u=a?ny:ey,f=gc("Hora"),d=gc("Minuto"),g=gc("Segundo"),_=gc("Eje"),m=.1835,p=.198,x=.213;if(a){let R=t*.381,y=t*.098,b=[[-.034,.013],[0,.028],[.07,.027],[R-.04,.032]],E=[[R+.024,.031],[R+.062,.028],[t*.554,55e-5]];Xn(f,b,m,.0082,n,s,o),Xn(f,E,m,.0082,n,s,o),au(f,.071,R-y+.002,.017,.022,m+.008,u,o,0);let D=m+.0082;Ai(f,s,R,[[0,m+1e-4],[y-.004,m+1e-4],[y,m+.003],[y,D],[y-.003,D+.0035],[y-.009,D+.0035],[y-.012,D+.001],[0,D+.001]],44),_c(f,o,R,y-.009,D+.0016,44),Zd(f,u,R,y-.0102,D+.00188,44);for(let F=0;F<3;F++)Xn(f,[[-.002,.0047],[y-.008,.0059]],D+.0022,.0018,o,s,o,F*Jd*2/3,R);Or(f,[[-.033,.014],[.04,.028],[R-y,.031],[R-y*.62,y*.84],[R,y],[R+y*.62,y*.84],[R+y,.024],[t*.554,.001]],.1821,.015,.52)}else{let R=t*(l?.554:.592),y=t*(l?.032:.034),b=[[-.031,.009],[-.009,.024],[.044,y],[R-.027,y*.96],[R,55e-5]];Xn(f,b,m,.0089,c,h,o),au(f,t*(l?.173:.148),R-.039,y*.54,y*.53,m+.00865,u,l?mc:o,0),Or(f,b,.1821,.015,l?.46:.53)}let M=t*(a?.926:l?.89:.91),v=t*(a?.029:l?.023:.024),T=M-(a?.058:.029),S=[[-.041,.009],[-.015,.021],[.055,v],[T,v*.91],[M,5e-4]];Xn(d,S,p,.0089,c,h,o),au(d,t*(a?.107:l?.211:.154),T-.012,v*.55,v*.49,p+.00865,u,l?mc:o,a?.027:0),Or(d,S,.1822,.02,l?.4:.49);let A=t*.938;if(a){let R=A*.785,y=t*.045,b=[[-.196,.006],[-.021,.0075],[.012,.0063],[A-.025,.0045],[A,.001]];Xn(g,b,x,.0056,s,s,o),Ai(g,s,-.176,[[0,x],[.02,x],[.023,x+.003],[.021,x+.007],[0,x+.007]],24),_c(g,r,-.176,.014,x+.0077,24),Ai(g,s,R,[[0,x],[y-.002,x],[y,x+.002],[y,x+.007],[y-.004,x+.009],[y-.006,x+.009],[y-.008,x+.006],[0,x+.006]]),_c(g,o,R,y-.006,x+.008),Zd(g,u,R,y-.007,x+.00816),Or(g,[[-.198,.006],[-.176,.022],[-.15,.006],[R-y,.005],[R,y],[R+y,.005],[A,.001]],.1823,.022,.33)}else if(l){let R=[[-t*.246,.007],[-t*.222,.0145],[-t*.157,.0145],[-t*.128,.0058],[.041,.0054],[A-.047,.0037],[A,5e-4]];Xn(g,R,x,.0062,mc,o,$o),Xn(g,[[-t*.225,.005],[-t*.172,.005]],x+.0063,.0011,o,o,$o),Or(g,R,.1823,.021,.27)}else{let R=[[-t*.247,.005],[-t*.228,.0095],[-t*.08,.008],[.035,.006],[A-.048,.0038],[A,5e-4]];Xn(g,R,x,.0062,s,n,o),Or(g,R,.1823,.021,.33)}return Ai(_,o,0,[[0,.1825],[.034,.1825],[.034,.187],[.029,.194],[.029,.2],[.026,.21],[.026,.22],[.023,.223],[0,.223]],36),Ai(_,l?$o:r,0,[[.025,.2196],[.028,.2202],[.0285,.2213],[.0277,.22265],[.023,.2234]],40),Ai(_,l?$o:s,0,[[0,.222],[.022,.222],[.026,.224],[.025,.2285],[.021,.2306],[.019,.231],[.014,.231],[.012,.228],[0,.228]],40),_c(_,mc,0,.013,.229,36),Ai(_,s,0,[[0,.2291],[.0089,.2291],[.0094,.232],[.006,.234],[0,.235]],28),{hands:[f.build(),d.build(),g.build()],hub:_.build()}}var xc=2*Math.PI,Os=new fn({color:15791854,roughness:.53,metalness:.015,emissive:14148312,emissiveIntensity:.61}),hu=new fn({color:11978175,roughness:.57,metalness:.025,emissive:10268584,emissiveIntensity:.32}),Ko=new fn({color:1316378,roughness:.29,metalness:.24}),{cos:Qd,sin:tp}=Math;function ep(i,t,e){let{steel:n,polish:s,brush:r,dark:o}=e,a=t/500,l=i===1,c=new ge,h=new Map;c.name="Applied dial furniture";let u=0,f=0,d=0;function g(E,D,F=0){u=E,f=D,d=F}function _(E,D){let F=xc*E/12;g(D*tp(F),D*Qd(F),-F)}function m(E,D){if(E.deleteAttribute("uv"),E.index){let F=E;E=F.toNonIndexed(),F.dispose()}E.attributes.normal||E.computeVertexNormals(),d&&E.rotateZ(d),E.translate(u*a,f*a,0),h.has(D)||h.set(D,[]),h.get(D).push(E)}function p(E,D,F){let H=new ee;H.setAttribute("position",new kt(E,3)),F&&H.setAttribute("normal",new kt(F,3)),m(H,D)}function x(E,D){let F=Array.from({length:D+1},(H,z)=>[Qd(z*xc/D),tp(z*xc/D)]);for(let H=1;H<E.length;H++){let[z,q]=E[H-1],[j,U,B]=E[H],I=U-q,N=(z-j)*a,X=Math.hypot(I,N),Q=[],$=[],st=(k,V,J)=>{let[ht,at]=F[k];Q.push(V*a*ht,V*a*at,J),$.push(ht*I/X,at*I/X,N/X)};for(let k=0;k<D;k++)st(k,z,q),st(k+1,z,q),st(k,j,U),j>0&&(st(k+1,z,q),st(k+1,j,U),st(k,j,U));p(Q,B,$)}}function M(E,D,F){let H=E/2,z=D/2;return[[-H+F,-z],[H-F,-z],[H,-z+F],[H,z-F],[H-F,z],[-H+F,z],[-H,z-F],[-H,-z+F]]}function v(E,D){for(let F=1;F<E.length;F++){let[H,z]=E[F-1],[q,j,U]=E[F],B=[];for(let I=0;I<H.length;I++){let N=(I+1)%H.length,X=H[I],Q=H[N],$=q[I],st=q[N],k=(V,J)=>B.push(V[0]*a,V[1]*a,J);k(X,z),k(Q,z),k($,j),k(Q,z),k(st,j),k($,j)}p(B,U)}if(D){let[F,H]=E[E.length-1],z=[];for(let q=1;q<F.length-1;q++)for(let j of[F[0],F[q],F[q+1]])z.push(j[0]*a,j[1]*a,H);p(z,D)}}function T(E,D,F){let H=(z,q,j)=>[M(E-2*z,D-2*z,l?2.2:1.1),q,j];v([H(0,1e-4),H(.2,.0052,o),H(3.3,.0098,s),H(F-2,.0114,l?o:n),H(F-.7,.0102,s),H(F,.0078,o),H(F+1.2,.00877,hu),H(F+2.34,.00935,Os)],Os)}function S(){x([[42.7,1e-4],[42.5,.0053,o],[41.8,.0088,n],[39.2,.0115,s],[37.9,.0113,n],[36.9,.01025,s],[36.4,.0078,o],[34.7,.0087,hu],[32.7,.00923,Os],[27.8,.00962,Os],[0,.00981,Os]],48)}function A(){g(0,0);let E=(D,F,H)=>[[0,H],[D,F],[-D,F]];v([[E(66,437,315),1e-4],[E(65.8,436.8,315.3),.0052,o],[E(60.6,433.5,321),.0106,s],[E(56.5,431,328),.0114,n],[E(55,430,330),.0091,s],[E(54.4,429.8,331),.008,o],[E(53,429,333),.0088,hu],[E(51,427.8,335),.00955,Os]],Os)}function R(){g(351,0),v([[M(149,112.5,4.5),15e-5],[M(148,111.5,4),.0024,o],[M(145,108.5,3),.0043,s],[M(142,105.5,2),.0046,r],[M(140,103.5,1.45),.00405,s],[M(137,100.5,1.2),.0016,n],[M(136,99.5,.85),25e-5,o]])}function y(E,D){g(0,E);let F=D*a/100,H=[[-28,-30],[-45,24],[-23,-9],[-24,38],[-10,-6],[0,44],[9,-6],[24,38],[23,-9],[45,24],[28,-30]],z=new yn(H.map(([$,st])=>new ft($*F,st*F)));z.bezierCurveTo(24*F,-43*F,-24*F,-43*F,-28*F,-30*F);let q=new Vn;q.absellipse(0,-29*F,22*F,6.3*F,0,xc,!1,0),z.holes.push(q);let j=Math.min(.00108,F*.92),U=new ni(z,{depth:.0046,bevelEnabled:!0,bevelSize:j,bevelThickness:.00175,bevelSegments:2,curveSegments:12});U.translate(0,0,.00185);let B=U.attributes.position,I=U.attributes.normal,N=51*F,X=.0032,Q=X/.0082;for(let $=0;$<B.count;$++){let st=B.getX($),k=B.getZ($),V=1+Q*(1-(st/N)**2),J=I.getZ($)/V,ht=I.getX($)+J*2*k*Q*st/(N*N),at=I.getY($),vt=Math.hypot(ht,at,J)||1;B.setZ($,k*V),I.setXYZ($,ht/vt,at/vt,J/vt)}m(U,s);for(let $=1;$<=9;$+=2){let[st,k]=H[$],V=new Hn(1,12,8);V.scale(5.55*F,5.55*F,.0056),V.translate(st*F,k*F,.00585),m(V,s)}}function b(E,D,F){g(E,D),x([[135,15e-5],[134.6,.0014,o],[133.2,.0039,s],[132.4,.0042,r],[131.3,.00375,s],[130.2,4e-4,n]],96),x([[92.7,2e-4],[91.1,.0022,n],[89.6,.00248,s],[88.4,.00155,r],[87.6,1e-4,o]],80),g(E,D,-F),v([[[[-3.25,-40],[3.25,-40],[4,10],[1.1,120],[-1.1,120],[-4,10]],.00455],[[[-3,-39.5],[3,-39.5],[3.7,10],[.96,119.5],[-.96,119.5],[-3.7,10]],.0057,n],[[[-2.53,-38.9],[2.53,-38.9],[3.31,10],[.66,118],[-.66,118],[-3.31,10]],.0064,s],[[[-.59,-38.1],[.59,-38.1],[.7,10],[.24,117],[-.24,117],[-.7,10]],.0071,Ko]],Ko),x([[10.4,1e-4],[10,.0075,Ko],[9.4,.00887,o],[8.4,.00965,s],[6.6,.00987,n],[5.5,.0091,s],[4.35,.00815,Ko],[3.45,.00815,Ko],[3.25,.0097,s],[2.5,.01031,n],[0,.0105,r]],28)}if(i===0){A();for(let E=1;E<12;E++)E!==3&&(E%3===0?(_(E,383),T(58,113,6.3)):(_(E,397),S()));y(256,72)}else{y(383,l?99:109);for(let E=1;E<12;E++)if(l||E!==3){let D=l?E%3===0?45:88:122;_(E,439-D/2),T(l?36:39,D,l?8.5:7.8)}}l?(b(-235,35,-.46),b(235,35,.48),b(0,-235,2.29)):R();for(let[E,D]of h){let F=Ki(D,!1);c.add(new pe(F,E));for(let H of D)H.dispose()}return c}var du={value:new O},pu={value:new Zt},rp={value:1};function op(i,t,e,n){du.value.set(i,t,e),pu.value.setRGB(n[0]/255,n[1]/255,n[2]/255)}var uu,fu;function ap(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function lp(i,t,e){let n=new Ss(i,t,t,qe);return n.name=e,n.wrapS=n.wrapT=dr,n.generateMipmaps=!0,n.magFilter=We,n.minFilter=Mn,n.anisotropy=4,n.needsUpdate=!0,n}function iy(){if(uu)return uu;let i=512,t=new Uint8Array(i*i*4),e=ap(32768),n=Float32Array.from({length:i},()=>e()*2-1),s=Float32Array.from({length:i*16},()=>e()*2-1),r=Float32Array.from({length:1024},()=>e()*2-1),o=(a,l,c)=>a+c*(l-a);for(let a=0;a<i;a++)for(let l=0;l<i;l++){let c=(a*i+l)*4,h=a>>5,u=o(s[h*i+l],s[(h+1&15)*i+l],(a&31)/32),f=l>>4,d=f+1&31,g=(a>>4)*32,_=g+32&1023,m=(l&15)/16,p=o(o(r[g+f],r[g+d],m),o(r[_+f],r[_+d],m),(a&15)/16);t[c]=128+n[l]*77+u*49,t[c+1]=255*e(),t[c+2]=128+53*(n[l+1&511]-n[l+511&511])+19*u,t[c+3]=128+115*p}return uu=lp(t,i,"Acero / cepillado")}function cp(){if(fu)return fu;let i=1024,t=new Uint8Array(i*i*4),e=ap(2648003);for(let s=0;s<t.length;s+=4)t[s]=t[s+1]=128;function n(s,r,o,a,l,c){let h=Math.sin(o),u=Math.cos(o),f=(e()-.5)*a*.026,d=Math.ceil(a*1.45);for(let g=1;g<d;g++){let _=g/d-.5,m=_*a,p=4*f*_*_,x=s+h*m+u*p,M=r+u*m-h*p,v=Math.min(1,(.5-Math.abs(_))*6)*(.78+.22*e()),T=Math.floor(x),S=Math.floor(M);for(let A=S-1;A<=S+2;A++)for(let R=T-1;R<=T+2;R++){let y=R-x,b=A-M,E=1-(y*y+b*b)/(l*l);if(E<=0)continue;let D=4*((R&1023)+i*(A&1023)),F=c*v*E;if(F*255<=t[D+2])continue;let H=c*v*(y*u-b*h)/l*E*2.45;t[D]=128+124*H*u,t[D+1]=128-124*H*h,t[D+2]=255*F}}}for(let s=0;s<270;s++){let r=i*e(),o=i*e(),a=(e()-.5)*(s%3===0?3.12:.54),l=8+102*e()**2,c=.89+.96*e(),h=.32+.63*e();n(r,o,a,l,c,h),s%7===0&&n(r+3+3*e(),o-5,a+.026,l*.81,c*.86,h*.57)}for(let s=0;s<51;s++){let r=i*e(),o=i*e(),a=.69+1.22*e(),l=88+163*e();for(let c=Math.floor(o)-2;c<=o+2;c++)for(let h=Math.floor(r)-2;h<=r+2;h++){let u=((h-r)**2+(c-o)**2)/(a*a);u<1&&(t[4*((h&1023)+i*(c&1023))+3]=l*(1-u))}}return fu=lp(t,i,"Uso / marcas y polvo del zafiro")}function hp(i,t,e){return i.customProgramCacheKey=()=>t,i.onBeforeCompile=n=>{Object.assign(n.uniforms,{lightMove:du,edgeTint:pu,millTex:{value:iy()}}),n.vertexShader=`varying vec3 piecePosition; varying vec3 viewN; varying vec3 toEye;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      piecePosition=position;
      viewN=normalize(normalMatrix*normal);
      toEye=normalize(-mvPosition.xyz);`),n.fragmentShader=`
      uniform vec3 lightMove;
      uniform vec3 edgeTint;
      uniform sampler2D millTex;
      varying vec3 piecePosition;
      varying vec3 viewN;
      varying vec3 toEye;
      float lobe(float d,float w){float t=d/w;return exp(-t*t);}
    `+n.fragmentShader,e(n)},i}var sy=`
  vec2 ringYZ=vec2(piecePosition.y,(piecePosition.z+1.34)*1.54);
  float turn=atan(-ringYZ.x,-ringYZ.y);
  float fx=abs(piecePosition.x);
  float radiusShift=length(ringYZ)-2.18;
  float flank=smoothstep(.83,.995,abs(finishN.x));
  float rail=piecePosition.x+sign(piecePosition.x)*flank*radiusShift*.61;
  vec2 surfaceMM=vec2(rail,turn*1.785);
  float clasp=smoothstep(2.51,2.67,-piecePosition.z)*(1.-smoothstep(.67,.875,abs(piecePosition.y)));
  float linkEdge=smoothstep(.315,.425,fx)+.39*lobe(fx-.235,.022);
  float contact=clamp(.30+.44*linkEdge+.57*clasp+.09*flank,0.,1.);
  float directional=1.-.25*flank;
  vec2 marksUV=surfaceMM*.526+vec2(.471,.428);
  marksUV.x+=.028*turn;
`,ry=`
  vec2 xy=piecePosition.xy;
  float r=length(xy);
  float phi=atan(xy.y,xy.x+.000001);
  float lug=step(.985,r)*step(.645,abs(xy.y))*(1.-step(.109,piecePosition.z));
  vec2 turned=vec2(r+.79*piecePosition.z,phi*.63661977);
  vec2 linearGrain=vec2(xy.x+sign(xy.x)*.34*piecePosition.z,xy.y-.18*piecePosition.z);
  vec2 surfaceMM=mix(turned,linearGrain,lug);
  float rear=smoothstep(.23,.312,-piecePosition.z);
  float exposed=smoothstep(.81,.965,r);
  float corner=smoothstep(.04,.67,abs(finishN.x));
  float contact=max(.37*rear,exposed*(.32+lug*(.44+.22*corner)));
  float directional=.65+.29*lug+.27*rear;
  vec2 marksUV=mix(vec2(r*.521+piecePosition.z*.415,phi*.318309886),linearGrain*.526,lug)+vec2(.382,.529);
  marksUV+=vec2(.036*rear,0.);
`,np=new WeakSet;function up(i){i.traverse(t=>{if(!t.isMesh)return;let e=t.material;if(!e.isMeshStandardMaterial||e.metalness<.4||e.map||e.transparent||np.has(e))return;np.add(e);let n=e.userData.bracelet===!0,r=e.roughness>=.25?1:e.roughness>=.19?.52:.115,o="metal-mill-"+r+(n?"link":"case"),a=n?"vec3 axis=vec3(0.,2.3716*(position.z+1.34),-position.y);":`float ear=step(.985,length(position.xy))*step(.645,abs(position.y))*(1.-step(.109,position.z));
       vec3 axis=mix(vec3(-position.y,position.x+.000001,0.),vec3(0.,1.,0.),ear);`;e.defines={...e.defines,USE_ANISOTROPY:""},hp(e,o,l=>{l.uniforms.wearAmount=rp,l.uniforms.wearTex={value:cp()},l.uniforms.anisotropyVector={value:new ft(.018+.232*r,0)};let c=`varying vec3 finishAxis; varying vec3 finishN;
`;l.vertexShader=c+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        ${a}
        finishAxis=normalMatrix*axis;
        finishN=normal;
        vUv=position.xy;
      `),l.fragmentShader=c+`uniform sampler2D wearTex; uniform float wearAmount;
`+l.fragmentShader,n&&(l.fragmentShader=l.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`)),l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${n?sy:ry}
        vec4 gr=texture2D(millTex,surfaceMM*vec2(1.28,.75))-.5;
        vec4 broad=texture2D(millTex,surfaceMM*vec2(.507,.25))-.5;
        vec3 scars=texture2D(wearTex,marksUV).rgb;
        float satin=${r.toFixed(3)};
        float score=gr.r*.61+broad.r*.30+gr.g*.155;
        float rub=wearAmount*contact;
        float scratch=rub*scars.b*1.43;
        vec2 groove=(scars.rg-vec2(.5019607843))*(2.*rub);
        float varied=(gr.a*.019+broad.a*.032)*(.26+.74*satin);
        float finishDelta=satin*(score*.164+broad.b*.024)+varied;
        float abrasion=scratch*.195+rub*(broad.a*.041+.006-.019*satin);
        roughnessFactor=clamp(roughnessFactor+finishDelta+abrasion,.078,.51);
        diffuseColor.rgb*=1.+(score*.46+gr.g*.11)*satin-.109*scratch;
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 widthDir=cross(finishAxis,normal);
        if(dot(widthDir,widthDir)<.00001){
          widthDir=cross(abs(normal.y)<.95?vec3(0.,1.,0.):vec3(1.,0.,0.),normal);
        }
        widthDir=normalize(widthDir);
        vec3 grainDir=cross(normal,widthDir);
        float furrow=(.025*score+.041*gr.b+.006*broad.b)*satin;
        normal=normalize(normal+widthDir*(furrow+.139*groove.x)+grainDir*(.131*groove.y+.004*satin*gr.g));
        widthDir=normalize(cross(grainDir,normal));
        tbn=mat3(widthDir,cross(normal,widthDir),normal);
      `).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        material.anisotropy*=directional*(1.-.47*scratch);
        material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));
      `).replace("#include <opaque_fragment>",`
        float border=pow(1.-clamp(dot(normal,normalize(toEye)),0.,1.),3.);
        float stripe=dot(piecePosition,vec3(.95,.45,.2))+dot(normal,vec3(.21,.12,.06));
        float keylight=lobe(stripe-lightMove.y,.245);
        float line=lobe(stripe-lightMove.y+.055,.022);
        float response=.22+.74*pow(abs(normal.y),2.)+.55*border;
        outgoingLight+=(keylight*.46+line*.092)*lightMove.z*response*diffuseColor.rgb;
        outgoingLight+=edgeTint*border*(.17+.12*sin(lightMove.x*1.8+piecePosition.y*3.));
        outgoingLight+=diffuseColor.rgb*scratch*(.064+.11*border+.27*keylight*lightMove.z);
        ${n?`
        // A closed bracelet is lit through its two openings. Faces turned
        // into the wrist cavity see the other links and the back of the
        // watch instead of the entire white studio.
        vec2 outside=normalize(vec2(piecePosition.y,2.13*(piecePosition.z+1.34)));
        float inner=1.-smoothstep(-.78,.35,dot(outside,finishN.yz));
        float socket=1.-smoothstep(.987,1.32,length(piecePosition.xy));
        socket*=smoothstep(-.41,-.13,piecePosition.z);
        float cavity=1.-.64*inner*(1.-.64*flank);
        float aperture=mix(.63,1.,smoothstep(-2.73,-.76,piecePosition.z));
        float shade=getShadowMask();
        outgoingLight*=cavity*(1.-.39*socket)*mix(1.,aperture,inner)*mix(.49,1.,shade);
        `:`
        // Near the feet of the lugs the case catches a dark reflection
        // from the underside of the bezel, which lifts during disassembly.
        float underside=(1.-smoothstep(.974,1.056,r))*smoothstep(.02,.1,piecePosition.z);
        underside*=1.-smoothstep(.102,.121,piecePosition.z);
        outgoingLight*=1.-.33*underside;
        `}
        #include <opaque_fragment>`)})})}function mu(i,t,e){return hp(i,"enamel-optic-"+t+"-"+e,n=>{n.vertexShader=`uniform vec3 lightMove; varying vec3 dialHalf;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec3 softbox=normalize(vec3(-.54+.095*sin(.76*lightMove.x),.62,.72));
      vec3 halfway=normalize(softbox+normalize(-mvPosition.xyz));
      dialHalf=normalize(halfway*mat3(modelViewMatrix));
    `),n.fragmentShader=`varying vec3 dialHalf;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=piecePosition.xy;
      float rad=length(p);
      vec2 radial=p/max(.0001,rad);
      vec3 n=normalize(viewN),eye=normalize(toEye);
      float facing=clamp(dot(n,eye),0.,1.);
      vec3 ray=reflect(-eye,n);
      float u=dot(p,vec2(.95,.45))-.62*n.x-.37*n.y;
      float glint=lobe(u-lightMove.y,.24)*lightMove.z;
      float lit=dot(outgoingLight,vec3(.2126,.7152,.0722));
      float silver=min(outgoingLight.r,min(outgoingLight.g,outgoingLight.b));
      float projection=length(dialHalf.xy);
      float mu=dot(radial,dialHalf.xy/max(.001,projection));
      float fan=pow(abs(mu),4.7);
      float beam=pow(abs(mu),24.);
      float panel=dot(ray,vec3(.27,.86,.17))+.42*p.y-.22*p.x;
      float box=lobe(panel-.74,.215);
      float glance=pow(1.-facing,4.);
      vec3 film=vec3(.83,.904,1.);
      `+(e?`
        // Enamel sits on a shallow cone. Two bevels catch a narrow line;
        // the pale graduations reflect like metal, not like the ceramic.
        float inner=${t===0?".742":".769"};
        float aa=clamp(fwidth(rad),.0012,.005);
        float fillet=lobe(rad-inner-.0045,.0022+aa)+lobe(rad-.965,.0016+aa);
        float lip=lobe(rad-inner,.007)+lobe(rad-.97,.005);
        float foil=smoothstep(.15,.64,silver);
        float key=box*(.72+.28*mu);
        float ribbon=lobe(panel-.49,.038)*(.56+.44*fan);
        float depth=.856+.248*fan+.154*key-.17*lip;
        vec3 enamelBase=outgoingLight*depth;
        float enamelCoat=.038*key+.026*ribbon+.020*beam+.042*glint+.054*glance;
        enamelCoat+=fillet*(.009+.078*key+.037*glint+.026*beam);
        enamelBase+=film*enamelCoat;
        vec3 infill=outgoingLight*(.871+.074*mu+.034*glint)+film*.028*box;
        outgoingLight=mix(enamelBase,infill,foil);
      `:t===2?`
        // Keep the radial colour in the lacquer and protect the neutral ink.
        float angle=atan(p.y,p.x+.000001)*.15915494;
        float fine=texture2D(millTex,vec2(angle*5.,rad*.66)).r-.5;
        float body=smoothstep(.013,.090,outgoingLight.b-outgoingLight.r);
        body*=1.-smoothstep(.135,.46,silver);
        float r=clamp(rad/.783,0.,1.);
        float sheen=smoothstep(.04,.19,projection)*smoothstep(.025,.19,r);
        float sun=mix(.31,fan,sheen);
        float sharp=beam*sheen*(.87+.13*mu);
        vec3 blue=mix(outgoingLight,vec3(.010,.064,.192),.26*(1.-r*r*.48));
        blue*=.76+.63*sun+.16*sharp+fine*.19;
        blue+=vec3(.025,.061,.131)*(.62*sun+.34*sharp+.51*glint+.20*box)*(1.-.58*r*r);
        blue/=1.+max(blue.b-.66,0.)*.78;
        outgoingLight=mix(outgoingLight,blue,body);
      `:t===1?`
        float porcelain=smoothstep(.43,.92,lit);
        outgoingLight*=.962+.018*box+.016*glint;
        outgoingLight+=film*(.006*box+.004*glint)*(1.-porcelain);
      `:`
        float black=1.-smoothstep(.07,.55,lit);
        outgoingLight+=film*(.0062*box+.0058*glint+.003*glance)*black;
      `)+`
      outgoingLight*=.68+.32*sqrt(facing);
      #include <opaque_fragment>`)})}function ip(i,t,e,n,s,r=0){let o=[],a=[],l=[],c=[],h=0;for(let f=0;f<n.length;f++){let[d,g]=n[f],_=o.length/3,m=d===0,p=0,x=0;for(let M of[-1,1]){let v=n[f+M];if(!v)continue;let T=M*(v[0]-d),S=M*(v[1]-g),A=Math.hypot(i*T,S);p+=T/A,x+=S/A}for(let M=0;M<(m?1:s);M++){let v=M*2*Math.PI/s,T=Math.cos(v),S=Math.sin(v),A=(Math.abs(T)**e+Math.abs(S)**e)**(-1/e),R=d*i*A*T,y=d*t*A*S,b=m?0:-x*Math.sign(T)*Math.abs(T*A)**(e-1)/i,E=m?0:-x*Math.sign(S)*Math.abs(S*A)**(e-1)/t,D=m?f===0?1:-1:p,F=1/Math.hypot(b-r*D,E,D);o.push(R,y,g+r*R),a.push((b-r*D)*F,E*F,D*F),c.push(.5+R/(2*i),.5+y/(2*t))}if(f>0)for(let M=0;M<s;M++){let v=(M+1)%s;f===1?l.push(h,_+M,_+v):m?l.push(h+M,_,h+v):l.push(h+M,_+M,_+v,h+M,_+v,h+v)}h=_}let u=new ee;return u.setAttribute("position",new kt(o,3)),u.setAttribute("normal",new kt(a,3)),u.setAttribute("uv",new kt(c,2)),u.setIndex(l),u}var fp=.209,dp=.155,vc=2.6;function sp(i,t,e,n){let s=new Ue({uniforms:{faceMap:{value:i},radius:{value:t},lightMove:du,edgeTint:pu,wearAmount:rp,wearTex:{value:null}},transparent:!0,depthWrite:!1,side:hn,toneMapped:!1,vertexShader:`
      varying vec3 xyz,vNormal,vEye,viewDir,localN;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vNormal=normalize(normalMatrix*normal);
        localN=normal;
        viewDir=normalize(-mv.xyz);
        vEye=normalize(viewDir*mat3(modelViewMatrix));
        xyz=position;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform vec3 lightMove;
      uniform vec3 edgeTint;
      uniform sampler2D faceMap;
      uniform sampler2D wearTex;
      uniform float wearAmount;
      uniform float radius;
      varying vec3 xyz,vNormal,vEye,viewDir,localN;
      float softStrip(float v,float a,float b,float w){
        return smoothstep(a-w,a+w,v)*(1.-smoothstep(b-w,b+w,v));
      }
      float oval(vec2 xy){
        vec2 q=abs(xy/vec2(${fp},${dp}));
        return pow(pow(q.x,${vc})+pow(q.y,${vc}),1./${vc});
      }
      void main(){
        vec3 e=normalize(viewDir),n=normalize(vNormal);
        vec3 eyeLocal=normalize(vEye),nn=normalize(localN);
        float incidence=clamp(dot(n,e),0.,1.);
        float grazing=1.-incidence;
        float fresnel=.008+.992*pow(grazing,5.);
        vec3 ray=reflect(-e,n);
        float along=dot(xyz.xy,vec2(.9,.38))-.48*n.x+.17*n.y;
        float dist=along-lightMove.y;
        float sweep=exp(-dist*dist*18.)*lightMove.z;
        float drift=.046*sin(.76*lightMove.x);
        float across=.805*ray.y+.315*ray.x+.12*ray.z+.54*xyz.y-.243*xyz.x-drift;
        float side=.91*ray.x-.34*ray.y-.08*ray.z+.43*xyz.x+.18*xyz.y;
        float broad=softStrip(across,.585,.927,.112);
        float seam=softStrip(across,.496,.531,.023);
        float strip=softStrip(side,-.835,-.682,.047)*(1.-smoothstep(.32,.81,across));
        float glow=.055*broad+.029*seam+.038*strip+.059*sweep;
        // Residual blue/violet reflection from the anti-reflective coating.
        // At extreme grazing angles it desaturates toward the softbox colour.
        float indigo=smoothstep(.11,.76,grazing)*(1.-smoothstep(.78,1.,grazing));
        vec3 coat=mix(vec3(.76,.87,1.),vec3(.235,.454,.962),indigo);
        coat=mix(coat,edgeTint,.032);
        float specks=texture2D(wearTex,xyz.xy*.548+vec2(.493,.572)).a;
        float sparkle=wearAmount*specks*smoothstep(.021,.105,glow+.15*fresnel);
        glow+=.11*sparkle;
        `+(e?`
          // Refract into the curved top, then project to the recessed date.
          // Edge compression leaves the aperture visible and avoids clipping
          // the numerals.
          float rho=oval(xyz.xy/radius);
          vec3 transmitted=refract(-eyeLocal,nn,.568);
          vec2 slope=clamp(transmitted.xy/max(-transmitted.z,.41),vec2(-.86),vec2(.86));
          vec2 st=xyz.xy/(2.*radius);
          vec2 bend=slope*((.096+xyz.z)/(2.*radius))*vec2(.49,.356);
          float shoulder=smoothstep(.63,1.,rho);
          vec2 uv=vec2(.851,.5)+st*(.829+.151*shoulder)+bend;
          vec2 split=st*.0065*shoulder;
          vec3 date=texture2D(faceMap,uv).rgb;
          date.r=texture2D(faceMap,uv+split).r;
          date.b=texture2D(faceMap,uv-split).b;
          float attached=smoothstep(.17,.535,eyeLocal.z);
          attached*=smoothstep(.016,.44,nn.z);
          float bevel=smoothstep(.86,.994,rho);
          float edgeLine=softStrip(rho,.915,.964,.022);
          float glint=softStrip(across,.558,.641,.039);
          float aperture=.24+.76*smoothstep(.34,.89,rho);
          float reflectance=min(.83,.71*fresnel+.45*bevel+(.28*glow+.054*glint)*aperture);
          vec3 colour=date*(1.-.27*shoulder);
          colour=mix(colour,coat,reflectance);
          colour+=vec3(.73,.865,1.)*(.079*edgeLine+(.10*glint+glow*.52)*aperture);
          vec3 blank=coat*(.54+.32*bevel)+glow;
          float clearAlpha=min(.80,.022+glow+.48*fresnel+.18*bevel+.11*edgeLine);
          gl_FragColor=vec4(mix(blank,colour,attached),mix(clearAlpha,.993,attached));
        `:`
          float r=length(xyz.xy)/radius;
          float bevel=smoothstep(.981,.999,r);
          float lip=softStrip(r,.964,.987,.004);
          float edgeBar=.25*broad+.16*seam+.20*strip+.12*sweep;
          float ar=.058*indigo+.038*lip;
          float alpha=min(.73,.002+glow+.47*fresnel+ar+bevel*(.104+edgeBar));
          vec3 colour=coat*(.83+edgeBar)+glow;
          `+(n?`
            float lensR=radius-.022;
            float foot=oval((xyz.xy-vec2(.702*lensR,0.))/lensR);
            float contact=softStrip(foot,.939,1.022,.030)*smoothstep(.1,.48,eyeLocal.z);
            colour*=1.-.83*contact;
            alpha=min(.79,alpha+.195*contact);
          `:"")+`
          gl_FragColor=vec4(colour,alpha);
        `)+`
        #include <colorspace_fragment>
      }`});return s.onBeforeCompile=r=>{r.uniforms.wearTex.value=cp()},s}function pp(i,t,e){let n=new ge,r=ip(t,t,2,[[0,.0137],[.25,.0135],[.52,.0128],[.75,.0118],[.91,.0109],[.97,.01045],[.984,.01025],[.991,.0095],[.997,.007],[1,.0031],[1,-.0069],[.998,-.0101],[.992,-.0129],[.982,-.0135],[.92,-.0135],[0,-.0135]],136),o=new pe(r,sp(e,t,!1,i!==1));if(o.name="Zafiro",o.position.z=.253,o.renderOrder=6,n.add(o),i!==1){let a=t-.022,l=[[0,.0578],[.13,.05715],[.26,.055],[.39,.0515],[.52,.0464],[.64,.0401],[.75,.0329],[.84,.0256],[.913,.0187],[.963,.0124],[.991,.0077],[1,.0046],[.997,.0025],[.984,65e-5],[.948,-32e-5],[.82,-42e-5],[0,-42e-5]],c=ip(fp*a,dp*a,vc,l,56,-.0062),h=new pe(c,sp(e,a,!0,!0));h.name="Lupa de fecha",h.position.set(.702*a,0,.2651),h.renderOrder=8,n.add(h)}return n}var li=Math.PI*2,{sin:bc,cos:_u}=Math,zr=(i,t,e=1)=>new fn({color:i,roughness:t,metalness:e}),oy=i=>new ei({color:i,toneMapped:!1}),Mc={steel:zr(12698824,.21,.977),polish:zr(15264236,.112,.99),dark:zr(4540494,.24,.92),brush:zr(9672603,.315,.96)},{steel:Yn,polish:be,dark:qn,brush:xu}=Mc,jo=zr(1513498,.27,.62),ay=oy(15987423);function mp(i,t,e=i){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i),gp(n)}function gp(i){let t=new Eo(i);return t.colorSpace=nn,t.anisotropy=4,new ei({map:t,toneMapped:!1})}function ly(i,t,e){let n=e*.5,s=n-2,r=t===0;i.translate(n,n),i.scale(s/500,s/500);let o=i.createLinearGradient(-480,410,340,-490);(r?["#073125","#126145","#0b3927","#154f37","#258158"]:["#050609","#19191b","#050605","#151519","#28292b"]).forEach((d,g)=>o.addColorStop(g/4,d)),i.fillStyle=o,i.fillRect(-520,-520,1040,1040);let l=r?382:396,c=i.createRadialGradient(0,0,l,0,0,500);for(let[d,g]of[[0,.68],[.025,.28],[.105,.03],[.39,0],[.865,0],[.968,.18],[1,.61]])c.addColorStop(d,"rgba(1,3,5,"+g+")");i.fillStyle=c,i.fillRect(-510,-510,1020,1020);let h=i.createLinearGradient(-310,-490,390,485);["#d2d4d5","#ffffff","#a8aaa9","#fff","#c4c8cb"].forEach((d,g)=>h.addColorStop(g/4,d)),i.fillStyle=i.strokeStyle=h,i.textAlign="center",i.textBaseline="middle",i.shadowColor="#000a",i.shadowBlur=3,i.shadowOffsetY=1.8;function u(d,g){i.save(),i.rotate(d),g(),i.restore()}function f(d,g,_){i.beginPath(),i.arc(d,g,_,0,li),i.fill()}if(r)for(let d=0;d<60;d++)u(li*d/60,()=>{d===0?(i.beginPath(),i.moveTo(-37,-477),i.lineTo(37,-477),i.lineTo(0,-407),i.fill(),i.fillStyle="#282b2c",f(0,-451,19),i.fillStyle="#f6f4df",f(0,-451,14)):d%10===0?(i.font="bold 68px Arial",i.fillText(d+"",0,-442)):d%5===0?i.fillRect(-10,-477,20,65):d<=15&&i.fillRect(-4,-479,8,29)});else{let d=[60,65,70,75,80,85,90,100,110,120,130,140,150,160,180,200,240,300,400];[..."UNITS PER HOUR"].forEach((_,m)=>u(.45+(m-6.5)*.0308,()=>{i.font="bold 20px Arial",i.fillText(_,0,-454)}));for(let _=0;_<d.length;_++){let m=d[_],p=li*60/m;u(p,()=>{i.font="bold 39px Arial",i.fillText(String(m),0,-453),i.beginPath(),i.moveTo(-7,-430),i.lineTo(7,-430),i.lineTo(0,-414),i.fill()});let x=d[_+1]||460;for(let M=m+(x-m)/5;M<x-.1;M+=(x-m)/5)u(li*60/M,()=>f(0,-426,3))}i.lineWidth=1.6,i.beginPath(),i.arc(0,0,403,0,li),i.stroke()}}function yc(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.material.transparent||e.material.map)continue;e.updateMatrix();let n=e.geometry;n.deleteAttribute("uv"),n.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t){if(n.some(r=>r.index))for(let r of n){if(r.index)continue;let o=r.attributes.position.count,a=o<65536?new Uint16Array(o):new Uint32Array(o);for(let l=0;l<o;l++)a[l]=l;r.setIndex(new _e(a,1))}let s=Ki(n);i.add(new pe(s,e));for(let r of n)r.dispose()}}function cy(i,t){let e=i===0,n=i===2,s=(m,p)=>{let x=zr(m.color,p,m.metalness);return x.vertexColors=!0,x},r=s(be,.139),o=s(e?Yn:be,e?.273:.167),a=s(be,.09),l=s(xu,.29),c=new Map([r,o,a,l].map(m=>[m,{v:[],n:[],occ:[]}])),h=m=>Math.min(1,Math.max(0,m)),u=$i.smoothstep,f=[0,.095,.18,.245,.306,.37,.435,.5,.56,.61,.652,.68,.706,.728,.756,.786,.819,.85,.878,.91,.954,1.005,1.056,1.103,1.13,1.143,1.153,1.159,1.161];function d(m){let p=Math.abs(m),x=h((p-.245)/.916),M=h((p-.4)/.76),v=p<.245?Math.sqrt(.984**2-p*p):.953-.235*x-.197*x*x+.119*x*x*x-(e?0:n?.028:.018)*Math.sin(x*2.33),T=p<=1.143?0:.018-Math.sqrt(Math.max(0,.018**2-(p-1.143)**2)),S=v-T,A=Math.max(.501,Math.sqrt(Math.max(0,.86**2-p*p)))+T*.62,R=.097-.031*M*M-.046*M*M*M-T*.85,y=-.181-.036*M*M-.035*M*M*M+T,b=.029-.012*M,E=(e?.017:.012)*(1-.26*M),D=S-A-E,F=Math.asin(h((p-1.143)/.018)),H=[];function z(q,j,U,B,I,N=1){let X=h((q-A)/(S-A)),Q=(p>.92?u(p,.92,1.161):0)*(.013*X*X+.004*(1-X)**3),$=1-.61*(1-u(Math.hypot(q,m),.973,1.047))*u(j,.016,.098),st=1-.53*(1-u(q,.5,.525))*u(p,.79,1);H.push({p:[q,m-Math.sign(m)*Q,j],nx:U,nz:B,mat:I,ao:N*$*st,tip:F})}z(A,R-.026,-1,.03,a,.67),z(A+.002,R-.014,-.82,.61,a,.79),z(A+.008,R-.008,-.43,.9,a),z(A+.014,R-.006,-.135,1,o);for(let q of[.26,.51,.745,.92,1]){let j=q-.39;z(A+D*q,R-.002-.022*j*j,.044*j/D,1,q===1?a:o)}return z(S-E*.71,R-.012,.485,.875,a),z(S-E*.19,R-.018,.78,.67,a),z(S-8e-4,R-.022,.965,.27,r),z(S,R-.031,1,.038,r),z(S+.002,R-.069,1,.002,r),z(S+.001,y+.107,1,-.039,r),z(S-.004,y+.055,1,-.119,r),z(S-.008,y+.03,.937,-.35,r),z(S-b*.63,y+.012,.694,-.73,a),z(S-b,y+.004,.21,-.984,l),z(A+D*.5,y,.007,-1,l),z(A+.014,y+.003,-.23,-.976,l),z(A+.004,y+.011,-.82,-.58,l),z(A,y+.023,-1,-.06,r,.68),H}let g=f.slice(1).reverse().map(m=>-m).concat(f).map(d),_=g[0].length;for(let m=0;m<g.length;m++)for(let p=0;p<_;p++){let x=g[Math.max(0,m-1)][p].p,M=g[Math.min(g.length-1,m+1)][p].p,v=g[m][p],{nx:T,nz:S,tip:A}=v,R=-(T*(M[0]-x[0])+S*(M[2]-x[2]))/(M[1]-x[1]),y=new O(T,R,S).normalize();A>0&&y.lerp(new O(0,Math.sign(v.p[1]),0),Math.pow(bc(A),1.33)).normalize(),v.n=y}for(let m of[-1,1]){let p=function(x,M,v,T){let S=c.get(T);for(let A of m===1?[x,M,v]:[x,v,M]){let{p:R,n:y,ao:b}=A;S.v.push(m*R[0],R[1],R[2]),S.n.push(m*y.x,y.y,y.z),S.occ.push(b,b,b)}};for(let x=0;x<g.length-1;x++)for(let M=0;M<_;M++){let v=(M+1)%_,T=g[x][M],S=g[x][v],A=g[x+1][M],R=g[x+1][v];p(T,S,A,T.mat),p(A,S,R,T.mat)}for(let x of[g[0],g[g.length-1]]){let M={p:[(x[0].p[0]+x[12].p[0])/2,x[0].p[1],(x[0].p[2]+x[_-1].p[2])/2],n:x[0].n,ao:1};for(let v=0;v<_;v++){let T=x[v],S=x[(v+1)%_];T.p[1]>0?p(M,T,S,r):p(M,S,T,r)}}}for(let[m,p]of c){let x=new ee;for(let[M,v]of[["position",p.v],["normal",p.n],["color",p.occ]])x.setAttribute(M,new kt(v,3));t(x,m)}}function gu(i,t,e,n=!1){let s=[],r=[],o=([l,c,h,u],[f,d],g)=>{let _=li*(g+f)/t;return[(l+d*h)*_u(_),(l+d*h)*bc(_),c+d*u]};for(let l=0;l<t;l++){let c=i.map(u=>e.map(f=>o(u,f,l))),h=[];if(n)for(let u=1;u<c.length;u++){h[u]=[];for(let f=1;f<e.length;f++){let d=new O(...c[u-1][f-1]),g=new O(...c[u-1][f]).sub(d),_=new O(...c[u][f-1]).sub(d);h[u][f]=g.cross(_).normalize()}}for(let u=1;u<c.length;u++)for(let f=1;f<e.length;f++){let d=c[u-1][f-1],g=c[u-1][f],_=c[u][f-1],m=c[u][f];if(s.push(...d,...g,..._,...g,...m,..._),n){let p=h[u][f],x=p.clone().lerp(h[u-1]?.[f]||p,u===2?.25:.5).normalize().toArray(),M=p.clone().lerp(h[u+1]?.[f]||p,u===1?.75:.5).normalize().toArray();r.push(...x,...x,...M,...x,...M,...M)}}}let a=new ee;return a.setAttribute("position",new kt(s,3)),n?a.setAttribute("normal",new kt(r,3)):a.computeVertexNormals(),a}function vu(i){let t=yu(i),e=t.next();for(;!e.done;)e=t.next();return e.value}function*yu(i){let e=typeof matchMedia=="function"&&matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches?1024:1536,n=new ge,s=new ge,r=new ge,o=new ge,a=new ge,l=new ge,c=yield*Yd(i,Mc);n.add(s,r,o,a,l,c),yield;let h=s,u=i===2,f=i===1,d=u?.805:f?.751:.724;function g(U,B,I=0,N=0,X=0,Q=h){let $=new pe(U,B);return $.position.set(I,N,X),Q.add($),$}function _(U,B,I,N,X,Q,$,st,k){return g(new Fr(N,X,Q,1,$),st,U,B,I,k)}function m(U,B,I,N,X=0){return g(new Es(X,U,U>.4?160:36),I,0,0,B,N)}function p(U,B,I=128){let N=new qi(U.map(([X,Q])=>new ft(X,Q)),I);return N.rotateX(Math.PI/2),g(N,B)}function x(U,B,I,N){return g(new Sr(U,B,B<.006?5:8,B<.006?112:144),N,0,0,I)}function M(U,B,I,N,X,Q,$=0){let st=[];for(let V=0;V<X;V++){let J=V*li/X,ht=(V+1)*li/X,at=(J+ht)*.5,vt=(pt,ut,_t)=>[pt*_u(ut),pt*bc(ut),_t],Nt=vt(U,J,I),L=vt(U,ht,I),lt=vt(B,J,N),it=vt(B,ht,N),rt=vt(U+$,at,I+.008),K=vt(B+$,at,N+.015);st.push(...Nt,...rt,...K,...Nt,...K,...lt,...rt,...L,...it,...rt,...it,...K)}let k=new ee;k.setAttribute("position",new kt(st,3)),k.computeVertexNormals(),g(k,Q)}p([[.779,-.22],[.822,-.218],[.862,-.212],[.918,-.195],[.945,-.175],[.957,-.145],[.966,-.104],[.967,.047],[.961,.082],[.946,.094],[.904,.095],[.871,.092],[.836,.087],[.803,.079],[.79,.052],[.752,.04],[.752,-.196],[.779,-.22]],Yn),p([[.862,.089],[.927,.085],[.956,.086],[.975,.092],[.978,.095],[.975,.099],[.921,.101],[.862,.089]],qn),cy(i,g),yield,x(.852,.007,.088,qn),x(.811,.006,.079,be),x(.755,.01,.038,qn),x(.781,.016,-.218,jo),x(.969,.0048,.098,jo);for(let U=0;U<4;U++)x(.752,.004,-.199+.01*U,xu);for(let U=0;U<4;U++){let B=(U+.5)*li/4,I=.864*bc(B),N=.864*_u(B);g(new kn(.041,.041,.008,24).rotateX(Math.PI/2),qn,I,N,.093),g(new kn(.035,.035,.008,24).rotateX(Math.PI/2),Yn,I,N,.097),_(I,N,.101,.057,.008,.002,.001,qn).rotation.z=B}h=l,p([[0,-.326],[.54,-.326],[.6,-.323],[.66,-.3],[.69,-.271],[.749,-.267],[.789,-.231],[.786,-.22],[.745,-.21],[.738,-.174],[.714,-.17],[.708,-.244],[.62,-.279],[0,-.279]],xu),x(.66,.012,-.295,be),x(.783,.012,-.228,be),x(.708,.006,-.197,qn),x(.62,.006,-.275,Yn),M(.753,.781,-.271,-.237,114,be,.014);for(let U=0;U<5;U++)x(.74,.004,-.215+U*.009,be);h=r,yield;let v=u?.981:f?.997:.989;if(p([[d,.101],[.913,.1],[.959,.1],[v-.012,.104],[v-.002,.112],[v,.127],[v,.154],[v-.003,.169],[v-.012,.177],[d+.013,.215],[d,.194],[d,.101]],be),x(v-.012,.0038,.106,jo),!f&&!u&&(g(gu([[.984,.109,.009,-.002],[.986,.117,.019,-.002],[.986,.159,.019,.001],[.982,.17,.018,.002],[.974,.178,.009,.003]],120,[[0,0],[.17,.19],[.365,.96],[.635,.96],[.83,.19],[1,0]]),Yn),x(.983,.0038,.174,be),yield),u)g(gu([[.968,.142,.011,0],[.979,.161,.013,.006],[.979,.174,.01,.014],[.956,.185,.004,.014],[.87,.212,.002,.013],[.827,.229,0,.0105],[.817,.234,0,.003]],84,[[0,0],[.052,.041],[.452,.965],[.5,1],[.548,.965],[.948,.041],[1,0]],!0),be),x(.822,.0065,.235,be),x(.815,.0025,.239,qn);else{let U=mu(mp(e,(N,X)=>ly(N,i,X)),i,!0),B=new Es(d+.018,.97,160,5),I=B.attributes.position;for(let N=0;N<I.count;N++){let X=Math.hypot(I.getX(N),I.getY(N)),Q=(.97-X)/(.952-d);I.setZ(N,.189+(.97-X)*.21+.0034*Math.sin(Q*Math.PI))}B.computeVertexNormals(),g(B,U),x(.969,.0025,.189,jo),x(.979,.0101,.187,be),x(d+.019,.0029,.235,qn),f||(g(new Sr(.036,.009,9,32),be,0,.875,.216),g(new Hn(.032,16,10),ay,0,.875,.216).scale.z=.57)}yield,p([[d+.016,.237],[d,.234],[d-.012,.223],[d-.024,.164],[d-.024,.104]],Yn),x(d+.015,.008,.235,be),x(d-.026,.006,.169,qn);let T=60,S=T*3,A=64,R=new Es(d-.016,d+.004,S,1,Math.PI/2-Math.PI/T),y=R.attributes.uv;for(let U=0;U<=S;U++)y.setXY(U,1-U/S,0),y.setXY(U+S+1,1-U/S,1);let b=mp(T*A,(U,B)=>{U.fillStyle="#aaaeb0",U.fillRect(0,0,B,16),U.fillStyle="#4c5155",U.textAlign="center",U.textBaseline="middle",U.font="bold 11px Arial";for(let I=0;I<T;I++)U.fillText(I===30?"SWISS":"ROLEX",(I+.5)*A,8,45)},16);g(R,b,0,0,.236,r),h=o,p([[0,.123],[d-.021,.123],[d-.019,.158],[d-.022,.167],[0,.167]],qn),x(d-.026,.004,.159,be),yield;let E=document.createElement("canvas");E.width=E.height=e,yield*Hd(E.getContext("2d"),i,e);let D=mu(gp(E),i,!1);m(d-.022,.168,D),yield;let F=ep(i,d-.022,Mc);F.position.z=.168,o.add(F);let H=pp(i,d,D.map);n.add(H),yield,h=s;function z(U,B,I,N){let X=U!==0,Q=-.018,$=(J,ht)=>g(J.rotateY(Math.PI/2),ht,I,U,Q);function st(J,ht){let at=J.map(([vt,Nt])=>new ft(B*vt,N*Nt));$(new qi(at,48).rotateX(Math.PI/2),ht)}st([[.55,-.95],[.61,-.95],[.63,-.38],[.8,-.37],[.82,.18],[.6,.22]],qn),st([[.65,-.61],[.87,-.59],[.91,-.55],[.91,-.52],[.78,-.49]],be),st([[.67,-.48],[.83,-.48],[.91,-.44],[.938,-.37],[.938,X?.13:.36],[.912,X?.19:.438],[.77,X?.218:.49],[.7,X?.222:.52]],Yn);let k=X?.135:.356,V=gu([[B*.888,-N*.443,B*.033,0],[B*.928,-N*.373,B*.085,0],[B*.928,N*k,B*.085,0],[B*.904,N*(k+.064),B*.018,0]],X?30:36,[[0,0],[.32,.94],[.42,1],[.58,1],[.68,.94],[1,0]]);if($(V,be),X)st([[.6,.132],[.82,.16],[.82,.292],[.64,.32]],jo),st([[.72,.245],[.86,.266],[.916,.318],[.925,.46],[.908,.515],[.86,.56],[.77,.581],[.42,.603],[0,.61]],be);else{st([[.84,.391],[.932,.43],[.94,.462],[.904,.514],[.812,.562],[.694,.581],[.49,.591],[.23,.598],[0,.6]],be);let J=B*.0098,ht=[[-28,-30],[-45,24],[-22,-9],[-24,38],[-10,-6],[0,44],[10,-6],[24,38],[22,-9],[45,24],[28,-30]],at=new yn(ht.map(([L,lt])=>new ft(L*J,lt*J)));at.bezierCurveTo(24*J,-43*J,-24*J,-43*J,-28*J,-30*J);let vt=new Vn;vt.absellipse(0,-29*J,21*J,6*J,0,li,!1,0),at.holes.push(vt);let Nt=new ni(at,{depth:.004,bevelEnabled:!0,bevelThickness:.0016,bevelSize:.001,bevelSegments:1,curveSegments:8});$(Nt.translate(0,.005,.59*N),Yn);for(let L=1;L<10;L+=2){let[lt,it]=ht[L];$(new Hn(J*5.2,10,6).scale(1,1,.71).translate(lt*J,it*J+.005,N*.596),Yn)}if(u)$(new Ro(.005,.034,3,7).rotateZ(Math.PI/2).translate(0,-.065,.593*N),Yn);else for(let L=-1;L<=1;L++)$(new Hn(.006,8,5).translate(L*.022,-.066,.594*N),Yn)}}if(z(0,u?.128:.143,1.061,.164),f&&(z(.365,.112,.992,.186),z(-.365,.112,.992,.186)),!u)for(let U of[-1,1]){let B=new yn;B.moveTo(.876,U*.16),B.lineTo(1.042,U*.155),B.bezierCurveTo(1.075,U*.153,1.093,U*.162,1.093,U*.184),B.bezierCurveTo(1.094,U*.228,1.027,U*.217,.973,U*.252),B.quadraticCurveTo(.946,U*.268,.914,U*.319),B.lineTo(.876,U*.16);let I=new ni(B,{depth:.18,steps:1,bevelEnabled:!0,bevelThickness:.017,bevelSize:.008,bevelSegments:3,curveSegments:6}),N=I.attributes.position;for(let X=0;X<N.count;X++){let Q=$i.smoothstep(N.getX(X),.952,1.123);N.setZ(X,(N.getZ(X)-.09)*(1-.51*Q)-.021)}I.computeVertexNormals(),g(I,be)}yield;let{hands:q,hub:j}=jd(i,d,Mc);return a.add(...q,j),yield,yc(s),yc(r),yc(o),yc(l),up(n),{group:n,hands:q,body:s,rim:r,dial:o,needles:a,cover:H,face:d,band:c,back:l,model:i}}var{sin:kr,cos:Vr,PI:_p,min:hy,max:uy,exp:fy}=Math,dy=2*_p,xp=typeof matchMedia=="function"&&matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches,Zn=(i,t,e)=>{let n=uy(0,hy(1,(i-t)/(e-t)));return n*n*(3-2*n)},we=(i,t,e,n)=>Zn(i,t-n,t)*(1-Zn(i,e,e+n));function py(i){let t=xp?512:1024,e=t/2,n=new Float32Array(t*e*4),s=new Float64Array(t),r=new Float64Array(t);for(let h=0;h<t;h++){let u=((h+.5)/t-.5)*dy;s[h]=Vr(u),r[h]=kr(u)}let o=0;for(let h=0;h<e;h++){let u=((h+.5)/e-.5)*_p,f=kr(u),d=Vr(u),g=we(f,-.73,.79,.094),_=.32+1.2*Zn(f,-.41,.66),m=.012+.037*Zn(f,.4,.97),p=(f-.336)**2;for(let x=0;x<t;x++){let M=d*s[x],v=d*r[x],T=M+.18*f-.048*v,S=f-.087*M+.176*v,A=f+M*.25,R=.018+.022*(f+1),y=R,b=R*1.06,E=we(A,.5,.79,.105)*(.69+.51*v+.195*f);E+=we(A,.825,.93,.024)*(3.1+2.2*v),E+=we(f-.26*M,.57,.94,.09)*we(v,-.98,.06,.14)*1.33,E*=1-.91*we(T,-.495,-.421,.027),R+=E*.962,y+=E,b+=E*1.065;let D=we(T,.39,.728,.026)*g*(.75+2.14*Zn(T,.395,.66));D+=we(T,.755,.776,.012)*g*4.45,D+=we(T,-.878,-.802,.03)*3.25,D+=we(T,-.75,-.555,.07)*(.39+1.3*Zn(-T,.554,.71)),D+=we(M-.125*f,-.39,-.143,.019)*Zn(v,.55,.77)*_,R+=D,y+=D*1.005,b+=D*1.018;let F=we(S,-.65,-.325,.09)*(.705+.43*Zn(v,-.8,.2))+we(S,-.708,-.676,.011)*4.76+we(S,-.125,-.078,.018)*we(M,-.83,.22,.16)*.81;R+=F*1.039,y+=F*.998,b+=F*.946;let H=(1-.957*we(M+.14*f,.19,.337,.035))*(1-.971*we(T,-.565,-.422,.028))*(1-.963*we(f+.093*M,-.36,-.194,.036)*Zn(v,.05,.45)),z=m+.068*we(f-.11*M,-.625,-.39,.09),q=5.34*fy(-440*((M+.615)**2+p))*Zn(v,.16,.56)+3.76*we(T,.621,.637,.007)*Zn(v,.18,.68);n[o++]=(R*H+z+q)*.95,n[o++]=(y*H+z+q)*.954,n[o++]=(b*H+z+q)*.956,n[o++]=1}}let a=new Ss(n,t,e,qe,bn);a.mapping=Tr,a.needsUpdate=!0;let l=new Dr(i),c=l.fromEquirectangular(a).texture;return l.dispose(),a.dispose(),c}function vp(i,t){i.environment=py(t);let e=new wr(16775925,1.04),n=new wr(12117247,1.28),s=new zo(15988479,6906467,.245);i.add(s,e,n),e.castShadow=!0,e.shadow.mapSize.setScalar(xp?512:1024),Object.assign(e.shadow.camera,{left:-2.88,right:2.88,top:2.88,bottom:-2.88,near:1,far:24}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-17e-5,e.shadow.normalBias=.0027,t.shadowMap.enabled=!0,t.shadowMap.type=yl,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let r=new Zt,o=new Zt(15332351);return function(l,c,h,u,f,d,g,_){r.setRGB(_[0]/255,_[1]/255,_[2]/255),n.color.copy(o).lerp(r,.46),n.position.set(Vr(c)*8,kr(c)*8,-2.44+1.24*g),n.intensity=.67+.98*g,e.position.set(-6+1.58*kr(l*.62)+1.9*f,8+.72*Vr(l*.53)-1.6*d,10),e.intensity=.953+.135*g,i.environmentRotation.set(.078*kr(l*.43)+.077*d,.242*kr(.73*l)+.153*Vr(.335*l)+.615*u*h+.185*f,-.065*Vr(l*.515)-.057*f+.086*u*h)}}var my=`
  varying vec2 st;
  void main(){
    st=position.xy*.5+.5;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,yp=`
  uniform sampler2D product;
  uniform sampler2D outgoing;
  uniform vec2 shift;
  uniform vec4 sweep;
  vec4 sampleProduct(vec2 uv){
    vec4 nextPixel=texture2D(product,uv);
    if(sweep.w>=1.)return nextPixel;
    vec4 prior=texture2D(outgoing,uv-shift);
    float d=sweep.z-dot(uv-.5,sweep.xy);
    float blend=smoothstep(-.235,.235,d);
    vec4 color=mix(prior,nextPixel,blend);
    float returnLight=.105*exp2(-d*d*105.)+.054*exp2(-d*d*13.);
    color.rgb+=vec3(.93,.97,1.)*returnLight*max(vec3(0.),vec3(color.a)-color.rgb);
    return color;
  }
`,gy=`
  varying vec2 st;
  ${yp}
  uniform vec2 pitch;
  vec4 measure(vec2 uv) {
    vec4 c=sampleProduct(uv);
    float l=dot(c.rgb,vec3(.26,.63,.11));
    // Separate point-like returns from broad highlights on a white dial.
    float peak=smoothstep(.79,.998,l);
    return vec4(c.a,peak*peak,l,c.a-l);
  }
  void main(){
    vec2 o=pitch*1.02;
    gl_FragColor=.25*(measure(st+o)+measure(st-o)+measure(st+vec2(o.x,-o.y))+measure(st+vec2(-o.x,o.y)));
  }
`,_y=`
  varying vec2 st;
  ${yp}
  uniform sampler2D levels;
  uniform vec2 pitch;
  uniform vec3 spectral;
  uniform vec2 pupil;
  uniform vec2 tilt;
  uniform vec2 anchor;
  uniform vec2 action;
  uniform vec4 path;
  uniform vec2 size;
  uniform float printGrain;

  const float tau=6.28318530718;
  const vec3 pearl=vec3(.93,.974,1.);
  float sat(float x){return clamp(x,0.,1.);}
  float radial(float x,float radius){x/=radius;return exp2(-x*x);}
  float line(float x,float w,float pixel){
    return (1.-smoothstep(max(0.,w-.68*pixel),w+.68*pixel,abs(x)))*min(1.,w/pixel*1.62);
  }
  // Neutral negative grain, in display pixels. Keep the pattern fixed between
  // frames so the static areas never shimmer when the watch is at rest.
  uniform vec2 sensorPitch;
  float grainAt(vec2 p){
    vec3 q=fract(vec3(p.x,p.y,p.x)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z)-.5;
  }
  float silver(vec2 xy){
    vec2 p=xy*sensorPitch;
    float fine=grainAt(floor(p*1.17));
    float dust=grainAt(floor(p*.754+17.932));
    float cluster=grainAt(floor(p*.463+43.12));
    return fine+.64*dust+.29*cluster;
  }
  mat2 rot(float r){float c=cos(r),s=sin(r);return mat2(c,s,-s,c);}
  vec2 unitAngle(float angle){return vec2(cos(angle),sin(angle));}
  float spec(float x,float n){return pow(max(x,0.),n);}
  // Collimated light grazing a set of lathe-cut arcs. Width and pitch vary
  // across the arcs, gently opening up on the far side as the watch turns.
  vec3 caustic(vec2 v,float phase,float direction,float time,float px,vec3 ice,float impulse){
    float r=length(v);
    if(r>1.15||r<.265)return vec3(0.);
    vec2 n=v/max(r,.0001);
    float facing=dot(n,unitAngle(phase));
    float trailing=dot(n,unitAngle(phase+direction*.74));
    float turn=dot(n,unitAngle(time*.38+direction*.6));
    float kink=dot(n,unitAngle(time*.67-1.47));
    float d=r-(.694+.056*turn+.029*turn*kink+.05*impulse);
    float band=.026+.066*(.5-.5*trailing)+.041*impulse;
    float light=spec(facing,9.)+.53*spec(-facing,10.);
    float trail=spec(trailing,2.6)+.44*spec(-trailing,5.);
    float blade=line(d,.0014,px)*(.08+.23*trail+.51*light);
    float returnLine=line(d+band*.42,.00086,px)*(.035+.14*trail+.21*light);
    float edge=radial(d,.013)*(.045*trail+.14*light);
    float fan=radial(d-band*.26,band*.51)*(.027*trail+.083*light);
    float x=d/band;
    float filaments=0.;
    if(abs(x)<1.6){
      for(int i=1;i<=8;i++){
        float u=float(i)/8.;
        float bend=u*u*(.7+.32*turn)+u*.14;
        float fall=(1.-u)*(.4+.6*cos(3.25*u+time*.12));
        filaments+=line(d-bend*band,.00095,px)*(.066+.045*fall)*(1.-u*.83);
      }
      filaments*=trail+.75*light;
    }
    float hot=spec(facing,68.)+.72*spec(-facing,103.);
    float tight=radial(d,.0053)*hot*.52;
    float flare=radial(d,.058)*hot*.088;
    return mix(spectral,ice,.24)*(fan+edge+filaments+flare)+ice*(blade+returnLine+tight)+pearl*(.62*tight);
  }

  // Small, alternating polished facets evoke a fluted bezel. The changing
  // illumination crosses the markings, the markings themselves turn slowly.
  vec3 milledScale(vec2 p,float t,float target,float px,vec3 metal,float impulse){
    float r=length(p);
    if(r<.715||r>.995)return vec3(0.);
    vec2 n=p/r;
    float a=atan(p.y,p.x);
    float index=(a+t)/tau;
    float k=fract(index*120.+.5)-.5;
    float major=1.-smoothstep(.01,.08,abs(fract(index*12.+.5)-.5));
    float minor=1.-smoothstep(.01,.19,abs(fract(index*60.+.5)-.5));
    float distance=r-.854;
    float reach=.008+.012*minor+.022*major;
    float stripe=line(k*.0447,.00118+.0005*major,px);
    float ring=smoothstep(-reach-px,-reach+px,distance)*(1.-smoothstep(.002,.002+px,distance));
    float f=dot(n,unitAngle(target));
    float sweep=spec(f,17.)+.79*spec(-f,33.);
    float farEdge=spec(dot(n,unitAngle(target+1.6)),6.);
    float brushed=radial(distance+.011,.015)*(.018+.033*sweep);
    float li=stripe*ring*(.105+.068*minor+.09*major+.425*sweep+.13*farEdge);
    float outer=line(distance-.013,.00076,px)*(.055+.25*sweep);
    float accent=line(distance-.018,.00112,px)*(.37*spec(f,11.)+.24*spec(-f,14.));
    return metal*(li+brushed+outer+accent)*(.8+.26*impulse);
  }

  vec4 sharpSample(vec2 uv){return sampleProduct(uv);}
  // Soft rolloff beyond the focus plane. Labels and the crystal stay sharp.
  vec4 focus(vec4 mainSample,float radius){
    if(radius<.16||mainSample.a<.23)return mainSample;
    vec2 d=radius*pitch;
    vec2 u=d*vec2(.866,.5),v=d*vec2(-.866,.5),w=d*vec2(0.,1.);
    vec4 softened=(mainSample*2.+sharpSample(st+u)+sharpSample(st-u)+sharpSample(st+v)+sharpSample(st-v)+sharpSample(st+w)+sharpSample(st-w))*.125;
    return mix(mainSample,softened,smoothstep(.16,.97,radius));
  }
  void main(){
    float Tm=action.x, motion=action.y;
    float phase=path.x;
    float px=2./min(size.x,size.y);
    vec2 uv=(st-.5)*size*px;
    vec2 axis=unitAngle(phase);
    vec2 n=uv/max(length(uv),.0001);
    float energy=dot(n,axis);
    vec3 ice=mix(spectral,pearl,.51);
    vec3 metal=mix(spectral,pearl,.79);
    float power=path.y;
    // Roll off the entire halo radially, then feather each edge independently.
    // Straight viewport edges must never become part of a reflection.
    vec2 inset=min(st,1.-st);
    float edge=(1.-smoothstep(.79,1.13,length(uv)))
      *smoothstep(.005,.15,inset.x)*smoothstep(.005,.105,inset.y);
    float spin=path.z;
    float spread=path.w;
    vec2 center=(anchor*.19+pupil*.092);
    vec2 v=uv-center;
    // The scales behind the dial and the inner caustics have separate axes.
    vec2 dial=rot(-.27-.13*tilt.y)*v;
    dial.x*=1.035-.075*tilt.x;
    dial.y*=1.012+.048*tilt.y;
    dial*=1.-.057*spread;
    vec2 plate=rot(.39+tilt.x*.3)*(v-.069*pupil);
    plate.y*=1.13-.114*tilt.y+.043*sin(Tm*.59);
    plate.x*=.983+.061*tilt.x;
    float angular=phase+.57;
    vec3 orbit=caustic(plate,angular,1.,Tm,px,ice,spread);
    vec2 rear=rot(-.61-.28*tilt.y)*(v+.043*pupil);
    rear.x*=1.14+.064*cos(Tm*.55);rear.y*=.901+.056*tilt.x;
    orbit+=.52*caustic(rear,1.68-.68*spin,-1.,Tm+.96,px,metal,spread*.41);
    orbit+=milledScale(dial,.033*Tm+.135*tilt.x+.26*spread,phase,px,metal,spread);
    vec3 back=orbit*(1.14+.46*power+.51*spread);
    // A tightly spaced reflection opens and contracts as the case rolls.
    // It is intentionally limited to two grazing arcs rather than a disc.
    float rr=length(plate);
    float sweepDot=dot(n,unitAngle(phase+.18));
    float brushedArc=spec(sweepDot,4.5)+.69*spec(-sweepDot,6.);
    float reed=.575+.038*sin(Tm*.81)+.038*dot(n,pupil)+.14*spread;
    float sheen=radial(rr-reed,.062+.027*motion)*brushedArc;
    float whiteHot=radial(rr-reed,.019)*spec(sweepDot,22.);
    float groove=.5+.5*cos((rr-reed)*min(506.,3.1/px)+3.1*dot(n,axis)-phase*4.);
    float foil=(.031+.095*groove)*sheen+.16*whiteHot;
    back+=mix(spectral,ice,.246)*foil*(1.+motion*.92);

    // Derive reflections from the silhouette of the active watch.
    float base=max(0.,log2(min(size.x,size.y)/520.));
    vec2 offset=axis*(.013+.011*power)*min(size.x,size.y)*pitch;
    vec4 lo=textureLod(levels,st,base+.65);
    vec4 mid=textureLod(levels,st-offset*.46,base+1.9);
    vec4 wide=textureLod(levels,st-offset,base+3.1);
    vec4 raw=sharpSample(st);
    float radialDepth=length(uv-anchor);
    float blur=smoothstep(.55,.995,radialDepth)*min(1.53,.00165*min(size.x,size.y));
    vec4 body=focus(raw,blur);
    float rim=(.38+spec(energy,3.)+.49*spec(-energy,5.))*(.73+.57*power);
    float spill=(.45*lo.r+.309*mid.r+.173*wide.r)*rim;
    back+=(spectral*.88+metal*.12)*spill;
    back+=ice*lo.g*.129+metal*mid.g*.081;
    float spot=radial(length(uv-.49*axis-center),.41)+.44*radial(length(uv+.51*axis),.36);
    back+=spectral*(.042+.031*power)*spot;
    back+=metal*.019*radial(length(uv-center),.78);
    back*=edge;

    // Crystal highlight bloom follows bright pixels only. The small cool
    // edge bounce is strongest on the side facing the passing strip light.
    float rimDist=sat(1.-lo.r);
    float response=.035+.14*rim;
    vec3 rgb=body.rgb;
    float grey=dot(rgb,vec3(.254,.65,.096));
    rgb=mix(rgb,rgb*vec3(.983,.993,1.019),.62);
    rgb+=body.a*response*rimDist*ice*(1.-.68*grey);
    rgb+=metal*body.a*max(0.,lo.g-.76*mid.g)*.091;
    float opacity=clamp(body.a,0.,1.);
    vec3 surface=rgb;
    if(opacity>.001){
      vec3 c=clamp(surface/opacity,vec3(0.),vec3(1.));
      float l=sat(dot(c,vec3(.2126,.7152,.0722)));
      // A thin neutral veil, less dense in deep blacks and on glints.
      // Keep colored bezels and dial printing intact.
      float halftone=4.*l*(1.-l);
      float veil=.030+.043*halftone;
      c=mix(c,vec3(.471,.473,.476),veil);
      c+=.09*(c-.50)*halftone;
      c+=vec3(1.,.955,.88)*(.045*lo.g+.023*mid.g)*(1.-l);
      float grain=silver(gl_FragCoord.xy)*printGrain*(.50+.50*halftone);
      surface=clamp(c+grain,vec3(0.),vec3(1.))*opacity;
    }
    // Premultiplied output over the site's charcoal gradient.
    float air=clamp(max(max(back.r,back.g),back.b)*1.15,0.,1.);
    gl_FragColor=vec4(surface+max(back,vec3(0.))*(1.-opacity),opacity+(1.-opacity)*air);
  }
`;function Mp(i){let t=new Si,e=new bi,n={product:{value:null},outgoing:{value:null},levels:{value:null},pitch:{value:new ft},shift:{value:new ft},sweep:{value:new de(0,0,0,1)},spectral:{value:new O},pupil:{value:new ft},tilt:{value:new ft},anchor:{value:new ft},action:{value:new ft},path:{value:new de},size:{value:new ft},sensorPitch:{value:new ft(1,1)},printGrain:{value:.055}},s=new ee;s.setAttribute("position",new kt([-1,-1,0,3,-1,0,-1,3,0],3));let r=x=>new Ue({uniforms:n,vertexShader:my,fragmentShader:x,toneMapped:!1,depthTest:!1,depthWrite:!1,blending:Gn}),o=r(gy),a=r(_y),l=new pe(s,o);l.frustumCulled=!1,t.add(l);let c=null,h=null,u=null,f=new ft;function d(x,M){let v=new To(x,M);return v.magFilter=We,v.minFilter=We,v}let g=new vn(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:Mn}),_=new O;function m(x,M){x===n.size.value.x&&M===n.size.value.y||(c?.dispose(),h?.dispose(),h=null,u=null,c=d(x,M),g.setSize(Math.max(1,Math.ceil(x*.25)),Math.max(1,Math.ceil(M*.25))),n.product.value=c,n.levels.value=g.texture,n.size.value.set(x,M),n.pitch.value.set(1/x,1/M))}function p(x,M,v,T,S,A,R,y,b,E,D,F,H,z=1,q=1){let j=i.domElement.width,U=i.domElement.height;if(m(j,U),u!==null&&x.model!==u&&z<1){let N=h??d(j,U);h=c,c=N,f.copy(n.anchor.value)}u=x.model,n.product.value=c,n.outgoing.value=h??c,n.sensorPitch.value.set(i.domElement.clientWidth/j,i.domElement.clientHeight/U),i.copyFramebufferToTexture(c),_.set(0,0,.19).applyMatrix4(x.body.matrixWorld).project(M);let B=Math.min(j,U);n.anchor.value.set(_.x*j/B,_.y*U/B).clampScalar(-.71,.71);let I=n.anchor.value;n.shift.value.set((I.x-f.x)*B/(2*j),(I.y-f.y)*B/(2*U)),n.sweep.value.set(q*1.54*j/B,.88*U/B,2.04*z-1.02,h?z:1),n.action.value.set(v,H),n.pupil.value.set(b,E),n.tilt.value.set(Math.sin(F),Math.sin(D)),n.path.value.set(T,A,S,R),n.spectral.value.set(y[0]/255,y[1]/255,y[2]/255),l.material=o,i.setRenderTarget(g),i.render(t,e),l.material=a,i.setRenderTarget(null),i.render(t,e)}return{render:p}}var{min:sn,max:Le,ceil:Mu,floor:ci,abs:bu,sqrt:Hr}=Math,Ze=512,Su;function xy(){if(Su)return Su;let i=new Float32Array(Ze*Ze),t=(e,n,s)=>{let r=Le(0,sn(1,(s-e)/(n-e)));return r*r*(3-2*r)};for(let e=0;e<Ze;e++)for(let n=0;n<Ze;n++){let s=(n+.5-Ze/2)/(Ze/2-2),r=(e+.5-Ze/2)/(Ze/2-2),o=Hr(Le(0,1-s*s-r*r)),a=2*s*o,l=2*r*o,c=2*o*o-1,h=.05+.04*(1-c)+.022*l,u=l+.23*a-.045*c;h+=t(.38,.84,u)*(1-t(.92,.97,u))*(.95+.23*c+.15*a),u=.91*a+.28*l+.13*c,h+=t(.67,.698,u)*(1-t(.74,.92,u))*(.58+.31*c),h+=t(.645,.651,u)*(1-t(.658,.672,u))*.55,u=.27*a-l+.08*c,h+=t(.15,.75,u)*(1-t(.654,.721,u))*(.82+.26*c),h+=(.59+.46*c)*t(.842,.875,u)*(1-t(.886,.919,u)),u=-a-.11*l+.2*c,h+=t(.57,.91,u)*(1-t(.885,.964,u))*(.92-.14*l),h*=.22+.78*t(.014,.22,1+c),h+=.66*t(.004,.053,o)*(1-t(.065,.09,o)),h+=.43*t(.17,.205,o)*(1-t(.213,.236,o)),u=-a+.46*l,h+=t(-.36,.175,u)*(1-t(.16,.255,u))*.73*t(.55,.94,c),u=-a*.7-l*.69,h*=1-.87*t(.73,.89,u)*(1-t(.95,.992,u)),u=.78*a-.48*l+.18*c,h+=.72*t(-.42,-.385,u)*(1-t(-.36,-.314,u))*t(0,.7,c),i[e*Ze+n]=h>.79?.79+.54*(h-.79)/(h-.25):h}return Su=i}function bp(i){let t=i.getContext("2d",{alpha:!0});if(!t)throw Error("El visor necesita un lienzo 2D disponible.");let e=xy(),n=new WeakMap,s=new he,r=new he,o=new Yt,a=new Zt,l=new Zt,c=0,h=0,u=1,f,d,g,_=new Float32Array(0),m,p=new Float32Array(256),x=new Float32Array(256);for(let B=0;B<256;B++){let I=B/255,N=4*I*(1-I);p[B]=.5+.5*N,x[B]=B+(120-B)*(.03+.043*N)+.09*(B-127.5)*N}function M(B,I){let N=i.clientWidth/B,X=i.clientHeight/I;m=new Float32Array(B*I);let Q=($,st)=>{let k=Math.imul($,13007)^Math.imul(st,11939);return k=Math.imul(k^k>>>13,668265261),k^=k>>>15,(k>>>0)/4294967296-.5};for(let $=0;$<I;$++)for(let st=0;st<B;st++){let k=(st+.5)*N,V=($+.5)*X;m[$*B+st]=.055*255*(Q(ci(k*1.17),ci(V*1.17))+.64*Q(ci(k*.754+17.93),ci(V*.754+17.93))+.29*Q(ci(k*.463+43.12),ci(V*.463+43.12)))}}function v(){let B=f.data;for(let I=0,N=0;I<B.length;I+=4,N++){if(B[I+3]===0)continue;let X=B[I],Q=B[I+1],$=B[I+2],st=p[54*X+183*Q+19*$>>8]*m[N];B[I]=x[X]+st,B[I+1]=x[Q]+st,B[I+2]=x[$]+st}}let T,S,A,R;function y(B){let I=B?.image;if(!I?.getContext||!I.width||!I.height)return null;let N=n.get(B);if(N&&N.version===B.version&&N.image===I)return N;let X=I.getContext("2d");if(!X)return null;let{width:Q,height:$}=I,st={version:B.version,image:I,levels:[X.getImageData(0,0,Q,$)]};return n.set(B,st),st}function b(B,I){let N=Le(0,sn(7,ci(Math.log2(I)-.13))),X=B.levels;for(;X.length<=N;){let Q=X[X.length-1];if(Q.width<4||Q.height<4)break;let $=Q.width>>1,st=Q.height>>1,k=new Uint8ClampedArray($*st*4),V=Q.data,J=Q.width*4;for(let ht=0,at=0;ht<st;ht++)for(let vt=0;vt<$;vt++){let Nt=ht*J*2+vt*8;for(let L=Nt;L<Nt+4;L++)k[at++]=V[L]+V[L+4]+V[L+J]+V[L+J+4]+2>>2}X.push({width:$,height:st,data:k})}return X[sn(X.length-1,N)]}function E(B,I){let{position:N,normal:X,uv:Q,color:$}=B.attributes,st=N.count;_.length<st*8&&(_=new Float32Array(st*8));let k=_,V=s.elements,J=o.getNormalMatrix(s).elements;I?.matrixAutoUpdate&&I.updateMatrix();let ht=I?.matrix?.elements;for(let at=0,vt=0;at<st;at++,vt+=8){let Nt=N.getX(at),L=N.getY(at),lt=N.getZ(at);if(k[vt]=(V[0]*Nt+V[4]*L+V[8]*lt+V[12])*T+A,k[vt+1]=(V[1]*Nt+V[5]*L+V[9]*lt+V[13])*S+R,k[vt+2]=V[2]*Nt+V[6]*L+V[10]*lt+V[14],X){Nt=X.getX(at),L=X.getY(at),lt=X.getZ(at);let it=J[0]*Nt+J[3]*L+J[6]*lt,rt=J[1]*Nt+J[4]*L+J[7]*lt,K=J[2]*Nt+J[5]*L+J[8]*lt,pt=1/Hr(it*it+rt*rt+K*K||1);k[vt+3]=it*pt,k[vt+4]=rt*pt,k[vt+5]=K*pt}else k[vt+3]=k[vt+4]=0,k[vt+5]=1;if($&&!I&&(k[vt+6]=Hr($.getX(at))),Q&&I){Nt=Q.getX(at),L=Q.getY(at);let it=Nt,rt=L;ht&&(it=ht[0]*Nt+ht[3]*L+ht[6],rt=ht[1]*Nt+ht[4]*L+ht[7]),k[vt+6]=it,k[vt+7]=I.flipY===!1?rt:1-rt}}}function D(B,I,N,X,Q,$){if(!I||!I.visible)return;let st=B.attributes.uv?y(I.map):null;if(I.transparent&&!st)return;I.color?a.copy(I.color):a.setRGB(1,1,1),N.instanceColor&&(N.getColorAt(X,l),a.multiply(l)),a.convertLinearToSRGB();let k=a.r,V=a.g,J=a.b,ht=(I.metalness||0)>.45,at=!!B.attributes.color&&!!I.vertexColors,vt=sn(1,Le(0,I.roughness??.35)),Nt=1-.34*vt,L=.22+.78*Le(k,V,J),lt=I.isMeshBasicMaterial,it=Le(1,255*(I.alphaTest||0)),rt=s.determinant()<0,K=_,pt=B.index?.array,ut=g;for(let _t=Q;_t+2<$;_t+=3){let Vt=(pt?pt[_t]:_t)*8,zt=(pt?pt[_t+1]:_t+1)*8,P=(pt?pt[_t+2]:_t+2)*8,w=K[Vt],Z=K[Vt+1],nt=K[zt],dt=K[zt+1],ot=K[P],It=K[P+1],Mt=nt-w,Lt=dt-Z,Dt=ot-w,xt=It-Z,Et=Mt*xt-Dt*Lt,Gt=Et>0!==rt;if(bu(Et)<1e-7||(Gt?I.side===hn:I.side===Ne))continue;let Ft=Le(0,Mu(sn(Z,dt,It))),Tt=sn(h-1,ci(Le(Z,dt,It))),Wt=Le(0,Mu(sn(w,nt,ot))),W=sn(c-1,ci(Le(w,nt,ot)));if(Ft>Tt||Wt>W)continue;let yt=1/Et,bt=xt*yt,Rt=-Dt*yt,gt=-Lt*yt,ct=Mt*yt,Pt=K[Vt+2],Xt=K[zt+2]-Pt,ce=K[P+2]-Pt,te=st?6:3,rn=K[Vt+te],je=K[zt+te]-rn,hs=K[P+te]-rn,mn=K[Vt+te+1],Di=K[zt+te+1]-mn,us=K[P+te+1]-mn,Js=K[Vt+5],$s=K[zt+5]-Js,Ma=K[P+5]-Js,Pn=0,fs=0,gn;if(st){let G=st.levels[0],mt=(bt*je+gt*hs)*G.width,wt=(Rt*je+ct*hs)*G.width,At=(bt*Di+gt*us)*G.height,St=(Rt*Di+ct*us)*G.height,Ot=b(st,Hr(bu(mt*St-wt*At)));Pn=Ot.width,fs=Ot.height,gn=Ot.data}let ba=W-Wt>16,jn=w,_n=Z,Ln=nt,Qe=dt,Ks=ot,C=It;if(ba){if(_n>Qe){let G=jn;jn=Ln,Ln=G,G=_n,_n=Qe,Qe=G}if(Qe>C){let G=Ln;Ln=Ks,Ks=G,G=Qe,Qe=C,C=G}if(_n>Qe){let G=jn;jn=Ln,Ln=G,G=_n,_n=Qe,Qe=G}}let Y=(Ks-jn)/(C-_n||1),tt=(Ln-jn)/(Qe-_n||1),et=(Ks-Ln)/(C-Qe||1);for(let G=Ft;G<=Tt;G++){let mt=Wt,wt=W;if(ba){let Ht=jn+(G-_n)*Y,Bt=G<Qe?jn+(G-_n)*tt:Ln+(G-Qe)*et;mt=Le(Wt,Mu(sn(Ht,Bt)-.001)),wt=sn(W,ci(Le(Ht,Bt)+.001))}let At=bt*(mt-w)+Rt*(G-Z),St=gt*(mt-w)+ct*(G-Z),Ot=G*c+mt;for(let Ht=mt;Ht<=wt;Ht++,At+=bt,St+=gt,Ot++){if(At<-2e-5||St<-2e-5||At+St>1.00002)continue;let Bt=Pt+At*Xt+St*ce;if(Bt<d[Ot])continue;let Jt=Ot*4;if(st){let $t=sn(Pn-1,Le(0,(rn+At*je+St*hs)*Pn-.5)),ie=sn(fs-1,Le(0,(mn+At*Di+St*us)*fs-.5)),jt=$t|0,ne=ie|0,Ut=$t-jt,se=ie-ne,qt=(ne*Pn+jt)*4,Me=qt+(jt<Pn-1?4:0),on=ne<fs-1?Pn*4:0,Ee=(1-Ut)*(1-se),Dn=Ut*(1-se),re=(1-Ut)*se,Ie=Ut*se;if(gn[qt+3]*Ee+gn[Me+3]*Dn+gn[qt+on+3]*re+gn[Me+on+3]*Ie<it)continue;for(let fe=0;fe<3;fe++)ut[Jt+fe]=gn[qt+fe]*Ee+gn[Me+fe]*Dn+gn[qt+on+fe]*re+gn[Me+on+fe]*Ie;ut[Jt+3]=255}else{let $t=rn+je*At+hs*St,ie=mn+Di*At+us*St,jt=Js+$s*At+Ma*St,ne=(Gt?-1:1)/Hr($t*$t+ie*ie+jt*jt||1);$t*=ne,ie*=ne,jt*=ne;let Ut=255,se=0;if(ht){$t+=(Ht/c-.5)*.61*jt,ie+=(.5-G/h)*.52*jt;let qt=(Ze/2-2)/Hr($t*$t+ie*ie+jt*jt||1),Me=Ze*.5-.5+$t*qt,on=Ze*.5-.5+ie*qt,Ee=Me|0,Dn=on|0,re=Dn*Ze+Ee,Ie=Me-Ee,tn=on-Dn,fe=e[re]+Ie*(e[re+1]-e[re]),ze=e[re+Ze]+Ie*(e[re+Ze+1]-e[re+Ze]),js=.55+Nt*(fe+tn*(ze-fe)-.55);Ut=13+js*244,se=L*Le(0,js-.83)*171+11*(1-bu(jt))}else lt||(Ut=208+47*Le(0,.87*jt-.26*$t+.42*ie));if(at){let qt=K[Vt+6]*(1-At-St)+K[zt+6]*At+K[P+6]*St;Ut*=qt,se*=qt}ut[Jt]=Ut*k+se,ut[Jt+1]=Ut*V+se,ut[Jt+2]=Ut*J+se,ut[Jt+3]=255}d[Ot]=Bt}}}}function F(B){if(!B.isMesh)return;let I=B.geometry;if(!I?.attributes?.position)return;let N=B.material,X=Array.isArray(N);if(!X&&N.transparent&&!N.map)return;let Q=I.drawRange.start,$=sn(Q+I.drawRange.count,I.index?.count??I.attributes.position.count),st=B.isInstancedMesh?B.count:1;for(let k=0;k<st;k++)if(s.multiplyMatrices(z,B.matrixWorld),B.isInstancedMesh&&(B.getMatrixAt(k,r),s.multiply(r)),X)for(let V of I.groups){let J=N[V.materialIndex];J?.visible&&(E(I,J.map),D(I,J,B,k,Le(Q,V.start),sn($,V.start+V.count)))}else E(I,N.map),D(I,N,B,k,Q,$)}function H(){let B=f.data,I=g,N=c*4;for(let X=0,Q=0;X<h;X+=2)for(let $=X*N,st=$+N;$<st;$+=8,Q+=4){let k=I[$+3]+I[$+7]+I[$+N+3]+I[$+N+7];if(!k){B[Q+3]=0;continue}let V=255/k;B[Q]=(I[$]+I[$+4]+I[$+N]+I[$+N+4])*V,B[Q+1]=(I[$+1]+I[$+5]+I[$+N+1]+I[$+N+5])*V,B[Q+2]=(I[$+2]+I[$+6]+I[$+N+2]+I[$+N+6])*V,B[Q+3]=k*.25}}let z=new he,q=null;function j(B,I){let N=f.data,X=f.width,Q=f.height,$=sn(X,Q),st=I*1.54/$;for(let k=0,V=0;k<Q;k++){let J=2.04*B-1.02+.88*(k-Q*.5)/$+st*X*.5;for(let ht=0;ht<X;ht++,V+=4,J-=st){if(J>=.235||!N[V+3]&&!q[V+3])continue;let at=Le(0,(J+.235)/.47),vt=at*at*(3-2*at),Nt=q[V+3]*(1-vt),L=N[V+3]*vt,lt=Nt+L;if(N[V+3]=lt,lt>0)for(let it=V;it<V+3;it++)N[it]=(q[it]*Nt+N[it]*L)/lt}}}function U(B,I,N=1,X=1){let Q=i.width,$=i.height;if(!Q||!$)return;N===1?q=null:!q&&f&&(q=f.data.slice()),(!f||Q!==f.width||$!==f.height)&&(q=null,u=Q*$<=139e3?2:1,c=Q*u,h=$*u,f=t.createImageData(Q,$),M(Q,$),g=u===1?f.data:new Uint8ClampedArray(c*h*4),d=new Float32Array(c*h)),g.fill(0),d.fill(-1/0),B.updateMatrixWorld(),I.updateWorldMatrix(!0,!1),z.copy(I.matrixWorldInverse);let st=I.projectionMatrix.elements;T=st[0]*c*.5,S=-st[5]*h*.5,A=(1+st[12])*c*.5-.5,R=(1-st[13])*h*.5-.5,B.traverseVisible(F),u===2&&H(),v(),q&&j(N,X),t.putImageData(f,0,0)}return{render:U}}var{PI:Eu,cos:ue,sin:ae,min:Ac,max:na,abs:zs,exp:ia,sqrt:vy}=Math,ji=Eu*2,Re=document.getElementById("formation"),ss=Re.parentElement,Tp=document.getElementById("estudio"),Vs=document.documentElement.classList.contains("proof"),yy=document.getElementById("kcount"),Au=[...Tp.querySelectorAll(".svcRow")],Cu=Au.map(i=>i.querySelector("button")),Ep=matchMedia("(prefers-reduced-motion: reduce)"),Wr=(i,t=0,e=1)=>na(t,Ac(e,i)),Ap=i=>(i=Wr(i),i*i*(3-2*i)),Ri=0,sa=!1,Ru=0,Gr=0,ve=1.25,Iu=0,Pu=2,aa=0,la=0,Qo=0,ta=0,wc=0,ca=0,ea=0,is=null,Qi,Lu=!1,Cp=()=>!Vs&&document.documentElement.classList.contains("if-loading"),En=12288,Pi=480,ra=320,My=1140,An=En+Pi+ra+My,Cn=i=>new Float32Array(i),Ii=Cn(An*6),fi=Cn(An*6),di=Cn(An*6),Tn=Cn(An*5),ts=Cn(An*3),ns=Cn(An*3),Du=Cn(An*2),oa=36,ye=Cn(oa*12),Rp=new Uint8Array(An),wu=45812;function Ci(){return wu=Math.imul(wu,1664525)+1013904223>>>0,wu/4294967296}function Jn(i,t,e,n,s,r=1,o=1,a=0){let l=t*6;i[l]=e,i[l+1]=n,i[l+2]=s,i[l+3]=r,i[l+4]=o,i[l+5]=a}function Tu(i,t,e,n){let s=ue(i*ji),r=ae(i*ji),o=1/Math.pow(s**12+r**12,1/12);return[(t-n)*s*o+n*s,(e-n)*r*o+n*r]}function by(i,t){return i=(i+.31)*85,t=(.035-t)*85,t>=3&&t<39&&i>=12-t*.278&&i<=22-t*.278||t>=3&&t<39&&i>=27-t*.278&&i<=37-t*.278||i>30&&t>3&&t<12&&i<56-t*.278||i>27&&t>18&&t<26&&i<46-t*.278}function Sy(){for(let i=0;i<oa;i++)ye[12*i]=1;for(let i=0;i<An;i++){let t=i%128,e=i>>7,n=t/128,s=(e+.5)/96,r=ji*n,o=5*i,a=ji*Ci(),l=.095+Ci()**2*.42;if(Tn[o]=l*ue(a),Tn[o+1]=l*ae(a),Tn[o+2]=Ci()*ji,Tn[o+3]=.71+.58*Ci(),Tn[o+4]=Ci(),Rp[i]=Math.floor((.19*Ci()+.49*s*En/An+.16*(1+ae(2*r+s*2.5)))*oa),i<En){let c=(s-.5)*Eu,h=r+.415*ae(4*c)+.065*ae(7*r+c*6)+.012*(e%2),u=c+.055*ue(c)*ae(3*r+c*5),f=ue(u)*ue(h),d=ae(u),g=ue(u)*ae(h),_=.89+.15*ue(u*13-r*2)+.2*(t%12===0);if(Jn(Ii,i,f,d,g,_*(.6+.52*ue(c)),.64+.41*ue(c)),e<80){let M=.427-1.357*(e/79),v=.786+.112*e/79,T=t%64,S=t<64?1:-1,A,R;if(T<47)A=v*(2*T/47-1),R=.332;else{let E=(T-47)/17;R=.332*(1-E*2),A=v-.15*(1-zs(1-E*2))*(1-e/79)}A*=S,R*=S;let y=R>.32&&by(A,M),b=e<2||e>77||T===0||T===47;Jn(fi,i,A,M,R,y?1.66:b?1.24:.92,y||b?1:T>46?.89:.78,y?1:0)}else{let M=t*Eu/127,v=e%8*ji/8;Jn(fi,i,(.382+.027*ae(v))*ue(M),.337+(.722+.033*ae(v))*ae(M),(e<88?1:-1)*(.31+.033*ue(v)),1.03)}let m=e%24,p=e/24|0,x=(p-1.5)*.486;if(m<9){let[M,v]=Tu(n,.866,.813,.111),T=t>19&&t<25&&m>1&&m<7&&p===2;Jn(di,i,M,x+(m-4)*.017,v,m===0||m===8?1.32:1.01,.98,T?1:0)}else{let M=(i%48-23.5)*.0352,v=(((m-9)*128+t)/48|0)*.039-.765,T=zs(M)<.32&&zs(v)<.32,S=zs(M)<.39&&zs(v)<.39;Jn(di,i,M,x+.068+(T?.048:0),v,T?1.18:S?.28:.92,T?.99:.81,p===3&&T?1:0)}}else if(i<En+Pi+ra){let c=i<En+Pi,h=c?(i-En)/Pi:(i-En-Pi)/ra,u=ji*h,f=c?1.364:1.283;Jn(Ii,i,f*ue(u),c?0:.068*ae(2*u),f*ae(u),c?.83:.72,c?1:.72,c?1:0);let[d,g]=Tu(h,c?.845:.918,c?.344:.368,.038);Jn(fi,i,d,c?.423:-.914,g,.89,.96,c?1:0);let[_,m]=Tu(h,.875,.82,.09);Jn(di,i,_,(c?.244:-.242)+.08,m,.89,1,c?1:0)}else{let c=Math.asin(2*Ci()-1),h=Ci()*ji,u=1.035+.335*Ci()**2,f=ue(c)*ue(h),d=ae(c),g=ue(c)*ae(h);Jn(Ii,i,u*f,u*d,u*g,.6,.62),Jn(fi,i,u*f,u*d,.68*u*g,.58,.44),Jn(di,i,u*f,u*d,u*g,.58,.47)}}}function Ip(i,t){Pu+=i;for(let e=0;e<oa;e++){let n=e*12,s=e/(oa-1),r=8.45+2.4*(1-s),o=ia(-r*i);(t||Pu>s*.39)&&(ye[n+6]=Ri);let a=0;for(let f=0;f<3;f++){let d=ye[n+6]===f?1:0,g=ye[n+f]-d,_=ye[n+f+3],m=(_+r*g)*i;ye[n+f]=t?d:d+(g+m)*o,ye[n+f+3]=t?0:(_-r*m)*o,a+=ye[n+f+3]**2}let l=1-Ap((Iu-s*.32)/.96),c=Ac(1,vy(a)*.19),h=c*.84+l*.95,u=h*(.81+s*1.07);ye[n+7]=ae(u),ye[n+8]=ue(u),ye[n+9]=h,ye[n+10]=1-l*.94,ye[n+11]=1-.175*c-.51*l}}var Sp=Cn(9),hi=Cn(9),ui=Cn(9),wp=Cn(9);function Sc(i,t,e,n){let s=ue(t),r=ae(t),o=ue(e),a=ae(e),l=ue(n),c=ae(n);i[0]=s*l+r*a*c,i[1]=-c*o,i[2]=r*l-s*a*c,i[3]=s*c-r*a*l,i[4]=l*o,i[5]=r*c+s*a*l,i[6]=-r*o,i[7]=-a,i[8]=s*o}var Xr=.35;function Pp(i=0){let t=Re.height,e=Re.width,n=Qo*.97+wc*.71,s=ta*.54;Sc(Sp,ve*.265+n,-.29+.096*ue(ve*.57)+s,.44+.102*ae(ve*.65)),Sc(wp,ve*.098,.264+.09*ae(.65*ve)+s*.71,.338+.071*ue(ve*.57)+n*.32),Sc(hi,-.47+.15*ae(ve*.83)+n*.62,-.263+.073*ue(ve*.73)+s*.53,-.074+.047*ue(ve*.98)),Sc(ui,.63+.26*ae(ve*.55)+n,-.465+.052*ue(ve*.66)+s*.5,.048*ae(ve*.66));let r=.049+.037*ae(ve*1.23),o=1+.016*ae(ve*1.14),a=(ve*.189+.158)%1,l=Qo*e/t/Xr,c=-ta/Xr,h=ue(ve*.54),u=ae(ve*.54);for(let f=0;f<An;f++){let d=f*6,g=f*3,_=f*5,m=Rp[f]*12,p=ye[m],x=ye[m+1],M=ye[m+2],v=ye[m+9],T=f>=En&&f<En+Pi+ra,S=f>=En+Pi+ra,A=T?wp:Sp,R=0,y=0,b=0;if(p>1e-5){let U=Ii[d],B=Ii[d+1],I=Ii[d+2],N=p*(T?1:1+.021*ae(7*B+4*U+1.66*ve)*ue(I*4-ve*.8));R=(U*A[0]+B*A[1]+I*A[2])*N,y=(U*A[3]+B*A[4]+I*A[5])*N,b=(U*A[6]+B*A[7]+I*A[8])*N}if(x>1e-5){let U=fi[d],B=fi[d+1]-.048,I=fi[d+2];R+=x*(U*hi[0]+B*hi[1]+I*hi[2]),y+=x*(U*hi[3]+B*hi[4]+I*hi[5]),b+=x*(U*hi[6]+B*hi[7]+I*hi[8])}if(M>1e-5){let U=di[d]*.929,B=di[d+1]*(.871+.046*ae(ve*1.68)),I=di[d+2]*.929;R+=M*(U*ui[0]+B*ui[1]+I*ui[2]),y+=M*(U*ui[3]+B*ui[4]+I*ui[5]),b+=M*(U*ui[6]+B*ui[7]+I*ui[8])}if(v>1e-5||S){let U=v+(S?.45:0),B=Tn[_],I=Tn[_+1],N=R+U*(B*h-I*u),X=y+U*(B*u+I*h);R=N*ye[m+8]-X*ye[m+7],y=N*ye[m+7]+X*ye[m+8],b+=U*.31*ae(Tn[_+2]+ve)}let E=(o+.062*b)*ye[m+11];R*=E,y=y*E+r;let D=0;if(ea>.001){let U=R-l,B=y-c,I=U*U+B*B;if(I<.42){D=ea*(1-I/.42)**3;let N=D*(.31+.6*Tn[_+4]);R+=N*(U-B*.53),y+=N*(B+U*.53)}}let F=Wr(.66+b*.58),H=Wr(b*1.9+.68),z=(Ii[d+4]*p+fi[d+4]*x+di[d+4]*M)*(.12+.87*F),q=Ii[d+3]*p+fi[d+3]*x+di[d+3]*M,j=Ii[d+5]*p+fi[d+5]*x+di[d+5]*M;if(T){if(z*=.13+.97*H,f<En+Pi){let U=(a-(f-En)/Pi+1)%1;q+=2.88*ia(-130*U)+.43*ia(-13*U)}}else S&&(z*=.72+.34*ue(Tn[_+2]+ve*1.64),z*=Wr((1.4-na(zs(R),zs(y)))*6));Du[f*2]=(R-ts[g])*i,Du[f*2+1]=(y-ts[g+1])*i,ts[g]=R,ts[g+1]=y,ts[g+2]=b,ns[g]=q*(.55+.53*F)*Tn[_+3]*(1+.24*D),ns[g+1]=Ac(1,z*ye[m+10]),ns[g+2]=na(j,D*.95*Ap((Tn[_+4]-.82)*7))}}var ks=new ee;ks.setAttribute("position",new _e(ts,3).setUsage(qo));ks.setAttribute("tone",new _e(ns,3).setUsage(qo));ks.setAttribute("trace",new _e(Du,2).setUsage(qo));var Tc=new Ue({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{scale:{value:new ft},diameter:{value:1}},vertexShader:`
    attribute vec3 tone;
    attribute vec2 trace;
    uniform vec2 scale;
    uniform float diameter;
    varying vec4 ink;
    varying vec4 pen;
    void main(){
      vec3 color=mix(vec3(.043,.042,.04),vec3(1.,.277,.066),tone.z);
      float width=diameter*tone.x;
      float speed=length(trace);
      float tail=min(max(0.,speed-.33),width*2.4);
      ink=vec4(color,tone.y*min(1.,width*1.37)*width/(width+.63*tail+.001));
      gl_PointSize=max(1.65,width+1.16+2.*tail);
      pen=vec4(trace*tail/max(.001,speed),gl_PointSize,.5*width);
      gl_Position=vec4(position.xy*scale,0.,1.);
    }`,fragmentShader:`
    varying vec4 ink;
    varying vec4 pen;
    void main(){
      vec2 p=(gl_PointCoord-vec2(.5))*pen.z*vec2(1.,-1.);
      float t=clamp(-dot(p,pen.xy)/(dot(pen.xy,pen.xy)+.001),0.,1.);
      float r=length(p+pen.xy*t);
      float a=(1.-smoothstep(pen.w-.53,pen.w+.58,r))*(1.-.57*t);
      gl_FragColor=vec4(ink.rgb,ink.a*a);
    }`}),Lp=new wo(ks,Tc),Dp=new Si,wy=new bi;Lp.frustumCulled=!1;Dp.add(Lp);function Ty(){let i=Re.width,t=Re.height,e=t*Xr;Qi.clearRect(0,0,i,t),Qi.fillStyle="#0b0b0b";let n=!1;for(let s=0;s<An;s++){let r=s*3,o=Tc.uniforms.diameter.value*ns[r];if(ns[r+1]<.055)continue;let a=ns[r+2]>.5;a!==n&&(Qi.fillStyle=a?"#ff5020":"#0b0b0b",n=a),Qi.globalAlpha=ns[r+1],Qi.fillRect(i/2+e*ts[r]-o/2,t/2-e*ts[r+1]-o/2,o,o)}}function Up(){if(is||Qi)return;Sy();let i=Re.getContext("webgl2",{alpha:!0,antialias:!1,preserveDrawingBuffer:Vs});i?is=new Ur({canvas:Re,context:i,alpha:!0,antialias:!1,preserveDrawingBuffer:Vs}):Qi=Re.getContext("2d"),Np()}function Np(){let i=Re.clientWidth,t=Re.clientHeight;if(!i||!t||!Qi&&!is)return;let e=Ac(2,1460/na(i,t),Vs?2:na(1.35,devicePixelRatio)),n=Math.round(i*e),s=Math.round(t*e);(Re.width!==n||Re.height!==s)&&(is?is.setSize(n,s,!1):(Re.width=n,Re.height=s)),Tc.uniforms.scale.value.set(2*Xr*t/i,2*Xr),Tc.uniforms.diameter.value=Re.height*.00457,qr()}function qr(){!Ru&&sa&&!document.hidden&&!Cp()&&(Ru=requestAnimationFrame(Ey))}function Ey(i){if(Ru=0,!sa||document.hidden)return;let t=Gr?Wr((i-Gr)*.001,.001,.075):.016,e=Vs||Ep.matches,n=!Gr||e||!is?0:Re.height*Xr*.0085/t;if(Gr=i,e)Iu=2,Qo=ta=wc=ea=0;else{ve+=t,Iu+=t;let s=1-ia(-t*6.4),r=ss.getBoundingClientRect();Qo+=(aa-Qo)*s,ta+=(la-ta)*s,ea+=(ca-ea)*(1-ia(-t*8.4)),wc+=(Wr((innerHeight*.5-r.y-r.height*.5)/innerHeight,-.7,.7)-wc)*s}Ip(t,e),Pp(n),Fp(),e||qr()}function Fp(){is?(ks.attributes.position.needsUpdate=!0,ks.attributes.tone.needsUpdate=!0,ks.attributes.trace.needsUpdate=!0,is.render(Dp,wy)):Ty(),Lu=!0}function Ec(i){Ri!==i&&(Ri=i,Pu=0,Cu.forEach((t,e)=>{t.setAttribute("aria-expanded",String(e===Ri)),Au[e].classList.toggle("live",e===Ri),Au[e].querySelector(".svcText").inert=e!==Ri}),yy.textContent="0"+(Ri+1)+" / 03",qr())}Cu.forEach((i,t)=>{i.onclick=()=>Ec(t),i.onkeydown=e=>{if(!["ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();let n=(t+(e.key==="ArrowUp"?2:1))%3;Cu[n].focus({preventScroll:!0}),Ec(n)}});ss.onpointermove=i=>{ca=1;let t=ss.getBoundingClientRect();aa=(i.clientX-t.left)/t.width-.5,la=(i.clientY-t.top)/t.height-.5};ss.onpointerleave=()=>{aa=la=ca=0};var es=null;ss.onpointerdown=i=>{if(!i.isPrimary||i.button!==0){es=null;return}es={x:i.clientX,y:i.clientY,id:i.pointerId},Re.setPointerCapture(i.pointerId)};ss.onpointercancel=()=>{es=null,aa=la=ca=0};ss.onpointerup=i=>{if(!es||es.id!==i.pointerId)return;i.pointerType==="touch"&&(aa=la=ca=0);let t=i.clientX-es.x,e=i.clientY-es.y;es=null,Math.abs(t)>32&&Math.abs(t)>Math.abs(e)?Ec((Ri+(t<0?1:2))%3):Math.hypot(t,e)<10&&Ec((Ri+1)%3)};function Uu(i){sa=i,Gr=0,sa&&!Cp()&&(Up(),qr())}Vs?Uu(!0):new IntersectionObserver(i=>Uu(i.at(-1).isIntersecting),{rootMargin:"95px"}).observe(Tp);new ResizeObserver(Np).observe(ss);Ep.addEventListener("change",qr);document.addEventListener("visibilitychange",()=>{Gr=0,qr()});window.addEventListener("if:reveal",()=>Uu(sa),{once:!0});window.ifIntro?.prepare("services",async()=>{Lu||Vs||(Up(),await new Promise(i=>setTimeout(i,0)),!(Lu||!Re.width||!Re.height)&&(Ip(0,!1),Pp(),Fp()))});var io=i=>document.querySelector(i),eo=document.documentElement.classList.contains("proof"),ma=io("#relojes"),no=io(".showcase"),an=matchMedia("(prefers-reduced-motion: reduce)"),Gu=()=>!eo&&document.documentElement.classList.contains("if-loading"),zp=[...document.querySelectorAll("[data-model]")],Jr=[["Submariner Date","41 mm  \xB7  Oyster  \xB7  Bisel verde",[40,187,131]],["Cosmograph Daytona","40 mm  \xB7  Oyster  \xB7  Esfera blanca",[176,189,205]],["Datejust 41","41 mm  \xB7  Jubilee  \xB7  Esfera azul",[61,130,238]]],ua=Jr[0][2].slice(),Bp=[[.18,-.32,-.26],[.14,.23,.21],[.25,-.34,-.17]],rs=0,Rn=0,Hs=0,$e=io("#watchStage"),Be=null,In=!1,cs=new Si,Fe=new He(23,1,.1,50);Fe.position.z=13.2;var{sin:Je,cos:ga,PI:Ws,min:Xs,max:Cc}=Math,Nu=Ws*2,qs=(i,t=0,e=1)=>Xs(e,Cc(t,i)),os=(i,t,e)=>i+(t-i)*e,$n=1,Kn=1,_a=!1,xa=0,Zr=0,pn=0,pa=0,va=0,Te=0,Oe=1,Ys=1,kp=!1,$r=0,Kr=.21,ls=-.34,jr=-.25,Fu=0,fa=!1,Ke=null,Vp=null,Hp=null,Qr=.28,ya=.28,Gs=an.matches?1:0,ha=!1,ku=1,Ay=1.85,da=.34,Cy=.66,Rc=0,Op=0,Ic=!1,Pc=1,Bu=io("#watchName"),Ou=io(".facts"),as=[],Vu=[],Ry=io("#ticks"),to=document.createElement("span"),zu=new O,Yr=new O,Iy=new O(0,0,1);to.setAttribute("aria-hidden","true");to.className="glint";no.appendChild(to);function Py(i){if(an.matches){to.style.opacity="0";return}let t=i.rim.matrixWorld;Yr.copy(Iy).transformDirection(t);let e=Qr-jr-.17*Yr.x;zu.set(.975*ga(e),.975*Je(e),.195).applyMatrix4(t).project(Fe);let n=.5+.5*ga(Qr*2.04+Yr.x*3.1+Yr.y*1.45),s=qs((.57*Math.pow(n,17)+.69*Math.pow(Je(rs*Ws),9))*Li((Yr.z-.32)*1.92)*Li(Gs*1.5)),r=$e.offsetLeft+$n*(zu.x+1)/2,o=$e.offsetTop+Kn*(1-zu.y)/2;to.style.opacity=String(s),to.style.transform="translate3d("+r.toFixed(2)+"px,"+o.toFixed(2)+"px,0) translate(-50%,-50%) rotate("+(-.27+Je(e)*.095-Yr.x*.2)+"rad) scale("+(s*.54+.46)+")"}function Wu(i){i.band.traverse(t=>{t.isMesh&&(t.receiveShadow=!0)});for(let t of[i.body,i.rim,i.back])t.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.castShadow=!0)});return i.pivot=new ge,i.pivot.add(i.group),i}function*Ly(i){let t=Wu(yield*yu(i));if(!In&&Be.initTexture){let e=new Set;t.group.traverse(n=>{n.material?.map&&e.add(n.material.map)});for(let n of e)yield,Be.initTexture(n);yield,Be.compileAsync?.(t.pivot,Fe,cs).catch(()=>{})}return t}function Dy(i){if(as[i])return;let t=Vu[i]??=Ly(i),e=performance.now()+4;do{let n=t.next();if(n.done){as[i]=n.value,Vu[i]=null;return}}while(performance.now()<e)}function Gp(){if(!Be)try{let i={antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:eo},t=$e.getContext("webgl2",i);if(!t)throw Error("WebGL2");Be=new Ur({...i,canvas:$e,context:t}),Be.toneMapping=Cl,Be.toneMappingExposure=.545,Vp=vp(cs,Be),Hp=Mp(Be),no.classList.add("lit")}catch{let i=$e.cloneNode(!1);$e.replaceWith(i),$e=i,Be=bp($e),In=!0,Fe=new Cs(-3,3,2.65,-2.65,.01,50),Fe.position.z=13.2}}function Xu(){Ke||(Gp(),Ke=as[Te]=Wu(vu(Te)),cs.add(Ke.pivot),Wp())}function Wp(){if(!Be||($n=$e.clientWidth,Kn=$e.clientHeight,!$n||!Kn))return;let i=Cc(5.32,4.94*Kn/$n),t=i*$n/Kn;In||(Fe.aspect=$n/Kn,Fe.fov=360/Ws*Math.atan(i/(2*Fe.position.z))),Fe.top=i/2,Fe.bottom=-i/2,Fe.left=-t/2,Fe.right=t/2,Fe.updateProjectionMatrix();let e=In?Xs(1.4,690/Cc($n,Kn)):Xs(2,devicePixelRatio*1.35,(innerWidth<=760?830:1170)/Cc($n,Kn)),n=Math.round($n*e),s=Math.round(Kn*e);($e.width!==n||$e.height!==s)&&(In?($e.width=n,$e.height=s):Be.setSize(n,s,!1)),Zs()}function Zs(){_a&&Ke&&!document.hidden&&!xa&&!Gu()&&(xa=requestAnimationFrame(Oy))}function Xp(i){va=Ke.model,Te=i,Ys=(Te-va+3)%3===1?1:-1,Oe=0,ku=0,$r=0,Ic=!1}function qp(i,t){Ke||Xu(),t&&(kp=!0,$r=0,ma.style.setProperty("--progress","1")),Rc=i,zp.forEach((e,n)=>e.setAttribute("aria-pressed",String(n===i))),Oe<da?Te=i:Oe===1&&i!==Ke.model&&Xp(i),Zs()}function Uy(i){let t=i<.5?va:Te;if(Op!==t&&(Op=t,Bu.textContent=Jr[t][0],Ou.textContent=Jr[t][1],$e.setAttribute("aria-label","Rolex "+Jr[t][0]+" en 3D")),!(i===1&&!Bu.style.transform))for(let e of[Bu,Ou]){let n=e===Ou,s=i<.5?-Li((i-(n?.2:.14))/(n?.28:.32)):1-Li((i-(n?.55:.5))/(n?.37:.36));e.style.opacity=i===1?"":String(1-Math.abs(s)),e.style.transform=i===1?"":"translate3d(0,"+(s*(n?9:15)).toFixed(2)+"px,0)"}}function Ny(i){an.matches?(Te=Rc,Oe=1,as[Te]||(as[Te]=Wu(vu(Te)),Vu[Te]=null)):Oe===1&&Rc!==Te&&Xp(Rc),as[Te]||Dy(Te),Oe=Xs(as[Te]?1:da-.001,Oe+Xs(.05,i)/Ay),Oe>=da&&Ke.model!==Te&&(cs.remove(Ke.pivot),Ke=as[Te],cs.add(Ke.pivot),Ic=!an.matches),Pc=Ic?qs((Oe-da)/(Cy-da)):1,Pc===1&&(Ic=!1),Uy(Oe)}function Fy(){let i=no.getBoundingClientRect();if(i.top>=-12&&i.bottom<=innerHeight+12)return;(ma.offsetHeight<=innerHeight+10?ma:no).scrollIntoView({block:"center",behavior:an.matches?"instant":"smooth"})}zp.forEach((i,t)=>i.onclick=()=>{qp(t,!0),Fy()});function Li(i){return i=qs(i),i*i*(3-2*i)}function Yp(i,t,e=0){let n=(1-Gs)**3,s=Je(Ws*Gs*1.54)*n;i.pivot.rotation.set(Kr-.19*n,ls-.85*n-.38*s,jr-.35*n,"YXZ"),i.pivot.position.set(Ys*.12*(Oe-.5)*e,t+.105*e-.4*n,-.12*e-2.8*n),i.pivot.scale.setScalar(1-.035*e),i.group.position.z=1.15;let[r,o,a]=i.hands;r.rotation.z=-Nu*(10+10/60+pa/3600)/12,o.rotation.z=-Nu*(10+pa/60)/60,a.rotation.z=-Nu*(Math.floor(pa*8)/8+31)/60}function By(i,t){let e=an.matches;rs=e?1:qs(rs+i*.64);let n=e?0:Je(rs*Ws),s=e?0:qs(.23+n*.51+.12*Je(pn*1.82)+.28*t),r=e?1:1-Math.exp(-i*6.8);Rn=os(Rn,s,r);let o=Li(Oe);e||(ya+=i*(.65+.24*ga(pn*.86)+.075*Je(pn*1.28))+Ys*(o-ku)*1.12,ku=o),Qr=e?.61:ya+Hs*.66+.42*Je(ls)+.2*Je(Kr);let a=rs<1?os(-1.79,1.79,Li(rs)):1.74*Je(Qr+.613),l=Li((Oe-.19)/.62);for(let m=0;m<3;m++)ua[m]=os(Jr[va][2][m],Jr[Te][2][m],l);if(op(pn,a,e?0:(rs===1?.38:.76)*(.67+.33*Rn),ua),!In){Vp(pn,Qr,t,Ys,0,0,Rn,ua);return}let c=ua.map(Math.round).join(","),h=Xs($n,Kn)/540,u=pn*1.48+ls*2+jr+t,f=ga(u)*h*(4.5+5*Rn),d=Je(u)*h*(3+4*Rn),g=.27+.29*Rn,_=.2+.24*Rn;$e.style.filter="drop-shadow("+f.toFixed(1)+"px "+d.toFixed(1)+"px "+(h*(7+Rn*4)).toFixed(1)+"px rgba("+c+","+g.toFixed(2)+")) drop-shadow(0 0 "+(h*(21+Rn*9)).toFixed(1)+"px rgba("+c+","+_.toFixed(2)+"))"}function Oy(i){if(xa=0,document.hidden||!_a||!Ke||Gu())return;let t=Zr?i-Zr:16,e=innerWidth<=760&&Oe===1&&Gs===1;if(Zr&&t<1e3/(In?24:e?30:60)-.9){Zs();return}let s=Xs(t*.001,.085);Zr=i,eo?(Gs=1,ha=!0,Kr=.186,ls=-.368,jr=-.245,pn=2.03,pa=0,ya=2.64,Rn=.56,rs=.68):an.matches||(pn+=s,pa+=s);let r=no.getBoundingClientRect();!ha&&r.top<innerHeight*.96&&r.bottom>0&&(ha=!0);let o=!kp&&!an.matches;o&&ha&&r.bottom>0&&r.top<innerHeight&&($r+=s,$r>8.5&&qp((Te+1)%3,!1)),ma.style.setProperty("--progress",o?String($r/8.5):"1"),Ny(s);let a=Oe,l=Li(a/.395),c=Li((a-.585)/.415),h=l-c,u=Bp[va],f=Bp[Te],d=an.matches?0:1-.92*h,g=an.matches?1:1-Math.exp(-s*(8+h*6));ha&&(Gs=an.matches?1:qs(Gs+s*.62)),Hs=os(Hs,qs((innerHeight*.5-r.top-r.height*.5)/innerHeight,-.48,.48),g);let _=u[0]*(1-l)+.098*h+f[0]*c,m=u[1]*(1-l)+Ys*(a-.5)*.19*h+f[1]*c,p=u[2]*(1-l)-.058*h+f[2]*c;Kr=os(Kr,_+d*(.135*Je(pn*.877)+.21*Hs),g),ls=os(ls,m+d*(.273*Je(pn*.749)+.31*Hs),g),jr=os(jr,p+d*(.084*ga(pn*.91)+.085*Hs),g),Fu=an.matches?0:os(Fu,.077*Je(pn*1.08)+.115*Hs,1-Math.exp(-s*5)),Yp(Ke,Fu,h),In&&(Ry.style.transform="translate(-50%,-50%) rotate("+(ls*.28+ya*.16)+"rad) scale("+(1+.05*h)+")"),Zp(s,a),Py(Ke),!eo&&(!an.matches||Oe<1)&&Zs()}function Zp(i,t){By(i,Je(t*Ws)**2),In||(Be.shadowMap.needsUpdate=!0),In?Be.render(cs,Fe,Pc,Ys):Be.render(cs,Fe),In||Hp.render(Ke,Fe,pn,Qr,ya,Rn,Je(Ws*t)**2,ua,0,0,Kr,ls,0,Pc,Ys),fa=!0}function Hu(i){_a=i,Zr=0,_a&&!Gu()?(Xu(),Zs()):(cancelAnimationFrame(xa),xa=0)}eo?Hu(!0):new IntersectionObserver(i=>Hu(i.at(-1).isIntersecting),{rootMargin:"145px 0px"}).observe(ma);new ResizeObserver(Wp).observe(no);document.addEventListener("visibilitychange",()=>{Zr=0,Zs()});an.addEventListener("change",()=>{$r=0,Zs()});window.addEventListener("if:reveal",()=>Hu(_a),{once:!0});window.ifIntro?.prepare("watch",async()=>{if(fa||eo)return;let i=()=>new Promise(t=>setTimeout(t,0));Gp(),await i(),!fa&&(Xu(),await i(),!(fa||!$n||!Kn)&&(!In&&Be.compileAsync&&(await Be.compileAsync(cs,Fe),await i()),!fa&&(Yp(Ke,0),Zp(0,Oe))))});})();
