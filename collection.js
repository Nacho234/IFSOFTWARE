(()=>{var od=0,ou=1,ad=2;var au=1,tc=2,Di=3,En=0,We=1,Gn=2,mi=0,nr=1,lu=2,cu=3,hu=4,ld=5,Ts=100,cd=101,hd=102,ud=103,fd=104,dd=200,pd=201,md=202,gd=203,Al=204,Rl=205,xd=206,_d=207,vd=208,yd=209,Md=210,bd=211,Sd=212,Td=213,wd=214,ec=0,nc=1,ic=2,ir=3,sc=4,rc=5,oc=6,ac=7,uu=0,Ed=1,Ad=2,ns=0,Rd=1,Cd=2,Id=3,lc=4,Pd=5,Ld=6,Dd=7;var fu=300,ur=301,fr=302,no=303,cc=304,Ma=306,Xr=1e3,Ss=1001,Cl=1002,Ke=1003,Ud=1004;var ba=1005;var je=1006,hc=1007;var Wn=1008;var gi=1009,du=1010,pu=1011,io=1012,uc=1013,Is=1014,Xn=1015,so=1016,fc=1017,dc=1018,ro=1020,mu=35902,gu=35899,xu=1021,_u=1022,tn=1023,qr=1026,oo=1027,vu=1028,pc=1029,yu=1030,mc=1031;var gc=1033,Sa=33776,Ta=33777,wa=33778,Ea=33779,xc=35840,_c=35841,vc=35842,yc=35843,Mc=36196,bc=37492,Sc=37496,Tc=37808,wc=37809,Ec=37810,Ac=37811,Rc=37812,Cc=37813,Ic=37814,Pc=37815,Lc=37816,Dc=37817,Uc=37818,Nc=37819,Fc=37820,Bc=37821,Oc=36492,zc=36494,kc=36495,Vc=36283,Hc=36284,Gc=36285,Wc=36286;var $o=2300,Il=2301,El=2302,Yh=2400,Zh=2401,Jh=2402;var Nd=3200,Fd=3201;var Mu=0,Bd=1,is="",Pe="srgb",sr="srgb-linear",Ko="linear",ue="srgb";var er=7680;var $h=519,Od=512,zd=513,kd=514,bu=515,Vd=516,Hd=517,Gd=518,Wd=519,Kh=35044,Ps=35048;var Su="300 es",fi=2e3,jo=2001;var $i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=1234567,qo=Math.PI/180,Yr=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Tu(i,t){return(i%t+t)%t}function Lm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dm(i,t,e){return i!==t?(e-i)/(t-i):0}function Yo(i,t,e){return(1-e)*i+e*t}function Um(i,t,e,n){return Yo(i,t,1-Math.exp(-e*n))}function Nm(i,t=1){return t-Math.abs(Tu(i,t*2)-t)}function Fm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Om(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zm(i,t){return i+Math.random()*(t-i)}function km(i){return i*(.5-Math.random())}function Vm(i){i!==void 0&&(Uf=i);let t=Uf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hm(i){return i*qo}function Gm(i){return i*Yr}function Wm(i){return(i&i-1)===0&&i!==0}function Xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ym(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ls={DEG2RAD:qo,RAD2DEG:Yr,generateUUID:dr,clamp:te,euclideanModulo:Tu,mapLinear:Lm,inverseLerp:Dm,lerp:Yo,damp:Um,pingpong:Nm,smoothstep:Fm,smootherstep:Bm,randInt:Om,randFloat:zm,randFloatSpread:km,seededRandom:Vm,degToRad:Hm,radToDeg:Gm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:qm,setQuaternionFromProperEuler:Ym,normalize:an,denormalize:Gr},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),S=Math.atan2(T,m*_);p=Math.sin(p*S)/T,a=Math.sin(a*S)/T}let v=a*_;if(l=l*p+f*v,c=c*p+d*v,h=h*p+g*v,u=u*p+x*v,p===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bh=new k,Nf=new di,Zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],y=s[4],v=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*x+a*_+l*T,r[3]=o*p+a*y+l*S,r[6]=o*m+a*v+l*A,r[1]=c*x+h*_+u*T,r[4]=c*p+h*y+u*S,r[7]=c*m+h*v+u*A,r[2]=f*x+d*_+g*T,r[5]=f*p+d*y+g*S,r[8]=f*m+d*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new Zt;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=Qo("canvas");return i.style.display="block",i}var Ff={};function Zr(i){i in Ff||(Ff[i]=!0,console.warn(i))}function qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:Ko,toXYZ:Bf,fromXYZ:Of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Bf,fromXYZ:Of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var oe=Zm();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,Pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pr===void 0&&(Pr=Qo("canvas")),Pr.width=t.width,Pr.height=t.height;let s=Pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $m=0,wh=new k,Qe=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ss,s=Ss,r=je,o=Wn,a=tn,l=gi,c=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=dr(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=fu;Qe.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,T=(m+1)/2,S=(h+f)/4,A=(u+x)/4,R=(g+p)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=A/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=R/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),il.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(t.matrixWorld),this.union(il)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),sl.subVectors(this.max,Vo),Lr.subVectors(t.a,Vo),Dr.subVectors(t.b,Vo),Ur.subVectors(t.c,Vo),gs.subVectors(Dr,Lr),xs.subVectors(Ur,Dr),Ks.subVectors(Lr,Ur);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ks.z,Ks.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ks.z,0,-Ks.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ks.y,Ks.x,0];return!Eh(e,Lr,Dr,Ur,sl)||(e=[1,0,0,0,1,0,0,0,1],!Eh(e,Lr,Dr,Ur,sl))?!1:(rl.crossVectors(gs,xs),e=[rl.x,rl.y,rl.z],Eh(e,Lr,Dr,Ur,sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new k,new k,new k,new k,new k,new k,new k,new k],ci=new k,il=new ws,Lr=new k,Dr=new k,Ur=new k,gs=new k,xs=new k,Ks=new k,Vo=new k,sl=new k,rl=new k,js=new k;function Eh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),h=n.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Km=new ws,Ho=new k,Ah=new k,rr=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Km.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);let e=Ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(Ah)),this.expandByPoint(Ho.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xi=new k,Rh=new k,ol=new k,_s=new k,Ch=new k,al=new k,Ih=new k,ea=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rh.copy(t).add(e).multiplyScalar(.5),ol.copy(e).sub(t).normalize(),_s.copy(this.origin).sub(Rh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ol),a=_s.dot(this.direction),l=-_s.dot(ol),c=_s.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rh).addScaledVector(ol,f),d}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){Ch.subVectors(e,t),al.subVectors(n,t),Ih.crossVectors(Ch,al);let o=this.direction.dot(Ih),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,t);let l=a*this.direction.dot(al.crossVectors(_s,al));if(l<0)return null;let c=a*this.direction.dot(Ch.cross(_s));if(c<0||l+c>o)return null;let h=-a*_s.dot(Ih);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),o=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Qm)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),vs.crossVectors(n,Tn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),vs.crossVectors(n,Tn)),vs.normalize(),ll.crossVectors(Tn,vs),s[0]=vs.x,s[4]=ll.x,s[8]=Tn.x,s[1]=vs.y,s[5]=ll.y,s[9]=Tn.y,s[2]=vs.z,s[6]=ll.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],y=n[7],v=n[11],T=n[15],S=s[0],A=s[4],R=s[8],b=s[12],M=s[1],w=s[5],L=s[9],P=s[13],B=s[2],z=s[6],H=s[10],V=s[14],U=s[3],W=s[7],I=s[11],N=s[15];return r[0]=o*S+a*M+l*B+c*U,r[4]=o*A+a*w+l*z+c*W,r[8]=o*R+a*L+l*H+c*I,r[12]=o*b+a*P+l*V+c*N,r[1]=h*S+u*M+f*B+d*U,r[5]=h*A+u*w+f*z+d*W,r[9]=h*R+u*L+f*H+d*I,r[13]=h*b+u*P+f*V+d*N,r[2]=g*S+x*M+p*B+m*U,r[6]=g*A+x*w+p*z+m*W,r[10]=g*R+x*L+p*H+m*I,r[14]=g*b+x*P+p*V+m*N,r[3]=_*S+y*M+v*B+T*U,r[7]=_*A+y*w+v*z+T*W,r[11]=_*R+y*L+v*H+T*I,r[15]=_*b+y*P+v*V+T*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,y=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,T=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,S=e*_+n*y+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=_*A,t[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*A,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*m+n*l*m)*A,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,t[4]=y*A,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*A,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*m-e*u*m)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=T*A,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*p+e*u*p)*A,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,_=l*c,y=l*h,v=l*u,T=n.x,S=n.y,A=n.z;return s[0]=(1-(x+m))*T,s[1]=(d+v)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+y)*A,s[9]=(p-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),a=Nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);let c=1/r,h=1/o,u=1/a;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===fi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===jo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===fi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===jo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Nr=new k,hi=new pe,jm=new k(0,0,0),Qm=new k(1,1,1),vs=new k,ll=new k,Tn=new k,zf=new pe,kf=new di,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kf.setFromEuler(this),this.setFromQuaternion(kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,Vf=new k,Fr=new di,qi=new pe,cl=new k,Go=new k,e0=new k,n0=new di,Hf=new k(1,0,0),Gf=new k(0,1,0),Wf=new k(0,0,1),Xf={type:"added"},i0={type:"removed"},Br={type:"childadded",child:null},Ph={type:"childremoved",child:null},ke=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new pi,n=new di,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Zt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Gf,t)}rotateZ(t){return this.rotateOnAxis(Wf,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Gf,t)}translateZ(t){return this.translateOnAxis(Wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cl.copy(t):cl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Go,cl,this.up):qi.lookAt(cl,Go,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(qi),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xf),Br.child=t,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i0),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xf),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new k(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new k,Yi=new k,Lh=new k,Zi=new k,Or=new k,zr=new k,qf=new k,Dh=new k,Uh=new k,Nh=new k,Fh=new de,Bh=new de,Oh=new de,bs=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Yi.subVectors(n,e),Lh.subVectors(t,e);let o=ui.dot(ui),a=ui.dot(Yi),l=ui.dot(Lh),c=Yi.dot(Yi),h=Yi.dot(Lh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fh.setScalar(0),Bh.setScalar(0),Oh.setScalar(0),Fh.fromBufferAttribute(t,e),Bh.fromBufferAttribute(t,n),Oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Yi.subVectors(t,e),ui.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),ui.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),zr.subVectors(r,n),Dh.subVectors(t,n);let l=Or.dot(Dh),c=zr.dot(Dh);if(l<=0&&c<=0)return e.copy(n);Uh.subVectors(t,s);let h=Or.dot(Uh),u=zr.dot(Uh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Or,o);Nh.subVectors(t,r);let d=Or.dot(Nh),g=zr.dot(Nh);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(zr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return qf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(qf,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Or,o).addScaledVector(zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},hl={h:0,s:0,l:0};function zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Tu(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zh(o,r,t+1/3),this.g=zh(o,r,t),this.b=zh(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return oe.workingToColorSpace(Je.copy(this),t),Math.round(te(Je.r*255,0,255))*65536+Math.round(te(Je.g*255,0,255))*256+Math.round(te(Je.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Pe){oe.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(hl);let n=Yo(ys.h,hl.h,e),s=Yo(ys.s,hl.s,e),r=Yo(ys.l,hl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Jt;Jt.NAMES=Yd;var s0=0,Ki=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=nr,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Rl,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Al&&(n.blendSrc=this.blendSrc),this.blendDst!==Rl&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Li=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new k,ul=new ft,r0=0,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ul.fromBufferAttribute(this,e),ul.applyMatrix3(t),this.setXY(e,ul.x,ul.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kh&&(t.usage=this.usage),t}};var ia=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},o0=0,zn=new pe,kh=new ke,kr=new k,wn=new ws,Wo=new ws,Be=new k,Kt=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(wn.min,Wo.min),wn.expandByPoint(Be),Be.addVectors(wn.max,Wo.max),wn.expandByPoint(Be)):(wn.expandByPoint(Wo.min),wn.expandByPoint(Wo.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(kr.fromBufferAttribute(t,c),Be.add(kr)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new k,l[R]=new k;let c=new k,h=new k,u=new k,f=new ft,d=new ft,g=new ft,x=new k,p=new k;function m(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[R].add(x),a[b].add(x),a[M].add(x),l[R].add(p),l[b].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,b=_.length;R<b;++R){let M=_[R],w=M.start,L=M.count;for(let P=w,B=w+L;P<B;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new k,v=new k,T=new k,S=new k;function A(R){T.fromBufferAttribute(s,R),S.copy(T);let b=a[R];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(S,b);let w=v.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,w)}for(let R=0,b=_.length;R<b;++R){let M=_[R],w=M.start,L=M.count;for(let P=w,B=w+L;P<B;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new _e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yf=new pe,Qs=new ea,fl=new rr,Zf=new k,dl=new k,pl=new k,ml=new k,Vh=new k,gl=new k,Jf=new k,xl=new k,re=class extends ke{constructor(t=new Kt,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Vh.fromBufferAttribute(u,t),o?gl.addScaledVector(Vh,h):gl.addScaledVector(Vh.sub(e),h))}e.add(gl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(fl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(fl,Zf)===null||Qs.origin.distanceToSquared(Zf)>(t.far-t.near)**2))&&(Yf.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let S=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=_l(this,m,t,n,c,h,u,S,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=_l(this,o,t,n,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let S=v,A=v+1,R=v+2;s=_l(this,m,t,n,c,h,u,S,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,y=p+1,v=p+2;s=_l(this,o,t,n,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function a0(i,t,e,n,s,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===En,a),l===null)return null;xl.copy(a),xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:i}}function _l(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,dl),i.getVertexPosition(l,pl),i.getVertexPosition(c,ml);let h=a0(i,t,e,n,dl,pl,ml,Jf);if(h){let u=new k;bs.getBarycoord(Jf,dl,pl,ml,u),s&&(h.uv=bs.getInterpolatedAttribute(s,a,l,c,u,new ft)),r&&(h.uv1=bs.getInterpolatedAttribute(r,a,l,c,u,new ft)),o&&(h.normal=bs.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};bs.getNormal(dl,pl,ml,f.normal),h.face=f,h.barycoord=u}return h}var gn=class i extends Kt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(x,p,m,_,y,v,T,S,A,R,b){let M=v/A,w=T/R,L=v/2,P=T/2,B=S/2,z=A+1,H=R+1,V=0,U=0,W=new k;for(let I=0;I<H;I++){let N=I*w-P;for(let O=0;O<z;O++){let Y=O*M-L;W[x]=Y*_,W[p]=N*y,W[m]=B,c.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(O/A),u.push(1-I/R),V+=1}}for(let I=0;I<R;I++)for(let N=0;N<A;N++){let O=f+N+z*I,Y=f+N+z*(I+1),Z=f+(N+1)+z*(I+1),Q=f+(N+1)+z*I;l.push(O,Y,Q),l.push(Y,Z,Q),U+=6}a.addGroup(d,U,b),d+=U,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let s in n)t[s]=n[s]}return t}function l0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Zd={clone:pr,merge:en},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ji=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new k,$f=new ft,Kf=new ft,$e=class extends ji{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,$f,Kf),e.subVectors(Kf,$f)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vr=-90,Hr=1,Ul=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Vr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new $e(Vr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new $e(Vr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new $e(Vr,Hr,t,e);a.layers=this.layers,this.add(a);let l=new $e(Vr,Hr,t,e);l.layers=this.layers,this.add(l);let c=new $e(Vr,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ra=class extends Qe{constructor(t=[],e=ur,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nl=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:mi});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=je),new Ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ne=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},u0={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Qi=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var or=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ke,h=Ke,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hh=new k,f0=new k,d0=new Zt,Ii=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hh.subVectors(n,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Hh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||d0.getNormalMatrix(t),s=this.coplanarPoint(Hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new rr,p0=new ft(.5,.5),vl=new k,Kr=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,m-g,T-_).normalize(),s[1].setComponents(c+o,d+h,m+g,T+_).normalize(),s[2].setComponents(c+a,d+u,m+x,T+y).normalize(),s[3].setComponents(c-a,d-u,m-x,T-y).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,m-p,T-v).normalize();else if(s[4].setComponents(c-l,d-f,m-p,T-v).normalize(),e===fi)s[5].setComponents(c+l,d+f,m+p,T+v).normalize();else if(e===jo)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=p0.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vl.x=s.normal.x>0?t.max.x:t.min.x,vl.y=s.normal.y>0?t.max.y:t.min.y,vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fl=class extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jf=new pe,jh=new ea,yl=new rr,Ml=new k,oa=class extends ke{constructor(t=new Kt,e=new Fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,t.ray.intersectsSphere(yl)===!1)return;jf.copy(s).invert(),jh.copy(t.ray).applyMatrix4(jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Ml.fromBufferAttribute(u,p),Qf(Ml,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ml.fromBufferAttribute(u,g),Qf(Ml,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qf(i,t,e,n,s,r,o){let a=jh.distanceSqToPoint(i);if(a<e){let l=new k;jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var aa=class extends Qe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ke,this.minFilter=Ke,this.generateMipmaps=!1,this.needsUpdate=!0}};var ts=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends Qe{constructor(t,e,n=Is,s,r,o,a=Ke,l=Ke,c,h=qr,u=1){if(h!==qr&&h!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ca=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ha=class i extends Kt{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,x=s+1,p=new k,m=new k;for(let _=0;_<=g;_++){let y=0,v=0,T=0,S=0;if(_<=n){let b=_/n,M=b*Math.PI/2;v=-h-t*Math.cos(M),T=t*Math.sin(M),S=-t*Math.cos(M),y=b*u}else if(_<=n+r){let b=(_-n)/r;v=-h+b*e,T=t,S=0,y=u+b*f}else{let b=(_-n-r)/n,M=b*Math.PI/2;v=h+t*Math.sin(M),T=t*Math.cos(M),S=t*Math.sin(M),y=u+f+b*u}let A=Math.max(0,Math.min(1,y/d)),R=0;_===0?R=.5/s:_===g&&(R=-.5/s);for(let b=0;b<=s;b++){let M=b/s,w=M*Math.PI*2,L=Math.sin(w),P=Math.cos(w);m.x=-T*P,m.y=v,m.z=T*L,a.push(m.x,m.y,m.z),p.set(-T*P,S,T*L),p.normalize(),l.push(p.x,p.y,p.z),c.push(M+R,A)}if(_>0){let b=(_-1)*x;for(let M=0;M<s;M++){let w=b+M,L=b+M+1,P=_*x+M,B=_*x+M+1;o.push(w,L,P),o.push(L,B,P)}}}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Vn=class i extends Kt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends Kt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function _(){let v=new k,T=new k,S=0,A=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,w=M*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,B=P*l+a,z=Math.sin(B),H=Math.cos(B);T.x=w*z,T.y=-M*n+p,T.z=w*H,u.push(T.x,T.y,T.z),v.set(z,A,H).normalize(),f.push(v.x,v.y,v.z),d.push(P,1-M),b.push(g++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],w=x[b+1][R],L=x[b+1][R+1],P=x[b][R+1];(t>0||b!==0)&&(h.push(M,w,P),S+=3),(e>0||b!==r-1)&&(h.push(w,L,P),S+=3)}c.addGroup(m,S,0),m+=S}function y(v){let T=g,S=new ft,A=new k,R=0,b=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let w=g;for(let L=0;L<=s;L++){let B=L/s*l+a,z=Math.cos(B),H=Math.sin(B);A.x=b*H,A.y=p*M,A.z=b*z,u.push(A.x,A.y,A.z),f.push(0,M,0),S.x=z*.5+.5,S.y=H*.5*M+.5,d.push(S.x,S.y),g++}for(let L=0;L<s;L++){let P=T+L,B=w+L;v===!0?h.push(B,B+1,P):h.push(B+1,B,P),R+=3}c.addGroup(m,R,v===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new pe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},jr=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bl=new k,Gh=new Au,Wh=new Au,Xh=new Au,Ol=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(bl.subVectors(s[0],s[1]).add(s[0]),c=bl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Gh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),Wh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),Xh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Wh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Xh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Gh.calc(l),Wh.calc(l),Xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function td(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function m0(i,t){let e=1-i;return e*e*t}function g0(i,t){return 2*(1-i)*i*t}function x0(i,t){return i*i*t}function Zo(i,t,e,n){return m0(i,t)+g0(i,e)+x0(i,n)}function _0(i,t){let e=1-i;return e*e*e*t}function v0(i,t){let e=1-i;return 3*e*e*i*t}function y0(i,t){return 3*(1-i)*i*i*t}function M0(i,t){return i*i*i*t}function Jo(i,t,e,n,s){return _0(i,t)+v0(i,e)+y0(i,n)+M0(i,s)}var es=class extends An{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends An{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y),Jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends An{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends An{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends An{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends An{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y),Zo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(td(a,l.x,c.x,h.x,u.x),td(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Qh=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Ol,CubicBezierCurve:es,CubicBezierCurve3:zl,EllipseCurve:jr,LineCurve:ua,LineCurve3:kl,QuadraticBezierCurve:fa,QuadraticBezierCurve3:Vl,SplineCurve:da}),Qr=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qh[s.type]().fromJSON(s))}return this}},Rn=class extends Qr{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new es(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ge=class extends Rn{constructor(t){super(t),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Rn().fromJSON(s))}return this}};function b0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=A0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return pa(r,o,e,a,l,c,0),o}function Jd(i,t,e,n,s){let r;if(s===O0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ed(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ed(o/n|0,i[o],i[o+1],r);return r&&to(r,r.next)&&(ga(r),r=r.next),r}function ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(to(e,e.next)||Me(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&L0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?T0(i,n,s,r):S0(i)){t.push(l.i,i.i,c.i),ga(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=w0(ar(i),t),pa(i,t,e,n,s,r,2)):o===2&&E0(i,t,e,n,s,r):pa(ar(i),t,e,n,s,r,1);break}}}function S0(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Xo(s,a,r,l,o,c,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function T0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Me(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),p=Math.max(h,u,f),m=tu(d,g,t,e,n),_=tu(x,p,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Xo(a,h,l,u,c,f,y.x,y.y)&&Me(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Xo(a,h,l,u,c,f,v.x,v.y)&&Me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Xo(a,h,l,u,c,f,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Xo(a,h,l,u,c,f,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function w0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!to(n,s)&&Kd(n,e,e.next,s)&&ma(n,s)&&ma(s,n)&&(t.push(n.i,e.i,s.i),ga(e),ga(e.next),e=i=s),e=e.next}while(e!==i);return ar(e)}function E0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N0(o,a)){let l=jd(o,a);o=ar(o,o.next),l=ar(l,l.next),pa(o,t,e,n,s,r,0),pa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function A0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Jd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(U0(c))}s.sort(R0);for(let r=0;r<s.length;r++)e=C0(s[r],e);return e}function R0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function C0(i,t){let e=I0(i,t);if(!e)return t;let n=jd(e,i);return ar(n,n.next),ar(e,e.next)}function I0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(to(i,e))return e;do{if(to(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$d(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ma(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&P0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function P0(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function L0(i,t,e,n){let s=i;do s.z===0&&(s.z=tu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,D0(s)}function D0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function tu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function U0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $d(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Xo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&$d(i,t,e,n,s,r,o,a)}function N0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!F0(i,t)&&(ma(i,t)&&ma(t,i)&&B0(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||to(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function to(i,t){return i.x===t.x&&i.y===t.y}function Kd(i,t,e,n){let s=Tl(Me(i,t,e)),r=Tl(Me(i,t,n)),o=Tl(Me(e,n,i)),a=Tl(Me(e,n,t));return!!(s!==r&&o!==a||s===0&&Sl(i,e,t)||r===0&&Sl(i,n,t)||o===0&&Sl(e,i,n)||a===0&&Sl(e,t,n))}function Sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tl(i){return i>0?1:i<0?-1:0}function F0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function B0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jd(i,t){let e=eu(i.i,i.x,i.y),n=eu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ed(i,t,e,n){let s=eu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nu=class{static triangulate(t,e,n=2){return b0(t,e,n)}},Pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nd(t),id(n,t);let o=t.length;e.forEach(nd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,id(n,e[l]);let a=nu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xn=class i extends Kt{constructor(t=new Ge([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:z0,y,v=!1,T,S,A,R;m&&(y=m.getSpacedPoints(h),v=!0,f=!1,T=m.computeFrenetFrames(h,!1),S=new k,A=new k,R=new k),f||(p=0,d=0,g=0,x=0);let b=a.extractPoints(c),M=b.shape,w=b.holes;if(!Pi.isClockWise(M)){M=M.reverse();for(let lt=0,tt=w.length;lt<tt;lt++){let st=w[lt];Pi.isClockWise(st)&&(w[lt]=st.reverse())}}function P(lt){let st=10000000000000001e-36,rt=lt[0];for(let mt=1;mt<=lt.length;mt++){let ut=mt%lt.length,gt=lt[ut],kt=gt.x-rt.x,Ot=gt.y-rt.y,D=kt*kt+Ot*Ot,E=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(rt.x),Math.abs(rt.y)),K=st*E*E;if(D<=K){lt.splice(ut,1),mt--;continue}rt=gt}}P(M),w.forEach(P);let B=w.length,z=M;for(let lt=0;lt<B;lt++){let tt=w[lt];M=M.concat(tt)}function H(lt,tt,st){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(tt,st)}let V=M.length;function U(lt,tt,st){let rt,mt,ut,gt=lt.x-tt.x,kt=lt.y-tt.y,Ot=st.x-lt.x,D=st.y-lt.y,E=gt*gt+kt*kt,K=gt*D-kt*Ot;if(Math.abs(K)>Number.EPSILON){let it=Math.sqrt(E),dt=Math.sqrt(Ot*Ot+D*D),ot=tt.x-kt/it,Ut=tt.y+gt/it,Mt=st.x-D/dt,Lt=st.y+Ot/dt,Pt=((Mt-ot)*D-(Lt-Ut)*Ot)/(gt*D-kt*Ot);rt=ot+gt*Pt-lt.x,mt=Ut+kt*Pt-lt.y;let _t=rt*rt+mt*mt;if(_t<=2)return new ft(rt,mt);ut=Math.sqrt(_t/2)}else{let it=!1;gt>Number.EPSILON?Ot>Number.EPSILON&&(it=!0):gt<-Number.EPSILON?Ot<-Number.EPSILON&&(it=!0):Math.sign(kt)===Math.sign(D)&&(it=!0),it?(rt=-kt,mt=gt,ut=Math.sqrt(E)):(rt=gt,mt=kt,ut=Math.sqrt(E/2))}return new ft(rt/ut,mt/ut)}let W=[];for(let lt=0,tt=z.length,st=tt-1,rt=lt+1;lt<tt;lt++,st++,rt++)st===tt&&(st=0),rt===tt&&(rt=0),W[lt]=U(z[lt],z[st],z[rt]);let I=[],N,O=W.concat();for(let lt=0,tt=B;lt<tt;lt++){let st=w[lt];N=[];for(let rt=0,mt=st.length,ut=mt-1,gt=rt+1;rt<mt;rt++,ut++,gt++)ut===mt&&(ut=0),gt===mt&&(gt=0),N[rt]=U(st[rt],st[ut],st[gt]);I.push(N),O=O.concat(N)}let Y;if(p===0)Y=Pi.triangulateShape(z,w);else{let lt=[],tt=[];for(let st=0;st<p;st++){let rt=st/p,mt=d*Math.cos(rt*Math.PI/2),ut=g*Math.sin(rt*Math.PI/2)+x;for(let gt=0,kt=z.length;gt<kt;gt++){let Ot=H(z[gt],W[gt],ut);ct(Ot.x,Ot.y,-mt),rt===0&&lt.push(Ot)}for(let gt=0,kt=B;gt<kt;gt++){let Ot=w[gt];N=I[gt];let D=[];for(let E=0,K=Ot.length;E<K;E++){let it=H(Ot[E],N[E],ut);ct(it.x,it.y,-mt),rt===0&&D.push(it)}rt===0&&tt.push(D)}}Y=Pi.triangulateShape(lt,tt)}let Z=Y.length,Q=g+x;for(let lt=0;lt<V;lt++){let tt=f?H(M[lt],O[lt],Q):M[lt];v?(A.copy(T.normals[0]).multiplyScalar(tt.x),S.copy(T.binormals[0]).multiplyScalar(tt.y),R.copy(y[0]).add(A).add(S),ct(R.x,R.y,R.z)):ct(tt.x,tt.y,0)}for(let lt=1;lt<=h;lt++)for(let tt=0;tt<V;tt++){let st=f?H(M[tt],O[tt],Q):M[tt];v?(A.copy(T.normals[lt]).multiplyScalar(st.x),S.copy(T.binormals[lt]).multiplyScalar(st.y),R.copy(y[lt]).add(A).add(S),ct(R.x,R.y,R.z)):ct(st.x,st.y,u/h*lt)}for(let lt=p-1;lt>=0;lt--){let tt=lt/p,st=d*Math.cos(tt*Math.PI/2),rt=g*Math.sin(tt*Math.PI/2)+x;for(let mt=0,ut=z.length;mt<ut;mt++){let gt=H(z[mt],W[mt],rt);ct(gt.x,gt.y,u+st)}for(let mt=0,ut=w.length;mt<ut;mt++){let gt=w[mt];N=I[mt];for(let kt=0,Ot=gt.length;kt<Ot;kt++){let D=H(gt[kt],N[kt],rt);v?ct(D.x,D.y+y[h-1].y,y[h-1].x+st):ct(D.x,D.y,u+st)}}}X(),q();function X(){let lt=s.length/3;if(f){let tt=0,st=V*tt;for(let rt=0;rt<Z;rt++){let mt=Y[rt];at(mt[2]+st,mt[1]+st,mt[0]+st)}tt=h+p*2,st=V*tt;for(let rt=0;rt<Z;rt++){let mt=Y[rt];at(mt[0]+st,mt[1]+st,mt[2]+st)}}else{for(let tt=0;tt<Z;tt++){let st=Y[tt];at(st[2],st[1],st[0])}for(let tt=0;tt<Z;tt++){let st=Y[tt];at(st[0]+V*h,st[1]+V*h,st[2]+V*h)}}n.addGroup(lt,s.length/3-lt,0)}function q(){let lt=s.length/3,tt=0;nt(z,tt),tt+=z.length;for(let st=0,rt=w.length;st<rt;st++){let mt=w[st];nt(mt,tt),tt+=mt.length}n.addGroup(lt,s.length/3-lt,1)}function nt(lt,tt){let st=lt.length;for(;--st>=0;){let rt=st,mt=st-1;mt<0&&(mt=lt.length-1);for(let ut=0,gt=h+p*2;ut<gt;ut++){let kt=V*ut,Ot=V*(ut+1),D=tt+rt+kt,E=tt+mt+kt,K=tt+mt+Ot,it=tt+rt+Ot;yt(D,E,K,it)}}}function ct(lt,tt,st){l.push(lt),l.push(tt),l.push(st)}function at(lt,tt,st){Xt(lt),Xt(tt),Xt(st);let rt=s.length/3,mt=_.generateTopUV(n,s,rt-3,rt-2,rt-1);F(mt[0]),F(mt[1]),F(mt[2])}function yt(lt,tt,st,rt){Xt(lt),Xt(tt),Xt(rt),Xt(tt),Xt(st),Xt(rt);let mt=s.length/3,ut=_.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);F(ut[0]),F(ut[1]),F(ut[3]),F(ut[1]),F(ut[2]),F(ut[3])}function Xt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function F(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return k0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qh[s.type]().fromJSON(s)),new i(n,t.options)}},z0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-u),new ft(f,1-g),new ft(x,1-m)]:[new ft(a,1-l),new ft(h,1-u),new ft(d,1-g),new ft(p,1-m)]}};function k0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hn=class i extends Kt{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,f=new ft,d=new k,g=new k,x=new k,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*s,v=Math.sin(y),T=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),a.push(f.x,f.y);let A=l[3*S+0]*v,R=l[3*S+1],b=l[3*S+0]*T;c.push(A,R,b)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,T=v,S=v+t.length,A=v+t.length+1,R=v+1;r.push(T,S,R),r.push(A,R,S)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var lr=class i extends Kt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),T=_+1+c*(m+1),S=_+1+c*m;d.push(y,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Es=class i extends Kt{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new k,g=new ft;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let _=m+p,y=_,v=_+n+1,T=_+n+2,S=_+1;a.push(y,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xa=class i extends Kt{constructor(t=new Ge([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Pi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Pi.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=Pi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],y=_[0]+u,v=_[1]+u,T=_[2]+u;n.push(y,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return V0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function V0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ln=class i extends Kt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(S+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],v=h[m][_],T=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&d.push(y,v,S),(m!==n-1||l<Math.PI)&&d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var As=class i extends Kt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Oe=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hl=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function H0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-n;break;case Jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,l=2*n-e;break;case Jh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,v=d*p-d*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+_*o[c+T]+y*o[l+T]+v*o[u+T];return r}},Xl=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ql=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wl(e,this.TimeBufferType),this.values=wl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wl(t.times,Array),values:wl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&H0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Il;var Rs=class extends Cn{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=$o;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)di.slerpFlat(r,0,o,c-a,o,c,l);return r}},_a=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Cn{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=$o;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qd=new Kl,jl=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ya=class extends va{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},qh=new pe,sd=new k,rd=new k,iu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hr=class extends ji{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},su=class extends iu{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ql=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ru="\\[\\]\\.:\\/",G0=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",W0="[^"+Ru.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",Cu),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),Z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),J0=new RegExp("^"+X0+q0+Y0+Z0+"$"),$0=["material","materials","bones","map"],ru=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(t){let e=J0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=ru;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ly=new Float32Array(1);function Iu(i,t,e,n){let s=K0(n);switch(e){case xu:return i*t;case vu:return i*t/s.components*s.byteLength;case pc:return i*t/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case mc:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case gc:return i*t*4/s.components*s.byteLength;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:case yc:return Math.max(i,16)*Math.max(t,8)/4;case xc:case vc:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oc:case zc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case gi:case du:return{byteLength:1,components:1};case io:case pu:case so:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case Is:case uc:case Xn:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`struct PhysicalMaterial {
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
}`,r1=`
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W1=`float getShadowMask() {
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
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:fg,aomap_pars_fragment:dg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:xg,bsdfs:_g,iridescence_fragment:vg,bumpmap_pars_fragment:yg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Tg,color_fragment:wg,color_pars_fragment:Eg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,cube_uv_reflection_fragment:Ig,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ug,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:Bg,envmap_fragment:Og,envmap_common_pars_fragment:zg,envmap_pars_fragment:kg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:jg,envmap_vertex:Hg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:$g,lights_pars_begin:Kg,lights_toon_fragment:Qg,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:o1,lights_fragment_end:a1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:u1,map_fragment:f1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:x1,morphinstance_vertex:_1,morphcolor_vertex:v1,morphnormal_vertex:y1,morphtarget_pars_vertex:M1,morphtarget_vertex:b1,normal_fragment_begin:S1,normal_fragment_maps:T1,normal_pars_fragment:w1,normal_pars_vertex:E1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:L1,opaque_fragment:D1,packing:U1,premultiplied_alpha_fragment:N1,project_vertex:F1,dithering_fragment:B1,dithering_pars_fragment:O1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:H1,shadowmap_vertex:G1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:$1,tonemapping_fragment:K1,tonemapping_pars_fragment:j1,transmission_fragment:Q1,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:fx,distanceRGBA_vert:dx,distanceRGBA_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:bx,meshmatcap_vert:Sx,meshmatcap_frag:Tx,meshnormal_vert:wx,meshnormal_frag:Ex,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Ix,meshtoon_vert:Px,meshtoon_frag:Lx,points_vert:Dx,points_frag:Ux,shadow_vert:Nx,shadow_frag:Fx,sprite_vert:Bx,sprite_frag:Ox},wt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ui={basic:{uniforms:en([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:en([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:en([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:en([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:en([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:en([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:en([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:en([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:en([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:en([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:en([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:en([wt.common,wt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:en([wt.lights,wt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ui.physical={uniforms:en([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Xc={r:0,b:0,g:0},mr=new pi,zx=new pe;function kx(i,t,e,n,s,r,o){let a=new Jt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,T=g(y);T===null?m(a,l):T&&T.isColor&&(m(T,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===Ma)?(h===void 0&&(h=new re(new gn(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:pr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mr.copy(v.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(mr)),h.material.toneMapped=oe.getTransfer(T.colorSpace)!==ue,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new re(new lr(2,2),new Ve({name:"BackgroundMaterial",uniforms:pr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(T.colorSpace)!==ue,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(Xc,Eu(i)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:p,dispose:_}}function Vx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,w,L,P,B){let z=!1,H=u(P,L,w);r!==H&&(r=H,c(r.object)),z=d(M,P,L,B),z&&g(M,P,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(M,w,L,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,w,L){let P=L.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let z=B[w.id];z===void 0&&(z={},B[w.id]=z);let H=z[P];return H===void 0&&(H=f(l()),z[P]=H),H}function f(M){let w=[],L=[],P=[];for(let B=0;B<e;B++)w[B]=0,L[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,w,L,P){let B=r.attributes,z=w.attributes,H=0,V=L.getAttributes();for(let U in V)if(V[U].location>=0){let I=B[U],N=z[U];if(N===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),I===void 0||I.attribute!==N||N&&I.data!==N.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function g(M,w,L,P){let B={},z=w.attributes,H=0,V=L.getAttributes();for(let U in V)if(V[U].location>=0){let I=z[U];I===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(I=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(I=M.instanceColor));let N={};N.attribute=I,I&&I.data&&(N.data=I.data),B[U]=N,H++}r.attributes=B,r.attributesNum=H,r.index=P}function x(){let M=r.newAttributes;for(let w=0,L=M.length;w<L;w++)M[w]=0}function p(M){m(M,0)}function m(M,w){let L=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;L[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),B[M]!==w&&(i.vertexAttribDivisor(M,w),B[M]=w)}function _(){let M=r.newAttributes,w=r.enabledAttributes;for(let L=0,P=w.length;L<P;L++)w[L]!==M[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function y(M,w,L,P,B,z,H){H===!0?i.vertexAttribIPointer(M,w,L,B,z):i.vertexAttribPointer(M,w,L,P,B,z)}function v(M,w,L,P){x();let B=P.attributes,z=L.getAttributes(),H=w.defaultAttributeValues;for(let V in z){let U=z[V];if(U.location>=0){let W=B[V];if(W===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let I=W.normalized,N=W.itemSize,O=t.get(W);if(O===void 0)continue;let Y=O.buffer,Z=O.type,Q=O.bytesPerElement,X=Z===i.INT||Z===i.UNSIGNED_INT||W.gpuType===uc;if(W.isInterleavedBufferAttribute){let q=W.data,nt=q.stride,ct=W.offset;if(q.isInstancedInterleavedBuffer){for(let at=0;at<U.locationSize;at++)m(U.location+at,q.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let at=0;at<U.locationSize;at++)p(U.location+at);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let at=0;at<U.locationSize;at++)y(U.location+at,N/U.locationSize,Z,I,nt*Q,(ct+N/U.locationSize*at)*Q,X)}else{if(W.isInstancedBufferAttribute){for(let q=0;q<U.locationSize;q++)m(U.location+q,W.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let q=0;q<U.locationSize;q++)p(U.location+q);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let q=0;q<U.locationSize;q++)y(U.location+q,N/U.locationSize,Z,I,N*Q,N/U.locationSize*q*Q,X)}}else if(H!==void 0){let I=H[V];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(U.location,I);break;case 3:i.vertexAttrib3fv(U.location,I);break;case 4:i.vertexAttrib4fv(U.location,I);break;default:i.vertexAttrib1fv(U.location,I)}}}}_()}function T(){R();for(let M in n){let w=n[M];for(let L in w){let P=w[L];for(let B in P)h(P[B].object),delete P[B];delete w[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let w=n[M.id];for(let L in w){let P=w[L];for(let B in P)h(P[B].object),delete P[B];delete w[L]}delete n[M.id]}function A(M){for(let w in n){let L=n[w];if(L[M.id]===void 0)continue;let P=L[M.id];for(let B in P)h(P[B].object),delete P[B];delete L[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Hx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Gx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===so&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==gi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Xn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function Wx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ii,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,v=m.clippingState||null;l.value=v,v=h(g,f,y,d);for(let T=0;T!==y;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Xx(i){let t=new WeakMap;function e(o,a){return a===no?o.mapping=ur:a===cc&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===no||a===cc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Nl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lo=4,tp=[.125,.215,.35,.446,.526,.582],_r=20,Pu=new hr,ep=new Jt,Lu=null,Du=0,Uu=0,Nu=!1,xr=(1+Math.sqrt(5))/2,ao=1/xr,np=[new k(-xr,ao,0),new k(xr,ao,0),new k(-ao,0,xr),new k(ao,0,xr),new k(0,xr,-ao),new k(0,xr,ao),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],qx=new k,ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=qx}=r;Lu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lu,Du,Uu),this._renderer.xr.enabled=Nu,t.scissorTest=!1,qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:so,format:tn,colorSpace:sr,depthBuffer:!1},s=ip(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ip(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yx(r)),this._blurMaterial=Zx(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Pu)}_sceneToCubeUV(t,e,n,s,r){let l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ep),u.toneMapping=ns,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Li({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),p=new re(new gn,x),m=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(ep),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;qc(s,v*T,y>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ur||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;qc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=np[(s-r-1)%np.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_r-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):_r;p>_r&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${_r}`);let m=[],_=0;for(let A=0;A<_r;++A){let R=A/x,b=Math.exp(-R*R/2);m.push(b),A===0?_+=b:A<p&&(_+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let v=this._sizeLods[s],T=3*v*(s>y-lo?s-y+lo:0),S=4*(this._cubeSize-v);qc(e,T,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Pu)}};function Yx(i){let t=[],e=[],n=[],s=i,r=i-lo+1+tp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-lo?l=tp[o-i+lo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*d),y=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,R=S>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(b,x*g*S),y.set(f,p*g*S);let M=[S,S,S,S,S,S];v.set(M,m*g*S)}let T=new Kt;T.setAttribute("position",new _e(_,x)),T.setAttribute("uv",new _e(y,p)),T.setAttribute("faceIndex",new _e(v,m)),t.push(T),s>lo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ip(i,t,e){let n=new kn(i,t,e);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zx(i,t,e){let n=new Float32Array(_r),s=new k(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xu(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function sp(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xu(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function rp(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Xu(){return`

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
	`}function Jx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===no||l===cc,h=l===ur||l===fr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ho(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ho(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $x(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kx(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let T=_[y+0],S=_[y+1],A=_[y+2];f.push(T,S,S,A,A,T)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let T=y+0,S=y+1,A=y+2;f.push(T,S,S,A,A,T)}}else return;let p=new(wu(f)?sa:ia)(f,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function jx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*x[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*u),A=new ta(S,v,T,u);A.type=Xn,A.needsUpdate=!0;let R=y*4;for(let M=0;M<u;M++){let w=p[M],L=m[M],P=_[M],B=v*T*4*M;for(let z=0;z<w.count;z++){let H=z*R;d===!0&&(s.fromBufferAttribute(w,z),S[B+H+0]=s.x,S[B+H+1]=s.y,S[B+H+2]=s.z,S[B+H+3]=0),g===!0&&(s.fromBufferAttribute(L,z),S[B+H+4]=s.x,S[B+H+5]=s.y,S[B+H+6]=s.z,S[B+H+7]=0),x===!0&&(s.fromBufferAttribute(P,z),S[B+H+8]=s.x,S[B+H+9]=s.y,S[B+H+10]=s.z,S[B+H+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ft(v,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function e_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Tp=new Qe,op=new la(1,1),wp=new ta,Ep=new Dl,Ap=new ra,ap=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=lp[t];e===void 0&&(e=new Int32Array(t),lp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;up.set(n),i.uniformMatrix2fv(this.addr,!1,up),De(e,n)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;hp.set(n),i.uniformMatrix3fv(this.addr,!1,hp),De(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),De(e,n)}}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(op.compareFunction=bu,r=op):r=Tp,e.setTexture2D(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ep,s)}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ap,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wp,s)}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}function b_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function T_(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function w_(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function E_(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A_(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R_(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C_(i,t){i.uniform1iv(this.addr,t)}function I_(i,t){i.uniform2iv(this.addr,t)}function P_(i,t){i.uniform3iv(this.addr,t)}function L_(i,t){i.uniform4iv(this.addr,t)}function D_(i,t){i.uniform1uiv(this.addr,t)}function U_(i,t){i.uniform2uiv(this.addr,t)}function N_(i,t){i.uniform3uiv(this.addr,t)}function F_(i,t){i.uniform4uiv(this.addr,t)}function B_(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Tp,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ep,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ap,r[o])}function k_(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wp,r[o])}function V_(i){switch(i){case 5126:return b_;case 35664:return S_;case 35665:return T_;case 35666:return w_;case 35674:return E_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return I_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return U_;case 36295:return N_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}var Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M_(e.type)}},Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function fp(i,t){i.seq.push(t),i.map[t.id]=t}function H_(i,t,e){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fp(e,c===void 0?new Bu(a,i,t):new Ou(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new zu(a),fp(e,u)),e=u}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);H_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G_=37297,W_=0;function X_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pp=new Zt;function q_(i){oe._getMatrix(pp,oe.workingColorSpace,i);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+X_(i.getShaderSource(t),a)}else return r}function Y_(i,t){let e=q_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z_(i,t){let e;switch(t){case Rd:e="Linear";break;case Cd:e="Reinhard";break;case Id:e="Cineon";break;case lc:e="ACESFilmic";break;case Ld:e="AgX";break;case Dd:e="Neutral";break;case Pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yc=new k;function J_(){oe.getLuminanceCoefficients(Yc);let i=Yc.x.toFixed(4),t=Yc.y.toFixed(4),e=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function K_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Aa(i){return i!==""}function gp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(i){return i.replace(Q_,ev)}var tv=new Map;function ev(i,t){let e=Qt[t];if(e===void 0){let n=tv.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ku(e)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(nv,iv)}function iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function rv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ov(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fr:t="ENVMAP_MODE_REFRACTION";break}return t}function av(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uu:t="ENVMAP_BLENDING_MULTIPLY";break;case Ed:t="ENVMAP_BLENDING_MIX";break;case Ad:t="ENVMAP_BLENDING_ADD";break}return t}function lv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sv(e),c=rv(e),h=ov(e),u=av(e),f=lv(e),d=$_(e),g=K_(r),x=s.createProgram(),p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),m.length>0&&(m+=`
`)):(p=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),m=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ns?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),J_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=ku(o),o=gp(o,e),o=xp(o,e),a=ku(a),a=gp(a,e),a=xp(a,e),o=_p(o),a=_p(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+p+o,v=_+m+a,T=dp(s,s.VERTEX_SHADER,y),S=dp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(S)||"",z=L.trim(),H=P.trim(),V=B.trim(),U=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let I=mp(s,T,"vertex"),N=mp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+I+`
`+N)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||V==="")&&(W=!1);W&&(w.diagnostics={runnable:U,programLog:z,vertexShader:{log:H,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(T),s.deleteShader(S),R=new co(s,x),b=j_(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,G_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var hv=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hu(t),e.set(t,n)),n}},Hu=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function uv(i,t,e,n,s,r,o){let a=new na,l=new Vu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,w,L,P){let B=L.fog,z=P.geometry,H=b.isMeshStandardMaterial?L.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),U=V&&V.mapping===Ma?V.image.height:null,W=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let I=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,N=I!==void 0?I.length:0,O=0;z.morphAttributes.position!==void 0&&(O=1),z.morphAttributes.normal!==void 0&&(O=2),z.morphAttributes.color!==void 0&&(O=3);let Y,Z,Q,X;if(W){let se=Ui[W];Y=se.vertexShader,Z=se.fragmentShader}else Y=b.vertexShader,Z=b.fragmentShader,l.update(b),Q=l.getVertexShaderID(b),X=l.getFragmentShaderID(b);let q=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),ct=P.isInstancedMesh===!0,at=P.isBatchedMesh===!0,yt=!!b.map,Xt=!!b.matcap,F=!!V,lt=!!b.aoMap,tt=!!b.lightMap,st=!!b.bumpMap,rt=!!b.normalMap,mt=!!b.displacementMap,ut=!!b.emissiveMap,gt=!!b.metalnessMap,kt=!!b.roughnessMap,Ot=b.anisotropy>0,D=b.clearcoat>0,E=b.dispersion>0,K=b.iridescence>0,it=b.sheen>0,dt=b.transmission>0,ot=Ot&&!!b.anisotropyMap,Ut=D&&!!b.clearcoatMap,Mt=D&&!!b.clearcoatNormalMap,Lt=D&&!!b.clearcoatRoughnessMap,Pt=K&&!!b.iridescenceMap,_t=K&&!!b.iridescenceThicknessMap,Et=it&&!!b.sheenColorMap,Ht=it&&!!b.sheenRoughnessMap,Nt=!!b.specularMap,Tt=!!b.specularColorMap,Yt=!!b.specularIntensityMap,G=dt&&!!b.transmissionMap,vt=dt&&!!b.thicknessMap,St=!!b.gradientMap,Ct=!!b.alphaMap,xt=b.alphaTest>0,ht=!!b.alphaHash,Ft=!!b.extensions,Gt=ns;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let ae={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Y,fragmentShader:Z,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:at,batchingColor:at&&P._colorsTexture!==null,instancing:ct,instancingColor:ct&&P.instanceColor!==null,instancingMorph:ct&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:sr,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:Xt,envMap:F,envMapMode:F&&V.mapping,envMapCubeUVHeight:U,aoMap:lt,lightMap:tt,bumpMap:st,normalMap:rt,displacementMap:f&&mt,emissiveMap:ut,normalMapObjectSpace:rt&&b.normalMapType===Bd,normalMapTangentSpace:rt&&b.normalMapType===Mu,metalnessMap:gt,roughnessMap:kt,anisotropy:Ot,anisotropyMap:ot,clearcoat:D,clearcoatMap:Ut,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Lt,dispersion:E,iridescence:K,iridescenceMap:Pt,iridescenceThicknessMap:_t,sheen:it,sheenColorMap:Et,sheenRoughnessMap:Ht,specularMap:Nt,specularColorMap:Tt,specularIntensityMap:Yt,transmission:dt,transmissionMap:G,thicknessMap:vt,gradientMap:St,opaque:b.transparent===!1&&b.blending===nr&&b.alphaToCoverage===!1,alphaMap:Ct,alphaTest:xt,alphaHash:ht,combine:b.combine,mapUv:yt&&x(b.map.channel),aoMapUv:lt&&x(b.aoMap.channel),lightMapUv:tt&&x(b.lightMap.channel),bumpMapUv:st&&x(b.bumpMap.channel),normalMapUv:rt&&x(b.normalMap.channel),displacementMapUv:mt&&x(b.displacementMap.channel),emissiveMapUv:ut&&x(b.emissiveMap.channel),metalnessMapUv:gt&&x(b.metalnessMap.channel),roughnessMapUv:kt&&x(b.roughnessMap.channel),anisotropyMapUv:ot&&x(b.anisotropyMap.channel),clearcoatMapUv:Ut&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(b.sheenRoughnessMap.channel),specularMapUv:Nt&&x(b.specularMap.channel),specularColorMapUv:Tt&&x(b.specularColorMap.channel),specularIntensityMapUv:Yt&&x(b.specularIntensityMap.channel),transmissionMapUv:G&&x(b.transmissionMap.channel),thicknessMapUv:vt&&x(b.thicknessMap.channel),alphaMapUv:Ct&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(rt||Ot),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(yt||Ct),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:P.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:O,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:ut&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gn,flipSided:b.side===We,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)M.push(w),M.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=g[b.type],w;if(M){let L=Ui[M];w=Zd.clone(L.uniforms)}else w=b.uniforms;return w}function T(b,M){let w;for(let L=0,P=h.length;L<P;L++){let B=h[L];if(B.cacheKey===M){w=B,++w.usedTimes;break}}return w===void 0&&(w=new cv(i,M,b,r),h.push(w)),w}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:R}}function fv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||dv),n.length>1&&n.sort(f||yp),s.length>1&&s.sort(f||yp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mp,i.set(n,[o])):s>=r.length?(o=new Mp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Jt};break;case"SpotLight":e={position:new k,direction:new k,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vv(i){let t=new mv,e=gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new pe,o=new pe;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,_=0,y=0,v=0,T=0,S=0,A=0;c.sort(_v);for(let b=0,M=c.length;b<M;b++){let w=c[b],L=w.color,P=w.intensity,B=w.distance,z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*P,u+=L.g*P,f+=L.b*P;else if(w.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(w.sh.coefficients[H],P);A++}else if(w.isDirectionalLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,U=e.get(w);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=w.shadow.matrix,_++}n.directional[d]=H,d++}else if(w.isSpotLight){let H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(L).multiplyScalar(P),H.distance=B,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,n.spot[x]=H;let V=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,V.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[x]=V.matrix,w.castShadow){let U=e.get(w);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=z,v++}x++}else if(w.isRectAreaLight){let H=t.get(w);H.color.copy(L).multiplyScalar(P),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=H,p++}else if(w.isPointLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){let V=w.shadow,U=e.get(w);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=H,g++}else if(w.isHemisphereLight){let H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(P),H.groundColor.copy(w.groundColor).multiplyScalar(P),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=A,n.version=xv++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function bp(i){let t=new vv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bp(i),t.set(s,[a])):r>=o.length?(a=new bp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`;function Sv(i,t,e){let n=new Kr,s=new ft,r=new ft,o=new de,a=new Hl({depthPacking:Fd}),l=new Gl,c={},h=e.maxTextureSize,u={[En]:We,[We]:En,[Gn]:Gn},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Mv,fragmentShader:bv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let m=this.type;this.render=function(S,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),L=i.state;L.setBlending(mi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=m!==Di&&this.type===Di,B=m===Di&&this.type!==Di;for(let z=0,H=S.length;z<H;z++){let V=S[z],U=V.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();if(s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y)),U.map===null||P===!0||B===!0){let N=this.type!==Di?{minFilter:Ke,magFilter:Ke}:{};U.map!==null&&U.map.dispose(),U.map=new kn(s.x,s.y,N),U.map.texture.name=V.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let I=U.getViewportCount();for(let N=0;N<I;N++){let O=U.getViewport(N);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),L.viewport(o),U.updateMatrices(V,N),n=U.getFrustum(),v(A,R,U.camera,V,this.type)}U.isPointLightShadow!==!0&&this.type===Di&&_(U,R),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,w)};function _(S,A){let R=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,R,d,x,null)}function y(S,A,R,b){let M=null,w=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)M=w;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=M.uuid,P=A.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let z=B[P];z===void 0&&(z=M.clone(),B[P]=z,A.addEventListener("dispose",T)),M=z}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Di?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=R}return M}function v(S,A,R,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Di)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let P=t.update(S),B=S.material;if(Array.isArray(B)){let z=P.groups;for(let H=0,V=z.length;H<V;H++){let U=z[H],W=B[U.materialIndex];if(W&&W.visible){let I=y(S,W,b,M);S.onBeforeShadow(i,S,A,R,P,I,U),i.renderBufferDirect(R,null,P,I,S,U),S.onAfterShadow(i,S,A,R,P,I,U)}}}else if(B.visible){let z=y(S,B,b,M);S.onBeforeShadow(i,S,A,R,P,z,null),i.renderBufferDirect(R,null,P,z,S,null),S.onAfterShadow(i,S,A,R,P,z,null)}}let L=S.children;for(let P=0,B=L.length;P<B;P++)v(L[P],A,R,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let R in c){let b=c[R],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Tv={[ec]:nc,[ic]:oc,[sc]:ac,[ir]:rc,[nc]:ec,[oc]:ic,[ac]:sc,[rc]:ir};function wv(i,t){function e(){let G=!1,vt=new de,St=null,Ct=new de(0,0,0,0);return{setMask:function(xt){St!==xt&&!G&&(i.colorMask(xt,xt,xt,xt),St=xt)},setLocked:function(xt){G=xt},setClear:function(xt,ht,Ft,Gt,ae){ae===!0&&(xt*=Gt,ht*=Gt,Ft*=Gt),vt.set(xt,ht,Ft,Gt),Ct.equals(vt)===!1&&(i.clearColor(xt,ht,Ft,Gt),Ct.copy(vt))},reset:function(){G=!1,St=null,Ct.set(-1,0,0,0)}}}function n(){let G=!1,vt=!1,St=null,Ct=null,xt=null;return{setReversed:function(ht){if(vt!==ht){let Ft=t.get("EXT_clip_control");ht?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),vt=ht;let Gt=xt;xt=null,this.setClear(Gt)}},getReversed:function(){return vt},setTest:function(ht){ht?q(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(ht){St!==ht&&!G&&(i.depthMask(ht),St=ht)},setFunc:function(ht){if(vt&&(ht=Tv[ht]),Ct!==ht){switch(ht){case ec:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=ht}},setLocked:function(ht){G=ht},setClear:function(ht){xt!==ht&&(vt&&(ht=1-ht),i.clearDepth(ht),xt=ht)},reset:function(){G=!1,St=null,Ct=null,xt=null,vt=!1}}}function s(){let G=!1,vt=null,St=null,Ct=null,xt=null,ht=null,Ft=null,Gt=null,ae=null;return{setTest:function(se){G||(se?q(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(se){vt!==se&&!G&&(i.stencilMask(se),vt=se)},setFunc:function(se,fn,rn){(St!==se||Ct!==fn||xt!==rn)&&(i.stencilFunc(se,fn,rn),St=se,Ct=fn,xt=rn)},setOp:function(se,fn,rn){(ht!==se||Ft!==fn||Gt!==rn)&&(i.stencilOp(se,fn,rn),ht=se,Ft=fn,Gt=rn)},setLocked:function(se){G=se},setClear:function(se){ae!==se&&(i.clearStencil(se),ae=se)},reset:function(){G=!1,vt=null,St=null,Ct=null,xt=null,ht=null,Ft=null,Gt=null,ae=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,_=null,y=null,v=null,T=null,S=null,A=new Jt(0,0,0),R=0,b=!1,M=null,w=null,L=null,P=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,V=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=V>=2);let W=null,I={},N=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),Y=new de().fromArray(N),Z=new de().fromArray(O);function Q(G,vt,St,Ct){let xt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(G,ht),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<St;Ft++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(vt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return ht}let X={};X[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(ir),st(!1),rt(ou),q(i.CULL_FACE),lt(mi);function q(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function nt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ct(G,vt){return u[G]!==vt?(i.bindFramebuffer(G,vt),u[G]=vt,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function at(G,vt){let St=d,Ct=!1;if(G){St=f.get(vt),St===void 0&&(St=[],f.set(vt,St));let xt=G.textures;if(St.length!==xt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ft=xt.length;ht<Ft;ht++)St[ht]=i.COLOR_ATTACHMENT0+ht;St.length=xt.length,Ct=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(St)}function yt(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let Xt={[Ts]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[hd]:i.FUNC_REVERSE_SUBTRACT};Xt[ud]=i.MIN,Xt[fd]=i.MAX;let F={[dd]:i.ZERO,[pd]:i.ONE,[md]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[vd]:i.DST_COLOR,[xd]:i.DST_ALPHA,[gd]:i.ONE_MINUS_SRC_COLOR,[Rl]:i.ONE_MINUS_SRC_ALPHA,[yd]:i.ONE_MINUS_DST_COLOR,[_d]:i.ONE_MINUS_DST_ALPHA,[bd]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(G,vt,St,Ct,xt,ht,Ft,Gt,ae,se){if(G===mi){x===!0&&(nt(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),G!==ld){if(G!==p||se!==b){if((m!==Ts||v!==Ts)&&(i.blendEquation(i.FUNC_ADD),m=Ts,v=Ts),se)switch(G){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lu:i.blendFunc(i.ONE,i.ONE);break;case cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,y=null,T=null,S=null,A.set(0,0,0),R=0,p=G,b=se}return}xt=xt||vt,ht=ht||St,Ft=Ft||Ct,(vt!==m||xt!==v)&&(i.blendEquationSeparate(Xt[vt],Xt[xt]),m=vt,v=xt),(St!==_||Ct!==y||ht!==T||Ft!==S)&&(i.blendFuncSeparate(F[St],F[Ct],F[ht],F[Ft]),_=St,y=Ct,T=ht,S=Ft),(Gt.equals(A)===!1||ae!==R)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ae),A.copy(Gt),R=ae),p=G,b=!1}function tt(G,vt){G.side===Gn?nt(i.CULL_FACE):q(i.CULL_FACE);let St=G.side===We;vt&&(St=!St),st(St),G.blending===nr&&G.transparent===!1?lt(mi):lt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ct=G.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ut(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function rt(G){G!==od?(q(i.CULL_FACE),G!==w&&(G===ou?i.cullFace(i.BACK):G===ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),w=G}function mt(G){G!==L&&(H&&i.lineWidth(G),L=G)}function ut(G,vt,St){G?(q(i.POLYGON_OFFSET_FILL),(P!==vt||B!==St)&&(i.polygonOffset(vt,St),P=vt,B=St)):nt(i.POLYGON_OFFSET_FILL)}function gt(G){G?q(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function kt(G){G===void 0&&(G=i.TEXTURE0+z-1),W!==G&&(i.activeTexture(G),W=G)}function Ot(G,vt,St){St===void 0&&(W===null?St=i.TEXTURE0+z-1:St=W);let Ct=I[St];Ct===void 0&&(Ct={type:void 0,texture:void 0},I[St]=Ct),(Ct.type!==G||Ct.texture!==vt)&&(W!==St&&(i.activeTexture(St),W=St),i.bindTexture(G,vt||X[G]),Ct.type=G,Ct.texture=vt)}function D(){let G=I[W];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(G){Y.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function Ht(G){Z.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Z.copy(G))}function Nt(G,vt){let St=c.get(vt);St===void 0&&(St=new WeakMap,c.set(vt,St));let Ct=St.get(G);Ct===void 0&&(Ct=i.getUniformBlockIndex(vt,G.name),St.set(G,Ct))}function Tt(G,vt){let Ct=c.get(vt).get(G);l.get(vt)!==Ct&&(i.uniformBlockBinding(vt,Ct,G.__bindingPointIndex),l.set(vt,Ct))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,I={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,_=null,y=null,v=null,T=null,S=null,A=new Jt(0,0,0),R=0,b=!1,M=null,w=null,L=null,P=null,B=null,Y.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:nt,bindFramebuffer:ct,drawBuffers:at,useProgram:yt,setBlending:lt,setMaterial:tt,setFlipSided:st,setCullFace:rt,setLineWidth:mt,setPolygonOffset:ut,setScissorTest:gt,activeTexture:kt,bindTexture:Ot,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:K,texImage2D:Pt,texImage3D:_t,updateUBOMapping:Nt,uniformBlockBinding:Tt,texStorage2D:Mt,texStorage3D:Lt,texSubImage2D:it,texSubImage3D:dt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Ut,scissor:Et,viewport:Ht,reset:Yt}}function Ev(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return d?new OffscreenCanvas(D,E):Qo("canvas")}function x(D,E,K){let it=1,dt=Ot(D);if((dt.width>K||dt.height>K)&&(it=K/Math.max(dt.width,dt.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ot=Math.floor(it*dt.width),Ut=Math.floor(it*dt.height);u===void 0&&(u=g(ot,Ut));let Mt=E?g(ot,Ut):u;return Mt.width=ot,Mt.height=Ut,Mt.getContext("2d").drawImage(D,0,0,ot,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ot+"x"+Ut+")."),Mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,E,K,it,dt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ot=E;if(E===i.RED&&(K===i.FLOAT&&(ot=i.R32F),K===i.HALF_FLOAT&&(ot=i.R16F),K===i.UNSIGNED_BYTE&&(ot=i.R8)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.R8UI),K===i.UNSIGNED_SHORT&&(ot=i.R16UI),K===i.UNSIGNED_INT&&(ot=i.R32UI),K===i.BYTE&&(ot=i.R8I),K===i.SHORT&&(ot=i.R16I),K===i.INT&&(ot=i.R32I)),E===i.RG&&(K===i.FLOAT&&(ot=i.RG32F),K===i.HALF_FLOAT&&(ot=i.RG16F),K===i.UNSIGNED_BYTE&&(ot=i.RG8)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RG8UI),K===i.UNSIGNED_SHORT&&(ot=i.RG16UI),K===i.UNSIGNED_INT&&(ot=i.RG32UI),K===i.BYTE&&(ot=i.RG8I),K===i.SHORT&&(ot=i.RG16I),K===i.INT&&(ot=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),K===i.UNSIGNED_INT&&(ot=i.RGB32UI),K===i.BYTE&&(ot=i.RGB8I),K===i.SHORT&&(ot=i.RGB16I),K===i.INT&&(ot=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),K===i.UNSIGNED_INT&&(ot=i.RGBA32UI),K===i.BYTE&&(ot=i.RGBA8I),K===i.SHORT&&(ot=i.RGBA16I),K===i.INT&&(ot=i.RGBA32I)),E===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),E===i.RGBA){let Ut=dt?Ko:oe.getTransfer(it);K===i.FLOAT&&(ot=i.RGBA32F),K===i.HALF_FLOAT&&(ot=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ot=Ut===ue?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(D,E){let K;return D?E===null||E===Is||E===ro?K=i.DEPTH24_STENCIL8:E===Xn?K=i.DEPTH32F_STENCIL8:E===io&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Is||E===ro?K=i.DEPTH_COMPONENT24:E===Xn?K=i.DEPTH_COMPONENT32F:E===io&&(K=i.DEPTH_COMPONENT16),K}function T(D,E){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ke&&D.minFilter!==je?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){let E=D.target;E.removeEventListener("dispose",S),R(E),E.isVideoTexture&&h.delete(E)}function A(D){let E=D.target;E.removeEventListener("dispose",A),M(E)}function R(D){let E=n.get(D);if(E.__webglInit===void 0)return;let K=D.source,it=f.get(K);if(it){let dt=it[E.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(D),Object.keys(it).length===0&&f.delete(K)}n.remove(D)}function b(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let K=D.source,it=f.get(K);delete it[E.__cacheKey],o.memory.textures--}function M(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let dt=0;dt<E.__webglFramebuffer[it].length;dt++)i.deleteFramebuffer(E.__webglFramebuffer[it][dt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let K=D.textures;for(let it=0,dt=K.length;it<dt;it++){let ot=n.get(K[it]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(K[it])}n.remove(D)}let w=0;function L(){w=0}function P(){let D=w;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),w+=1,D}function B(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function z(D,E){let K=n.get(D);if(D.isVideoTexture&&gt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(K,D,E);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function H(D,E){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){X(K,D,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function V(D,E){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){X(K,D,E);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function U(D,E){let K=n.get(D);if(D.version>0&&K.__version!==D.version){q(K,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let W={[Xr]:i.REPEAT,[Ss]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},I={[Ke]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},N={[Od]:i.NEVER,[Wd]:i.ALWAYS,[zd]:i.LESS,[bu]:i.LEQUAL,[kd]:i.EQUAL,[Gd]:i.GEQUAL,[Vd]:i.GREATER,[Hd]:i.NOTEQUAL};function O(D,E){if(E.type===Xn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===je||E.magFilter===hc||E.magFilter===ba||E.magFilter===Wn||E.minFilter===je||E.minFilter===hc||E.minFilter===ba||E.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,W[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,W[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,W[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,I[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,I[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,N[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==ba&&E.minFilter!==Wn||E.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Y(D,E){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));let it=E.source,dt=f.get(it);dt===void 0&&(dt={},f.set(it,dt));let ot=B(E);if(ot!==D.__cacheKey){dt[ot]===void 0&&(dt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),dt[ot].usedTimes++;let Ut=dt[D.__cacheKey];Ut!==void 0&&(dt[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(E)),D.__cacheKey=ot,D.__webglTexture=dt[ot].texture}return K}function Z(D,E,K){return Math.floor(Math.floor(D/K)/E)}function Q(D,E,K,it){let ot=D.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,K,it,E.data);else{ot.sort((_t,Et)=>_t.start-Et.start);let Ut=0;for(let _t=1;_t<ot.length;_t++){let Et=ot[Ut],Ht=ot[_t],Nt=Et.start+Et.count,Tt=Z(Ht.start,E.width,4),Yt=Z(Et.start,E.width,4);Ht.start<=Nt+1&&Tt===Yt&&Z(Ht.start+Ht.count-1,E.width,4)===Tt?Et.count=Math.max(Et.count,Ht.start+Ht.count-Et.start):(++Ut,ot[Ut]=Ht)}ot.length=Ut+1;let Mt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let _t=0,Et=ot.length;_t<Et;_t++){let Ht=ot[_t],Nt=Math.floor(Ht.start/4),Tt=Math.ceil(Ht.count/4),Yt=Nt%E.width,G=Math.floor(Nt/E.width),vt=Tt,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,Yt,G,vt,St,K,it,E.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function X(D,E,K){let it=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=i.TEXTURE_3D);let dt=Y(D,E),ot=E.source;e.bindTexture(it,D.__webglTexture,i.TEXTURE0+K);let Ut=n.get(ot);if(ot.version!==Ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+K);let Mt=oe.getPrimaries(oe.workingColorSpace),Lt=E.colorSpace===is?null:oe.getPrimaries(E.colorSpace),Pt=E.colorSpace===is||Mt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let _t=x(E.image,!1,s.maxTextureSize);_t=kt(E,_t);let Et=r.convert(E.format,E.colorSpace),Ht=r.convert(E.type),Nt=y(E.internalFormat,Et,Ht,E.colorSpace,E.isVideoTexture);O(it,E);let Tt,Yt=E.mipmaps,G=E.isVideoTexture!==!0,vt=Ut.__version===void 0||dt===!0,St=ot.dataReady,Ct=T(E,_t);if(E.isDepthTexture)Nt=v(E.format===oo,E.type),vt&&(G?e.texStorage2D(i.TEXTURE_2D,1,Nt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Nt,_t.width,_t.height,0,Et,Ht,null));else if(E.isDataTexture)if(Yt.length>0){G&&vt&&e.texStorage2D(i.TEXTURE_2D,Ct,Nt,Yt[0].width,Yt[0].height);for(let xt=0,ht=Yt.length;xt<ht;xt++)Tt=Yt[xt],G?St&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Et,Ht,Tt.data):e.texImage2D(i.TEXTURE_2D,xt,Nt,Tt.width,Tt.height,0,Et,Ht,Tt.data);E.generateMipmaps=!1}else G?(vt&&e.texStorage2D(i.TEXTURE_2D,Ct,Nt,_t.width,_t.height),St&&Q(E,_t,Et,Ht)):e.texImage2D(i.TEXTURE_2D,0,Nt,_t.width,_t.height,0,Et,Ht,_t.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Nt,Yt[0].width,Yt[0].height,_t.depth);for(let xt=0,ht=Yt.length;xt<ht;xt++)if(Tt=Yt[xt],E.format!==tn)if(Et!==null)if(G){if(St)if(E.layerUpdates.size>0){let Ft=Iu(Tt.width,Tt.height,E.format,E.type);for(let Gt of E.layerUpdates){let ae=Tt.data.subarray(Gt*Ft/Tt.data.BYTES_PER_ELEMENT,(Gt+1)*Ft/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Gt,Tt.width,Tt.height,1,Et,ae)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,_t.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Nt,Tt.width,Tt.height,_t.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,_t.depth,Et,Ht,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Nt,Tt.width,Tt.height,_t.depth,0,Et,Ht,Tt.data)}else{G&&vt&&e.texStorage2D(i.TEXTURE_2D,Ct,Nt,Yt[0].width,Yt[0].height);for(let xt=0,ht=Yt.length;xt<ht;xt++)Tt=Yt[xt],E.format!==tn?Et!==null?G?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Nt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?St&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Et,Ht,Tt.data):e.texImage2D(i.TEXTURE_2D,xt,Nt,Tt.width,Tt.height,0,Et,Ht,Tt.data)}else if(E.isDataArrayTexture)if(G){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Nt,_t.width,_t.height,_t.depth),St)if(E.layerUpdates.size>0){let xt=Iu(_t.width,_t.height,E.format,E.type);for(let ht of E.layerUpdates){let Ft=_t.data.subarray(ht*xt/_t.data.BYTES_PER_ELEMENT,(ht+1)*xt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,_t.width,_t.height,1,Et,Ht,Ft)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Et,Ht,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,_t.width,_t.height,_t.depth,0,Et,Ht,_t.data);else if(E.isData3DTexture)G?(vt&&e.texStorage3D(i.TEXTURE_3D,Ct,Nt,_t.width,_t.height,_t.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Et,Ht,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,_t.width,_t.height,_t.depth,0,Et,Ht,_t.data);else if(E.isFramebufferTexture){if(vt)if(G)e.texStorage2D(i.TEXTURE_2D,Ct,Nt,_t.width,_t.height);else{let xt=_t.width,ht=_t.height;for(let Ft=0;Ft<Ct;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Nt,xt,ht,0,Et,Ht,null),xt>>=1,ht>>=1}}else if(Yt.length>0){if(G&&vt){let xt=Ot(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Nt,xt.width,xt.height)}for(let xt=0,ht=Yt.length;xt<ht;xt++)Tt=Yt[xt],G?St&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Et,Ht,Tt):e.texImage2D(i.TEXTURE_2D,xt,Nt,Et,Ht,Tt);E.generateMipmaps=!1}else if(G){if(vt){let xt=Ot(_t);e.texStorage2D(i.TEXTURE_2D,Ct,Nt,xt.width,xt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ht,_t)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Et,Ht,_t);p(E)&&m(it),Ut.__version=ot.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function q(D,E,K){if(E.image.length!==6)return;let it=Y(D,E),dt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let ot=n.get(dt);if(dt.version!==ot.__version||it===!0){e.activeTexture(i.TEXTURE0+K);let Ut=oe.getPrimaries(oe.workingColorSpace),Mt=E.colorSpace===is?null:oe.getPrimaries(E.colorSpace),Lt=E.colorSpace===is||Ut===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,_t=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let ht=0;ht<6;ht++)!Pt&&!_t?Et[ht]=x(E.image[ht],!0,s.maxCubemapSize):Et[ht]=_t?E.image[ht].image:E.image[ht],Et[ht]=kt(E,Et[ht]);let Ht=Et[0],Nt=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),Yt=y(E.internalFormat,Nt,Tt,E.colorSpace),G=E.isVideoTexture!==!0,vt=ot.__version===void 0||it===!0,St=dt.dataReady,Ct=T(E,Ht);O(i.TEXTURE_CUBE_MAP,E);let xt;if(Pt){G&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Yt,Ht.width,Ht.height);for(let ht=0;ht<6;ht++){xt=Et[ht].mipmaps;for(let Ft=0;Ft<xt.length;Ft++){let Gt=xt[Ft];E.format!==tn?Nt!==null?G?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,0,0,Gt.width,Gt.height,Nt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,Yt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,0,0,Gt.width,Gt.height,Nt,Tt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,Yt,Gt.width,Gt.height,0,Nt,Tt,Gt.data)}}}else{if(xt=E.mipmaps,G&&vt){xt.length>0&&Ct++;let ht=Ot(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Yt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(_t){G?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Et[ht].width,Et[ht].height,Nt,Tt,Et[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Yt,Et[ht].width,Et[ht].height,0,Nt,Tt,Et[ht].data);for(let Ft=0;Ft<xt.length;Ft++){let ae=xt[Ft].image[ht].image;G?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,0,0,ae.width,ae.height,Nt,Tt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,Yt,ae.width,ae.height,0,Nt,Tt,ae.data)}}else{G?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Nt,Tt,Et[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Yt,Nt,Tt,Et[ht]);for(let Ft=0;Ft<xt.length;Ft++){let Gt=xt[Ft];G?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,0,0,Nt,Tt,Gt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,Yt,Nt,Tt,Gt.image[ht])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),ot.__version=dt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function nt(D,E,K,it,dt,ot){let Ut=r.convert(K.format,K.colorSpace),Mt=r.convert(K.type),Lt=y(K.internalFormat,Ut,Mt,K.colorSpace),Pt=n.get(E),_t=n.get(K);if(_t.__renderTarget=E,!Pt.__hasExternalTextures){let Et=Math.max(1,E.width>>ot),Ht=Math.max(1,E.height>>ot);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ot,Lt,Et,Ht,E.depth,0,Ut,Mt,null):e.texImage2D(dt,ot,Lt,Et,Ht,0,Ut,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,dt,_t.__webglTexture,0,mt(E)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,dt,_t.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(D,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let it=E.depthTexture,dt=it&&it.isDepthTexture?it.type:null,ot=v(E.stencilBuffer,dt),Ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=mt(E);ut(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,ot,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ot,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ot,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,D)}else{let it=E.textures;for(let dt=0;dt<it.length;dt++){let ot=it[dt],Ut=r.convert(ot.format,ot.colorSpace),Mt=r.convert(ot.type),Lt=y(ot.internalFormat,Ut,Mt,ot.colorSpace),Pt=mt(E);K&&ut(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Lt,E.width,E.height):ut(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let dt=it.__webglTexture,ot=mt(E);if(E.depthTexture.format===qr)ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(E.depthTexture.format===oo)ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function yt(D){let E=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let it=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let dt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",dt)};it.addEventListener("dispose",dt),E.__depthDisposeCallback=dt}E.__boundDepthTexture=it}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let it=D.texture.mipmaps;it&&it.length>0?at(E.__webglFramebuffer[0],D):at(E.__webglFramebuffer,D)}else if(K){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=i.createRenderbuffer(),ct(E.__webglDepthbuffer[it],D,!1);else{let dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ot)}}else{let it=D.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ct(E.__webglDepthbuffer,D,!1);else{let dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ot)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(D,E,K){let it=n.get(D);E!==void 0&&nt(it.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&yt(D)}function F(D){let E=D.texture,K=n.get(D),it=n.get(E);D.addEventListener("dispose",A);let dt=D.textures,ot=D.isWebGLCubeRenderTarget===!0,Ut=dt.length>1;if(Ut||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=E.version,o.memory.textures++),ot){K.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[Mt]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)K.__webglFramebuffer[Mt][Lt]=i.createFramebuffer()}else K.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)K.__webglFramebuffer[Mt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Mt=0,Lt=dt.length;Mt<Lt;Mt++){let Pt=n.get(dt[Mt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ut(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Mt=0;Mt<dt.length;Mt++){let Lt=dt[Mt];K.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Mt]);let Pt=r.convert(Lt.format,Lt.colorSpace),_t=r.convert(Lt.type),Et=y(Lt.internalFormat,Pt,_t,Lt.colorSpace,D.isXRRenderTarget===!0),Ht=mt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Et,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,K.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),O(i.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)nt(K.__webglFramebuffer[Mt][Lt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Lt);else nt(K.__webglFramebuffer[Mt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);p(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Mt=0,Lt=dt.length;Mt<Lt;Mt++){let Pt=dt[Mt],_t=n.get(Pt),Et=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,_t.__webglTexture),O(Et,Pt),nt(K.__webglFramebuffer,D,Pt,i.COLOR_ATTACHMENT0+Mt,Et,0),p(Pt)&&m(Et)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Mt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,it.__webglTexture),O(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)nt(K.__webglFramebuffer[Lt],D,E,i.COLOR_ATTACHMENT0,Mt,Lt);else nt(K.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,Mt,0);p(E)&&m(Mt),e.unbindTexture()}D.depthBuffer&&yt(D)}function lt(D){let E=D.textures;for(let K=0,it=E.length;K<it;K++){let dt=E[K];if(p(dt)){let ot=_(D),Ut=n.get(dt).__webglTexture;e.bindTexture(ot,Ut),m(ot),e.unbindTexture()}}}let tt=[],st=[];function rt(D){if(D.samples>0){if(ut(D)===!1){let E=D.textures,K=D.width,it=D.height,dt=i.COLOR_BUFFER_BIT,ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(D),Mt=E.length>1;if(Mt)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Lt=D.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);let _t=n.get(E[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,K,it,0,0,K,it,dt,i.NEAREST),l===!0&&(tt.length=0,st.length=0,tt.push(i.COLOR_ATTACHMENT0+Pt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(tt.push(ot),st.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);let _t=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function mt(D){return Math.min(s.maxSamples,D.samples)}function ut(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function gt(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function kt(D,E){let K=D.colorSpace,it=D.format,dt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==sr&&K!==is&&(oe.getTransfer(K)===ue?(it!==tn||dt!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),E}function Ot(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=V,this.setTextureCube=U,this.rebindTextures=Xt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ut}function Av(i,t){function e(n,s=is){let r,o=oe.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===pu)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===so)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===_u)return i.RGB;if(n===tn)return i.RGBA;if(n===qr)return i.DEPTH_COMPONENT;if(n===oo)return i.DEPTH_STENCIL;if(n===vu)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===yu)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===Sa||n===Ta||n===wa||n===Ea)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===_c||n===vc||n===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===bc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===wc||n===Ec||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===zc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oc)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Hc||n===Gc||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new Gu,m={},_=e.getContextAttributes(),y=null,v=null,T=[],S=[],A=new ft,R=null,b=new $e;b.viewport=new de;let M=new $e;M.viewport=new de;let w=[b,M],L=new Ql,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=T[X];return q===void 0&&(q=new $r,T[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=T[X];return q===void 0&&(q=new $r,T[X]=q),q.getGripSpace()},this.getHand=function(X){let q=T[X];return q===void 0&&(q=new $r,T[X]=q),q.getHandSpace()};function z(X){let q=S.indexOf(X.inputSource);if(q===-1)return;let nt=T[q];nt!==void 0&&(nt.update(X.inputSource,X.frame,c||o),nt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",V);for(let X=0;X<T.length;X++){let q=S[X];q!==null&&(S[X]=null,T[X].disconnect(q))}P=null,B=null,p.reset();for(let X in m)delete m[X];t.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ct=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?oo:qr,ct=_.stencil?ro:Is);let yt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new kn(f.textureWidth,f.textureHeight,{format:tn,type:gi,depthTexture:new la(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new kn(d.framebufferWidth,d.framebufferHeight,{format:tn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(X){for(let q=0;q<X.removed.length;q++){let nt=X.removed[q],ct=S.indexOf(nt);ct>=0&&(S[ct]=null,T[ct].disconnect(nt))}for(let q=0;q<X.added.length;q++){let nt=X.added[q],ct=S.indexOf(nt);if(ct===-1){for(let yt=0;yt<T.length;yt++)if(yt>=S.length){S.push(nt),ct=yt;break}else if(S[yt]===null){S[yt]=nt,ct=yt;break}if(ct===-1)break}let at=T[ct];at&&at.connect(nt)}}let U=new k,W=new k;function I(X,q,nt){U.setFromMatrixPosition(q.matrixWorld),W.setFromMatrixPosition(nt.matrixWorld);let ct=U.distanceTo(W),at=q.projectionMatrix.elements,yt=nt.projectionMatrix.elements,Xt=at[14]/(at[10]-1),F=at[14]/(at[10]+1),lt=(at[9]+1)/at[5],tt=(at[9]-1)/at[5],st=(at[8]-1)/at[0],rt=(yt[8]+1)/yt[0],mt=Xt*st,ut=Xt*rt,gt=ct/(-st+rt),kt=gt*-st;if(q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(kt),X.translateZ(gt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),at[10]===-1)X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Ot=Xt+gt,D=F+gt,E=mt-kt,K=ut+(ct-kt),it=lt*F/D*Ot,dt=tt*F/D*Ot;X.projectionMatrix.makePerspective(E,K,it,dt,Ot,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function N(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let q=X.near,nt=X.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),L.near=M.near=b.near=q,L.far=M.far=b.far=nt,(P!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,B=L.far),L.layers.mask=X.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let ct=X.parent,at=L.cameras;N(L,ct);for(let yt=0;yt<at.length;yt++)N(at[yt],ct);at.length===2?I(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),O(X,L,ct)};function O(X,q,nt){nt===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(nt.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Yr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(X){return m[X]};let Y=null;function Z(X,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ct=!1;nt.length!==L.cameras.length&&(L.cameras.length=0,ct=!0);for(let F=0;F<nt.length;F++){let lt=nt[F],tt=null;if(d!==null)tt=d.getViewport(lt);else{let rt=u.getViewSubImage(f,lt);tt=rt.viewport,F===0&&(t.setRenderTargetTextures(v,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(v))}let st=w[F];st===void 0&&(st=new $e,st.layers.enable(F),st.viewport=new de,w[F]=st),st.matrix.fromArray(lt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(lt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(tt.x,tt.y,tt.width,tt.height),F===0&&(L.matrix.copy(st.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ct===!0&&L.cameras.push(st)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let F=u.getDepthInformation(nt[0]);F&&F.isValid&&F.texture&&p.init(F,s.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let F=0;F<nt.length;F++){let lt=nt[F].camera;if(lt){let tt=m[lt];tt||(tt=new ca,m[lt]=tt);let st=u.getCameraImage(lt);tt.sourceTexture=st}}}}for(let nt=0;nt<T.length;nt++){let ct=S[nt],at=T[nt];ct!==null&&at!==void 0&&at.update(ct,q,c||o)}Y&&Y(X,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Q=new Sp;Q.setAnimationLoop(Z),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},gr=new pi,Iv=new pe;function Pv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Eu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===We&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===We&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(p.envMap.value=y,gr.copy(v),gr.x*=-1,gr.y*=-1,gr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),p.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(gr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,A=v.length;S<A;S++){let R=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,M=R.length;b<M;b++){let w=R[b];if(d(w,S,b,T)===!0){let L=w.__offset,P=Array.isArray(w.value)?w.value:[w.value],B=0;for(let z=0;z<P.length;z++){let H=P[z],V=x(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,L+B,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,B),B+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,v,T){let S=_.value,A=y+"_"+v;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let R=T[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(_){let y=_.uniforms,v=0,T=16;for(let A=0,R=y.length;A<R;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,w=b.length;M<w;M++){let L=b[M],P=Array.isArray(L.value)?L.value:[L.value];for(let B=0,z=P.length;B<z;B++){let H=P[B],V=x(H),U=v%T,W=U%V.boundary,I=U+W;v+=W,I!==0&&T-I<V.storage&&(v+=T-I),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=V.storage}}}let S=v%T;return S>0&&(v+=T-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var uo=class{constructor(t={}){let{canvas:e=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=Pe;let S=0,A=0,R=null,b=-1,M=null,w=new de,L=new de,P=null,B=new Jt(0),z=0,H=e.width,V=e.height,U=1,W=null,I=null,N=new de(0,0,H,V),O=new de(0,0,H,V),Y=!1,Z=new Kr,Q=!1,X=!1,q=new pe,nt=new k,ct=new de,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Xt(){return R===null?U:1}let F=n;function lt(C,J){return e.getContext(C,J)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let J="webgl2";if(F=lt(J,C),F===null)throw lt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let tt,st,rt,mt,ut,gt,kt,Ot,D,E,K,it,dt,ot,Ut,Mt,Lt,Pt,_t,Et,Ht,Nt,Tt,Yt;function G(){tt=new $x(F),tt.init(),Nt=new Av(F,tt),st=new Gx(F,tt,t,Nt),rt=new wv(F,tt),st.reversedDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),mt=new Qx(F),ut=new fv,gt=new Ev(F,tt,rt,ut,st,Nt,mt),kt=new Xx(v),Ot=new Jx(v),D=new rg(F),Tt=new Vx(F,D),E=new Kx(F,D,mt,Tt),K=new e_(F,E,D,mt),_t=new t_(F,st,gt),Mt=new Wx(ut),it=new uv(v,kt,Ot,tt,st,Tt,Mt),dt=new Pv(v,ut),ot=new pv,Ut=new yv(tt),Pt=new kx(v,kt,Ot,rt,K,d,l),Lt=new Sv(v,K,st),Yt=new Lv(F,mt,st,rt),Et=new Hx(F,tt,mt),Ht=new jx(F,tt,mt),mt.programs=it.programs,v.capabilities=st,v.extensions=tt,v.properties=ut,v.renderLists=ot,v.shadowMap=Lt,v.state=rt,v.info=mt}G();let vt=new Wu(v,F);this.xr=vt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(H,V,!1))},this.getSize=function(C){return C.set(H,V)},this.setSize=function(C,J,j=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,V=J,e.width=Math.floor(C*U),e.height=Math.floor(J*U),j===!0&&(e.style.width=C+"px",e.style.height=J+"px"),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(H*U,V*U).floor()},this.setDrawingBufferSize=function(C,J,j){H=C,V=J,U=j,e.width=Math.floor(C*j),e.height=Math.floor(J*j),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(N)},this.setViewport=function(C,J,j,et){C.isVector4?N.set(C.x,C.y,C.z,C.w):N.set(C,J,j,et),rt.viewport(w.copy(N).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(O)},this.setScissor=function(C,J,j,et){C.isVector4?O.set(C.x,C.y,C.z,C.w):O.set(C,J,j,et),rt.scissor(L.copy(O).multiplyScalar(U).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(C){rt.setScissorTest(Y=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){I=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,j=!0){let et=0;if(C){let $=!1;if(R!==null){let pt=R.texture.format;$=pt===gc||pt===mc||pt===pc}if($){let pt=R.texture.type,bt=pt===gi||pt===Is||pt===io||pt===ro||pt===fc||pt===dc,Rt=Pt.getClearColor(),At=Pt.getClearAlpha(),zt=Rt.r,Vt=Rt.g,It=Rt.b;bt?(g[0]=zt,g[1]=Vt,g[2]=It,g[3]=At,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=zt,x[1]=Vt,x[2]=It,x[3]=At,F.clearBufferiv(F.COLOR,0,x))}else et|=F.COLOR_BUFFER_BIT}J&&(et|=F.DEPTH_BUFFER_BIT),j&&(et|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Pt.dispose(),ot.dispose(),Ut.dispose(),ut.dispose(),kt.dispose(),Ot.dispose(),K.dispose(),Tt.dispose(),Yt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",rn),vt.removeEventListener("sessionend",qs),Fn.stop()};function St(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=mt.autoReset,J=Lt.enabled,j=Lt.autoUpdate,et=Lt.needsUpdate,$=Lt.type;G(),mt.autoReset=C,Lt.enabled=J,Lt.autoUpdate=j,Lt.needsUpdate=et,Lt.type=$}function xt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ht(C){let J=C.target;J.removeEventListener("dispose",ht),Ft(J)}function Ft(C){Gt(C),ut.remove(C)}function Gt(C){let J=ut.get(C).programs;J!==void 0&&(J.forEach(function(j){it.releaseProgram(j)}),C.isShaderMaterial&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,j,et,$,pt){J===null&&(J=at);let bt=$.isMesh&&$.matrixWorld.determinant()<0,Rt=Bn(C,J,j,et,$);rt.setMaterial(et,bt);let At=j.index,zt=1;if(et.wireframe===!0){if(At=E.getWireframeAttribute(j),At===void 0)return;zt=2}let Vt=j.drawRange,It=j.attributes.position,qt=Vt.start*zt,$t=(Vt.start+Vt.count)*zt;pt!==null&&(qt=Math.max(qt,pt.start*zt),$t=Math.min($t,(pt.start+pt.count)*zt)),At!==null?(qt=Math.max(qt,0),$t=Math.min($t,At.count)):It!=null&&(qt=Math.max(qt,0),$t=Math.min($t,It.count));let ce=$t-qt;if(ce<0||ce===1/0)return;Tt.setup($,et,Rt,j,At);let ie,ee=Et;if(At!==null&&(ie=D.get(At),ee=Ht,ee.setIndex(ie)),$.isMesh)et.wireframe===!0?(rt.setLineWidth(et.wireframeLinewidth*Xt()),ee.setMode(F.LINES)):ee.setMode(F.TRIANGLES);else if($.isLine){let Dt=et.linewidth;Dt===void 0&&(Dt=1),rt.setLineWidth(Dt*Xt()),$.isLineSegments?ee.setMode(F.LINES):$.isLineLoop?ee.setMode(F.LINE_LOOP):ee.setMode(F.LINE_STRIP)}else $.isPoints?ee.setMode(F.POINTS):$.isSprite&&ee.setMode(F.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ee.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Dt=$._multiDrawStarts,le=$._multiDrawCounts,jt=$._multiDrawCount,Ie=At?D.get(At).bytesPerElement:1,On=ut.get(et).currentProgram.getUniforms();for(let ve=0;ve<jt;ve++)On.setValue(F,"_gl_DrawID",ve),ee.render(Dt[ve]/Ie,le[ve])}else if($.isInstancedMesh)ee.renderInstances(qt,ce,$.count);else if(j.isInstancedBufferGeometry){let Dt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,le=Math.min(j.instanceCount,Dt);ee.renderInstances(qt,ce,le)}else ee.render(qt,ce)};function ae(C,J,j){C.transparent===!0&&C.side===Gn&&C.forceSinglePass===!1?(C.side=We,C.needsUpdate=!0,dn(C,J,j),C.side=En,C.needsUpdate=!0,dn(C,J,j),C.side=Gn):dn(C,J,j)}this.compile=function(C,J,j=null){j===null&&(j=C),m=Ut.get(j),m.init(J),y.push(m),j.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),C!==j&&C.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let et=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let pt=$.material;if(pt)if(Array.isArray(pt))for(let bt=0;bt<pt.length;bt++){let Rt=pt[bt];ae(Rt,j,$),et.add(Rt)}else ae(pt,j,$),et.add(pt)}),m=y.pop(),et},this.compileAsync=function(C,J,j=null){let et=this.compile(C,J,j);return new Promise($=>{function pt(){if(et.forEach(function(bt){ut.get(bt).currentProgram.isReady()&&et.delete(bt)}),et.size===0){$(C);return}setTimeout(pt,10)}tt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let se=null;function fn(C){se&&se(C)}function rn(){Fn.stop()}function qs(){Fn.start()}let Fn=new Sp;Fn.setAnimationLoop(fn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(C){se=C,vt.setAnimationLoop(C),C===null?Fn.stop():Fn.start()},vt.addEventListener("sessionstart",rn),vt.addEventListener("sessionend",qs),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(J),J=vt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,J,R),m=Ut.get(C,y.length),m.init(J),y.push(m),q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(q,fi,J.reversedDepth),X=this.localClippingEnabled,Q=Mt.init(this.clippingPlanes,X),p=ot.get(C,_.length),p.init(),_.push(p),vt.enabled===!0&&vt.isPresenting===!0){let pt=v.xr.getDepthSensingMesh();pt!==null&&Ys(pt,J,-1/0,v.sortObjects)}Ys(C,J,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(W,I),yt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,yt&&Pt.addToRenderList(p,C),this.info.render.frame++,Q===!0&&Mt.beginShadows();let j=m.state.shadowsArray;Lt.render(j,C,J),Q===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=p.opaque,$=p.transmissive;if(m.setupLights(),J.isArrayCamera){let pt=J.cameras;if($.length>0)for(let bt=0,Rt=pt.length;bt<Rt;bt++){let At=pt[bt];nl(et,$,C,At)}yt&&Pt.render(C);for(let bt=0,Rt=pt.length;bt<Rt;bt++){let At=pt[bt];el(p,C,At,At.viewport)}}else $.length>0&&nl(et,$,C,J),yt&&Pt.render(C),el(p,C,J);R!==null&&A===0&&(gt.updateMultisampleRenderTarget(R),gt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,J),Tt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],Q===!0&&Mt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Ys(C,J,j,et){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){et&&ct.setFromMatrixPosition(C.matrixWorld).applyMatrix4(q);let bt=K.update(C),Rt=C.material;Rt.visible&&p.push(C,bt,Rt,j,ct.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let bt=K.update(C),Rt=C.material;if(et&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ct.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),ct.copy(bt.boundingSphere.center)),ct.applyMatrix4(C.matrixWorld).applyMatrix4(q)),Array.isArray(Rt)){let At=bt.groups;for(let zt=0,Vt=At.length;zt<Vt;zt++){let It=At[zt],qt=Rt[It.materialIndex];qt&&qt.visible&&p.push(C,bt,qt,j,ct.z,It)}}else Rt.visible&&p.push(C,bt,Rt,j,ct.z,null)}}let pt=C.children;for(let bt=0,Rt=pt.length;bt<Rt;bt++)Ys(pt[bt],J,j,et)}function el(C,J,j,et){let $=C.opaque,pt=C.transmissive,bt=C.transparent;m.setupLightsView(j),Q===!0&&Mt.setGlobalState(v.clippingPlanes,j),et&&rt.viewport(w.copy(et)),$.length>0&&ri($,J,j),pt.length>0&&ri(pt,J,j),bt.length>0&&ri(bt,J,j),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function nl(C,J,j,et){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new kn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?so:gi,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let pt=m.state.transmissionRenderTarget[et.id],bt=et.viewport||w;pt.setSize(bt.z*v.transmissionResolutionScale,bt.w*v.transmissionResolutionScale);let Rt=v.getRenderTarget(),At=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(B),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),yt&&Pt.render(j);let Vt=v.toneMapping;v.toneMapping=ns;let It=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),Q===!0&&Mt.setGlobalState(v.clippingPlanes,et),ri(C,j,et),gt.updateMultisampleRenderTarget(pt),gt.updateRenderTargetMipmap(pt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let $t=0,ce=J.length;$t<ce;$t++){let ie=J[$t],ee=ie.object,Dt=ie.geometry,le=ie.material,jt=ie.group;if(le.side===Gn&&ee.layers.test(et.layers)){let Ie=le.side;le.side=We,le.needsUpdate=!0,Zs(ee,j,et,Dt,le,jt),le.side=Ie,le.needsUpdate=!0,qt=!0}}qt===!0&&(gt.updateMultisampleRenderTarget(pt),gt.updateRenderTargetMipmap(pt))}v.setRenderTarget(Rt,At,zt),v.setClearColor(B,z),It!==void 0&&(et.viewport=It),v.toneMapping=Vt}function ri(C,J,j){let et=J.isScene===!0?J.overrideMaterial:null;for(let $=0,pt=C.length;$<pt;$++){let bt=C[$],Rt=bt.object,At=bt.geometry,zt=bt.group,Vt=bt.material;Vt.allowOverride===!0&&et!==null&&(Vt=et),Rt.layers.test(j.layers)&&Zs(Rt,J,j,At,Vt,zt)}}function Zs(C,J,j,et,$,pt){C.onBeforeRender(v,J,j,et,$,pt),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(v,J,j,et,C,pt),$.transparent===!0&&$.side===Gn&&$.forceSinglePass===!1?($.side=We,$.needsUpdate=!0,v.renderBufferDirect(j,J,et,$,C,pt),$.side=En,$.needsUpdate=!0,v.renderBufferDirect(j,J,et,$,C,pt),$.side=Gn):v.renderBufferDirect(j,J,et,$,C,pt),C.onAfterRender(v,J,j,et,$,pt)}function dn(C,J,j){J.isScene!==!0&&(J=at);let et=ut.get(C),$=m.state.lights,pt=m.state.shadowsArray,bt=$.state.version,Rt=it.getParameters(C,$.state,pt,J,j),At=it.getProgramCacheKey(Rt),zt=et.programs;et.environment=C.isMeshStandardMaterial?J.environment:null,et.fog=J.fog,et.envMap=(C.isMeshStandardMaterial?Ot:kt).get(C.envMap||et.environment),et.envMapRotation=et.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",ht),zt=new Map,et.programs=zt);let Vt=zt.get(At);if(Vt!==void 0){if(et.currentProgram===Vt&&et.lightsStateVersion===bt)return oi(C,Rt),Vt}else Rt.uniforms=it.getUniforms(C),C.onBeforeCompile(Rt,v),Vt=it.acquireProgram(Rt,At),zt.set(At,Vt),et.uniforms=Rt.uniforms;let It=et.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(It.clippingPlanes=Mt.uniform),oi(C,Rt),et.needsLights=on(C),et.lightsStateVersion=bt,et.needsLights&&(It.ambientLightColor.value=$.state.ambient,It.lightProbe.value=$.state.probe,It.directionalLights.value=$.state.directional,It.directionalLightShadows.value=$.state.directionalShadow,It.spotLights.value=$.state.spot,It.spotLightShadows.value=$.state.spotShadow,It.rectAreaLights.value=$.state.rectArea,It.ltc_1.value=$.state.rectAreaLTC1,It.ltc_2.value=$.state.rectAreaLTC2,It.pointLights.value=$.state.point,It.pointLightShadows.value=$.state.pointShadow,It.hemisphereLights.value=$.state.hemi,It.directionalShadowMap.value=$.state.directionalShadowMap,It.directionalShadowMatrix.value=$.state.directionalShadowMatrix,It.spotShadowMap.value=$.state.spotShadowMap,It.spotLightMatrix.value=$.state.spotLightMatrix,It.spotLightMap.value=$.state.spotLightMap,It.pointShadowMap.value=$.state.pointShadowMap,It.pointShadowMatrix.value=$.state.pointShadowMatrix),et.currentProgram=Vt,et.uniformsList=null,Vt}function ko(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=co.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function oi(C,J){let j=ut.get(C);j.outputColorSpace=J.outputColorSpace,j.batching=J.batching,j.batchingColor=J.batchingColor,j.instancing=J.instancing,j.instancingColor=J.instancingColor,j.instancingMorph=J.instancingMorph,j.skinning=J.skinning,j.morphTargets=J.morphTargets,j.morphNormals=J.morphNormals,j.morphColors=J.morphColors,j.morphTargetsCount=J.morphTargetsCount,j.numClippingPlanes=J.numClippingPlanes,j.numIntersection=J.numClipIntersection,j.vertexAlphas=J.vertexAlphas,j.vertexTangents=J.vertexTangents,j.toneMapping=J.toneMapping}function Bn(C,J,j,et,$){J.isScene!==!0&&(J=at),gt.resetTextureUnits();let pt=J.fog,bt=et.isMeshStandardMaterial?J.environment:null,Rt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:sr,At=(et.isMeshStandardMaterial?Ot:kt).get(et.envMap||bt),zt=et.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Vt=!!j.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),It=!!j.morphAttributes.position,qt=!!j.morphAttributes.normal,$t=!!j.morphAttributes.color,ce=ns;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ce=v.toneMapping);let ie=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ee=ie!==void 0?ie.length:0,Dt=ut.get(et),le=m.state.lights;if(Q===!0&&(X===!0||C!==M)){let Fe=C===M&&et.id===b;Mt.setState(et,C,Fe)}let jt=!1;et.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==le.state.version||Dt.outputColorSpace!==Rt||$.isBatchedMesh&&Dt.batching===!1||!$.isBatchedMesh&&Dt.batching===!0||$.isBatchedMesh&&Dt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Dt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Dt.instancing===!1||!$.isInstancedMesh&&Dt.instancing===!0||$.isSkinnedMesh&&Dt.skinning===!1||!$.isSkinnedMesh&&Dt.skinning===!0||$.isInstancedMesh&&Dt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Dt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Dt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Dt.instancingMorph===!1&&$.morphTexture!==null||Dt.envMap!==At||et.fog===!0&&Dt.fog!==pt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Mt.numPlanes||Dt.numIntersection!==Mt.numIntersection)||Dt.vertexAlphas!==zt||Dt.vertexTangents!==Vt||Dt.morphTargets!==It||Dt.morphNormals!==qt||Dt.morphColors!==$t||Dt.toneMapping!==ce||Dt.morphTargetsCount!==ee)&&(jt=!0):(jt=!0,Dt.__version=et.version);let Ie=Dt.currentProgram;jt===!0&&(Ie=dn(et,J,$));let On=!1,ve=!1,li=!1,ge=Ie.getUniforms(),ye=Dt.uniforms;if(rt.useProgram(Ie.program)&&(On=!0,ve=!0,li=!0),et.id!==b&&(b=et.id,ve=!0),On||M!==C){rt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ge.setValue(F,"projectionMatrix",C.projectionMatrix),ge.setValue(F,"viewMatrix",C.matrixWorldInverse);let mn=ge.map.cameraPosition;mn!==void 0&&mn.setValue(F,nt.setFromMatrixPosition(C.matrixWorld)),st.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ge.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,ve=!0,li=!0)}if($.isSkinnedMesh){ge.setOptional(F,$,"bindMatrix"),ge.setOptional(F,$,"bindMatrixInverse");let Fe=$.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ge.setValue(F,"boneTexture",Fe.boneTexture,gt))}$.isBatchedMesh&&(ge.setOptional(F,$,"batchingTexture"),ge.setValue(F,"batchingTexture",$._matricesTexture,gt),ge.setOptional(F,$,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",$._indirectTexture,gt),ge.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",$._colorsTexture,gt));let pn=j.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&_t.update($,j,Ie),(ve||Dt.receiveShadow!==$.receiveShadow)&&(Dt.receiveShadow=$.receiveShadow,ge.setValue(F,"receiveShadow",$.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(ye.envMap.value=At,ye.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&J.environment!==null&&(ye.envMapIntensity.value=J.environmentIntensity),ve&&(ge.setValue(F,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&ai(ye,li),pt&&et.fog===!0&&dt.refreshFogUniforms(ye,pt),dt.refreshMaterialUniforms(ye,et,U,V,m.state.transmissionRenderTarget[C.id]),co.upload(F,ko(Dt),ye,gt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(co.upload(F,ko(Dt),ye,gt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ge.setValue(F,"center",$.center),ge.setValue(F,"modelViewMatrix",$.modelViewMatrix),ge.setValue(F,"normalMatrix",$.normalMatrix),ge.setValue(F,"modelMatrix",$.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Fe=et.uniformsGroups;for(let mn=0,Mh=Fe.length;mn<Mh;mn++){let $s=Fe[mn];Yt.update($s,Ie),Yt.bind($s,Ie)}}return Ie}function ai(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function on(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,J,j){let et=ut.get(C);et.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ut.get(C.texture).__webglTexture=J,ut.get(C.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:j,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){let j=ut.get(C);j.__webglFramebuffer=J,j.__useDefaultFramebuffer=J===void 0};let Ir=F.createFramebuffer();this.setRenderTarget=function(C,J=0,j=0){R=C,S=J,A=j;let et=!0,$=null,pt=!1,bt=!1;if(C){let At=ut.get(C);if(At.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(F.FRAMEBUFFER,null),et=!1;else if(At.__webglFramebuffer===void 0)gt.setupRenderTarget(C);else if(At.__hasExternalTextures)gt.rebindTextures(C,ut.get(C.texture).__webglTexture,ut.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let It=C.depthTexture;if(At.__boundDepthTexture!==It){if(It!==null&&ut.has(It)&&(C.width!==It.image.width||C.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(C)}}let zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(bt=!0);let Vt=ut.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[J])?$=Vt[J][j]:$=Vt[J],pt=!0):C.samples>0&&gt.useMultisampledRTT(C)===!1?$=ut.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?$=Vt[j]:$=Vt,w.copy(C.viewport),L.copy(C.scissor),P=C.scissorTest}else w.copy(N).multiplyScalar(U).floor(),L.copy(O).multiplyScalar(U).floor(),P=Y;if(j!==0&&($=Ir),rt.bindFramebuffer(F.FRAMEBUFFER,$)&&et&&rt.drawBuffers(C,$),rt.viewport(w),rt.scissor(L),rt.setScissorTest(P),pt){let At=ut.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+J,At.__webglTexture,j)}else if(bt){let At=J;for(let zt=0;zt<C.textures.length;zt++){let Vt=ut.get(C.textures[zt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+zt,Vt.__webglTexture,j,At)}}else if(C!==null&&j!==0){let At=ut.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(C,J,j,et,$,pt,bt,Rt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At){rt.bindFramebuffer(F.FRAMEBUFFER,At);try{let zt=C.textures[Rt],Vt=zt.format,It=zt.type;if(!st.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-et&&j>=0&&j<=C.height-$&&(C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Rt),F.readPixels(J,j,et,$,Nt.convert(Vt),Nt.convert(It),pt))}finally{let zt=R!==null?ut.get(R).__webglFramebuffer:null;rt.bindFramebuffer(F.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,J,j,et,$,pt,bt,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At)if(J>=0&&J<=C.width-et&&j>=0&&j<=C.height-$){rt.bindFramebuffer(F.FRAMEBUFFER,At);let zt=C.textures[Rt],Vt=zt.format,It=zt.type;if(!st.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,qt),F.bufferData(F.PIXEL_PACK_BUFFER,pt.byteLength,F.STREAM_READ),C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Rt),F.readPixels(J,j,et,$,Nt.convert(Vt),Nt.convert(It),0);let $t=R!==null?ut.get(R).__webglFramebuffer:null;rt.bindFramebuffer(F.FRAMEBUFFER,$t);let ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await qd(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,qt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pt),F.deleteBuffer(qt),F.deleteSync(ce),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,j=0){let et=Math.pow(2,-j),$=Math.floor(C.image.width*et),pt=Math.floor(C.image.height*et),bt=J!==null?J.x:0,Rt=J!==null?J.y:0;gt.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,bt,Rt,$,pt),rt.unbindTexture()};let Js=F.createFramebuffer(),yh=F.createFramebuffer();this.copyTextureToTexture=function(C,J,j=null,et=null,$=0,pt=null){pt===null&&($!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=$,$=0):pt=0);let bt,Rt,At,zt,Vt,It,qt,$t,ce,ie=C.isCompressedTexture?C.mipmaps[pt]:C.image;if(j!==null)bt=j.max.x-j.min.x,Rt=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,zt=j.min.x,Vt=j.min.y,It=j.isBox3?j.min.z:0;else{let pn=Math.pow(2,-$);bt=Math.floor(ie.width*pn),Rt=Math.floor(ie.height*pn),C.isDataArrayTexture?At=ie.depth:C.isData3DTexture?At=Math.floor(ie.depth*pn):At=1,zt=0,Vt=0,It=0}et!==null?(qt=et.x,$t=et.y,ce=et.z):(qt=0,$t=0,ce=0);let ee=Nt.convert(J.format),Dt=Nt.convert(J.type),le;J.isData3DTexture?(gt.setTexture3D(J,0),le=F.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(gt.setTexture2DArray(J,0),le=F.TEXTURE_2D_ARRAY):(gt.setTexture2D(J,0),le=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,J.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,J.unpackAlignment);let jt=F.getParameter(F.UNPACK_ROW_LENGTH),Ie=F.getParameter(F.UNPACK_IMAGE_HEIGHT),On=F.getParameter(F.UNPACK_SKIP_PIXELS),ve=F.getParameter(F.UNPACK_SKIP_ROWS),li=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ie.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ie.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,It);let ge=C.isDataArrayTexture||C.isData3DTexture,ye=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){let pn=ut.get(C),Fe=ut.get(J),mn=ut.get(pn.__renderTarget),Mh=ut.get(Fe.__renderTarget);rt.bindFramebuffer(F.READ_FRAMEBUFFER,mn.__webglFramebuffer),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mh.__webglFramebuffer);for(let $s=0;$s<At;$s++)ge&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.get(C).__webglTexture,$,It+$s),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.get(J).__webglTexture,pt,ce+$s)),F.blitFramebuffer(zt,Vt,bt,Rt,qt,$t,bt,Rt,F.DEPTH_BUFFER_BIT,F.NEAREST);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||ut.has(C)){let pn=ut.get(C),Fe=ut.get(J);rt.bindFramebuffer(F.READ_FRAMEBUFFER,Js),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,yh);for(let mn=0;mn<At;mn++)ge?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,$,It+mn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,$),ye?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.__webglTexture,pt,ce+mn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,pt),$!==0?F.blitFramebuffer(zt,Vt,bt,Rt,qt,$t,bt,Rt,F.COLOR_BUFFER_BIT,F.NEAREST):ye?F.copyTexSubImage3D(le,pt,qt,$t,ce+mn,zt,Vt,bt,Rt):F.copyTexSubImage2D(le,pt,qt,$t,zt,Vt,bt,Rt);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ye?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(le,pt,qt,$t,ce,bt,Rt,At,ee,Dt,ie.data):J.isCompressedArrayTexture?F.compressedTexSubImage3D(le,pt,qt,$t,ce,bt,Rt,At,ee,ie.data):F.texSubImage3D(le,pt,qt,$t,ce,bt,Rt,At,ee,Dt,ie):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pt,qt,$t,bt,Rt,ee,Dt,ie.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pt,qt,$t,ie.width,ie.height,ee,ie.data):F.texSubImage2D(F.TEXTURE_2D,pt,qt,$t,bt,Rt,ee,Dt,ie);F.pixelStorei(F.UNPACK_ROW_LENGTH,jt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie),F.pixelStorei(F.UNPACK_SKIP_PIXELS,On),F.pixelStorei(F.UNPACK_SKIP_ROWS,ve),F.pixelStorei(F.UNPACK_SKIP_IMAGES,li),pt===0&&J.generateMipmaps&&F.generateMipmap(le),rt.unbindTexture()},this.initRenderTarget=function(C){ut.get(C).__webglFramebuffer===void 0&&gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?gt.setTextureCube(C,0):C.isData3DTexture?gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?gt.setTexture2DArray(C,0):gt.setTexture2D(C,0),rt.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,rt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ra=new k;function qn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ra.copy(t),Ra[n]=0,Ra.normalize();let c=.5*o/(o+a),h=1-Ra.angleTo(i)/l;return Math.sign(Ra[e])===1?h*c:a/(o+a)+c+c*(1-h)}var po=class i extends gn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new k,p=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),d[_+0]=qn(x,c,"z","y",r,n),d[_+1]=1-qn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-qn(x,c,"z","y",r,n),d[_+1]=1-qn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-qn(x,c,"x","z",r,t),d[_+1]=qn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-qn(x,c,"x","z",r,t),d[_+1]=1-qn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-qn(x,c,"x","y",r,t),d[_+1]=1-qn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=qn(x,c,"x","y",r,t),d[_+1]=1-qn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function _n(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Kt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Rp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Rp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Rp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new _e(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function qu(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){let v=a[_],T=i.attributes[v];l[v]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let S=i.morphAttributes[v];S&&(c[v]||(c[v]=[]),S.forEach((A,R)=>{let b=new A.array.constructor(A.count*A.itemSize);c[v][R]=new A.constructor(b,A.itemSize,A.normalized)}))}let d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),p=d*x;for(let _=0;_<r;_++){let y=n?n.getX(_):_,v="";for(let T=0,S=a.length;T<S;T++){let A=a[T],R=i.getAttribute(A),b=R.itemSize;for(let M=0;M<b;M++)v+=`${~~(R[u[M]](y)*x+p)},`}if(v in e)h.push(e[v]);else{for(let T=0,S=a.length;T<S;T++){let A=a[T],R=i.getAttribute(A),b=i.morphAttributes[A],M=R.itemSize,w=l[A],L=c[A];for(let P=0;P<M;P++){let B=u[P],z=f[P];if(w[z](o,R[B](y)),b)for(let H=0,V=b.length;H<V;H++)L[H][z](o,b[H][B](y))}}e[v]=o,h.push(o),o++}}let m=i.clone();for(let _ in i.attributes){let y=l[_];if(m.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in c)for(let v=0;v<c[_].length;v++){let T=c[_][v];m.morphAttributes[_][v]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return m.setIndex(h),m}function Cp(i,t,e){let n=i,{PI:s,sin:r,cos:o}=Math,a=2*s,l=e/1e3,c=t===0,h=t===1,u=t===2,f=h?"#15161a":"#f4f5f1";n.save(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e,e),n.translate(e/2,e/2),n.scale(l,l),n.globalAlpha=1,n.lineJoin="round",n.lineCap="butt",n.textBaseline="alphabetic",n.textAlign="center";let d=(I,N)=>{for(let O=0;O<N.length;O+=2)I.addColorStop(N[O],N[O+1]);return I},g=(I,N,O,Y,...Z)=>d(n.createLinearGradient(I,N,O,Y),Z),x=(I,N,O,...Y)=>d(n.createRadialGradient(I,N,0,I,N,O),Y);function p(I,N,O,Y){n.save(),n.translate(I,N),O&&n.rotate(O),Y(),n.restore()}function m(I){n.fillStyle=I,n.fill()}function _(I,N){n.strokeStyle=I,n.lineWidth=N,n.stroke()}function y(I,N,O,Y){n.beginPath(),n.arc(I,N,O,0,a),Y&&m(Y)}function v(I,N,O=1,Y=0,Z=a){n.beginPath(),n.arc(0,0,I,Y,Z),_(N,O)}function T(I,N,O,Y,Z){n.fillStyle=Z,n.fillRect(I,N,O,Y)}function S(I,N,O,Y){let Z=I/2,Q=N/2;n.beginPath(),n.moveTo(O-Z,-Q),n.lineTo(Z-O,-Q),n.arcTo(Z,-Q,Z,Q,O),n.arcTo(Z,Q,-Z,Q,O),n.arcTo(-Z,Q,-Z,-Q,O),n.arcTo(-Z,-Q,Z,-Q,O),n.closePath(),Y&&m(Y)}function A(I,N){n.beginPath(),n.moveTo(I[0],I[1]);for(let O=2;O<I.length;O+=2)n.lineTo(I[O],I[O+1]);n.closePath(),m(N)}function R(I=6,N=4,O=.75){n.shadowBlur=I*l,n.shadowOffsetX=1.6*l,n.shadowOffsetY=N*l,n.shadowColor="rgba(0,0,0,"+O+")"}function b(I,N,O,Y,Z=f,Q=0,X=0){n.save(),n.translate(X,N),n.font=O,n.fillStyle=Z;let q=Array.from(I,at=>n.measureText(at).width),nt=q.reduce((at,yt)=>at+yt,0)+Q*(I.length-1);n.scale(Y/nt,1);let ct=-nt/2;for(let at=0;at<I.length;at++){let yt=ct+q[at]/2;Y>80&&(n.fillStyle=h?"rgba(255,255,252,.68)":"rgba(0,0,0,.59)",n.fillText(I[at],yt+.34,.85),n.fillStyle=Z),n.fillText(I[at],yt,0),ct+=q[at]+Q}n.restore()}let M=(I,N=600)=>N+" "+I+"px Arial, sans-serif",w=I=>g(-I,-I*.42,I,I*.42,0,"#20252a",.09,"#c5cacc",.19,"#fff",.31,"#868b90",.42,"#343538",.48,"#090d11",.5,"#a6afb5",.575,"#fff",.76,"#bfc4c5",.89,"#43484c",1,"#eff3f2"),L=1576231,P=()=>(L=Math.imul(L,1664525)+1013904223>>>0,L/4294967296);function B(){let I=n.getImageData(0,0,e,e),N=I.data,O=new Float32Array(8192),Y=e/2;if(u)for(let Z=0;Z<O.length;Z++)O[Z]=(P()+P()+P()-1.5)*18;for(let Z=0;Z<e;Z++){let Q=Z-Y+.5,X=Math.sqrt(Y*Y-Q*Q),q=Math.ceil(Y-X),nt=Math.floor(Y+X);for(let ct=q,at=(Z*e+q)*4;ct<nt;ct++,at+=4){let yt=(P()+P()-1)*(h?4:u?4.4:2.75);if(u){let Xt=ct-Y+.5,F=(Math.atan2(Q,Xt)+s)*8192/a,lt=F|0,tt=F-lt,st=(1-tt)*O[lt&8191]+tt*O[lt+1&8191],rt=Math.min(1,(Xt*Xt+Q*Q)/(Y*Y)*3.9);yt+=rt*(.69*st+.27*O[lt>>2]+.18*O[lt>>5])}N[at]+=yt*(u?.69:1),N[at+1]+=yt,N[at+2]+=yt*(u?1.15:1)}}n.putImageData(I,0,0)}if(y(0,0,500),n.clip(),u){y(0,0,501,x(65,-49,558,0,"#2866a4",.66,"#12467e",1,"#061f44"));let I=[0,"#103264",.062,"#245e99",.127,"#669ac9",.176,"#2c70ad",.24,"#11447f",.309,"#061f47",.366,"#0c3268",.435,"#1a467c",.5,"#103264",.562,"#215b96",.627,"#5b90bf",.676,"#2c70ad",.74,"#11447f",.809,"#061f47",.866,"#0c3268",.935,"#1a467c",1,"#103264"];if(n.createConicGradient)y(0,0,502,d(n.createConicGradient(-1.23,0,0),I));else for(let N=0;N<720;N++){let O=a*N/720,Y=o(O+.43)**4;A([0,0,502*o(O),502*r(O),502*o(O+.011),502*r(O+.011)],"hsl(211,62%,"+(17+35*Y)+"%)")}y(0,0,500,x(0,0,500,0,"rgba(4,24,57,.58)",.38,"rgba(10,37,70,.12)",.75,"rgba(5,14,29,0)",1,"rgba(0,10,29,.37)"))}else h?(y(0,0,501,g(-360,-414,295,470,0,"#d8d9d6",.26,"#fdfdf9",.54,"#edecea",.79,"#f9f9f6",1,"#cbcfce")),y(0,0,501,x(-103,-205,707,0,"rgba(255,255,255,.45)",.63,"rgba(241,246,253,.025)",1,"rgba(80,88,103,.21)"))):(y(0,0,502,g(-281,-438,363,421,0,"#0b0f13",.22,"#171b1e",.54,"#040507",.84,"#070a0c",1,"#171a1d")),y(0,0,501,x(-183,-248,452,0,"rgba(91,104,109,.115)",.72,"rgba(42,58,61,0)",1,"rgba(3,6,8,.13)")));B(),y(0,0,502,x(0,0,500,0,"transparent",.875,"transparent",.936,"rgba(5,10,14,.055)",.975,"rgba(0,0,0,.21)",1,"rgba(0,0,0,.62)")),v(491.7,"rgba(255,255,255,.47)",.86,-2.82,-.69),v(490,"rgba(255,255,255,.32)",.84,.19,1.09),v(498,w(485),3),v(494,"rgba(5,10,12,.58)",1.5);function z(I,N,O,Y=!1){p(I,N,0,()=>{n.scale(O/100,O/100);let Z=Y?f:"rgba(5,8,10,.65)";n.save(),Y||R(5.6,4.1,.72),n.beginPath(),n.moveTo(-28,30),n.lineTo(-45,-24),n.lineTo(-23,9),n.lineTo(-24,-38),n.lineTo(-10,6),n.lineTo(0,-44),n.lineTo(9,6),n.lineTo(24,-38),n.lineTo(23,9),n.lineTo(45,-24),n.lineTo(28,30),n.bezierCurveTo(24,43,-24,43,-28,30),n.closePath(),n.moveTo(22,29),n.ellipse(0,29,22,6.3,0,0,a,!0),n.closePath(),n.fillStyle=Z,n.fill("evenodd"),n.restore();for(let[Q,X]of[[-45,-24],[-24,-38],[0,-44],[24,-38],[45,-24]])y(Q,X,5.6,Z)})}function H(I){(c||u)&&I===3||!c&&I===0||p(0,0,I*a/12,()=>{let N=h?"#3c3f44":"#080a0d";if(R(h?7.1:9.3,h?4:5,h?.48:.86),c&&I===0)A([-66,-437,66,-437,0,-315],N);else if(c&&I%3!==0)y(0,-397,42.5,N);else{let O=c?113:u?122:I%3===0?45:88;n.translate(0,c?-383:-439+O/2),S(c?58:u?39:36,O,h?3:1.5,N)}n.shadowBlur=2.5*l,n.shadowOffsetX=.7*l,n.shadowOffsetY=1.35*l,n.shadowColor="rgba(0,0,0,.61)",_("rgba(10,12,17,.63)",1.4)})}let V=h?300:60;for(let I=0;I<V;I++){let N=I%(V/12)===0,O=I%(V/60)===0;if(!h&&(I===29||I===30||I===31)||h&&I>=141&&I<=159||u&&N)continue;let Y=h?N?36:O?28:12:u?23:N?34:31,Z=h?N?6.6:O?3.7:1.45:u?3.8:N?7.9:4.1;p(0,0,a*I/V,()=>T(-Z/2,-483,Z,Y,f))}if(u)for(let I=0;I<12;I++)I!==6&&p(0,0,I*a/12,()=>{let N=I>=4&&I<=8;p(0,-467,N?s:0,()=>b(String(I?I*5:60).padStart(2,"0"),8,M(23),31))});function U(I,N,O,Y){p(I,N,0,()=>{n.save(),R(6.2,3.1,.56),y(0,0,132+2.8,w(132)),n.restore(),y(0,0,132,g(-65,-113,64,110,0,"#08080a",.21,"#242427",.48,"#08090b",.74,"#18191b",1,"#060609"));for(let q=0;q<19;q++)v(92+2*q,"rgba(220,220,222,.15)",.59);if(v(130.4,"#050508",1.9),v(128.7,"rgba(243,245,247,.52)",.83),v(127.4,"rgba(255,255,255,.36)",1.21,1.18,2.59),v(126.3,"rgba(255,255,255,.28)",.82,-1.87,-.92),v(94.3,"rgba(0,0,0,.82)",3.4),v(93.2,"rgba(249,248,250,.62)",.85),y(0,0,92,w(87)),y(0,0,89,g(-52,-88,40,80,0,"#575a5b",.071,"#c6c7c4",.34,"#fafaf6",.73,"#dadbd9",1,"#f5f5ef")),n.createConicGradient){let q=n.createConicGradient(-.56+I*7e-4,0,0);for(let nt=0;nt<2;nt++)q.addColorStop(.5*nt,"rgba(41,47,52,.23)"),q.addColorStop(.5*nt+.12,"rgba(170,180,184,.08)"),q.addColorStop(.5*nt+.204,"rgba(255,255,252,.73)"),q.addColorStop(.5*nt+.29,"rgba(255,255,252,.19)"),q.addColorStop(.5*nt+.374,"rgba(58,62,66,.16)");q.addColorStop(1,"rgba(41,47,52,.23)"),y(0,0,89,q)}y(0,0,89,x(0,0,89,0,"rgba(22,24,29,.42)",.19,"rgba(45,44,48,.02)",.77,"transparent",.925,"rgba(37,41,44,.13)",1,"rgba(13,17,22,.52)"));for(let q=0;q<32;q++){let nt=3+2.65*q;v(nt,"rgba(45,47,50,.25)",.67),v(nt+.86,"rgba(250,250,250,.35)",.63)}v(86.4,"rgba(255,255,255,.76)",1.23,.3,1.8),v(89,"#56585a",1.7);let Q=O===12?36:O;for(let q=0;q<Q;q++){let nt=q%(O===12?3:5)===0,ct=q%(O===12?9:O/3)===0;p(0,0,a*q/Q,()=>{T(nt?-1.56:-.82,-126,nt?3.12:1.64,ct?3.2:nt?18.3:9.6,"#f4f5f3")})}let X=O===12?4:3;for(let q=0;q<X;q++){let nt=q*a/X,ct=String(q===0?O:q*O/X);b(ct,-o(nt)*108+8.1,M(23.5,600),ct.length===1?13.4:25.1,"#fafbf8",.26,r(nt)*108)}p(0,0,Y,()=>{n.save(),R(4.4,3.1,.53),A([-1,-119,1,-119,3.6,-11,3,40,-3,40,-3.6,-11],"rgba(6,9,11,.76)"),y(0,0,10.6,"#222629"),n.restore()})})}if(h){U(-235,-35,12,-.46),U(235,-35,30,.48),U(0,235,60,2.29);let I="DAYTONA";for(let N=0;N<I.length;N++)p(0,235,(N-3)*.135,()=>b(I[N],-148,M(23.8,700),17,"#b8121b"))}for(let I=0;I<12;I++)H(I);c?(z(0,-256,72),b("ROLEX",-171,'bold 52px "Times New Roman", serif',203,f,1.7),b("OYSTER PERPETUAL DATE",-137,M(23.3),315,f,.77),b("SUBMARINER",163,M(26),204,f,1.2),b("1000",195,M(26),64,f,1.1,-70),b("ft",195,'bold italic 25px "Times New Roman", serif',18,f,.3,-25),b("=",194,M(22),15,f,0,3),b("300",195,M(26),48.5,f,1.12,46),b("m",195,'bold italic 25px "Times New Roman", serif',22,f,.25,88),b("SUPERLATIVE CHRONOMETER",227,M(21.5),348,f,.64),b("OFFICIALLY CERTIFIED",258,M(21.5),270,f,.6)):(z(0,-383,u?109:99),b("ROLEX",-274,'bold 54px "Times New Roman", serif',217,f,1.7),b("OYSTER PERPETUAL",-237,M(24),273,f,.9),u?(b("DATEJUST",-200,M(26),159,f,1.3),b("SUPERLATIVE CHRONOMETER",223,M(21),344,f,.76),b("OFFICIALLY CERTIFIED",254,M(21),261,f,.75)):(b("SUPERLATIVE CHRONOMETER",-205,M(20.8),339,f,.67),b("OFFICIALLY CERTIFIED",-175,M(20.8),264,f,.78),b("COSMOGRAPH",-143,M(22.8),187,f,.96)));let W=468;for(let I of[-1,1])p(I*48,Math.sqrt(W*W-2304),-.102*I,()=>{b(I<0?"SWISS":"MADE",6,M(15),I<0?55:52,f,1.08)});z(0,W+1,17,!0),y(1.3,2,52,x(1.3,2,52,0,"rgba(0,2,6,.68)",.39,"rgba(0,2,6,.46)",.65,"rgba(0,2,6,.077)",1,"transparent")),h||p(351,0,0,()=>{n.save(),R(7.7,4.5,.74),S(149,112.5,4.5,"#090c0e"),n.restore(),S(137,101,1,g(0,-51,0,51,0,"#8d8e8d",.065,"#d3d2ce",.22,"#f8f8f4",.65,"#fffefa",1,"#e6e6e2")),S(137,101,1,g(-68,0,68,0,0,"rgba(39,44,42,.32)",.073,"rgba(92,94,96,.02)",.8,"rgba(33,41,55,0)",1,"rgba(4,5,6,.13)")),S(137,101,1,g(-45,-50,-38,-22,0,"rgba(13,15,19,.37)",.48,"rgba(30,33,37,.07)",1,"rgba(33,41,55,0)")),b("28",33,M(93,500),102,"#090b0e",.26),S(135.5,99.5,1),_("rgba(30,36,40,.52)",1.1)}),n.restore()}var Ni=(i,t)=>new ft(i,t),Ca=new Qr,Pp=Ni(.883,-.024),Lp=Ni(1.81,-.45),Dp=Ni(2.224,-1.34),Dv=Ni(.78,-2.628);Ca.add(new es(Pp,Ni(1.215,-.039),Ni(1.55,-.2),Lp));Ca.add(new es(Lp,Ni(2.07,-.7),Ni(2.224,-.99),Dp));Ca.add(new es(Dp,Ni(2.224,-2.09),Ni(1.655,-2.5),Dv));var Ju=Ca.getLength(),$u=i=>Ca.getPoint(Ls.clamp(i/Ju,0,1)),vr=Ls.smoothstep;function Yu(i){let t=$u(i+.012).sub($u(i-.012));return Math.atan2(t.y,t.x)}var Zu=new Map;function Uv(i,t,e,n,s,r,o){if(!Zu.has(o)){let u=new po(4,4,4,o,1);Zu.set(o,qu(u)),u.dispose()}let a=Zu.get(o).clone(),{position:l,normal:c}=a.attributes,h=new k;for(let u=0;u<l.count;++u){h.fromBufferAttribute(c,u),l.setXYZ(u,Math.sign(l.getX(u))*(i/2-n)+h.x*n,Math.sign(l.getY(u))*(t/2-s)+h.y*s,Math.sign(l.getZ(u))*(e/2-r)+h.z*r);let f=Math.abs(h.z)>.99;h.set(h.x/n,h.y/s,h.z/r).normalize(),f&&(h.x+=l.getX(u)/i*.14,h.y+=l.getY(u)/t*.23,h.normalize()),c.setXYZ(u,h.x,h.y,h.z)}return a}function mo(i,t){let e=new Float32Array(3*i.attributes.position.count);if(typeof t=="number")e.fill(t);else for(let n=0;n<e.length;n+=3){let s=t(n/3);e[n]=e[n+1]=e[n+2]=s}return i.setAttribute("color",new _e(e,3)),i}function Ip(i,t){let e=new Kt,n=new Int32Array(i.attributes.position.count).fill(-1),s=[],r=t.map(o=>(n[o]===-1&&(n[o]=s.push(o)-1),n[o]));for(let[o,a]of Object.entries(i.attributes)){let l=a.itemSize,c=new Float32Array(s.length*l);for(let h=0;h<s.length;h++)for(let u=0;u<l;u++)c[l*h+u]=a.array[s[h]*l+u];e.setAttribute(o,new _e(c,l))}return e.setIndex(r)}function Yn(i,t,e,n,s,r){let o=[],a=[],l=[],c=[],h=Math.max(2,Math.ceil((e-t)/.14)),u=12,f=Math.min(r,s*.46,i*.46,(e-t)*.36),d=(t+e)/2;for(let p=-1;p<=h+1;++p){let m=p<0||p>h,_=m?p<0?t:e:t+f+(e-t-2*f)*p/h,y=n+.115*_*_;for(let v=0;v<u;++v){let T=Math.floor(v/3),S=(T+v%3*.5)*Math.PI/2,A=m?f*.2:f,R=(T===0||T===3?1:-1)*(i/2-f)+A*Math.cos(S),b=(T<2?1:-1)*(s/2-f)+A*Math.sin(S);o.push(R,_,y+b),l.push(R/i+.5,(_-d)/(e-t)+.5);let M=n>-2.65,w=Math.sin(S)*(M?1:-1),L=n<-2.7&&n>-2.75&&_>.28&&_<.42;if(c.push((.62+.38*vr(w,-.88,.88))*(M?.84:1)*(m?.84:1)*(L?.89:1)),p<h+1){let P=(p+1)*u+v,B=(p+1)*u+(v+1)%u;a.push(P,P+u,B,B,P+u,B+u)}}}let g=(h+2)*u;for(let p=1;p<u-1;++p)a.push(0,p,p+1,g,g+p+1,g+p);let x=new Kt;return x.setAttribute("position",new Bt(o,3)),x.setAttribute("uv",new Bt(l,2)),x.setIndex(a),x.computeVertexNormals(),mo(x,p=>c[p])}function Nv(i,t,e,n,s){let r=s?.193:.245,o=s?.664:.584,a=s?-2.77:-2.7905,l=new Ge;l.moveTo(-.264,-.334);let c=[[-.453,.255],[-.236,.396],[0,.459],[.236,.396],[.453,.255]],h=[[-.209,-.078],[-.082,-.036],[.082,-.036],[.209,-.078]];for(let p=0;p<c.length;++p){let[m,_]=c[p];l.lineTo(m-.012,_),l.lineTo(m+.012,_),p<h.length&&l.lineTo(...h[p])}l.lineTo(.264,-.334),l.bezierCurveTo(.228,-.493,-.228,-.493,-.264,-.334);let u=new Rn;u.absellipse(0,-.316,.182,.063,0,2*Math.PI,!1),l.holes.push(u);function f(p,m=!0){p.scale(r,r*.88,r).rotateY(Math.PI).translate(0,o,a);let{position:_,normal:y}=p.attributes,v=new k;for(let T=0;T<_.count;T++){let S=_.getX(T),A=_.getY(T),R=m?.24:0;_.setZ(T,_.getZ(T)+.115*A*A+R*S*S),v.fromBufferAttribute(y,T),v.x-=2*R*S*v.z,v.y-=.23*A*v.z,v.normalize(),y.setXYZ(T,v.x,v.y,v.z)}return p}let d=new xa(l,5);d.scale(1.035,1.035,1).translate(0,0,.006),i(n,f(d,!1));let g=new xn(l,{depth:.04,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:5,steps:1}),x=qu(g);g.dispose(),mo(x,p=>.56+.44*vr(x.attributes.position.getZ(p),0,.042)),i(t,f(x));for(let[p,m]of c){let _=new ln(.051,9,5);_.scale(1,1.136,.65).translate(p,m,.032),mo(_,y=>.6+.4*vr(_.attributes.position.getZ(y),0,.039)),i(e,f(_))}}function Up(i,t){let e=new ne,n=i===2;e.name=n?"Jubilee":"Oyster";let{steel:s,polish:r,dark:o,brush:a}=t,l=i===0?s:r,c=new Map;function h(S,A,R=!1){c.has(S)||c.set(S,[]),A.hasAttribute("color")||mo(A,S===o?.68:1);let b=c.get(S);b.push(A),R&&b.push(A.clone().rotateZ(Math.PI))}let u=.286,f=n?16:10,d=(Ju-u)/f,g=n?.478:.455,x=g/2+.005,p=S=>.495-(n?.098:.095)*Ls.smoothstep(S,u,2.19);function m(S,A){let R=$u(A);return S.rotateX(Yu(A)).translate(0,R.x,R.y)}function _(S,A,R,b=0){let M=R!==0,w=(S+A)/2,L=M?p(w)-x:n?(g-.01)/3:g,P=A-S-(n?.005:.007),B=M?n?.163:.182:n?.177:.189,z=n&&!M?.013:.009,H=Math.min(P*.47,n?M?.061:.107:M?.063:.076),U=Uv(L,P,B,z,H,n&&!M?.082:.047,w<1.45?2:1),{position:W,normal:I}=U.attributes,N=new k,O=M?new Float32Array(W.count):null,Y=new Float32Array(W.count),Z=(Yu(w-.045)-Yu(w+.045))/.09;for(let nt=0;nt<W.count;++nt){let ct=W.getX(nt),at=W.getY(nt),yt=W.getZ(nt);N.fromBufferAttribute(I,nt);let Xt=vr(Math.abs(at),P/2-H,P/2),F=vr(Math.abs(ct),L/2-z,L/2),lt=vr(-yt,-.008,B/2),tt=M&&R*ct>0,st=1-vr(w+at,u-.08,u+.04),rt=tt?.075+.28*st:.425,mt=S===0&&at<0?.11:0;if(Y[nt]=(1-.155*lt)*(1-rt*F)*(1-(.33+mt)*Xt)*(1-mt*.47),M){O[nt]=tt?F:0;let E=.5+R*ct/L,K=p(w+at)-x,it=(p(w+at+.002)-p(w+at-.002))/.004;ct=R*(x+E*K),N.x*=L/K,N.y-=N.x*R*it*E}else ct+=b,yt+=n?.009:.003;S===0&&at<0&&(at+=Math.max(0,Math.sqrt(.993**2-ct*ct)-Pp.x)*Math.min(1,-2*at/P));let ut=Z*at,gt=1+yt*Z;W.setXYZ(nt,ct,at*gt,yt-ut*at*.45);let kt=N.y,Ot=N.z,D=gt+.9*ut*ut;N.y=(kt+.9*ut*Ot)/D,N.z=(gt*Ot-ut*kt)/D,N.normalize(),I.setXYZ(nt,N.x,N.y,N.z)}if(mo(U,nt=>Y[nt]),m(U,w),!M){h(l,U,!0);return}let Q=[],X=[],q=U.index.array;for(let nt=0;nt<q.length;nt+=3){let ct=q[nt],at=q[nt+1],yt=q[nt+2];(O[ct]+O[at]+O[yt]>2.58?X:Q).push(ct,at,yt)}h(a,Ip(U,Q),!0),h(r,Ip(U,X),!0),U.dispose()}function y(S,A,R,b,M,w,L,P){let B=new k(Math.sign(S),-M,0).normalize(),z=new di().setFromUnitVectors(new k(0,0,1),B),H=(W,I)=>L(W.translate(0,0,I).applyQuaternion(z).translate(S,A,R)),V=new He(b*.744,b*.892,.004,12,1,!0),U=new Vn(b*.745,12);if(V.rotateX(Math.PI/2),mo(V,W=>V.attributes.position.getZ(W)<0?.65:1),h(r,H(V,.0036),!0),h(s,H(U,.0056),!0),P){let W=new lr(b*1.45,b*.197);W.rotateZ(w),h(o,H(W,.006),!0)}}function v(S){let A=p(S),R=S<1.63,b=n?.027:.033,M=new He(b,b,2*A+(R?-.044:.004),12);if(h(o,m(M.rotateZ(Math.PI/2),S),!0),R)return;let w=(p(S+.002)-p(S-.002))/.004;for(let L of[-1,1])y(L*A,0,0,b,w,8.7*S,P=>m(P,S),L>0)}for(let S=0;S<=f;++S){let A=S?u+(S-1)*d:0,R=u+S*d;_(A,R,-1),_(A,R,1),n&&_(A,R,0),S&&v((A+R)/2)}for(let S=0;S<=f;++S){let A=S?u+(S-.5)*d:0,R=S<f?u+(S+.5)*d:Ju;if(n){let b=(g+.005)/3;_(A,R,0,-b),_(A,R,0,b)}else _(A,R,0)}h(s,Yn(.716,-.865,.866,-2.626,.064,.021)),h(o,Yn(.763,-.789,.789,-2.665,.037,.012)),h(r,Yn(.829,-.787,.787,-2.695,.068,.023)),h(a,Yn(.801,-.774,.774,-2.729,.027,.011)),i&&h(r,Yn(g,-.757,.757,-2.744,.013,.005));for(let S of[-1,1]){let A=Yn(.021,-.688,.657,-2.594,.009,.003);h(s,A.translate(.294*S,0,0));let R=Yn(.013,-.721,n?.507:.343,-2.742,.006,.0026);h(r,R.translate(.382*S,0,0))}n?h(s,Yn(.782,.548,.779,-2.751,.037,.015)):(h(o,Yn(.824,.368,.762,-2.748,.024,.011)),h(i===1?r:s,Yn(.846,.385,.775,-2.767,.046,.017)),h(o,Yn(.464,.378,.408,-2.783,.017,.007)),h(r,Yn(.628,.393,.43,-2.789,.022,.01))),Nv(h,r,s,o,n);let T=new He(.043,.043,.836,16);h(s,T.rotateZ(Math.PI/2).translate(0,.786,-2.626),!0);for(let S of[-1,1]){let A=new He(.046,.046,.158,16);h(r,A.rotateZ(Math.PI/2).translate(S*.325,.786,-2.626),!0);let R=new Vn(.033,12);h(o,R.rotateY(S*Math.PI/2).translate(S*.419,.786,-2.626),!0),y(S*.418,.786,-2.626,.033,0,.53,b=>b,S<0)}for(let[S,A]of c){let R=_n(A,!1);R.computeBoundingSphere();let b=S.clone();b.vertexColors=!0,b.userData.bracelet=!0;let M=new re(R,b),w=Object.keys(t).find(L=>t[L]===S);b.name=w,M.name=e.name+" / "+w,e.add(M);for(let L of A)L.dispose()}return e}var{PI:Fp,cos:Fv,sin:Bv}=Math,Qu=(i,t,e)=>new Oe({color:i,emissive:t,emissiveIntensity:e,roughness:.5,metalness:.015}),Ov=Qu(15791854,14148312,.61),zv=Qu(15070191,13624540,.59),ju=Qu(11978175,10268584,.32),Ia=new Oe({color:1382171,metalness:.28,roughness:.28}),Jc=new Oe({color:1184792,metalness:.12,roughness:.39}),tf=new Li({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1});tf.userData.handShadow=!0;function $c(i){let t=new Map;function e(s,r){let o=r.index?r.toNonIndexed():r;o.deleteAttribute("uv"),o.attributes.normal||o.computeVertexNormals(),t.has(s)||t.set(s,[]),t.get(s).push(o)}function n(){let s=new ne;s.name=i;for(let[r,o]of t){let a=_n(o,!1),l=new re(a,r);r===tf&&(l.renderOrder=-3),s.add(l);for(let c of o)c.dispose()}return s}return{add:e,build:n}}function Bp(i,t){let e=new Kt;return e.setAttribute("position",new Bt(i,3)),t&&e.setAttribute("color",new Bt(t,4)),e}function xi(i,t,e,n,s,r,o,a=0,l=0){let c=Bv(a),h=Fv(a),u=[[-.86,0],[.86,0],[1,.21],[1,.44],[.95,.62],[.81,.8],[0,1],[-.81,.8],[-.95,.62],[-1,.44],[-1,.21]],f=[o,o,o,r,r,s,s,r,r,o,o],d=t.map(([_,y])=>u.map(([v,T])=>[v*y*h-_*c,l+v*y*c+_*h,e+n*T])),g=new Map;function x(_,y,v,T){g.has(_)||g.set(_,[]),g.get(_).push(...y,...v,...T)}for(let _=1;_<d.length;_++){let y=d[_-1],v=d[_];for(let T=0;T<u.length;T++){let S=(T+1)%u.length;x(f[T],y[T],v[T],v[S]),x(f[T],y[T],v[S],y[S])}}let p=d[0],m=d[d.length-1];for(let _=1;_<u.length-1;_++)x(o,p[0],p[_],p[_+1]),x(r,m[0],m[_+1],m[_]);for(let[_,y]of g)i.add(_,Bp(y))}function ss(i,t,e,n,s=32){let r=new Hn(n.map(([o,a])=>new ft(o,a)),s);r.rotateX(Fp/2),r.translate(0,e,0),i.add(t,r)}function Kc(i,t,e,n,s,r=32){let o=new Vn(n,r);o.translate(0,e,s),i.add(t,o)}function Np(i,t,e,n,s,r=36){ss(i,ju,e,[[n,s],[n-.0018,s+42e-5],[n-.003,s+57e-5]],r),ss(i,t,e,[[n-.003,s+57e-5],[n*.66,s+76e-5],[0,s+85e-5]],r)}function go(i,t,e,n,s){let r=t[0],o=t[t.length-1],l=[[r[0]-n,r[1],0],[r[0]-.5*n,r[1],.19],...t,[o[0]+n*.5,o[1],.19],[o[0]+n,o[1],0]].map(([f,d,g=1])=>[[-d-n,f,0],[-d-.6*n,f,.1*g],[-d-.28*n,f,.45*g],[-d*.78,f,g],[d*.78,f,g],[d+.28*n,f,.45*g],[d+.6*n,f,.1*g],[d+n,f,0]]),c=[],h=[];function u([f,d,g]){c.push(f,d,e),h.push(0,0,0,s*g)}for(let f=1;f<l.length;f++){let d=l[f-1],g=l[f];for(let x=0;x<d.length-1;x++)u(d[x]),u(d[x+1]),u(g[x+1]),u(d[x]),u(g[x+1]),u(g[x])}i.add(tf,Bp(c,h))}function Ku(i,t,e,n,s,r,o,a,l){let c=n,h=s,u=[[t-.003,c*.82],[t,c+.0015],[e,h+.0015],[e+l+.002,l?45e-5:h*.84]];xi(i,u,r,.0016,a,a,a);let f=[[t+.0015,c*.86],[t+.003,c],[e-.002,h],[e+l,l?28e-5:h*.82]];xi(i,f,r+.0013,.0012,o,ju,ju)}function Op(i,t,e){let{steel:n,polish:s,brush:r,dark:o}=e,a=i===0,l=i===1,c=l?Ia:n,h=l?o:s,u=a?zv:Ov,f=$c("Hora"),d=$c("Minuto"),g=$c("Segundo"),x=$c("Eje"),p=.1835,m=.198,_=.213;if(a){let R=t*.381,b=t*.098,M=[[-.034,.013],[0,.028],[.07,.027],[R-.04,.032]],w=[[R+.024,.031],[R+.062,.028],[t*.554,55e-5]];xi(f,M,p,.0082,n,s,o),xi(f,w,p,.0082,n,s,o),Ku(f,.071,R-b+.002,.017,.022,p+.008,u,o,0);let L=p+.0082;ss(f,s,R,[[0,p+1e-4],[b-.004,p+1e-4],[b,p+.003],[b,L],[b-.003,L+.0035],[b-.009,L+.0035],[b-.012,L+.001],[0,L+.001]],44),Kc(f,o,R,b-.009,L+.0016,44),Np(f,u,R,b-.0102,L+.00188,44);for(let P=0;P<3;P++)xi(f,[[-.002,.0047],[b-.008,.0059]],L+.0022,.0018,o,s,o,P*Fp*2/3,R);go(f,[[-.033,.014],[.04,.028],[R-b,.031],[R-b*.62,b*.84],[R,b],[R+b*.62,b*.84],[R+b,.024],[t*.554,.001]],.1821,.015,.52)}else{let R=t*(l?.554:.592),b=t*(l?.032:.034),M=[[-.031,.009],[-.009,.024],[.044,b],[R-.027,b*.96],[R,55e-5]];xi(f,M,p,.0089,c,h,o),Ku(f,t*(l?.173:.148),R-.039,b*.54,b*.53,p+.00865,u,l?Jc:o,0),go(f,M,.1821,.015,l?.46:.53)}let y=t*(a?.926:l?.89:.91),v=t*(a?.029:l?.023:.024),T=y-(a?.058:.029),S=[[-.041,.009],[-.015,.021],[.055,v],[T,v*.91],[y,5e-4]];xi(d,S,m,.0089,c,h,o),Ku(d,t*(a?.107:l?.211:.154),T-.012,v*.55,v*.49,m+.00865,u,l?Jc:o,a?.027:0),go(d,S,.1822,.02,l?.4:.49);let A=t*.938;if(a){let R=A*.785,b=t*.045,M=[[-.196,.006],[-.021,.0075],[.012,.0063],[A-.025,.0045],[A,.001]];xi(g,M,_,.0056,s,s,o),ss(g,s,-.176,[[0,_],[.02,_],[.023,_+.003],[.021,_+.007],[0,_+.007]],24),Kc(g,r,-.176,.014,_+.0077,24),ss(g,s,R,[[0,_],[b-.002,_],[b,_+.002],[b,_+.007],[b-.004,_+.009],[b-.006,_+.009],[b-.008,_+.006],[0,_+.006]]),Kc(g,o,R,b-.006,_+.008),Np(g,u,R,b-.007,_+.00816),go(g,[[-.198,.006],[-.176,.022],[-.15,.006],[R-b,.005],[R,b],[R+b,.005],[A,.001]],.1823,.022,.33)}else if(l){let R=[[-t*.246,.007],[-t*.222,.0145],[-t*.157,.0145],[-t*.128,.0058],[.041,.0054],[A-.047,.0037],[A,5e-4]];xi(g,R,_,.0062,Jc,o,Ia),xi(g,[[-t*.225,.005],[-t*.172,.005]],_+.0063,.0011,o,o,Ia),go(g,R,.1823,.021,.27)}else{let R=[[-t*.247,.005],[-t*.228,.0095],[-t*.08,.008],[.035,.006],[A-.048,.0038],[A,5e-4]];xi(g,R,_,.0062,s,n,o),go(g,R,.1823,.021,.33)}return ss(x,o,0,[[0,.1825],[.034,.1825],[.034,.187],[.029,.194],[.029,.2],[.026,.21],[.026,.22],[.023,.223],[0,.223]],36),ss(x,l?Ia:r,0,[[.025,.2196],[.028,.2202],[.0285,.2213],[.0277,.22265],[.023,.2234]],40),ss(x,l?Ia:s,0,[[0,.222],[.022,.222],[.026,.224],[.025,.2285],[.021,.2306],[.019,.231],[.014,.231],[.012,.228],[0,.228]],40),Kc(x,Jc,0,.013,.229,36),ss(x,s,0,[[0,.2291],[.0089,.2291],[.0094,.232],[.006,.234],[0,.235]],28),{hands:[f.build(),d.build(),g.build()],hub:x.build()}}var jc=2*Math.PI,yr=new Oe({color:15791854,roughness:.53,metalness:.015,emissive:14148312,emissiveIntensity:.61}),ef=new Oe({color:11978175,roughness:.57,metalness:.025,emissive:10268584,emissiveIntensity:.32}),Pa=new Oe({color:1316378,roughness:.29,metalness:.24}),{cos:zp,sin:kp}=Math;function Vp(i,t,e){let{steel:n,polish:s,brush:r,dark:o}=e,a=t/500,l=i===1,c=new ne,h=new Map;c.name="Applied dial furniture";let u=0,f=0,d=0;function g(w,L,P=0){u=w,f=L,d=P}function x(w,L){let P=jc*w/12;g(L*kp(P),L*zp(P),-P)}function p(w,L){if(w.deleteAttribute("uv"),w.index){let P=w;w=P.toNonIndexed(),P.dispose()}w.attributes.normal||w.computeVertexNormals(),d&&w.rotateZ(d),w.translate(u*a,f*a,0),h.has(L)||h.set(L,[]),h.get(L).push(w)}function m(w,L,P){let B=new Kt;B.setAttribute("position",new Bt(w,3)),P&&B.setAttribute("normal",new Bt(P,3)),p(B,L)}function _(w,L){let P=Array.from({length:L+1},(B,z)=>[zp(z*jc/L),kp(z*jc/L)]);for(let B=1;B<w.length;B++){let[z,H]=w[B-1],[V,U,W]=w[B],I=U-H,N=(z-V)*a,O=Math.hypot(I,N),Y=[],Z=[],Q=(X,q,nt)=>{let[ct,at]=P[X];Y.push(q*a*ct,q*a*at,nt),Z.push(ct*I/O,at*I/O,N/O)};for(let X=0;X<L;X++)Q(X,z,H),Q(X+1,z,H),Q(X,V,U),V>0&&(Q(X+1,z,H),Q(X+1,V,U),Q(X,V,U));m(Y,W,Z)}}function y(w,L,P){let B=w/2,z=L/2;return[[-B+P,-z],[B-P,-z],[B,-z+P],[B,z-P],[B-P,z],[-B+P,z],[-B,z-P],[-B,-z+P]]}function v(w,L){for(let P=1;P<w.length;P++){let[B,z]=w[P-1],[H,V,U]=w[P],W=[];for(let I=0;I<B.length;I++){let N=(I+1)%B.length,O=B[I],Y=B[N],Z=H[I],Q=H[N],X=(q,nt)=>W.push(q[0]*a,q[1]*a,nt);X(O,z),X(Y,z),X(Z,V),X(Y,z),X(Q,V),X(Z,V)}m(W,U)}if(L){let[P,B]=w[w.length-1],z=[];for(let H=1;H<P.length-1;H++)for(let V of[P[0],P[H],P[H+1]])z.push(V[0]*a,V[1]*a,B);m(z,L)}}function T(w,L,P){let B=(z,H,V)=>[y(w-2*z,L-2*z,l?2.2:1.1),H,V];v([B(0,1e-4),B(.2,.0052,o),B(3.3,.0098,s),B(P-2,.0114,l?o:n),B(P-.7,.0102,s),B(P,.0078,o),B(P+1.2,.00877,ef),B(P+2.34,.00935,yr)],yr)}function S(){_([[42.7,1e-4],[42.5,.0053,o],[41.8,.0088,n],[39.2,.0115,s],[37.9,.0113,n],[36.9,.01025,s],[36.4,.0078,o],[34.7,.0087,ef],[32.7,.00923,yr],[27.8,.00962,yr],[0,.00981,yr]],48)}function A(){g(0,0);let w=(L,P,B)=>[[0,B],[L,P],[-L,P]];v([[w(66,437,315),1e-4],[w(65.8,436.8,315.3),.0052,o],[w(60.6,433.5,321),.0106,s],[w(56.5,431,328),.0114,n],[w(55,430,330),.0091,s],[w(54.4,429.8,331),.008,o],[w(53,429,333),.0088,ef],[w(51,427.8,335),.00955,yr]],yr)}function R(){g(351,0),v([[y(149,112.5,4.5),15e-5],[y(148,111.5,4),.0024,o],[y(145,108.5,3),.0043,s],[y(142,105.5,2),.0046,r],[y(140,103.5,1.45),.00405,s],[y(137,100.5,1.2),.0016,n],[y(136,99.5,.85),25e-5,o]])}function b(w,L){g(0,w);let P=L*a/100,B=[[-28,-30],[-45,24],[-23,-9],[-24,38],[-10,-6],[0,44],[9,-6],[24,38],[23,-9],[45,24],[28,-30]],z=new Ge(B.map(([Z,Q])=>new ft(Z*P,Q*P)));z.bezierCurveTo(24*P,-43*P,-24*P,-43*P,-28*P,-30*P);let H=new Rn;H.absellipse(0,-29*P,22*P,6.3*P,0,jc,!1,0),z.holes.push(H);let V=Math.min(.00108,P*.92),U=new xn(z,{depth:.0046,bevelEnabled:!0,bevelSize:V,bevelThickness:.00175,bevelSegments:2,curveSegments:12});U.translate(0,0,.00185);let W=U.attributes.position,I=U.attributes.normal,N=51*P,O=.0032,Y=O/.0082;for(let Z=0;Z<W.count;Z++){let Q=W.getX(Z),X=W.getZ(Z),q=1+Y*(1-(Q/N)**2),nt=I.getZ(Z)/q,ct=I.getX(Z)+nt*2*X*Y*Q/(N*N),at=I.getY(Z),yt=Math.hypot(ct,at,nt)||1;W.setZ(Z,X*q),I.setXYZ(Z,ct/yt,at/yt,nt/yt)}p(U,s);for(let Z=1;Z<=9;Z+=2){let[Q,X]=B[Z],q=new ln(1,12,8);q.scale(5.55*P,5.55*P,.0056),q.translate(Q*P,X*P,.00585),p(q,s)}}function M(w,L,P){g(w,L),_([[135,15e-5],[134.6,.0014,o],[133.2,.0039,s],[132.4,.0042,r],[131.3,.00375,s],[130.2,4e-4,n]],96),_([[92.7,2e-4],[91.1,.0022,n],[89.6,.00248,s],[88.4,.00155,r],[87.6,1e-4,o]],80),g(w,L,-P),v([[[[-3.25,-40],[3.25,-40],[4,10],[1.1,120],[-1.1,120],[-4,10]],.00455],[[[-3,-39.5],[3,-39.5],[3.7,10],[.96,119.5],[-.96,119.5],[-3.7,10]],.0057,n],[[[-2.53,-38.9],[2.53,-38.9],[3.31,10],[.66,118],[-.66,118],[-3.31,10]],.0064,s],[[[-.59,-38.1],[.59,-38.1],[.7,10],[.24,117],[-.24,117],[-.7,10]],.0071,Pa]],Pa),_([[10.4,1e-4],[10,.0075,Pa],[9.4,.00887,o],[8.4,.00965,s],[6.6,.00987,n],[5.5,.0091,s],[4.35,.00815,Pa],[3.45,.00815,Pa],[3.25,.0097,s],[2.5,.01031,n],[0,.0105,r]],28)}if(i===0){A();for(let w=1;w<12;w++)w!==3&&(w%3===0?(x(w,383),T(58,113,6.3)):(x(w,397),S()));b(256,72)}else{b(383,l?99:109);for(let w=1;w<12;w++)if(l||w!==3){let L=l?w%3===0?45:88:122;x(w,439-L/2),T(l?36:39,L,l?8.5:7.8)}}l?(M(-235,35,-.46),M(235,35,.48),M(0,-235,2.29)):R();for(let[w,L]of h){let P=_n(L,!1);c.add(new re(P,w));for(let B of L)B.dispose()}return c}var rf={value:new de(0,0,0,0)},of={value:new Jt},Xp={value:1};function qp(i,t,e,n,s){rf.value.set(i,t,e,n),of.value.setRGB(s[0]/255,s[1]/255,s[2]/255)}var nf,sf;function Yp(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Zp(i,t,e){let n=new or(i,t,t,tn);return n.name=e,n.wrapS=n.wrapT=Xr,n.generateMipmaps=!0,n.magFilter=je,n.minFilter=Wn,n.anisotropy=4,n.needsUpdate=!0,n}function kv(){if(nf)return nf;let i=512,t=new Uint8Array(i*i*4),e=Yp(32768),n=Float32Array.from({length:i},()=>e()*2-1),s=Float32Array.from({length:i*16},()=>e()*2-1),r=Float32Array.from({length:1024},()=>e()*2-1),o=(a,l,c)=>a+c*(l-a);for(let a=0;a<i;a++)for(let l=0;l<i;l++){let c=(a*i+l)*4,h=a>>5,u=o(s[h*i+l],s[(h+1&15)*i+l],(a&31)/32),f=l>>4,d=f+1&31,g=(a>>4)*32,x=g+32&1023,p=(l&15)/16,m=o(o(r[g+f],r[g+d],p),o(r[x+f],r[x+d],p),(a&15)/16);t[c]=128+n[l]*77+u*49,t[c+1]=255*e(),t[c+2]=128+53*(n[l+1&511]-n[l+511&511])+19*u,t[c+3]=128+115*m}return nf=Zp(t,i,"Acero / cepillado")}function Jp(){if(sf)return sf;let i=1024,t=new Uint8Array(i*i*4),e=Yp(2648003);for(let s=0;s<t.length;s+=4)t[s]=t[s+1]=128;function n(s,r,o,a,l,c){let h=Math.sin(o),u=Math.cos(o),f=(e()-.5)*a*.026,d=Math.ceil(a*1.45);for(let g=1;g<d;g++){let x=g/d-.5,p=x*a,m=4*f*x*x,_=s+h*p+u*m,y=r+u*p-h*m,v=Math.min(1,(.5-Math.abs(x))*6)*(.78+.22*e()),T=Math.floor(_),S=Math.floor(y);for(let A=S-1;A<=S+2;A++)for(let R=T-1;R<=T+2;R++){let b=R-_,M=A-y,w=1-(b*b+M*M)/(l*l);if(w<=0)continue;let L=4*((R&1023)+i*(A&1023)),P=c*v*w;if(P*255<=t[L+2])continue;let B=c*v*(b*u-M*h)/l*w*2.45;t[L]=128+124*B*u,t[L+1]=128-124*B*h,t[L+2]=255*P}}}for(let s=0;s<270;s++){let r=i*e(),o=i*e(),a=(e()-.5)*(s%3===0?3.12:.54),l=8+102*e()**2,c=.89+.96*e(),h=.32+.63*e();n(r,o,a,l,c,h),s%7===0&&n(r+3+3*e(),o-5,a+.026,l*.81,c*.86,h*.57)}for(let s=0;s<51;s++){let r=i*e(),o=i*e(),a=.69+1.22*e(),l=88+163*e();for(let c=Math.floor(o)-2;c<=o+2;c++)for(let h=Math.floor(r)-2;h<=r+2;h++){let u=((h-r)**2+(c-o)**2)/(a*a);u<1&&(t[4*((h&1023)+i*(c&1023))+3]=l*(1-u))}}return sf=Zp(t,i,"Uso / marcas y polvo del zafiro")}function $p(i,t,e){return i.customProgramCacheKey=()=>t,i.onBeforeCompile=n=>{Object.assign(n.uniforms,{lightMove:rf,edgeTint:of,millTex:{value:kv()}}),n.vertexShader=`varying vec3 piecePosition; varying vec3 viewN; varying vec3 toEye;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      piecePosition=position;
      viewN=normalize(normalMatrix*normal);
      toEye=normalize(-mvPosition.xyz);`),n.fragmentShader=`
      uniform vec4 lightMove;
      uniform vec3 edgeTint;
      uniform sampler2D millTex;
      varying vec3 piecePosition;
      varying vec3 viewN;
      varying vec3 toEye;
      float lobe(float d,float w){float t=d/w;return exp(-t*t);}
    `+n.fragmentShader,e(n)},i}var Vv=`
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
`,Hv=`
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
`,Hp=new WeakSet;function Kp(i){i.traverse(t=>{if(!t.isMesh)return;let e=t.material;if(!e.isMeshStandardMaterial||e.metalness<.4||e.map||e.transparent||Hp.has(e))return;Hp.add(e);let n=e.userData.bracelet===!0,r=e.roughness>=.25?1:e.roughness>=.19?.52:.115,o="metal-mill-"+r+(n?"link":"case"),a=n?"vec3 axis=vec3(0.,2.3716*(position.z+1.34),-position.y);":`float ear=step(.985,length(position.xy))*step(.645,abs(position.y))*(1.-step(.109,position.z));
       vec3 axis=mix(vec3(-position.y,position.x+.000001,0.),vec3(0.,1.,0.),ear);`;e.defines={...e.defines,USE_ANISOTROPY:""},$p(e,o,l=>{l.uniforms.wearAmount=Xp,l.uniforms.wearTex={value:Jp()},l.uniforms.anisotropyVector={value:new ft(.018+.232*r,0)};let c=`varying vec3 finishAxis; varying vec3 finishN;
`;l.vertexShader=c+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        ${a}
        finishAxis=normalMatrix*axis;
        finishN=normal;
        vUv=position.xy;
      `),l.fragmentShader=c+`uniform sampler2D wearTex; uniform float wearAmount;
`+l.fragmentShader,n&&(l.fragmentShader=l.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`)),l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${n?Vv:Hv}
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
        outgoingLight*=1.-.33*underside*(1.-smoothstep(.0,.32,lightMove.w));
        `}
        #include <opaque_fragment>`)})})}function af(i,t,e){return $p(i,"enamel-optic-"+t+"-"+e,n=>{n.vertexShader=`uniform vec4 lightMove; varying vec3 dialHalf;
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
      #include <opaque_fragment>`)})}function Gp(i,t,e,n,s,r=0){let o=[],a=[],l=[],c=[],h=0;for(let f=0;f<n.length;f++){let[d,g]=n[f],x=o.length/3,p=d===0,m=0,_=0;for(let y of[-1,1]){let v=n[f+y];if(!v)continue;let T=y*(v[0]-d),S=y*(v[1]-g),A=Math.hypot(i*T,S);m+=T/A,_+=S/A}for(let y=0;y<(p?1:s);y++){let v=y*2*Math.PI/s,T=Math.cos(v),S=Math.sin(v),A=(Math.abs(T)**e+Math.abs(S)**e)**(-1/e),R=d*i*A*T,b=d*t*A*S,M=p?0:-_*Math.sign(T)*Math.abs(T*A)**(e-1)/i,w=p?0:-_*Math.sign(S)*Math.abs(S*A)**(e-1)/t,L=p?f===0?1:-1:m,P=1/Math.hypot(M-r*L,w,L);o.push(R,b,g+r*R),a.push((M-r*L)*P,w*P,L*P),c.push(.5+R/(2*i),.5+b/(2*t))}if(f>0)for(let y=0;y<s;y++){let v=(y+1)%s;f===1?l.push(h,x+y,x+v):p?l.push(h+y,x,h+v):l.push(h+y,x+y,x+v,h+y,x+v,h+v)}h=x}let u=new Kt;return u.setAttribute("position",new Bt(o,3)),u.setAttribute("normal",new Bt(a,3)),u.setAttribute("uv",new Bt(c,2)),u.setIndex(l),u}var jp=.209,Qp=.155,Qc=2.6;function Wp(i,t,e,n){let s=new Ve({uniforms:{faceMap:{value:i},radius:{value:t},lightMove:rf,edgeTint:of,wearAmount:Xp,wearTex:{value:null}},transparent:!0,depthWrite:!1,side:En,toneMapped:!1,vertexShader:`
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
      uniform vec4 lightMove;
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
        vec2 q=abs(xy/vec2(${jp},${Qp}));
        return pow(pow(q.x,${Qc})+pow(q.y,${Qc}),1./${Qc});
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
          // the numerals. The date fades as the two pieces move apart.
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
          float attached=(1.-smoothstep(.002,.119,lightMove.w))*smoothstep(.17,.535,eyeLocal.z);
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
          float ar=.058*indigo+.038*lip+.018*lightMove.w;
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
      }`});return s.onBeforeCompile=r=>{r.uniforms.wearTex.value=Jp()},s}function tm(i,t,e){let n=new ne,r=Gp(t,t,2,[[0,.0137],[.25,.0135],[.52,.0128],[.75,.0118],[.91,.0109],[.97,.01045],[.984,.01025],[.991,.0095],[.997,.007],[1,.0031],[1,-.0069],[.998,-.0101],[.992,-.0129],[.982,-.0135],[.92,-.0135],[0,-.0135]],136),o=new re(r,Wp(e,t,!1,i!==1));if(o.name="Zafiro",o.position.z=.253,o.renderOrder=6,n.add(o),i!==1){let a=t-.022,l=[[0,.0578],[.13,.05715],[.26,.055],[.39,.0515],[.52,.0464],[.64,.0401],[.75,.0329],[.84,.0256],[.913,.0187],[.963,.0124],[.991,.0077],[1,.0046],[.997,.0025],[.984,65e-5],[.948,-32e-5],[.82,-42e-5],[0,-42e-5]],c=Gp(jp*a,Qp*a,Qc,l,56,-.0062),h=new re(c,Wp(e,a,!0,!0));h.name="Lupa de fecha",h.position.set(.702*a,0,.2651),h.renderOrder=8,n.add(h)}return n}var yi=Math.PI*2,{sin:nh,cos:hf}=Math,xo=(i,t,e=1)=>new Oe({color:i,roughness:t,metalness:e}),Gv=i=>new Li({color:i,toneMapped:!1}),eh={steel:xo(12698824,.21,.977),polish:xo(15264236,.112,.99),dark:xo(4540494,.24,.92),brush:xo(9672603,.315,.96)},{steel:vi,polish:Ee,dark:_i,brush:uf}=eh,La=xo(1513498,.27,.62),Wv=Gv(15987423);function lf(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new ts(e);return n.colorSpace=Pe,n.anisotropy=4,new Li({map:n,toneMapped:!1})}function Xv(i,t,e){let n=e*.5,s=n-2,r=t===0;i.translate(n,n),i.scale(s/500,s/500);let o=i.createLinearGradient(-480,410,340,-490);(r?["#073125","#126145","#0b3927","#154f37","#258158"]:["#050609","#19191b","#050605","#151519","#28292b"]).forEach((d,g)=>o.addColorStop(g/4,d)),i.fillStyle=o,i.fillRect(-520,-520,1040,1040);let l=r?382:396,c=i.createRadialGradient(0,0,l,0,0,500);for(let[d,g]of[[0,.68],[.025,.28],[.105,.03],[.39,0],[.865,0],[.968,.18],[1,.61]])c.addColorStop(d,"rgba(1,3,5,"+g+")");i.fillStyle=c,i.fillRect(-510,-510,1020,1020);let h=i.createLinearGradient(-310,-490,390,485);["#d2d4d5","#ffffff","#a8aaa9","#fff","#c4c8cb"].forEach((d,g)=>h.addColorStop(g/4,d)),i.fillStyle=i.strokeStyle=h,i.textAlign="center",i.textBaseline="middle",i.shadowColor="#000a",i.shadowBlur=3,i.shadowOffsetY=1.8;function u(d,g){i.save(),i.rotate(d),g(),i.restore()}function f(d,g,x){i.beginPath(),i.arc(d,g,x,0,yi),i.fill()}if(r)for(let d=0;d<60;d++)u(yi*d/60,()=>{d===0?(i.beginPath(),i.moveTo(-37,-477),i.lineTo(37,-477),i.lineTo(0,-407),i.fill(),i.fillStyle="#282b2c",f(0,-451,19),i.fillStyle="#f6f4df",f(0,-451,14)):d%10===0?(i.font="bold 68px Arial",i.fillText(d+"",0,-442)):d%5===0?i.fillRect(-10,-477,20,65):d<=15&&i.fillRect(-4,-479,8,29)});else{let d=[60,65,70,75,80,85,90,100,110,120,130,140,150,160,180,200,240,300,400];[..."UNITS PER HOUR"].forEach((x,p)=>u(.45+(p-6.5)*.0308,()=>{i.font="bold 20px Arial",i.fillText(x,0,-454)}));for(let x=0;x<d.length;x++){let p=d[x],m=yi*60/p;u(m,()=>{i.font="bold 39px Arial",i.fillText(String(p),0,-453),i.beginPath(),i.moveTo(-7,-430),i.lineTo(7,-430),i.lineTo(0,-414),i.fill()});let _=d[x+1]||460;for(let y=p+(_-p)/5;y<_-.1;y+=(_-p)/5)u(yi*60/y,()=>f(0,-426,3))}i.lineWidth=1.6,i.beginPath(),i.arc(0,0,403,0,yi),i.stroke()}}function th(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.material.transparent||e.material.map)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;n.deleteAttribute("uv"),n.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t){let s=_n(n);i.add(new re(s,e));for(let r of n)r.dispose()}}function qv(i,t){let e=i===0,n=i===2,s=(p,m)=>{let _=xo(p.color,m,p.metalness);return _.vertexColors=!0,_},r=s(Ee,.139),o=s(e?vi:Ee,e?.273:.167),a=s(Ee,.09),l=s(uf,.29),c=new Map([r,o,a,l].map(p=>[p,{v:[],n:[],occ:[]}])),h=p=>Math.min(1,Math.max(0,p)),u=Ls.smoothstep,f=[0,.095,.18,.245,.306,.37,.435,.5,.56,.61,.652,.68,.706,.728,.756,.786,.819,.85,.878,.91,.954,1.005,1.056,1.103,1.13,1.143,1.153,1.159,1.161];function d(p){let m=Math.abs(p),_=h((m-.245)/.916),y=h((m-.4)/.76),v=m<.245?Math.sqrt(.984**2-m*m):.953-.235*_-.197*_*_+.119*_*_*_-(e?0:n?.028:.018)*Math.sin(_*2.33),T=m<=1.143?0:.018-Math.sqrt(Math.max(0,.018**2-(m-1.143)**2)),S=v-T,A=Math.max(.501,Math.sqrt(Math.max(0,.86**2-m*m)))+T*.62,R=.097-.031*y*y-.046*y*y*y-T*.85,b=-.181-.036*y*y-.035*y*y*y+T,M=.029-.012*y,w=(e?.017:.012)*(1-.26*y),L=S-A-w,P=Math.asin(h((m-1.143)/.018)),B=[];function z(H,V,U,W,I,N=1){let O=h((H-A)/(S-A)),Y=(m>.92?u(m,.92,1.161):0)*(.013*O*O+.004*(1-O)**3),Z=1-.61*(1-u(Math.hypot(H,p),.973,1.047))*u(V,.016,.098),Q=1-.53*(1-u(H,.5,.525))*u(m,.79,1);B.push({p:[H,p-Math.sign(p)*Y,V],nx:U,nz:W,mat:I,ao:N*Z*Q,tip:P})}z(A,R-.026,-1,.03,a,.67),z(A+.002,R-.014,-.82,.61,a,.79),z(A+.008,R-.008,-.43,.9,a),z(A+.014,R-.006,-.135,1,o);for(let H of[.26,.51,.745,.92,1]){let V=H-.39;z(A+L*H,R-.002-.022*V*V,.044*V/L,1,H===1?a:o)}return z(S-w*.71,R-.012,.485,.875,a),z(S-w*.19,R-.018,.78,.67,a),z(S-8e-4,R-.022,.965,.27,r),z(S,R-.031,1,.038,r),z(S+.002,R-.069,1,.002,r),z(S+.001,b+.107,1,-.039,r),z(S-.004,b+.055,1,-.119,r),z(S-.008,b+.03,.937,-.35,r),z(S-M*.63,b+.012,.694,-.73,a),z(S-M,b+.004,.21,-.984,l),z(A+L*.5,b,.007,-1,l),z(A+.014,b+.003,-.23,-.976,l),z(A+.004,b+.011,-.82,-.58,l),z(A,b+.023,-1,-.06,r,.68),B}let g=f.slice(1).reverse().map(p=>-p).concat(f).map(d),x=g[0].length;for(let p=0;p<g.length;p++)for(let m=0;m<x;m++){let _=g[Math.max(0,p-1)][m].p,y=g[Math.min(g.length-1,p+1)][m].p,v=g[p][m],{nx:T,nz:S,tip:A}=v,R=-(T*(y[0]-_[0])+S*(y[2]-_[2]))/(y[1]-_[1]),b=new k(T,R,S).normalize();A>0&&b.lerp(new k(0,Math.sign(v.p[1]),0),Math.pow(nh(A),1.33)).normalize(),v.n=b}for(let p of[-1,1]){let m=function(_,y,v,T){let S=c.get(T);for(let A of p===1?[_,y,v]:[_,v,y]){let{p:R,n:b,ao:M}=A;S.v.push(p*R[0],R[1],R[2]),S.n.push(p*b.x,b.y,b.z),S.occ.push(M,M,M)}};for(let _=0;_<g.length-1;_++)for(let y=0;y<x;y++){let v=(y+1)%x,T=g[_][y],S=g[_][v],A=g[_+1][y],R=g[_+1][v];m(T,S,A,T.mat),m(A,S,R,T.mat)}for(let _ of[g[0],g[g.length-1]]){let y={p:[(_[0].p[0]+_[12].p[0])/2,_[0].p[1],(_[0].p[2]+_[x-1].p[2])/2],n:_[0].n,ao:1};for(let v=0;v<x;v++){let T=_[v],S=_[(v+1)%x];T.p[1]>0?m(y,T,S,r):m(y,S,T,r)}}}for(let[p,m]of c){let _=new Kt;for(let[y,v]of[["position",m.v],["normal",m.n],["color",m.occ]])_.setAttribute(y,new Bt(v,3));t(_,p)}}function cf(i,t,e,n=!1){let s=[],r=[],o=([l,c,h,u],[f,d],g)=>{let x=yi*(g+f)/t;return[(l+d*h)*hf(x),(l+d*h)*nh(x),c+d*u]};for(let l=0;l<t;l++){let c=i.map(u=>e.map(f=>o(u,f,l))),h=[];if(n)for(let u=1;u<c.length;u++){h[u]=[];for(let f=1;f<e.length;f++){let d=new k(...c[u-1][f-1]),g=new k(...c[u-1][f]).sub(d),x=new k(...c[u][f-1]).sub(d);h[u][f]=g.cross(x).normalize()}}for(let u=1;u<c.length;u++)for(let f=1;f<e.length;f++){let d=c[u-1][f-1],g=c[u-1][f],x=c[u][f-1],p=c[u][f];if(s.push(...d,...g,...x,...g,...p,...x),n){let m=h[u][f],_=m.clone().lerp(h[u-1]?.[f]||m,u===2?.25:.5).normalize().toArray(),y=m.clone().lerp(h[u+1]?.[f]||m,u===1?.75:.5).normalize().toArray();r.push(..._,..._,...y,..._,...y,...y)}}}let a=new Kt;return a.setAttribute("position",new Bt(s,3)),n?a.setAttribute("normal",new Bt(r,3)):a.computeVertexNormals(),a}function em(i){let t=new ne,e=new ne,n=new ne,s=new ne,r=new ne,o=new ne,a=Up(i,eh);t.add(e,n,s,r,o,a);let l=e,c=i===2,h=i===1,u=c?.805:h?.751:.724;function f(M,w,L=0,P=0,B=0,z=l){let H=new re(M,w);return H.position.set(L,P,B),z.add(H),H}function d(M,w,L,P,B,z,H,V,U){return f(new po(P,B,z,1,H),V,M,w,L,U)}function g(M,w,L,P,B=0){return f(new Es(B,M,M>.4?160:36),L,0,0,w,P)}function x(M,w,L=128){let P=new Hn(M.map(([B,z])=>new ft(B,z)),L);return P.rotateX(Math.PI/2),f(P,w)}function p(M,w,L,P){return f(new As(M,w,w<.006?5:8,w<.006?112:144),P,0,0,L)}function m(M,w,L,P,B,z,H=0){let V=[];for(let W=0;W<B;W++){let I=W*yi/B,N=(W+1)*yi/B,O=(I+N)*.5,Y=(at,yt,Xt)=>[at*hf(yt),at*nh(yt),Xt],Z=Y(M,I,L),Q=Y(M,N,L),X=Y(w,I,P),q=Y(w,N,P),nt=Y(M+H,O,L+.008),ct=Y(w+H,O,P+.015);V.push(...Z,...nt,...ct,...Z,...ct,...X,...nt,...Q,...q,...nt,...q,...ct)}let U=new Kt;U.setAttribute("position",new Bt(V,3)),U.computeVertexNormals(),f(U,z)}x([[.779,-.22],[.822,-.218],[.862,-.212],[.918,-.195],[.945,-.175],[.957,-.145],[.966,-.104],[.967,.047],[.961,.082],[.946,.094],[.904,.095],[.871,.092],[.836,.087],[.803,.079],[.79,.052],[.752,.04],[.752,-.196],[.779,-.22]],vi),x([[.862,.089],[.927,.085],[.956,.086],[.975,.092],[.978,.095],[.975,.099],[.921,.101],[.862,.089]],_i),qv(i,f),p(.852,.007,.088,_i),p(.811,.006,.079,Ee),p(.755,.01,.038,_i),p(.781,.016,-.218,La),p(.969,.0048,.098,La);for(let M=0;M<4;M++)p(.752,.004,-.199+.01*M,uf);for(let M=0;M<4;M++){let w=(M+.5)*yi/4,L=.864*nh(w),P=.864*hf(w);f(new He(.041,.041,.008,24).rotateX(Math.PI/2),_i,L,P,.093),f(new He(.035,.035,.008,24).rotateX(Math.PI/2),vi,L,P,.097),d(L,P,.101,.057,.008,.002,.001,_i).rotation.z=w}l=o,x([[0,-.326],[.54,-.326],[.6,-.323],[.66,-.3],[.69,-.271],[.749,-.267],[.789,-.231],[.786,-.22],[.745,-.21],[.738,-.174],[.714,-.17],[.708,-.244],[.62,-.279],[0,-.279]],uf),p(.66,.012,-.295,Ee),p(.783,.012,-.228,Ee),p(.708,.006,-.197,_i),p(.62,.006,-.275,vi),m(.753,.781,-.271,-.237,114,Ee,.014);for(let M=0;M<5;M++)p(.74,.004,-.215+M*.009,Ee);l=n;let _=c?.981:h?.997:.989;if(x([[u,.101],[.913,.1],[.959,.1],[_-.012,.104],[_-.002,.112],[_,.127],[_,.154],[_-.003,.169],[_-.012,.177],[u+.013,.215],[u,.194],[u,.101]],Ee),p(_-.012,.0038,.106,La),!h&&!c&&(f(cf([[.984,.109,.009,-.002],[.986,.117,.019,-.002],[.986,.159,.019,.001],[.982,.17,.018,.002],[.974,.178,.009,.003]],120,[[0,0],[.17,.19],[.365,.96],[.635,.96],[.83,.19],[1,0]]),vi),p(.983,.0038,.174,Ee)),c)f(cf([[.968,.142,.011,0],[.979,.161,.013,.006],[.979,.174,.01,.014],[.956,.185,.004,.014],[.87,.212,.002,.013],[.827,.229,0,.0105],[.817,.234,0,.003]],84,[[0,0],[.052,.041],[.452,.965],[.5,1],[.548,.965],[.948,.041],[1,0]],!0),Ee),p(.822,.0065,.235,Ee),p(.815,.0025,.239,_i);else{let M=af(lf(1536,(P,B)=>Xv(P,i,B)),i,!0),w=new Es(u+.018,.97,160,5),L=w.attributes.position;for(let P=0;P<L.count;P++){let B=Math.hypot(L.getX(P),L.getY(P)),z=(.97-B)/(.952-u);L.setZ(P,.189+(.97-B)*.21+.0034*Math.sin(z*Math.PI))}w.computeVertexNormals(),f(w,M),p(.969,.0025,.189,La),p(.979,.0101,.187,Ee),p(u+.019,.0029,.235,_i),h||(f(new As(.036,.009,9,32),Ee,0,.875,.216),f(new ln(.032,16,10),Wv,0,.875,.216).scale.z=.57)}x([[u+.016,.237],[u,.234],[u-.012,.223],[u-.024,.164],[u-.024,.104]],vi),p(u+.015,.008,.235,Ee),p(u-.026,.006,.169,_i);let y=lf(2048,(M,w)=>{let L=w/2;M.translate(L,L),M.fillStyle="#aaaeb0",M.fillRect(-L,-L,w,w),M.fillStyle="#4c5155",M.textAlign="center",M.textBaseline="middle",M.font="bold 18px Arial";for(let P=0;P<60;P++){let B=P===30?"SWISS":"ROLEX";M.save(),M.rotate(P*yi/60),M.fillText(B,0,-L+14,74),M.restore()}});g(u+.004,.236,y,n,u-.016),l=s,x([[0,.123],[u-.021,.123],[u-.019,.158],[u-.022,.167],[0,.167]],_i),p(u-.026,.004,.159,Ee);let v=af(lf(1536,(M,w)=>Cp(M,i,w)),i,!1);g(u-.022,.168,v);let T=Vp(i,u-.022,eh);T.position.z=.168,s.add(T);let S=tm(i,u,v.map);t.add(S),l=e;function A(M,w,L,P){let B=M!==0,z=-.018,H=(I,N)=>f(I.rotateY(Math.PI/2),N,L,M,z);function V(I,N){let O=I.map(([Y,Z])=>new ft(w*Y,P*Z));H(new Hn(O,48).rotateX(Math.PI/2),N)}V([[.55,-.95],[.61,-.95],[.63,-.38],[.8,-.37],[.82,.18],[.6,.22]],_i),V([[.65,-.61],[.87,-.59],[.91,-.55],[.91,-.52],[.78,-.49]],Ee),V([[.67,-.48],[.83,-.48],[.91,-.44],[.938,-.37],[.938,B?.13:.36],[.912,B?.19:.438],[.77,B?.218:.49],[.7,B?.222:.52]],vi);let U=B?.135:.356,W=cf([[w*.888,-P*.443,w*.033,0],[w*.928,-P*.373,w*.085,0],[w*.928,P*U,w*.085,0],[w*.904,P*(U+.064),w*.018,0]],B?30:36,[[0,0],[.32,.94],[.42,1],[.58,1],[.68,.94],[1,0]]);if(H(W,Ee),B)V([[.6,.132],[.82,.16],[.82,.292],[.64,.32]],La),V([[.72,.245],[.86,.266],[.916,.318],[.925,.46],[.908,.515],[.86,.56],[.77,.581],[.42,.603],[0,.61]],Ee);else{V([[.84,.391],[.932,.43],[.94,.462],[.904,.514],[.812,.562],[.694,.581],[.49,.591],[.23,.598],[0,.6]],Ee);let I=w*.0098,N=[[-28,-30],[-45,24],[-22,-9],[-24,38],[-10,-6],[0,44],[10,-6],[24,38],[22,-9],[45,24],[28,-30]],O=new Ge(N.map(([Q,X])=>new ft(Q*I,X*I)));O.bezierCurveTo(24*I,-43*I,-24*I,-43*I,-28*I,-30*I);let Y=new Rn;Y.absellipse(0,-29*I,21*I,6*I,0,yi,!1,0),O.holes.push(Y);let Z=new xn(O,{depth:.004,bevelEnabled:!0,bevelThickness:.0016,bevelSize:.001,bevelSegments:1,curveSegments:8});H(Z.translate(0,.005,.59*P),vi);for(let Q=1;Q<10;Q+=2){let[X,q]=N[Q];H(new ln(I*5.2,10,6).scale(1,1,.71).translate(X*I,q*I+.005,P*.596),vi)}if(c)H(new ha(.005,.034,3,7).rotateZ(Math.PI/2).translate(0,-.065,.593*P),vi);else for(let Q=-1;Q<=1;Q++)H(new ln(.006,8,5).translate(Q*.022,-.066,.594*P),vi)}}if(A(0,c?.128:.143,1.061,.164),h&&(A(.365,.112,.992,.186),A(-.365,.112,.992,.186)),!c)for(let M of[-1,1]){let w=new Ge;w.moveTo(.876,M*.16),w.lineTo(1.042,M*.155),w.bezierCurveTo(1.075,M*.153,1.093,M*.162,1.093,M*.184),w.bezierCurveTo(1.094,M*.228,1.027,M*.217,.973,M*.252),w.quadraticCurveTo(.946,M*.268,.914,M*.319),w.lineTo(.876,M*.16);let L=new xn(w,{depth:.18,steps:1,bevelEnabled:!0,bevelThickness:.017,bevelSize:.008,bevelSegments:3,curveSegments:6}),P=L.attributes.position;for(let B=0;B<P.count;B++){let z=Ls.smoothstep(P.getX(B),.952,1.123);P.setZ(B,(P.getZ(B)-.09)*(1-.51*z)-.021)}L.computeVertexNormals(),f(L,Ee)}let{hands:R,hub:b}=Op(i,u,eh);return r.add(...R,b),th(e),th(n),th(s),th(o),Kp(t),{group:t,hands:R,body:e,rim:n,dial:s,needles:r,cover:S,face:u,band:a,back:o,model:i}}var{sin:_o,cos:vo,PI:nm,min:Yv,max:Zv,exp:Jv}=Math,$v=2*nm,Mi=(i,t,e)=>{let n=Zv(0,Yv(1,(i-t)/(e-t)));return n*n*(3-2*n)},Ce=(i,t,e,n)=>Mi(i,t-n,t)*(1-Mi(i,e,e+n));function Kv(i){let n=new Float32Array(2097152),s=0;for(let l=0;l<512;l++){let c=((l+.5)/512-.5)*nm,h=_o(c),u=vo(c);for(let f=0;f<1024;f++){let d=((f+.5)/1024-.5)*$v,g=u*vo(d),x=u*_o(d),p=g+.18*h-.048*x,m=h-.087*g+.176*x,_=h+g*.25,y=.018+.022*(h+1),v=y,T=y*1.06,S=Ce(_,.5,.79,.105)*(.69+.51*x+.195*h);S+=Ce(_,.825,.93,.024)*(3.1+2.2*x),S+=Ce(h-.26*g,.57,.94,.09)*Ce(x,-.98,.06,.14)*1.33,S*=1-.91*Ce(p,-.495,-.421,.027),y+=S*.962,v+=S,T+=S*1.065;let A=Ce(h,-.73,.79,.094),R=Ce(p,.39,.728,.026)*A*(.75+2.14*Mi(p,.395,.66));R+=Ce(p,.755,.776,.012)*A*4.45,R+=Ce(p,-.878,-.802,.03)*3.25,R+=Ce(p,-.75,-.555,.07)*(.39+1.3*Mi(-p,.554,.71)),R+=Ce(g-.125*h,-.39,-.143,.019)*Mi(x,.55,.77)*(.32+1.2*Mi(h,-.41,.66)),y+=R,v+=R*1.005,T+=R*1.018;let b=Ce(m,-.65,-.325,.09)*(.705+.43*Mi(x,-.8,.2))+Ce(m,-.708,-.676,.011)*4.76+Ce(m,-.125,-.078,.018)*Ce(g,-.83,.22,.16)*.81;y+=b*1.039,v+=b*.998,T+=b*.946;let M=(1-.957*Ce(g+.14*h,.19,.337,.035))*(1-.971*Ce(p,-.565,-.422,.028))*(1-.963*Ce(h+.093*g,-.36,-.194,.036)*Mi(x,.05,.45)),w=.012+.068*Ce(h-.11*g,-.625,-.39,.09)+.037*Mi(h,.4,.97),L=5.34*Jv(-440*((g+.615)**2+(h-.336)**2))*Mi(x,.16,.56)+3.76*Ce(p,.621,.637,.007)*Mi(x,.18,.68);n[s++]=(y*M+w+L)*.95,n[s++]=(v*M+w+L)*.954,n[s++]=(T*M+w+L)*.956,n[s++]=1}}let r=new or(n,1024,512,tn,Xn);r.mapping=no,r.needsUpdate=!0;let o=new ho(i),a=o.fromEquirectangular(r).texture;return o.dispose(),r.dispose(),a}function im(i,t){i.environment=Kv(t);let e=new eo(16775925,1.04),n=new eo(12117247,1.28),s=new ya(15988479,6906467,.245);i.add(s,e,n),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),Object.assign(e.shadow.camera,{left:-2.88,right:2.88,top:2.88,bottom:-2.88,near:1,far:24}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-17e-5,e.shadow.normalBias=.0027,t.shadowMap.enabled=!0,t.shadowMap.type=tc,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let r=new Jt,o=new Jt(15332351);return function(l,c,h,u,f,d,g,x,p){r.setRGB(p[0]/255,p[1]/255,p[2]/255),n.color.copy(o).lerp(r,.46),n.position.set(vo(c)*8,_o(c)*8,-2.44+1.24*g),n.intensity=(.67+.98*g)*(1-.69*x),e.position.set(-6+1.58*_o(l*.62)+1.9*f,8+.72*vo(l*.53)-1.6*d,10),e.intensity=.953+.135*g,i.environmentRotation.set(.078*_o(l*.43)+.077*d,.242*_o(.73*l)+.153*vo(.335*l)+.615*u*h+.11*x+.185*f,-.065*vo(l*.515)-.057*f+.086*u*h)}}var jv=`
  varying vec2 st;
  void main(){
    st=position.xy*.5+.5;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,Qv=`
  varying vec2 st;
  uniform sampler2D product;
  uniform vec2 pitch;
  vec4 measure(vec2 uv) {
    vec4 c=texture2D(product,uv);
    float l=dot(c.rgb,vec3(.26,.63,.11));
    // Separate point-like returns from broad highlights on a white dial.
    float peak=smoothstep(.79,.998,l);
    return vec4(c.a,peak*peak,l,c.a-l);
  }
  void main(){
    vec2 o=pitch*1.02;
    gl_FragColor=.25*(measure(st+o)+measure(st-o)+measure(st+vec2(o.x,-o.y))+measure(st+vec2(-o.x,o.y)));
  }
`,ty=`
  varying vec2 st;
  uniform sampler2D product;
  uniform sampler2D levels;
  uniform vec2 pitch;
  uniform vec3 spectral;
  uniform vec2 pupil;
  uniform vec2 tilt;
  uniform vec2 anchor;
  uniform vec4 action;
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

  vec4 sharpSample(vec2 uv){return texture2D(product,uv);}
  // Soft rolloff beyond the focus plane. Labels and the crystal stay sharp.
  vec4 focus(vec4 mainSample,float radius){
    if(radius<.16||mainSample.a<.23)return mainSample;
    vec2 d=radius*pitch;
    vec2 u=d*vec2(.866,.5),v=d*vec2(-.866,.5),w=d*vec2(0.,1.);
    vec4 softened=(mainSample*2.+sharpSample(st+u)+sharpSample(st-u)+sharpSample(st+v)+sharpSample(st-v)+sharpSample(st+w)+sharpSample(st-w))*.125;
    return mix(mainSample,softened,smoothstep(.16,.97,radius));
  }
  void main(){
    float Tm=action.x, motion=action.y,macro=action.z,open=action.w;
    float phase=path.x;
    float px=2./min(size.x,size.y);
    vec2 uv=(st-.5)*size*px;
    vec2 axis=unitAngle(phase);
    vec2 n=uv/max(length(uv),.0001);
    float energy=dot(n,axis);
    vec3 ice=mix(spectral,pearl,.51);
    vec3 metal=mix(spectral,pearl,.79);
    float power=path.y;
    float edge=1.-smoothstep(.887,1.,max(abs(st.x-.5),abs(st.y-.5))*2.);
    float spin=path.z;
    float spread=path.w;
    vec2 center=(anchor*.19+pupil*.092)*(1.-open);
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
    float scalePower=(1.-.88*macro)*(1.-.83*open);
    vec3 orbit=caustic(plate,angular,1.,Tm,px,ice,spread);
    vec2 rear=rot(-.61-.28*tilt.y)*(v+.043*pupil);
    rear.x*=1.14+.064*cos(Tm*.55);rear.y*=.901+.056*tilt.x;
    orbit+=.52*caustic(rear,1.68-.68*spin,-1.,Tm+.96,px,metal,spread*.41);
    orbit+=milledScale(dial,.033*Tm+.135*tilt.x+.26*spread,phase,px,metal,spread);
    vec3 back=orbit*scalePower*(1.14+.46*power+.51*spread);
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
    back+=mix(spectral,ice,.246)*foil*scalePower*(1.+motion*.92);

    // Mip levels come from the actual watch silhouette, so each link and
    // detached layer casts a separate, directional pool of reflected light.
    float base=max(0.,log2(min(size.x,size.y)/520.));
    vec2 offset=axis*(.013+.011*power)*min(size.x,size.y)*pitch;
    vec4 lo=textureLod(levels,st,base+.65);
    vec4 mid=textureLod(levels,st-offset*.46,base+1.9);
    vec4 wide=textureLod(levels,st-offset,base+3.1);
    vec4 raw=sharpSample(st);
    float radialDepth=length(uv-anchor);
    float blur=smoothstep(.55,.995,radialDepth)*(1.-macro)*(1.-open)*min(1.53,.00165*min(size.x,size.y));
    vec4 body=focus(raw,blur);
    float rim=(.38+spec(energy,3.)+.49*spec(-energy,5.))*(.73+.57*power);
    float spill=(.45*lo.r+.309*mid.r+.173*wide.r)*rim;
    back+=(spectral*.88+metal*.12)*spill*(1.-.59*macro)*(1.-.47*open);
    back+=ice*lo.g*.129+metal*mid.g*.081;
    float spot=radial(length(uv-.49*axis-center),.41)+.44*radial(length(uv+.51*axis),.36);
    back+=spectral*(.042+.031*power)*spot*(1.-.8*macro);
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
    float mask=1.-smoothstep(.853,.999,abs(2.*st.y-1.));
    float vignette=mix(1.,mask,macro);
    float opacity=clamp(body.a*vignette,0.,1.);
    vec3 surface=rgb*vignette;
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
`;function sm(i){let t=new Qi,e=new ji,n={product:{value:null},levels:{value:null},pitch:{value:new ft},spectral:{value:new k},pupil:{value:new ft},tilt:{value:new ft},anchor:{value:new ft},action:{value:new de},path:{value:new de},size:{value:new ft},sensorPitch:{value:new ft(1,1)},printGrain:{value:.055}},s=new Kt;s.setAttribute("position",new Bt([-1,-1,0,3,-1,0,-1,3,0],3));let r=g=>new Ve({uniforms:n,vertexShader:jv,fragmentShader:g,toneMapped:!1,depthTest:!1,depthWrite:!1,blending:mi}),o=r(Qv),a=r(ty),l=new re(s,o);l.frustumCulled=!1,t.add(l);let c=null,h=new kn(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:Wn}),u=new k;function f(g,x){g===n.size.value.x&&x===n.size.value.y||(c&&c.dispose(),c=new aa(g,x),c.magFilter=je,c.minFilter=je,h.setSize(Math.max(1,Math.ceil(g*.25)),Math.max(1,Math.ceil(x*.25))),n.product.value=c,n.levels.value=h.texture,n.size.value.set(g,x),n.pitch.value.set(1/g,1/x))}function d(g,x,p,m,_,y,v,T,S,A,R,b,M,w,L){let P=i.domElement.width,B=i.domElement.height;f(P,B),n.sensorPitch.value.set(i.domElement.clientWidth/P,i.domElement.clientHeight/B),i.copyFramebufferToTexture(c),u.set(0,0,.19).applyMatrix4(g.body.matrixWorld).project(x);let z=Math.min(P,B);n.anchor.value.set(u.x*P/z,u.y*B/z).clampScalar(-.71,.71),n.action.value.set(p,L,v,T),n.pupil.value.set(R,b),n.tilt.value.set(Math.sin(w),Math.sin(M)),n.path.value.set(m,y,_,S),n.spectral.value.set(A[0]/255,A[1]/255,A[2]/255),l.material=o,i.setRenderTarget(h),i.render(t,e),l.material=a,i.setRenderTarget(null),i.render(t,e)}return{render:d}}var{PI:vn,sin:Ln,cos:Zn,hypot:ff,atan2:ih}=Math,os=2*vn,Ds=(i,t,e)=>[i*Zn(t),i*Ln(t),e];function Xe(i,t,e,n){let s=new ne,r=new Map;s.name=n,s.position.set(t,e,0),i.add(s);function o(d,g){r.has(d)||r.set(d,[]);let x=g.index?g.toNonIndexed():g;x.deleteAttribute("uv"),x.attributes.normal||x.computeVertexNormals(),r.get(d).push(x)}function a(d,g){let x=new Kt;x.setAttribute("position",new Bt(g,3)),o(d,x)}function l(d,g,x,p,m,_,y=24){let v=new He(p,p,_,y,1);v.rotateX(vn/2),v.translate(g,x,m+.5*_),o(d,v)}function c(d,g,x,p,m,_,y,v=40){let T=[[p,_],[m,_],[m,_+y],[p,_+y],[p,_]],S=new Hn(T.map(([A,R])=>new ft(A,R)),v);S.rotateX(vn/2),S.translate(g,x,0),o(d,S)}function h(d,g,x,p,m,_,y,v){let T=new gn(ff(p-g,m-x),_,v);T.rotateZ(ih(m-x,p-g)),T.translate((g+p)*.5,(x+m)*.5,y+v*.5),o(d,T)}function u(d,g,x,p){let m=new Ge(g.map(y=>new ft(...y))),_=new xn(m,{depth:p,bevelEnabled:!1,steps:1});_.translate(0,0,x),o(d,_)}function f(){for(let[d,g]of r){let x=_n(g,!1);s.add(new re(x,d));for(let p of g)p.dispose()}return r.clear(),s}return{disc:l,ring:c,bar:h,plate:u,facets:a,add:o,part:s,finish:f}}function Mo(i,t,e,n,s,r){i.disc(t.brass,e,n,s*1.35,r,.004,16),i.ring(t.polish,e,n,s*.96,s*1.22,r+.004,.003,16);let o=new ln(s,12,4,0,os,0,vn/2);o.rotateX(vn/2),o.scale(1,1,.36),o.translate(e,n,r+.004),i.add(t.ruby,o),i.disc(t.dark,e,n,s*.32,r+.004+s*.33,.002,10)}function rs(i,t,e,n,s,r,o=0){i.disc(t.dark,e,n,s,r,.004,18),i.disc(t.polish,e,n,s*.89,r+.004,.004,18);let a=s*.84*Zn(o),l=s*.84*Ln(o);i.bar(t.black,e-a,n-l,e+a,n+l,s*.25,r+.008,.0018)}function Da(i,t,e,n,s,r,o,a,l=0){for(let c=0;c<s;c++){let h=os*c/s+l,u=Zn(h),f=Ln(h),d=[[n*.84,-r*.79],[n*1.38,-r*.52],[e*.91,-r*.39],[e,-r*.68],[e,r*.68],[e*.91,r*.39],[n*1.38,r*.52],[n*.84,r*.79]];i.plate(t,d.map(([g,x])=>[g*u-x*f,g*f+x*u]),o,a)}}function Pn(i,t,e,n,s,r,o,a=0,l=!1){let c=os/n,h=2*e/n,u=l?[[-.48,.74],[-.23,.74],[.169,1],[.287,.97],[.346,.746]]:[[-.32,1-.76*h/e],[-.121,1+.61*h/e],[.121,1+.61*h/e],[.32,1-.76*h/e]],f=[];for(let x=0;x<n;x++)for(let[p,m]of u){let _=a+c*(x+p),y=o||e*.36;f.push([Ds(e*m,_,s),Ds(e*m,_,s+r),Ds(y,_,s),Ds(y,_,s+r)])}let d=[];function g(x,p,m,_){d.push(...x,...p,...m,...x,...m,..._)}for(let x=0;x<f.length;x++){let[p,m,_,y]=f[x],[v,T,S,A]=f[(x+1)%f.length];g(p,v,T,m),g(m,T,A,y),g(_,S,v,p),g(_,y,A,S)}i.facets(t,d),o||i.disc(t,0,0,e*.38,s+3e-4,r,12)}function yo(i,t,e,n,s,r,o=0){let a=e*.82;Pn(i,t.brass,e,n,s,.009,a,o),i.ring(t.gold,0,0,a,a+.006,s+.008,.0025,48),Da(i,t.gold,a+.003,e*.174,r,.018,s+6e-4,.0078,o),i.disc(t.brass,0,0,e*.18,s-.001,.013,22)}function Mr(i,t,e,n){let s=t[0]-i[0],r=t[1]-i[1],o=ff(s,r)/(e+n),a=ih(r,s);return{big:e*o,small:n*o,phase:a,mesh:a+vn+vn/n}}function ey(i,t,e,n,s){let r=e;Pn(i,t.brass,r,96,.086,.013,r-.038,n),i.disc(t.dark,0,0,r-.035,.084,.012,68),i.ring(t.gold,0,0,r-.051,r-.026,.095,.019,72);let o=[];for(let a=0;a<=230;a++){let l=a/230,c=os*6.35*l,h=.046+(r-.104)*l,u=Ds(h,c,.102),f=Ds(h+.009,c,.102);if(a){let d=(a-1)/230,g=os*6.35*d,x=.046+(r-.104)*d,p=Ds(x,g,.102),m=Ds(x+.009,g,.102);o.push(...p,...m,...f,...p,...f,...u)}}i.facets(t.brush,o),Pn(i,t.steel,s.big,56,.114,.012,s.big-.048,s.phase),i.ring(t.polish,0,0,s.big-.049,s.big-.043,.125,.002,60),Da(i,t.brush,s.big-.044,.084,5,.052,.115,.01,.17),i.disc(t.steel,0,0,.088,.101,.024,36),i.ring(t.polish,0,0,.057,.081,.125,.003,32),rs(i,t,0,0,.049,.126,.65)}function ny(i,t,e,n,s){let r=Xe(i,...e,"Chronergy");Pn(r,t.steel,.129,15,.104,.009,.085,.13,!0),Da(r,t.polish,.088,.021,5,.009,.105,.007),Pn(r,t.polish,s.small,6,.0702,.011,0,s.mesh),r.disc(t.steel,0,0,.019,.071,.059,16),Mo(r,t,0,0,.014,.128);let o=n[0]-e[0],a=n[1]-e[1],l=ff(o,a),c=ih(a,o),h=.176,u=Xe(i,e[0]+h*Zn(c),e[1]+h*Ln(c),"\xC1ncora"),f=l-h-.019;u.plate(t.steel,[[-.03,-.017],[.037,-.014],[f-.055,-.009],[f-.043,.009],[.039,.014],[-.03,.017]],.11,.01);for(let d of[-1,1]){let g=d<0?-.082:-.076;u.bar(t.steel,-.008,0,-.009,d*.087,.017,.106,.012),u.bar(t.polish,-.009,d*.087,g,d*.082,.018,.106,.012),u.bar(t.ruby,g+.012,d*.082,g-.021,d*.077,.017,.105,.015),u.bar(t.steel,f-.059,0,f-.036,d*.015,.015,.11,.013),u.bar(t.polish,f-.036,d*.015,f,d*.021,.012,.11,.022)}return Mo(u,t,0,0,.014,.119),{escape:r.finish(),lever:u.finish(),axis:c}}function iy(i,t,e){let s=10.6*os,r=360,o=new Float32Array((r+1)*12),a=[];for(let _=0;_<r;_++){let y=_*4;for(let[v,T]of[[0,1],[1,2],[2,3],[3,0]])a.push(y+v,y+T+4,y+T,y+v,y+v+4,y+T+4)}let l=new Kt,c=new _e(o,3).setUsage(Ps),h=new _e(new Float32Array(o.length),3).setUsage(Ps);l.setAttribute("position",c),l.setAttribute("normal",h),l.setIndex(a);let u=t.blue.clone();u.side=Gn,u.color.setHex(2321904),u.isMeshStandardMaterial&&(u.metalness=.42),u.emissive&&(u.emissive.setHex(214187),u.emissiveIntensity=.76);let f=new re(l,u);f.name="Parachrom",f.frustumCulled=!1,i.add(f);let d=.036,g=.64*e-d,x=1.18-s;function p(_){let y=6*_*(d+g/3)/(s-_);for(let v=0;v<=r;v++){let T=v/r,S=x+s*T+_*(1-T)*(1-T),A=Math.min(1,Math.max(0,(T-.925)/.021)),R=Math.min(1,Math.max(0,(T-.95)/.05)),b=d+g*T+y*T*(1-T)-e*.148*R*R*(3-2*R),M=.192+.02*A*A*(3-2*A),w=Zn(S),L=Ln(S),P=4*v;c.setXYZ(P,(b-.003)*w,(b-.003)*L,M),c.setXYZ(P+1,(b+.003)*w,(b+.003)*L,M),c.setXYZ(P+2,(b+.003)*w,(b+.003)*L,M+.009),c.setXYZ(P+3,(b-.003)*w,(b-.003)*L,M+.009),h.setXYZ(P,-.6*w,-.6*L,-.8),h.setXYZ(P+1,.6*w,.6*L,-.8),h.setXYZ(P+2,.6*w,.6*L,.8),h.setXYZ(P+3,-.6*w,-.6*L,.8)}c.needsUpdate=h.needsUpdate=!0}p(0);let m=Xe(i,.492*e*Zn(1.18),.492*e*Ln(1.18),"Pit\xF3n");return m.disc(t.steel,0,0,.014,.194,.026,14),m.disc(t.polish,0,0,.011,.22,.006,12),m.finish(),p}function sy(i,t,e,n){let s=new ne;s.position.set(e[0],e[1],0),i.add(s);let r=Xe(s,0,0,"Volante Microstella");r.ring(t.brass,0,0,n-.024,n,.137,.036,88),r.ring(t.gold,0,0,n-.022,n-.002,.172,.004,88),r.ring(t.gold,0,0,n-.028,n-.015,.145,.008,76),Da(r,t.gold,n-.016,.058,4,.03,.146,.015,.14),r.disc(t.brass,0,0,.062,.142,.021,32);for(let l=0;l<4;l++){let c=os*l/4+.64,h=n-.062,u=Zn(c),f=Ln(c);r.bar(t.gold,u*(h-.009),f*(h-.009),u*(n-.014),f*(n-.014),.011,.151,.01);let d=new He(.017,.017,.023,8);d.rotateZ(-vn*.5+c),d.translate((h+.009)*u,(h+.009)*f,.157),r.add(t.gold,d),r.bar(t.polish,u*(h-.006),f*(h-.006),u*(h+.019),f*(h+.019),.004,.174,.002)}r.disc(t.steel,0,0,.033,.13,.065),r.disc(t.blue,0,0,.039,.19,.012,20),r.disc(t.brass,0,0,.028,.202,.007,20),r.disc(t.polish,0,0,.014,.208,.016,16),r.disc(t.ruby,.021,.027,.008,.13,.018,12);let o=r.finish(),a=iy(s,t,n);return l=>{o.rotation.z=l,a(l)}}function ry(i,t){let e=Xe(i,0,0,"Embrague vertical"),n=Xe(i,.268,-.262,"Contador del cron\xF3grafo"),s=Xe(i,.039,-.572,"Arrastre del totalizador"),r=Mr([0,0],[.268,-.262],36,48),o=Mr([.039,-.572],[.268,-.262],60,12);Pn(e,t.steel,r.big,36,.103,.009,r.big-.036,r.phase),Da(e,t.brush,r.big-.031,.055,6,.027,.104,.007),e.disc(t.brush,0,0,.102,.096,.021,32),e.ring(t.polish,0,0,.065,.094,.117,.004,28),yo(n,t,r.small,48,.103,5,r.mesh),Pn(n,t.polish,o.small,12,.13,.012,0,o.mesh),n.disc(t.steel,0,0,.026,.084,.066,18),Mo(n,t,0,0,.018,.149),yo(s,t,o.big,60,.131,6,o.phase),Mo(s,t,0,0,.024,.145);let a=Xe(i,.42,-.574,"Rueda de pilares");Pn(a,t.steel,.131,16,.131,.012,.084),a.disc(t.dark,0,0,.116,.119,.023,36),a.ring(t.polish,0,0,.114,.119,.14,.004,32);for(let f=0;f<8;f++){let d=f*os/8,g=[[.071,-.185],[.108,-.19],[.115,-.132],[.115,.136],[.109,.19],[.071,.185]],x=g.map(([p,m])=>[p*.965*Zn(d+m*.92),p*.965*Ln(d+m*.92)]);a.plate(t.steel,g.map(([p,m])=>[p*Zn(d+m),p*Ln(d+m)]),.141,.029),a.plate(t.polish,x,.17,.003)}a.ring(t.polish,0,0,.041,.055,.142,.011,24),rs(a,t,0,0,.038,.147,.64),a.finish();let l=Xe(i,0,0,"B\xE1scula y martillo");l.plate(t.brush,[[.519,-.643],[.624,-.568],[.724,-.343],[.818,-.276],[.842,-.301],[.758,-.379],[.656,-.596],[.587,-.676]],.147,.014),l.bar(t.polish,.616,-.605,.739,-.371,.008,.161,.002),l.plate(t.steel,[[.418,-.451],[.447,-.398],[.445,-.26],[.374,-.146],[.188,-.059],[.117,-.079],[.084,-.036],[.18,-.02],[.418,-.116],[.49,-.258],[.487,-.419],[.447,-.483]],.146,.012),l.bar(t.polish,.201,-.042,.391,-.119,.007,.158,.002),rs(l,t,.727,-.367,.035,.161,2.05),rs(l,t,.456,-.283,.032,.158,-.38),l.finish();let c=e.finish(),h=n.finish(),u=s.finish();return f=>{c.rotation.z=f,h.rotation.z=-f*36/48,u.rotation.z=-h.rotation.z*12/60}}function oy(i,t,e,n,s){let r=n.small/27,o=.133,a=e[0]+o,l=e[1]-Math.sqrt((r*46)**2-o*o),c=ih(l-e[1],o),h=c+vn+vn/19+(c-n.mesh)*27/19,u=Xe(i,a,l,"Pi\xF1\xF3n de remontuar"),f=r*19;Pn(u,t.polish,f,19,.113,.012,f-.035,h),u.disc(t.brush,0,0,f-.034,.111,.013,26),u.ring(t.brass,0,0,.032,.045,.123,.005,20),rs(u,t,0,0,.029,.127,.38);let d=u.finish(),g=Xe(i,0,0,"Tija y trinquete");function x(b,M,w,L,P=14){let B=new He(w,w,M-b,P);B.rotateZ(vn/2),B.translate((b+M)*.5,0,.149),g.add(L,B)}x(.768,.978,.011,t.steel),x(.784,.842,.022,t.brush,10),x(.835,.849,.024,t.polish),x(.885,.925,.023,t.dark);for(let b=0;b<6;b++)x(.888+.006*b,.891+.006*b,.024,t.polish);if(s)return g.finish(),b=>{d.rotation.z=-b*27/19};let p=-2.237,m=r*35,_=a+(f+m)*Zn(p),y=l+(f+m)*Ln(p),v=Xe(i,_,y,"Rueda de carga");yo(v,t,m,35,.114,5,p+vn+vn/35+(p-h)*19/35),v.ring(t.steel,0,0,.049,.063,.122,.007,28),v.disc(t.dark,0,0,.051,.123,.006,24),rs(v,t,0,0,.04,.129,1.17);let T=v.finish(),S=.31,A=-.574;g.plate(t.brush,[[S-.041,A+.01],[.404,-.422],[_-m+.007,y-.044],[_-m-.008,y-.111],[.38,-.535],[.324,-.618],[.261,-.607]],.106,.019),g.bar(t.polish,.303,-.557,.419,-.386,.007,.125,.0025),g.disc(t.dark,S,A,.056,.084,.021,24),rs(g,t,S,A,.038,.125,.89);let R=[];for(let b=0;b<=22;b++){let M=-1.64+b*.028;R.push([.823*Zn(M),.823*Ln(M)])}R.push([.467,-.659],[.359,-.583],[.355,-.597],[.436,-.674]);for(let b=22;b>=0;b--){let M=-1.64+b*.028;R.push([.804*Zn(M),.804*Ln(M)])}return g.plate(t.steel,R,.094,.013),g.disc(t.dark,-.044,-.811,.052,.079,.016,24),rs(g,t,-.044,-.811,.041,.107,-.61),g.finish(),b=>{d.rotation.z=-b*27/19,T.rotation.z=b*27/35}}function rm(i,t){let e=new ne,n=new ne;e.name=i?"Cron\xF3grafo 4131":"Rodaje 3235",n.name="Oscilador";let s=i?[-.473,-.31]:[-.445,-.325],r=i?.313:.342,o=i?[.31,.425]:[.33,.408],a=i?[-.063,.49]:[-.083,.474],l=[-.19,.25],c=[0,0],h=[-.373,.077],u=[.679,.126],f=Mr(o,a,96,12),d=Mr(a,l,72,9),g=Mr(l,c,75,10),x=Mr(c,h,96,6),p=Mr(o,u,56,27),m=Xe(e,...o,"Barrilete");ey(m,t,f.big,f.phase,p);let _=Xe(e,...a,"Primera rueda");Pn(_,t.steel,f.small,12,.085,.015,0,f.mesh),_.disc(t.steel,0,0,.019,.073,.071,16),yo(_,t,d.big,72,.13,5,d.phase),Mo(_,t,0,0,.018,.142);let y=Xe(e,...l,"Rueda de media");Pn(y,t.steel,d.small,9,.128,.014,0,d.mesh),yo(y,t,g.big,75,.155,5,g.phase),y.disc(t.steel,0,0,.018,.106,.061,16),Mo(y,t,0,0,.014,.164);let v=Xe(e,0,0,"Segundero");yo(v,t,x.big,96,.0712,6,x.phase),v.disc(t.steel,0,0,.018,.076,.094,18),Pn(v,t.polish,g.small,10,.153,.014,0,g.mesh),v.disc(t.brass,0,0,.021,.166,.008,16),v.disc(t.polish,0,0,.013,.173,.0018,16);let T=Xe(e,...u,"Carga");Pn(T,t.steel,p.small,27,.113,.012,p.small-.028,p.mesh),T.disc(t.brush,0,0,p.small-.026,.111,.014,36),T.ring(t.polish,0,0,.052,.063,.125,.004,24),rs(T,t,0,0,.041,.126,.87);let S=m.finish(),A=_.finish(),R=y.finish(),b=v.finish(),M=T.finish(),{escape:w,lever:L,axis:P}=ny(e,t,h,s,x),B=sy(n,t,s,r),z=oy(e,t,u,p,i),H=i?ry(e,t):null;function V(U){let W=U*8,I=Ln(vn*W),O=ay(W)*os/480;b.rotation.z=O,R.rotation.z=-O/7.5,A.rotation.z=O/60,S.rotation.z=-O/480,M.rotation.z=-S.rotation.z*56/27,z(M.rotation.z),w.rotation.z=-O*16,L.rotation.z=P+.072*Math.tanh(7*I),B(4.28*I),H&&H(O)}return V(0),{wheels:e,balance:n,update:V}}function ay(i){let t=Math.floor(i+.5),e=Math.max(0,Math.min(1,(i-t+.084)/.168));return t+e*e*(3-2*e)-.5}var{PI:Us,sin:bo,cos:So}=Math,Fi=Us*2,df=new Map;function ly(i,t){let e=(i?2:0)+(t?1:0);if(df.has(e))return df.get(e);let n=document.createElement("canvas"),s=1536;n.width=n.height=s;let r=n.getContext("2d");r.translate(s/2,s/2),r.scale(s/2,s/2);let o=67149,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296),l=p=>"rgb("+p+","+(p+1)+","+(p+3)+")";function c(p){r.fillStyle=p,r.fillRect(-1,-1,2,2)}function h(p,m){m.forEach(([_,y])=>p.addColorStop(_,l(y))),c(p)}function u(p){h(p,[[0,157],[.072,218],[.143,184],[.19,126],[.304,200],[.355,228],[.43,195],[.5,157],[.572,218],[.643,184],[.69,126],[.804,200],[.855,228],[.93,195],[1,157]])}if(t&&r.createConicGradient){u(r.createConicGradient(-.18,0,0));for(let p=0;p<1040;p++)r.beginPath(),r.arc(0,0,p/1024,0,Fi),r.lineWidth=9e-4,r.strokeStyle=a()>.46?"rgba(255,255,255,.16)":"rgba(20,28,34,.09)",r.stroke();for(let[p,m]of[[.928,91],[.924,232],[.891,125],[.887,234],[.744,97],[.741,245]])r.beginPath(),r.arc(0,0,p,0,Fi),r.strokeStyle=l(m),r.lineWidth=.0028,r.stroke()}else h(r.createLinearGradient(-.95,-.97,.91,1),[[0,178],[.17,226],[.395,155],[.632,223],[.77,183],[1,134]]);if(i&&!t){r.save(),r.rotate(-.18);for(let p=-1.36;p<1.32;p+=.131){let m=r.createLinearGradient(p,0,p+.132,0);for(let[_,y]of[[0,88],[.014,249],[.037,225],[.225,203],[.64,168],[.925,152],[.97,141],[1,89]])m.addColorStop(_,l(y));r.globalAlpha=.72,r.fillStyle=m,r.fillRect(p,-1.25,.132,2.5),r.globalAlpha=1;for(let _=0;_<930;_++){let y=_*.00267-1.25;r.beginPath(),r.moveTo(p+.006,y),r.quadraticCurveTo(p+.062,y-.019,p+.129,y-.005),r.lineWidth=.0011,r.strokeStyle=a()>.45?"rgba(250,250,255,.16)":"rgba(25,25,30,.08)",r.stroke()}}r.restore()}else if(!t){r.save(),r.rotate(-.68);for(let p=0;p<2200;p++)r.fillStyle=a()>.36?"rgba(255,255,255,.15)":"rgba(15,20,23,.09)",r.fillRect(-1.43,p*.0013-1.43,2.86,9e-4);r.restore()}r.save();let f=r.createRadialGradient(0,0,.15,0,0,1);f.addColorStop(0,"rgba(10,14,25,.14)"),f.addColorStop(.45,"rgba(10,14,25,0)"),f.addColorStop(.91,"rgba(30,34,37,0)"),f.addColorStop(1,"rgba(12,16,20,.33)"),c(f),r.restore();function d(p,m,_,y,v,T=0,S=0,A="#785120",R=!1){r.save(),r.translate(m,_),r.rotate(T),r.textAlign="center",r.textBaseline="middle";let b=v/p.length;for(let M=0;M<p.length;M++){let w=b*(M-(p.length-1)/2);r.save(),S?(r.translate(0,-S),r.rotate(-w/S),r.translate(0,S)):r.translate(w,0),r.scale(.001,.001),r.font="bold "+y*1e3+"px "+(R?'"Times New Roman", serif':"Arial, sans-serif");let L=(P,B)=>{r.fillStyle=P,r.fillText(p[M],0,B,b*895)};L("#f5f2e7",1.7),L("#372d25",-1.6),L(A,0),r.restore()}r.restore()}if(t){let p=r.createLinearGradient(0,-.13,0,.741);if(p.addColorStop(0,"rgba(15,20,27,.31)"),p.addColorStop(.26,"rgba(15,20,27,.15)"),p.addColorStop(.6,"rgba(15,20,27,.21)"),p.addColorStop(1,"rgba(15,20,27,.08)"),c(p),i)d("CHRONOMETER",-.433,.681,.059,.565,.566,.807),d("PERPETUAL",.433,.681,.059,.493,-.566,.807),d("DAYTONA",0,.68,.048,.322,0,.676,"#9f1e18");else{d("GENEVA",-.456,.672,.06,.36,.593,.811),d("SWISS",.456,.672,.06,.31,-.593,.811),d("3235",0,.686,.062,.208,0,.683,"#594321"),r.save(),r.translate(0,.423),r.scale(.00176,.00176);let m=[[-28,30],[-45,-24],[-23,9],[-24,-38],[-10,6],[0,-44],[10,6],[24,-38],[23,9],[45,-24],[28,30]];r.beginPath();for(let[y,v]of m)r.lineTo(y,v);r.bezierCurveTo(24,42,-24,42,-28,30),r.closePath(),r.moveTo(22,29),r.ellipse(0,29,22,6,0,0,Fi);for(let y=1;y<10;y+=2){let[v,T]=m[y];r.moveTo(v+5.5,T),r.arc(v,T,5.5,0,Fi)}let _=r.createLinearGradient(-43,34,45,-30);for(let[y,v]of[[0,"#79531a"],[.21,"#ffdd8a"],[.4,"#875e21"],[.69,"#ebc776"],[1,"#47321c"]])_.addColorStop(y,v);r.fillStyle=_,r.fill("evenodd"),r.strokeStyle="#6c4c13",r.lineWidth=.96,r.stroke(),r.restore()}d("ROLEX",0,.815,.078,.309,0,.812,"#7c5215",!0)}else d(i?"SUPERLATIVE":"THIRTY-ONE",-.404,-.692,.046,.414,-.535,-.793),d(i?"ADJUSTED":"31 JEWELS",-.375,-.636,.039,.322,-.535,-.735),d(i?"4131":"3235",.668,-.463,.063,.191,.899,0,"#28282b"),d(i?"GENEVA SWISS":"GENEVA",.093,.802,.043,.428,-.106,.804);let g=new ts(n);g.colorSpace=Pe,g.anisotropy=4;let x=new Oe({map:g,metalness:t?.66:.52,roughness:t?.293:.34});return df.set(e,x),x}function om(i,t){let{steel:e,polish:n,brush:s,dark:r,gold:o,ruby:a,black:l}=t,c=new ne,h=new ne,u=[];c.name=i?"4131 \xB7 chronograph bridges":"3235 \xB7 train bridges",h.name="Perpetual \xB7 oscillating weight";let[f,d]=i?[-.473,-.31]:[-.445,-.325],g=new Map,x=c;function p(I,N,O=0,Y=0,Z=0,Q=0){if(I.index){let q=I;I=q.toNonIndexed(),q.dispose()}N.map||I.deleteAttribute("uv"),Q&&I.rotateZ(Q),I.translate(O,Y,Z),g.has(x)||g.set(x,new Map);let X=g.get(x);X.has(N)||X.set(N,[]),X.get(N).push(I)}function m(I,N,O,Y,Z=28,Q=Fi,X=0){let q=new Hn(O.map(nt=>new ft(...nt)),Z,X,Q);q.rotateX(Us/2),p(q,Y,I,N)}function _(I,N,O,Y,Z,Q=24){p(new Vn(Y,Q),Z,I,N,O)}function y(I,N,O,Y,Z,Q,X,q){p(new gn(Y,Z,Q),q,I,N,O,X)}function v(I,N=1){let O=new Ge;for(let Y=0;Y<I.length;Y++){let Z=I[Y].map((Q,X)=>X%2?Q:N*Q);Y===0?O.moveTo(...Z):Z.length===2?O.lineTo(...Z):Z.length===4?O.quadraticCurveTo(...Z):O.bezierCurveTo(...Z)}return O.closePath(),O}function T(I,N,O,Y){let Z=new Rn;Z.absarc(N,O,Y,0,Fi,!1),I.holes.push(Z)}function S(I,N,O,Y=.008,Z=null,Q=0,X=0,q=0){let nt=new xn(I,{depth:O-N-2*Y,bevelEnabled:!0,bevelThickness:Y,bevelSize:Y,bevelSegments:1,curveSegments:7});nt.rotateZ(q),nt.translate(Q,X,N+Y);let ct=nt.attributes.position,at=nt.attributes.normal,yt=[],Xt=[],F=[],lt=[];for(let tt=0;tt<ct.count;tt+=3){let st=at.getZ(tt),rt=st>.9999?yt:Math.abs(st)>.15?F:Xt;for(let mt=tt;mt<tt+3;mt++){let ut=ct.getX(mt),gt=ct.getY(mt);rt.push(ut,gt,ct.getZ(mt)),rt===yt&&lt.push(ut*.5+.5,gt*.5+.5)}}nt.dispose();for(let[tt,st]of[[Xt,s],[F,n],[yt,Z||ly(i,x===h)]]){if(!tt.length)continue;let rt=new Kt;rt.setAttribute("position",new Bt(tt,3)),st.map&&rt.setAttribute("uv",new Bt(lt,2)),rt.computeVertexNormals(),p(rt,st)}}function A(I,N,O,Y=.043,Z=.63,Q=e){m(I,N,[[Y,O-.004],[Y,O+.002],[Y*.92,O+.004],[Y*.8,O+.001]],n,21),_(I,N,O+.001,Y*.83,l,21),m(I,N,[[Y*.724,O+.0012],[Y*.72,O+.0052],[Y*.61,O+.008],[0,O+.0085]],Q,20),y(I,N,O+.0087,Y*1.39,Y*.185,.0013,Z,l),y(I-bo(Z)*Y*.11,N+So(Z)*Y*.11,O+.0089,Y*1.29,Y*.035,8e-4,Z,n)}function R(I,N,O,Y=.034){m(I,N,[[Y,O],[Y*.95,O+.002],[Y*.8,O+.004],[Y*.73,O+.002]],n,20),m(I,N,[[Y*.74,O+.002],[Y*.63,O+.005],[Y*.52,O+.0052]],o,16),m(I,N,[[Y*.57,O+.004],[Y*.44,O+.009],[Y*.26,O+.01],[Y*.18,O+.006]],a,14),_(I,N,O+.007,Y*.19,r,12),_(I-Y*.25,N+Y*.24,O+.0104,Y*.087,n,8)}let b=v([[-.893,.147],[-.862,.345,-.746,.531,-.603,.669],[-.416,.863,-.211,.9,-.076,.902],[-.014,.903,.018,.859,.006,.799],[-.016,.717,-.046,.661,-.15,.649],[-.344,.629,-.325,.44,-.184,.389],[-.072,.344,-.058,.244,-.134,.181],[-.191,.14,-.25,.072,-.337,.052],[-.389,.037,-.472,.066,-.512,.112],[-.573,.177,-.668,.144,-.693,.066],[-.754,-.027,-.913,-.002,-.893,.147]]);b.holes.push(v([[-.647,.279],[-.6,.492,-.436,.562,-.387,.494],[-.364,.458,-.37,.363,-.431,.302],[-.511,.206,-.646,.201,-.647,.279]])),S(b,.191,.232),A(-.808,.15,.232,.054,.48),A(-.137,.781,.232,.048,-.63),R(-.19,.25,.232,.042),R(-.373,.077,.232,.032),R(-.729,.409,.232,.038);let[M,w]=i?[.31,.425]:[.33,.408],L=v([[.05,.837],[.057,.938,.188,.897,.312,.855],[.568,.777,.777,.561,.872,.317],[.892,.266,.853,.224,.808,.228],[.66,.274,.571,.217,.527,.168],[.446,.086,.336,.076,.265,.186],[.203,.288,.094,.245,.063,.345],[.007,.518,.102,.58,.05,.837]]);L.holes.push(v([[.154,.681],[.204,.781,.483,.712,.569,.563],[.599,.51,.553,.457,.49,.49],[.401,.561,.29,.569,.182,.595],[.152,.602,.129,.639,.154,.681]])),L.holes.push(v([[.403,.329],[.444,.399,.499,.382,.554,.378],[.615,.35,.514,.279,.46,.266],[.399,.243,.376,.292,.403,.329]])),S(L,.191,.225),A(M,w,.225,.065,.8),A(.771,.34,.225,.042,-.3),A(.35,.779,.225,.049,-.35),R(.162,.374,.225,.035),R(.388,.179,.225,.035);let P=v([[.886,.163],[.957,-.081,.846,-.446,.636,-.63],[.435,-.842,.116,-.983,-.248,-.882],[-.35,-.859,-.335,-.76,-.279,-.742],[-.123,-.691,-.036,-.583,-.032,-.371],[-.031,-.256,.054,-.205,.163,-.179],[.326,-.135,.328,-.035,.433,.014],[.556,.087,.539,-.067,.73,-.012],[.839,.011,.802,.108,.886,.163]]);i?(T(P,.42,-.574,.181),P.holes.push(v([[.304,-.231],[.384,-.094,.547,-.094,.649,-.15],[.736,-.206,.697,-.369,.568,-.341],[.462,-.296,.299,-.34,.304,-.231]]))):P.holes.push(v([[.111,-.581],[.228,-.52,.355,-.454,.482,-.489],[.68,-.691,.223,-.738,.11,-.661],[.072,-.642,.072,-.604,.111,-.581]])),S(P,.191,.222),A(.837,-.104,.222,.044,1.12),A(.642,-.504,.222,.042,.72),A(-.189,-.789,.222,.049,-1.18),R(.114,-.421,.222,.036),R(.746,-.313,.222,.036),R(.003,-.691,.222,.031),i&&(A(.321,-.13,.222,.036,-.4),R(.488,-.052,.222),m(.42,-.574,[[.185,.222],[.183,.225],[.176,.224],[.173,.221]],n,52));let B=v([[-.143,.147],[-.096,.254,.019,.27,.079,.211],[.138,.159,.172,.077,.321,.064],[.424,.042,.447,-.035,.408,-.094],[.334,-.198,.16,-.234,.072,-.216],[-.02,-.19,-.026,-.102,-.122,-.089],[-.193,-.064,-.2,.089,-.143,.147]]);if(S(B,.228,.247,.0046),A(.057,.18,.247,.033,.4),R(.267,-.036,.247,.039),m(0,0,[[.151,.247],[.147,.26],[.12,.268],[.105,.267],[.097,.26]],n,48),m(0,0,[[.099,.247],[.096,.276],[.089,.28],[.049,.28],[.047,.267]],r,44),_(0,0,.273,.047,s),!i){let I=new Oe({color:11871538,metalness:.53,roughness:.27,emissive:5049362});for(let[N,O]of[[.293,-.253],[.528,-.255]]){let Y=new ne;Y.position.set(N,O,0),c.add(Y),u.push(Y),x=Y,m(0,0,[[.114,.249],[.112,.253],[.103,.256],[.095,.256],[.087,.253],[.042,.253],[.039,.252]],I,36);for(let Z=0;Z<30;Z++){let Q=Z*Fi/30;y(.114*So(Q),.114*bo(Q),.252,.011,.011,.007,Q,I)}for(let Z=0;Z<6;Z++){let Q=Z*Fi/6;_(.068*So(Q),.068*bo(Q),.2538,.011,l,11)}m(0,0,[[.04,.249],[.036,.257],[.018,.259],[0,.259]],o,16),_(0,0,.26,.016,e,14),x=c}}let z=i?.38:.413,H=-.98,V=v([[-z,.068],[-.26,.058,-.19,.024,-.082,.064],[-.027,.095,.035,.09,.083,.065],[.19,.028,.28,.049,z,.067],[z+.077,.059,z+.083,-.052,z,-.065],[.19,-.07,.168,-.024,.083,-.061],[.031,-.098,-.046,-.097,-.084,-.062],[-.192,-.033,-.23,-.068,-z,-.067],[-z-.078,-.059,-z-.078,.06,-z,.068]]);S(V,.23,.249,.0045,null,f,d,H);for(let I of[-1,1]){let N=f+I*z*So(H),O=d+I*z*bo(H);m(N,O,[[.061,.19],[.061,.23],[.052,.232]],s,20),A(N,O,.249,.051,H+.29*I,I===1?o:e)}R(f,d,.249,.064),m(f,d,[[.064,.25],[.063,.254],[.056,.257],[.051,.255]],o,34);for(let I=0;I<3;I++){let N=Fi*I/3+.11;m(f,d,[[.054,.256],[.054,.26],[.047,.26],[.046,.256]],o,9,1.66,N),y(f+.044*So(N),d+.044*bo(N),.259,.017,.008,.003,N,o)}x=h;let U=new Ge;U.moveTo(-.944,-.068),U.bezierCurveTo(-.918,-.025,-.419,-.075,-.213,.062),U.bezierCurveTo(-.11,.27,.11,.27,.213,.062),U.bezierCurveTo(.419,-.075,.918,-.025,.944,-.068),U.bezierCurveTo(.928,-.559,.492,-.942,0,-.942),U.bezierCurveTo(-.492,-.942,-.928,-.559,-.944,-.068),U.closePath();for(let I of[-1,1])U.holes.push(v(i?[[.151,-.259],[.166,-.178,.264,-.109,.36,-.127],[.535,-.151,.64,-.12,.728,-.158],[.773,-.203,.677,-.45,.485,-.564],[.371,-.635,.217,-.66,.17,-.586],[.142,-.535,.116,-.334,.151,-.259]]:[[.223,-.289],[.205,-.207,.308,-.146,.425,-.157],[.574,-.175,.697,-.14,.708,-.238],[.687,-.406,.439,-.565,.335,-.539],[.288,-.534,.236,-.405,.223,-.289]],I));i&&U.holes.push(v([[-.06,-.302],[-.069,-.426,-.029,-.553,0,-.553],[.029,-.553,.069,-.426,.06,-.302],[.054,-.236,-.054,-.236,-.06,-.302]])),T(U,0,0,.172),S(U,.31,.363,.009),m(0,0,[[.942,.302],[.958,.313],[.958,.35],[.947,.367],[.921,.371],[.915,.365]],n,104,Us-.166,-Us/2+.083),m(0,0,[[.907,.362],[.904,.369],[.894,.369],[.89,.362]],e,92,Us-.19,-Us/2+.095),m(0,0,[[.94,.304],[.934,.3],[.785,.3],[.78,.307],[.78,.31]],s,84,Us-.19,-Us/2+.095),m(0,0,[[.194,.321],[.188,.366],[.176,.374],[.16,.374],[.149,.358]],n,52),m(0,0,[[.159,.315],[.153,.345],[.095,.345],[.082,.319]],r,48);let W=i?16:12;for(let I=0;I<W;I++){let N=I*Fi/W;p(new ln(i?.0203:.023,9,6),n,.125*So(N),.125*bo(N),.358)}m(0,0,[[.102,.309],[.102,.365],[.092,.378],[.063,.38],[.057,.371]],e,40),A(0,0,.376,.066,1.04);for(let[I,N]of g)for(let[O,Y]of N){let Z=_n(Y,!1);if(I!==h){let Q=Z.attributes.position,X=Z.attributes.normal;for(let q=0;q<Q.count;q++)if(Q.getZ(q)>.23){Q.setZ(q,.23+(Q.getZ(q)-.23)*.399);let nt=X.getX(q),ct=X.getY(q),at=X.getZ(q)/.399,yt=Math.hypot(nt,ct,at)||1;X.setXYZ(q,nt/yt,ct/yt,at/yt)}}I.add(new re(Z,O));for(let Q of Y)Q.dispose()}return{bridge:c,rotor:h,reversers:u}}var sh=Math.PI,Bi=2*sh,{sin:Si,cos:br}=Math,bi=(i,t,e=.91)=>new Oe({color:i,metalness:e,roughness:t}),Wt={steel:bi(14276821,.265),polish:bi(16382715,.138,.989),brush:bi(12172736,.365),dark:bi(5593440,.29),black:bi(1645345,.37,.62),gold:bi(15711344,.218,.94),brass:bi(13935711,.32,.92),ruby:bi(14422864,.15,.36),blue:bi(2643656,.206,.64)};Wt.ruby.emissive.setHex(6882086);Wt.blue.emissive.setHex(1191800);function lm(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d");n.translate(i/2,i/2),n.scale(i/2,i/2),t(n);let s=new ts(e);return s.colorSpace=Pe,s.anisotropy=4,s}var Ua,Na;function cy(){if(Ua)return Ua;let i=lm(1024,t=>{t.fillStyle="#646568",t.fillRect(-1,-1,2,2);for(let r=0;r<15;r++){let o=1.03-r*.073,a=Math.floor(Bi*o/.081)+1;for(let l=0;l<a;l++){let c=Bi*(l+r*.39)/a;t.save(),t.translate(o*Si(c),o*br(c)),t.rotate(.28*Si(7*c+r));let h=t.createLinearGradient(-.051,-.023,.048,.027);["#474d57","#929295","#595a63","#a3a3a3","#666871"].forEach((u,f)=>h.addColorStop(f*.25,u)),t.fillStyle=h,t.beginPath(),t.arc(0,0,.071,0,Bi),t.fill(),t.lineWidth=.0017;for(let u=1;u<=15;u++)t.strokeStyle=u%3?"#eeeeee21":"#08090b50",t.beginPath(),t.arc(0,0,u*.0047,0,Bi),t.stroke();t.restore()}}let e=t.getImageData(0,0,1024,1024),n=e.data,s=3257;for(let r=0;r<n.length;r+=4){let o=((s=Math.imul(s,1664525)+1013904223>>>0)>>>28)-8;n[r]+=o,n[r+1]+=o,n[r+2]+=o}t.resetTransform(),t.putImageData(e,0,0)});return Ua=bi(15987699,.415,.62),Ua.map=i,Ua}function hy(){if(Na)return Na;let i=lm(1536,t=>{let e=t.createLinearGradient(-.75,-1,.35,1);["#fffefd","#dddcd8","#fffefa","#ebebe5"].forEach((n,s)=>e.addColorStop(s/3,n)),t.fillStyle=e,t.fillRect(-1,-1,2,2),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#17191e",t.scale(.001,.001),t.font="bold 108px Arial";for(let n=0;n<31;n++)t.save(),t.rotate((n-27)*Bi/31),t.fillText(String(n+1),890,5,138),t.restore()});return Na=bi(16777215,.44,.1),Na.map=i,Na}function am(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.material.map)continue;let n=e.material;e.updateMatrix();let s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.deleteAttribute("uv"),s.applyMatrix4(e.matrix),t.has(n)||t.set(n,[]),t.get(n).push(s),i.remove(e)}for(let[e,n]of t)i.add(new re(_n(n),e))}function uy(i){let t=new ne,e=new ne;e.rotation.x=sh;let n=t;function s(f,d,g,x,p,m=0){let _=new re(f,d);return _.position.set(g,x,p),_.rotation.z=m,n.add(_),_}function r(f,d,g,x,p,m,_=24){return s(new He(g,g,p,_).rotateX(sh/2),m,f,d,x)}function o(f,d,g,x,p,m,_=30){return s(new As(g,x,6,_),m,f,d,p)}function a(f,d,g,x,p,m,_,y){return s(new gn(x,p,m),y,f,d,g,_)}function l(f,d,g,x,p){r(f,d,g*1.18,x,.002,Wt.black),o(f,d,g*1.09,g*.105,x+6e-4,Wt.polish),r(f,d,g*.9,x+.001,.005,Wt.steel),a(f,d,x+.004,1.79*g,.22*g,.001,p,Wt.black),a(f-.115*g*Si(p),d+.115*g*br(p),x+.0045,1.77*g,.048*g,.001,p,Wt.polish)}function c(f){s(new Vn(.965,160),cy(),0,0,f)}r(0,0,.998,.03,.06,Wt.steel,160),c(.0604),o(0,0,.985,.015,.053,Wt.polish,160),o(0,0,.955,.008,.06,Wt.dark,160),o(0,0,.971,.006,.06,Wt.brush,160),o(0,0,.99,.009,.011,Wt.polish,160);for(let f=0;f<19;f++){let d=f*Bi/19+.105,g=.916*br(d),x=.916*Si(d);f%3===0?l(g,x,.023,.061,d*3.45):(r(g,x,.018,.061,.002,Wt.black,16),o(g,x,.019,.002,.062,Wt.steel,16))}let h=i?[[.31,.425,.354],[-.473,-.31,.32],[.42,-.574,.145]]:[[.33,.408,.389],[-.445,-.325,.347]];for(let[f,d,g]of[...h,[0,0,.206],[-.19,.25,.136],[-.373,.077,.096]]){r(f,d,g,.062,.002,Wt.dark,64),o(f,d,g,.004,.064,Wt.polish,64);for(let x=0;x<3;x++)o(f,d,g*(.93-.055*x),.002,.063,Wt.black,56);r(f,d,g*.32,.064,.002,Wt.brush,32),o(f,d,.037,.005,.066,Wt.brass),r(f,d,.034,.066,.004,Wt.ruby)}am(t),n=e,c(35e-5),o(0,0,.962,.011,.002,Wt.polish,128),o(0,0,.94,.006,.004,Wt.dark,128);function u(f,d,g,x,p,m){r(f,d,g*.94,p,.009,m,64),o(f,d,g*.89,.003,p+.005,Wt.polish,52),o(f,d,g*.47,.003,p+.005,Wt.dark,40);for(let _=0;_<x;_++){let y=Bi*_/x;a(f+g*.97*br(y),d+g*.97*Si(y),p,g*.129,2.45*g/x,.009,y,m)}for(let _=0;_<6;_++){let y=Bi*_/6;r(f+g*.662*br(y),d+g*.662*Si(y),g*.144,p+.005,.001,Wt.dark,16)}r(f,d,g*.31,p+.005,.013,Wt.steel),o(f,d,g*.29,.003,p+.012,Wt.polish),r(f,d,g*.1,p+.011,.004,Wt.black,16)}if(i){for(let[f,d]of[[-.495,.018],[.495,.018],[0,-.51]])u(f,d,.225,52,.009,Wt.steel),r(f,d,.054,.021,.019,Wt.brass),o(f,d,.041,.006,.029,Wt.polish),r(f,d,.016,.026,.014,Wt.dark);u(-.242,.315,.168,36,.009,Wt.brass),u(.1,.42,.177,40,.01,Wt.steel),o(0,0,.85,.008,.008,Wt.brush,140)}else{s(new Es(.686,.889,160),hy(),0,0,.019);for(let g of[.686,.889])o(0,0,g,.004,.019,Wt.polish,160),o(0,0,g,.006,.009,Wt.dark,160);for(let g=0;g<31;g++){let x=(g+.5)*Bi/31;a(.67*br(x),.67*Si(x),.013,.045,.033,.008,x,Wt.steel)}u(-.365,.154,.241,52,.008,Wt.steel),u(-.071,.349,.115,24,.01,Wt.brass),u(-.342,-.255,.165,34,.008,Wt.brass),r(-.365,.154,.134,.018,.008,Wt.brush,48),l(-.365,.154,.03,.023,0),a(-.538,.234,.024,.26,.035,.009,-.31,Wt.polish),l(-.433,.2,.016,.029,-.31)}u(0,0,.219,48,.008,Wt.brass),u(.308,-.216,.153,35,.021,Wt.steel),u(.262,.179,.103,21,.009,Wt.brass),o(0,0,.065,.006,.022,Wt.polish),r(0,0,.034,.019,.034,Wt.brass);for(let f=0;f<9;f++){let d=(f+.2)*Bi/9;l(.584*br(d),.584*Si(d),.023,.021,d*5)}return am(e),t.add(e),t}function cm(i){let t=new ne,e=uy(i),{wheels:n,balance:s,update:r}=rm(i,Wt),{bridge:o,rotor:a,reversers:l=[]}=om(i,Wt);t.add(e,n,s,o,a);let c=new ne;c.add(t),c.rotation.x=sh,c.scale.setScalar(.73);let h=[n,s,o,a].map(x=>[x,x.position.z]);t.traverse(x=>{if(!x.isMesh)return;x.castShadow=x.receiveShadow=!0;let p=x.material;!p.isMeshStandardMaterial||p.userData.internalShadow||(p.userData.internalShadow=!0,p.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>",`outgoingLight*=mix(.455,1.,getShadowMask());
#include <opaque_fragment>`)})});let u=0,f=1.12,d=0;function g(x,p,m,_){r(x);let y=Math.max(0,Math.min(.08,x-u));if(u=x,!_){let T=1.02+.86*Si(x*.89)+.57*Si(x*1.63+.8);d+=(8.7*Si(T-f)+m*1.25)*y,d*=Math.exp(-2.72*y),f+=d*y}a.rotation.z=f,l.forEach((T,S)=>T.rotation.z=(S?-1:1)*f*1.52);let v=[.355,.49,.83,1.23];for(let T=0;T<h.length;T++){let[S,A]=h[T];S.position.z=A+p*v[T]}}return{root:c,group:t,update:g}}var{min:yn,max:qe,ceil:pf,floor:Oi,abs:mf,sqrt:To}=Math,nn=512,gf;function fy(){if(gf)return gf;let i=new Float32Array(nn*nn),t=(e,n,s)=>{let r=qe(0,yn(1,(s-e)/(n-e)));return r*r*(3-2*r)};for(let e=0;e<nn;e++)for(let n=0;n<nn;n++){let s=(n+.5-nn/2)/(nn/2-2),r=(e+.5-nn/2)/(nn/2-2),o=To(qe(0,1-s*s-r*r)),a=2*s*o,l=2*r*o,c=2*o*o-1,h=.05+.04*(1-c)+.022*l,u=l+.23*a-.045*c;h+=t(.38,.84,u)*(1-t(.92,.97,u))*(.95+.23*c+.15*a),u=.91*a+.28*l+.13*c,h+=t(.67,.698,u)*(1-t(.74,.92,u))*(.58+.31*c),h+=t(.645,.651,u)*(1-t(.658,.672,u))*.55,u=.27*a-l+.08*c,h+=t(.15,.75,u)*(1-t(.654,.721,u))*(.82+.26*c),h+=(.59+.46*c)*t(.842,.875,u)*(1-t(.886,.919,u)),u=-a-.11*l+.2*c,h+=t(.57,.91,u)*(1-t(.885,.964,u))*(.92-.14*l),h*=.22+.78*t(.014,.22,1+c),h+=.66*t(.004,.053,o)*(1-t(.065,.09,o)),h+=.43*t(.17,.205,o)*(1-t(.213,.236,o)),u=-a+.46*l,h+=t(-.36,.175,u)*(1-t(.16,.255,u))*.73*t(.55,.94,c),u=-a*.7-l*.69,h*=1-.87*t(.73,.89,u)*(1-t(.95,.992,u)),u=.78*a-.48*l+.18*c,h+=.72*t(-.42,-.385,u)*(1-t(-.36,-.314,u))*t(0,.7,c),i[e*nn+n]=h>.79?.79+.54*(h-.79)/(h-.25):h}return gf=i}function hm(i){let t=i.getContext("2d",{alpha:!0});if(!t)throw Error("El visor necesita un lienzo 2D disponible.");let e=fy(),n=new WeakMap,s=new pe,r=new pe,o=new Zt,a=new Jt,l=new Jt,c=0,h=0,u=1,f,d,g,x=new Float32Array(0),p,m=new Float32Array(256),_=new Float32Array(256);for(let V=0;V<256;V++){let U=V/255,W=4*U*(1-U);m[V]=.5+.5*W,_[V]=V+(120-V)*(.03+.043*W)+.09*(V-127.5)*W}function y(V,U){let W=i.clientWidth/V,I=i.clientHeight/U;p=new Float32Array(V*U);let N=(O,Y)=>{let Z=Math.imul(O,13007)^Math.imul(Y,11939);return Z=Math.imul(Z^Z>>>13,668265261),Z^=Z>>>15,(Z>>>0)/4294967296-.5};for(let O=0;O<U;O++)for(let Y=0;Y<V;Y++){let Z=(Y+.5)*W,Q=(O+.5)*I;p[O*V+Y]=.055*255*(N(Oi(Z*1.17),Oi(Q*1.17))+.64*N(Oi(Z*.754+17.93),Oi(Q*.754+17.93))+.29*N(Oi(Z*.463+43.12),Oi(Q*.463+43.12)))}}function v(){let V=f.data;for(let U=0,W=0;U<V.length;U+=4,W++){if(V[U+3]===0)continue;let I=V[U],N=V[U+1],O=V[U+2],Y=m[54*I+183*N+19*O>>8]*p[W];V[U]=_[I]+Y,V[U+1]=_[N]+Y,V[U+2]=_[O]+Y}}let T,S,A,R;function b(V){let U=V?.image;if(!U?.getContext||!U.width||!U.height)return null;let W=n.get(V);if(W&&W.version===V.version&&W.image===U)return W;let I=U.getContext("2d");if(!I)return null;let{width:N,height:O}=U,Y={version:V.version,image:U,levels:[I.getImageData(0,0,N,O)]};return n.set(V,Y),Y}function M(V,U){let W=qe(0,yn(7,Oi(Math.log2(U)-.13))),I=V.levels;for(;I.length<=W;){let N=I[I.length-1];if(N.width<4||N.height<4)break;let O=N.width>>1,Y=N.height>>1,Z=new Uint8ClampedArray(O*Y*4),Q=N.data,X=N.width*4;for(let q=0,nt=0;q<Y;q++)for(let ct=0;ct<O;ct++){let at=q*X*2+ct*8;for(let yt=at;yt<at+4;yt++)Z[nt++]=Q[yt]+Q[yt+4]+Q[yt+X]+Q[yt+X+4]+2>>2}I.push({width:O,height:Y,data:Z})}return I[yn(I.length-1,W)]}function w(V,U){let{position:W,normal:I,uv:N,color:O}=V.attributes,Y=W.count;x.length<Y*8&&(x=new Float32Array(Y*8));let Z=x,Q=s.elements,X=o.getNormalMatrix(s).elements;U?.matrixAutoUpdate&&U.updateMatrix();let q=U?.matrix?.elements;for(let nt=0,ct=0;nt<Y;nt++,ct+=8){let at=W.getX(nt),yt=W.getY(nt),Xt=W.getZ(nt);if(Z[ct]=(Q[0]*at+Q[4]*yt+Q[8]*Xt+Q[12])*T+A,Z[ct+1]=(Q[1]*at+Q[5]*yt+Q[9]*Xt+Q[13])*S+R,Z[ct+2]=Q[2]*at+Q[6]*yt+Q[10]*Xt+Q[14],I){at=I.getX(nt),yt=I.getY(nt),Xt=I.getZ(nt);let F=X[0]*at+X[3]*yt+X[6]*Xt,lt=X[1]*at+X[4]*yt+X[7]*Xt,tt=X[2]*at+X[5]*yt+X[8]*Xt,st=1/To(F*F+lt*lt+tt*tt||1);Z[ct+3]=F*st,Z[ct+4]=lt*st,Z[ct+5]=tt*st}else Z[ct+3]=Z[ct+4]=0,Z[ct+5]=1;if(O&&!U&&(Z[ct+6]=To(O.getX(nt))),N&&U){at=N.getX(nt),yt=N.getY(nt);let F=at,lt=yt;q&&(F=q[0]*at+q[3]*yt+q[6],lt=q[1]*at+q[4]*yt+q[7]),Z[ct+6]=F,Z[ct+7]=U.flipY===!1?lt:1-lt}}}function L(V,U,W,I,N,O){if(!U||!U.visible)return;let Y=V.attributes.uv?b(U.map):null;if(U.transparent&&!Y)return;U.color?a.copy(U.color):a.setRGB(1,1,1),W.instanceColor&&(W.getColorAt(I,l),a.multiply(l)),a.convertLinearToSRGB();let Z=a.r,Q=a.g,X=a.b,q=(U.metalness||0)>.45,nt=!!V.attributes.color&&!!U.vertexColors,ct=yn(1,qe(0,U.roughness??.35)),at=1-.34*ct,yt=.22+.78*qe(Z,Q,X),Xt=U.isMeshBasicMaterial,F=qe(1,255*(U.alphaTest||0)),lt=s.determinant()<0,tt=x,st=V.index?.array,rt=g;for(let mt=N;mt+2<O;mt+=3){let ut=(st?st[mt]:mt)*8,gt=(st?st[mt+1]:mt+1)*8,kt=(st?st[mt+2]:mt+2)*8,Ot=tt[ut],D=tt[ut+1],E=tt[gt],K=tt[gt+1],it=tt[kt],dt=tt[kt+1],ot=E-Ot,Ut=K-D,Mt=it-Ot,Lt=dt-D,Pt=ot*Lt-Mt*Ut,_t=Pt>0!==lt;if(mf(Pt)<1e-7||(_t?U.side===En:U.side===We))continue;let Et=qe(0,pf(yn(D,K,dt))),Ht=yn(h-1,Oi(qe(D,K,dt))),Nt=qe(0,pf(yn(Ot,E,it))),Tt=yn(c-1,Oi(qe(Ot,E,it)));if(Et>Ht||Nt>Tt)continue;let Yt=1/Pt,G=Lt*Yt,vt=-Mt*Yt,St=-Ut*Yt,Ct=ot*Yt,xt=tt[ut+2],ht=tt[gt+2]-xt,Ft=tt[kt+2]-xt,Gt=Y?6:3,ae=tt[ut+Gt],se=tt[gt+Gt]-ae,fn=tt[kt+Gt]-ae,rn=tt[ut+Gt+1],qs=tt[gt+Gt+1]-rn,Fn=tt[kt+Gt+1]-rn,Ys=tt[ut+5],el=tt[gt+5]-Ys,nl=tt[kt+5]-Ys,ri=0,Zs=0,dn;if(Y){let j=Y.levels[0],et=(G*se+St*fn)*j.width,$=(vt*se+Ct*fn)*j.width,pt=(G*qs+St*Fn)*j.height,bt=(vt*qs+Ct*Fn)*j.height,Rt=M(Y,To(mf(et*bt-$*pt)));ri=Rt.width,Zs=Rt.height,dn=Rt.data}let ko=Tt-Nt>16,oi=Ot,Bn=D,ai=E,on=K,Ir=it,Js=dt;if(ko){if(Bn>on){let j=oi;oi=ai,ai=j,j=Bn,Bn=on,on=j}if(on>Js){let j=ai;ai=Ir,Ir=j,j=on,on=Js,Js=j}if(Bn>on){let j=oi;oi=ai,ai=j,j=Bn,Bn=on,on=j}}let yh=(Ir-oi)/(Js-Bn||1),C=(ai-oi)/(on-Bn||1),J=(Ir-ai)/(Js-on||1);for(let j=Et;j<=Ht;j++){let et=Nt,$=Tt;if(ko){let At=oi+(j-Bn)*yh,zt=j<on?oi+(j-Bn)*C:ai+(j-on)*J;et=qe(Nt,pf(yn(At,zt)-.001)),$=yn(Tt,Oi(qe(At,zt)+.001))}let pt=G*(et-Ot)+vt*(j-D),bt=St*(et-Ot)+Ct*(j-D),Rt=j*c+et;for(let At=et;At<=$;At++,pt+=G,bt+=St,Rt++){if(pt<-2e-5||bt<-2e-5||pt+bt>1.00002)continue;let zt=xt+pt*ht+bt*Ft;if(zt<d[Rt])continue;let Vt=Rt*4;if(Y){let It=yn(ri-1,qe(0,(ae+pt*se+bt*fn)*ri-.5)),qt=yn(Zs-1,qe(0,(rn+pt*qs+bt*Fn)*Zs-.5)),$t=It|0,ce=qt|0,ie=It-$t,ee=qt-ce,Dt=(ce*ri+$t)*4,le=Dt+($t<ri-1?4:0),jt=ce<Zs-1?ri*4:0,Ie=(1-ie)*(1-ee),On=ie*(1-ee),ve=(1-ie)*ee,li=ie*ee;if(dn[Dt+3]*Ie+dn[le+3]*On+dn[Dt+jt+3]*ve+dn[le+jt+3]*li<F)continue;for(let ye=0;ye<3;ye++)rt[Vt+ye]=dn[Dt+ye]*Ie+dn[le+ye]*On+dn[Dt+jt+ye]*ve+dn[le+jt+ye]*li;rt[Vt+3]=255}else{let It=ae+se*pt+fn*bt,qt=rn+qs*pt+Fn*bt,$t=Ys+el*pt+nl*bt,ce=(_t?-1:1)/To(It*It+qt*qt+$t*$t||1);It*=ce,qt*=ce,$t*=ce;let ie=255,ee=0;if(q){It+=(At/c-.5)*.61*$t,qt+=(.5-j/h)*.52*$t;let Dt=(nn/2-2)/To(It*It+qt*qt+$t*$t||1),le=nn*.5-.5+It*Dt,jt=nn*.5-.5+qt*Dt,Ie=le|0,On=jt|0,ve=On*nn+Ie,li=le-Ie,ge=jt-On,ye=e[ve]+li*(e[ve+1]-e[ve]),pn=e[ve+nn]+li*(e[ve+nn+1]-e[ve+nn]),Fe=.55+at*(ye+ge*(pn-ye)-.55);ie=13+Fe*244,ee=yt*qe(0,Fe-.83)*171+11*(1-mf($t))}else Xt||(ie=208+47*qe(0,.87*$t-.26*It+.42*qt));if(nt){let Dt=tt[ut+6]*(1-pt-bt)+tt[gt+6]*pt+tt[kt+6]*bt;ie*=Dt,ee*=Dt}rt[Vt]=ie*Z+ee,rt[Vt+1]=ie*Q+ee,rt[Vt+2]=ie*X+ee,rt[Vt+3]=255}d[Rt]=zt}}}}function P(V){if(!V.isMesh)return;let U=V.geometry;if(!U?.attributes?.position)return;let W=V.material,I=Array.isArray(W);if(!I&&W.transparent&&!W.map)return;let N=U.drawRange.start,O=yn(N+U.drawRange.count,U.index?.count??U.attributes.position.count),Y=V.isInstancedMesh?V.count:1;for(let Z=0;Z<Y;Z++)if(s.multiplyMatrices(z,V.matrixWorld),V.isInstancedMesh&&(V.getMatrixAt(Z,r),s.multiply(r)),I)for(let Q of U.groups){let X=W[Q.materialIndex];X?.visible&&(w(U,X.map),L(U,X,V,Z,qe(N,Q.start),yn(O,Q.start+Q.count)))}else w(U,W.map),L(U,W,V,Z,N,O)}function B(){let V=f.data,U=g,W=c*4;for(let I=0,N=0;I<h;I+=2)for(let O=I*W,Y=O+W;O<Y;O+=8,N+=4){let Z=U[O+3]+U[O+7]+U[O+W+3]+U[O+W+7];if(!Z){V[N+3]=0;continue}let Q=255/Z;V[N]=(U[O]+U[O+4]+U[O+W]+U[O+W+4])*Q,V[N+1]=(U[O+1]+U[O+5]+U[O+W+1]+U[O+W+5])*Q,V[N+2]=(U[O+2]+U[O+6]+U[O+W+2]+U[O+W+6])*Q,V[N+3]=Z*.25}}let z=new pe;function H(V,U){let W=i.width,I=i.height;if(!W||!I)return;(!f||W!==f.width||I!==f.height)&&(u=W*I<=139e3?2:1,c=W*u,h=I*u,f=t.createImageData(W,I),y(W,I),g=u===1?f.data:new Uint8ClampedArray(c*h*4),d=new Float32Array(c*h)),g.fill(0),d.fill(-1/0),V.updateMatrixWorld(),U.updateWorldMatrix(!0,!1),z.copy(U.matrixWorldInverse);let N=U.projectionMatrix.elements;T=N[0]*c*.5,S=-N[5]*h*.5,A=(1+N[12])*c*.5-.5,R=(1-N[13])*h*.5-.5,V.traverseVisible(P),u===2&&B(),v(),t.putImageData(f,0,0)}return{render:H}}var{PI:vf,cos:me,sin:he,min:hh,max:za,abs:Sr,exp:ka,sqrt:dy}=Math,Ns=vf*2,cn=document.getElementById("formation"),Vs=cn.parentElement,pm=document.getElementById("estudio"),Va=document.documentElement.classList.contains("proof"),py=document.getElementById("kcount"),yf=[...pm.querySelectorAll(".svcRow")],Mf=yf.map(i=>i.querySelector("button")),mm=matchMedia("(prefers-reduced-motion: reduce)"),Eo=(i,t=0,e=1)=>za(t,hh(e,i)),gm=i=>(i=Eo(i),i*i*(3-2*i)),ls=0,ah=!1,bf=0,wo=0,be=1.25,Sf=0,Tf=2,Wa=0,Xa=0,Fa=0,Ba=0,oh=0,qa=0,Oa=0,ks=null,Fs,$n=12288,hs=480,Ha=320,my=1140,Kn=$n+hs+Ha+my,jn=i=>new Float32Array(i),cs=jn(Kn*6),Vi=jn(Kn*6),Hi=jn(Kn*6),Jn=jn(Kn*5),Bs=jn(Kn*3),zs=jn(Kn*3),wf=jn(Kn*2),Ga=36,Se=jn(Ga*12),xm=new Uint8Array(Kn),xf=45812;function as(){return xf=Math.imul(xf,1664525)+1013904223>>>0,xf/4294967296}function Ti(i,t,e,n,s,r=1,o=1,a=0){let l=t*6;i[l]=e,i[l+1]=n,i[l+2]=s,i[l+3]=r,i[l+4]=o,i[l+5]=a}function _f(i,t,e,n){let s=me(i*Ns),r=he(i*Ns),o=1/Math.pow(s**12+r**12,1/12);return[(t-n)*s*o+n*s,(e-n)*r*o+n*r]}function gy(i,t){return i=(i+.31)*85,t=(.035-t)*85,t>=3&&t<39&&i>=12-t*.278&&i<=22-t*.278||t>=3&&t<39&&i>=27-t*.278&&i<=37-t*.278||i>30&&t>3&&t<12&&i<56-t*.278||i>27&&t>18&&t<26&&i<46-t*.278}function xy(){for(let i=0;i<Ga;i++)Se[12*i]=1;for(let i=0;i<Kn;i++){let t=i%128,e=i>>7,n=t/128,s=(e+.5)/96,r=Ns*n,o=5*i,a=Ns*as(),l=.095+as()**2*.42;if(Jn[o]=l*me(a),Jn[o+1]=l*he(a),Jn[o+2]=as()*Ns,Jn[o+3]=.71+.58*as(),Jn[o+4]=as(),xm[i]=Math.floor((.19*as()+.49*s*$n/Kn+.16*(1+he(2*r+s*2.5)))*Ga),i<$n){let c=(s-.5)*vf,h=r+.415*he(4*c)+.065*he(7*r+c*6)+.012*(e%2),u=c+.055*me(c)*he(3*r+c*5),f=me(u)*me(h),d=he(u),g=me(u)*he(h),x=.89+.15*me(u*13-r*2)+.2*(t%12===0);if(Ti(cs,i,f,d,g,x*(.6+.52*me(c)),.64+.41*me(c)),e<80){let y=.427-1.357*(e/79),v=.786+.112*e/79,T=t%64,S=t<64?1:-1,A,R;if(T<47)A=v*(2*T/47-1),R=.332;else{let w=(T-47)/17;R=.332*(1-w*2),A=v-.15*(1-Sr(1-w*2))*(1-e/79)}A*=S,R*=S;let b=R>.32&&gy(A,y),M=e<2||e>77||T===0||T===47;Ti(Vi,i,A,y,R,b?1.66:M?1.24:.92,b||M?1:T>46?.89:.78,b?1:0)}else{let y=t*vf/127,v=e%8*Ns/8;Ti(Vi,i,(.382+.027*he(v))*me(y),.337+(.722+.033*he(v))*he(y),(e<88?1:-1)*(.31+.033*me(v)),1.03)}let p=e%24,m=e/24|0,_=(m-1.5)*.486;if(p<9){let[y,v]=_f(n,.866,.813,.111),T=t>19&&t<25&&p>1&&p<7&&m===2;Ti(Hi,i,y,_+(p-4)*.017,v,p===0||p===8?1.32:1.01,.98,T?1:0)}else{let y=(i%48-23.5)*.0352,v=(((p-9)*128+t)/48|0)*.039-.765,T=Sr(y)<.32&&Sr(v)<.32,S=Sr(y)<.39&&Sr(v)<.39;Ti(Hi,i,y,_+.068+(T?.048:0),v,T?1.18:S?.28:.92,T?.99:.81,m===3&&T?1:0)}}else if(i<$n+hs+Ha){let c=i<$n+hs,h=c?(i-$n)/hs:(i-$n-hs)/Ha,u=Ns*h,f=c?1.364:1.283;Ti(cs,i,f*me(u),c?0:.068*he(2*u),f*he(u),c?.83:.72,c?1:.72,c?1:0);let[d,g]=_f(h,c?.845:.918,c?.344:.368,.038);Ti(Vi,i,d,c?.423:-.914,g,.89,.96,c?1:0);let[x,p]=_f(h,.875,.82,.09);Ti(Hi,i,x,(c?.244:-.242)+.08,p,.89,1,c?1:0)}else{let c=Math.asin(2*as()-1),h=as()*Ns,u=1.035+.335*as()**2,f=me(c)*me(h),d=he(c),g=me(c)*he(h);Ti(cs,i,u*f,u*d,u*g,.6,.62),Ti(Vi,i,u*f,u*d,.68*u*g,.58,.44),Ti(Hi,i,u*f,u*d,u*g,.58,.47)}}}function _y(i,t){Tf+=i;for(let e=0;e<Ga;e++){let n=e*12,s=e/(Ga-1),r=8.45+2.4*(1-s),o=ka(-r*i);(t||Tf>s*.39)&&(Se[n+6]=ls);let a=0;for(let f=0;f<3;f++){let d=Se[n+6]===f?1:0,g=Se[n+f]-d,x=Se[n+f+3],p=(x+r*g)*i;Se[n+f]=t?d:d+(g+p)*o,Se[n+f+3]=t?0:(x-r*p)*o,a+=Se[n+f+3]**2}let l=1-gm((Sf-s*.32)/.96),c=hh(1,dy(a)*.19),h=c*.84+l*.95,u=h*(.81+s*1.07);Se[n+7]=he(u),Se[n+8]=me(u),Se[n+9]=h,Se[n+10]=1-l*.94,Se[n+11]=1-.175*c-.51*l}}var um=jn(9),zi=jn(9),ki=jn(9),fm=jn(9);function rh(i,t,e,n){let s=me(t),r=he(t),o=me(e),a=he(e),l=me(n),c=he(n);i[0]=s*l+r*a*c,i[1]=-c*o,i[2]=r*l-s*a*c,i[3]=s*c-r*a*l,i[4]=l*o,i[5]=r*c+s*a*l,i[6]=-r*o,i[7]=-a,i[8]=s*o}var Ao=.35;function vy(i=0){let t=cn.height,e=cn.width,n=Fa*.97+oh*.71,s=Ba*.54;rh(um,be*.265+n,-.29+.096*me(be*.57)+s,.44+.102*he(be*.65)),rh(fm,be*.098,.264+.09*he(.65*be)+s*.71,.338+.071*me(be*.57)+n*.32),rh(zi,-.47+.15*he(be*.83)+n*.62,-.263+.073*me(be*.73)+s*.53,-.074+.047*me(be*.98)),rh(ki,.63+.26*he(be*.55)+n,-.465+.052*me(be*.66)+s*.5,.048*he(be*.66));let r=.049+.037*he(be*1.23),o=1+.016*he(be*1.14),a=(be*.189+.158)%1,l=Fa*e/t/Ao,c=-Ba/Ao,h=me(be*.54),u=he(be*.54);for(let f=0;f<Kn;f++){let d=f*6,g=f*3,x=f*5,p=xm[f]*12,m=Se[p],_=Se[p+1],y=Se[p+2],v=Se[p+9],T=f>=$n&&f<$n+hs+Ha,S=f>=$n+hs+Ha,A=T?fm:um,R=0,b=0,M=0;if(m>1e-5){let U=cs[d],W=cs[d+1],I=cs[d+2],N=m*(T?1:1+.021*he(7*W+4*U+1.66*be)*me(I*4-be*.8));R=(U*A[0]+W*A[1]+I*A[2])*N,b=(U*A[3]+W*A[4]+I*A[5])*N,M=(U*A[6]+W*A[7]+I*A[8])*N}if(_>1e-5){let U=Vi[d],W=Vi[d+1]-.048,I=Vi[d+2];R+=_*(U*zi[0]+W*zi[1]+I*zi[2]),b+=_*(U*zi[3]+W*zi[4]+I*zi[5]),M+=_*(U*zi[6]+W*zi[7]+I*zi[8])}if(y>1e-5){let U=Hi[d]*.929,W=Hi[d+1]*(.871+.046*he(be*1.68)),I=Hi[d+2]*.929;R+=y*(U*ki[0]+W*ki[1]+I*ki[2]),b+=y*(U*ki[3]+W*ki[4]+I*ki[5]),M+=y*(U*ki[6]+W*ki[7]+I*ki[8])}if(v>1e-5||S){let U=v+(S?.45:0),W=Jn[x],I=Jn[x+1],N=R+U*(W*h-I*u),O=b+U*(W*u+I*h);R=N*Se[p+8]-O*Se[p+7],b=N*Se[p+7]+O*Se[p+8],M+=U*.31*he(Jn[x+2]+be)}let w=(o+.062*M)*Se[p+11];R*=w,b=b*w+r;let L=0;if(Oa>.001){let U=R-l,W=b-c,I=U*U+W*W;if(I<.42){L=Oa*(1-I/.42)**3;let N=L*(.31+.6*Jn[x+4]);R+=N*(U-W*.53),b+=N*(W+U*.53)}}let P=Eo(.66+M*.58),B=Eo(M*1.9+.68),z=(cs[d+4]*m+Vi[d+4]*_+Hi[d+4]*y)*(.12+.87*P),H=cs[d+3]*m+Vi[d+3]*_+Hi[d+3]*y,V=cs[d+5]*m+Vi[d+5]*_+Hi[d+5]*y;if(T){if(z*=.13+.97*B,f<$n+hs){let U=(a-(f-$n)/hs+1)%1;H+=2.88*ka(-130*U)+.43*ka(-13*U)}}else S&&(z*=.72+.34*me(Jn[x+2]+be*1.64),z*=Eo((1.4-za(Sr(R),Sr(b)))*6));wf[f*2]=(R-Bs[g])*i,wf[f*2+1]=(b-Bs[g+1])*i,Bs[g]=R,Bs[g+1]=b,Bs[g+2]=M,zs[g]=H*(.55+.53*P)*Jn[x+3]*(1+.24*L),zs[g+1]=hh(1,z*Se[p+10]),zs[g+2]=za(V,L*.95*gm((Jn[x+4]-.82)*7))}}var Tr=new Kt;Tr.setAttribute("position",new _e(Bs,3).setUsage(Ps));Tr.setAttribute("tone",new _e(zs,3).setUsage(Ps));Tr.setAttribute("trace",new _e(wf,2).setUsage(Ps));var lh=new Ve({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{scale:{value:new ft},diameter:{value:1}},vertexShader:`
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
    }`}),_m=new oa(Tr,lh),vm=new Qi,yy=new ji;_m.frustumCulled=!1;vm.add(_m);function My(){let i=cn.width,t=cn.height,e=t*Ao;Fs.clearRect(0,0,i,t),Fs.fillStyle="#0b0b0b";let n=!1;for(let s=0;s<Kn;s++){let r=s*3,o=lh.uniforms.diameter.value*zs[r];if(zs[r+1]<.055)continue;let a=zs[r+2]>.5;a!==n&&(Fs.fillStyle=a?"#ff5020":"#0b0b0b",n=a),Fs.globalAlpha=zs[r+1],Fs.fillRect(i/2+e*Bs[r]-o/2,t/2-e*Bs[r+1]-o/2,o,o)}}function by(){if(ks||Fs)return;xy();let i=cn.getContext("webgl2",{alpha:!0,antialias:!1,preserveDrawingBuffer:Va});i?ks=new uo({canvas:cn,context:i,alpha:!0,antialias:!1,preserveDrawingBuffer:Va}):Fs=cn.getContext("2d"),ym()}function ym(){let i=cn.clientWidth,t=cn.clientHeight;if(!i||!t||!Fs&&!ks)return;let e=hh(2,1460/za(i,t),Va?2:za(1.35,devicePixelRatio));ks?ks.setSize(Math.round(i*e),Math.round(t*e),!1):(cn.width=i*e,cn.height=t*e),lh.uniforms.scale.value.set(2*Ao*t/i,2*Ao),lh.uniforms.diameter.value=cn.height*.00457,Ro()}function Ro(){!bf&&ah&&!document.hidden&&(bf=requestAnimationFrame(Sy))}function Sy(i){if(bf=0,!ah||document.hidden)return;let t=wo?Eo((i-wo)*.001,.001,.075):.016,e=Va||mm.matches,n=!wo||e||!ks?0:cn.height*Ao*.0085/t;if(wo=i,e)Sf=2,Fa=Ba=oh=Oa=0;else{be+=t,Sf+=t;let s=1-ka(-t*6.4),r=Vs.getBoundingClientRect();Fa+=(Wa-Fa)*s,Ba+=(Xa-Ba)*s,Oa+=(qa-Oa)*(1-ka(-t*8.4)),oh+=(Eo((innerHeight*.5-r.y-r.height*.5)/innerHeight,-.7,.7)-oh)*s}_y(t,e),vy(n),ks?(Tr.attributes.position.needsUpdate=!0,Tr.attributes.tone.needsUpdate=!0,Tr.attributes.trace.needsUpdate=!0,ks.render(vm,yy)):My(),e||Ro()}function ch(i){ls!==i&&(ls=i,Tf=0,Mf.forEach((t,e)=>{t.setAttribute("aria-expanded",String(e===ls)),yf[e].classList.toggle("live",e===ls),yf[e].querySelector(".svcText").inert=e!==ls}),py.textContent="0"+(ls+1)+" / 03",Ro())}Mf.forEach((i,t)=>{i.onclick=()=>ch(t),i.onkeydown=e=>{if(!["ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();let n=(t+(e.key==="ArrowUp"?2:1))%3;Mf[n].focus({preventScroll:!0}),ch(n)}});Vs.onpointermove=i=>{qa=1;let t=Vs.getBoundingClientRect();Wa=(i.clientX-t.left)/t.width-.5,Xa=(i.clientY-t.top)/t.height-.5};Vs.onpointerleave=()=>{Wa=Xa=qa=0};var Os=null;Vs.onpointerdown=i=>{if(!i.isPrimary||i.button!==0){Os=null;return}Os={x:i.clientX,y:i.clientY,id:i.pointerId},cn.setPointerCapture(i.pointerId)};Vs.onpointercancel=()=>{Os=null,Wa=Xa=qa=0};Vs.onpointerup=i=>{if(!Os||Os.id!==i.pointerId)return;i.pointerType==="touch"&&(Wa=Xa=qa=0);let t=i.clientX-Os.x,e=i.clientY-Os.y;Os=null,Math.abs(t)>32&&Math.abs(t)>Math.abs(e)?ch((ls+(t<0?1:2))%3):Math.hypot(t,e)<10&&ch((ls+1)%3)};function dm(i){ah=i,wo=0,ah&&(by(),Ro())}Va?dm(!0):new IntersectionObserver(i=>dm(i.at(-1).isIntersecting),{rootMargin:"95px"}).observe(pm);new ResizeObserver(ym).observe(Vs);mm.addEventListener("change",Ro);document.addEventListener("visibilitychange",()=>{wo=0,Ro()});var Ai=i=>document.querySelector(i),ph=document.documentElement.classList.contains("proof"),mh=Ai("#relojes"),zo=Ai(".showcase"),fh=Ai("#cycling"),Rf=Ai("#closeup"),Ty=Ai("#homeWatch"),we=matchMedia("(prefers-reduced-motion: reduce)"),Tm=[...document.querySelectorAll("[data-model]")],Ka=[["Submariner Date","41 mm  \xB7  Oyster  \xB7  Bisel verde",[40,187,131]],["Cosmograph Daytona","40 mm  \xB7  Oyster  \xB7  Esfera blanca",[176,189,205]],["Datejust 41","41 mm  \xB7  Jubilee  \xB7  Esfera azul",[61,130,238]]],Io=Ka[0][2].slice(),Cf=Ai("#pieces"),wy=[[.18,-.32,-.26],[.14,.23,.21],[.25,-.34,-.17]],Nn=!1,Ae=0,uh=0,ni=0,Qn=0,wr=0,fe=Ai("#watchStage"),Dn=null,Gi=!1,Lf=new Qi,Ne=new $e(23,1,.1,50);Ne.position.z=13.2;var{sin:Te,cos:Ri,PI:Ei,min:Sn,max:Uo}=Math,Ef=Ei*2,Mn=(i,t=0,e=1)=>Sn(e,Uo(t,i)),bn=(i,t,e)=>i+(t-i)*e,ti=1,ei=1,gh=!1,Qa=0,Po=0,Un=0,Lo=0,Mm=0,Er=0,wi=1,Ar=1,ps=!0,fs=!we.matches,ja=0,No=0,Ws=0,hn=.21,un=-.34,tl=-.25,sn=hn,ze=un,Fo=tl,ii=0,si=0,ds=!1,Ya=0,Za=0,Ye=null,Xs=null,us=null,wm=null,Em=null,Bo=.28,xh=.28,Hs=0,Do=0,Gs=0,Rr=we.matches?1:0,Ja=!1,If=1,_h=0,$a=0,Am=0,dh=[],Rm=Ai("#ticks"),Oo=document.createElement("span"),Af=new k,Co=new k,Ey=new k(0,0,1);Oo.setAttribute("aria-hidden","true");Oo.className="glint";zo.appendChild(Oo);function Ay(i){if(we.matches||Ae>.15){Oo.style.opacity="0";return}let t=i.rim.matrixWorld;Co.copy(Ey).transformDirection(t);let e=Bo-Fo-.17*Co.x;Af.set(.975*Ri(e),.975*Te(e),.195).applyMatrix4(t).project(Ne);let n=.5+.5*Ri(Bo*2.04+Co.x*3.1+Co.y*1.45),s=Mn((.57*Math.pow(n,17)+.69*Math.pow(Te(ni*Ei),9))*Ue((Co.z-.32)*1.92)*Ue(wi*2)*Ue(Rr*1.5)),r=fe.offsetLeft+ti*(Af.x+1)/2,o=fe.offsetTop+ei*(1-Af.y)/2;Oo.style.opacity=String(s),Oo.style.transform="translate3d("+r.toFixed(2)+"px,"+o.toFixed(2)+"px,0) translate(-50%,-50%) rotate("+(-.27+Te(e)*.095-Co.x*.2)+"rad) scale("+(s*.54+.46)+")"}var Ry=()=>we.matches&&!fs;function Pf(i){if(dh[i])return dh[i];let t=em(i);t.band.traverse(e=>{e.isMesh&&(e.receiveShadow=!0)});for(let e of[t.body,t.rim,t.back])e.traverse(n=>{n.isMesh&&!n.material.transparent&&(n.castShadow=!0)});return t.handShadows=[],t.needles.traverse(e=>{e.isMesh&&e.material.userData.handShadow&&t.handShadows.push(e)}),t.pivot=new ne,t.pivot.add(t.group),Lf.add(t.pivot),t.pivot.visible=!1,dh[i]=t,t}function Cm(){if(Dn)return;try{let t={antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:ph},e=fe.getContext("webgl2",t);if(!e)throw Error("WebGL2");Dn=new uo({...t,canvas:fe,context:e}),Dn.toneMapping=lc,Dn.toneMappingExposure=.545,wm=im(Lf,Dn),Em=sm(Dn),zo.classList.add("lit")}catch{let t=fe.cloneNode(!1);fe.replaceWith(t),fe=t,Dn=hm(fe),Gi=!0,Ne=new hr(-3,3,2.65,-2.65,.01,50),Ne.position.z=13.2}Cy(),Xs=Pf(Er),Xs.pivot.visible=!0,Im(),ms(fs);let i=()=>{for(let t=0;t<3;t++)if(!dh[t]){Pf(t),setTimeout(i,120);break}};setTimeout(i,420)}function Im(){if(!Dn||(ti=fe.clientWidth,ei=fe.clientHeight,!ti||!ei))return;let i=Uo(5.25,4.94*ei/ti),t=i*ti/ei;Gi||(Ne.aspect=ti/ei,Ne.fov=360/Ei*Math.atan(i/(2*Ne.position.z))),Ne.top=i/2,Ne.bottom=-i/2,Ne.left=-t/2,Ne.right=t/2,Ne.updateProjectionMatrix();let e=Gi?Sn(1.85,812/Uo(ti,ei)):Sn(2,1510/Uo(ti,ei));Gi?(fe.width=Math.round(ti*e),fe.height=Math.round(ei*e)):Dn.setSize(Math.round(ti*e),Math.round(ei*e),!1),Ci()}function Ci(){gh&&!document.hidden&&!Qa&&(Qa=requestAnimationFrame(Py))}function ms(i){fs=i,ja=0,i||(Rr=1,Ja=!0),fh.setAttribute("aria-pressed",String(fs)),fh.setAttribute("aria-label",fh.title=fs?"Pausar carrusel":"Iniciar carrusel"),i&&(Cr(),ps=!0),Ci()}function Cr(){[hn,un,tl]=wy[Er],ii=si=0,ds=!1,Ws=0,Nn=!1,!ps&&!we.matches&&(sn=hn+Math.atan2(Te(sn-hn),Ri(sn-hn)),ze=un+Math.atan2(Te(ze-un),Ri(ze-un))),ps=fs,vh()}function vh(){Rf.textContent=ds?"Reloj completo":"Ver esfera",Rf.setAttribute("aria-pressed",String(ds)),Cf.textContent=Nn?"Unir piezas":"Ver piezas",Cf.setAttribute("aria-pressed",String(Nn)),Ai("#dragHint").textContent=Nn?"Arrastr\xE1 para ver cada capa":"Arrastr\xE1 para girar el reloj",Ci()}function Pm(i,t){if(Dn||Cm(),t&&ms(!1),i===Er){Cr();return}us&&(us.pivot.visible=!1),us=Xs,Mm=Er,Er=i,Ar=(i-Mm+3)%3===1?1:-1,Xs=Pf(i),Xs.pivot.visible=!0,wi=we.matches?1:0,If=0,wi===1&&(us.pivot.visible=!1,us=null),ja=0,Cr(),ps=!0;let e=Ai("#watchName"),n=Ai(".facts");e.textContent=Ka[i][0],n.textContent=Ka[i][1],fe.setAttribute("aria-label","Rolex "+Ka[i][0]+" en 3D"),ni=0,Tm.forEach((s,r)=>s.setAttribute("aria-pressed",String(r===i))),we.matches||([e,n].forEach((s,r)=>{s.getAnimations().forEach(o=>o.cancel()),s.animate([{transform:"translateY("+Ar*(r?13:29)+"px)",filter:"blur(5px)",opacity:0,clipPath:"inset(0 0 90% -2%)"},{transform:"none",filter:"none",opacity:1,clipPath:"inset(-15% -8% -20% -2%)"}],{duration:875,delay:64+101*r,easing:"cubic-bezier(.17,.87,.24,1)",fill:"backwards"})}),Gi&&Rm.animate([{opacity:.28},{opacity:.78,offset:.32},{opacity:.28}],{duration:1120})),Ci()}function Df(){let i=zo.getBoundingClientRect();if(i.top>=-12&&i.bottom<=innerHeight+12)return;(mh.offsetHeight<=innerHeight+10?mh:zo).scrollIntoView({block:"center",behavior:we.matches?"instant":"smooth"})}Tm.forEach((i,t)=>i.onclick=()=>{Pm(t,!0),Df()});fh.onclick=()=>ms(!fs);Ty.onclick=()=>{ms(!1),Cr(),ni=.06};Cf.onclick=()=>{ms(!1),ps=!1,ii=si=0,ds=!1,Ws=0,Nn=!Nn,Nn?(hn=-.245,un=1.16,tl=.095,sn=hn+Math.atan2(Te(sn-hn),Ri(sn-hn)),ze=un+Math.atan2(Te(ze-un),Ri(ze-un))):Cr(),ni=.1,vh(),Df()};Rf.onclick=()=>{ms(!1),ps=!1,ii=si=0,ds=!ds,Nn=!1,ni=.1,ds?(sn=Math.atan2(Te(sn),Ri(sn)),ze=Math.atan2(Te(ze),Ri(ze)),hn=un=tl=0,Ws=1):Cr(),vh(),Df()};function Cy(){fe.onpointerdown=i=>{i.button!==0||Ye!==null||(ms(!1),ps=!1,ii=si=0,hn=sn,un=ze,Gs=.64,Ye={x:i.clientX,y:i.clientY,t:i.timeStamp,id:i.pointerId},fe.setPointerCapture(i.pointerId),fe.classList.add("grab","pointerTurn"),i.pointerType==="mouse"&&fe.focus({preventScroll:!0}))},fe.onpointermove=i=>{if(Ye===null){let r=fe.getBoundingClientRect(),o=(i.clientX-r.left)/r.width-.5,a=(i.clientY-r.top)/r.height-.5;Gs=Sn(1,Gs+Math.hypot(o-Ya,a-Za)*.83),Ya=o,Za=a;return}if(i.pointerId!==Ye.id)return;let t=4.82/Sn(ti,ei)/(1+.64*No),e=Uo(.012,(i.timeStamp-Ye.t)*.001),n=(i.clientX-Ye.x)*t,s=(i.clientY-Ye.y)*t;un+=n,hn+=s,Gs=Sn(1,Gs+.9*Math.hypot(n,s)),_h=bn(_h,Mn((n-.44*s)/e,-4.5,4.5),.33),ii=bn(ii,Mn(n/e,-6,6),.44),si=bn(si,Mn(s/e,-6,6),.44),Ye.x=i.clientX,Ye.y=i.clientY,Ye.t=i.timeStamp,Ci()},fe.onpointerleave=()=>{Ya=Za=0},fe.onpointerup=fe.onpointercancel=fe.onlostpointercapture=i=>{if(!Ye||Ye.id!==i.pointerId)return;(we.matches||i.timeStamp-Ye.t>80)&&(ii=si=0);let t=Nn?.37:ds?.36:.61;ii*=t,si*=t,Ye=null,fe.classList.remove("grab"),Ya=Za=0,Ci()},fe.onblur=()=>fe.classList.remove("pointerTurn"),fe.onkeydown=i=>{fe.classList.remove("pointerTurn"),!(i.altKey||i.ctrlKey||i.metaKey)&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","-","+","="].includes(i.key)&&(i.preventDefault(),ms(!1),ps=!1,i.key==="Home"?Cr():i.key==="-"||i.key==="+"||i.key==="="?(Nn=!1,Ws=Mn(Ws+(i.key==="-"?-.22:.22)),ds=Ws>0,vh()):(hn+=i.key==="ArrowDown"?.23:i.key==="ArrowUp"?-.23:0,un+=i.key==="ArrowRight"?.23:i.key==="ArrowLeft"?-.23:0))}}function Ue(i){return i=Mn(i),i*i*(3-2*i)}function bm(i,t,e,n=0,s=0){let r=Ue(Ae),o=Math.sin(n*Ei),a=(1-Rr)**3,l=Te(Ei*Rr*1.54)*a,c=Te(wi*Ei)*(1-wi);i.pivot.rotation.set(sn+.19*o-.19*a,ze+s*(n*1.54+o*.18)-.85*a-.38*l,Fo+s*n*.47-.35*a+.06*s*c,"YXZ"),i.pivot.position.set(s*n*Sn(Ne.right*.7,2.21),t+s*.31*o-.4*a,-3.11*n-2.8*a);let h=Uo(1e-4,1-n**2.3),u=Sn(1,Ne.right/3.17,Ne.top/2.91),f=bn(1,u,Ue(Ae/.72));i.pivot.scale.setScalar((1+e*(Sn(Ne.right,Ne.top)/1.215-1))*h*f),i.group.position.z=1.15*(1-e)*(1-r)+.32*r,i.dial.position.z=.49*Ue((Ae-.23)/.77),i.needles.position.z=.92*Ue((Ae-.155)/.8),i.rim.position.z=1.41*Ue((Ae-.075)/.82),i.cover.position.z=1.87*Ue(Ae/.83),i.rim.rotation.z=.14*Math.sin(r*Ei);for(let m of i.handShadows)m.visible=Ae<.185;let d=Ue(Ae/.84);if(i.back.position.z=-2.03*d,i.back.rotation.z=-3.64*d,Ae>0&&!i.mech&&(i.mech=cm(i.model===1),i.group.add(i.mech.root)),i.mech){let{root:m,update:_}=i.mech;m.visible=Ae>0,m.visible&&(m.position.z=.084-.62*Ue((Ae-.25)/.75),_(Lo,Ue((Ae-.13)/.87),ii-.33*si,we.matches))}let[g,x,p]=i.hands;g.rotation.z=-Ef*(10+10/60+Lo/3600)/12,x.rotation.z=-Ef*(10+Lo/60)/60,p.rotation.z=-Ef*(Math.floor(Lo*8)/8+31)/60}function Iy(i,t){let e=we.matches;ni=e?1:Mn(ni+i*.64);let n=e?0:Te(ni*Ei),s=Sn(1,Math.hypot(ii,si)*.16);Gs*=Math.exp(-i*2.42);let r=Sn(1,s+.72*Gs),o=e?0:Mn(.23+n*.51+r*.45+.12*Te(Un*1.82)+.31*t),a=e?1:1-Math.exp(-i*6.8);Qn=bn(Qn,o,a);let l=Ue(wi);e||(_h*=Math.exp(-i*3.24),$a=bn($a,_h,1-Math.exp(-i*6.75)),Am+=$a*i,xh+=i*(.65+.24*Ri(Un*.86)+.075*Te(Un*1.28)+.65*r+.71*$a)+Ar*(l-If)*1.57,If=l),Bo=e?.61:xh+Hs*.98-Do*.61+wr*.66+.42*Te(ze)+.2*Te(sn);let c=ni<1?bn(-1.79,1.79,Ue(ni)):1.74*Te(Bo+.613)+.29*Hs;for(let m=0;m<3;m++)Io[m]=bn(Io[m],Ka[Er][2][m],a);if(qp(Un,c,e?0:(ni===1?.38:.76)*(.67+.33*Qn),Ae,Io),!Gi){wm(Un,Bo,t,Ar,Hs,Do,Qn,Ae,Io);return}let h=Io.map(Math.round).join(","),u=Sn(ti,ei)/540,f=Un*1.48+ze*2+Fo+t,d=Ri(f)*u*(4.5+5*Qn),g=Te(f)*u*(3+4*Qn),x=(.27+.29*Qn)*(1-.53*No)*(1-.25*Ae),p=(.2+.24*Qn)*(1-.4*No);fe.style.filter="drop-shadow("+d.toFixed(1)+"px "+g.toFixed(1)+"px "+(u*(7+Qn*4)).toFixed(1)+"px rgba("+h+","+x.toFixed(2)+")) drop-shadow(0 0 "+(u*(21+Qn*9)).toFixed(1)+"px rgba("+h+","+p.toFixed(2)+"))"}function Py(i){if(Qa=0,document.hidden||!gh||!Dn)return;let t=Po?i-Po:16;if(Po&&t<1e3/(Gi?28:60)-.9){Ci();return}let n=Sn(t*.001,.085);Po=i,ph?(Rr=1,Ja=!0,sn=.186,ze=-.368,Fo=-.245,Un=2.03,Lo=0,xh=2.64,Qn=.56,ni=.68):we.matches||(Un+=n,Lo+=n),fs&&(ja+=n,ja>8.5&&Pm((Er+1)%3,!1)),mh.style.setProperty("--progress",fs?String(ja/8.5):"1"),wi=we.matches?1:Sn(1,wi+n*.91);let s=wi,r=1-Math.pow(1-s,4);if(!Ye){let f=Math.exp(-n*8.2),d=(1-f)/8.2;hn+=si*d,un+=ii*d,ii*=f,si*=f}let o=ps&&!we.matches?1:0,a=we.matches?1:1-Math.exp(-n*(Ye?34:Nn?5.8:8)),l=zo.getBoundingClientRect();!Ja&&l.top<innerHeight*.96&&l.bottom>0&&(Ja=!0),Ja&&(Rr=we.matches?1:Mn(Rr+n*.62));let c=1-Math.exp(-n*4.85);Hs=bn(Hs,we.matches?0:Ya,c),Do=bn(Do,we.matches?0:Za,c),wr=bn(wr,Mn((innerHeight*.5-l.top-l.height*.5)/innerHeight,-.48,.48),a),sn=bn(sn,hn+o*(.135*Te(Un*.877)+Do*.485+.21*wr),a),ze=bn(ze,un+o*(.273*Te(Un*.749)+Hs*.75+.31*wr),a),Fo=bn(Fo,tl+o*(.084*Ri(Un*.91)+.085*wr-.059*Hs),a),we.matches?(uh=Ws,Ae=Nn?1:0):(uh+=Mn(Ws-uh,-n*1.43,n*1.43),Ae=Mn(Ae+(Nn?1:-1)*n*1.08)),No=Ue(uh)*(1-Ue(Ae/.53));let h=o*(.077*Te(Un*1.08)+.115*wr);if(us){let f=Ue(s/.63);bm(us,h,0,f,-Ar),f>=1&&(us.pivot.visible=!1,us=null)}let u=Mn((s-.214)/.786);bm(Xs,h,No,(1-Ue(u))*(1-u*.68),Ar),Gi&&(Rm.style.transform="translate(-50%,-50%) rotate("+(ze*.28+Ar*(1-r)*Ei)+"rad) scale("+(1+.25*(1-r))+")"),Iy(n,Te(wi*Ei)),Gi||(Dn.shadowMap.needsUpdate=!0),Dn.render(Lf,Ne),Gi||Em.render(Xs,Ne,Un,Bo,xh+.42*Am,Qn,No,Ue(Ae),Te(Ei*s)**2,Io,Hs,Do,sn,ze,we.matches?0:Mn(Gs+Math.abs($a)*.27)),Ay(Xs),!ph&&(!Ry()||wi<1||Ye)&&Ci()}function Sm(i){gh=i,Po=0,gh?(Cm(),Ci()):(cancelAnimationFrame(Qa),Qa=0)}ph?Sm(!0):new IntersectionObserver(i=>Sm(i.at(-1).isIntersecting),{rootMargin:"145px 0px"}).observe(mh);new ResizeObserver(Im).observe(zo);document.addEventListener("visibilitychange",()=>{Po=0,Ci()});we.addEventListener("change",()=>{ms(!we.matches),Ci()});})();
