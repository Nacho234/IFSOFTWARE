(()=>{var Sd=0,Jl=1,wd=2;var Zl=1,rc=2,hi=3,jn=0,pn=1,Vt=2,Li=0,ar=1,Wi=2,$l=3,Ql=4,ms=5,Hi=100,Td=101,Ad=102,Ed=103,Rd=104,vr=200,gs=201,Cd=202,Pd=203,No=204,$r=205,Id=206,Ld=207,bs=208,Dd=209,Fd=210,Nd=211,Ud=212,Od=213,zd=214,sc=0,ac=1,oc=2,or=3,cc=4,lc=5,uc=6,hc=7,eu=0,Bd=1,kd=2,Di=0,Vd=1,Hd=2,Gd=3,dc=4,Wd=5,qd=6,Xd=7,Ul="attached",jd="detached",tu=300,_r=301,yr=302,xs=303,fc=304,za=306,Zt=1e3,ii=1001,Qr=1002,Wt=1003,pc=1004;var Mr=1005;var St=1006,vs=1007;var Lt=1008;var Kn=1009,nu=1010,iu=1011,_s=1012,mc=1013,qi=1014,Sn=1015,ys=1016,gc=1017,bc=1018,Ms=1020,ru=35902,su=35899,au=1021,ou=1022,nn=1023,es=1026,Ss=1027,xc=1028,vc=1029,cu=1030,_c=1031;var yc=1033,Ba=33776,ka=33777,Va=33778,Ha=33779,Mc=35840,Sc=35841,wc=35842,Tc=35843,Ac=36196,Ec=37492,Rc=37496,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Fc=37813,Nc=37814,Uc=37815,Oc=37816,zc=37817,Bc=37818,kc=37819,Vc=37820,Hc=37821,Gc=36492,Wc=36494,qc=36495,Xc=36283,jc=36284,Yc=36285,Kc=36286;var cr=2300,lr=2301,Fo=2302,Ol=2400,zl=2401,Bl=2402,Yd=2500;var lu=0,Ga=1,ws=2,Kd=3200,Jd=3201;var uu=0,Zd=1,Ln="",Gt="srgb",en="srgb-linear",ra="linear",_t="srgb";var rr=7680;var kl=519,$d=512,Qd=513,ef=514,hu=515,tf=516,nf=517,rf=518,sf=519,Uo=35044;var du="300 es",Xn=2e3,sa=2001;var wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=1234567,ea=Math.PI/180,ur=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function fu(i,e){return(i%e+e)%e}function $p(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Qp(i,e,t){return i!==e?(t-i)/(e-i):0}function ta(i,e,t){return(1-t)*i+t*e}function em(i,e,t,n){return ta(i,e,1-Math.exp(-t*n))}function tm(i,e=1){return e-Math.abs(fu(i,e*2)-e)}function nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sm(i,e){return i+Math.random()*(e-i)}function am(i){return i*(.5-Math.random())}function om(i){i!==void 0&&(Oh=i);let e=Oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(i){return i*ea}function lm(i){return i*ur}function um(i){return(i&i-1)===0&&i!==0}function hm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rn={DEG2RAD:ea,RAD2DEG:ur,generateUUID:Bn,clamp:at,euclideanModulo:fu,mapLinear:$p,inverseLerp:Qp,lerp:ta,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:rm,randFloat:sm,randFloatSpread:am,seededRandom:om,degToRad:cm,radToDeg:lm,isPowerOfTwo:um,ceilPowerOfTwo:hm,floorPowerOfTwo:dm,setQuaternionFromProperEuler:fm,normalize:vt,denormalize:qn},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),A=Math.atan2(T,p*y);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}let x=o*y;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new P,zh=new Ct,tt=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=r[0],m=r[3],p=r[6],y=r[1],_=r[4],x=r[7],T=r[2],A=r[5],C=r[8];return s[0]=a*v+o*y+l*T,s[3]=a*m+o*_+l*A,s[6]=a*p+o*x+l*C,s[1]=c*v+h*y+u*T,s[4]=c*m+h*_+u*A,s[7]=c*p+h*x+u*C,s[2]=d*v+f*y+g*T,s[5]=d*m+f*_+g*A,s[8]=d*p+f*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=t*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*c-h*n)*v,e[2]=(o*n-r*a)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ol.makeScale(e,t)),this}rotate(e){return this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ol=new tt;function pu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=ts("canvas");return i.style.display="block",i}var Bh={};function ns(i){i in Bh||(Bh[i]=!0,console.warn(i))}function of(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var kh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_t&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(r.r=Zr(r.r),r.g=Zr(r.g),r.b=Zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ln?ra:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var dt=pm();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,Oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=ts("canvas")),Or.width=e.width,Or.height=e.height;let r=Or.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Si(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(cl(r[a].image)):s.push(cl(r[a]))}else s=cl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,ll=new P,kt=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,r=ii,s=St,a=Lt,o=nn,l=Kn,c=i.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Bn(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zt:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zt:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=tu;kt.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+d)/4,C=(u+v)/4,R=(g+m)/4;return _>x&&_>T?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=A/n,s=C/n):x>T?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=A/r,s=R/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=C/s,r=R/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new kt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new is(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(s,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),oo.subVectors(this.max,qs),zr.subVectors(e.a,qs),Br.subVectors(e.b,qs),kr.subVectors(e.c,qs),Ni.subVectors(Br,zr),Ui.subVectors(kr,Br),er.subVectors(zr,kr);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-er.z,er.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,er.z,0,-er.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-er.y,er.x,0];return!ul(t,zr,Br,kr,oo)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,zr,Br,kr,oo))?!1:(co.crossVectors(Ni,Ui),t=[co.x,co.y,co.z],ul(t,zr,Br,kr,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new P,new P,new P,new P,new P,new P,new P,new P],Hn=new P,ao=new Ot,zr=new P,Br=new P,kr=new P,Ni=new P,Ui=new P,er=new P,qs=new P,oo=new P,co=new P,tr=new P;function ul(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){tr.fromArray(i,s);let o=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bm=new Ot,Xs=new P,hl=new P,_n=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Xs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(hl)),this.expandByPoint(Xs.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new P,dl=new P,lo=new P,Oi=new P,fl=new P,uo=new P,pl=new P,hr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){dl.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(dl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=Oi.dot(this.direction),l=-Oi.dot(lo),c=Oi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(dl).addScaledVector(lo,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),r=xi.dot(xi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,r,s){fl.subVectors(t,e),uo.subVectors(n,e),pl.crossVectors(fl,uo);let a=this.direction.dot(pl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,e);let l=o*this.direction.dot(uo.crossVectors(Oi,uo));if(l<0)return null;let c=o*this.direction.dot(fl.cross(Oi));if(c<0||l+c>a)return null;let h=-o*Oi.dot(pl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Vr.setFromMatrixColumn(e,0).length(),s=1/Vr.setFromMatrixColumn(e,1).length(),a=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,vm)}lookAt(e,t,n){let r=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),zi.crossVectors(n,An),zi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),zi.crossVectors(n,An)),zi.normalize(),ho.crossVectors(An,zi),r[0]=zi.x,r[4]=ho.x,r[8]=An.x,r[1]=zi.y,r[5]=ho.y,r[9]=An.y,r[2]=zi.z,r[6]=ho.z,r[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],_=n[7],x=n[11],T=n[15],A=r[0],C=r[4],R=r[8],b=r[12],S=r[1],I=r[5],D=r[9],F=r[13],k=r[2],H=r[6],N=r[10],j=r[14],B=r[3],Y=r[7],te=r[11],ce=r[15];return s[0]=a*A+o*S+l*k+c*B,s[4]=a*C+o*I+l*H+c*Y,s[8]=a*R+o*D+l*N+c*te,s[12]=a*b+o*F+l*j+c*ce,s[1]=h*A+u*S+d*k+f*B,s[5]=h*C+u*I+d*H+f*Y,s[9]=h*R+u*D+d*N+f*te,s[13]=h*b+u*F+d*j+f*ce,s[2]=g*A+v*S+m*k+p*B,s[6]=g*C+v*I+m*H+p*Y,s[10]=g*R+v*D+m*N+p*te,s[14]=g*b+v*F+m*j+p*ce,s[3]=y*A+_*S+x*k+T*B,s[7]=y*C+_*I+x*H+T*Y,s[11]=y*R+_*D+x*N+T*te,s[15]=y*b+_*F+x*j+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*f-n*l*f)+v*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+m*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,T=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,A=t*y+n*_+r*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=y*C,e[1]=(v*d*s-u*m*s-v*r*f+n*m*f+u*r*p-n*d*p)*C,e[2]=(o*m*s-v*l*s+v*r*c-n*m*c-o*r*p+n*l*p)*C,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*f-n*l*f)*C,e[4]=_*C,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*C,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*C,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*f+t*l*f)*C,e[8]=x*C,e[9]=(g*u*s-h*v*s-g*n*f+t*v*f+h*n*p-t*u*p)*C,e[10]=(a*v*s-g*o*s+g*n*c-t*v*c-a*n*p+t*o*p)*C,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*C,e[12]=T*C,e[13]=(h*v*r-g*u*r+g*n*d-t*v*d-h*n*m+t*u*m)*C,e[14]=(g*o*r-a*v*r-g*n*l+t*v*l+a*n*m-t*o*m)*C,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,v=a*h,m=a*u,p=o*u,y=l*c,_=l*h,x=l*u,T=n.x,A=n.y,C=n.z;return r[0]=(1-(v+p))*T,r[1]=(f+x)*T,r[2]=(g-_)*T,r[3]=0,r[4]=(f-x)*A,r[5]=(1-(d+p))*A,r[6]=(m+y)*A,r[7]=0,r[8]=(g+_)*C,r[9]=(m-y)*C,r[10]=(1-(d+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Vr.set(r[0],r[1],r[2]).length(),a=Vr.set(r[4],r[5],r[6]).length(),o=Vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gn.copy(this);let c=1/s,h=1/a,u=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Xn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===Xn)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===sa)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Xn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===Xn)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===sa)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new P,Gn=new Fe,xm=new P(0,0,0),vm=new P(1,1,1),zi=new P,ho=new P,An=new P,Hh=new Fe,Gh=new Ct,qt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,Wh=new P,Hr=new Ct,vi=new Fe,fo=new P,js=new P,ym=new P,Mm=new Ct,qh=new P(1,0,0),Xh=new P(0,1,0),jh=new P(0,0,1),Yh={type:"added"},Sm={type:"removed"},Gr={type:"childadded",child:null},ml={type:"childremoved",child:null},Rt=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new qt,n=new Ct,r=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new tt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(jh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(js,fo,this.up):vi.lookAt(fo,js,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),Hr.setFromRotationMatrix(vi),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sm),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Rt.DEFAULT_UP=new P(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new P,_i=new P,gl=new P,yi=new P,Wr=new P,qr=new P,Kh=new P,bl=new P,xl=new P,vl=new P,_l=new Ze,yl=new Ze,Ml=new Ze,Vi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wn.subVectors(e,t),r.cross(Wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Wn.subVectors(r,t),_i.subVectors(n,t),gl.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(_i),l=Wn.dot(gl),c=_i.dot(_i),h=_i.dot(gl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return _l.setScalar(0),yl.setScalar(0),Ml.setScalar(0),_l.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,n),Ml.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_l,s.x),a.addScaledVector(yl,s.y),a.addScaledVector(Ml,s.z),a}static isFrontFacing(e,t,n,r){return Wn.subVectors(n,t),_i.subVectors(e,t),Wn.cross(_i).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Wn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Wr.subVectors(r,n),qr.subVectors(s,n),bl.subVectors(e,n);let l=Wr.dot(bl),c=qr.dot(bl);if(l<=0&&c<=0)return t.copy(n);xl.subVectors(e,r);let h=Wr.dot(xl),u=qr.dot(xl);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Wr,a);vl.subVectors(e,s);let f=Wr.dot(vl),g=qr.dot(vl);if(g>=0&&f<=g)return t.copy(s);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(qr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Kh.subVectors(s,r),o=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Kh,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Wr,a).addScaledVector(qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},po={h:0,s:0,l:0};function Sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=fu(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Sl(a,s,e+1/3),this.g=Sl(a,s,e),this.b=Sl(a,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return dt.workingToColorSpace(cn.copy(this),e),Math.round(at(cn.r*255,0,255))*65536+Math.round(at(cn.g*255,0,255))*256+Math.round(at(cn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(cn.copy(this),t);let n=cn.r,r=cn.g,s=cn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Gt){dt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,r=cn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(po);let n=ta(Bi.h,po.h,t),r=ta(Bi.s,po.s,t),s=ta(Bi.l,po.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ge;Ge.NAMES=cf;var wm=0,yn=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=ar,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=$r,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rn=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new P,mo=new le,Tm=0,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uo,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uo&&(e.usage=this.usage),e}};var ca=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Am=0,zn=new Fe,wl=new Rt,Xr=new P,En=new Ot,Ys=new Ot,Jt=new P,wt=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pu(e)?la:ca)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];En.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(En.min,Ys.min),En.expandByPoint(Jt),Jt.addVectors(En.max,Ys.max),En.expandByPoint(Jt)):(En.expandByPoint(Ys.min),En.expandByPoint(Ys.max))}En.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Jt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(e,c),Jt.add(Xr)),r=Math.max(r,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,d=new le,f=new le,g=new le,v=new P,m=new P;function p(R,b,S){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[R].add(v),o[b].add(v),o[S].add(v),l[R].add(m),l[b].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){let S=y[R],I=S.start,D=S.count;for(let F=I,k=I+D;F<k;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new P,x=new P,T=new P,A=new P;function C(R){T.fromBufferAttribute(r,R),A.copy(T);let b=o[R];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(A,b);let I=x.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,b=y.length;R<b;++R){let S=y[R],I=S.start,D=S.count;for(let F=I,k=I+D;F<k;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new Fe,nr=new hr,go=new _n,Zh=new P,bo=new P,xo=new P,vo=new P,Tl=new P,_o=new P,$h=new P,yo=new P,nt=class extends Rt{constructor(e=new wt,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Tl.fromBufferAttribute(u,e),a?_o.addScaledVector(Tl,h):_o.addScaledVector(Tl.sub(t),h))}t.add(_o)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(go.containsPoint(nr.origin)===!1&&(nr.intersectSphere(go,Zh)===null||nr.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Jh.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,T=_;x<T;x+=3){let A=o.getX(x),C=o.getX(x+1),R=o.getX(x+2);r=Mo(this,p,e,n,c,h,u,A,C,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);r=Mo(this,a,e,n,c,h,u,y,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,T=_;x<T;x+=3){let A=x,C=x+1,R=x+2;r=Mo(this,p,e,n,c,h,u,A,C,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=m,_=m+1,x=m+2;r=Mo(this,a,e,n,c,h,u,y,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Em(i,e,t,n,r,s,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===jn,o),l===null)return null;yo.copy(o),yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function Mo(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,bo),i.getVertexPosition(l,xo),i.getVertexPosition(c,vo);let h=Em(i,e,t,n,bo,xo,vo,$h);if(h){let u=new P;Vi.getBarycoord($h,bo,xo,vo,u),r&&(h.uv=Vi.getInterpolatedAttribute(r,o,l,c,u,new le)),s&&(h.uv1=Vi.getInterpolatedAttribute(s,o,l,c,u,new le)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Vi.getNormal(bo,xo,vo,d.normal),h.face=d,h.barycoord=u}return h}var rs=class i extends wt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function g(v,m,p,y,_,x,T,A,C,R,b){let S=x/C,I=T/R,D=x/2,F=T/2,k=A/2,H=C+1,N=R+1,j=0,B=0,Y=new P;for(let te=0;te<N;te++){let ce=te*I-F;for(let we=0;we<H;we++){let fe=we*S-D;Y[v]=fe*y,Y[m]=ce*_,Y[p]=k,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(we/C),u.push(1-te/R),j+=1}}for(let te=0;te<R;te++)for(let ce=0;ce<C;ce++){let we=d+ce+H*te,fe=d+ce+H*(te+1),Pe=d+(ce+1)+H*(te+1),Ve=d+(ce+1)+H*te;l.push(we,fe,Ve),l.push(fe,Pe,Ve),B+=6}o.addGroup(f,B,b),f+=B,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let r in n)e[r]=n[r]}return e}function Rm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var lf={clone:Sr,merge:ln},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dr=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new P,Qh=new le,ed=new le,It=class extends dr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,ed),t.subVectors(ed,Qh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Yr=1,ko=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(jr,Yr,e,t);r.layers=this.layers,this.add(r);let s=new It(jr,Yr,e,t);s.layers=this.layers,this.add(s);let a=new It(jr,Yr,e,t);a.layers=this.layers,this.add(a);let o=new It(jr,Yr,e,t);o.layers=this.layers,this.add(o);let l=new It(jr,Yr,e,t);l.layers=this.layers,this.add(l);let c=new It(jr,Yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ua=class extends kt{constructor(e=[],t=_r,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vo=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rs(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Li});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===Lt&&(t.minFilter=St),new ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Et=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Cn=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new P,Ti=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var td=new P,nd=new Ze,id=new Ze,Lm=new P,rd=new Fe,So=new P,Al=new _n,sd=new Fe,El=new hr,ha=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ot),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingBox.expandByPoint(So)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingSphere.expandByPoint(So)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(r),e.ray.intersectsSphere(Al)!==!1&&(sd.copy(r).invert(),El.copy(e.ray).applyMatrix4(sd),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,El)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;nd.fromBufferAttribute(r.attributes.skinIndex,e),id.fromBufferAttribute(r.attributes.skinWeight,e),td.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=id.getComponent(s);if(a!==0){let o=nd.getComponent(s);rd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Lm.copy(td).applyMatrix4(rd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},as=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},tn=class extends kt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Wt,h=Wt,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ad=new Fe,Dm=new Fe,da=class i{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Dm;ad.multiplyMatrices(o,t[s]),ad.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new tn(t,e,e,nn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new as),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},si=class extends rt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new Fe,od=new Fe,wo=[],cd=new Ot,Fm=new Fe,Ks=new nt,Js=new _n,pr=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),cd.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Js.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Kr),od.multiplyMatrices(n,Kr),Ks.matrixWorld=od,Ks.raycast(e,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=s,l.object=this,t.push(l)}wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new tn(new Float32Array(r*this.count),r,this.count,xc,Sn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rl=new P,Nm=new P,Um=new tt,ni=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rl.subVectors(n,t).cross(Nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Um.getNormalMatrix(e),r=this.coplanarPoint(Rl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new _n,Om=new le(.5,.5),To=new P,os=class{constructor(e=new ni,t=new ni,n=new ni,r=new ni,s=new ni,a=new ni){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],_=s[13],x=s[14],T=s[15];if(r[0].setComponents(c-a,f-h,p-g,T-y).normalize(),r[1].setComponents(c+a,f+h,p+g,T+y).normalize(),r[2].setComponents(c+o,f+u,p+v,T+_).normalize(),r[3].setComponents(c-o,f-u,p-v,T-_).normalize(),n)r[4].setComponents(l,d,m,x).normalize(),r[5].setComponents(c-l,f-d,p-m,T-x).normalize();else if(r[4].setComponents(c-l,f-d,p-m,T-x).normalize(),t===Xn)r[5].setComponents(c+l,f+d,p+m,T+x).normalize();else if(t===sa)r[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=Om.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(To.x=r.normal.x>0?e.max.x:e.min.x,To.y=r.normal.y>0?e.max.y:e.min.y,To.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cs=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ho=new P,Go=new P,ld=new Fe,Zs=new hr,Ao=new _n,Cl=new P,ud=new P,mr=class extends Rt{constructor(e=new wt,t=new cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ho.fromBufferAttribute(t,r-1),Go.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ho.distanceTo(Go);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Ao.radius+=s,e.ray.intersectsSphere(Ao)===!1)return;ld.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(ld);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=h.getX(v),y=h.getX(v+1),_=Eo(this,e,Zs,l,p,y,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=Eo(this,e,Zs,l,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=Eo(this,e,Zs,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Eo(this,e,Zs,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Eo(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Ho.fromBufferAttribute(o,r),Go.fromBufferAttribute(o,s),t.distanceSqToSegment(Ho,Go,Cl,ud)>n)return;Cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cl);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hd=new P,dd=new P,fa=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)hd.fromBufferAttribute(t,r),dd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+hd.distanceTo(dd);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pa=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ls=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fd=new Fe,Vl=new hr,Ro=new _n,Co=new P,ai=class extends Rt{constructor(e=new wt,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Ro.radius+=s,e.ray.intersectsSphere(Ro)===!1)return;fd.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(fd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);Co.fromBufferAttribute(u,m),pd(Co,m,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Co.fromBufferAttribute(u,g),pd(Co,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function pd(i,e,t,n,r,s,a){let o=Vl.distanceSqToPoint(i);if(o<t){let l=new P;Vl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends kt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Wt,this.minFilter=Wt,this.generateMipmaps=!1,this.needsUpdate=!0}};var ga=class extends kt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ba=class extends kt{constructor(e,t,n=qi,r,s,a,o=Wt,l=Wt,c,h=es,u=1){if(h!==es&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xa=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var va=class i extends wt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function y(){let x=new P,T=new P,A=0,C=(t-e)/n;for(let R=0;R<=s;R++){let b=[],S=R/s,I=S*(t-e)+e;for(let D=0;D<=r;D++){let F=D/r,k=F*l+o,H=Math.sin(k),N=Math.cos(k);T.x=I*H,T.y=-S*n+m,T.z=I*N,u.push(T.x,T.y,T.z),x.set(H,C,N).normalize(),d.push(x.x,x.y,x.z),f.push(F,1-S),b.push(g++)}v.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){let S=v[b][R],I=v[b+1][R],D=v[b+1][R+1],F=v[b][R+1];(e>0||b!==0)&&(h.push(S,I,F),A+=3),(t>0||b!==s-1)&&(h.push(I,D,F),A+=3)}c.addGroup(p,A,0),p+=A}function _(x){let T=g,A=new le,C=new P,R=0,b=x===!0?e:t,S=x===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let I=g;for(let D=0;D<=r;D++){let k=D/r*l+o,H=Math.cos(k),N=Math.sin(k);C.x=b*N,C.y=m*S,C.z=b*H,u.push(C.x,C.y,C.z),d.push(0,S,0),A.x=H*.5+.5,A.y=N*.5*S+.5,f.push(A.x,A.y),g++}for(let D=0;D<r;D++){let F=T+D,k=I+D;x===!0?h.push(k,k+1,F):h.push(k+1,k,F),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],d=n[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new le:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,r=[],s=[],a=[],o=new P,l=new Fe;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(at(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},us=class extends Pn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends us{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gu(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Po=new P,Pl=new gu,Il=new gu,Ll=new gu,hs=class extends Pn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new P){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Po.subVectors(r[0],r[1]).add(r[0]),c=Po);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Po.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Pl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Il.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Ll.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Il.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ll.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Pl.calc(l),Il.calc(l),Ll.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function md(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function zm(i,e){let t=1-i;return t*t*e}function Bm(i,e){return 2*(1-i)*i*e}function km(i,e){return i*i*e}function na(i,e,t,n){return zm(i,e)+Bm(i,t)+km(i,n)}function Vm(i,e){let t=1-i;return t*t*t*e}function Hm(i,e){let t=1-i;return 3*t*t*i*e}function Gm(i,e){return 3*(1-i)*i*i*e}function Wm(i,e){return i*i*i*e}function ia(i,e,t,n,r){return Vm(i,e)+Hm(i,t)+Gm(i,n)+Wm(i,r)}var _a=class extends Pn{constructor(e=new le,t=new le,n=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new le){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,r.x,s.x,a.x,o.x),ia(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Pn{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,r.x,s.x,a.x,o.x),ia(e,r.y,s.y,a.y,o.y),ia(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Pn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Pn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Pn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(na(e,r.x,s.x,a.x),na(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Pn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(na(e,r.x,s.x,a.x),na(e,r.y,s.y,a.y),na(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(md(o,l.x,c.x,h.x,u.x),md(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},jo=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:hs,CubicBezierCurve:_a,CubicBezierCurve3:qo,EllipseCurve:us,LineCurve:ya,LineCurve3:Xo,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:Sa,SplineCurve:wa}),Yo=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new jo[r.type]().fromJSON(r))}return this}},Gi=class extends Yo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ma(this.currentPoint.clone(),new le(e,t),new le(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new _a(this.currentPoint.clone(),new le(e,t),new le(n,r),new le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new us(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ds=class extends Gi{constructor(e){super(e),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Gi().fromJSON(r))}return this}};function qm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=uf(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Jm(i,e,s,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ta(s,a,t,o,l,c,0),a}function uf(i,e,t,n,r){let s;if(r===og(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=gd(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=gd(a/n|0,i[a],i[a+1],s);return s&&fs(s,s.next)&&(Ea(s),s=s.next),s}function gr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fs(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ta(i,e,t,n,r,s,a){if(!i)return;!a&&s&&tg(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?jm(i,n,r,s):Xm(i)){e.push(l.i,i.i,c.i),Ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ym(gr(i),e),Ta(i,e,t,n,r,s,2)):a===2&&Km(i,e,t,n,r,s):Ta(gr(i),e,t,n,r,s,1);break}}}function Xm(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Qs(r,o,s,l,a,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jm(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Nt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),p=Hl(f,g,e,t,n),y=Hl(v,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Qs(o,h,l,u,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&Qs(o,h,l,u,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Qs(o,h,l,u,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&Qs(o,h,l,u,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ym(i,e){let t=i;do{let n=t.prev,r=t.next.next;!fs(n,r)&&df(n,t,t.next,r)&&Aa(n,r)&&Aa(r,n)&&(e.push(n.i,t.i,r.i),Ea(t),Ea(t.next),t=i=r),t=t.next}while(t!==i);return gr(t)}function Km(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rg(a,o)){let l=ff(a,o);a=gr(a,a.next),l=gr(l,l.next),Ta(a,e,t,n,r,s,0),Ta(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Jm(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=uf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(ig(c))}r.sort(Zm);for(let s=0;s<r.length;s++)t=$m(r[s],t);return t}function Zm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function $m(i,e){let t=Qm(i,e);if(!t)return e;let n=ff(t,i);return gr(n,n.next),gr(t,t.next)}function Qm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(fs(i,t))return t;do{if(fs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&hf(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Aa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&eg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function eg(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function tg(i,e,t,n){let r=i;do r.z===0&&(r.z=Hl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ng(r)}function ng(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ig(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hf(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Qs(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&hf(i,e,t,n,r,s,a,o)}function rg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sg(i,e)&&(Aa(i,e)&&Aa(e,i)&&ag(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||fs(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fs(i,e){return i.x===e.x&&i.y===e.y}function df(i,e,t,n){let r=Lo(Nt(i,e,t)),s=Lo(Nt(i,e,n)),a=Lo(Nt(t,n,i)),o=Lo(Nt(t,n,e));return!!(r!==s&&a!==o||r===0&&Io(i,t,e)||s===0&&Io(i,n,e)||a===0&&Io(t,i,n)||o===0&&Io(t,e,n))}function Io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Lo(i){return i>0?1:i<0?-1:0}function sg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&df(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Aa(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function ag(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ff(i,e){let t=Gl(i.i,i.x,i.y),n=Gl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function gd(i,e,t,n){let r=Gl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Wl=class{static triangulate(e,t,n=2){return qm(e,t,n)}},sr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];bd(e),xd(n,e);let a=e.length;t.forEach(bd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,xd(n,t[l]);let o=Wl.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function bd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ra=class i extends wt{constructor(e=new ds([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pt(r,3)),this.setAttribute("uv",new pt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:cg,_,x=!1,T,A,C,R;p&&(_=p.getSpacedPoints(h),x=!0,d=!1,T=p.computeFrenetFrames(h,!1),A=new P,C=new P,R=new P),d||(m=0,f=0,g=0,v=0);let b=o.extractPoints(c),S=b.shape,I=b.holes;if(!sr.isClockWise(S)){S=S.reverse();for(let ne=0,Q=I.length;ne<Q;ne++){let Z=I[ne];sr.isClockWise(Z)&&(I[ne]=Z.reverse())}}function F(ne){let Z=10000000000000001e-36,J=ne[0];for(let me=1;me<=ne.length;me++){let re=me%ne.length,be=ne[re],Ye=be.x-J.x,Xe=be.y-J.y,E=Ye*Ye+Xe*Xe,M=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(J.x),Math.abs(J.y)),V=Z*M*M;if(E<=V){ne.splice(re,1),me--;continue}J=be}}F(S),I.forEach(F);let k=I.length,H=S;for(let ne=0;ne<k;ne++){let Q=I[ne];S=S.concat(Q)}function N(ne,Q,Z){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(Q,Z)}let j=S.length;function B(ne,Q,Z){let J,me,re,be=ne.x-Q.x,Ye=ne.y-Q.y,Xe=Z.x-ne.x,E=Z.y-ne.y,M=be*be+Ye*Ye,V=be*E-Ye*Xe;if(Math.abs(V)>Number.EPSILON){let X=Math.sqrt(M),ee=Math.sqrt(Xe*Xe+E*E),K=Q.x-Ye/X,Ie=Q.y+be/X,ge=Z.x-E/ee,De=Z.y+Xe/ee,Ne=((ge-K)*E-(De-Ie)*Xe)/(be*E-Ye*Xe);J=K+be*Ne-ne.x,me=Ie+Ye*Ne-ne.y;let he=J*J+me*me;if(he<=2)return new le(J,me);re=Math.sqrt(he/2)}else{let X=!1;be>Number.EPSILON?Xe>Number.EPSILON&&(X=!0):be<-Number.EPSILON?Xe<-Number.EPSILON&&(X=!0):Math.sign(Ye)===Math.sign(E)&&(X=!0),X?(J=-Ye,me=be,re=Math.sqrt(M)):(J=be,me=Ye,re=Math.sqrt(M/2))}return new le(J/re,me/re)}let Y=[];for(let ne=0,Q=H.length,Z=Q-1,J=ne+1;ne<Q;ne++,Z++,J++)Z===Q&&(Z=0),J===Q&&(J=0),Y[ne]=B(H[ne],H[Z],H[J]);let te=[],ce,we=Y.concat();for(let ne=0,Q=k;ne<Q;ne++){let Z=I[ne];ce=[];for(let J=0,me=Z.length,re=me-1,be=J+1;J<me;J++,re++,be++)re===me&&(re=0),be===me&&(be=0),ce[J]=B(Z[J],Z[re],Z[be]);te.push(ce),we=we.concat(ce)}let fe;if(m===0)fe=sr.triangulateShape(H,I);else{let ne=[],Q=[];for(let Z=0;Z<m;Z++){let J=Z/m,me=f*Math.cos(J*Math.PI/2),re=g*Math.sin(J*Math.PI/2)+v;for(let be=0,Ye=H.length;be<Ye;be++){let Xe=N(H[be],Y[be],re);Me(Xe.x,Xe.y,-me),J===0&&ne.push(Xe)}for(let be=0,Ye=k;be<Ye;be++){let Xe=I[be];ce=te[be];let E=[];for(let M=0,V=Xe.length;M<V;M++){let X=N(Xe[M],ce[M],re);Me(X.x,X.y,-me),J===0&&E.push(X)}J===0&&Q.push(E)}}fe=sr.triangulateShape(ne,Q)}let Pe=fe.length,Ve=g+v;for(let ne=0;ne<j;ne++){let Q=d?N(S[ne],we[ne],Ve):S[ne];x?(C.copy(T.normals[0]).multiplyScalar(Q.x),A.copy(T.binormals[0]).multiplyScalar(Q.y),R.copy(_[0]).add(C).add(A),Me(R.x,R.y,R.z)):Me(Q.x,Q.y,0)}for(let ne=1;ne<=h;ne++)for(let Q=0;Q<j;Q++){let Z=d?N(S[Q],we[Q],Ve):S[Q];x?(C.copy(T.normals[ne]).multiplyScalar(Z.x),A.copy(T.binormals[ne]).multiplyScalar(Z.y),R.copy(_[ne]).add(C).add(A),Me(R.x,R.y,R.z)):Me(Z.x,Z.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let Q=ne/m,Z=f*Math.cos(Q*Math.PI/2),J=g*Math.sin(Q*Math.PI/2)+v;for(let me=0,re=H.length;me<re;me++){let be=N(H[me],Y[me],J);Me(be.x,be.y,u+Z)}for(let me=0,re=I.length;me<re;me++){let be=I[me];ce=te[me];for(let Ye=0,Xe=be.length;Ye<Xe;Ye++){let E=N(be[Ye],ce[Ye],J);x?Me(E.x,E.y+_[h-1].y,_[h-1].x+Z):Me(E.x,E.y,u+Z)}}}q(),$();function q(){let ne=r.length/3;if(d){let Q=0,Z=j*Q;for(let J=0;J<Pe;J++){let me=fe[J];Te(me[2]+Z,me[1]+Z,me[0]+Z)}Q=h+m*2,Z=j*Q;for(let J=0;J<Pe;J++){let me=fe[J];Te(me[0]+Z,me[1]+Z,me[2]+Z)}}else{for(let Q=0;Q<Pe;Q++){let Z=fe[Q];Te(Z[2],Z[1],Z[0])}for(let Q=0;Q<Pe;Q++){let Z=fe[Q];Te(Z[0]+j*h,Z[1]+j*h,Z[2]+j*h)}}n.addGroup(ne,r.length/3-ne,0)}function $(){let ne=r.length/3,Q=0;oe(H,Q),Q+=H.length;for(let Z=0,J=I.length;Z<J;Z++){let me=I[Z];oe(me,Q),Q+=me.length}n.addGroup(ne,r.length/3-ne,1)}function oe(ne,Q){let Z=ne.length;for(;--Z>=0;){let J=Z,me=Z-1;me<0&&(me=ne.length-1);for(let re=0,be=h+m*2;re<be;re++){let Ye=j*re,Xe=j*(re+1),E=Q+J+Ye,M=Q+me+Ye,V=Q+me+Xe,X=Q+J+Xe;qe(E,M,V,X)}}}function Me(ne,Q,Z){l.push(ne),l.push(Q),l.push(Z)}function Te(ne,Q,Z){et(ne),et(Q),et(Z);let J=r.length/3,me=y.generateTopUV(n,r,J-3,J-2,J-1);L(me[0]),L(me[1]),L(me[2])}function qe(ne,Q,Z,J){et(ne),et(Q),et(J),et(Q),et(Z),et(J);let me=r.length/3,re=y.generateSideWallUV(n,r,me-6,me-3,me-2,me-1);L(re[0]),L(re[1]),L(re[3]),L(re[1]),L(re[2]),L(re[3])}function et(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function L(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new jo[r.type]().fromJSON(r)),new i(n,e.options)}},cg={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new le(s,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-g),new le(v,1-p)]:[new le(o,1-l),new le(h,1-u),new le(f,1-g),new le(m,1-p)]}};function lg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var In=class i extends wt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let _=0;_<c;_++){let x=_*u-s;g.push(x,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let _=y+c*p,x=y+c*(p+1),T=y+1+c*(p+1),A=y+1+c*p;f.push(_,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ca=class i extends wt{constructor(e=new Sa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new le,h=new P,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function v(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),y(),p()}function m(_){h=e.getPointAt(_/t,h);let x=a.normals[_],T=a.binormals[_];for(let A=0;A<=r;A++){let C=A/r*Math.PI*2,R=Math.sin(C),b=-Math.cos(C);l.x=b*x.x+R*T.x,l.y=b*x.y+R*T.y,l.z=b*x.z+R*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=r;x++){let T=(r+1)*(_-1)+(x-1),A=(r+1)*_+(x-1),C=(r+1)*_+x,R=(r+1)*(_-1)+x;g.push(T,A,R),g.push(A,C,R)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=r;x++)c.x=_/t,c.y=x/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var br=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ut=class extends br{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ko=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hg(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function vd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function pf(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Ai=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends Ai{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:s=e,o=2*t-n;break;case Bl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:a=e,l=2*n-t;break;case Bl:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let T=0;T!==o;++T)s[T]=p*a[h+T]+y*a[c+T]+_*a[l+T]+x*a[u+T];return s}},$o=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Qo=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&ug(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=lr;var Ei=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=cr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName="color";var oi=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};oi.prototype.ValueTypeName="number";var ec=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ct.slerpFlat(s,0,a,c-o,a,c,l);return s}},ci=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=cr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};li.prototype.ValueTypeName="vector";var Ia=class{constructor(e="",t=-1,n=[],r=Yd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(fg(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Mn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=hg(l);l=vd(l,1,h),c=vd(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new oi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,v){if(f.length!==0){let m=[],p=[];pf(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let _=d[g];m.push(_.time),p.push(_.morphTarget===v?1:0)}r.push(new oi(".morphTargetInfluence["+v+"]",m,p))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(li,f+".position",d,"pos",r),n(ci,f+".quaternion",d,"rot",r),n(li,f+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function dg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return li;case"color":return Pa;case"quaternion":return ci;case"bool":case"boolean":return Ei;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function fg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dg(i.type);if(i.times===void 0){let t=[],n=[];pf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tc=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mf=new tc,ui=class{constructor(e){this.manager=e!==void 0?e:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},ql=class extends Error{constructor(e,t){super(e),this.response=t}},ps=class extends ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ri.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:r});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Mi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:x})=>{if(_)p.close();else{v+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let A=0,C=h.length;A<C;A++){let R=h[A];R.onProgress&&R.onProgress(T)}p.enqueue(x),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new ql(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ri.add(`file:${e}`,c);let h=Mi[e];delete Mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jr=new WeakMap,nc=class extends ui{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ri.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Jr.get(a);u===void 0&&(u=[],Jr.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=ts("img");function l(){h(),t&&t(this);let u=Jr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Jr.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),ri.remove(`image:${e}`);let d=Jr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Jr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Yn=class extends ui{constructor(e){super(e)}load(e,t,n,r){let s=new kt,a=new nc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},xr=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ci=class extends xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dl=new Fe,_d=new P,yd=new P,La=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yd),t.updateMatrixWorld(),Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xl=class extends La{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Da=class extends xr{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Xl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Md=new Fe,$s=new P,Fl=new P,jl=class extends La{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),n.position.copy($s),Fl.copy(n.position),Fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fl),n.updateMatrixWorld(),r.makeTranslation(-$s.x,-$s.y,-$s.z),Md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md,n.coordinateSystem,n.reversedDepth)}},Fa=class extends xr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pi=class extends dr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends La{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xt=class extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ii=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Na=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Nl=new WeakMap,Ua=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ri.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(Nl.has(a)===!0)r&&r(Nl.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ri.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Nl.set(l,c),ri.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ic=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bu="\\[\\]\\.:\\/",pg=new RegExp("["+bu+"]","g"),xu="[^"+bu+"]",mg="[^"+bu.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",xu),bg=/(WCOD+)?/.source.replace("WCOD",mg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),_g=new RegExp("^"+gg+bg+xg+vg+"$"),yg=["material","materials","bones","map"],Kl=class{constructor(e,t,n){let r=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);yg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Kl;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var Oa=class extends fr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function vu(i,e,t,n){let r=Mg(n);switch(t){case au:return i*e;case xc:return i*e/r.components*r.byteLength;case vc:return i*e/r.components*r.byteLength;case cu:return i*e*2/r.components*r.byteLength;case _c:return i*e*2/r.components*r.byteLength;case ou:return i*e*3/r.components*r.byteLength;case nn:return i*e*4/r.components*r.byteLength;case yc:return i*e*4/r.components*r.byteLength;case Ba:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Tc:return Math.max(i,16)*Math.max(e,8)/4;case Mc:case wc:return Math.max(i,8)*Math.max(e,8)/2;case Ac:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Wc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mg(i){switch(i){case Kn:case nu:return{byteLength:1,components:1};case _s:case iu:case ys:return{byteLength:2,components:1};case gc:case bc:return{byteLength:2,components:4};case qi:case mc:case Sn:return{byteLength:4,components:1};case ru:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yg=`#define PI 3.141592653589793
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
} // validated`,Kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lb=`float getShadowMask() {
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
}`,ub=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hb=`#ifdef USE_SKINNING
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
#endif`,db=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fb=`#ifdef USE_SKINNING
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
#endif`,pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,vb=`#ifdef USE_TRANSMISSION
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tb=`uniform sampler2D t2D;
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`#include <common>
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
}`,Ib=`#if DEPTH_PACKING == 3200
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
}`,Lb=`#define DISTANCE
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
}`,Db=`#define DISTANCE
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`uniform float scale;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,zb=`#include <common>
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
}`,Bb=`uniform vec3 diffuse;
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
}`,kb=`#define LAMBERT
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
}`,Vb=`#define LAMBERT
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
}`,Hb=`#define MATCAP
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
}`,Gb=`#define MATCAP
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
}`,Wb=`#define NORMAL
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
}`,qb=`#define NORMAL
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
}`,Xb=`#define PHONG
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
}`,jb=`#define PHONG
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
}`,Yb=`#define STANDARD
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
}`,Kb=`#define STANDARD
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
}`,Jb=`#define TOON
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
}`,Zb=`#define TOON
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
}`,$b=`uniform float size;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Eg,alphamap_pars_fragment:Rg,alphatest_fragment:Cg,alphatest_pars_fragment:Pg,aomap_fragment:Ig,aomap_pars_fragment:Lg,batching_pars_vertex:Dg,batching_vertex:Fg,begin_vertex:Ng,beginnormal_vertex:Ug,bsdfs:Og,iridescence_fragment:zg,bumpmap_pars_fragment:Bg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:Gg,color_fragment:Wg,color_pars_fragment:qg,color_pars_vertex:Xg,color_vertex:jg,common:Yg,cube_uv_reflection_fragment:Kg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Zg,displacementmap_vertex:$g,emissivemap_fragment:Qg,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:r0,envmap_pars_fragment:s0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:b0,envmap_vertex:o0,fog_vertex:c0,fog_pars_vertex:l0,fog_fragment:u0,fog_pars_fragment:h0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:x0,lights_toon_pars_fragment:v0,lights_phong_fragment:_0,lights_phong_pars_fragment:y0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:A0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:I0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:F0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:U0,morphinstance_vertex:O0,morphcolor_vertex:z0,morphnormal_vertex:B0,morphtarget_pars_vertex:k0,morphtarget_vertex:V0,normal_fragment_begin:H0,normal_fragment_maps:G0,normal_pars_fragment:W0,normal_pars_vertex:q0,normal_vertex:X0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:Z0,opaque_fragment:$0,packing:Q0,premultiplied_alpha_fragment:eb,project_vertex:tb,dithering_fragment:nb,dithering_pars_fragment:ib,roughnessmap_fragment:rb,roughnessmap_pars_fragment:sb,shadowmap_pars_fragment:ab,shadowmap_pars_vertex:ob,shadowmap_vertex:cb,shadowmask_pars_fragment:lb,skinbase_vertex:ub,skinning_pars_vertex:hb,skinning_vertex:db,skinnormal_vertex:fb,specularmap_fragment:pb,specularmap_pars_fragment:mb,tonemapping_fragment:gb,tonemapping_pars_fragment:bb,transmission_fragment:xb,transmission_pars_fragment:vb,uv_pars_fragment:_b,uv_pars_vertex:yb,uv_vertex:Mb,worldpos_vertex:Sb,background_vert:wb,background_frag:Tb,backgroundCube_vert:Ab,backgroundCube_frag:Eb,cube_vert:Rb,cube_frag:Cb,depth_vert:Pb,depth_frag:Ib,distanceRGBA_vert:Lb,distanceRGBA_frag:Db,equirect_vert:Fb,equirect_frag:Nb,linedashed_vert:Ub,linedashed_frag:Ob,meshbasic_vert:zb,meshbasic_frag:Bb,meshlambert_vert:kb,meshlambert_frag:Vb,meshmatcap_vert:Hb,meshmatcap_frag:Gb,meshnormal_vert:Wb,meshnormal_frag:qb,meshphong_vert:Xb,meshphong_frag:jb,meshphysical_vert:Yb,meshphysical_frag:Kb,meshtoon_vert:Jb,meshtoon_frag:Zb,points_vert:$b,points_frag:Qb,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},Ce={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},di={basic:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:ln([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:ln([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:ln([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:ln([Ce.points,Ce.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:ln([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:ln([Ce.common,Ce.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:ln([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:ln([Ce.sprite,Ce.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:ln([Ce.common,Ce.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:ln([Ce.lights,Ce.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};di.physical={uniforms:ln([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Jc={r:0,b:0,g:0},wr=new qt,rx=new Fe;function sx(i,e,t,n,r,s,a){let o=new Ge(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1,T=g(_);T===null?p(o,l):T&&T.isColor&&(p(T,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===za)?(h===void 0&&(h=new nt(new rs(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Sr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),wr.copy(x.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(wr)),h.material.toneMapped=dt.getTransfer(T.colorSpace)!==_t,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new nt(new In(2,2),new yt({name:"BackgroundMaterial",uniforms:Sr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=dt.getTransfer(T.colorSpace)!==_t,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(Jc,mu(i)),n.buffers.color.setClear(Jc.r,Jc.g,Jc.b,x,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m,dispose:y}}function ax(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(S,I,D,F,k){let H=!1,N=u(F,D,I);s!==N&&(s=N,c(s.object)),H=f(S,F,D,k),H&&g(S,F,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,x(S,I,D,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,D){let F=D.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let H=k[I.id];H===void 0&&(H={},k[I.id]=H);let N=H[F];return N===void 0&&(N=d(l()),H[F]=N),N}function d(S){let I=[],D=[],F=[];for(let k=0;k<t;k++)I[k]=0,D[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:F,object:S,attributes:{},index:null}}function f(S,I,D,F){let k=s.attributes,H=I.attributes,N=0,j=D.getAttributes();for(let B in j)if(j[B].location>=0){let te=k[B],ce=H[B];if(ce===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),te===void 0||te.attribute!==ce||ce&&te.data!==ce.data)return!0;N++}return s.attributesNum!==N||s.index!==F}function g(S,I,D,F){let k={},H=I.attributes,N=0,j=D.getAttributes();for(let B in j)if(j[B].location>=0){let te=H[B];te===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));let ce={};ce.attribute=te,te&&te.data&&(ce.data=te.data),k[B]=ce,N++}s.attributes=k,s.attributesNum=N,s.index=F}function v(){let S=s.newAttributes;for(let I=0,D=S.length;I<D;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let D=s.newAttributes,F=s.enabledAttributes,k=s.attributeDivisors;D[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),k[S]!==I&&(i.vertexAttribDivisor(S,I),k[S]=I)}function y(){let S=s.newAttributes,I=s.enabledAttributes;for(let D=0,F=I.length;D<F;D++)I[D]!==S[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function _(S,I,D,F,k,H,N){N===!0?i.vertexAttribIPointer(S,I,D,k,H):i.vertexAttribPointer(S,I,D,F,k,H)}function x(S,I,D,F){v();let k=F.attributes,H=D.getAttributes(),N=I.defaultAttributeValues;for(let j in H){let B=H[j];if(B.location>=0){let Y=k[j];if(Y===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){let te=Y.normalized,ce=Y.itemSize,we=e.get(Y);if(we===void 0)continue;let fe=we.buffer,Pe=we.type,Ve=we.bytesPerElement,q=Pe===i.INT||Pe===i.UNSIGNED_INT||Y.gpuType===mc;if(Y.isInterleavedBufferAttribute){let $=Y.data,oe=$.stride,Me=Y.offset;if($.isInstancedInterleavedBuffer){for(let Te=0;Te<B.locationSize;Te++)p(B.location+Te,$.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Te=0;Te<B.locationSize;Te++)m(B.location+Te);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Te=0;Te<B.locationSize;Te++)_(B.location+Te,ce/B.locationSize,Pe,te,oe*Ve,(Me+ce/B.locationSize*Te)*Ve,q)}else{if(Y.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)p(B.location+$,Y.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let $=0;$<B.locationSize;$++)m(B.location+$);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let $=0;$<B.locationSize;$++)_(B.location+$,ce/B.locationSize,Pe,te,ce*Ve,ce/B.locationSize*$*Ve,q)}}else if(N!==void 0){let te=N[j];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(B.location,te);break;case 3:i.vertexAttrib3fv(B.location,te);break;case 4:i.vertexAttrib4fv(B.location,te);break;default:i.vertexAttrib1fv(B.location,te)}}}}y()}function T(){R();for(let S in n){let I=n[S];for(let D in I){let F=I[D];for(let k in F)h(F[k].object),delete F[k];delete I[D]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let D in I){let F=I[D];for(let k in F)h(F[k].object),delete F[k];delete I[D]}delete n[S.id]}function C(S){for(let I in n){let D=n[I];if(D[S.id]===void 0)continue;let F=D[S.id];for(let k in F)h(F[k].object),delete F[k];delete D[S.id]}}function R(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function ox(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function cx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let R=C===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Kn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Sn&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function lx(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ni,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,_=y*4,x=p.clippingState||null;l.value=x,x=h(g,d,_,f);for(let T=0;T!==_;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ux(i){let e=new WeakMap;function t(a,o){return o===xs?a.mapping=_r:o===fc&&(a.mapping=yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===xs||o===fc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Vo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var As=4,gf=[.125,.215,.35,.446,.526,.582],Er=20,_u=new Pi,bf=new Ge,yu=null,Mu=0,Su=0,wu=!1,Ar=(1+Math.sqrt(5))/2,Ts=1/Ar,xf=[new P(-Ar,Ts,0),new P(Ar,Ts,0),new P(-Ts,0,Ar),new P(Ts,0,Ar),new P(0,Ar,-Ts),new P(0,Ar,Ts),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],hx=new P,Rs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=hx}=s;yu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),Su=this._renderer.getActiveMipmapLevel(),wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yu,Mu,Su),this._renderer.xr.enabled=wu,e.scissorTest=!1,Zc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),Su=this._renderer.getActiveMipmapLevel(),wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:ys,format:nn,colorSpace:en,depthBuffer:!1},r=vf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dx(s)),this._blurMaterial=fx(s,e,t)}return r}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,_u)}_sceneToCubeUV(e,t,n,r,s){let l=new It(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(bf),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new Rn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new nt(new rs,v),p=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(bf),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let T=this._cubeSize;Zc(r,x*T,_>2?T:0,T,T),u.setRenderTarget(r),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===_r||e.mapping===yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Zc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,_u)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=xf[(r-s-1)%xf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Er-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Er;m>Er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let p=[],y=0;for(let C=0;C<Er;++C){let R=C/v,b=Math.exp(-R*R/2);p.push(b),C===0?y+=b:C<m&&(y+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let x=this._sizeLods[r],T=3*x*(r>_-As?r-_+As:0),A=4*(this._cubeSize-x);Zc(t,T,A,3*x,2*x),l.setRenderTarget(t),l.render(u,_u)}};function dx(i){let e=[],t=[],n=[],r=i,s=i-As+1+gf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-As?l=gf[a-i+As-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,R=A>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];y.set(b,v*g*A),_.set(d,m*g*A);let S=[A,A,A,A,A,A];x.set(S,p*g*A)}let T=new wt;T.setAttribute("position",new rt(y,v)),T.setAttribute("uv",new rt(_,m)),T.setAttribute("faceIndex",new rt(x,p)),e.push(T),r>As&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vf(i,e,t){let n=new vn(i,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function fx(i,e,t){let n=new Float32Array(Er),r=new P(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function _f(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function yf(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function px(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===xs||l===fc,h=l===_r||l===yr;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Rs(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Rs(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ns("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function gx(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let _=0,x=y.length;_<x;_+=3){let T=y[_+0],A=y[_+1],C=y[_+2];d.push(T,A,A,C,C,T)}}else if(g!==void 0){let y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let T=_+0,A=_+1,C=_+2;d.push(T,A,A,C,C,T)}}else return;let m=new(pu(d)?la:ca)(d,1);m.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bx(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function vx(i,e,t){let n=new WeakMap,r=new Ze;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*T*4*u),C=new aa(A,x,T,u);C.type=Sn,C.needsUpdate=!0;let R=_*4;for(let S=0;S<u;S++){let I=m[S],D=p[S],F=y[S],k=x*T*4*S;for(let H=0;H<I.count;H++){let N=H*R;f===!0&&(r.fromBufferAttribute(I,H),A[k+N+0]=r.x,A[k+N+1]=r.y,A[k+N+2]=r.z,A[k+N+3]=0),g===!0&&(r.fromBufferAttribute(D,H),A[k+N+4]=r.x,A[k+N+5]=r.y,A[k+N+6]=r.z,A[k+N+7]=0),v===!0&&(r.fromBufferAttribute(F,H),A[k+N+8]=r.x,A[k+N+9]=r.y,A[k+N+10]=r.z,A[k+N+11]=F.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new le(x,T)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function _x(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var kf=new kt,Mf=new ba(1,1),Vf=new aa,Hf=new Bo,Gf=new ua,Sf=[],wf=[],Tf=new Float32Array(16),Af=new Float32Array(9),Ef=new Float32Array(4);function Cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Sf[r];if(s===void 0&&(s=new Float32Array(r),Sf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=wf[e];t===void 0&&(t=new Int32Array(e),wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),Yt(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),Yt(t,n)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),Yt(t,n)}}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Ux(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Mf.compareFunction=hu,s=Mf):s=kf,t.setTexture2D(e||s,r)}function Ox(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Hf,r)}function zx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Gf,r)}function Bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Vf,r)}function kx(i){switch(i){case 5126:return yx;case 35664:return Mx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Fx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Bx}}function Vx(i,e){i.uniform1fv(this.addr,e)}function Hx(i,e){let t=Cs(e,this.size,2);i.uniform2fv(this.addr,t)}function Gx(i,e){let t=Cs(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){let t=Cs(e,this.size,4);i.uniform4fv(this.addr,t)}function qx(i,e){let t=Cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xx(i,e){let t=Cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jx(i,e){let t=Cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yx(i,e){i.uniform1iv(this.addr,e)}function Kx(i,e){i.uniform2iv(this.addr,e)}function Jx(i,e){i.uniform3iv(this.addr,e)}function Zx(i,e){i.uniform4iv(this.addr,e)}function $x(i,e){i.uniform1uiv(this.addr,e)}function Qx(i,e){i.uniform2uiv(this.addr,e)}function ev(i,e){i.uniform3uiv(this.addr,e)}function tv(i,e){i.uniform4uiv(this.addr,e)}function nv(i,e,t){let n=this.cache,r=e.length,s=el(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||kf,s[a])}function iv(i,e,t){let n=this.cache,r=e.length,s=el(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Hf,s[a])}function rv(i,e,t){let n=this.cache,r=e.length,s=el(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Gf,s[a])}function sv(i,e,t){let n=this.cache,r=e.length,s=el(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Vf,s[a])}function av(i){switch(i){case 5126:return Vx;case 35664:return Hx;case 35665:return Gx;case 35666:return Wx;case 35674:return qx;case 35675:return Xx;case 35676:return jx;case 5124:case 35670:return Yx;case 35667:case 35671:return Kx;case 35668:case 35672:return Jx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Qx;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return sv}}var Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=av(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function Rf(i,e){i.seq.push(e),i.map[e.id]=e}function ov(i,e,t){let n=i.name,r=n.length;for(Tu.lastIndex=0;;){let s=Tu.exec(n),a=Tu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Rf(t,c===void 0?new Au(o,i,e):new Eu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ru(o),Rf(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ov(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Cf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cv=37297,lv=0;function uv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pf=new tt;function hv(i){dt._getMatrix(Pf,dt.workingColorSpace,i);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function If(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+uv(i.getShaderSource(e),o)}else return s}function dv(i,e){let t=hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fv(i,e){let t;switch(e){case Vd:t="Linear";break;case Hd:t="Reinhard";break;case Gd:t="Cineon";break;case dc:t="ACESFilmic";break;case qd:t="AgX";break;case Xd:t="Neutral";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $c=new P;function pv(){dt.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function gv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wa(i){return i!==""}function Lf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(i){return i.replace(xv,_v)}var vv=new Map;function _v(i,e){let t=st[e];if(t===void 0){let n=vv.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cu(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(yv,Mv)}function Mv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Nf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function wv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case yr:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yr:e="ENVMAP_MODE_REFRACTION";break}return e}function Av(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eu:e="ENVMAP_BLENDING_MULTIPLY";break;case Bd:e="ENVMAP_BLENDING_MIX";break;case kd:e="ENVMAP_BLENDING_ADD";break}return e}function Ev(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rv(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sv(t),c=wv(t),h=Tv(t),u=Av(t),d=Ev(t),f=mv(t),g=gv(s),v=r.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wa).join(`
`),p.length>0&&(p+=`
`)):(m=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),p=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?st.tonemapping_pars_fragment:"",t.toneMapping!==Di?fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,dv("linearToOutputTexel",t.outputColorSpace),pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Cu(a),a=Lf(a,t),a=Df(a,t),o=Cu(o),o=Lf(o,t),o=Df(o,t),a=Ff(a),o=Ff(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+a,x=y+p+o,T=Cf(r,r.VERTEX_SHADER,_),A=Cf(r,r.FRAGMENT_SHADER,x);r.attachShader(v,T),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(I){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(T)||"",k=r.getShaderInfoLog(A)||"",H=D.trim(),N=F.trim(),j=k.trim(),B=!0,Y=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,T,A);else{let te=If(r,T,"vertex"),ce=If(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+te+`
`+ce)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||j==="")&&(Y=!1);Y&&(I.diagnostics={runnable:B,programLog:H,vertexShader:{log:N,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(T),r.deleteShader(A),R=new Es(r,v),b=bv(r,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,cv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var Cv=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}};function Pv(i,e,t,n,r,s,a){let o=new oa,l=new Pu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,I,D,F){let k=D.fog,H=F.geometry,N=b.isMeshStandardMaterial?D.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),B=j&&j.mapping===za?j.image.height:null,Y=g[b.type];b.precision!==null&&(f=r.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let te=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=te!==void 0?te.length:0,we=0;H.morphAttributes.position!==void 0&&(we=1),H.morphAttributes.normal!==void 0&&(we=2),H.morphAttributes.color!==void 0&&(we=3);let fe,Pe,Ve,q;if(Y){let mt=di[Y];fe=mt.vertexShader,Pe=mt.fragmentShader}else fe=b.vertexShader,Pe=b.fragmentShader,l.update(b),Ve=l.getVertexShaderID(b),q=l.getFragmentShaderID(b);let $=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Me=F.isInstancedMesh===!0,Te=F.isBatchedMesh===!0,qe=!!b.map,et=!!b.matcap,L=!!j,ne=!!b.aoMap,Q=!!b.lightMap,Z=!!b.bumpMap,J=!!b.normalMap,me=!!b.displacementMap,re=!!b.emissiveMap,be=!!b.metalnessMap,Ye=!!b.roughnessMap,Xe=b.anisotropy>0,E=b.clearcoat>0,M=b.dispersion>0,V=b.iridescence>0,X=b.sheen>0,ee=b.transmission>0,K=Xe&&!!b.anisotropyMap,Ie=E&&!!b.clearcoatMap,ge=E&&!!b.clearcoatNormalMap,De=E&&!!b.clearcoatRoughnessMap,Ne=V&&!!b.iridescenceMap,he=V&&!!b.iridescenceThicknessMap,Ae=X&&!!b.sheenColorMap,je=X&&!!b.sheenRoughnessMap,He=!!b.specularMap,Ee=!!b.specularColorMap,$e=!!b.specularIntensityMap,z=ee&&!!b.transmissionMap,pe=ee&&!!b.thicknessMap,_e=!!b.gradientMap,Le=!!b.alphaMap,de=b.alphaTest>0,ie=!!b.alphaHash,Ue=!!b.extensions,Ke=Di;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let Mt={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:fe,fragmentShader:Pe,defines:b.defines,customVertexShaderID:Ve,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Te,batchingColor:Te&&F._colorsTexture!==null,instancing:Me,instancingColor:Me&&F.instanceColor!==null,instancingMorph:Me&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:en,alphaToCoverage:!!b.alphaToCoverage,map:qe,matcap:et,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:B,aoMap:ne,lightMap:Q,bumpMap:Z,normalMap:J,displacementMap:d&&me,emissiveMap:re,normalMapObjectSpace:J&&b.normalMapType===Zd,normalMapTangentSpace:J&&b.normalMapType===uu,metalnessMap:be,roughnessMap:Ye,anisotropy:Xe,anisotropyMap:K,clearcoat:E,clearcoatMap:Ie,clearcoatNormalMap:ge,clearcoatRoughnessMap:De,dispersion:M,iridescence:V,iridescenceMap:Ne,iridescenceThicknessMap:he,sheen:X,sheenColorMap:Ae,sheenRoughnessMap:je,specularMap:He,specularColorMap:Ee,specularIntensityMap:$e,transmission:ee,transmissionMap:z,thicknessMap:pe,gradientMap:_e,opaque:b.transparent===!1&&b.blending===ar&&b.alphaToCoverage===!1,alphaMap:Le,alphaTest:de,alphaHash:ie,combine:b.combine,mapUv:qe&&v(b.map.channel),aoMapUv:ne&&v(b.aoMap.channel),lightMapUv:Q&&v(b.lightMap.channel),bumpMapUv:Z&&v(b.bumpMap.channel),normalMapUv:J&&v(b.normalMap.channel),displacementMapUv:me&&v(b.displacementMap.channel),emissiveMapUv:re&&v(b.emissiveMap.channel),metalnessMapUv:be&&v(b.metalnessMap.channel),roughnessMapUv:Ye&&v(b.roughnessMap.channel),anisotropyMapUv:K&&v(b.anisotropyMap.channel),clearcoatMapUv:Ie&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:je&&v(b.sheenRoughnessMap.channel),specularMapUv:He&&v(b.specularMap.channel),specularColorMapUv:Ee&&v(b.specularColorMap.channel),specularIntensityMapUv:$e&&v(b.specularIntensityMap.channel),transmissionMapUv:z&&v(b.transmissionMap.channel),thicknessMapUv:pe&&v(b.thicknessMap.channel),alphaMapUv:Le&&v(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(J||Xe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(qe||Le),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:we,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:qe&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:re&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vt,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ue&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&b.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(S,b),_(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){let S=g[b.type],I;if(S){let D=di[S];I=lf.clone(D.uniforms)}else I=b.uniforms;return I}function T(b,S){let I;for(let D=0,F=h.length;D<F;D++){let k=h[D];if(k.cacheKey===S){I=k,++I.usedTimes;break}}return I===void 0&&(I=new Rv(i,S,b,s),h.push(I)),I}function A(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function Iv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Of(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Lv),n.length>1&&n.sort(d||Uf),r.length>1&&r.sort(d||Uf)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function Dv(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Of,i.set(n,[a])):r>=s.length?(a=new Of,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ge};break;case"SpotLight":t={position:new P,direction:new P,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Uv=0;function Ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zv(i){let e=new Fv,t=Nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let r=new P,s=new Fe,a=new Fe;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,_=0,x=0,T=0,A=0,C=0;c.sort(Ov);for(let b=0,S=c.length;b<S;b++){let I=c[b],D=I.color,F=I.intensity,k=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],F);C++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,B=t.get(I);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=N,f++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(D).multiplyScalar(F),N.distance=k,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[v]=N;let j=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,j.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=j.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=H,x++}v++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(D).multiplyScalar(F),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=N,m++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let j=I.shadow,B=t.get(I);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=N,g++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(F),N.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=C,n.version=Uv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(_.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function zf(i){let e=new zv(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Bv(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new zf(i),e.set(r,[o])):s>=a.length?(o=new zf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`;function Hv(i,e,t){let n=new os,r=new le,s=new le,a=new Ze,o=new Ko({depthPacking:Jd}),l=new Jo,c={},h=t.maxTextureSize,u={[jn]:pn,[pn]:jn,[Vt]:Vt},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:kv,fragmentShader:Vv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let p=this.type;this.render=function(A,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Li),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==hi&&this.type===hi,k=p===hi&&this.type!==hi;for(let H=0,N=A.length;H<N;H++){let j=A[H],B=j.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let Y=B.getFrameExtents();if(r.multiply(Y),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Y.x),r.x=s.x*Y.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Y.y),r.y=s.y*Y.y,B.mapSize.y=s.y)),B.map===null||F===!0||k===!0){let ce=this.type!==hi?{minFilter:Wt,magFilter:Wt}:{};B.map!==null&&B.map.dispose(),B.map=new vn(r.x,r.y,ce),B.map.texture.name=j.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let te=B.getViewportCount();for(let ce=0;ce<te;ce++){let we=B.getViewport(ce);a.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),D.viewport(a),B.updateMatrices(j,ce),n=B.getFrustum(),x(C,R,B.camera,j,this.type)}B.isPointLightShadow!==!0&&this.type===hi&&y(B,R),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,I)};function y(A,C){let R=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,R,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,R,f,v,null)}function _(A,C,R,b){let S=null,I=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)S=I;else if(S=R.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=S.uuid,F=C.uuid,k=c[D];k===void 0&&(k={},c[D]=k);let H=k[F];H===void 0&&(H=S.clone(),k[F]=H,C.addEventListener("dispose",T)),S=H}if(S.visible=C.visible,S.wireframe=C.wireframe,b===hi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=R}return S}function x(A,C,R,b,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===hi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let F=e.update(A),k=A.material;if(Array.isArray(k)){let H=F.groups;for(let N=0,j=H.length;N<j;N++){let B=H[N],Y=k[B.materialIndex];if(Y&&Y.visible){let te=_(A,Y,b,S);A.onBeforeShadow(i,A,C,R,F,te,B),i.renderBufferDirect(R,null,F,te,A,B),A.onAfterShadow(i,A,C,R,F,te,B)}}}else if(k.visible){let H=_(A,k,b,S);A.onBeforeShadow(i,A,C,R,F,H,null),i.renderBufferDirect(R,null,F,H,A,null),A.onAfterShadow(i,A,C,R,F,H,null)}}let D=A.children;for(let F=0,k=D.length;F<k;F++)x(D[F],C,R,b,S)}function T(A){A.target.removeEventListener("dispose",T);for(let R in c){let b=c[R],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var Gv={[sc]:ac,[oc]:uc,[cc]:hc,[or]:lc,[ac]:sc,[uc]:oc,[hc]:cc,[lc]:or};function Wv(i,e){function t(){let z=!1,pe=new Ze,_e=null,Le=new Ze(0,0,0,0);return{setMask:function(de){_e!==de&&!z&&(i.colorMask(de,de,de,de),_e=de)},setLocked:function(de){z=de},setClear:function(de,ie,Ue,Ke,Mt){Mt===!0&&(de*=Ke,ie*=Ke,Ue*=Ke),pe.set(de,ie,Ue,Ke),Le.equals(pe)===!1&&(i.clearColor(de,ie,Ue,Ke),Le.copy(pe))},reset:function(){z=!1,_e=null,Le.set(-1,0,0,0)}}}function n(){let z=!1,pe=!1,_e=null,Le=null,de=null;return{setReversed:function(ie){if(pe!==ie){let Ue=e.get("EXT_clip_control");ie?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),pe=ie;let Ke=de;de=null,this.setClear(Ke)}},getReversed:function(){return pe},setTest:function(ie){ie?$(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ie){_e!==ie&&!z&&(i.depthMask(ie),_e=ie)},setFunc:function(ie){if(pe&&(ie=Gv[ie]),Le!==ie){switch(ie){case sc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ie}},setLocked:function(ie){z=ie},setClear:function(ie){de!==ie&&(pe&&(ie=1-ie),i.clearDepth(ie),de=ie)},reset:function(){z=!1,_e=null,Le=null,de=null,pe=!1}}}function r(){let z=!1,pe=null,_e=null,Le=null,de=null,ie=null,Ue=null,Ke=null,Mt=null;return{setTest:function(mt){z||(mt?$(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(mt){pe!==mt&&!z&&(i.stencilMask(mt),pe=mt)},setFunc:function(mt,Kt,Nn){(_e!==mt||Le!==Kt||de!==Nn)&&(i.stencilFunc(mt,Kt,Nn),_e=mt,Le=Kt,de=Nn)},setOp:function(mt,Kt,Nn){(ie!==mt||Ue!==Kt||Ke!==Nn)&&(i.stencilOp(mt,Kt,Nn),ie=mt,Ue=Kt,Ke=Nn)},setLocked:function(mt){z=mt},setClear:function(mt){Mt!==mt&&(i.clearStencil(mt),Mt=mt)},reset:function(){z=!1,pe=null,_e=null,Le=null,de=null,ie=null,Ue=null,Ke=null,Mt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,T=null,A=null,C=new Ge(0,0,0),R=0,b=!1,S=null,I=null,D=null,F=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,j=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=j>=2);let Y=null,te={},ce=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),fe=new Ze().fromArray(ce),Pe=new Ze().fromArray(we);function Ve(z,pe,_e,Le){let de=new Uint8Array(4),ie=i.createTexture();i.bindTexture(z,ie),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<_e;Ue++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(pe+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ie}let q={};q[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(or),Z(!1),J(Jl),$(i.CULL_FACE),ne(Li);function $(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function oe(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Me(z,pe){return u[z]!==pe?(i.bindFramebuffer(z,pe),u[z]=pe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Te(z,pe){let _e=f,Le=!1;if(z){_e=d.get(pe),_e===void 0&&(_e=[],d.set(pe,_e));let de=z.textures;if(_e.length!==de.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Ue=de.length;ie<Ue;ie++)_e[ie]=i.COLOR_ATTACHMENT0+ie;_e.length=de.length,Le=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Le=!0);Le&&i.drawBuffers(_e)}function qe(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let et={[Hi]:i.FUNC_ADD,[Td]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};et[Ed]=i.MIN,et[Rd]=i.MAX;let L={[vr]:i.ZERO,[gs]:i.ONE,[Cd]:i.SRC_COLOR,[No]:i.SRC_ALPHA,[Fd]:i.SRC_ALPHA_SATURATE,[bs]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[$r]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(z,pe,_e,Le,de,ie,Ue,Ke,Mt,mt){if(z===Li){v===!0&&(oe(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),z!==ms){if(z!==m||mt!==b){if((p!==Hi||x!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,x=Hi),mt)switch(z){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,T=null,A=null,C.set(0,0,0),R=0,m=z,b=mt}return}de=de||pe,ie=ie||_e,Ue=Ue||Le,(pe!==p||de!==x)&&(i.blendEquationSeparate(et[pe],et[de]),p=pe,x=de),(_e!==y||Le!==_||ie!==T||Ue!==A)&&(i.blendFuncSeparate(L[_e],L[Le],L[ie],L[Ue]),y=_e,_=Le,T=ie,A=Ue),(Ke.equals(C)===!1||Mt!==R)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Mt),C.copy(Ke),R=Mt),m=z,b=!1}function Q(z,pe){z.side===Vt?oe(i.CULL_FACE):$(i.CULL_FACE);let _e=z.side===pn;pe&&(_e=!_e),Z(_e),z.blending===ar&&z.transparent===!1?ne(Li):ne(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let Le=z.stencilWrite;o.setTest(Le),Le&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),re(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function J(z){z!==Sd?($(i.CULL_FACE),z!==I&&(z===Jl?i.cullFace(i.BACK):z===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),I=z}function me(z){z!==D&&(N&&i.lineWidth(z),D=z)}function re(z,pe,_e){z?($(i.POLYGON_OFFSET_FILL),(F!==pe||k!==_e)&&(i.polygonOffset(pe,_e),F=pe,k=_e)):oe(i.POLYGON_OFFSET_FILL)}function be(z){z?$(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function Ye(z){z===void 0&&(z=i.TEXTURE0+H-1),Y!==z&&(i.activeTexture(z),Y=z)}function Xe(z,pe,_e){_e===void 0&&(Y===null?_e=i.TEXTURE0+H-1:_e=Y);let Le=te[_e];Le===void 0&&(Le={type:void 0,texture:void 0},te[_e]=Le),(Le.type!==z||Le.texture!==pe)&&(Y!==_e&&(i.activeTexture(_e),Y=_e),i.bindTexture(z,pe||q[z]),Le.type=z,Le.texture=pe)}function E(){let z=te[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(z){fe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),fe.copy(z))}function je(z){Pe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Pe.copy(z))}function He(z,pe){let _e=c.get(pe);_e===void 0&&(_e=new WeakMap,c.set(pe,_e));let Le=_e.get(z);Le===void 0&&(Le=i.getUniformBlockIndex(pe,z.name),_e.set(z,Le))}function Ee(z,pe){let Le=c.get(pe).get(z);l.get(pe)!==Le&&(i.uniformBlockBinding(pe,Le,z.__bindingPointIndex),l.set(pe,Le))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,te={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,T=null,A=null,C=new Ge(0,0,0),R=0,b=!1,S=null,I=null,D=null,F=null,k=null,fe.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:$,disable:oe,bindFramebuffer:Me,drawBuffers:Te,useProgram:qe,setBlending:ne,setMaterial:Q,setFlipSided:Z,setCullFace:J,setLineWidth:me,setPolygonOffset:re,setScissorTest:be,activeTexture:Ye,bindTexture:Xe,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Ne,texImage3D:he,updateUBOMapping:He,uniformBlockBinding:Ee,texStorage2D:ge,texStorage3D:De,texSubImage2D:X,texSubImage3D:ee,compressedTexSubImage2D:K,compressedTexSubImage3D:Ie,scissor:Ae,viewport:je,reset:$e}}function qv(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return f?new OffscreenCanvas(E,M):ts("canvas")}function v(E,M,V){let X=1,ee=Xe(E);if((ee.width>V||ee.height>V)&&(X=V/Math.max(ee.width,ee.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let K=Math.floor(X*ee.width),Ie=Math.floor(X*ee.height);u===void 0&&(u=g(K,Ie));let ge=M?g(K,Ie):u;return ge.width=K,ge.height=Ie,ge.getContext("2d").drawImage(E,0,0,K,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+Ie+")."),ge}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,M,V,X,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=M;if(M===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),M===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Ie=ee?ra:dt.getTransfer(X);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Ie===_t?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(E,M){let V;return E?M===null||M===qi||M===Ms?V=i.DEPTH24_STENCIL8:M===Sn?V=i.DEPTH32F_STENCIL8:M===_s&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qi||M===Ms?V=i.DEPTH_COMPONENT24:M===Sn?V=i.DEPTH_COMPONENT32F:M===_s&&(V=i.DEPTH_COMPONENT16),V}function T(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Wt&&E.minFilter!==St?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){let M=E.target;M.removeEventListener("dispose",A),R(M),M.isVideoTexture&&h.delete(M)}function C(E){let M=E.target;M.removeEventListener("dispose",C),S(M)}function R(E){let M=n.get(E);if(M.__webglInit===void 0)return;let V=E.source,X=d.get(V);if(X){let ee=X[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(E),Object.keys(X).length===0&&d.delete(V)}n.remove(E)}function b(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let V=E.source,X=d.get(V);delete X[M.__cacheKey],a.memory.textures--}function S(E){let M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let ee=0;ee<M.__webglFramebuffer[X].length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[X][ee]);else i.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)i.deleteFramebuffer(M.__webglFramebuffer[X]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=E.textures;for(let X=0,ee=V.length;X<ee;X++){let K=n.get(V[X]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(V[X])}n.remove(E)}let I=0;function D(){I=0}function F(){let E=I;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E}function k(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function H(E,M){let V=n.get(E);if(E.isVideoTexture&&be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,E,M);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function N(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){q(V,E,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function j(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){q(V,E,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function B(E,M){let V=n.get(E);if(E.version>0&&V.__version!==E.version){$(V,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let Y={[Zt]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},te={[Wt]:i.NEAREST,[pc]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[vs]:i.LINEAR_MIPMAP_NEAREST,[Lt]:i.LINEAR_MIPMAP_LINEAR},ce={[$d]:i.NEVER,[sf]:i.ALWAYS,[Qd]:i.LESS,[hu]:i.LEQUAL,[ef]:i.EQUAL,[rf]:i.GEQUAL,[tf]:i.GREATER,[nf]:i.NOTEQUAL};function we(E,M){if(M.type===Sn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===St||M.magFilter===vs||M.magFilter===Mr||M.magFilter===Lt||M.minFilter===St||M.minFilter===vs||M.minFilter===Mr||M.minFilter===Lt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Y[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Y[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Y[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,te[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,te[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Wt||M.minFilter!==Mr&&M.minFilter!==Lt||M.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function fe(E,M){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));let X=M.source,ee=d.get(X);ee===void 0&&(ee={},d.set(X,ee));let K=k(M);if(K!==E.__cacheKey){ee[K]===void 0&&(ee[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[K].usedTimes++;let Ie=ee[E.__cacheKey];Ie!==void 0&&(ee[E.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(M)),E.__cacheKey=K,E.__webglTexture=ee[K].texture}return V}function Pe(E,M,V){return Math.floor(Math.floor(E/V)/M)}function Ve(E,M,V,X){let K=E.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,X,M.data);else{K.sort((he,Ae)=>he.start-Ae.start);let Ie=0;for(let he=1;he<K.length;he++){let Ae=K[Ie],je=K[he],He=Ae.start+Ae.count,Ee=Pe(je.start,M.width,4),$e=Pe(Ae.start,M.width,4);je.start<=He+1&&Ee===$e&&Pe(je.start+je.count-1,M.width,4)===Ee?Ae.count=Math.max(Ae.count,je.start+je.count-Ae.start):(++Ie,K[Ie]=je)}K.length=Ie+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let he=0,Ae=K.length;he<Ae;he++){let je=K[he],He=Math.floor(je.start/4),Ee=Math.ceil(je.count/4),$e=He%M.width,z=Math.floor(He/M.width),pe=Ee,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,$e,z,pe,_e,V,X,M.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function q(E,M,V){let X=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=i.TEXTURE_3D);let ee=fe(E,M),K=M.source;t.bindTexture(X,E.__webglTexture,i.TEXTURE0+V);let Ie=n.get(K);if(K.version!==Ie.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);let ge=dt.getPrimaries(dt.workingColorSpace),De=M.colorSpace===Ln?null:dt.getPrimaries(M.colorSpace),Ne=M.colorSpace===Ln||ge===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let he=v(M.image,!1,r.maxTextureSize);he=Ye(M,he);let Ae=s.convert(M.format,M.colorSpace),je=s.convert(M.type),He=_(M.internalFormat,Ae,je,M.colorSpace,M.isVideoTexture);we(X,M);let Ee,$e=M.mipmaps,z=M.isVideoTexture!==!0,pe=Ie.__version===void 0||ee===!0,_e=K.dataReady,Le=T(M,he);if(M.isDepthTexture)He=x(M.format===Ss,M.type),pe&&(z?t.texStorage2D(i.TEXTURE_2D,1,He,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,He,he.width,he.height,0,Ae,je,null));else if(M.isDataTexture)if($e.length>0){z&&pe&&t.texStorage2D(i.TEXTURE_2D,Le,He,$e[0].width,$e[0].height);for(let de=0,ie=$e.length;de<ie;de++)Ee=$e[de],z?_e&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ae,je,Ee.data):t.texImage2D(i.TEXTURE_2D,de,He,Ee.width,Ee.height,0,Ae,je,Ee.data);M.generateMipmaps=!1}else z?(pe&&t.texStorage2D(i.TEXTURE_2D,Le,He,he.width,he.height),_e&&Ve(M,he,Ae,je)):t.texImage2D(i.TEXTURE_2D,0,He,he.width,he.height,0,Ae,je,he.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,He,$e[0].width,$e[0].height,he.depth);for(let de=0,ie=$e.length;de<ie;de++)if(Ee=$e[de],M.format!==nn)if(Ae!==null)if(z){if(_e)if(M.layerUpdates.size>0){let Ue=vu(Ee.width,Ee.height,M.format,M.type);for(let Ke of M.layerUpdates){let Mt=Ee.data.subarray(Ke*Ue/Ee.data.BYTES_PER_ELEMENT,(Ke+1)*Ue/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ke,Ee.width,Ee.height,1,Ae,Mt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,Ae,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,He,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,Ae,je,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,He,Ee.width,Ee.height,he.depth,0,Ae,je,Ee.data)}else{z&&pe&&t.texStorage2D(i.TEXTURE_2D,Le,He,$e[0].width,$e[0].height);for(let de=0,ie=$e.length;de<ie;de++)Ee=$e[de],M.format!==nn?Ae!==null?z?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,He,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?_e&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ae,je,Ee.data):t.texImage2D(i.TEXTURE_2D,de,He,Ee.width,Ee.height,0,Ae,je,Ee.data)}else if(M.isDataArrayTexture)if(z){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,He,he.width,he.height,he.depth),_e)if(M.layerUpdates.size>0){let de=vu(he.width,he.height,M.format,M.type);for(let ie of M.layerUpdates){let Ue=he.data.subarray(ie*de/he.data.BYTES_PER_ELEMENT,(ie+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,Ae,je,Ue)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,je,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,he.width,he.height,he.depth,0,Ae,je,he.data);else if(M.isData3DTexture)z?(pe&&t.texStorage3D(i.TEXTURE_3D,Le,He,he.width,he.height,he.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,je,he.data)):t.texImage3D(i.TEXTURE_3D,0,He,he.width,he.height,he.depth,0,Ae,je,he.data);else if(M.isFramebufferTexture){if(pe)if(z)t.texStorage2D(i.TEXTURE_2D,Le,He,he.width,he.height);else{let de=he.width,ie=he.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,He,de,ie,0,Ae,je,null),de>>=1,ie>>=1}}else if($e.length>0){if(z&&pe){let de=Xe($e[0]);t.texStorage2D(i.TEXTURE_2D,Le,He,de.width,de.height)}for(let de=0,ie=$e.length;de<ie;de++)Ee=$e[de],z?_e&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ae,je,Ee):t.texImage2D(i.TEXTURE_2D,de,He,Ae,je,Ee);M.generateMipmaps=!1}else if(z){if(pe){let de=Xe(he);t.texStorage2D(i.TEXTURE_2D,Le,He,de.width,de.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,je,he)}else t.texImage2D(i.TEXTURE_2D,0,He,Ae,je,he);m(M)&&p(X),Ie.__version=K.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function $(E,M,V){if(M.image.length!==6)return;let X=fe(E,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let K=n.get(ee);if(ee.version!==K.__version||X===!0){t.activeTexture(i.TEXTURE0+V);let Ie=dt.getPrimaries(dt.workingColorSpace),ge=M.colorSpace===Ln?null:dt.getPrimaries(M.colorSpace),De=M.colorSpace===Ln||Ie===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ne=M.isCompressedTexture||M.image[0].isCompressedTexture,he=M.image[0]&&M.image[0].isDataTexture,Ae=[];for(let ie=0;ie<6;ie++)!Ne&&!he?Ae[ie]=v(M.image[ie],!0,r.maxCubemapSize):Ae[ie]=he?M.image[ie].image:M.image[ie],Ae[ie]=Ye(M,Ae[ie]);let je=Ae[0],He=s.convert(M.format,M.colorSpace),Ee=s.convert(M.type),$e=_(M.internalFormat,He,Ee,M.colorSpace),z=M.isVideoTexture!==!0,pe=K.__version===void 0||X===!0,_e=ee.dataReady,Le=T(M,je);we(i.TEXTURE_CUBE_MAP,M);let de;if(Ne){z&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,$e,je.width,je.height);for(let ie=0;ie<6;ie++){de=Ae[ie].mipmaps;for(let Ue=0;Ue<de.length;Ue++){let Ke=de[Ue];M.format!==nn?He!==null?z?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,Ke.width,Ke.height,He,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,$e,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,Ke.width,Ke.height,He,Ee,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,$e,Ke.width,Ke.height,0,He,Ee,Ke.data)}}}else{if(de=M.mipmaps,z&&pe){de.length>0&&Le++;let ie=Xe(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,$e,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ae[ie].width,Ae[ie].height,He,Ee,Ae[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,$e,Ae[ie].width,Ae[ie].height,0,He,Ee,Ae[ie].data);for(let Ue=0;Ue<de.length;Ue++){let Mt=de[Ue].image[ie].image;z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,Mt.width,Mt.height,He,Ee,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,$e,Mt.width,Mt.height,0,He,Ee,Mt.data)}}else{z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,He,Ee,Ae[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,$e,He,Ee,Ae[ie]);for(let Ue=0;Ue<de.length;Ue++){let Ke=de[Ue];z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,He,Ee,Ke.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,$e,He,Ee,Ke.image[ie])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),K.__version=ee.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function oe(E,M,V,X,ee,K){let Ie=s.convert(V.format,V.colorSpace),ge=s.convert(V.type),De=_(V.internalFormat,Ie,ge,V.colorSpace),Ne=n.get(M),he=n.get(V);if(he.__renderTarget=M,!Ne.__hasExternalTextures){let Ae=Math.max(1,M.width>>K),je=Math.max(1,M.height>>K);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,De,Ae,je,M.depth,0,Ie,ge,null):t.texImage2D(ee,K,De,Ae,je,0,Ie,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),re(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ee,he.__webglTexture,0,me(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,ee,he.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(E,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let X=M.depthTexture,ee=X&&X.isDepthTexture?X.type:null,K=x(M.stencilBuffer,ee),Ie=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=me(M);re(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,K,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,E)}else{let X=M.textures;for(let ee=0;ee<X.length;ee++){let K=X[ee],Ie=s.convert(K.format,K.colorSpace),ge=s.convert(K.type),De=_(K.internalFormat,Ie,ge,K.colorSpace),Ne=me(M);V&&re(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,De,M.width,M.height):re(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,De,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,De,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);let ee=X.__webglTexture,K=me(M);if(M.depthTexture.format===es)re(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(M.depthTexture.format===Ss)re(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function qe(E){let M=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",ee)};X.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=X}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let X=E.texture.mipmaps;X&&X.length>0?Te(M.__webglFramebuffer[0],E):Te(M.__webglFramebuffer,E)}else if(V){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=i.createRenderbuffer(),Me(M.__webglDepthbuffer[X],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,K)}}else{let X=E.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Me(M.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(E,M,V){let X=n.get(E);M!==void 0&&oe(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&qe(E)}function L(E){let M=E.texture,V=n.get(E),X=n.get(M);E.addEventListener("dispose",C);let ee=E.textures,K=E.isWebGLCubeRenderTarget===!0,Ie=ee.length>1;if(Ie||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=M.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let De=0;De<M.mipmaps.length;De++)V.__webglFramebuffer[ge][De]=i.createFramebuffer()}else V.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)V.__webglFramebuffer[ge]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ge=0,De=ee.length;ge<De;ge++){let Ne=n.get(ee[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&re(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<ee.length;ge++){let De=ee[ge];V.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);let Ne=s.convert(De.format,De.colorSpace),he=s.convert(De.type),Ae=_(De.internalFormat,Ne,he,De.colorSpace,E.isXRRenderTarget===!0),je=me(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Ae,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),we(i.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)oe(V.__webglFramebuffer[ge][De],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De);else oe(V.__webglFramebuffer[ge],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ge=0,De=ee.length;ge<De;ge++){let Ne=ee[ge],he=n.get(Ne),Ae=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ae=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,he.__webglTexture),we(Ae,Ne),oe(V.__webglFramebuffer,E,Ne,i.COLOR_ATTACHMENT0+ge,Ae,0),m(Ne)&&p(Ae)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,X.__webglTexture),we(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)oe(V.__webglFramebuffer[De],E,M,i.COLOR_ATTACHMENT0,ge,De);else oe(V.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ge,0);m(M)&&p(ge),t.unbindTexture()}E.depthBuffer&&qe(E)}function ne(E){let M=E.textures;for(let V=0,X=M.length;V<X;V++){let ee=M[V];if(m(ee)){let K=y(E),Ie=n.get(ee).__webglTexture;t.bindTexture(K,Ie),p(K),t.unbindTexture()}}}let Q=[],Z=[];function J(E){if(E.samples>0){if(re(E)===!1){let M=E.textures,V=E.width,X=E.height,ee=i.COLOR_BUFFER_BIT,K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(E),ge=M.length>1;if(ge)for(let Ne=0;Ne<M.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let De=E.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ne=0;Ne<M.length;Ne++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ne]);let he=n.get(M[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,V,X,0,0,V,X,ee,i.NEAREST),l===!0&&(Q.length=0,Z.length=0,Q.push(i.COLOR_ATTACHMENT0+Ne),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Q.push(K),Z.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<M.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ne]);let he=n.get(M[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function me(E){return Math.min(r.maxSamples,E.samples)}function re(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Ye(E,M){let V=E.colorSpace,X=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==en&&V!==Ln&&(dt.getTransfer(V)===_t?(X!==nn||ee!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Xe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=j,this.setTextureCube=B,this.rebindTextures=et,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=re}function Xv(i,e){function t(n,r=Ln){let s,a=dt.getTransfer(r);if(n===Kn)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===ou)return i.RGB;if(n===nn)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===cu)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===Ba||n===ka||n===Va||n===Ha)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===wc||n===Tc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Ec||n===Rc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ac||n===Ec)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Fc||n===Nc||n===Uc||n===Oc||n===zc||n===Bc||n===kc||n===Vc||n===Hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Cc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Wc||n===qc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Gc)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===jc||n===Yc||n===Kc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:jv,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends wi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Lu,p={},y=t.getContextAttributes(),_=null,x=null,T=[],A=[],C=new le,R=null,b=new It;b.viewport=new Ze;let S=new It;S.viewport=new Ze;let I=[b,S],D=new ic,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=T[q];return $===void 0&&($=new ss,T[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=T[q];return $===void 0&&($=new ss,T[q]=$),$.getGripSpace()},this.getHand=function(q){let $=T[q];return $===void 0&&($=new ss,T[q]=$),$.getHandSpace()};function H(q){let $=A.indexOf(q.inputSource);if($===-1)return;let oe=T[$];oe!==void 0&&(oe.update(q.inputSource,q.frame,c||a),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",j);for(let q=0;q<T.length;q++){let $=A[q];$!==null&&(A[q]=null,T[q].disconnect($))}F=null,k=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(_),f=null,d=null,u=null,r=null,x=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",N),r.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Me=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Ss:es,Me=y.stencil?Ms:qi);let qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(qe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new vn(d.textureWidth,d.textureHeight,{format:nn,type:Kn,depthTexture:new ba(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new vn(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(q){for(let $=0;$<q.removed.length;$++){let oe=q.removed[$],Me=A.indexOf(oe);Me>=0&&(A[Me]=null,T[Me].disconnect(oe))}for(let $=0;$<q.added.length;$++){let oe=q.added[$],Me=A.indexOf(oe);if(Me===-1){for(let qe=0;qe<T.length;qe++)if(qe>=A.length){A.push(oe),Me=qe;break}else if(A[qe]===null){A[qe]=oe,Me=qe;break}if(Me===-1)break}let Te=T[Me];Te&&Te.connect(oe)}}let B=new P,Y=new P;function te(q,$,oe){B.setFromMatrixPosition($.matrixWorld),Y.setFromMatrixPosition(oe.matrixWorld);let Me=B.distanceTo(Y),Te=$.projectionMatrix.elements,qe=oe.projectionMatrix.elements,et=Te[14]/(Te[10]-1),L=Te[14]/(Te[10]+1),ne=(Te[9]+1)/Te[5],Q=(Te[9]-1)/Te[5],Z=(Te[8]-1)/Te[0],J=(qe[8]+1)/qe[0],me=et*Z,re=et*J,be=Me/(-Z+J),Ye=be*-Z;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ye),q.translateZ(be),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Te[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Xe=et+be,E=L+be,M=me-Ye,V=re+(Me-Ye),X=ne*L/E*Xe,ee=Q*L/E*Xe;q.projectionMatrix.makePerspective(M,V,X,ee,Xe,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ce(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let $=q.near,oe=q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),D.near=S.near=b.near=$,D.far=S.far=b.far=oe,(F!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,k=D.far),D.layers.mask=q.layers.mask|6,b.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let Me=q.parent,Te=D.cameras;ce(D,Me);for(let qe=0;qe<Te.length;qe++)ce(Te[qe],Me);Te.length===2?te(D,b,S):D.projectionMatrix.copy(b.projectionMatrix),we(q,D,Me)};function we(q,$,oe){oe===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ur*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(q){return p[q]};let fe=null;function Pe(q,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Me=!1;oe.length!==D.cameras.length&&(D.cameras.length=0,Me=!0);for(let L=0;L<oe.length;L++){let ne=oe[L],Q=null;if(f!==null)Q=f.getViewport(ne);else{let J=u.getViewSubImage(d,ne);Q=J.viewport,L===0&&(e.setRenderTargetTextures(x,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(x))}let Z=I[L];Z===void 0&&(Z=new It,Z.layers.enable(L),Z.viewport=new Ze,I[L]=Z),Z.matrix.fromArray(ne.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ne.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Q.x,Q.y,Q.width,Q.height),L===0&&(D.matrix.copy(Z.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Me===!0&&D.cameras.push(Z)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let L=u.getDepthInformation(oe[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<oe.length;L++){let ne=oe[L].camera;if(ne){let Q=p[ne];Q||(Q=new xa,p[ne]=Q);let Z=u.getCameraImage(ne);Q.sourceTexture=Z}}}}for(let oe=0;oe<T.length;oe++){let Me=A[oe],Te=T[oe];Me!==null&&Te!==void 0&&Te.update(Me,$,c||a)}fe&&fe(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Ve=new Bf;Ve.setAnimationLoop(Pe),this.setAnimationLoop=function(q){fe=q},this.dispose=function(){}}},Tr=new qt,Kv=new Fe;function Jv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,Tr.copy(x),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(Tr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Zv(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=r[y.id];x===void 0&&(g(y),x=h(y),r[y.id]=x,y.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(y,T);let A=e.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function h(y){let _=u();y.__bindingPointIndex=_;let x=i.createBuffer(),T=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=r[y.id],x=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,C=x.length;A<C;A++){let R=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,S=R.length;b<S;b++){let I=R[b];if(f(I,A,b,T)===!0){let D=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],k=0;for(let H=0;H<F.length;H++){let N=F[H],j=v(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,D+k,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,x,T){let A=y.value,C=_+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{let R=T[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return T[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(y){let _=y.uniforms,x=0,T=16;for(let C=0,R=_.length;C<R;C++){let b=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,I=b.length;S<I;S++){let D=b[S],F=Array.isArray(D.value)?D.value:[D.value];for(let k=0,H=F.length;k<H;k++){let N=F[k],j=v(N),B=x%T,Y=B%j.boundary,te=B+Y;x+=Y,te!==0&&T-te<j.storage&&(x+=T-te),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=j.storage}}}let A=x%T;return A>0&&(x+=T-A),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Qc=class{constructor(e={}){let{canvas:t=af(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Gt;let A=0,C=0,R=null,b=-1,S=null,I=new Ze,D=new Ze,F=null,k=new Ge(0),H=0,N=t.width,j=t.height,B=1,Y=null,te=null,ce=new Ze(0,0,N,j),we=new Ze(0,0,N,j),fe=!1,Pe=new os,Ve=!1,q=!1,$=new Fe,oe=new P,Me=new Ze,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function et(){return R===null?B:1}let L=n;function ne(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){let U="webgl2";if(L=ne(U,w),L===null)throw ne(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,Z,J,me,re,be,Ye,Xe,E,M,V,X,ee,K,Ie,ge,De,Ne,he,Ae,je,He,Ee,$e;function z(){Q=new mx(L),Q.init(),He=new Xv(L,Q),Z=new cx(L,Q,e,He),J=new Wv(L,Q),Z.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),me=new xx(L),re=new Iv,be=new qv(L,Q,J,re,Z,He,me),Ye=new ux(x),Xe=new px(x),E=new wg(L),Ee=new ax(L,E),M=new gx(L,E,me,Ee),V=new _x(L,M,E,me),he=new vx(L,Z,be),ge=new lx(re),X=new Pv(x,Ye,Xe,Q,Z,Ee,ge),ee=new Jv(x,re),K=new Dv,Ie=new Bv(Q),Ne=new sx(x,Ye,Xe,J,V,f,l),De=new Hv(x,V,Z),$e=new Zv(L,me,Z,J),Ae=new ox(L,Q,me),je=new bx(L,Q,me),me.programs=X.programs,x.capabilities=Z,x.extensions=Q,x.properties=re,x.renderLists=K,x.shadowMap=De,x.state=J,x.info=me}z();let pe=new Du(x,L);this.xr=pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(N,j,!1))},this.getSize=function(w){return w.set(N,j)},this.setSize=function(w,U,G=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=w,j=U,t.width=Math.floor(w*B),t.height=Math.floor(U*B),G===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(N*B,j*B).floor()},this.setDrawingBufferSize=function(w,U,G){N=w,j=U,B=G,t.width=Math.floor(w*G),t.height=Math.floor(U*G),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,U,G,W){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,U,G,W),J.viewport(I.copy(ce).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(we)},this.setScissor=function(w,U,G,W){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,U,G,W),J.scissor(D.copy(we).multiplyScalar(B).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){J.setScissorTest(fe=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,G=!0){let W=0;if(w){let O=!1;if(R!==null){let se=R.texture.format;O=se===yc||se===_c||se===vc}if(O){let se=R.texture.type,ue=se===Kn||se===qi||se===_s||se===Ms||se===gc||se===bc,Se=Ne.getClearColor(),xe=Ne.getClearAlpha(),Oe=Se.r,We=Se.g,Be=Se.b;ue?(g[0]=Oe,g[1]=We,g[2]=Be,g[3]=xe,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Oe,v[1]=We,v[2]=Be,v[3]=xe,L.clearBufferiv(L.COLOR,0,v))}else W|=L.COLOR_BUFFER_BIT}U&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ne.dispose(),K.dispose(),Ie.dispose(),re.dispose(),Ye.dispose(),Xe.dispose(),V.dispose(),Ee.dispose(),$e.dispose(),X.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Nn),pe.removeEventListener("sessionend",io),ti.stop()};function _e(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=me.autoReset,U=De.enabled,G=De.autoUpdate,W=De.needsUpdate,O=De.type;z(),me.autoReset=w,De.enabled=U,De.autoUpdate=G,De.needsUpdate=W,De.type=O}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ie(w){let U=w.target;U.removeEventListener("dispose",ie),Ue(U)}function Ue(w){Ke(w),re.remove(w)}function Ke(w){let U=re.get(w).programs;U!==void 0&&(U.forEach(function(G){X.releaseProgram(G)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,G,W,O,se){U===null&&(U=Te);let ue=O.isMesh&&O.matrixWorld.determinant()<0,Se=ae(w,U,G,W,O);J.setMaterial(W,ue);let xe=G.index,Oe=1;if(W.wireframe===!0){if(xe=M.getWireframeAttribute(G),xe===void 0)return;Oe=2}let We=G.drawRange,Be=G.attributes.position,it=We.start*Oe,ft=(We.start+We.count)*Oe;se!==null&&(it=Math.max(it,se.start*Oe),ft=Math.min(ft,(se.start+se.count)*Oe)),xe!==null?(it=Math.max(it,0),ft=Math.min(ft,xe.count)):Be!=null&&(it=Math.max(it,0),ft=Math.min(ft,Be.count));let bt=ft-it;if(bt<0||bt===1/0)return;Ee.setup(O,W,Se,G,xe);let ht,xt=Ae;if(xe!==null&&(ht=E.get(xe),xt=je,xt.setIndex(ht)),O.isMesh)W.wireframe===!0?(J.setLineWidth(W.wireframeLinewidth*et()),xt.setMode(L.LINES)):xt.setMode(L.TRIANGLES);else if(O.isLine){let ke=W.linewidth;ke===void 0&&(ke=1),J.setLineWidth(ke*et()),O.isLineSegments?xt.setMode(L.LINES):O.isLineLoop?xt.setMode(L.LINE_LOOP):xt.setMode(L.LINE_STRIP)}else O.isPoints?xt.setMode(L.POINTS):O.isSprite&&xt.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))xt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let ke=O._multiDrawStarts,lt=O._multiDrawCounts,ct=O._multiDrawCount,Dt=xe?E.get(xe).bytesPerElement:1,Tn=re.get(W).currentProgram.getUniforms();for(let zt=0;zt<ct;zt++)Tn.setValue(L,"_gl_DrawID",zt),xt.render(ke[zt]/Dt,lt[zt])}else if(O.isInstancedMesh)xt.renderInstances(it,bt,O.count);else if(G.isInstancedBufferGeometry){let ke=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,lt=Math.min(G.instanceCount,ke);xt.renderInstances(it,bt,lt)}else xt.render(it,bt)};function Mt(w,U,G){w.transparent===!0&&w.side===Vt&&w.forceSinglePass===!1?(w.side=pn,w.needsUpdate=!0,$i(w,U,G),w.side=jn,w.needsUpdate=!0,$i(w,U,G),w.side=Vt):$i(w,U,G)}this.compile=function(w,U,G=null){G===null&&(G=w),p=Ie.get(G),p.init(U),_.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==G&&w.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let se=O.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){let Se=se[ue];Mt(Se,G,O),W.add(Se)}else Mt(se,G,O),W.add(se)}),p=_.pop(),W},this.compileAsync=function(w,U,G=null){let W=this.compile(w,U,G);return new Promise(O=>{function se(){if(W.forEach(function(ue){re.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){O(w);return}setTimeout(se,10)}Q.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let mt=null;function Kt(w){mt&&mt(w)}function Nn(){ti.stop()}function io(){ti.start()}let ti=new Bf;ti.setAnimationLoop(Kt),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(w){mt=w,pe.setAnimationLoop(w),w===null?ti.stop():ti.start()},pe.addEventListener("sessionstart",Nn),pe.addEventListener("sessionend",io),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(U),U=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,U,R),p=Ie.get(w,_.length),p.init(U),_.push(p),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Pe.setFromProjectionMatrix($,Xn,U.reversedDepth),q=this.localClippingEnabled,Ve=ge.init(this.clippingPlanes,q),m=K.get(w,y.length),m.init(),y.push(m),pe.enabled===!0&&pe.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&ks(se,U,-1/0,x.sortObjects)}ks(w,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Y,te),qe=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,qe&&Ne.addToRenderList(m,w),this.info.render.frame++,Ve===!0&&ge.beginShadows();let G=p.state.shadowsArray;De.render(G,w,U),Ve===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(p.setupLights(),U.isArrayCamera){let se=U.cameras;if(O.length>0)for(let ue=0,Se=se.length;ue<Se;ue++){let xe=se[ue];ro(W,O,w,xe)}qe&&Ne.render(w);for(let ue=0,Se=se.length;ue<Se;ue++){let xe=se[ue];Vs(m,w,xe,xe.viewport)}}else O.length>0&&ro(W,O,w,U),qe&&Ne.render(w),Vs(m,w,U);R!==null&&C===0&&(be.updateMultisampleRenderTarget(R),be.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,U),Ee.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],Ve===!0&&ge.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ks(w,U,G,W){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Pe.intersectsSprite(w)){W&&Me.setFromMatrixPosition(w.matrixWorld).applyMatrix4($);let ue=V.update(w),Se=w.material;Se.visible&&m.push(w,ue,Se,G,Me.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Pe.intersectsObject(w))){let ue=V.update(w),Se=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Me.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Me.copy(ue.boundingSphere.center)),Me.applyMatrix4(w.matrixWorld).applyMatrix4($)),Array.isArray(Se)){let xe=ue.groups;for(let Oe=0,We=xe.length;Oe<We;Oe++){let Be=xe[Oe],it=Se[Be.materialIndex];it&&it.visible&&m.push(w,ue,it,G,Me.z,Be)}}else Se.visible&&m.push(w,ue,Se,G,Me.z,null)}}let se=w.children;for(let ue=0,Se=se.length;ue<Se;ue++)ks(se[ue],U,G,W)}function Vs(w,U,G,W){let O=w.opaque,se=w.transmissive,ue=w.transparent;p.setupLightsView(G),Ve===!0&&ge.setGlobalState(x.clippingPlanes,G),W&&J.viewport(I.copy(W)),O.length>0&&Ur(O,U,G),se.length>0&&Ur(se,U,G),ue.length>0&&Ur(ue,U,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function ro(w,U,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new vn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ys:Kn,minFilter:Lt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let se=p.state.transmissionRenderTarget[W.id],ue=W.viewport||I;se.setSize(ue.z*x.transmissionResolutionScale,ue.w*x.transmissionResolutionScale);let Se=x.getRenderTarget(),xe=x.getActiveCubeFace(),Oe=x.getActiveMipmapLevel();x.setRenderTarget(se),x.getClearColor(k),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),qe&&Ne.render(G);let We=x.toneMapping;x.toneMapping=Di;let Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ve===!0&&ge.setGlobalState(x.clippingPlanes,W),Ur(w,G,W),be.updateMultisampleRenderTarget(se),be.updateRenderTargetMipmap(se),Q.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let ft=0,bt=U.length;ft<bt;ft++){let ht=U[ft],xt=ht.object,ke=ht.geometry,lt=ht.material,ct=ht.group;if(lt.side===Vt&&xt.layers.test(W.layers)){let Dt=lt.side;lt.side=pn,lt.needsUpdate=!0,Hs(xt,G,W,ke,lt,ct),lt.side=Dt,lt.needsUpdate=!0,it=!0}}it===!0&&(be.updateMultisampleRenderTarget(se),be.updateRenderTargetMipmap(se))}x.setRenderTarget(Se,xe,Oe),x.setClearColor(k,H),Be!==void 0&&(W.viewport=Be),x.toneMapping=We}function Ur(w,U,G){let W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,se=w.length;O<se;O++){let ue=w[O],Se=ue.object,xe=ue.geometry,Oe=ue.group,We=ue.material;We.allowOverride===!0&&W!==null&&(We=W),Se.layers.test(G.layers)&&Hs(Se,U,G,xe,We,Oe)}}function Hs(w,U,G,W,O,se){w.onBeforeRender(x,U,G,W,O,se),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,U,G,W,w,se),O.transparent===!0&&O.side===Vt&&O.forceSinglePass===!1?(O.side=pn,O.needsUpdate=!0,x.renderBufferDirect(G,U,W,O,w,se),O.side=jn,O.needsUpdate=!0,x.renderBufferDirect(G,U,W,O,w,se),O.side=Vt):x.renderBufferDirect(G,U,W,O,w,se),w.onAfterRender(x,U,G,W,O,se)}function $i(w,U,G){U.isScene!==!0&&(U=Te);let W=re.get(w),O=p.state.lights,se=p.state.shadowsArray,ue=O.state.version,Se=X.getParameters(w,O.state,se,U,G),xe=X.getProgramCacheKey(Se),Oe=W.programs;W.environment=w.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(w.isMeshStandardMaterial?Xe:Ye).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",ie),Oe=new Map,W.programs=Oe);let We=Oe.get(xe);if(We!==void 0){if(W.currentProgram===We&&W.lightsStateVersion===ue)return Gs(w,Se),We}else Se.uniforms=X.getUniforms(w),w.onBeforeCompile(Se,x),We=X.acquireProgram(Se,xe),Oe.set(xe,We),W.uniforms=Se.uniforms;let Be=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=ge.uniform),Gs(w,Se),W.needsLights=ye(w),W.lightsStateVersion=ue,W.needsLights&&(Be.ambientLightColor.value=O.state.ambient,Be.lightProbe.value=O.state.probe,Be.directionalLights.value=O.state.directional,Be.directionalLightShadows.value=O.state.directionalShadow,Be.spotLights.value=O.state.spot,Be.spotLightShadows.value=O.state.spotShadow,Be.rectAreaLights.value=O.state.rectArea,Be.ltc_1.value=O.state.rectAreaLTC1,Be.ltc_2.value=O.state.rectAreaLTC2,Be.pointLights.value=O.state.point,Be.pointLightShadows.value=O.state.pointShadow,Be.hemisphereLights.value=O.state.hemi,Be.directionalShadowMap.value=O.state.directionalShadowMap,Be.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Be.spotShadowMap.value=O.state.spotShadowMap,Be.spotLightMatrix.value=O.state.spotLightMatrix,Be.spotLightMap.value=O.state.spotLightMap,Be.pointShadowMap.value=O.state.pointShadowMap,Be.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=We,W.uniformsList=null,We}function so(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Es.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Gs(w,U){let G=re.get(w);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function ae(w,U,G,W,O){U.isScene!==!0&&(U=Te),be.resetTextureUnits();let se=U.fog,ue=W.isMeshStandardMaterial?U.environment:null,Se=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:en,xe=(W.isMeshStandardMaterial?Xe:Ye).get(W.envMap||ue),Oe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,We=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!G.morphAttributes.position,it=!!G.morphAttributes.normal,ft=!!G.morphAttributes.color,bt=Di;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(bt=x.toneMapping);let ht=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=ht!==void 0?ht.length:0,ke=re.get(W),lt=p.state.lights;if(Ve===!0&&(q===!0||w!==S)){let dn=w===S&&W.id===b;ge.setState(W,w,dn)}let ct=!1;W.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==lt.state.version||ke.outputColorSpace!==Se||O.isBatchedMesh&&ke.batching===!1||!O.isBatchedMesh&&ke.batching===!0||O.isBatchedMesh&&ke.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&ke.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&ke.instancing===!1||!O.isInstancedMesh&&ke.instancing===!0||O.isSkinnedMesh&&ke.skinning===!1||!O.isSkinnedMesh&&ke.skinning===!0||O.isInstancedMesh&&ke.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ke.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&ke.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&ke.instancingMorph===!1&&O.morphTexture!==null||ke.envMap!==xe||W.fog===!0&&ke.fog!==se||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ge.numPlanes||ke.numIntersection!==ge.numIntersection)||ke.vertexAlphas!==Oe||ke.vertexTangents!==We||ke.morphTargets!==Be||ke.morphNormals!==it||ke.morphColors!==ft||ke.toneMapping!==bt||ke.morphTargetsCount!==xt)&&(ct=!0):(ct=!0,ke.__version=W.version);let Dt=ke.currentProgram;ct===!0&&(Dt=$i(W,U,O));let Tn=!1,zt=!1,Ws=!1,Ft=Dt.getUniforms(),Un=ke.uniforms;if(J.useProgram(Dt.program)&&(Tn=!0,zt=!0,Ws=!0),W.id!==b&&(b=W.id,zt=!0),Tn||S!==w){J.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ft.setValue(L,"projectionMatrix",w.projectionMatrix),Ft.setValue(L,"viewMatrix",w.matrixWorldInverse);let xn=Ft.map.cameraPosition;xn!==void 0&&xn.setValue(L,oe.setFromMatrixPosition(w.matrixWorld)),Z.logarithmicDepthBuffer&&Ft.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ft.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,zt=!0,Ws=!0)}if(O.isSkinnedMesh){Ft.setOptional(L,O,"bindMatrix"),Ft.setOptional(L,O,"bindMatrixInverse");let dn=O.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ft.setValue(L,"boneTexture",dn.boneTexture,be))}O.isBatchedMesh&&(Ft.setOptional(L,O,"batchingTexture"),Ft.setValue(L,"batchingTexture",O._matricesTexture,be),Ft.setOptional(L,O,"batchingIdTexture"),Ft.setValue(L,"batchingIdTexture",O._indirectTexture,be),Ft.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Ft.setValue(L,"batchingColorTexture",O._colorsTexture,be));let On=G.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&he.update(O,G,Dt),(zt||ke.receiveShadow!==O.receiveShadow)&&(ke.receiveShadow=O.receiveShadow,Ft.setValue(L,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Un.envMap.value=xe,Un.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(Un.envMapIntensity.value=U.environmentIntensity),zt&&(Ft.setValue(L,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&ve(Un,Ws),se&&W.fog===!0&&ee.refreshFogUniforms(Un,se),ee.refreshMaterialUniforms(Un,W,B,j,p.state.transmissionRenderTarget[w.id]),Es.upload(L,so(ke),Un,be)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Es.upload(L,so(ke),Un,be),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ft.setValue(L,"center",O.center),Ft.setValue(L,"modelViewMatrix",O.modelViewMatrix),Ft.setValue(L,"normalMatrix",O.normalMatrix),Ft.setValue(L,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let dn=W.uniformsGroups;for(let xn=0,sl=dn.length;xn<sl;xn++){let Qi=dn[xn];$e.update(Qi,Dt),$e.bind(Qi,Dt)}}return Dt}function ve(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function ye(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,G){let W=re.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=U,re.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let G=re.get(w);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0};let Re=L.createFramebuffer();this.setRenderTarget=function(w,U=0,G=0){R=w,A=U,C=G;let W=!0,O=null,se=!1,ue=!1;if(w){let xe=re.get(w);if(xe.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(xe.__webglFramebuffer===void 0)be.setupRenderTarget(w);else if(xe.__hasExternalTextures)be.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Be=w.depthTexture;if(xe.__boundDepthTexture!==Be){if(Be!==null&&re.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(w)}}let Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ue=!0);let We=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[U])?O=We[U][G]:O=We[U],se=!0):w.samples>0&&be.useMultisampledRTT(w)===!1?O=re.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?O=We[G]:O=We,I.copy(w.viewport),D.copy(w.scissor),F=w.scissorTest}else I.copy(ce).multiplyScalar(B).floor(),D.copy(we).multiplyScalar(B).floor(),F=fe;if(G!==0&&(O=Re),J.bindFramebuffer(L.FRAMEBUFFER,O)&&W&&J.drawBuffers(w,O),J.viewport(I),J.scissor(D),J.setScissorTest(F),se){let xe=re.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,G)}else if(ue){let xe=U;for(let Oe=0;Oe<w.textures.length;Oe++){let We=re.get(w.textures[Oe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Oe,We.__webglTexture,G,xe)}}else if(w!==null&&G!==0){let xe=re.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(w,U,G,W,O,se,ue,Se=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){J.bindFramebuffer(L.FRAMEBUFFER,xe);try{let Oe=w.textures[Se],We=Oe.format,Be=Oe.type;if(!Z.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-W&&G>=0&&G<=w.height-O&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),L.readPixels(U,G,W,O,He.convert(We),He.convert(Be),se))}finally{let Oe=R!==null?re.get(R).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,U,G,W,O,se,ue,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe)if(U>=0&&U<=w.width-W&&G>=0&&G<=w.height-O){J.bindFramebuffer(L.FRAMEBUFFER,xe);let Oe=w.textures[Se],We=Oe.format,Be=Oe.type;if(!Z.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),L.readPixels(U,G,W,O,He.convert(We),He.convert(Be),0);let ft=R!==null?re.get(R).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,ft);let bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await of(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(it),L.deleteSync(bt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,G=0){let W=Math.pow(2,-G),O=Math.floor(w.image.width*W),se=Math.floor(w.image.height*W),ue=U!==null?U.x:0,Se=U!==null?U.y:0;be.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ue,Se,O,se),J.unbindTexture()};let ze=L.createFramebuffer(),Je=L.createFramebuffer();this.copyTextureToTexture=function(w,U,G=null,W=null,O=0,se=null){se===null&&(O!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=O,O=0):se=0);let ue,Se,xe,Oe,We,Be,it,ft,bt,ht=w.isCompressedTexture?w.mipmaps[se]:w.image;if(G!==null)ue=G.max.x-G.min.x,Se=G.max.y-G.min.y,xe=G.isBox3?G.max.z-G.min.z:1,Oe=G.min.x,We=G.min.y,Be=G.isBox3?G.min.z:0;else{let On=Math.pow(2,-O);ue=Math.floor(ht.width*On),Se=Math.floor(ht.height*On),w.isDataArrayTexture?xe=ht.depth:w.isData3DTexture?xe=Math.floor(ht.depth*On):xe=1,Oe=0,We=0,Be=0}W!==null?(it=W.x,ft=W.y,bt=W.z):(it=0,ft=0,bt=0);let xt=He.convert(U.format),ke=He.convert(U.type),lt;U.isData3DTexture?(be.setTexture3D(U,0),lt=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(be.setTexture2DArray(U,0),lt=L.TEXTURE_2D_ARRAY):(be.setTexture2D(U,0),lt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let ct=L.getParameter(L.UNPACK_ROW_LENGTH),Dt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Tn=L.getParameter(L.UNPACK_SKIP_PIXELS),zt=L.getParameter(L.UNPACK_SKIP_ROWS),Ws=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oe),L.pixelStorei(L.UNPACK_SKIP_ROWS,We),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Be);let Ft=w.isDataArrayTexture||w.isData3DTexture,Un=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let On=re.get(w),dn=re.get(U),xn=re.get(On.__renderTarget),sl=re.get(dn.__renderTarget);J.bindFramebuffer(L.READ_FRAMEBUFFER,xn.__webglFramebuffer),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let Qi=0;Qi<xe;Qi++)Ft&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.get(w).__webglTexture,O,Be+Qi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.get(U).__webglTexture,se,bt+Qi)),L.blitFramebuffer(Oe,We,ue,Se,it,ft,ue,Se,L.DEPTH_BUFFER_BIT,L.NEAREST);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||re.has(w)){let On=re.get(w),dn=re.get(U);J.bindFramebuffer(L.READ_FRAMEBUFFER,ze),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,Je);for(let xn=0;xn<xe;xn++)Ft?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,On.__webglTexture,O,Be+xn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,On.__webglTexture,O),Un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,se,bt+xn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,se),O!==0?L.blitFramebuffer(Oe,We,ue,Se,it,ft,ue,Se,L.COLOR_BUFFER_BIT,L.NEAREST):Un?L.copyTexSubImage3D(lt,se,it,ft,bt+xn,Oe,We,ue,Se):L.copyTexSubImage2D(lt,se,it,ft,Oe,We,ue,Se);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Un?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(lt,se,it,ft,bt,ue,Se,xe,xt,ke,ht.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(lt,se,it,ft,bt,ue,Se,xe,xt,ht.data):L.texSubImage3D(lt,se,it,ft,bt,ue,Se,xe,xt,ke,ht):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,it,ft,ue,Se,xt,ke,ht.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,it,ft,ht.width,ht.height,xt,ht.data):L.texSubImage2D(L.TEXTURE_2D,se,it,ft,ue,Se,xt,ke,ht);L.pixelStorei(L.UNPACK_ROW_LENGTH,ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Dt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Tn),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ws),se===0&&U.generateMipmaps&&L.generateMipmap(lt),J.unbindTexture()},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?be.setTextureCube(w,0):w.isData3DTexture?be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?be.setTexture2DArray(w,0):be.setTexture2D(w,0),J.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,J.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var{sin:Wf,cos:qf,PI:Xf,min:$v,max:Qv,exp:e_}=Math,t_=2*Xf,n_=typeof matchMedia=="function"&&matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches,Jn=(i,e,t)=>{let n=Qv(0,$v(1,(i-e)/(t-e)));return n*n*(3-2*n)},Ht=(i,e,t,n)=>Jn(i,e-n,e)*(1-Jn(i,t,t+n));function Nu(i){let e=n_?512:1024,t=e/2,n=new Float32Array(e*t*4),r=new Float64Array(e),s=new Float64Array(e);for(let h=0;h<e;h++){let u=((h+.5)/e-.5)*t_;r[h]=qf(u),s[h]=Wf(u)}let a=0;for(let h=0;h<t;h++){let u=((h+.5)/t-.5)*Xf,d=Wf(u),f=qf(u),g=Ht(d,-.73,.79,.094),v=.32+1.2*Jn(d,-.41,.66),m=.012+.037*Jn(d,.4,.97),p=(d-.336)**2;for(let y=0;y<e;y++){let _=f*r[y],x=f*s[y],T=_+.18*d-.048*x,A=d-.087*_+.176*x,C=d+_*.25,R=.018+.022*(d+1),b=R,S=R*1.06,I=Ht(C,.5,.79,.105)*(.69+.51*x+.195*d);I+=Ht(C,.825,.93,.024)*(3.1+2.2*x),I+=Ht(d-.26*_,.57,.94,.09)*Ht(x,-.98,.06,.14)*1.33,I*=1-.91*Ht(T,-.495,-.421,.027),R+=I*.962,b+=I,S+=I*1.065;let D=Ht(T,.39,.728,.026)*g*(.75+2.14*Jn(T,.395,.66));D+=Ht(T,.755,.776,.012)*g*4.45,D+=Ht(T,-.878,-.802,.03)*3.25,D+=Ht(T,-.75,-.555,.07)*(.39+1.3*Jn(-T,.554,.71)),D+=Ht(_-.125*d,-.39,-.143,.019)*Jn(x,.55,.77)*v,R+=D,b+=D*1.005,S+=D*1.018;let F=Ht(A,-.65,-.325,.09)*(.705+.43*Jn(x,-.8,.2))+Ht(A,-.708,-.676,.011)*4.76+Ht(A,-.125,-.078,.018)*Ht(_,-.83,.22,.16)*.81;R+=F*1.039,b+=F*.998,S+=F*.946;let k=(1-.957*Ht(_+.14*d,.19,.337,.035))*(1-.971*Ht(T,-.565,-.422,.028))*(1-.963*Ht(d+.093*_,-.36,-.194,.036)*Jn(x,.05,.45)),H=m+.068*Ht(d-.11*_,-.625,-.39,.09),N=5.34*e_(-440*((_+.615)**2+p))*Jn(x,.16,.56)+3.76*Ht(T,.621,.637,.007)*Jn(x,.18,.68);n[a++]=(R*k+H+N)*.95,n[a++]=(b*k+H+N)*.954,n[a++]=(S*k+H+N)*.956,n[a++]=1}}let o=new tn(n,e,t,nn,Sn);o.mapping=xs,o.needsUpdate=!0;let l=new Rs(i),c=l.fromEquirectangular(o).texture;return l.dispose(),o.dispose(),c}function Uu(i,e){if(e===lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ws||e===Ga){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ws)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function jf(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,r=[new P,new P,new P],s=new P,a=new P,o=new P,l=new P;function c(v){let m=~~(v.x*n),p=~~(v.y*n),y=~~(v.z*n);return`${m},${p},${y}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,d={};for(let v=0,m=u.count/3;v<m;v++){let p=3*v,y=r[0].fromBufferAttribute(u,p+0),_=r[1].fromBufferAttribute(u,p+1),x=r[2].fromBufferAttribute(u,p+2);s.subVectors(x,_),a.subVectors(y,_);let T=new P().crossVectors(s,a).normalize();for(let A=0;A<3;A++){let C=r[A],R=c(C);R in d||(d[R]=[]),d[R].push(T)}}let f=new Float32Array(u.count*3),g=new rt(f,3,!1);for(let v=0,m=u.count/3;v<m;v++){let p=3*v,y=r[0].fromBufferAttribute(u,p+0),_=r[1].fromBufferAttribute(u,p+1),x=r[2].fromBufferAttribute(u,p+2);s.subVectors(x,_),a.subVectors(y,_),o.crossVectors(s,a).normalize();for(let T=0;T<3;T++){let A=r[T],C=c(A),R=d[C];l.set(0,0,0);for(let b=0,S=R.length;b<S;b++){let I=R[b];o.dot(I)>t&&l.add(I)}l.normalize(),g.setXYZ(p+T,l.x,l.y,l.z)}}return h.setAttribute("normal",g),h}var ji=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ii.extractUrlBase(e);a=Ii.resolveURL(c,this.path)}else a=Ii.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ps(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$f){try{a[ut.KHR_BINARY_GLTF]=new rh(e)}catch(u){r&&r(u);return}s=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:a[u]=new Vu;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[u]=new sh(s,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[u]=new ah;break;case ut.KHR_MESH_QUANTIZATION:a[u]=new oh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function i_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ku=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],en);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xt(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fa(h),c.distance=u;break;case"spot":c=new Da(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Vu=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,n){let r=[];e.color=new Ge(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],en),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Gt))}return Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},qu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],en)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Gt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Yu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(o[0],o[1],o[2],en),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(o[0],o[1],o[2],en),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Gt)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},eh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},th=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},nh=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,r.mode,r.filter),f})})}else return null}},ih=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let v=new Fe,m=new P,p=new Ct,y=new P(1,1,1),_=new pr(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,v.compose(m,p,y));for(let x in l)if(x==="_COLOR_0"){let T=l[x];_.instanceColor=new si(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);Rt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},$f="glTF",qa=12,Yf={JSON:1313821514,BIN:5130562},rh=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$f)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-qa,s=new DataView(e,qa),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Yf.JSON){let c=new Uint8Array(e,qa+a,o);this.content=n.decode(c)}else if(l===Yf.BIN){let c=qa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=lh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=lh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ps[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){r.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(f)},o,c,en,d)})})}},ah=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},oh=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},tl=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,y=1-m,_=p-d+u;for(let x=0;x!==o;x++){let T=a[v+x+o],A=a[v+x+l]*h,C=a[g+x+o],R=a[g+x]*h;s[x]=y*T+_*A+m*C+p*R}return s}},r_=new Ct,ch=class extends tl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return r_.fromArray(s).normalize().toArray(s),s}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kf={9728:Wt,9729:St,9984:pc,9985:vs,9986:Mr,9987:Lt},Jf={33071:ii,33648:Qr,10497:Zt},Ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s_={CUBICSPLINE:void 0,LINEAR:lr,STEP:cr},zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new br({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),i.DefaultMaterial}function Rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o_(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function c_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l_(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bu(t.attributes):e=i.indices+":"+Bu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Bu(i.targets[n]);return e}function Bu(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function u_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h_=new Fe,hh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new i_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new Yn(this.options.manager):this.textureLoader=new Ua(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ps(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Rr(s,o,r),fi(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Ii.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Ou[r.type],o=Ps[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new rt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Ou[r.type],c=Ps[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,_=t.cache.get(y);_||(v=new c(o,p*f,r.count*f/h),_=new fr(v,f/h),t.cache.add(y,_)),m=new Ti(_,l,d%f/h,g)}else o===null?v=new c(r.count*l):v=new c(o,d,r.count*l),m=new rt(v,l,g);if(r.sparse!==void 0){let p=Ou.SCALAR,y=Ps[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,T=new y(a[1],_,r.sparse.count*p),A=new c(a[2],x,r.sparse.count*l);o!==null&&(m=new rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,R=T.length;C<R;C++){let b=T[C];if(m.setX(b,A[C*l]),l>=2&&m.setY(b,A[C*l+1]),l>=3&&m.setZ(b,A[C*l+2]),l>=4&&m.setW(b,A[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Kf[d.magFilter]||St,h.minFilter=Kf[d.minFilter]||Lt,h.wrapS=Jf[d.wrapS]||Zt,h.wrapT=Jf[d.wrapT]||Zt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==St,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new kt(v);m.needsUpdate=!0,d(m)}),t.load(Ii.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),fi(u,a),u.userData.mimeType=a.mimeType||u_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ut.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ls,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new cs,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return br}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let u=r[ut.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],en),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Gt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Vt);let h=s.alphaMode||zu.OPAQUE;if(h===zu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Rn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new le(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Rn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Rn){let u=s.emissiveFactor;o.emissive=new Ge().setRGB(u[0],u[1],u[2],en)}return s.emissiveTexture!==void 0&&a!==Rn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Gt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),fi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Rr(r,u,s),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Zf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=l_(c),u=r[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Zf(new wt,c,t),r[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?a_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,y=c[f];if(m.mode===kn.TRIANGLES||m.mode===kn.TRIANGLE_STRIP||m.mode===kn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new ha(v,y):new nt(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===kn.TRIANGLE_STRIP?p.geometry=Uu(p.geometry,Ga):m.mode===kn.TRIANGLE_FAN&&(p.geometry=Uu(p.geometry,ws));else if(m.mode===kn.LINES)p=new fa(v,y);else if(m.mode===kn.LINE_STRIP)p=new mr(v,y);else if(m.mode===kn.LINE_LOOP)p=new pa(v,y);else if(m.mode===kn.POINTS)p=new ai(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&c_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),fi(p,s),m.extensions&&Rr(r,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Rr(r,u[0],s),u[0];let d=new Et;s.extensions&&Rr(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new It(rn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Pi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Fe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new da(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=r.channels.length;u<d;u++){let f=r.channels[u],g=r.samplers[f.sampler],v=f.target,m=v.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let _=0,x=d.length;_<x;_++){let T=d[_],A=f[_],C=g[_],R=v[_],b=m[_];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let S=n._createAnimationTracks(T,A,C,R,b);if(S)for(let I=0;I<S.length;I++)p.push(S[I])}let y=new Ia(s,void 0,p);return fi(y,r),y})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,h_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new as:c.length>1?h=new Et:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),fi(h,s),s.extensions&&Rr(n,h,s),s.matrix!==void 0){let u=new Fe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Et;n.name&&(s.name=r.createUniqueName(n.name)),fi(s,n),n.extensions&&Rr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of r.associations)(d instanceof yn||d instanceof kt)&&u.set(d,f);return h.traverse(d=>{let f=r.associations.get(d);f!=null&&u.set(d,f)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];Xi[s.path]===Xi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Xi[s.path]){case Xi.weights:c=oi;break;case Xi.rotation:c=ci;break;case Xi.translation:case Xi.scale:c=li;break;default:switch(n.itemSize){case 1:c=oi;break;case 2:case 3:default:c=li;break}break}let h=r.interpolation!==void 0?s_[r.interpolation]:lr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Xi[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof ci?ch:tl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function d_(i,e,t){let n=e.attributes,r=new Ot;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=uh(Ps[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,l=new P;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=uh(Ps[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new _n;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Zf(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=lh[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return dt.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),fi(i,e),d_(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?o_(i,e.targets,t):i})}async function Qf(i){if(!i.ok)throw new Error("No se pudo cargar el modelo ("+i.status+")");let e=i.body.pipeThrough(new DecompressionStream("gzip")),t=await new Response(e).arrayBuffer(),n=new DataView(t);if(n.getUint32(0,!0)!==1179937895||n.getUint32(8,!0)!==t.byteLength)throw new Error("Archivo GLB incompleto");let r=n.getUint32(12,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,r))),a=new Uint8Array(Math.max(...s.bufferViews.map(o=>o.byteLength)));for(let o of s.accessors){if(o.normalized)continue;let l=s.bufferViews[o.bufferView],c=new Uint8Array(t,28+r+(l.byteOffset||0),l.byteLength),h=c.length/o.count;a.set(c);let u=0;for(let d=0;d<h;d++){let f=0;for(let g=d;g<c.length;g+=h)c[g]=f+=a[u++]}}return t}function ep(i){if(i.length!==3*(310+552*10))return;let s=o=>o*o*(3-2*o),a=[0,0,2.8,2,0,0,2,1.8,0,0,2,2.25,0];for(let o=1;o<=12;o++)if(!(!a[o]&&o!==12))for(let l=0;l<46;l++){let c=310+((o-1)*46+l)*10,h=0;for(let p=c;p<c+10;p++)h+=i[3*p+2];let u=(Math.abs(h*1e3/10)-9)/9,d=1-s(Math.max(0,Math.min(1,u))),f=0;o>=11&&(d=s(Math.max(0,Math.min(1,(l-14)/10,(45-l)/6))),f=2.5*d*Math.max(-1,Math.min(1,(32-l)/6)));let g=a[o]*d,v=(g*.38+f)/1e3,m=(g-f*.35)/1e3;for(let p=c;p<c+10;p++)i[3*p]+=v,i[3*p+1]+=m}}function f_(){let e=new Uint8Array(262144),t=341,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=c=>{let h=Float32Array.from({length:c*c},n);return(u,d)=>{let f=u*c/256,g=d*c/256,v=f|0,m=g|0,p=f-v,y=g-m,_=p*p*(3-2*p),x=y*y*(3-2*y),T=(v+1)%c,A=m*c,C=(m+1)%c*c;return(h[A+v]*(1-_)+h[A+T]*_)*(1-x)+(h[C+v]*(1-_)+h[C+T]*_)*x}},s=r(6),a=r(18),o=r(70);for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=4*(c*256+h);e[u]=(s(h,c)*.46+a(h,c)*.33+o(h,c)*.21)*255,e[u+1]=n()*255,e[u+2]=n()*255,e[u+3]=(.42*n()+.58*o(h,c))*255}let l=new tn(e,256,256,nn);return l.wrapS=l.wrapT=Zt,l.generateMipmaps=!0,l.minFilter=Lt,l.magFilter=St,l.needsUpdate=!0,l}async function tp(){try{let i=window.ifContacts?new Response(Uint8Array.from(atob(window.ifContacts),t=>t.charCodeAt(0))):await fetch("media/contact.bin");if(delete window.ifContacts,!i.ok)return null;let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return e.byteLength===116455?new Uint8Array(e):null}catch{return null}}function np(i,e){let t=f_(),n=[],r=0;for(let s of i.json.meshes)n.push(r),r+=i.json.accessors[s.primitives[0].attributes.POSITION].count;return s=>{let a=s.material,o=s.geometry,l=a.name,c=l==="white"||l==="color",h=l==="thread"||l==="solethread",u=l==="rubber"||l==="outsole"||l==="tread",d=["lace","lining","tongue","embro"].includes(l),f=i.associations.get(s).meshes,g=o.attributes.position.count,v=n[f],m=e?e.subarray(v,v+g):new Uint8Array(g).fill(255);o.setAttribute("visibility",new rt(m,1,!0)),u&&(a.normalMap=null),a.normalMap&&(a.normalMap.anisotropy=4,a.normalMap.repeat.setScalar(c?.74:.76),a.normalScale.multiplyScalar(c?1.56:1.44)),l==="white"&&a.color.setRGB(.682,.666,.63),l==="rubber"&&a.color.setRGB(.615,.598,.551),l==="tongue"&&a.color.multiplyScalar(.66),a.roughness=c?l==="color"?.535:.49:u?.745:d?.886:h?.77:.84;let p=new Ze(u?.58:h?.18:d?.6:.66,c?.18:u?.17:d?.15:.07,u?.1:d?.26:c?.115:.05,u?.092:d?.074:c?.032:.01);a.onBeforeCompile=y=>{y.uniforms.surfaceDetail={value:t},y.uniforms.finishProfile={value:p},y.vertexShader=`attribute float visibility; varying vec4 vShoe; varying vec3 vPanel;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vShoe=vec4(position*1000.,visibility);
        vPanel=abs(normal);
        `),y.fragmentShader=`uniform mat3 normalMatrix;
        uniform sampler2D surfaceDetail;
        uniform vec4 finishProfile;
        varying vec4 vShoe;
        varying vec3 vPanel;
      `+y.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 p=vShoe.xyz;
        vec3 w=vPanel*vPanel;
        w/=max(dot(w,vec3(1.)),.00001);
        vec4 grain=texture2D(surfaceDetail,p.xz/54.)*w.y
                  +texture2D(surfaceDetail,p.xy/54.)*w.z
                  +texture2D(surfaceDetail,p.zy/54.)*w.x;
        grain-=.5;
        float occluded=1.-vShoe.a;
        float shelter=1.-finishProfile.x*occluded;
        diffuseColor.rgb*=1.+finishProfile.z*(grain.a*1.9+grain.r*.95);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+finishProfile.y*(1.85*grain.r+.65*grain.b)+.093*occluded,.32,.99);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 irregular=(normalMatrix*vec3(grain.g,grain.b,grain.a))/length(normalMatrix[0]);
        normal=normalize(normal+finishProfile.w*irregular);
      `).replace("#include <opaque_fragment>",`
        outgoingLight*=shelter;
        #include <opaque_fragment>
      `)},a.customProgramCacheKey=()=>"dunk:grain"}}var Cr=Math.PI,ip=Cr*2,Xa=i=>i-ip*Math.floor((i+Cr)/ip);async function rp(i){let e=tp(),t=window.ifDunk?new Response(Uint8Array.from(atob(window.ifDunk),fe=>fe.charCodeAt(0))):await fetch("media/nike_dunk.bin");delete window.ifDunk;let n=await Qf(t),{scene:r,parser:s}=await new ji().parseAsync(n,""),a=new Cn,o=new It(28,1,.1,30);a.environment=i,a.environmentIntensity=.27;let l=new Xt(16774890,1.69),c=new Xt(14806015,3.65),h=new Xt(16774375,.94),u=new Xt(14017524,.73);u.position.set(-1,-5,1.9);let d=new Xt(15397631,1.7);d.position.set(-4,.55,-3);let f=new Ci(15857407,10984069,.14);l.castShadow=!0;let g=l.shadow;g.autoUpdate=!1,g.mapSize.setScalar(matchMedia("(pointer:coarse)").matches?768:1280),g.bias=-48e-5,g.normalBias=.0029,g.intensity=.87,Object.assign(g.camera,{left:-1.58,right:1.58,bottom:-1.58,top:1.58,near:1,far:7}),g.camera.updateProjectionMatrix();let v=new Fe,m=new Fe;l.position.set(-4.6,6,2.6).normalize().multiplyScalar(.5).applyQuaternion(new Ct().setFromEuler(new qt(.29,Cr+.52,.246,"ZXY")).invert()),c.position.set(1,2,-4),h.position.set(5,.12,-2);let p=new Et,y=new Et;a.add(c,h,d,u,f,p),l.target=y,y.add(l),p.add(y),y.add(r);let _=new Ot().setFromObject(r);r.position.copy(_.getCenter(new P)).negate(),y.scale.setScalar(2.55/(_.max.x-_.min.x));let x=[],T=[],A=np(s,await e),C=s.json.extensions.KHR_materials_variants.variants,R=["Negro","Rojo","Verde"];r.traverse(fe=>{if(!fe.isMesh)return;fe.castShadow=fe.receiveShadow=!0;let Pe=fe.geometry.attributes.position;fe.material.name==="lace"&&(ep(Pe.array),fe.geometry.computeVertexNormals(),fe.geometry.computeBoundingBox(),fe.geometry.computeBoundingSphere());for(let Me=0;Me<Pe.count;Me+=79)x.push(new P().fromBufferAttribute(Pe,Me));let Ve=s.associations.get(fe),q=s.json.meshes[Ve.meshes].primitives[Ve.primitives],$=q.extensions?.KHR_materials_variants?.mappings;if(A(fe),!$)return;let oe=R.map(Me=>{let Te=C.findIndex(et=>et.name===Me),qe=$.find(et=>et.variants.includes(Te))?.material??q.material;return new Ge().fromArray(s.json.materials[qe].pbrMetallicRoughness.baseColorFactor)});if(fe.material.name==="thread")for(let Me of oe)Me.multiplyScalar(1.04);fe.material.name==="outsole"&&oe[0].multiplyScalar(1.85),fe.material.color.copy(oe[0]),T.push({material:fe.material,palette:oe})});let b=new Fe,S=new P,I=0,D=0,F=0,k=1,H=1,N=1,j=1,B,Y,te;function ce(){r.updateWorldMatrix(!0,!1),b.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(r.matrixWorld),B=Y=te=0;for(let fe of x)S.copy(fe).applyMatrix4(b),B=Math.max(B,-S.x),Y=Math.max(Y,S.x),te=Math.max(te,Math.abs(S.y))}function we(fe,Pe,Ve,q,$=!1){if(Ve){let qe=Math.abs(Ve),et=Math.sin(qe*Cr*.5);p.rotation.x+=.075*Ve,p.rotation.z-=.145*Ve,p.position.y+=.17*Ve,p.position.z-=.83*et,y.rotation.y-=.32*Ve,o.updateProjectionMatrix(),ce();let L=Ve>0?B:Y,ne=(2*L+.045)*qe+(1.24-L)*qe**5;if(ne>1.045+L)return!1;o.projectionMatrix.elements[8]=-Math.sign(Ve)*ne}let oe=Math.abs(Ve),Me=$?1-.66*oe**1.5:1-.46*oe**2+.13*Math.sin(Cr*oe);fe.toneMappingExposure=q*Me;for(let{material:qe,palette:et}of T)qe.color.copy(et[Pe]);let Te=!g.map||g.needsUpdate;return Te?g.needsUpdate=!0:g.matrix.multiplyMatrices(v,m.copy(y.matrixWorld).invert()),fe.render(a,o),Te&&v.multiplyMatrices(g.matrix,y.matrixWorld),!0}return{scene:a,restore(){g.needsUpdate=!0},setColor(fe,Pe=1,Ve=!1){F=fe,H=Pe,Ve&&(I=D=F,N=1)},render(fe,Pe,Ve,q,$,oe,Me,Te,qe,et,L=1){et&&(I=D=F,N=1),N===1&&I!==F&&(D=F,k=H,N=0),N<1&&(N=Math.min(1,N+Ve/(D===F?1.24:.82)),N===1&&(I=D));let ne=N*N*(3-2*N+2*(1-N)**2),Q=et?0:Math.sin(q*.75),Z=.52+.072*Q;function J(){p.rotation.set(.29-oe*.09+Te,0,Z*.035+.228+$*.02+.02*Q-.21*qe,"ZXY"),y.rotation.y=Cr+Z+Me+$*.21+.82*qe,p.position.set(-.025+.039*$,.084+.036*Q-.014*oe+.16*qe,0)}J(),o.aspect=Pe,o.position.z=4.52*(1+.055*qe),o.zoom=Math.min(1,Pe*L/1.18),o.updateProjectionMatrix(),o.updateMatrixWorld(),ce();let me=Math.max(1,Math.max(B,Y)/(.95*L),te/.95);j=et?me:Math.max(me,j+(me-j)*(1-Math.exp(-6*Ve))),o.zoom/=j,o.updateProjectionMatrix(),a.environmentRotation.set(.1*oe,.27*Math.sin(q*.55)+$*.22+.34*k*Math.sin(ne*Cr),-.085*$),l.intensity=1.64+.095*Math.sin(q*.46),u.position.x=-.8+.76*Math.sin(q*.51),d.position.y=.55+Math.sin(q*.58)*1.15,c.position.x=2.1*Math.cos(q*.68)+$;let re=fe.shadowMap,be=re.enabled,Ye=re.type,Xe=fe.autoClear,E=fe.toneMappingExposure;re.enabled=!0,re.type=rc;try{N<1&&(we(fe,I,k*ne,E,!0)&&(fe.autoClear=!1,fe.clearDepth()),J()),we(fe,D,k*(ne-1),E)}finally{fe.toneMappingExposure=E,fe.autoClear=Xe,re.enabled=be,re.type=Ye}}}}function sp(i){if(!CSS.supports("mask-image","linear-gradient(black,white)")&&!CSS.supports("-webkit-mask-image","linear-gradient(black,white)"))return;for(let t of["film","sweep","drift"]){let n=document.createElement("i");n.className=t,i.append(n)}new IntersectionObserver(([t])=>{i.classList.toggle("on-screen",t.isIntersecting)}).observe(i)}function ap(i){if(i.matches||!window.IntersectionObserver||!Element.prototype.animate)return;let e=new Map,t=new Set,n=new IntersectionObserver(c=>{for(let{target:h,isIntersecting:u}of c)u&&(n.unobserve(h),e.get(h)?.(h),e.delete(h))});function r(c,h){let u=document.querySelector(c);u&&(e.set(u,h),n.observe(u))}function s(c,h,u=0,d=950){if(!c)return;let f=c.animate([h,{}],{delay:u,duration:d,fill:"backwards",easing:"cubic-bezier(.2,.68,.21,1)"});t.add(f),f.onfinish=f.oncancel=()=>t.delete(f)}function a(c,h,u=0){s(c,{opacity:.2,transform:`translateY(${h})`},u)}function o(c,h,u=0){c.querySelectorAll(h).forEach((d,f)=>{s(d,{opacity:.25},u+f*65,760)})}function l(c){a(c.querySelector(".micro"),"10px"),a(c.querySelector("h2"),".22em",75),s(c.querySelector("em"),{opacity:.3,translate:"0 .12em"},180,1050)}r("#nike",c=>{a(c.querySelector(".tag"),"8px",90),a(c.querySelector("h1"),".26em",155),o(c,".palette button",175),o(c,".turn, .arrows button",260)}),r("#audio .ears",c=>{s(c,{opacity:.4,transform:"translate(2%, 2%) scale(.955)"},0,1450)}),r("#audio .audioInfo",c=>{l(c),o(c,".finishes p, .finishes button",195)}),r("#coleccion .processIntro",l),r("#coleccion .processArt",c=>{s(c,{opacity:.42,transform:"scale(1.055)"},0,1500)}),r("#coleccion .processControls",c=>{c.querySelectorAll(".processSteps span").forEach((h,u)=>{s(h,{opacity:.22,transform:"translateY(10px) scale(.97)"},u*65)}),a(c.querySelector(".processDetail > div"),"14px",195),s(c.querySelector(".processNext svg"),{opacity:.25,transform:"translateX(-24%)"},265)}),r("body.lab > footer",c=>{c.querySelectorAll("a").forEach((h,u)=>a(h,"6px",u*90))}),i.addEventListener("change",()=>{n.disconnect(),e.clear();for(let c of t)c.cancel();t.clear()},{once:!0})}var Dn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gt=(i,e,t)=>Dn((i-e)/(t-e)),At=i=>i*i*i*(i*(6*i-15)+10),Vn=(i,e,t)=>i+(e-i)*t,Fi=(i,e,t,n,r)=>At(gt(i,e,t))*(1-At(gt(i,n,r)));function Qe(i){let e=Array.isArray(i[0][1]);return t=>{let n=0;for(;n<i.length-1&&t>=i[n+1][0];)n++;let[r,s]=i[n];if(n===i.length-1||t<=r)return s;let[a,o,l=At]=i[n+1],c=l((t-r)/(a-r));return e?s.map((h,u)=>Vn(h,o[u],c)):Vn(s,o,c)}}var ot=i=>i,dh=i=>i*i,op=i=>1-(1-i)*(1-i),fh=1.15,cp=i=>{let e=i*fh%1;return Math.min(1,e/.045)*Math.exp(-4.6*Math.max(0,e-.045))};var ja=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),s,a=WebAssembly.instantiate(r,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),_=0;_<p.length;++_){var x=p.charCodeAt(_);y[_]=x>96?x-97:x>64?x-39:x+4}for(var T=0,_=0;_<p.length;++_)y[T++]=y[_]<60?n[y[_]]:(y[_]-60)*64+y[++_];return y.buffer.slice(0,T)}function l(p,y,_,x,T,A,C){var R=p.exports.sbrk,b=x+3&-4,S=R(b*T),I=R(A.length),D=new Uint8Array(p.exports.memory.buffer);D.set(A,I);var F=y(S,x,T,I,A.length);if(F==0&&C&&C(S,b,T),_.set(D.subarray(S,S+x*T)),R(S-R(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(_){var x=_.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function g(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(_),T=u.length;T<p;++T)u[T]=f(x);for(var T=p;T<u.length;++T)u[T].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function v(p,y,_,x,T){for(var A=u[0],C=1;C<u.length;++C)u[C].pending<A.pending&&(A=u[C]);return new Promise(function(R,b){var S=new Uint8Array(_),I=++d;A.pending+=p,A.requests[I]={resolve:R,reject:b},A.object.postMessage({id:I,count:p,size:y,source:S,mode:x,filter:T},[S.buffer])})}function m(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(_){try{var x=new Uint8Array(y.count*y.size);l(_,_.exports[y.mode],x,y.count,y.size,y.source,_.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(T){self.postMessage({id:y.id,count:y.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,_,x,T){l(s,s.exports.meshopt_decodeVertexBuffer,p,y,_,x,s.exports[c[T]])},decodeIndexBuffer:function(p,y,_,x){l(s,s.exports.meshopt_decodeIndexBuffer,p,y,_,x)},decodeIndexSequence:function(p,y,_,x){l(s,s.exports.meshopt_decodeIndexSequence,p,y,_,x)},decodeGltfBuffer:function(p,y,_,x,T,A){l(s,s.exports[h[T]],p,y,_,x,s.exports[c[A]])},decodeGltfBufferAsync:function(p,y,_,x,T){return u.length>0?v(p,y,_,h[x],c[T]):a.then(function(){var A=new Uint8Array(p*y);return l(s,s.exports[h[x]],A,p,y,_,s.exports[c[T]]),A})}}})();var p_={negro:[[.014,.014,.015],.51,"satin",32,.01,.032],tapa:[[.012,.012,.013],.46,"satin",32,.008,.027],interno:[[.017,.017,.018],.55,"satin",32,.01,.032],cuero:[[.0108,.0105,.0104],.42,"cuero",94,1.35,.49],tela:[[.015,.015,.0165],.86,"tela",58,1.35,.27],acero:[[.58,.58,.59],.27,"metal",16,.7,.1],tornillo:[[.1,.1,.105],.33,"metal",8,.7,.1],logo:[[.39,.4,.42],.32,"metal",23,.38,.13,.91],blanco:[[.46,.45,.43],.45,null],hilo:[[.035,.035,.038],.7,"tela",5,.8,.2],letra:[[.22,.22,.23],.78,"tela",58,1,.19]},m_={logo:.026},g_={tapa:.8,blanco:.6,tela:.66},b_={negro:.78,tapa:.83,interno:.7,cuero:.74,tela:.38,letra:.45},x_={cuero:1.45,tela:.5,letra:.27,negro:.11,tapa:.09,interno:.11};function v_(){let e=new Uint8Array(65536),t=92171;for(let r=0;r<e.length;r+=4){for(let s=0;s<3;s++)t=Math.imul(t,1664525)+1013904223,e[r+s]=t>>>24;e[r+3]=255}let n=new tn(e,128,128);return n.wrapS=n.wrapT=Zt,n.generateMipmaps=!0,n.minFilter=Lt,n.magFilter=St,n.needsUpdate=!0,n}function __(){let t=.2734375,n=24/112,r=new Float32Array(1024*112),s=373,a=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let c=0;c<86;c++){let h=a()*1024,u=a()<.58?4:22,d=4+a()*13,f=(a()-.5)*.7,g=c<18?1.3+a()*1.6:.39+.48*a(),v=(c<18?.22:.11)+a()*.28;for(let m=0;m<112;m++){let p=(m+.5)*n,y=Math.abs(u-p)/d,_=v*rn.smootherstep(p,1.8,5.8)*(1-rn.smootherstep(p,19.7,23))*(1-rn.smootherstep(y,0,1));if(!_)continue;let x=h+(f*(p-u)+.37*Math.sin(.4*p+c))/t,T=g*(1-.38*y)/t;for(let A=Math.floor(x-3*T);A<=x+3*T;A++){let C=(A-x)/T;r[m*1024+(A+1024)%1024]+=_*Math.exp(-.5*C*C)}}}let o=new Uint8ClampedArray(1024*112*4);for(let c=0;c<112;c++)for(let h=0;h<1024;h++){let u=c*1024+h,d=r[c*1024+(h+1)%1024]-r[c*1024+(h+1024-1)%1024],f=c>0&&c<111?r[u+1024]-r[u-1024]:0;o[u*4]=128+120*d/t,o[u*4+1]=128+120*f/n,o[u*4+2]=r[u]*490,o[u*4+3]=255}let l=new tn(new Uint8Array(o.buffer),1024,112);return l.wrapS=Zt,l.generateMipmaps=!0,l.minFilter=Lt,l.magFilter=St,l.needsUpdate=!0,l}async function y_(){try{let i=await fetch("media/jbl-light.bin");if(i.ok){let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return new Uint8Array(e)}}catch{}}function M_(i,e){let t=[],n=0;i.traverse(s=>{s.isMesh&&(t.push(s.geometry),n+=s.geometry.attributes.position.count)}),e?.length!==n&&(e=new Uint8Array(n));let r=0;for(let s of t){let a=r+s.attributes.position.count;s.setAttribute("softOcclusion",new rt(e.subarray(r,a),1)),r=a}}async function S_(){let i=new Yn().setPath("media/jbl/tex/"),e=["metal","cuero","tela","huella"],t={folds:__(),satin:v_()},n=globalThis.matchMedia?.("(pointer:coarse)").matches?2:4;return await Promise.all(e.map(async r=>{try{let s=await i.loadAsync(r+".webp");s.name=r,s.wrapS=s.wrapT=Zt,s.anisotropy=n,t[r]=s}catch{console.warn("No se pudo cargar el mapa JBL "+r)}})),t}var lp=`
  #ifdef JBL_PAD
    uniform sampler2D jblFolds;
    vec2 padUV(vec3 mm){
      return vec2(atan(mm.z,mm.y*.818)*.15915494+.5+.359*step(0.,mm.x),
                  (abs(mm.x)-37.)/24.);
    }
  #endif
`,w_=`
  #include <begin_vertex>
  jblShadow=softOcclusion/63.;
  jblPosition = vec3(position.x, -position.z, position.y) * jblScale;
  jblNormal = vec3(normal.x, -normal.z, normal.y);
  #ifdef JBL_PAD
    float tuck=textureLod(jblFolds,padUV(position*jblScale*1000.),1.).b;
    transformed-=normal*(.00045*tuck/jblScale);
  #endif
`,T_=`
  vec3 baseN = normalize(jblNormal);
  #ifdef JBL_BADGE
    // The subpixel bevel shares vertices with the flat letter faces. Let
    // those faces follow the curved cap while retaining the actual rim.
    vec3 dome = normalize(vec3(sign(baseN.x), 2.4*jblPosition.yz));
    baseN = normalize(mix(baseN,dome,.72*smoothstep(.89,.972,abs(baseN.x))));
    nonPerturbedNormal = normalize(normalMatrix * vec3(baseN.x,baseN.z,-baseN.y)) * faceDirection;
  #endif
  vec3 weights = baseN * baseN;
  weights *= weights;
  weights /= dot(weights, vec3(1.));
  vec3 p = jblPosition * jblDetail.x;
  // Filter fine normal and roughness variations before lighting them.
  vec3 xMap = texture2D(jblSurface, p.yz, .38).rgb;
  vec3 yMap = texture2D(jblSurface, p.xz, .38).rgb;
  vec3 zMap = texture2D(jblSurface, p.xy, .38).rgb;
  vec3 delta = vec3(0.,xMap.rg*2.-1.) * weights.x
             + vec3(yMap.r*2.-1.,0.,yMap.g*2.-1.) * weights.y
             + vec3(zMap.rg*2.-1.,0.) * weights.z;
  // El relieve sigue la superficie al rotar las piezas. Las grietas del
  // cuero son m\xE1s rugosas y devuelven menos luz que las zonas pulidas.
  delta -= baseN * dot(baseN,delta);
  vec3 surfaceN = normalize(baseN + delta * jblDetail.y);
  float grainHeight = dot(weights,vec3(xMap.b,yMap.b,zMap.b))-.5;
  roughnessFactor += grainHeight * jblDetail.z;
  diffuseColor.rgb *= clamp(1. - grainHeight * jblFinish.y,.58,1.24);
  if (jblDetail.w > 0.) {
    roughnessFactor += (texture2D(jblPrint,jblPosition.yz*13.3).r-.5) * jblDetail.w;
  }
  vec3 pieceN = vec3(surfaceN.x,surfaceN.z,-surfaceN.y);
  #ifdef JBL_PAD
    vec3 padP=jblPosition.xzy*vec3(1000.,1000.,-1000.);
    vec3 fold=texture2D(jblFolds,padUV(padP)).rgb;
    vec2 slope=(fold.rg-vec2(.50196))*.88;
    vec3 crease=normalize(vec3(0.,-padP.z,padP.y))*slope.x+vec3(sign(padP.x)*slope.y,0.,0.);
    pieceN=normalize(pieceN+crease-pieceN*dot(crease,pieceN));
    diffuseColor.rgb*=1.-.37*fold.b;
    roughnessFactor+=.09*fold.b;
  #endif
  normal = normalize(normalMatrix * pieceN) * faceDirection;
  // Three already filters geometric curvature. Only broaden highlights
  // where the extra surface detail varies rapidly within a pixel.
  vec3 variation = fwidth(normal - nonPerturbedNormal);
  roughnessFactor = clamp(roughnessFactor + min(.15,dot(variation,variation)*.55),.07,1.);
`,A_=`
  #include <aomap_fragment>
  #ifdef USE_AOMAP
    // El atlas UV1 ya aporta oclusi\xF3n indirecta. En costuras y uniones
    // estrechas se oculta adem\xE1s una fracci\xF3n de las luces de estudio.
    reflectedLight.directDiffuse *= .78+.22*ambientOcclusion;
    reflectedLight.directSpecular *= .70+.30*ambientOcclusion;
  #endif
  // La luz de recorte y el rebote siguen llegando donde se oculta el difusor.
  reflectedLight.directDiffuse *= 1.-.64*jblShadow;
  reflectedLight.directSpecular *= 1.-.40*jblShadow;
  float bounce = jblFinish.x*(1.-.17*jblShadow);
  if (jblFinish.z > 0.) {
    // Abertura el\xEDptica de la almohadilla (50 x 68 mm) sobre la tela.
    vec2 cup = jblPosition.yz * vec2(40.,29.412);
    float edge = smoothstep(.27,1.,dot(cup,cup));
    bounce *= 1.-.56*edge;
    reflectedLight.directDiffuse *= 1.-.38*edge;
  }
  reflectedLight.indirectDiffuse *= bounce;
  reflectedLight.indirectSpecular *= bounce;
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect *= bounce;
  #endif
`;function E_(i,e,t){let n=i.name,r=p_[n],[s,a,o,l,c,h,u=i.metalness]=r||[i.color.toArray(),i.roughness,null],d=new Ut({name:n,color:new Ge(...s),roughness:a,metalness:u,specularIntensity:b_[n]??1,side:i.side,aoMap:i.aoMap,aoMapIntensity:i.aoMapIntensity});n==="acero"&&e.name.startsWith("bisagra")&&(d.roughness=.5,d.color.setRGB(.36,.36,.37));let f={jblScale:{value:e.scale.x},jblFinish:{value:new P(g_[n]??1,x_[n]??0,n==="tela"?1:0)}};n==="cuero"&&e.name.startsWith("almohadilla")&&(d.defines.JBL_PAD=1,f.jblFolds={value:t.folds}),o==="satin"&&(d.defines.JBL_PLASTIC=1);let g=!!(o&&t[o]);return g&&(f.jblDetail={value:new Ze(1e3/l,c,h,t.huella&&m_[n]||0)},f.jblSurface={value:t[o]},f.jblPrint={value:t.huella||t[o]}),d.customProgramCacheKey=()=>g?"jbl-local-relief":"jbl-local-flat",d.onBeforeCompile=v=>{Object.assign(v.uniforms,f),v.vertexShader=lp+`
      attribute float softOcclusion;
      varying float jblShadow;
      centroid varying vec3 jblPosition, jblNormal;
      uniform float jblScale;
    `+v.vertexShader.replace("#include <begin_vertex>",w_),v.fragmentShader=lp+`
      varying float jblShadow;
      centroid varying vec3 jblPosition, jblNormal;
      uniform mat3 normalMatrix;
      uniform vec3 jblFinish;
      uniform vec4 jblDetail;
      uniform sampler2D jblSurface, jblPrint;
    `+v.fragmentShader.replace("#include <normal_fragment_maps>",g?T_:"").replace("#include <aomap_fragment>",A_).replace("#include <colorspace_fragment>",`
        #include <colorspace_fragment>
        vec3 c = clamp(gl_FragColor.rgb,0.,1.);
        gl_FragColor.rgb = mix(c, c*c*(3.-2.*c),.235);
      `)},d}async function up(i){let[e,t,n]=await Promise.all([i,S_(),y_()]);M_(e,n);let r=new Map;for(let s of e.children){let a=s.name.replace(/_[DI]$/,"")+":"+s.scale.x,o=l=>{let c=a+":"+l.id;return r.has(c)||r.set(c,E_(l,s,t)),r.get(c)};s.traverse(l=>{l.isMesh&&(l.material=Array.isArray(l.material)?l.material.map(o):o(l.material),l.castShadow=l.material.name!=="pet",l.receiveShadow=!0)})}return e}var ph=i=>!/^(diafragma|bobina|iman|placa|plaquita|bateria|espuma|bafle|tornillos)(_|$)/.test(i);var R_=[-.049,.86,-.083];function hp(){let i=new Ct().setFromEuler(new qt(...R_,"ZXY"));return new P(-4,6,3).normalize().applyQuaternion(i.invert())}function C_(i,e){i.updateMatrix();let t=i.matrix.clone().invert(),n=i.geometry,r=n.attributes.position,s=new pt(new Float32Array(r.count*3),3),a=new P,o=new P;for(let l=0;l<r.count;l++){a.fromBufferAttribute(r,l),o.copy(a).multiply(i.scale);let c=rn.smootherstep(o.y,.061,.075);o.x*=e,a.lerp(o.applyMatrix4(t),c),s.setXYZ(l,a.x,a.y,a.z)}n.setAttribute("position",s),n.deleteAttribute("normal"),n.computeVertexNormals(),n.computeBoundingBox(),n.computeBoundingSphere()}function mh(i){for(let t of i.children)if(/^(vincha|acolchado|fleje)$/.test(t.name))t.scale.x*=.82;else if(/_[DI]$/.test(t.name)){let n=t.name.endsWith("_D")?1:-1,r=new P(.075*n,.077,0);t.rotation.z=-.157*n,t.position.copy(r).applyQuaternion(t.quaternion).negate().add(r),t.position.x+=r.x*(.82-1),t.name.startsWith("terminal_")&&C_(t,.82)}}var P_=`
  uniform float tintPhase,estudio,contorno,rebote,apaga;
  uniform vec4 ondas;   // centro de los anillos (x, y, z) y momento del golpe
  #if defined(JBL_CARCASA) || defined(JBL_CAP)
    uniform sampler2D molde;
  #endif
  #if defined(JBL_PLASTIC) || defined(JBL_BADGE)
    uniform float panelDrift;
  #endif
  #ifdef JBL_PALETTE
    uniform vec3 blueBase;
    uniform vec2 blueFinish;
    uniform float finishDelay;
  #endif
`,I_=`
  vec3 local=jblPosition.xzy*vec3(1000.,1000.,-1000.);
  float sheen=0.;
  #ifdef JBL_PALETTE
    if(tintPhase>0.){
      float blue=1.;
      if(tintPhase<1.){
        float curve=length(vec2(local.z,local.y*.77))*.0011;
        float height=.625-.0033*local.y+.00085*local.x-.0007*local.z;
        float front=height+curve*(1.-smoothstep(36.,78.,local.y))+finishDelay;
        float delta=mix(-.12,1.12,tintPhase)-clamp(front,.115,.90);
        blue=smoothstep(-.19,.19,delta);
        sheen=exp2(-68.*delta*delta)*smoothstep(0.,.13,min(tintPhase,1.-tintPhase));
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,blueBase,blue);
      roughnessFactor=mix(roughnessFactor,blueFinish.x,blue)-.022*sheen;
      metalnessFactor=mix(metalnessFactor,blueFinish.y,blue);
    }
  #endif
`,L_=`
  #ifdef JBL_PLASTIC
    vec3 view=normalize(vViewPosition);
    vec3 reflected=reflect(-view,normal);
    float facing=clamp(dot(normal,view),0.,1.);
    float occlusion=1.-.75*jblShadow;
    #ifdef USE_AOMAP
      occlusion*=ambientOcclusion;
    #endif
    vec3 offset=reflected-vec3(-.69+.14*panelDrift,.50,.49);
    float softKey=exp2(-dot(offset*offset,vec3(2.,3.,2.2)));
    vec3 edgeOffset=reflected-vec3(.89,.18+.18*panelDrift,-.3);
    float edgeCard=exp2(-dot(edgeOffset*edgeOffset,vec3(5.,1.85,7.)));
    float fresnel=1.-facing;
    float satin=(.009+.022*softKey)*max(0.,dot(normal,vec3(-.46,.64,.615)));
    satin+=edgeCard*(.016+.038*fresnel*fresnel);
    outgoingLight+=mix(vec3(1.,.982,.96),vec3(.78,.88,1.),tintPhase)*satin*occlusion*estudio;
  #endif
  #ifdef JBL_CUP
    float footprint=min(1.5,.5*fwidth(local.x));
    float gap=abs(abs(local.x)-61.16);
    outgoingLight*=.49+.51*smoothstep(.05-footprint,2.05+footprint,gap);
    #ifdef JBL_PAD
      float seam=abs(abs(local.x)-38.65);
      float inner=1.-smoothstep(28.,32.,length(local.yz*vec2(.818,1.)));
      outgoingLight*=1.-inner*.28*(1.-smoothstep(.18-footprint,1.3+footprint,seam));
    #endif
  #elif defined(JBL_CAP)
    float radius=length(local.yz);
    vec3 mirror=reflect(-normalize(vViewPosition),normal);
    float sweep=dot(mirror,vec3(-.11,.965,.238))+.015*local.y+.005*local.z-.37;
    float card=exp2(-4.2*sweep*sweep);
    outgoingLight*=.79+.26*card;
    outgoingLight+=vec3(.93,.96,1.)*(.024+.003*tintPhase)*card*card*(1.-.68*jblShadow)*estudio;
    float rimWidth=min(1.,.5*fwidth(radius));
    outgoingLight*=1.-.44*smoothstep(28.12-rimWidth,29.+rimWidth,radius);
  #endif
  #if defined(JBL_CARCASA) || defined(JBL_CAP)
    // Del lado de adentro se ven los nervios, las torres y sus sombras.
    float dentro=smoothstep(.15,.5,-normalize(jblNormal).x)*step(0.,local.x);
    if(dentro>0.){
      const float e=1./512.;
      #ifdef JBL_CAP
        vec2 uv=local.zy/60.+.5;
        #define NERVIO(d) (1.-texture2D(molde,vec2(.5+(uv.x+d.x)*.5,uv.y+d.y)).r)
        float hueco=texture2D(molde,vec2(.5+uv.x*.5,uv.y)).r;
        vec2 cae=vec2(NERVIO(vec2(e,0.))-NERVIO(vec2(-e,0.)),NERVIO(vec2(0.,e))-NERVIO(vec2(0.,-e)));
        float alto=0.;
      #else
        vec2 uv=local.zy*.01+.5;
        #define NERVIO(d) texture2D(molde,vec2(.5+(uv.x+d.x)*.5,uv.y+d.y)).g
        float hueco=texture2D(molde,vec2(uv.x*.5,uv.y)).b;
        vec2 cae=vec2(NERVIO(vec2(e,0.))-NERVIO(vec2(-e,0.)),NERVIO(vec2(0.,e))-NERVIO(vec2(0.,-e)));
        float alto=NERVIO(vec2(0.));
      #endif
      hueco*=hueco;
      float ladera=dot(cae,vec2(.55,-.83));       // la luz llega desde arriba
      outgoingLight*=mix(1.,hueco*(1.+1.4*ladera)*(1.+.5*alto),dentro);
      outgoingLight+=vec3(.93,.96,1.)*max(0.,ladera)*.050*dentro*estudio;
    }
  #endif
  #ifdef JBL_BADGE
    vec3 domeN=normalize(normalMatrix*vec3(sign(local.x),.0024*local.yz));
    vec3 eyeDir=normalize(vViewPosition);
    vec3 badgeRay=reflect(-eyeDir,domeN);
    float acrossLogo=-sign(local.x)*local.z;
    float sweep=9.*badgeRay.y-1.5*badgeRay.z+2.35-3.*panelDrift;
    float horizon=local.y+.12*acrossLogo+sweep*inversesqrt(1.+.032*sweep*sweep);
    float feather=1.9+min(1.8,.55*fwidth(horizon));
    float silver=(1.-smoothstep(-feather,feather,horizon))*exp2(-.003*horizon*horizon);
    float face=smoothstep(.76,.98,abs(normalize(jblNormal).x));
    float visible=smoothstep(.15,.70,dot(eyeDir,domeN))*(1.-.58*jblShadow);
    #ifdef USE_AOMAP
      visible*=.65+.35*ambientOcclusion;
    #endif
    vec3 foil=sqrt(6.8*diffuseColor.rgb);
    outgoingLight*=.22+.14*face;
    outgoingLight+=foil*(.011+.163*silver)*face*visible*estudio;
  #endif
  if(sheen>.001){
    vec3 eye=normalize(vViewPosition);
    vec3 ray=reflect(-eye,normal);
    float across=dot(ray,vec3(.34,.923,.18));
    float gloss=1.-clamp(roughnessFactor,0.,1.);
    float strip=exp2(-across*across*(5.+14.*gloss));
    float grazing=1.-clamp(dot(normal,eye),0.,1.);
    float response=.012+.074*gloss+.12*grazing*grazing+.16*metalnessFactor;
    outgoingLight+=mix(vec3(1.,.94,.86),vec3(.77,.87,1.),tintPhase)
       *sheen*response*(.14+.86*strip)*estudio;
  }
  {
    vec3 ojo=normalize(vViewPosition);
    float canto=1.-clamp(abs(dot(normal,ojo)),0.,1.);
    float abierto=1.-.6*jblShadow;
    #ifdef USE_AOMAP
      abierto*=ambientOcclusion;
    #endif
    // Dos tiras detr\xE1s del producto, una a cada lado y una arriba.
    float lado=smoothstep(.28,.92,abs(normal.x))+.85*smoothstep(.45,1.,normal.y);
    float filo=pow(canto,3.4)*min(1.,lado);
    outgoingLight+=vec3(.93,.96,1.)*filo*contorno*abierto;
    if(rebote>0.){
      // El mundo naranja se refleja de verdad: se busca qu\xE9 anillo ve cada punto.
      vec3 rayo=reflect(-ojo,normal);
      float atras=smoothstep(.12,-.45,rayo.z);
      vec3 punto=cameraPosition-vViewPosition;
      vec2 toca=punto.xy+rayo.xy*(ondas.z-punto.z)/min(rayo.z,-.12)-ondas.xy;
      float orden=log(max(length(toca),.0206)/.0206)/.157,f=fract(orden*.155-ondas.w);
      float cresta=min(f,1.-f);cresta=exp(-cresta*cresta*30.);
      float junta=smoothstep(.0,.12,abs(fract(orden)-.5)*2.-.0);
      float brillo=1.-clamp(roughnessFactor,0.,1.);
      float espejo=(.022+.06*brillo)+mix(.55,1.25,brillo)*pow(canto,4.2);
      outgoingLight+=vec3(1.,.048,.0)*atras*espejo*(.62+.75*cresta)*rebote*(.25+.75*abierto);
    }
  }
`,D_=`
  float lum=clamp(dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
  float mid=4.*lum*(1.-lum);
  vec3 printRGB=mix(gl_FragColor.rgb,vec3(.471,.473,.476),.012+.018*mid);
  printRGB+=.09*(printRGB-.50)*mid;
  gl_FragColor.rgb=clamp(printRGB,0.,1.)*(1.-apaga);
`,F_={shell:[[3092530,.53,.02],[4806257,.55,.02]],plate:[[2697515,.405,.06],[4345703,.44,.05]],leather:[[2105378,.455,0],[3161172,.49,0]],seam:[[1907743,.68,0],[2832724,.67,0]],logo:[[6777455,.32,.76],[7439522,.33,.73]],fabric:[[1842464,.84,0],[2570326,.83,0]],buttons:[[2302758,.46,.1],[3622497,.48,.11]]},N_={plate:-.025,leather:.046,fabric:.065,logo:-.035};function dp(i,e){let t=new Set;for(let n of i.children){let r=n.name.split("_")[0];n.traverse(s=>{if(!s.isMesh)return;let a=s.material;if(t.has(a))return;t.add(a);let o=a.name,l=o==="logo"?"logo":o==="hilo"?"seam":o==="cuero"?"leather":o==="tela"?"fabric":o==="tapa"?r==="tapa"?"plate":"buttons":o==="negro"?"shell":null,c={tintPhase:e.tinte,estudio:e.estudio,contorno:e.contorno,rebote:e.rebote,ondas:e.ondas,apaga:r==="tapa"||r==="logo"?{value:0}:e.apaga};if((a.defines.JBL_PLASTIC||o==="logo")&&(c.panelDrift=e.deriva),l){let[[d,f,g],[v,m,p]]=F_[l];a.color.setHex(d),a.roughness=f,a.metalness=g,a.defines.JBL_PALETTE=1,c.blueBase={value:new Ge(v)},c.blueFinish={value:new le(m,p)},c.finishDelay={value:N_[l]??0}}["almohadilla","carcasa","marco"].includes(r)&&(a.defines.JBL_CUP=1),r==="tapa"&&(a.defines.JBL_CAP=1),r==="carcasa"&&o==="negro"&&(a.defines.JBL_CARCASA=1),(a.defines.JBL_CAP||a.defines.JBL_CARCASA)&&(c.molde=e.molde),o==="logo"&&(a.defines.JBL_BADGE=1);let h=a.onBeforeCompile;a.onBeforeCompile=(d,f)=>{h(d,f),Object.assign(d.uniforms,c),d.fragmentShader=P_+d.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+I_).replace("#include <opaque_fragment>",L_+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",D_+`
#include <dithering_fragment>`)};let u=a.customProgramCacheKey();a.customProgramCacheKey=()=>u+":recorrido"})}}var{PI:Qn,cos:Fn,sin:un,hypot:fp,abs:U_,max:SS}=Math,Ka=Qn*2;function Zn(i,e=160,t=.72,n=!1){if(!n){let u=0;i.forEach(([d,f],g)=>{let[v,m]=i[(g+1)%i.length];u+=d*m-v*f}),u<0&&(i=i.slice().reverse())}let r=i.length,s=[];for(let u=0;u<r-1;u++){let[d,f]=i[u],[g,v]=i[u+1],m=fp(g-d,v-f)||1;s.push([(v-f)/m,-(g-d)/m])}let a=[],o=[],l=[],c=(u,d)=>{let[f,g]=s[u],[v,m]=s[d];if(f*v+g*m<t)return null;let p=f+v,y=g+m,_=fp(p,y);return[p/_,y/_]};for(let u=0;u<r-1;u++){let d=u>0&&c(u-1,u)||s[u],f=u<r-2&&c(u,u+1)||s[u],g=a.length/3;for(let[[v,m],[p,y]]of[[i[u],d],[i[u+1],f]])for(let _=0;_<=e;_++){let x=_/e*Ka,T=Fn(x),A=un(x);a.push(v,m*T,m*A),o.push(p,y*T,y*A)}for(let v=0;v<e;v++){let m=g+v,p=m+e+1;l.push(m,p,m+1,p,p+1,m+1)}}let h=new wt;return h.setAttribute("position",new pt(a.map(u=>u*.001),3)),h.setAttribute("normal",new pt(o,3)),h.setIndex(l),h}function pp(i){let e=0,t=0;for(let c of i)e+=c.attributes.position.count,t+=c.index.count;let n=new Float32Array(e*3),r=new Float32Array(e*3),s=new Uint32Array(t),a=0,o=0;for(let c of i){n.set(c.attributes.position.array,a*3),r.set(c.attributes.normal.array,a*3);for(let h=0;h<c.index.count;h++)s[o+h]=c.index.array[h]+a;a+=c.attributes.position.count,o+=c.index.count}let l=new wt;return l.setAttribute("position",new rt(n,3)),l.setAttribute("normal",new rt(r,3)),l.setIndex(new rt(s,1)),l}var O_=(i,e,t,n,r)=>{let s=[],a=(o,l,c,h)=>{for(let u=0;u<=4;u++){let d=c+(h-c)*u/4;s.push([o+r*Fn(d),l+r*un(d)])}};return a(e-r,t+r,0,-Qn/2),a(i+r,t+r,-Qn/2,-Qn),a(i+r,n-r,Qn,Qn/2),a(e-r,n-r,Qn/2,0),s.push(s[0]),s},z_=20.6,gh=52,Ya=7.6;function mp(i){if(i<7.9)return 62.35+.0128*i*i;if(i<9.3){let e=(i-7.9)/1.4;return 63.149+(63.62-63.149)*(e*e*(3-2*e))}if(i<17.8){let e=(i-9.3)/8.5;return 63.62-1.02*un(Qn*e)**.85}return 63.62}var B_=`
  varying vec3 vMM;
  uniform float rebote,contorno,interior,golpe;
  float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+vec2(1.),vec2(127.1,311.7))))*43758.5453);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
`;function $n(i,e,t,{relieve:n="",final:r="",vertice:s=""}={}){let a=new Ut({name:e,...t});return a.onBeforeCompile=o=>{Object.assign(o.uniforms,{rebote:i.rebote,contorno:i.contorno,interior:i.interior,golpe:i.golpe}),o.vertexShader=`varying vec3 vMM;uniform float golpe;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMM=position*1000.;`+s),o.fragmentShader=B_+`uniform mat3 normalMatrix;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
float radio=length(vMM.yz),giro=atan(vMM.z,vMM.y);float luzPropia=1.;vec3 brasa=vec3(0.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+n).replace("#include <clearcoat_normal_fragment_maps>",`#ifdef USE_CLEARCOAT
clearcoatNormal=normal;
#endif`).replace("#include <opaque_fragment>",`
        float canto=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
        ${r}
        outgoingLight*=luzPropia*interior*(1.-.62*golpe);
        outgoingLight+=brasa;
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"parlante-"+e,a}function gp(i,{movil:e=!1}={}){let t=e?128:224,n=[];for(let B=0;B<=(e?56:88);B++)n.push([0,18.9*B/(e?56:88)]);for(let B of n)B[0]=mp(B[1]);let r=Zn(n.reverse(),t,-2,!0),s=$n(i,"membrana",{color:1842208,metalness:0,roughness:.3,transparent:!0,depthWrite:!1,side:Vt,clearcoat:.55,clearcoatRoughness:.13,specularIntensity:1,ior:1.62},{vertice:`
      {float rr=length(position.yz)*1000.;transformed.x-=golpe*.0011*(1.-smoothstep(9.,17.6,rr));}`,relieve:`
      vec3 radial=normalize(vec3(0.,vMM.yz)+vec3(0.,1e-5,0.)),tangente=vec3(0.,-radial.z,radial.y);
      float zona=smoothstep(9.9,11.2,radio)*(1.-smoothstep(15.9,17.3,radio));
      // Los pliegues salen tangentes a la bobina, como en un parlante de verdad.
      float rt=max(radio,${(Ya+.05).toFixed(2)}),fase=${gh}.*(giro-acos(${Ya.toFixed(2)}/rt));
      float onda=sin(fase),pend=cos(fase)+.35*cos(2.*fase);
      float ancho=fwidth(fase);float nitido=1.-smoothstep(1.2,2.8,ancho);
      float ds=pend*${gh}./radio,dr=-pend*${gh}.*${Ya.toFixed(2)}/(rt*sqrt(max(.2,rt*rt-${(Ya*Ya).toFixed(2)})));
      vec3 dn=(tangente*ds+radial*dr)*.088*zona*nitido;
      // Tres escalones finos en el domo y el cord\xF3n de pegamento.
      dn+=radial*(.34*exp(-pow((radio-5.2)/.20,2.))-.34*exp(-pow((radio-5.7)/.20,2.)));
      dn+=radial*(.9*exp(-pow((radio-8.35)/.22,2.))-.9*exp(-pow((radio-9.1)/.24,2.)));
      vec3 haciaVista=normalize(normalMatrix*dn+vec3(1e-6))*length(dn);
      normal=normalize(normal-haciaVista);`,final:`
      // Interferencia de pel\xEDcula delgada: vira apenas del \xE1mbar al violeta y al verde.
      float espesor=fract(.34+.9*canto+.07*sin(fase)*zona+.10*ruido(vMM.yz*.22)+radio*.021);
      vec3 iris=mix(vec3(1.,.74,.50),vec3(1.,.56,.62),smoothstep(0.,.38,espesor));
      iris=mix(iris,vec3(.58,.62,1.),smoothstep(.34,.70,espesor));
      iris=mix(iris,vec3(1.,.74,.50),smoothstep(.74,1.,espesor));
      // La pel\xEDcula refleja poco: se tiene que ver el motor de atr\xE1s.
      vec3 crudo=outgoingLight*(.55+.45*pow(canto,1.6))*(1.-.55*golpe);
      crudo=crudo/(1.+.55*crudo);
      float lum=dot(crudo,vec3(.3,.5,.2));
      outgoingLight=mix(crudo,lum*iris*1.32,.50+.25*canto);
      outgoingLight*=mix(1.,.45,zona*smoothstep(.5,-1.,onda)*nitido);
      // Cord\xF3n de pegamento y borde pegado: ah\xED la pel\xEDcula es opaca.
      float cola=exp(-pow((radio-8.72)/.42,2.)),borde=smoothstep(17.7,18.3,radio);
      float denso=.12+.30*pow(canto,1.3)+.16*zona*(.5-.5*onda)*nitido+.40*cola+.5*borde;
      // Con el golpe la luz sale de la bobina y se reparte por los pliegues.
      float cerca=exp(-abs(radio-8.7)*.42),llega=exp(-max(0.,radio-8.7)*.15)*step(8.7,radio)+step(radio,8.7)*exp(-(8.7-radio)*.30);
      float late=golpe*(1.05*cerca+.46*llega*(1.-borde)*mix(1.,.18+.82*smoothstep(-.6,1.,sin(fase+.9)),zona*nitido));
      brasa=vec3(1.,.078,.0)*late*1.25+vec3(1.,.26,.05)*pow(golpe*cerca,4.)*1.0;
      brasa+=vec3(1.,.078,.0)*pow(canto,2.)*rebote*.30;
      float brilla=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b)*interior;
      diffuseColor.a=clamp(denso+brilla*.95+late*.5,0.,1.);`}),a=new nt(r,s);a.renderOrder=3;let o=Zn(O_(62.75,64.5,18.25,z_,.34),t),l=$n(i,"aro",{color:1447450,metalness:.9,roughness:.4},{relieve:`
      {vec3 radial=normalize(vec3(0.,vMM.yz));float linea=sin(radio*58.)*(1.-smoothstep(.25,.7,fwidth(radio)*9.));normal=normalize(normal+normalMatrix*radial*linea*.045);}`,final:`
      luzPropia=mix(.45,1.,smoothstep(18.25,18.8,radio));
      brasa=vec3(1.,.078,.0)*golpe*.34*smoothstep(18.85,18.25,radio)+vec3(1.,.078,.0)*pow(canto,1.8)*rebote*.7;`}),c=new nt(o,l),h=[];for(let B of[0,1]){let Y=[],te=B*Qn+.5;for(let ce=0;ce<=26;ce++){let we=ce/26,fe=8.8+(18.4-8.8)*we,Pe=te+1.15*we+.16*un(we*Qn*2);Y.push(new P((mp(fe)+.16)*.001,fe*Fn(Pe)*.001,fe*un(Pe)*.001))}h.push(new Ca(new hs(Y),60,85e-6,7))}let u=$n(i,"cobre",{color:14715466,metalness:1,roughness:.24},{final:"brasa=vec3(1.,.078,.0)*golpe*.9;"}),d=new nt(pp(h),u),f=new Et;f.name="diafragma_D",f.add(c,d,a);let g=[],v=26;for(let B=0;B<=v*6;B++){let Y=B/6;g.push([64.25+Y*.115,8.42+.052*U_(un(Y*Qn))])}let m=Zn([[67.24,8.18],[67.24,8.42],...g.slice().reverse(),[64.25,8.18],[67.24,8.18]],t,.2),p=$n(i,"bobinado",{color:14251567,metalness:1,roughness:.25},{final:`
      // Entre vuelta y vuelta casi no entra luz.
      float v=abs(sin((vMM.x-64.25)/.115*3.14159));float vf=1.-smoothstep(.3,.9,fwidth(vMM.x)/.115);
      luzPropia=mix(1.,.25+.85*v,vf);
      brasa=vec3(1.,.078,.0)*golpe*(1.2+.6*v)+vec3(1.,.34,.08)*pow(golpe,3.)*1.0;`}),y=$n(i,"forma",{color:9060104,metalness:.35,roughness:.34,transparent:!0,opacity:.9,side:Vt,clearcoat:.3,clearcoatRoughness:.2},{final:"brasa=vec3(1.,.078,.0)*golpe*1.1;"}),_=new Et;_.name="bobina_D",_.add(new nt(m,p),new nt(Zn([[67.5,8.14],[63.62,8.14]],t,.72,!0),y));let T=$n(i,"acero-torneado",{color:11449016,metalness:1,roughness:.23},{relieve:`
      {
        // Marcas de torno: anillos fin\xEDsimos, con alguna m\xE1s profunda.
        vec3 radial=normalize(vec3(0.,vMM.yz)+vec3(0.,1e-5,0.));
        float f=1.-smoothstep(.25,.8,fwidth(radio)*7.);
        float t=sin(radio*44.)*.5+sin(radio*17.3+1.)*.35+(ruido(vec2(radio*9.,3.))-.5)*1.2;
        normal=normalize(normal+normalMatrix*radial*t*.040*f);
      }`,final:`
      vec3 tang=normalize(normalMatrix*vec3(0.,-vMM.z,vMM.y)),mira=normalize(vViewPosition);
      float tm=dot(tang,normalize(mira+vec3(-.42,.62,.5)));float tn=dot(tang,normalize(mira+vec3(.7,.1,.4)));
      outgoingLight+=vec3(1.,.97,.93)*(.55*pow(1.-tm*tm,60.)+.22*pow(1.-tn*tn,90.))*smoothstep(.5,1.,abs(normal.z));
      luzPropia=mix(.12,1.,smoothstep(68.2,64.9,vMM.x))*mix(1.,.55,smoothstep(6.9,7.55,radio)*step(radio,7.7));
      float gap=exp(-abs(radio-8.35)*1.05);
      brasa=vec3(1.,.078,.0)*golpe*(1.25*gap+.04)+vec3(1.,.078,.0)*pow(canto,2.)*rebote*.4;`}),A=Zn([[66,0],[65.2,.9],[65.2,1.35],[64.86,1.62],[64.72,1.8],[64.72,7.25],[64.8,7.46],[64.98,7.58],[66.1,7.58]],t,.9),C=Zn([[68.4,7.4],[68.4,9.35],[64.92,9.35],[64.74,9.52],[64.74,10.12],[64.9,10.32],[65.4,10.32],[69.1,10.32],[69.3,10.1],[69.3,0]],t,.9),R=$n(i,"neodimio",{color:9409176,metalness:1,roughness:.16},{final:"luzPropia=.4;brasa=vec3(1.,.078,.0)*golpe*.7;"}),b=Zn([[68.4,7.4],[66.1,7.4]],t,.72,!0),S=Zn([[64.5,0],[64.52,.55],[64.62,.82],[64.8,.95],[65.3,.95]],48,.5),I=$n(i,"bronce",{color:13211212,metalness:1,roughness:.22},{final:"brasa=vec3(1.,.078,.0)*golpe*.08;"}),D=new ds;D.absarc(0,0,20.45,0,Ka,!1);let F=new Gi;F.absarc(0,0,10.5,0,Ka,!0),D.holes.push(F);for(let B=0;B<16;B++){let Y=B/16*Ka-.128,te=B/16*Ka+.128,ce=new Gi,we=12.3,fe=16.4,Pe=.55;ce.absarc(0,0,fe,Y+Pe/fe,te-Pe/fe,!1),ce.quadraticCurveTo(fe*Fn(te),fe*un(te),(fe-Pe)*Fn(te),(fe-Pe)*un(te)),ce.lineTo((we+Pe)*Fn(te),(we+Pe)*un(te)),ce.quadraticCurveTo(we*Fn(te),we*un(te),we*Fn(te-Pe/we),we*un(te-Pe/we)),ce.absarc(0,0,we,te-Pe/we,Y+Pe/we,!0),ce.quadraticCurveTo(we*Fn(Y),we*un(Y),(we+Pe)*Fn(Y),(we+Pe)*un(Y)),ce.lineTo((fe-Pe)*Fn(Y),(fe-Pe)*un(Y)),ce.quadraticCurveTo(fe*Fn(Y),fe*un(Y),fe*Fn(Y+Pe/fe),fe*un(Y+Pe/fe)),D.holes.push(ce)}let k=new Ra(D,{depth:1,bevelEnabled:!0,bevelThickness:.16,bevelSize:.16,bevelSegments:2,curveSegments:e?48:96,steps:1});k.applyMatrix4(new Fe().makeBasis(new P(0,1,0),new P(0,0,1),new P(1,0,0))),k.translate(64.86,0,0),k.scale(.001,.001,.001);let H=$n(i,"canasto",{color:855311,metalness:.05,roughness:.46,clearcoat:.22,clearcoatRoughness:.38},{relieve:`
      {vec2 g=vMM.yz*22.;float f=1.-smoothstep(.3,1.,fwidth(vMM.y)*22.);normal=normalize(normal+vec3(ruido(g)-.5,ruido(g+37.)-.5,0.)*.10*f);}`,final:`
      // Sombra que dejan la copa de acero, el aro y las propias ventanas.
      float cerca=exp(-(radio-10.4)*1.5),fuera=exp(-(18.7-radio)*.9)*step(radio,18.7);
      luzPropia=(1.-.75*cerca)*(1.-.62*clamp(fuera,0.,1.))*mix(.28,1.,smoothstep(65.6,64.8,vMM.x));
      brasa=vec3(1.,.078,.0)*golpe*(.85*exp(-(radio-9.6)*.42)+.07)*(.5+.5*smoothstep(65.6,64.8,vMM.x))+vec3(1.,.078,.0)*pow(canto,1.8)*rebote*.5;`}),N=$n(i,"fieltro",{color:4933443,metalness:0,roughness:.95},{relieve:`
      {vec2 t=vMM.yz*7.5;vec2 c=fract(t)-.5;float f=1.-smoothstep(.3,1.1,fwidth(t.x));normal=normalize(normal+vec3(c.x*step(abs(c.y),abs(c.x)),c.y*step(abs(c.x),abs(c.y)),0.)*.9*f);}`,final:`
      {vec2 t=vMM.yz*7.5;vec2 c=abs(fract(t)-.5);float f=1.-smoothstep(.3,1.1,fwidth(t.x));
      float trama=mix(.75,.45+.75*smoothstep(.5,.2,max(c.x,c.y)),f);
      float k=radio*.5;float a=fract(giro/6.2832*16.+.5)-.5;float borde=min(min(radio-12.3,16.4-radio),(.128*16./6.2832-abs(a))*6.2832/16.*radio);
      luzPropia=trama*mix(.12,.85,smoothstep(0.,1.3,borde));}
      brasa=vec3(1.,.078,.0)*golpe*.45*luzPropia*exp(-(radio-12.)*.22);`}),j=new Et;return j.name="iman_D",j.add(new nt(pp([A,C]),T),new nt(b,R),new nt(S,I),new nt(k,H),new nt(Zn([[65.95,20.3],[65.95,10.4]],t,.72,!0),N),new nt(Zn([[67.2,10.3],[67.2,20.45]],96,.72,!0),$n(i,"respaldo",{color:1381655,roughness:.5,metalness:.1}))),j.add(new nt(Zn([[67.2,20.45],[64.9,20.45]],t,.72,!0),H)),[f,_,j]}var k_=`
  uniform sampler2D grano;uniform float escala;
  // Las piezas vienen cuantizadas y con escala propia: ac\xE1 se compensa.
  vec3 aVista(vec3 v){return normalMatrix*v*escala*.001;}
  vec3 azar(vec3 q,vec3 n,float f){vec2 u=abs(n.x)>.5?q.zy:abs(n.y)>.5?q.xz:q.xy;return texture2D(grano,u*f).rgb-.5;}
`;function V_(){let e=new Uint8Array(65536),t=92171;for(let r=0;r<e.length;r++)t=Math.imul(t,1664525)+1013904223>>>0,e[r]=t>>>24;let n=new tn(e,128,128);return n.wrapS=n.wrapT=Zt,n.generateMipmaps=!0,n.minFilter=Lt,n.magFilter=St,n.anisotropy=4,n.needsUpdate=!0,n}var bp={placa:{color:727571,metalness:.1,roughness:.4,clearcoat:.55,clearcoatRoughness:.28},oro:{color:14724170,metalness:1,roughness:.24},acero:{color:12172739,metalness:1,roughness:.25},ceram:{color:11045990,metalness:0,roughness:.42},chip:{color:657932,metalness:0,roughness:.5},hueco:{color:263172,metalness:0,roughness:.9},tornillo:{color:10132899,metalness:1,roughness:.26},blanco:{color:10263188,metalness:0,roughness:.5},tinta:{color:789518,metalness:0,roughness:.6},kapton:{color:12085519,metalness:.25,roughness:.24},rojo:{color:10097680,metalness:0,roughness:.38},azul:{color:1456783,metalness:0,roughness:.38},plastico:{color:1250069,metalness:0,roughness:.6}},Yi={plastico:i=>({neutro:.92,normal:`
      {
        vec2 uv=q.zy*.01+.5;float e=1./512.;
        #if ${i}==0
          vec2 r=vec2(texture2D(molde,vec2(.5+(uv.x+e)*.5,uv.y)).b-texture2D(molde,vec2(.5+(uv.x-e)*.5,uv.y)).b,texture2D(molde,vec2(.5+uv.x*.5,uv.y+e)).b-texture2D(molde,vec2(.5+uv.x*.5,uv.y-e)).b);
          normal=normalize(normal-aVista(vec3(0.,r.y,r.x))*1.5*frente);
        #endif
        // Textura de molde: un grano fino y otro m\xE1s ancho encima.
        normal=normalize(normal+aVista(azar(q,nO,.031)*.11+azar(q,nO,.009)*.018));
      }`,luz:`
      vec2 uv=q.zy*.01+.5;
      ao=mix(.82,texture2D(molde,vec2(uv.x*.5,uv.y)).${["r","g","b"][i]},frente);
      ao*=ao;
      // Luz cenital pareja, para que se lean la forma y los nervios.
      suma+=vec3(.0125,.0126,.0130)*(.30+.70*smoothstep(-46.,46.,q.y))*frente*ao;`}),tapa:{neutro:.9,normal:"normal=normalize(normal+aVista(azar(q,nO,.031)*.16));",luz:"vec2 uv=q.zy/60.+.5;ao=mix(.8,texture2D(molde,vec2(.5+uv.x*.5,uv.y)).r,frente);ao*=ao*ao;"},placa:{neutro:.8,normal:`
      float cara=smoothstep(.5,.8,nO.x);
      vec2 uP=vec2(.5-q.z/58.,.5+q.y/58.);vec4 P=texture2D(placa,uP);
      {
        float e=1./1024.;
        vec2 r=vec2(texture2D(placa,uP+vec2(e,0.)).g-texture2D(placa,uP-vec2(e,0.)).g,texture2D(placa,uP+vec2(0.,e)).g-texture2D(placa,uP-vec2(0.,e)).g);
        normal=normalize(normal-aVista(vec3(0.,r.y,-r.x))*2.6*cara);
        // Trama de fibra de vidrio debajo de la m\xE1scara.
        vec2 t=q.yz*3.6;float f=1.-smoothstep(.25,.8,fwidth(t.x));
        normal=normalize(normal+aVista(vec3(0.,sin(t.x*6.283)*step(.5,fract(t.y*.5)),sin(t.y*6.283)*step(.5,fract(t.x*.5))))*.045*f*cara);
      }`,luz:`
      ao=mix(.7,P.r,cara);
      float pista=smoothstep(.62,.92,P.g),masa=smoothstep(.2,.45,P.g)*(1.-pista);
      vec3 mira=normalize(vViewPosition),rayo=reflect(-mira,normal);
      float brillo2=pow(max(0.,dot(rayo,normalize(vec3(-.35,.55,.76)))),14.);
      tinte=mix(vec3(.55),vec3(.92,.98,.84),masa);
      suma+=cara*(masa*vec3(.005,.0075,.0055)+pista*vec3(.040,.033,.017)+(masa*.30+pista)*brillo2*vec3(.34,.27,.15))*(.4+.6*ao);
      suma+=cara*P.b*vec3(.50,.50,.48)*(.35+.65*ao);
      // El canto muestra el material de la placa.
      suma+=(1.-cara)*step(abs(nO.x),.5)*vec3(.050,.046,.020);`},chip:{neutro:.8,normal:"normal=normalize(normal+aVista(azar(q,nO,.05)*.14));",luz:`
      vec4 P=texture2D(placa,vec2(.5-q.z/58.,.5+q.y/58.));
      ao=mix(P.r,1.,smoothstep(73.7,74.5,q.x));
      suma+=smoothstep(.7,.95,nO.x)*P.b*vec3(.20,.20,.195);`},suelto:{normal:"",luz:"ao=mix(texture2D(placa,vec2(.5-q.z/58.,.5+q.y/58.)).r,1.,smoothstep(73.6,74.6,q.x));ao=.25+.75*ao;"},libre:{normal:"",luz:""}},H_="if(q.x<74.3&&((q.z>-5.1&&q.z<5.1&&q.y>11.4&&q.y<21.7)||(q.z>-6.1&&q.z<2.1&&q.y>-22.1&&q.y<-13.8)))discard;",G_=(i,e,t)=>i<61.02&&Math.abs(t)<1.15&&e<-.4&&e>-22.6;function W_(i,e){let t=i.attributes.position,n=i.index,r=[];for(let s=0;s<n.count;s+=3){let a=[n.getX(s),n.getX(s+1),n.getX(s+2)];a.every(o=>G_(t.getX(o)*e,t.getY(o)*e,t.getZ(o)*e))||r.push(...a)}return i.setIndex(r),i}async function xp(i,e,t){let n=async f=>{let g=await new Yn().loadAsync(f).catch(()=>null);if(g)return g.colorSpace=Ln,g.anisotropy=4,g;let v=new tn(new Uint8Array([255,0,0,255]),1,1);return v.needsUpdate=!0,v},[r,s]=await Promise.all([n("media/recorrido/placa.webp"),n("media/recorrido/plasticos.webp")]),a=new Map,o=V_(),l=(f,g,v,m,p="")=>{let y=v+m.toFixed(6);if(a.has(y))return a.get(y);let _=new Ut({name:v,side:Vt,...bp[f]});return _.onBeforeCompile=x=>{Object.assign(x.uniforms,{placa:{value:r},molde:{value:s},grano:{value:o},escala:{value:m},rebote:t.rebote,interior:t.interior,estudio:t.estudio,golpe:t.golpe}),x.vertexShader=`uniform float escala;varying vec3 q0,n0;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
q0=position*escala;n0=normal;`),x.fragmentShader="#define NEUTRO "+(g.neutro||0).toFixed(2)+`
uniform sampler2D placa,molde;uniform float rebote,interior,estudio,golpe;uniform mat3 normalMatrix;varying vec3 q0,n0;
`+k_+x.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
vec3 q=q0,nO=normalize(n0);float frente=smoothstep(.35,.75,-nO.x);`+p).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+g.normal).replace("#include <clearcoat_normal_fragment_maps>",`#ifdef USE_CLEARCOAT
clearcoatNormal=normal;
#endif`).replace("#include <opaque_fragment>",`
          {
            float ao=1.;vec3 tinte=vec3(1.),suma=vec3(0.);
            ${g.luz}
            vec3 ojo=normalize(vViewPosition);float canto=1.-clamp(abs(dot(normal,ojo)),0.,1.);
            // En caras tan planas el reflejo c\xE1lido del estudio se ve\xEDa como una mancha: se neutraliza.
            float gris=dot(outgoingLight,vec3(.30,.52,.18));
            outgoingLight=mix(outgoingLight,vec3(1.,.99,.975)*gris/(1.+gris*NEUTRO*3.),NEUTRO);
            outgoingLight=outgoingLight*tinte*ao+suma;
            // La misma ventana y la misma tira lateral que iluminan el exterior.
            vec3 r=reflect(-ojo,normal),a=r-vec3(-.66,.50,.52),b=r-vec3(.89,.12,-.3);
            float ventana=exp2(-dot(a*a,vec3(2.,3.,2.2))),tira=exp2(-dot(b*b,vec3(5.,1.85,7.)));
            outgoingLight+=vec3(1.,.985,.96)*(.020*ventana+.05*tira*canto*canto)*ao*estudio;
            outgoingLight*=interior*(1.-.4*golpe);
            outgoingLight+=vec3(1.,.078,0.)*pow(canto,2.2)*rebote*.8*(.4+.6*ao);
          }
          #include <opaque_fragment>`)},_.customProgramCacheKey=()=>"interior-"+v,a.set(y,_),_},c=(f,g)=>{if(!f)return;let v=f.name.replace(/_[DI]$/,"");f.traverse(m=>{if(!m.isMesh)return;let p=g(m.material.name);if(!p)return;let[y,_,x,T]=p,A=f.scale.x*1e3;if(T){let C=m.geometry.clone();m.geometry=jf(v==="bafle"?W_(C,A):C,.55)}m.material=l(y,_,v+"-"+m.material.name,A,x)})},h={bafle:0,marco:1};for(let f of["bafle","marco"])c((f==="marco"?e:i).getObjectByName(f+"_D"),g=>g==="interno"?["plastico",Yi.plastico(h[f]),"",!0]:g==="hueco"?["hueco",Yi.libre]:null);c(e.getObjectByName("tapa_D"),f=>f==="interno"?["plastico",Yi.tapa,"",!0]:null),c(i.getObjectByName("tornillos_D"),f=>[f==="hueco"?"hueco":"tornillo",Yi.libre]);let u=i.getObjectByName("placa_D");c(u,f=>f==="pcb"?["placa",Yi.placa,"",!0]:f==="chip"?["chip",Yi.chip,"",!0]:f==="blanco"||f==="tinta"?[f,Yi.suelto,H_]:f==="pista"?null:[bp[f]?f:"acero",Yi.suelto]);let d=[];return u?.traverse(f=>{f.isMesh&&f.material.name==="pista"&&d.push(f)}),d.forEach(f=>f.removeFromParent()),t.molde.value=s,{placa:r,molde:s}}var vp=`
  uniform float uT,uR0,uQ,uFlujo,uAmp,uPaso,uFrente,uSilencio,uCresta;
  float pulso(float x){float f=fract(x*uPaso-uT),d=min(f,1.-f);return exp(-d*d*34.);}
  // Altura de un anillo seg\xFAn cu\xE1nto creci\xF3. \xABx\xBB es su orden contado desde la membrana.
  float alto(float x){
    float f=fract(x*uPaso-uT),d=min(f,1.-f),cola=1.-f;
    float h=exp(-d*d*22.)+.24*smoothstep(0.,.12,cola)*sin(cola*12.566)*exp(-cola*3.);
    h*=smoothstep(-1.,2.6,x)*(.42+.58*smoothstep(0.,9.,x))*exp(-max(0.,x-10.)*.09)*uAmp;
    float a=(x-uFrente)/1.5,b=(x-uSilencio)/1.5;
    h+=uCresta*exp(-a*a)*step(uFrente,60.);
    h+=uCresta*1.25*exp(-b*b)-.05*smoothstep(uSilencio+.4,uSilencio-2.4,x);
    return h;
  }
  float radio(float x){return x<0.?uR0:uR0*pow(uQ,x);}
`;function _p({movil:i=!1}={}){let e={uT:{value:0},uR0:{value:.0206},uQ:{value:1.17},uFlujo:{value:0},uAmp:{value:.01},uPaso:{value:.155},uFrente:{value:99},uSilencio:{value:-99},uCresta:{value:0},uLuz:{value:1},uGira:{value:0},uCalma:{value:new Ze(-.55,0,.6,.7)},uCalmaK:{value:0},uPantalla:{value:new le(1,1)},uSombra:{value:null},uSombraMat:{value:new Fe},uSombraK:{value:0}},t=i?23:27,n=i?144:230,r=[[-1,-1],[-1,0],[-1,.34],[-1,.67],[-1,1],[1,1],[1,.67],[1,.34],[1,0],[1,-1]],s=r.length,a=[],o=[],l=[];for(let D=-1;D<t;D++)for(let F=0;F<s;F++)for(let k=0;k<=n;k++){let H=k/n*Math.PI*2;a.push(Math.cos(H),Math.sin(H),D),o.push(...r[F])}for(let D=0;D<=t;D++)for(let F=0;F<s-1;F++)for(let k=0;k<n;k++){let H=(D*s+F)*(n+1)+k,N=H+n+1;l.push(H,N,H+1,N,N+1,H+1)}let c=new wt;c.setAttribute("position",new pt(a,3)),c.setAttribute("perfil",new pt(o,2)),c.setIndex(l);let h=new yt({uniforms:e,toneMapped:!1,vertexShader:vp+`
      attribute vec2 perfil;
      varying vec3 vM,vN,vL;varying vec4 vA;varying vec2 vP;
      // Todo lo que es igual en el anillo entero se calcula ac\xE1: alturas y radios vecinos.
      flat varying vec4 vH,vR,vG;
      void main(){
        float x=position.z+fract(uFlujo),ri=radio(x),ro=uR0*pow(uQ,x+1.),an=ro-ri;
        float junta=min(an*.018,.0007)+.00004,b=min(.0019,an*.16);
        float z=alto(x),psi=max(0.,perfil.y)*1.5707963,c=cos(psi),s=sin(psi);
        float r=perfil.x<0.?ri+junta+b*(1.-c):ro-junta-b*(1.-c);
        float zz=perfil.y<0.?-.06:z-b+b*s;
        vP=position.xy*r;
        vec4 m=modelMatrix*vec4(vP,zz,1.);
        vM=m.xyz;vL=vec3(position.xy*perfil.x*c,s);vN=mat3(modelMatrix)*vL;
        vA=vec4(x,zz,z-zz,0.);
        vH=vec4(alto(x-1.),alto(x+1.),alto(x-2.),alto(x+2.));
        vR=vec4(ri,ro,radio(x-1.),ro*uQ);
        vG=vec4(pulso(x),pulso(x-1.),pulso(x+1.),0.);
        gl_Position=projectionMatrix*viewMatrix*m;
      }`,fragmentShader:`
      uniform float uFrente,uSilencio,uCresta,uLuz,uGira,uSombraK,uCalmaK;
      uniform vec4 uCalma;uniform vec2 uPantalla;uniform sampler2D uSombra;uniform mat4 uSombraMat;uniform mat4 modelMatrix;
      varying vec3 vM,vN,vL;varying vec4 vA;varying vec2 vP;
      flat varying vec4 vH,vR,vG;
      float caja(vec2 p,vec2 c,vec2 m,float s){vec2 q=abs(p-c)-m;return (1.-smoothstep(-s,s,q.x))*(1.-smoothstep(-s,s,q.y));}
      // Luz que llega a un punto a la altura z0 pasando por encima de un anillo vecino.
      float tapa(vec2 p,vec2 d,float sube,float z0,float R,float Z,float lado){
        float b=dot(p,d),q=b*b-dot(p,p)+R*R;
        if(q<0.)return 1.;
        float t=-b+lado*sqrt(q);
        if(t<0.)return 1.;
        return smoothstep(-.0005-.20*t,.0002+.26*t,z0+t*sube-Z);
      }
      void main(){
        vec3 n=normalize(vN),v=normalize(cameraPosition-vM);
        float plano=normalize(vL).z;                // 1 en la tapa, 0 en la pared
        float x=vA.x,z0=vA.y,r=length(vP);
        vec3 L=normalize(vec3(-.48,.60,.64));
        vec3 l=normalize(L*mat3(modelMatrix));      // la luz, vista desde los anillos
        vec2 d=normalize(l.xy);float sube=max(.15,l.z)/length(l.xy);
        float s=tapa(vP,d,sube,z0,vR.x,vH.x,-1.);
        s=min(s,tapa(vP,d,sube,z0,vR.z,vH.z,-1.));
        s=min(s,tapa(vP,d,sube,z0,vR.y,vH.y,1.));
        s=min(s,tapa(vP,d,sube,z0,vR.w,vH.w,1.));
        // Cielo visible: lo tapan las paredes de los dos vecinos.
        float di=r-vR.x+.0004,de=vR.y-r+.0004,ai=max(0.,vH.x-z0),ae=max(0.,vH.y-z0);
        float ao=(.5+.5*di/sqrt(di*di+ai*ai))*(.5+.5*de/sqrt(de*de+ae*ae));ao*=ao;
        // Detr\xE1s del texto el fondo se calma: juntas m\xE1s claras y sombras m\xE1s suaves.
        vec2 ndc=gl_FragCoord.xy/uPantalla*2.-1.;
        float calma=uCalmaK*(1.-smoothstep(.55,1.25,length((ndc-uCalma.xy)/uCalma.zw)));
        // Sombra del auricular
        float som=1.;
        if(uSombraK>0.){
          vec4 q=uSombraMat*vec4(vM,1.);vec2 c=q.xy*.5+.5;float a=0.;
          if(all(greaterThan(c,vec2(0.)))&&all(lessThan(c,vec2(1.)))){
            float gira=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;
            for(int i=0;i<9;i++){float g=float(i)*2.4+gira,k=sqrt((float(i)+.5)/9.)*.034;a+=textureLod(uSombra,c+vec2(cos(g),sin(g))*k,3.).a;}
            vec2 b=smoothstep(vec2(0.),vec2(.1),c)*smoothstep(vec2(0.),vec2(.1),1.-c);
            a*=b.x*b.y/9.;
          }
          som=1.-a*uSombraK;
        }
        vec3 R=reflect(-v,n);
        float F=pow(1.-max(0.,dot(n,v)),5.),pared=smoothstep(.9,.2,plano),filo=smoothstep(.985,.60,plano)*smoothstep(.12,.5,plano);
        // Surcos finos, como los de un disco: abren el brillo en abanico.
        vec3 tang=normalize(vec3(-vP.y,vP.x,0.)),mitad=normalize(normalize(L+v)*mat3(modelMatrix));
        float cg=cos(uGira),sg=sin(uGira);
        float tm=dot(tang.xy,mat2(cg,sg,-sg,cg)*mitad.xy);
        float abanico=pow(max(0.,1.-tm*tm),26.);
        const float paso=.0011;float w=fwidth(r)/paso;
        float surco=(.5+.5*sin(r/paso*6.2832))*(1.-smoothstep(.18,.55,w));
        float lejos=smoothstep(.10,.46,r);
        float difusor=caja(R.xy,vec2(-.60,.62),vec2(.36,.30),.10)*step(0.,R.z+.5);

        // ----- naranja -----
        float dl=max(0.,dot(n,L));
        vec3 base=vec3(1.,.0331,0.);
        float claro=mix(s,1.,calma*.75),ao2=mix(ao,1.,calma*.6);
        vec3 nar=base*(.17*ao2+1.01*dl/.64*mix(.10,1.,claro)*mix(.40,1.,ao2));
        nar=mix(nar*vec3(.86,.30,.2),nar,smoothstep(.10,.75,claro*ao2*dl/.64));
        // En la zona de lectura las juntas quedan naranja oscuro, no negras.
        nar=mix(nar,max(nar,base*.46),calma);
        nar*=mix(1.05,.70,lejos)*mix(.20,1.,som);
        nar+=vec3(1.,.20,.055)*.30*abanico*(.55+.45*surco)*smoothstep(.55,1.,plano)*(1.-.6*lejos)*claro*som;
        nar+=vec3(1.,.62,.42)*difusor*(filo*.55+.05+.8*F)*mix(.2,1.,claro)*som*(1.-calma*.7);
        nar+=vec3(1.,.12,.02)*F*.30*ao;

        // ----- negro, con luz por debajo -----
        float hondo=vA.z;                          // cu\xE1nto baja la pared desde su tapa
        float luz=uLuz*(1.-.80*calma);
        vec3 neg=vec3(.0055,.0052,.0052)*(.3+dl)*ao;
        neg+=vec3(.75,.82,1.)*(.011*abanico*(.5+.5*surco)*smoothstep(.6,1.,plano)+.060*difusor*filo+.02*F);
        // Las paredes son la fuente. Las tapas vecinas reciben su resplandor.
        float fuente=(vG.x*.92+.08)*smoothstep(.0002,.0045,hondo)*exp(-hondo*28.);
        vec3 fuego=vec3(1.,.062,.0)*fuente*pared*2.0+vec3(1.,.27,.045)*fuente*fuente*pared*.95;
        float recibe=ai/(ai+di*1.6+.0008)*(vG.y+.05)*exp(-di*150.)+ae/(ae+de*1.6+.0008)*(vG.z+.05)*exp(-de*150.);
        fuego+=vec3(1.,.050,.0)*recibe*.80*smoothstep(.3,1.,plano);
        fuego+=vec3(1.,.090,.004)*filo*(vG.x*.7+.02);
        neg=(neg*min(1.,uLuz*1.5)+fuego*luz)*mix(1.,.45,lejos);

        float m=1.-smoothstep(uFrente-.5,uFrente+.5,x);
        vec3 col=mix(neg,nar,m);
        // En el frente, el anillo se pone al rojo vivo.
        float a=(x-uFrente)/1.0;
        col+=vec3(1.,.13,.01)*exp(-a*a)*uCresta*30.*(.10+max(pared,filo))*step(uFrente,60.);
        // El silencio: cada anillo se hunde y se apaga.
        float bb=(x-uSilencio)/1.0;
        col+=vec3(1.,.15,.015)*exp(-bb*bb)*(pared*.9+filo*.7+.05)*step(-50.,uSilencio);
        col*=1.-smoothstep(uSilencio-.1,uSilencio-2.2,x);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}),u=new nt(c,h);u.frustumCulled=!1;let d=new Et;d.name="anillos",d.add(u);let f=i?900:2600,g=new Float32Array(f*3),v=new Float32Array(f*2),m=720,p=()=>(m=Math.imul(1664525,m)+1013904223>>>0)/4294967296;for(let D=0;D<f;D++){let F=.0225*Math.pow(9.5,Math.sqrt(p())),k=p()*Math.PI*2;g[D*3]=Math.cos(k)*F,g[D*3+1]=Math.sin(k)*F,g[D*3+2]=.004+.05*Math.pow(p(),1.7),v[D*2]=p(),v[D*2+1]=p()}let y=new wt;y.setAttribute("position",new rt(g,3)),y.setAttribute("azar",new rt(v,2)),Object.assign(e,{uPolvo:{value:0},uTiempo:{value:0},uPunto:{value:1}});let _=new ai(y,new yt({uniforms:e,transparent:!0,depthWrite:!1,blending:Wi,toneMapped:!1,vertexShader:vp+`
      attribute vec2 azar;uniform float uPolvo,uTiempo,uPunto;varying vec4 vColor;
      void main(){
        float r=length(position.xy),x=log(r/uR0)/log(uQ),f=fract(x*uPaso-uT);
        // Delante de la onda est\xE1 quieto; cuando lo alcanza sale disparado y vuelve de a poco.
        float pasa=pulso(x),empuja=exp(-(1.-f)*3.2)*smoothstep(0.,.10,1.-f);
        vec2 dir=position.xy/r;
        vec3 q=vec3(dir*(r+.0085*empuja*(.4+azar.x)),position.z+.010*empuja*azar.y+.002*sin(uTiempo*(.6+azar.x)+azar.y*6.28));
        q.xy+=vec2(-dir.y,dir.x)*.002*sin(uTiempo*.5+azar.x*6.28);
        vec4 m=modelViewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*m;
        float tam=(.00028+.00055*azar.x*azar.x)*(1.+.7*pasa);
        gl_PointSize=clamp(tam*projectionMatrix[1][1]*uPunto/-m.z,1.,9.);
        float luz=uPolvo*(.05+1.1*pasa+.30*empuja)*(.35+.65*azar.y)/(1.+r*7.);
        vColor=vec4(mix(vec3(1.,.10,.005),vec3(1.,.42,.12),pasa*pasa),luz);
      }`,fragmentShader:`varying vec4 vColor;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,d)*vColor.a;if(a<.004)discard;gl_FragColor=vec4(vColor.rgb*a,a);
      #include <colorspace_fragment>
    }`}));_.frustumCulled=!1,_.renderOrder=5,d.add(_);let x=new P(-.36,.5,.79).normalize(),T=.19,A=i?192:320,C=new vn(A,A,{generateMipmaps:!0,minFilter:Lt,magFilter:St,depthBuffer:!0,stencilBuffer:!1}),R=new Pi(-T,T,T,-T,.01,1.2),b=new Rn({color:0});e.uSombra.value=C.texture;let S=new Ge;function I(D,F,k,H){R.position.copy(k).addScaledVector(x,.5),R.lookAt(k),R.updateMatrixWorld(!0),e.uSombraMat.value.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse);let N=D.getRenderTarget(),j=D.getClearAlpha(),B=H.map(Y=>Y.visible);D.getClearColor(S),H.forEach(Y=>{Y.visible=!1}),F.overrideMaterial=b,D.setClearColor(0,0),D.setRenderTarget(C),D.clear(),D.render(F,R),F.overrideMaterial=null,D.setRenderTarget(N),D.setClearColor(S,j),H.forEach((Y,te)=>{Y.visible=B[te]})}return{grupo:d,malla:u,polvo:_,u:e,sombrear:I}}var bh=.0011;function yp(i,e,t,n,r,s=bh*.5){let a=new P,o=[],l=64;for(let _=0;_<l;_++){let x=_/l*Math.PI*2;a.set(Math.cos(x)*t,Math.sin(x)*t,s).applyMatrix4(e).project(i),o.push([(a.x*.5+.5)*n,(.5-a.y*.5)*r])}let c=0,h=0,u=0,d=0,f=0,g=0,[v,m]=o[0];for(let _=0;_<l;_++){let[x,T]=[o[_][0]-v,o[_][1]-m],[A,C]=[o[(_+1)%l][0]-v,o[(_+1)%l][1]-m],R=x*C-A*T;c+=R/2,h+=(x+A)*R/6,u+=(T+C)*R/6,d+=(x*x+x*A+A*A)*R/12,f+=(T*T+T*C+C*C)*R/12,g+=(x*C+2*x*T+2*A*C+A*T)*R/24}h/=c,u/=c,d=d/c-h*h,f=f/c-u*u,g=g/c-h*u;let p=(d+f)/2,y=Math.hypot((d-f)/2,g);return{x:h+v,y:u+m,a:2*Math.sqrt(p+y),b:2*Math.sqrt(Math.max(0,p-y)),ang:.5*Math.atan2(2*g,d-f)}}function Mp(i=.0287){let e=new va(i,i,bh,160,1);e.rotateX(Math.PI/2);let t={cuadro:{value:null},hay:{value:0},pinta:{value:0},aCuadro:{value:new Fe},caja:{value:new Ze(0,0,1,1)},corre:{value:0}},n=new Ut({color:13224910,metalness:1,roughness:.3});n.onBeforeCompile=m=>{Object.assign(m.uniforms,t),m.vertexShader=`uniform mat4 aCuadro;varying vec4 vCuadro;varying vec3 vP;varying float vLado;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;vLado=1.-abs(normal.z);vCuadro=aCuadro*vec4(position.xy,`+(bh/2).toFixed(6)+",1.);"),m.fragmentShader="#define RADIO "+i.toFixed(5)+`
uniform sampler2D cuadro;uniform float hay,pinta,corre;uniform vec4 caja;uniform mat3 normalMatrix;varying vec4 vCuadro;varying vec3 vP;varying float vLado;
      float azar(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      vec4 marca;vec2 enCuadro;
      `+m.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        enCuadro=((vCuadro.xy/vCuadro.w*vec2(.5,-.5)+.5)-caja.xy)/caja.zw;
        // Cepillado: sale de la foto del disco. Sin ella, rayas al azar en la misma direcci\xF3n.
        float cepillo;
        if(hay>.5){marca=texture2D(cuadro,enCuadro);cepillo=dot(marca.rgb,vec3(.333))/max(.06,dot(textureLod(cuadro,enCuadro,5.).rgb,vec3(.333)));}
        else{vec2 q=mat2(.95,.31,-.31,.95)*vP.xy;cepillo=.8+.4*azar(floor(q*vec2(900.,9000.)));}
        cepillo=mix(clamp(cepillo,.4,1.7),1.,vLado);
        vec3 raya=normalize(normalMatrix*vec3(.95,-.31,0.));
        `).replace("#include <opaque_fragment>",`
        {
          // Brillo estirado, cruzado a las rayas del cepillado.
          vec3 mira=normalize(vViewPosition),l1=normalize(mira+normalize(vec3(-.35,.85,.55))),l2=normalize(mira+normalize(vec3(.75,.10,.45)));
          float c1=dot(raya,l1),n1=max(0.,dot(normal,l1)),c2=dot(raya,l2),n2=max(0.,dot(normal,l2));
          float e1=sqrt(max(0.,1.-c1*c1)),e2=sqrt(max(0.,1.-c2*c2));
          float reflejo=.75*pow(e1,22.)*pow(n1,7.)+.40*pow(e2,40.)*pow(n2,14.);
          // Una franja de luz cruza el disco mientras gira y deja el resto en degradado.
          vec2 plano=vP.xy/RADIO;float franja=dot(plano,vec2(.30,.954))-corre;
          float luz=.16+.62*exp(-franja*franja*5.)+.30*smoothstep(-1.,1.,franja+.4);
          outgoingLight=(outgoingLight*.42+vec3(1.,.985,.96)*reflejo)*mix(luz*1.6,1.,vLado)+vec3(.86,.90,.95)*.10*luz*(1.-vLado);
          outgoingLight*=mix(1.,cepillo,.9);
        }
        #include <opaque_fragment>`).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
        if(pinta>0.){
          if(marca.a>.02)gl_FragColor.rgb=mix(gl_FragColor.rgb,marca.rgb/marca.a,pinta*(1.-vLado)*smoothstep(.02,.5,marca.a));
          gl_FragColor.rgb*=1.-pinta*smoothstep(.3,.7,vLado);
        }`)};let r=new nt(e,n);r.matrixAutoUpdate=!1,r.visible=!1,r.name="disco";let s=document.createElement("canvas"),a=null;function o(m){if(a||!m)return;s.width=960,s.height=1080,s.getContext("2d").drawImage(m,0,0,960,1080),a=new ga(s),a.colorSpace=Ln,a.generateMipmaps=!0,a.minFilter=Lt,a.anisotropy=4,a.premultiplyAlpha=!0,a.flipY=!1,t.cuadro.value=a,t.hay.value=1}let l=new P,c=new Ct,h=new qt,u=new P(1,1,1),d=new Fe,f=null,g="";function v(m,p,y,_,x){let T=[p,y,_.x,_.y,_.a,m.position.z,m.view?.offsetX,m.view?.offsetY].map(D=>(+D||0).toFixed(3)).join();if(T===g)return f;g=T;let A=.24,C=-.74,R=-_.ang,b=0,S=0,I=()=>d.compose(l.set(m.position.x+b,m.position.y+S,m.position.z-A),c.setFromEuler(h.set(C,0,R,"ZXY")),u);for(let D=0;D<40;D++){let F=yp(m,I(),i,p,y),k=F.a/i;b+=(_.x-F.x)/k,S-=(_.y-F.y)/k,A*=F.a/_.a,C-=(Math.acos(Math.min(1,_.b/_.a))-Math.acos(Math.min(1,F.b/F.a)))*.9;let H=_.ang-F.ang;for(;H>Math.PI/2;)H-=Math.PI;for(;H<-Math.PI/2;)H+=Math.PI;R-=H}return I(),f={x:b,y:S,d:A,tau:C,rho:R,error:yp(m,d,i,p,y)},t.aCuadro.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse).multiply(d),t.caja.value.set(x.x/p,x.y/y,x.w/p,x.h/y),f}return{disco:r,u:t,pintar:o,calzar:v,radio:i,get final(){return f}}}var q_=async i=>{let e=await fetch(i);if(!e.ok)throw Error("No se pudo cargar "+i);return e.arrayBuffer()},X_=async i=>(await new ji().setMeshoptDecoder(ja).parseAsync(i,"")).scene;async function Sp(i,e,{movil:t=!1}={}){let n={tinte:{value:0},deriva:{value:0},estudio:{value:1},contorno:{value:0},rebote:{value:0},interior:{value:1},golpe:{value:0},apaga:{value:0},ondas:{value:new Ze(0,0,-.13,0)},molde:{value:null}},r=await X_(await q_("media/jbl/jbl_tune720bt.bin")),s=new Et;for(let y of[...r.children])ph(y.name)||s.add(y);for(let y of[...s.children])/^(diafragma|bobina|iman)_/.test(y.name)&&s.remove(y);let a=gp(n,{movil:t}),o=await up(Promise.resolve(r));mh(o),s.add(...a),mh(s),dp(o,n),await xp(s,o,n);for(let y of[...s.children])y.name.endsWith("_D")||s.remove(y);let l=new Cn,c=new Et,h=new It(25,1,.01,6);l.environment=i,c.rotation.order="ZXY",c.add(o,s),l.add(c);let u={};for(let y of[o,s])for(let _ of y.children)_.userData.base=_.position.clone(),_.userData.eje=new P(1,0,0).applyQuaternion(_.quaternion),u[_.name]=_;let d=new Xt(16774637,1.78),f=new Xt(15266303,2.45),g=new Xt(16759177,1.18),v=new Ci(16316671,7363145,.22);d.position.copy(hp()),d.target=c,c.add(d),f.position.set(2.8,2,-3.5),g.position.set(-3,-1.7,-3.6),l.add(f,g,v);let m=_p({movil:t}),p=Mp();return m.grupo.visible=!1,l.add(m.grupo,p.disco),{scene:l,camera:h,raiz:c,modelo:o,adentro:s,piezas:u,control:n,anillos:m,moneda:p,luces:{key:d,kicker:f,edge:g,fill:v}}}function wp(i,e,t,[n,r],s,a){i.aspect=s/a;let o=t/(2*Math.tan(rn.degToRad(i.fov/2))*i.aspect);i.position.set(e.x,e.y,e.z+o),i.rotation.set(0,0,0),i.setViewOffset(s,a,(.5-n)*s,(.5-r)*a,s,a),i.updateMatrixWorld(!0)}var xh=`
  uniform mat4 rim;
  uniform float launch;
  vec3 fromRim(vec3 target,vec3 site){
    vec2 radial=site.xz+vec2(0.,.32);
    vec2 dir=radial/max(.14,length(radial));
    float delay=.037*(1.+dir.x)+.075*smoothstep(-1.44,1.6,site.y);
    float age=max(0.,(launch-delay)/(1.-delay));
    // A pressure pulse with zero speed and acceleration at both ends.
    // The lip travels outwards before the taller jets are fully open.
    float u=age+.44*age*(1.-age);
    float wave=64.*pow(u*(1.-u),3.);
    float r=.88+.054*length(radial)+wave*(.32+.09*sin(site.x*2.3+site.z));
    float lift=.027*(site.y+1.7)+wave*(.22+.065*sin(site.x*3.6-site.z));
    float unfold=1.-(1.+3.*age)*pow(1.-age,3.);
    vec3 origin=(rim*vec4(dir.x*r,lift,dir.y*r,1.)).xyz;
    return mix(origin,target,unfold);
  }
`,vh=`
    // Curl and spread the crest as it travels outwards. The smooth
    // deformation is shared by both sides of the closed surface.
    float t=phase;
    float h=smoothstep(-2.15,1.65,p.y);
    float wave=dot(p,vec3(3.2,2.1,1.6))-.62*clock+5.4*t;
    float ripple=dot(p,vec3(5.3,-6.1,2.8))+.87*clock-6.3*t;
    float flight=t*(.68+.28*sin(rest.x*2.26+rest.y*1.31));
    // The near lip rolls towards the lens as the can breaks the surface.
    // Leave the two high plumes behind the products.
    float front=smoothstep(.54,1.26,p.z)*(1.-smoothstep(-1.68,-.46,p.y));
    float crest=.94+.22*sin(wave)+.13*cos(ripple);
    vec3 lift=vec3(-.18*t,.28+.3*t,.6);
    p+=lift*front*crest;
    n-=front*dot(n,lift)*(.22*cos(wave)*vec3(3.2,2.1,1.6)-.13*sin(ripple)*vec3(5.3,-6.1,2.8));
    p.x+=.35*p.x*h*flight+.065*sin(wave)+.014*cos(ripple);
    p.y+=h*t*(.91-2.51*t)+.048*sin(.6*wave+t)+.019*sin(ripple);
    p.y+=flight*h*.48*sin(rest.x*2.7-rest.y);
    p.z+=.46*h*t+.071*cos(wave)+.02*sin(ripple);
    n=normalize(n-vec3(3.2,2.1,1.6)*dot(n,vec3(.065*cos(wave),.029*cos(.6*wave+t),-.071*sin(wave))));
    if(launch<1.)p=fromRim(p,rest);
`;function Tp(i,e,t,n,r){let a=new vn(256,256,{depthBuffer:!1}),o=new wt;for(let d of["position","normal"])o.setAttribute(d,i.getAttribute(d));let l=new Uint32Array(Math.floor(i.attributes.position.count/3));for(let d=0;d<l.length;d++)l[d]=3*d;o.setIndex(new rt(l,1));let c=new yt({uniforms:{clock:t.clock,phase:t.phase,rise:t.rise,launch:t.launch,rim:t.rim,toCan:t.toCan,flow:{value:e.matrix},flowNormal:{value:e.normalMatrix}},blending:Wi,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`
      uniform mat4 flow,toCan;
      uniform mat3 flowNormal;
      uniform float clock,phase,rise;
      ${xh}
      varying vec2 flux;
      void main(){
        vec3 p=position,n=normal,rest=p;
        ${vh}
        vec3 world=(flow*vec4(p,1.)).xyz;
        vec3 N=normalize(flowNormal*n);
        vec3 origin=(toCan*vec4(world,1.)).xyz;
        float side=smoothstep(-.54,.54,world.x);
        vec3 incident=normalize(vec3(-world.x*1.23,.14-.43*world.y,-.72-.49*world.z));
        vec3 ray=refract(incident,faceforward(N,incident,N),.75019);
        vec3 d=normalize(mat3(toCan)*ray);
        float a=max(.001,dot(d.xz,d.xz)),b=dot(d.xz,origin.xz);
        float c=dot(origin.xz,origin.xz)-1.;
        float disc=b*b-a*c;
        float depth=(-b-sqrt(max(0.,disc)))/a;
        float w=smoothstep(0.,.19,disc)*smoothstep(0.,.18,depth)*(1.-smoothstep(1.1,2.2,depth));
        w*=smoothstep(.08,.87,abs(dot(incident,N)));
        // Only unwrap rays that contribute light to the can.
        if(w<=0.){
          gl_Position=vec4(2.,2.,2.,1.);
          gl_PointSize=1.;
          flux=vec2(0.);
          return;
        }
        vec3 hit=origin+depth*d;
        flux=vec2(1.-side,side)*w*rise;
        gl_PointSize=5.8+clamp(depth,0.,2.)*1.6;
        gl_Position=vec4(atan(hit.x,hit.z)*.5,hit.y*.5,0.,1.);
      }`,fragmentShader:`
      varying vec2 flux;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(flux,0.,.087*exp(-4.2*dot(d,d)));
      }`}),h=new Cn,u=new ai(o,c);if(u.frustumCulled=!1,h.background=new Ge(0),h.add(u),r?.extensions.has("KHR_parallel_shader_compile")){let d=r.getRenderTarget();try{r.setRenderTarget(a),r.compile(h,new dr)}finally{r.setRenderTarget(d)}}return(d,f)=>{if(!e.visible){n.value=null;return}e.updateMatrix(),e.normalMatrix.getNormalMatrix(e.matrix);let g=d.getRenderTarget();try{d.setRenderTarget(a),d.render(h,f),n.value=a.texture}finally{d.setRenderTarget(g)}}}function Ap(i,e){let t=new le,n=e.plate={value:null};e.pixelSize={value:new le};let r=!1,s=o=>{if(r)return;o.getDrawingBufferSize(t);let l=n.value?.image;if(l?.width!==t.x||l?.height!==t.y){n.value?.dispose();let c=new ma(t.x,t.y);c.minFilter=c.magFilter=St,n.value=c,e.pixelSize.value.set(1/t.x,1/t.y)}o.copyFramebufferToTexture(n.value),r=!0},a=o=>new yt({defines:{[o]:1},uniforms:e,transparent:!0,depthWrite:o==="SHEET",vertexShader:`
      uniform float clock,phase;
      ${xh}
      varying vec3 W,norm;
      varying vec3 rest;
      varying float thickness;
      #ifdef BEADS
        attribute vec4 flight;
        varying mat3 worldToBall;
      #else
        attribute float chord;
      #endif
      void main(){
        vec3 p=position,n=normal;
        rest=p;
        #ifdef SHEET
          ${vh}
          thickness=.001*chord/length(normalMatrix*n);
        #endif
        #ifdef BEADS
          mat3 basis=mat3(instanceMatrix);
          vec3 squared=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
          worldToBall=transpose(normalMatrix*mat3(basis[0]/squared.x,basis[1]/squared.y,basis[2]/squared.z));
          float t=phase+.037*sin(clock*.75+flight.w);
          p=(instanceMatrix*vec4(position.xy,.35,1.)).xyz;
          rest.z=.35;
          p+=flight.xyz*t;
          p.y-=3.95*t*t;
          if(launch<1.){
            vec3 offset=basis*rest;
            p=fromRim(p-offset,instanceMatrix[3].xyz)+offset*smoothstep(.035,.64,launch);
          }
          thickness=sqrt(squared.x)*2.;
        #endif
        vec4 world=modelMatrix*vec4(p,1.);
        W=world.xyz;
        norm=normalize(normalMatrix*n);
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec3 W,norm;
      varying vec3 rest;
      varying float thickness;
      uniform sampler2D plate;
      uniform float rise,clock,phase;
      uniform mat4 toCan,toWedge;
      uniform vec3 keyDir;
      uniform float wedgeLight;
      uniform vec2 pixelSize;
      #ifdef BEADS
        varying mat3 worldToBall;
      #endif
      float band(float x,float width){
        // Integrate the thin highlights over the pixel footprint. Unfiltered
        // reflections on a small moving bead otherwise flash on and off.
        float blur=min(.19,.32*fwidth(x));
        float variance=width*width+blur*blur;
        return width*inversesqrt(variance)*exp(-x*x/variance);
      }
      // Trace against soft proxies of the products, including their hidden
      // sides. The two components are coverage of the can and of the wedge.
      vec2 products(vec3 c,vec3 f,vec3 d,float softness){
        vec3 l=mat3(toCan)*d;
        float t=max(0.,-dot(l.xz,c.xz)/max(.001,dot(l.xz,l.xz)));
        float h=clamp(c.y+t*l.y,-1.47,1.47);
        t=max(0.,(h*l.y-dot(l,c))/dot(l,l));
        vec3 a=c+t*l;
        float can=max(length(a.xz)-1.,abs(a.y)-1.78);
        vec3 k=mat3(toWedge)*d;
        float u=max(0.,-dot(k,f+vec3(0.,.3,.3))/dot(k,k));
        vec3 b=f+u*k;
        float fruit=max(length(b)-1.,max(b.z,b.y));
        vec2 blur=.045+softness*vec2(t,u);
        vec2 hit=1.-smoothstep(-blur,blur,vec2(can,fruit));
        return hit*vec2(1.,wedgeLight);
      }
      void main(){
        vec3 n=normalize(norm),v=normalize(cameraPosition-W);
        float curvature=1.;
        #ifdef BEADS
          // Intersect the camera ray with the ellipsoid in normalized space.
          // The gradient at the near root gives a smooth, un-faceted glint.
          vec3 eye=normalize(worldToBall*v);
          vec3 closest=rest-dot(eye,rest)*eye;
          float radius=length(closest);
          float aa=clamp(.44*fwidth(radius),.012,.34);
          float silhouette=1.-smoothstep(1.-aa,1.+aa,radius);
          vec3 hit=closest+eye*sqrt(max(0.,1.-dot(closest,closest)));
          n=normalize(transpose(worldToBall)*hit);
        #endif
        #ifdef SHEET
          vec3 q=rest*vec3(42.,49.,46.);
          vec3 ripple=sin(q+1.9*sin(q.yzx*.83+clock*.65)+phase*3.1);
          vec3 micro=cos(2.24*q.zxy+1.83*ripple+clock*.52);
          n=normalize(n+.07*ripple+.027*micro);
          curvature=clamp(.15+thickness*4.+.11*ripple.x+.043*micro.z,.15,.94);
        #endif
        float nv=clamp(dot(n,v),0.,1.);
        float fres=.0204+.9796*pow(1.-nv,5.);
        // Include the return from the back face of the water film.
        fres=2.*fres/(1.+fres);
        vec3 r=reflect(-v,n);
        vec3 inside=refract(-v,n,.75019);
        // An almost parallel exit face for stretched sheets, a spherical
        // chord for droplets. Apply Snell's law separately at each surface.
        vec3 back=normalize(mix(n,-reflect(n,inside),curvature));
        vec3 ray=refract(inside,back,1.333);
        vec2 uv=gl_FragCoord.xy*pixelSize;
        vec2 scale=vec2(pixelSize.x/pixelSize.y,1.);
        vec2 bend=ray.xy+v.xy;
        vec3 behind=texture2D(plate,uv).rgb;
        float distanceToExit=thickness/max(.67,-dot(inside,n));
        vec3 through=texture2D(plate,uv+scale*bend*(.019+distanceToExit)).rgb;
        vec3 c=(toCan*vec4(W,1.)).xyz,f=(toWedge*vec4(W,1.)).xyz;
        vec2 shade=products(c,f,keyDir,.39);
        vec2 mirror=products(c,f,r,.098);
        float key=1.-.94*max(shade.x,shade.y);
        float open=1.-max(mirror.x,mirror.y);
        vec3 paint=vec3(.88,.009,.004)*mirror.x+vec3(1.,.24,.034)*mirror.y;
        float side=smoothstep(-1.3,1.5,W.x);
        vec3 cold=vec3(.49,.74,1.),warm=vec3(1.,.62,.47);
        vec3 tint=mix(cold,warm,side);
        // The rear strip is visible through drops as well as in reflection.
        // Work in approximately linear light, with the display-referred
        // background and highlights converted only at the two boundaries.
        float lamp=ray.x+.17*ray.y+.09*W.x;
        float lit=mix(band(lamp+.59,.052),band(lamp-.56,.047),side);
        float pool=band(ray.y-.48,.075)*band(ray.x,.51);
        vec3 trans=mix(behind*behind,through*through,.8)*exp(-distanceToExit*vec3(1.52,.7,.35));
        trans+=tint*(lit*.19+.27*pool)*(.46+.54*key);
        trans+=vec3(.001,.002,.003)*(.61+.45*key);
        #ifdef SHEET
          // Some of the low strip reaches the lens through the curved back
          // surface, even where the plate behind the water is almost black.
          float lip=smoothstep(-.26,1.17,W.z)*smoothstep(-.37,1.46,-W.y);
          float under=band(ray.y+.23-.24*ray.x,.22);
          float air=smoothstep(.56,1.38,micro.x*.49+ripple.z*.31+ripple.y*.6);
          vec3 returnLight=mix(vec3(.47,.76,1.),vec3(1.,.66,.4),side);
          trans+=returnLight*(.028*under+.078*air)*(.12+.88*lip)*(.4+.6*key);
        #endif
        float card=r.x+.12*r.y+.13*W.x;
        float pin=band(1.-dot(r,keyDir),.026);
        float left=band(card+.84,.11)*smoothstep(-.48,.24,-r.z);
        float right=band(card-.94,.067)*smoothstep(-.46,.29,-r.z);
        float top=band(r.y-.84,.11)*band(r.x,.64);
        float bottom=band(r.y+.69+.14*r.x,.044);
        float rim=band(abs(r.x+.07*r.z+.14*r.y)-.84,.035);
        vec3 light=vec3(1.,.94,.84)*(37.*pin+3.5*top)*key;
        light+=open*(cold*(3.2*left+3.1*bottom)+warm*6.*right);
        light+=vec3(.9,.97,1.)*(.12+.88*open)*9.5*rim;
        light+=paint*1.41+vec3(.009,.017,.026);
        vec3 water=sqrt(trans*(1.-fres)+light*fres);
        // Roll off the reflected panels before the display clips to white.
        vec3 peak=max(water-.79,0.);
        water-=peak*peak/(peak+.25);
        #ifdef BEADS
          // The nearest droplets spread their bright edges out of focus.
          // Blend into the actual sheet underneath instead of cutting holes.
          float defocus=smoothstep(1.19,2.53,W.z);
          float footprint=.54+.46*smoothstep(0.,.056,thickness);
          float coverage=silhouette*footprint*mix(1.,.63*smoothstep(.04,.48,nv),defocus);
          gl_FragColor=vec4(water,coverage*rise);
        #else
          gl_FragColor=vec4(mix(behind,water,rise),1.);
        #endif
      }`});return{sheet:a("SHEET"),bead:a("BEADS"),link(){for(let o of i.children)o.onBeforeRender=s},begin(){r=!1}}}function Ep(i,e,t,n){let r=[],s=[];for(let h=0;h<i.length*2;h++){let{pt:u,d}=i[h%i.length],f=e()<.073,g=f?.53:.24;r.push(u.x+(e()-.5)*g,u.y+(e()-.5)*g,f?2.45+e()*1.4:u.z-1.92*e()),s.push(d.x*.44+(e()-.5)*1.1,d.y*.65+e()*1.6,e(),e())}let a=n.getAttribute("position");for(let h=0;h<3600;h++){let u=Math.floor(e()*a.count);r.push(a.getX(u),a.getY(u),a.getZ(u)),s.push(0,0,-e(),e())}let o=new wt;o.setAttribute("position",new pt(r,3)),o.setAttribute("motion",new pt(s,4));let l=new yt({uniforms:t,transparent:!0,depthWrite:!1,blending:Wi,vertexShader:`
      uniform float phase,clock;
      ${xh}
      uniform vec2 pixelSize;
      attribute vec4 motion;
      varying vec4 tint;
      varying float blur;
      vec3 surface(vec3 rest){
        vec3 p=rest,n=vec3(0.,1.,0.);
        ${vh}
        return p;
      }
      void main(){
        float t=phase+.046*sin(motion.w*6.28+.76*clock);
        vec3 p=position;
        p.xy+=t*(motion.xy+.39*p.xy);
        p.y-=3.6*t*t;
        p.z+=t*(motion.z+.4);
        bool foam=motion.z<0.;
        if(foam){
          p=surface(position);
          p.z+=.022;
        }else if(launch<1.)p=fromRim(p,position);
        vec4 pos=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*pos;
        float depth=abs(pos.z+10.6);
        blur=smoothstep(.48,3.3,depth);
        float radius=.003+.008*motion.w+.052*blur*max(0.,motion.z*motion.z*motion.z);
        if(foam){
          blur=0.;
          radius=.006+.022*motion.w*motion.w;
        }
        float size=radius*projectionMatrix[1][1]/(-pos.z*pixelSize.y);
        gl_PointSize=max(1.,size);
        vec3 cool=vec3(.64,.83,1.),warm=vec3(1.,.42,.19);
        vec3 color=mix(cool,warm,smoothstep(-1.5,2.,p.x));
        float a=(.15+.79*motion.z)*min(1.,size*size)/(1.+6.*blur);
        if(foam)a=(.18-.64*motion.z)*min(1.,size*size);
        if(launch<1.)a*=smoothstep(.035,.51,launch);
        tint=vec4(mix(color,vec3(1.),motion.w*.56),a);
      }`,fragmentShader:`
      uniform float rise;
      varying vec4 tint;
      varying float blur;
      void main(){
        float r=length(gl_PointCoord*2.-1.);
        float disk=1.-smoothstep(.43,1.,r);
        float sparkle=exp(-5.*r*r);
        gl_FragColor=vec4(tint.rgb,tint.a*rise*mix(sparkle,disk,blur));
      }`}),c=new ai(o,l);return c.frustumCulled=!1,c.renderOrder=3,c}var _h=`
  uniform mat4 toWedge;
  uniform vec3 keyDir;
  uniform float wedgeLight;
  float cutDistance(vec3 p){
    return max(length(p*vec3(1.,1.,1.053))-1.,max(p.y,p.z));
  }
  float wedgeRay(vec3 q,vec3 ray,float spread){
    vec3 d=normalize(mat3(toWedge)*ray);
    float t=dot(vec3(0.,-.35,-.33)-q,d);
    float penumbra=.045+max(t,0.)*spread;
    vec3 p=q+d*max(0.,t);
    float dist=min(cutDistance(p),min(cutDistance(p-.28*d),cutDistance(p+.28*d)));
    float disk=1.-smoothstep(-penumbra,penumbra,dist);
    return disk*smoothstep(-.36,.32,t)*wedgeLight;
  }
`;function j_(){let e=new Uint8Array(262144),t=107319;for(let r=0;r<e.length;r++)t=Math.imul(1664525,t)+1013904223>>>0,e[r]=t>>>24;let n=new tn(e,256,256);return n.wrapS=n.wrapT=Zt,n.generateMipmaps=!0,n.minFilter=Lt,n.magFilter=St,n.needsUpdate=!0,n}function Y_(i,e){let t=new le,n=e.value.image.width,r=new yt({uniforms:{micro:e,shift:{value:t}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ms,blendSrc:bs,blendDst:$r,blendSrcAlpha:vr,blendDstAlpha:gs,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D micro;
      uniform vec2 shift;
      void main(){
        vec2 pixel=1./vec2(textureSize(micro,0));
        vec2 uv=gl_FragCoord.xy*pixel;
        vec3 fine=textureLod(micro,uv+shift,0.).rgb-.5;
        vec2 soft=textureLod(micro,uv.yx*.53-shift,0.).ga-.5;
        float grain=dot(fine,vec3(.081))+dot(soft,vec2(.072));
        gl_FragColor=vec4(vec3(.5+grain),.5);
      }`}),s=new nt(new In(2,2),r);return s.name="Grano de pel\xEDcula",s.frustumCulled=!1,s.renderOrder=10,i.add(s),a=>{let o=Math.floor(a*24)%n;t.set(o*(2*o+73)%n,o*(4*o+109)%n).divideScalar(n)}}function K_(i,e){let t={frame:{value:new le},time:{value:0},impact:{value:0},finish:{value:0},glow:{value:new le},mark:{value:e},offset:{value:new le}},n=new yt({depthWrite:!1,depthTest:!0,uniforms:t,vertexShader:`
      varying vec2 tile;
      void main(){
        tile=position.xy;
        gl_Position=vec4(position.xy,1.,1.);
      }`,fragmentShader:`
      varying vec2 tile;
      uniform vec2 frame,glow,offset;
      uniform sampler2D mark;
      uniform float time,impact,finish;
      float falloff(vec2 p){return exp(-dot(p,p));}
      // Use the white ink already in the GLB. The label wraps vertically,
      // with a different pixel pitch along the two axes of the cylinder.
      vec3 signature(float sweep){
        float ratio=frame.x/frame.y;
        float tall=1.-smoothstep(.734,1.09,ratio);
        float width=min(.921,2.59/ratio)*(.978+.022*impact-.035*finish);
        vec2 local=tile-offset;
        local.y-=mix(.076+.067*impact,.66-.034*finish,tall);
        local.y/=ratio;
        float roll=.052+.02*impact+.016*sweep;
        local=mat2(1.,-roll,roll,1.)*local/width;
        vec2 coord=local*vec2(1.,3.1975);
        // Keep the entire derivative quad around the fade for mip selection.
        // Outside it the logo contributes zero, including its bevel.
        if(any(greaterThan(abs(coord),vec2(1.033)+fwidth(coord))))return vec3(0.);
        vec2 uv=(vec2(2037.5,1933.)-coord.yx*vec2(265.5,1424.))/4096.;
        float clip=1.-smoothstep(1.,1.032,max(abs(coord.x),abs(coord.y)));
        vec2 span=vec2(.00079,.00105);
        float d=texture2D(mark,uv,.76).g;
        float bevel=texture2D(mark,uv+span,.79).g-texture2D(mark,uv-span,.79).g;
        float ink=smoothstep(.037,.71,d);
        float edge=max(0.,bevel);
        float light=falloff(vec2(coord.x+.6-.19*impact,coord.y-.35)*vec2(2.4,.81));
        light+=falloff(vec2(coord.x-.67+sweep,coord.y-.4)*vec2(2.6,.71));
        float shade=1.-.76*falloff(vec2(coord.x*2.45,0.))*(1.-tall);
        float strip=coord.x-.11*coord.y+sweep+.14*impact-.19*finish;
        float gloss=falloff(vec2((strip+.73)*6.7,coord.y*.61))
                   +falloff(vec2((strip-.83)*7.1,coord.y*.9));
        vec3 pigment=mix(vec3(.064,.001,.004),vec3(.36,.006,.014),min(light,1.));
        pigment+=vec3(.105,.014,.012)*smoothstep(-.42,1.,coord.y);
        pigment+=vec3(.155,.029,.024)*gloss;
        vec3 glint=vec3(.28,.047,.029)*edge*(.34+.5*light+.92*gloss);
        return clip*shade*(pigment*ink+glint);
      }
      void main(){
        vec2 p=tile*frame;
        float sweep=.065*sin(time*.64);
        vec2 key=p-vec2(1.04-.44*finish+sweep,.36+.32*impact);
        vec2 fill=p+vec2(1.02-.25*finish,.54-.71*impact+sweep);
        key.x-=key.y*(.16+.22*impact);
        fill.x-=fill.y*.28;
        float crimson=falloff(key*vec2(.99,.64));
        float warm=falloff(key*vec2(1.8,.92));
        float cool=falloff(fill*vec2(1.32,.81));
        float bounce=falloff((p-glow)*vec2(1.12,1.36));
        vec3 color=vec3(.096,.006,.006)*crimson+vec3(.137,.018,.007)*warm;
        color+=cool*mix(vec3(.033,.042,.065),vec3(.059,.084,.108),impact);
        // Bounce from the orange and a narrow pool of light behind the spray.
        color+=vec3(.22,.048,.006)*bounce;
        vec2 pool=p-vec2(1.62-.28*finish,1.09+sweep);
        color+=vec3(.152,.041,.017)*falloff(pool*vec2(1.83,1.65))*impact;
        float vignette=1.-smoothstep(.68,1.,max(abs(tile.x),abs(tile.y)));
        float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
        color=color*vignette+signature(sweep);
        gl_FragColor=vec4(max(vec3(0.),color+dither/255.),1.);
      }`}),r=new nt(new In(2,2),n);return r.name="Luz de fondo",r.frustumCulled=!1,r.renderOrder=9,i.add(r),(s,a,o,l,c,h,u)=>{let d=11*Math.tan(s.fov*Math.PI/360)/s.zoom;t.frame.value.set(d*s.aspect,d),t.time.value=a,t.impact.value=o,t.finish.value=l,t.offset.value.set(-.018*h+.008*Math.sin(a*.4),.012*u),t.glow.value.set(c.x,c.y-s.position.y-.33).multiplyScalar(11/(11-c.z))}}function J_(i,e){i.map.anisotropy=4,i.roughness=1,i.metalness=.79,i.clearcoat=.21,i.clearcoatRoughness=.19,i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.fragmentShader=`
      uniform sampler2D micro,splashLight;
      ${_h}
      uniform mat4 toCan;
      float panel(float p,float w){float k=p/w;return exp(-k*k);}
      uniform float lightPan;
    `+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      float ink=smoothstep(.055,.65,diffuseColor.g);
      vec2 grainUV=vMapUv*vec2(3.9,2.24);
      vec4 tooth=texture2D(micro,grainUV)-.5;
      vec2 orangePeel=texture2D(micro,grainUV*.37).xy-.5;
      roughnessFactor=clamp(roughnessFactor+.077*tooth.z+.035*orangePeel.y+.072*ink,.18,.64);
      float brushing=texture2D(micro,grainUV*vec2(.135,1.24)).b-.5;
      diffuseColor.rgb*=1.+.108*tooth.w+.032*orangePeel.x+.113*brushing;`).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3(.023*tooth.xy+.011*orangePeel,0.));`).replace("#include <opaque_fragment>",`
      vec3 v=normalize(vViewPosition);
      // Project the light cards across the cylinder as it tips toward the lens.
      vec3 axis=normalize(vec3(toCan[0].y,toCan[1].y,toCan[2].y));
      vec3 across=normalize(cross(axis,v));
      float x=dot(across,normal);
      float y=.5-vMapUv.y;
      float slope=dot(axis,normal);
      float beam=x+.23*lightPan+.14*slope-.147*axis.x;
      float body=1.-smoothstep(.22,.72,abs(slope));
      float left=beam+.56-.12*y;
      float right=beam-.87+.04*y;
      float rolloff=.08+.92*panel(y-.21,.325);
      float key=panel(left,.215)*rolloff;
      float fill=panel(right,.053)*(.81-.53*y);
      float strip=panel(left+.078,.026)*rolloff;
      float rim=panel(x+.993,.023)*(.45+y*.74)+panel(x-.984,.020)*(.51-y*.55);
      float shoulder=panel(slope-.51,.127)*panel(beam+.33,.48);
      float foot=panel(slope+.53,.196)*panel(beam-.41,.41);
      // Dark flags give the lacquer contrast between the diffusers and rims.
      float flag=1.-.91*panel(beam+.85,.15)-.87*panel(beam-.48,.32);
      float fresnel=1.-clamp(dot(v,normal),0.,1.);
      float facing=smoothstep(-.32,.83,dot(normal,keyDir));
      float feather=.19+.81*panel(y-.16,.36);
      vec3 red=outgoingLight*vec3(.64,.31,.32);
      red=red/(1.+.28*red);
      red+=diffuseColor.rgb*(.026+.125*facing+.58*key+.18*fill);
      red*=mix(1.,flag,body);
      vec3 paint=mix(red,outgoingLight*(1.07+key*.19),ink);
      paint*=mix(1.,feather,body*.9);
      paint+=vec3(.78,.87,1.)*(.061*key+.23*strip)*body;
      paint+=vec3(1.,.35,.2)*(.18*fill*body+.37*pow(fresnel,9.));
      paint+=mix(vec3(.64,.86,1.),vec3(1.,.6,.35),step(0.,x))*rim*1.06;
      paint+=vec3(1.,.91,.78)*(.21*shoulder+.08*foot);
      paint*=smoothstep(-.08,.028,min(vMapUv.y,1.-vMapUv.y));
      outgoingLight=paint;
      vec3 point=(toCan*vec4(cameraPosition-vViewPosition,1.)).xyz;
      vec2 mapUV=vec2(atan(point.x,point.z),point.y)*.25+.5;
      vec2 flux=texture2D(splashLight,mapUV).rg;
      vec3 focus=flux.x*vec3(.57,.77,1.)+flux.y*vec3(1.,.5,.21);
      outgoingLight+=focus*(diffuseColor.rgb*.19+.036)*(1.-.72*ink);
      // Soft occlusion and warm spill from the moving segment. Evaluate
      // in wedge coordinates so its shadow tracks the actual cut surfaces.
      vec3 q=(toWedge*vec4(cameraPosition-vViewPosition,1.)).xyz;
      if(wedgeLight>0.){
        float proximity=wedgeLight*exp(-2.5*max(.0,cutDistance(q)));
        float shade=wedgeRay(q,keyDir,.28);
        float reflection=wedgeRay(q,reflect(-v,normal),.22);
        outgoingLight*=(1.-.84*proximity)*(1.-shade*(.57+.34*facing));
        outgoingLight*=1.-.36*reflection;
        outgoingLight+=vec3(.075,.016,.001)*proximity;
        outgoingLight+=vec3(.154,.032,.002)*reflection*(.54+fresnel)*(1.-.76*ink);
      }
      #include <opaque_fragment>`).replace("#include <tonemapping_fragment>",`
      #include <tonemapping_fragment>
      // Hold pigment saturation through the ACES shoulder, excluding ink and glints.
      float satin=(1.-ink)*(1.-smoothstep(.14,.73,gl_FragColor.g));
      gl_FragColor.gb*=mix(vec2(1.),vec2(.45,.51),satin);`)}}function Z_(i,e,{micro:t,keyDir:n,toCan:r}){e&&(e.flipY=!1,e.anisotropy=4);for(let s of i.children){let a=s.material;if(!a?.name?.startsWith("aluminio")||(a.color.multiplyScalar(.31),a.roughness+=.056,!e||s.name==="base"))continue;let o=s.name==="anilla"?1:s.name==="remache"?2:0,l=new P().setComponent(o,1),c=new Ze(s.scale.x,s.scale.z,s.position.x,s.position.z);a.onBeforeCompile=h=>{Object.assign(h.uniforms,{lid:{value:e},mask:{value:l},fit:{value:c},micro:t,keyDir:n,toCan:r}),h.vertexShader=`uniform vec4 fit; varying vec2 face;
`+h.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          face=(position.xz*fit.xy+fit.zw)/1.72+.5;`),h.fragmentShader=`
        uniform sampler2D lid,micro;
        uniform vec3 mask,keyDir;
        uniform mat4 toCan;
        varying vec2 face;
        float roundedBox(vec2 pos,vec2 sides,float radius){
          vec2 q=abs(pos)-sides+radius;
          return length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
        }
      `+h.fragmentShader.replace("#include <opaque_fragment>",`
          float cavity=dot(texture2D(lid,face).rgb,mask);
          float polish=texture2D(micro,vec2(length(face-.5)*3.,face.y*.23)).x;
          // Local heights from the can mesh, in units of the 1.72-wide lid.
          // Cast both the open tab and the rolled rim onto the recessed top.
          vec3 sun=normalize(mat3(toCan)*keyDir);
          vec2 tilt=sun.xz/max(.19,sun.y);
          vec2 f=face-.5;
          float radius=length(f);
          vec2 t=f+tilt*.058;
          float tab=roundedBox(t+vec2(0.,.09),vec2(.144,.23),.13);
          float hole=roundedBox(t+vec2(0.,.2),vec2(.076,.061),.05);
          float shade=1.-smoothstep(-.024,.027,max(tab,-hole));
          float lip=smoothstep(.421,.467,length(f+tilt*.077));
          float inside=mask.x*(1.-smoothstep(.395,.431,radius));
          float visibility=1.-inside*max(.72*shade,.69*lip);
          float streak=dot(f,normalize(sun.xz+vec2(.001)));
          float soft=exp(-pow(abs(streak-.18)*6.,2.));
          outgoingLight*=(.42+.98*soft)*mix(.085,1.,pow(cavity,1.59));
          outgoingLight*=visibility*(.86+.28*polish);
          outgoingLight+=vec3(1.,.46,.22)*(.095*pow(radius*2.,4.))*max(f.x,0.);
          #include <opaque_fragment>`)}}}function Rp(i,e,t,n){let r={keyDir:{value:new P},micro:{value:j_()},lightPan:{value:0},splashLight:{value:null},toWedge:{value:new Fe},toCan:{value:new Fe},wedgeLight:{value:0}},s=e.getObjectByName("cuerpo").material,a=K_(i,s.map),o=Y_(i,r.micro);J_(s,r),Z_(e,n,r);let l=new Xt(16773087,1.2),c=new Xt(16740410,3.1),h=new Xt(12902399,1.18),u=new Ci(16775935,16759460,.09);c.position.set(4.7,2.4,-8.4),h.position.set(-4,2.6,-6.7),i.add(l,c,h,u),i.environmentIntensity=.19;function d(f,g,v,m,p,y,_,x){l.position.set(-4.8+1.35*p-1.95*y+.22*Math.sin(v*.54),5.25-2.19*y,5+1.32*y),r.keyDir.value.copy(l.position).normalize();let T=.06*Math.sin(v*.47)+g*.22;i.environmentRotation.y=.34+T+.27*p,r.lightPan.value=T,r.wedgeLight.value=m,e.updateMatrix(),t.updateMatrix(),r.toWedge.value.copy(t.matrix).invert(),r.toCan.value.copy(e.matrix).invert(),a(f,v,p,y,t.position,_,x),o(v)}return{update:d,uniforms:r}}function Cp(i,e,t){for(let a of["corte","corte2"]){let o=i.getObjectByName(a).geometry,l=o.getAttribute("uv"),c=new rt(new Float32Array(l.count*2),2),h=a==="corte"?.48:-.48/.95;for(let u=0;u<l.count;u++)c.setXY(u,.5+.96*(l.getX(u)-.5),.5+h*l.getY(u));o.setAttribute("uv",c)}let n=i.getObjectByName("cascara").material,r=i.getObjectByName("corte").material,s=new P;for(let a of i.children){let o=a.geometry,l=o.getAttribute("position"),c=new rt(new Float32Array(l.count*3),3);for(let h=0;h<l.count;h++){s.fromBufferAttribute(l,h).multiply(a.scale).add(a.position);let{x:u,y:d,z:f}=s,g=.009*Math.sin(7*u+3*d+f)*Math.cos(8*d-5*f)+.005*Math.cos(21*u+6*f)*Math.sin(19*d-5*u)+.0019*Math.sin(49*u-8*d+52*f);s.multiplyScalar(1+g),s.y+=.009*Math.sin(u*8+f*3)+.005*Math.sin(u*32);let v=Math.hypot(u,d),m=10.7*Math.atan2(Math.max(0,-d),u)-1.88,p=Math.min(1,5*v,10*Math.max(0,.95-v))*Math.exp(-25*f*f);s.z+=p*(.014*(1-Math.cos(m))+.003*Math.sin(u*56+d*77)),s.y+=.006*p*Math.sin(86*u-36*d+Math.cos(35*u));let y=Math.exp(-24*u*u-10*(d*d+f*f));s.y+=y*(.024+.014*Math.sin(u*67)+.011*Math.cos(u*149)),s.z+=y*(.013*Math.cos(u*62)-.008*Math.sin(d*85)),s.sub(a.position).divide(a.scale),c.setXYZ(h,s.x,s.y,s.z)}o.setAttribute("position",c)}for(let a of[n,r]){let o=a===n;a.map.anisotropy=a.normalMap.anisotropy=4,a.clearcoatNormalMap=a.normalMap,a.color.setRGB(o?.89:.82,o?.42:.62,o?.06:.49),a.normalScale.setScalar(o?1.6:2.22),a.clearcoatNormalScale.setScalar(o?1.35:1.63),a.clearcoat=o?.055:.19,a.roughness=o?.61:.44,a.clearcoatRoughness=o?.31:.18,a.defines={...a.defines,...o?{RIND:1}:{}},a.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.fragmentShader=`
        uniform sampler2D micro;
        uniform mat4 toCan,toWedge;
        uniform vec3 keyDir;
        // Distance of the backlight ray to a capsule within the can.
        float backVisibility(vec3 q,vec3 ray){
          vec3 dir=normalize(mat3(toCan)*ray);
          float t=max(0.,-dot(q.xz,dir.xz)/max(.08,dot(dir.xz,dir.xz)));
          vec3 p=q+t*dir;
          p.y-=clamp(p.y,-1.04,1.04);
          float penumbra=.035+.22*t;
          return smoothstep(.95-penumbra,.95+penumbra,length(p));
        }
      `+l.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec3 grain=texture2D(micro,vMapUv*vec2(3.2,3.2)).rgb-.5;
        #ifdef RIND
          vec3 zest=texture2D(micro,vMapUv*.37).rgb-.5;
          diffuseColor.rgb*=.88+.36*grain.b+.39*zest.z;
        #else
          float r=length(vMapUv-.5)/.48;
          float flesh=smoothstep(.05,.14,r)*(1.-smoothstep(.85,.93,r))
                      *(1.-smoothstep(.08,.37,diffuseColor.b));
          vec2 radial=(vMapUv-.5)/max(.48*r,.0001);
          float angle=10.7*atan(radial.y,radial.x+.00001)-1.88;
          float crease=1.-smoothstep(.3,.99,cos(angle));
          diffuseColor.rgb*=mix(vec3(1.),vec3(1.11,1.37,.69)*(.76+.24*crease),flesh);
        #endif`).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        #ifdef RIND
          normal=normalize(normal+tbn*vec3(.24*grain.xy+.14*zest.xy,0.));
        #else
          // Broader facets under the fine juice cells, fixed to the slice.
          vec2 cells=texture2D(normalMap,vNormalMapUv,1.35).xy-.5;
          vec2 slope=.136*sin(angle)*vec2(radial.y,-radial.x)/max(.42,r);
          normal=normalize(normal+tbn*vec3((3.6*cells+.11*grain.xy+slope)*flesh,0.));
        #endif`).replace("#include <opaque_fragment>",`
        vec3 v=normalize(vViewPosition);
        vec4 pos=vec4(cameraPosition-vViewPosition,1.);
        vec3 q=(toCan*pos).xyz;
        float d=max(length(q.xz)-1.,abs(q.y)-1.78);
        float nearCan=exp(-max(0.,d)*2.72);
        float rim=pow(max(0.,1.-abs(dot(normal,v))),2.);
        vec3 kicker=normalize(vec3(4.7,2.4,-8.4));
        float visibility=backVisibility(q,kicker);
        float key=saturate(dot(normal,keyDir)*.5+.5);
        vec3 local=(toWedge*pos).xyz;
        vec3 ray=normalize(mat3(toWedge)*kicker);
        float k=dot(local,ray);
        float edgeLight=visibility*smoothstep(-.27,.48,k);
        #ifdef RIND
          float pores=smoothstep(.06,.42,length(mapN.xy));
          float edge=1.-saturate(dot(nonPerturbedNormal,v));
          float dimple=1.-pores*.39;
          outgoingLight*=mix(.26,.95,key)*dimple;
          outgoingLight+=vec3(.24,.061,.001)*rim*(.11+.89*visibility);
          outgoingLight+=vec3(.117,.033,.002)*edge*edge;
          outgoingLight+=vec3(1.08,.39,.06)*edgeLight*(.057+.94*rim)*dimple;
        #else
          // Path to the far side of the wedge, clipped by its other cut.
          float path=sqrt(max(0.,k*k+1.-dot(local,local)))-k;
          if(ray.y>.001)path=min(path,-local.y/ray.y);
          if(ray.z>.001)path=min(path,-local.z/ray.z);
          vec3 scatter=exp(-vec3(3.4,4.4,6.)*max(path,.04));
          float direct=max(0.,dot(-normal,kicker));
          vec3 trans=diffuseColor.rgb*vec3(2.05,1.75,.42)*scatter*visibility;
          // Absorb some of the fill in the thick, deep red cells near the core.
          float dense=(1.-smoothstep(.12,.91,r))*flesh;
          float card=dot(local,normalize(mat3(toWedge)*keyDir));
          float flag=smoothstep(-.45,.24,card);
          outgoingLight*=mix(.31,.95,key)*(1.-.28*dense)*mix(.43,1.,flag);
          outgoingLight+=trans*direct*flesh;
          outgoingLight+=vec3(.051,.013,.0004)*flesh*crease*(.25+.75*flag);
          outgoingLight+=vec3(.6,.26,.056)*smoothstep(.94,1.,r)*edgeLight;
          outgoingLight+=vec3(.092,.018,.002)*rim*r;
          // Two broad diffusion cards break into glints on the wet facets.
          vec3 reflected=reflect(-v,normal);
          float wet=pow(max(0.,dot(reflected,keyDir)),108.);
          wet+=.64*visibility*pow(max(0.,dot(reflected,kicker)),69.);
          outgoingLight+=vec3(1.14,1.07,.94)*wet*flesh;
        #endif
        outgoingLight*=1.-.7*nearCan;
        outgoingLight+=vec3(.041,.002,.0004)*nearCan;
        #include <opaque_fragment>`).replace("#include <tonemapping_fragment>",`
        #include <tonemapping_fragment>
        #ifndef RIND
          gl_FragColor.gb*=mix(vec2(1.),vec2(.96,.74),flesh);
        #endif`)}}i.getObjectByName("jugo").material=e}var nl=`
  float azar(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  float ruido(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+vec2(1.,1.)),f.x),f.y);
  }
`,Mh=`
  uniform float densidad;
  vec3 papel(vec2 px){
    float fibra=ruido(px*.55)*.5+ruido(px*.13)*.3+ruido(px*vec2(.9,.04))*.2;
    return vec3(.925,.902,.855)*(.965+.055*fibra);
  }
  float trazo(float x,float grosor){
    float w=fwidth(x);
    float d=abs(fract(x)-.5)*2.;
    return smoothstep(1.-grosor-w*1.6,1.-grosor+w*1.6,d)*(1.-smoothstep(.34,.9,w));
  }
  float tramado(vec2 q,float tono,vec2 px){
    // El pulso var\xEDa despacio a lo largo del trazo. El grano del papel lo corta apenas.
    float tiembla=(ruido(q*vec2(.9,.55))-.5)*.9;
    float a=trazo(q.x+q.y*.30+tiembla,.08+.62*smoothstep(.24,.98,tono));
    float b=trazo(q.x*.78-q.y*.74+tiembla*.8,.50*smoothstep(.52,1.,tono));
    float grano=.74+.36*ruido(px*.62);
    return clamp((a*smoothstep(.12,.42,tono)+b*smoothstep(.5,.85,tono)*.75)*grano,0.,1.);
  }
`,Sh=`
  float raya(float x,float px){
    float w=fwidth(x);
    float d=abs(fract(x-.5)-.5)/max(w,1e-5);
    return (1.-smoothstep(px-.6,px+.6,d))*(1.-smoothstep(.22,.62,w));
  }
`,Pp=`
  float firma(vec2 q){return smoothstep(.25,.6,texture2D(mapa,q).g);}
  float filo(vec2 q,float px){
    vec2 dx=dFdx(q)*px,dy=dFdy(q)*px;
    float a=firma(q+dx)-firma(q-dx),b=firma(q+dy)-firma(q-dy);
    return smoothstep(.25,.9,length(vec2(a,b)));
  }
`,$_=`
  uniform mat4 aLocal;
  varying vec3 N,V,L;varying vec2 vUv2;
  #ifdef CON_MAPA
    #define UV_PIEZA uv
  #else
    #define UV_PIEZA vec2(0.)
  #endif
  void main(){
    vec4 mv=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;V=-mv.xyz;
    L=(aLocal*modelMatrix*vec4(position,1.)).xyz;
    vUv2=UV_PIEZA;
    gl_Position=projectionMatrix*mv;
  }`,yh=`
  precision highp float;
  uniform vec3 keyDir;uniform sampler2D mapa;
  varying vec3 N,V,L;varying vec2 vUv2;
`,Ip={boceto:yh+nl+Mh+Pp+`
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.),v=normalize(V);
      vec2 px=gl_FragCoord.xy/densidad;
      float mira=abs(dot(n,v)),luz=clamp(dot(n,keyDir)*.62+.42,0.,1.);
      float tono=1.-luz,tinta=0.;
      vec2 q;
      #if FORMA==0
        // Cuerpo: la firma queda en blanco y el resto se trama siguiendo la curva.
        q=vec2(atan(L.x,L.z)*16.,L.y*13.);
        float blanca=firma(vUv2);
        tono=mix(clamp(tono*1.05+.10,0.,1.),.02,blanca);
        tinta=max(tinta,filo(vUv2,.9*densidad)*.92);
      #elif FORMA==1
        float r=length(L.xz);
        q=abs(n.y)>.55?vec2(atan(L.z,L.x)*r*15.,r*9.):vec2(atan(L.z,L.x)*17.,L.y*20.);
        tono=tono*.72+.10+.32*pow(1.-mira,2.);
      #elif FORMA==2
        vec3 c=texture2D(mapa,vUv2).rgb;
        q=vec2(atan(L.y,L.x)*11.,length(L.xy)*10.);
        tono=clamp(1.12-dot(c,vec3(.38,.62,.2))*1.25,0.,1.)*.86;
      #else
        q=vec2(atan(L.y,L.x)*12.,L.z*13.);tono=tono*.6+.26;
      #endif
      tinta=max(tinta,tramado(q,tono,px)*.78);
      // Contorno en dos pasadas, con la presi\xF3n irregular de la mano.
      float borde=1.-mira,mano=.75+.5*ruido(px*.045);
      tinta=max(tinta,smoothstep(.80,.93,borde)*mano);
      tinta=max(tinta,(smoothstep(.62,.66,borde)-smoothstep(.68,.73,borde))*.35*mano);
      vec3 col=mix(papel(px),vec3(.135,.125,.12),clamp(tinta,0.,1.)*.93);
      gl_FragColor=vec4(col,1.);
    }`,malla:yh+Sh+Pp+`
    uniform float densidad;
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.),v=normalize(V);
      float r=length(L.xz),a=atan(L.x,L.z)*.15915494,m=0.;
      #if FORMA==0
        m=max(raya(a*60.,.55*densidad),raya(L.y*8.8,.55*densidad));
        m=max(m*.72,filo(vUv2,.7*densidad));
      #elif FORMA==1
        float plano=smoothstep(.45,.75,abs(n.y));
        m=max(raya(a*60.,.5*densidad),mix(raya(L.y*26.,.5*densidad),raya(r*13.,.5*densidad),step(.5,plano)))*.8;
      #elif FORMA==4
        m=max(raya(L.x*19.,.5*densidad),max(raya(L.z*19.,.5*densidad),raya(L.y*34.,.5*densidad)))*.85;
      #elif FORMA==2
        m=max(raya(atan(L.y,L.x)*7.6394,.55*densidad),raya(length(L.xy)*9.,.55*densidad))*.85;
      #else
        m=max(raya(atan(L.y,L.x)*7.6394,.55*densidad),raya(L.z*9.,.55*densidad))*.85;
      #endif
      float borde=pow(1.-abs(dot(n,v)),3.);
      vec3 col=vec3(.022,.022,.025)+vec3(.96,.955,.93)*m*(.62+.38*max(0.,dot(n,v)))+vec3(.5)*borde*.5;
      gl_FragColor=vec4(min(col,1.),1.);
    }`,material:yh+`
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.),v=normalize(V);
      float cielo=.5+.5*n.y,frente=max(0.,dot(n,v)),borde=pow(1.-frente,4.);
      vec3 c;
      #if FORMA==0
        c=texture2D(mapa,vUv2).rgb;c=mix(c,c*c*(3.-2.*c),.25);
        c*=.62+.40*frente+.10*cielo;c+=vec3(.16)*borde;
      #elif FORMA==1 || FORMA==4
        float banda=.5+.5*sin(n.y*5.2+n.x*2.1+1.1);
        c=mix(vec3(.30,.305,.315),vec3(.80,.81,.82),banda*.72+.18*cielo);c+=vec3(.18)*borde;
      #else
        c=texture2D(mapa,vUv2).rgb*(.70+.36*frente+.1*cielo);
      #endif
      gl_FragColor=vec4(min(c,1.),1.);
    }`},Lp={boceto:nl+Mh+`
    varying vec3 W,norm,rest;varying float thickness;
    void main(){
      vec3 n=normalize(norm),v=normalize(cameraPosition-W);
      vec2 px=gl_FragCoord.xy/densidad;
      float tinta=0.;
      #ifdef BEADS
        float r=length(rest.xy);if(r>1.)discard;
        tinta=smoothstep(.66,.8,r)*.9+.25*smoothstep(.2,.9,dot(rest.xy,vec2(.6,-.8)));
      #else
        float borde=1.-abs(dot(n,v));
        float onda=n.y*3.4+n.x*2.2+.5*ruido(rest.xy*4.);
        float w=fwidth(onda),d=abs(fract(onda)-.5);
        tinta=smoothstep(.74,.9,borde)*.95;
        tinta=max(tinta,(1.-smoothstep(w*.5,w*1.7,d))*(1.-smoothstep(.12,.5,w))*.6);
        tinta=max(tinta,.13*smoothstep(.1,.9,borde));
      #endif
      tinta*=.70+.42*ruido(px*.6);
      if(tinta<.03)discard;
      gl_FragColor=vec4(vec3(.15,.145,.15),clamp(tinta,0.,1.)*.92);
    }`,malla:Sh+`
    uniform float densidad;
    varying vec3 W,norm,rest;varying float thickness;
    void main(){
      vec3 n=normalize(norm),v=normalize(cameraPosition-W);
      float m;
      #ifdef BEADS
        float r=length(rest.xy);if(r>1.)discard;
        m=smoothstep(.7,.9,r)*.75;
      #else
        m=max(raya(rest.x*13.,.45*densidad),max(raya(rest.y*13.,.45*densidad),raya(rest.z*13.,.45*densidad)))*.62;
        m=max(m,pow(1.-abs(dot(n,v)),3.)*.42);
      #endif
      if(m<.03)discard;
      gl_FragColor=vec4(vec3(.80,.88,.95),m);
    }`,material:`
    varying vec3 W,norm,rest;varying float thickness;
    void main(){
      vec3 n=normalize(norm),v=normalize(cameraPosition-W);
      float a,b=1.-abs(dot(n,v));
      #ifdef BEADS
        float r=length(rest.xy);if(r>1.)discard;
        a=.28+.5*smoothstep(.5,1.,r);
      #else
        a=.20+.62*pow(b,1.8);
      #endif
      vec3 c=mix(vec3(.50,.62,.70),vec3(.88,.94,.97),smoothstep(-.2,.9,n.y)*.6+.4*b);
      gl_FragColor=vec4(c,a);
    }`},Dp={boceto:nl+Mh+`
    uniform vec2 centro;uniform vec2 lado;
    float guia(float d,float px){return 1.-smoothstep(px*.4,px*1.5,abs(d));}
    void main(){
      vec2 px=gl_FragCoord.xy/densidad;
      vec3 c=papel(px);
      // Ejes y elipses de construcci\xF3n, muy suaves.
      vec2 q=px-centro*lado;float h=lado.y,g=0.;
      mat2 m=mat2(.9405,-.3398,.3398,.9405);vec2 e=m*q;
      g=max(g,guia(e.x,1.)*step(abs(e.y),h*.56));
      g=max(g,guia(e.y,1.)*step(abs(e.x),h*.40)*.7);
      g=max(g,guia(e.x-h*.205,1.)*step(abs(e.y),h*.5)*.6);
      g=max(g,guia(e.x+h*.205,1.)*step(abs(e.y),h*.5)*.6);
      g=max(g,guia(length(q)-h*.47,1.)*.5);
      float mano=.45+.75*ruido(px*.03);
      c=mix(c,vec3(.34,.33,.32),g*.30*mano);
      float vin=length((gl_FragCoord.xy/densidad/lado-.5)*vec2(1.1,1.2));
      c*=1.-.13*smoothstep(.35,.95,vin);
      gl_FragColor=vec4(c,1.);
    }`,malla:Sh+`
    uniform float densidad;uniform vec2 centro;uniform vec2 lado;
    void main(){
      vec2 q=(gl_FragCoord.xy/densidad-centro*lado)/lado.y;
      float g=max(raya(q.x*14.,.5*densidad),raya(q.y*14.,.5*densidad));
      float cae=1.-smoothstep(.25,.95,length(q));
      gl_FragColor=vec4(vec3(.014,.014,.016)+vec3(.105)*g*cae,1.);
    }`,material:nl+`
    uniform float densidad;uniform vec2 centro;uniform vec2 lado;
    void main(){
      vec2 q=(gl_FragCoord.xy/densidad-centro*lado)/lado.y;
      float d=length(q*vec2(.8,1.));
      vec3 c=mix(vec3(.235,.235,.245),vec3(.085,.085,.09),smoothstep(.1,1.05,d));
      c+=(azar(gl_FragCoord.xy)-.5)/200.;
      gl_FragColor=vec4(c,1.);
    }`};function Fp(i){let{scene:e,camera:t,can:n,fruit:r,light:s}=i,a=s.uniforms,o={keyDir:a.keyDir,densidad:{value:1},centro:{value:new le(.5,.5)},lado:{value:new le(1,1)}},l=[],c=null,h=y=>y==="cuerpo"?0:["anilla","remache"].includes(y)?4:1,u=(y,_,x,T)=>{let A={m:y};for(let C in Ip)A[C]=new yt({defines:{FORMA:C==="boceto"&&_===4?1:_,...T?{CON_MAPA:1}:{}},uniforms:{...o,aLocal:x,mapa:{value:T||null}},vertexShader:$_,fragmentShader:Ip[C],side:Vt});l.push(A)};for(let y of n.children)if(y.isMesh){if(y.name==="rocio_tapa"){l.push({m:y,boceto:c,malla:c,material:c});continue}if(!y.name){l.push({m:y,boceto:c,malla:c,material:y.material});continue}u(y,h(y.name),a.toCan,y.name==="cuerpo"?y.material.map:null)}for(let y of r.children){if(y.name==="jugo"){l.push({m:y,boceto:c,malla:c,material:c});continue}u(y,y.name==="cascara"?3:2,a.toWedge,y.material.map)}for(let y of i.cascada.group.children){if(y.isPoints){l.push({m:y,boceto:c,malla:c,material:c});continue}let _={m:y},x=y.material;for(let T in Lp)_[T]=new yt({defines:{...x.defines},uniforms:Object.assign({},x.uniforms,{densidad:o.densidad}),vertexShader:x.vertexShader,fragmentShader:Lp[T],transparent:!0,depthWrite:!1,side:Vt});l.push(_)}for(let y of e.children)y.isMesh&&l.push({m:y,boceto:c,malla:c,material:c});let d=new nt(new In(2,2));d.frustumCulled=!1;let f=new Cn;f.add(d);let g={};for(let y in Dp)g[y]=new yt({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Dp[y]});function v(y,_){let x=[];for(let T of l)x.push([T.m,T.m.material,T.m.visible]),T[_]?T.m.material=T[_]:T.m.visible=!1;d.material=g[_],y.render(f,t),y.render(e,t);for(let[T,A,C]of x)T.material=A,T.visible=C}function m(y){for(let _ of["boceto","malla","material"]){let x=l.map(T=>[T.m,T.m.material]);for(let T of l)T[_]&&(T.m.material=T[_]);d.material=g[_],y.compile(e,t),y.compile(f,t);for(let[T,A]of x)T.material=A}}function p(y,[_,x,T],A,C){let R=y.domElement,b=R.width,S=R.height,I=S/C;o.densidad.value=I,o.lado.value.set(b/I,C),o.centro.value.set(A[0],1-A[1]);let D=y.autoClear;y.autoClear=!1,y.setScissorTest(!0);for(let[F,k,H]of[["luz",T,1],["boceto",0,_],["malla",_,x],["material",x,T]]){let N=Math.round(k*b),j=Math.round(H*b);j-N<1||(y.setScissor(N,0,j-N,S),y.clear(),F==="luz"?y.render(e,t):v(y,F))}y.setScissorTest(!1),y.autoClear=D}return{pintar:p,preparar:m}}var{PI:Th,sin:pi,cos:Ah,max:Eh,min:Pr,pow:wh,floor:Q_}=Math,ey=Th*2,Is=.15,Rh=.43,mn=(i,e=0,t=1)=>(i=Eh(0,Pr(1,(i-e)/(t-e))),i*i*(3-2*i)),Up=(i,e,t,n=0,r=0,s=0)=>{let a=new nt(e,t);return i.add(a),a.position.set(n,r,s),a};function ty(i){let e={value:0},t=new yt({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ms,blendSrc:bs,blendDst:vr,blendSrcAlpha:vr,blendDstAlpha:gs,uniforms:{progress:e},vertexShader:`
      varying vec2 screen;
      void main(){
        screen=position.xy;
        gl_Position=vec4(screen,0.,1.);
      }`,fragmentShader:`
      varying vec2 screen;
      uniform float progress;
      void main(){
        float beam=progress*3.54-1.51-dot(screen,vec2(.48,-.52));
        float lit=smoothstep(-.48,.31,beam);
        float glint=1.-smoothstep(.0,.31,abs(beam-.04));
        vec3 exposure=mix(vec3(.028,.012,.016),vec3(1.),lit);
        exposure+=vec3(.24,.18,.11)*glint;
        gl_FragColor=vec4(exposure,1.);
      }`}),n=Up(i,new In(2,2),t);return n.frustumCulled=!1,n.renderOrder=11,r=>{e.value=r,n.visible=r<1}}function ny(i,e,{keyDir:t,toWedge:n,wedgeLight:r},s){let a=new Na,o=new Oa(new Int16Array(i),6);a.setIndex([0,1,2,0,2,3]),a.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setAttribute("centerDew",new Ti(o,3,0)),a.setAttribute("shapeDew",new Ti(o,3,3)),a.instanceCount=o.count;let l=new yt({transparent:!0,depthWrite:!1,uniforms:{label:{value:e},keyDir:t,toWedge:n,wedgeLight:r,crece:s},vertexShader:`
      ${_h}
      attribute vec3 centerDew,shapeDew;
      uniform float crece;
      varying float exposed;
      varying vec2 disk;
      varying vec3 N,X,Y,V;
      varying vec4 film;
      void main(){
        vec3 center=centerDew/16000.;
        vec2 radius=shapeDew.xy/500000.;
        // Cada gota aparece en su momento: primero las chicas, de abajo hacia arriba.
        float turno=fract(sin(dot(centerDew,vec3(12.9898,78.233,37.719))*.0001)*43758.5453);
        float nace=.55*turno+.25*smoothstep(-28000.,28000.,centerDew.y);
        radius*=smoothstep(nace,nace+.2,crece);
        float tilt=shapeDew.z/30000.;
        vec2 radial=normalize(center.xz);
        vec3 n=vec3(radial.x*cos(tilt),-sin(tilt),radial.y*cos(tilt));
        vec3 x=vec3(radial.y,0.,-radial.x),y=cross(n,x);
        N=normalize(normalMatrix*n);
        X=normalize(normalMatrix*x);
        Y=normalize(normalMatrix*y);
        V=normalize(-(modelViewMatrix*vec4(center,1.)).xyz);
        exposed=1.;
        if(wedgeLight>0. && center.y<.45){
          vec3 q=(toWedge*modelMatrix*vec4(center,1.)).xyz;
          exposed=(1.-.8*wedgeRay(q,keyDir,.24))*(1.-.6*exp(-2.5*max(0.,cutDistance(q))));
        }
        // Unwrap the actual print. The small correction follows the curved shoulders.
        float u=.5+atan(radial.x,radial.y)*.15915494;
        float v=.49442-center.y*.2676;
        float neck=max(0.,center.y-1.48),foot=max(0.,-center.y-1.55);
        v+=.49*foot*foot-.35*neck*neck;
        film=vec4(u,v,radius.x*.15915494/length(center.xz),-radius.y*.2676);
        // Extra room for the contact shadow only. The water ends at r=1.
        disk=position.xy*1.34;
        vec3 p=center+x*disk.x*radius.x+y*disk.y*radius.y+n*.34*radius.x;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 disk;
      varying vec3 N,X,Y,V;
      varying vec4 film;
      varying float exposed;
      uniform vec3 keyDir;
      uniform sampler2D label;
      void main(){
        // Antialias using the projected footprint, also for subpixel glints.
        vec2 dx=dFdx(disk),dy=dFdy(disk);
        float px=sqrt(max(dot(dx,dx),dot(dy,dy)));
        float aa=clamp(.53*px,.03,.78);
        float detail=1.-smoothstep(.23,1.72,px);
        float r=length(disk);
        float cover=1.-smoothstep(1.-aa,1.+.56*aa,r);
        vec3 key=keyDir;
        vec2 axis=vec2(dot(X,key),dot(Y,key));
        axis*=inversesqrt(dot(axis,axis)+.035);
        float shadow=1.-smoothstep(.74-aa*.44,1.11+.32*aa,length(disk+.19*axis));
        shadow*=.34*detail*(1.-cover)*exposed;
        if(cover+shadow<.001)discard;
        float h=sqrt(max(0.,1.-r*r));
        vec3 D=X*disk.x+Y*disk.y;
        vec3 n=normalize(.68*D+N*(.18+h));
        // Refract through the cap into the tangent plane of the printed label.
        vec3 ray=refract(-V,n,.7502);
        vec2 bent=disk+vec2(dot(ray,X),dot(ray,Y))*(.70*h/max(.48,-dot(ray,N)));
        vec2 uvPrint=film.xy+bent*film.zw;
        vec3 ink=sRGBTransferOETF(textureGrad(label,uvPrint,dx*film.zw,dy*film.zw)).rgb;
        float lit=clamp(dot(N,key)*.72+.21,.08,.9)*sqrt(exposed);
        float edge=smoothstep(.57,1.,r);
        float down=-dot(disk,axis);
        // Warm light concentrates in a crescent opposite the key.
        float caustic=smoothstep(.07,.86,down)*(1.-smoothstep(.78,1.02,r));
        vec3 base=ink*lit*(.75-.42*edge+.48*caustic)+vec3(.61,.25,.095)*caustic*lit;
        vec3 halfKey=normalize(key+V);
        vec3 halfRim=normalize(vec3(.97,.24,-.29)+V);
        vec3 R=reflect(-V,n);
        float shine=pow(max(0.,dot(n,halfKey)),mix(18.,84.,detail))*exposed;
        shine+=.68*pow(max(0.,dot(n,halfRim)),mix(19.,83.,detail));
        float card=(R.x+.17*R.y+.73)/(.075+.14*(1.-detail));
        shine+=.55*exp(-card*card)*smoothstep(-.2,.5,R.y)*exposed;
        shine=clamp(shine*(.055+1.29*detail)*(.37+.73*lit),0.,1.);
        vec3 color=mix(base,vec3(1.,.99,.963),shine);
        float whiteInk=smoothstep(.36,.89,ink.g);
        float density=mix(1.,.29+.2*detail,whiteInk);
        float surface=cover*mix((.053+detail*(.36+.22*edge+.12*caustic))*density,1.,shine);
        shadow*=density;
        float alpha=surface+shadow;
        gl_FragColor=vec4(color*surface/max(.0001,alpha),alpha);
      }`}),c=new nt(a,l);return c.frustumCulled=!1,c.renderOrder=-1,c}function iy(){return new yt({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 N;
      void main(){
        N=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 N;
      void main(){
        vec3 n=normalize(N);
        float rim=pow(1.-abs(n.z),3.);
        float light=pow(max(.0,dot(n,normalize(vec3(-.4,.42,.83)))),24.);
        gl_FragColor=vec4(vec3(.99,.95,.87),.012+.148*rim+.69*light);
      }`})}async function Np(i){let e=await fetch(i);if(!e.ok)throw new Error(i+" ("+e.status+")");return e.arrayBuffer()}async function ry(i,e){await i.ready;let[t,n,r]=new Uint32Array(e,0,3),s=new Int16Array(t*4),a=new Uint32Array(n);i.decodeGltfBuffer(new Uint8Array(s.buffer),t,8,new Uint8Array(e,12,r),"ATTRIBUTES"),i.decodeGltfBuffer(new Uint8Array(a.buffer),n,4,new Uint8Array(e,12+r),"TRIANGLES");let o=new Float32Array(t*3),l=new Uint8Array(t);for(let h=0;h<t;h++){for(let u=0;u<3;u++)o[3*h+u]=s[4*h+u]*1e-4;l[h]=s[4*h+3]||80}let c=new wt;return c.setAttribute("position",new rt(o,3)),c.setAttribute("chord",new rt(l,1)),c.setIndex(new rt(a,1)),c.computeVertexNormals(),c}function sy(i,e){for(let t of i.children){let n=t.material,r=t.name==="cuerpo";if(!r&&(!n?.name?.startsWith("aluminio")||t.name==="base"))continue;let s=n.onBeforeCompile;n.onBeforeCompile=(a,o)=>{s(a,o),a.uniforms.cenital=e,a.fragmentShader=`uniform float cenital;
`+a.fragmentShader.replace("#include <opaque_fragment>",r?`
          if(cenital>0.){
            // Dos ventanas de borde neto y el difusor de arriba sobre el hombro.
            // Usa la normal sin el grano, para que el borde del reflejo salga limpio.
            vec3 lisa=normalize(vNormal);
            float xl=dot(across,lisa),sl=dot(axis,lisa),cae=smoothstep(.02,.16,.5+y)*(1.-.75*smoothstep(-.12,-.5,y));
            float curva=.16*sl*sl;
            float v1=smoothstep(.088,.066,abs(xl+.275-curva))*(.55+.45*smoothstep(-.36,-.2,xl));
            float v2=smoothstep(.040,.026,abs(xl-.30-curva))*.62;
            float hombro=smoothstep(.36,.50,sl)*(1.-smoothstep(.70,.86,sl));
            float difusor=hombro*smoothstep(.16,.02,xl-.30*(sl-.5))*smoothstep(-.96,-.5,xl);
            float hilo=smoothstep(.030,.012,abs(sl-.36))*smoothstep(-.1,.2,xl)*(1.-smoothstep(.55,.9,xl));
            vec3 brillo=vec3(.80,.13,.09)*(v1*.86+v2)*cae*(1.-smoothstep(.34,.52,abs(sl)))*(.46+.34*smoothstep(-.3,.45,y));
            brillo+=vec3(.95,.12,.07)*(.50*difusor+.46*hilo);
            brillo=brillo*(1.-.86*ink)+vec3(.30)*ink*smoothstep(-.95,-.2,xl)*(1.-smoothstep(.35,.95,xl));
            outgoingLight=mix(outgoingLight,outgoingLight*mix(.52,.9,ink)+brillo,cenital);
          }
          #include <opaque_fragment>`:`
          if(cenital>0.){
            vec3 rayo=reflect(-normalize(vViewPosition),normal);
            // Difusor rectangular sobre la lata, apenas detr\xE1s.
            float dx=smoothstep(.62,.30,abs(rayo.x+.04)),dz=smoothstep(.36,.10,rayo.z)*smoothstep(-.92,-.62,rayo.z);
            float techo=dx*dz*smoothstep(.1,.45,rayo.y);
            float degrade=.72+.38*smoothstep(-.7,.2,rayo.z)+.16*rayo.x;
            // El anillo interior devuelve el piso y la pared del estudio.
            float pared=.34*smoothstep(.10,.5,rayo.y)*smoothstep(-.95,-.55,rayo.x)*(1.-smoothstep(.2,.8,rayo.x))+.05;
            vec3 metal=vec3(.985,.99,1.)*(techo*degrade*1.5+pared);
            metal*=mix(.10,1.,pow(cavity,1.1))*(1.-inside*.5*max(.8*shade,.5*lip))*(.93+.14*polish);
            outgoingLight+=metal*cenital;
          }
          #include <opaque_fragment>`)}}}var Ki={rx:.6624,ry:-.1862,rz:-.0299,d:17.5,x:474.1,y:628.9,escala:237.84};async function Op(i,e){let t=new ji().setMeshoptDecoder(ja),n=async N=>t.parseAsync(await Np("media/"+N+".bin"),""),r=iy(),s=new Et,a=new Cn,o=new It(25.8,1,.1,30);a.environment=i,o.position.z=11;let l=ty(a),c={value:0},h={value:0},u={value:1},d={value:new le},f,g,v,m=!1,p=null,[y,_]=await Promise.all([n("lata-web"),new Yn().loadAsync("media/lata-lid.webp").catch(()=>null)]),x=await y.parser.getDependency("bufferView",y.parser.json.extras.dewView);f=y.scene.getObjectByName("lata_cocacola"),f.scale.setScalar(1.055);let T=f.getObjectByName("rocio_tapa");T.material=r,g=Rp(a,f,s,_);let A={value:0};sy(f,A);let C=f.children.filter(N=>N.name!=="rocio_tapa").reduce((N,j)=>N+(j.geometry?.index?.count||0)/3,0),R=ny(x,f.getObjectByName("cuerpo").material.map,g.uniforms,c);f.add(R),a.add(f);let b=a.getObjectByName("Luz de fondo"),S=a.getObjectByName("Grano de pel\xEDcula");Object.assign(b.material.uniforms,{entrada:h,firma:u,corrida:d}),b.material.fragmentShader=b.material.fragmentShader.replace("uniform float time,impact,finish;","uniform float time,impact,finish,entrada,firma;uniform vec2 corrida;").replace("vec2 p=tile*frame;","vec2 p=(tile-corrida)*frame;").replace("color=color*vignette+signature(sweep);","color=color*vignette;if(firma>0.)color+=signature(sweep)*firma;").replace("vec4(max(vec3(0.),color+dither/255.),1.)","vec4(max(vec3(0.),color*entrada+dither/255.),1.)");let I=Promise.all([n("naranja-web"),Np("media/splash.bin").then(N=>ry(ja,N))]).then(([N,j])=>{s.add(...N.scene.getObjectByName("naranja_sanguina").children),Cp(s,r,g.uniforms);let B=39322;v=ay(()=>(B=1664525*B+1013904223>>>0)/4294967296,j,g.uniforms,e),a.add(v.group,s),m=!0,p=Fp({scene:a,camera:o,can:f,fruit:s,light:g,cascada:v})});function D(N,j){let{p:B=0,t:Y=0,x:te=0,y:ce=0,frente:we=0,acerca:fe=1,sube:Pe=0,giro:Ve=0}=j,q=Eh(0,Pr(1,B)),$=Pr(1,q*2),oe=mn(q,.5,1),Me=$*(.5+$*(2-1.5*$)),Te=Pr(1,q/.295),qe=1-(1-Te)**3*(1+2*Te+3*Te*Te),et=qe*(1-mn(q,.19,Rh)),L=mn(q,.07,.29)*(1-mn(q,.29,.57)),ne=mn(N,.54,.695)*(1-mn(N,.76,.98)),Q=1-mn(N,.63,.99),Z=Pr((1-.062*Me-.055*oe-.043*(1-qe))*(1-.036*L-.105*ne),N*(.89+.21*Q)),J=Z*fe;o.position.y=(.08+.26*mn(N,.53,.71))*(1-mn(N,.71,.97))*(1-we),o.aspect=N,o.zoom=J,f.rotation.order="ZXY",f.rotation.set(.14+.32*Me-.22*oe+.034*pi(Y*.92)+ce*.066,-.045+.105*Me-.1*oe+.071*pi(.63*Y)+te*.1,.16-.51*Me+.48*oe+.03*Ah(Y*.86));let me=Pr(1,N/.94);f.position.set(-.025-.14*Me+(.53+.13*me)*oe,.025-.03*Me-.126*L+.37*(1-qe)-.145*et,-.55+.88*Me-.68*oe);let re=mn(q,.17,.5),be=4*re*(1-re),Ye=Eh(0,9.95*Math.tan(o.fov*Th/360)/Z-o.position.y-2.84);s.visible=m&&q>.17,s.scale.setScalar(.46+.35*re+.25*oe),s.position.set(.83-.25*re-1.49*oe+.08*te+.18*be,-3.35-Ye+(2.39+Ye)*re+.39*oe+.05*pi(Y+.6),1.54+.19*oe+.77*oe*(1-oe)),s.rotation.order="ZXY",s.rotation.set(-.61+.245*oe+.092*pi(.66*Y)-.12*ce,-.47-.14*oe+.1*te+.085*pi(Y*.71),-.65+1.06*re+.16*be-.42*oe+.067*Ah(.73*Y));let Xe=.84*mn(q,.35,.5)*(1-oe);if(Xe>0){let V=(X,ee)=>X+(ee-X)*Xe;f.rotation.set(V(f.rotation.x,.444),V(f.rotation.y,-.04),V(f.rotation.z,-.347)),f.position.y=V(f.position.y,.048),s.rotation.set(V(s.rotation.x,-.54),V(s.rotation.y,-.5),V(s.rotation.z,.48)),s.position.x-=Xe*(.02+.08*te),s.position.y+=Xe*(.02-.05*pi(Y+.6))}if(f.position.y+=.045*pi(.97*Y),o.position.z=11,we>0){let V=we,X=j.tapa||0,ee=(K,Ie)=>K+(Ie-K)*V;f.rotation.set(ee(f.rotation.x,Ki.rx*X+ce*.03),ee(f.rotation.y,Ki.ry*X+Ve+te*.05),ee(f.rotation.z,Ki.rz*X)),f.position.set(ee(f.position.x,0),ee(f.position.y,0),ee(f.position.z,0)),o.position.z=11+(Ki.d-11)*X*V,o.zoom=J*o.position.z/11}f.position.y+=Pe,o.updateProjectionMatrix(),g.update(o,q,Y,re,Me,oe,te,ce),j.barrido&&(g.uniforms.lightPan.value+=j.barrido),A.value=we>0&&j.tapa||0,h.value=j.fondo??1,u.value=j.firma??1,b.visible=h.value>.002,S.visible=j.grano??b.visible,c.value=j.crece??1,T.visible=c.value>.6,R.visible=c.value>0,l(j.expone??1),v?.update(q,Y,te,ce,N,Q,f.matrix),v&&(j.sinAgua||q<=Is)&&(v.group.visible=!1);let[E,M]=j.ancla||[.5,.5];d.value.set(E*2-1,1-M*2),E!==.5||M!==.5?o.setViewOffset(1e3*N,1e3,(.5-E)*1e3*N,(.5-M)*1e3,1e3*N,1e3):o.clearViewOffset()}function F(N,j,B,Y=1e3){D(j,B),v?.illuminate(N,o),B.cortes&&p&&B.cortes[2]>0?p.pintar(N,B.cortes,B.ancla||[.5,.5],Y):N.render(a,o)}async function k(N){let j=()=>new Promise(Y=>window.requestIdleCallback?requestIdleCallback(Y,{timeout:200}):setTimeout(Y,30)),B=new Set;a.traverse(Y=>{let te=Y.material;if(te)for(let ce of["map","normalMap","roughnessMap","metalnessMap","clearcoatNormalMap"])te[ce]&&B.add(te[ce])});for(let Y of B)await j(),N.initTexture(Y);await j(),D(1.6,{p:.5}),await(N.compileAsync?.(a,o)??N.compile(a,o)),await j(),p?.preparar(N)}function H(N){D(N,{frente:1,p:0,crece:0,fondo:0}),f.updateMatrixWorld(!0);let j=o.zoom,B=new Ot,Y=new Ot;for(let we of["cuerpo","aro","base"])B.union(Y.setFromObject(f.getObjectByName(we),!0));o.updateMatrixWorld(!0);let te=new P(0,B.max.y,.25).project(o).y,ce=new P(0,B.min.y,.25).project(o).y;return{alto:(te-ce)/2,centro:.5-(te+ce)/4,unidad:j/(22*Math.tan(o.fov*Th/360))}}return{scene:a,camera:o,posar:D,pintar:F,medida:H,triangulos:C,gotas:x.byteLength/12,preparar:k,resto:I,can:f,fruit:s,light:g,get cascada(){return v},get completo(){return m},fondo:b,grano:S}}function ay(i,e,{toCan:t,toWedge:n,wedgeLight:r,keyDir:s,splashLight:a},o){let l=new Et,c=new Fe,h=new Fe,u=new P,d={toCan:t,toWedge:n,wedgeLight:r,keyDir:s,clock:{value:0},phase:{value:0},rise:{value:0},launch:{value:0},rim:{value:c}},f=Ap(l,d),{sheet:g,bead:v}=f,m=Up(l,e,g);m.frustumCulled=!1;let p=[],y=e.getAttribute("position");for(let R=0;R<1390;R++){let b=new P().fromBufferAttribute(y,Q_(i()*y.count)),S=new P(b.x*.65+i()-.5,i()*1.56-.31,i()-.5).normalize(),I=.175+.62*wh(i(),1.64);b.x+=I*(i()-.5)*2,b.y+=I*(i()-.35)*2,b.z+=I*(i()+.15);let D=.006+.039*wh(i(),5);p.push({pt:b,d:S,r:D})}let _=new In(2.32,2.32),x=new pr(_,v,p.length),T=new Rt,A=[];p.forEach(({pt:R,d:b,r:S},I)=>{T.position.copy(R),T.scale.set(S*.83,S*(.86+wh(i(),3)*1.21),S*.91),T.rotation.z=Math.atan2(-b.x,b.y),T.updateMatrix(),x.setMatrixAt(I,T.matrix);let D=1.13-5.5*S;A.push((.41*R.x+.85*b.x)*D,(1.1*b.y+(i()-.5)*2.44+1)*D,.53*i(),i()*ey)}),_.setAttribute("flight",new si(new Float32Array(A),4)),x.frustumCulled=!1,x.renderOrder=2,l.add(x),f.link(),l.add(Ep(p,i,d,e));let C=Tp(e,l,d,a,o);return{group:l,illuminate:C,update(R,b,S,I,D,F,k){let H=mn(R,.06,.46),N=mn(R,.5,1);if(l.visible=R>Is,!l.visible)return;d.rise.value=mn(R,Is,Is+.063);let j=1-mn(D,.93,1.32);l.position.set(.05*S,-2.28*(1-H)-.205*N+.048*pi(.93*b)+.055*I,.065*Ah(b*.8));let B=.6+.4*H+.052*N;l.scale.set(B*(1-.24*j-.09*F),.19+.81*H+.052*N,B),l.rotation.set(.032*pi(b*.73)-.05*I,.12*S+.43*(R-.5),-.25*(1-H)-.17*N+.03*pi(b*.62)),d.launch.value=Pr(1,(R-Is)/(Rh-Is)),R<Rh&&(l.updateMatrix(),u.set(0,-1.765,0).applyMatrix4(k),c.copy(l.matrix).invert().multiply(h.makeTranslation(u))),d.clock.value=b,d.phase.value=R-.5,f.begin()}}}var il=class{constructor({carpeta:e,paquetes:t,extra:n=[],mapa:r,ventana:s=8,alCambiar:a}){Object.assign(this,{carpeta:e,paquetes:t,extra:n,mapa:r,ventana:s,alCambiar:a}),this.total=r.length,this.blobs=new Array(this.total),this.listos=new Map,this.pedidos=new Set,this.i=0}cargar(){return this.cargando??=this.bajar(this.paquetes)}cargarExtra(){return this.cargandoExtra??=this.bajar(this.extra)}bajar(e,t=2){let n=[...e],r=async()=>{for(;n.length;){let s=n.shift();for(let a=0;a<2;a++)try{let o=await fetch(this.carpeta+s+".bin");if(!o.ok)throw Error(o.status);this.leer(await o.arrayBuffer());break}catch(o){a&&console.warn("Secuencia de la lata",s,o)}this.alCambiar?.()}};return Promise.all(Array.from({length:t},r))}leer(e){let t=new DataView(e);for(let n=0;n<e.byteLength;){let r=t.getUint16(n,!0),s=t.getUint32(n+2,!0);this.blobs[r]=new Blob([new Uint8Array(e,n+6,s)],{type:"image/webp"}),n+=6+s}}posicion(e){let t=this.mapa;if(e<=t[0])return 0;if(e>=t[t.length-1])return t.length-1;let n=0,r=t.length-1;for(;r-n>1;){let s=n+r>>1;t[s]<=e?n=s:r=s}return n+(e-t[n])/(t[r]-t[n])}cercano(e,t){for(let n=0;n<this.total;n++){if(t-n>=0&&e(t-n))return t-n;if(t+n<this.total&&e(t+n))return t+n}return-1}pedir(e){e<0||!this.blobs[e]||this.listos.has(e)||this.pedidos.has(e)||this.pedidos.size>=4||(this.pedidos.add(e),createImageBitmap(this.blobs[e]).then(t=>{if(this.pedidos.delete(e),!this.activa||Math.abs(e-this.i)>this.ventana*2)return t.close();this.listos.set(e,t),this.alCambiar?.()},()=>{this.pedidos.delete(e),this.blobs[e]=null}))}en(e){this.activa=!0;let t=this.i=Math.round(e);this.pedir(this.cercano(r=>this.blobs[r],t));for(let r=0;r<=this.ventana;r++)this.pedir(t+r),this.pedir(t-r);for(let[r,s]of this.listos)Math.abs(r-t)>this.ventana*2&&this.listos.size>3&&(s.close(),this.listos.delete(r));let n=this.cercano(r=>this.listos.has(r),t);return n<0?null:{imagen:this.listos.get(n),i:n}}soltar(){if(this.activa){this.activa=!1;for(let e of this.listos.values())e.close();this.listos.clear()}}};var Ch={escritorio:{paquetes:["guia","1","2","3","4","5"],extra:["sin3d"],mapa:[25,26,27,28,29,30,31,32,32.5,33,33.5,34,34.5,35,35.333,35.667,36,36.5,37,37.5,38,38.5,39,40,41,42,43,44,45,46,47,48,49,50,51,52,52.5,53,53.5,54,54.5,55,55.333,55.667,56,56.333,56.667,57,57.333,57.667,58,58.333,58.667,59,59.333,59.667,60,60.333,60.667,61,61.5,62,62.5,63,63.5,64,64.5,65,65.5,66,66.5,67,68,69,70,71,72,73,74,74.5,75,75.333,75.667,76,76.333,76.667,77,77.5,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,94.5,95,96,97,98,99,99.333,99.667,100,100.333,100.667,101,101.5,102,103,104,105,106,107,108,109,109.5,110,110.5,111,111.333,111.667,112,112.333,112.667,113,113.333,113.667,114,114.333,114.667,115,115.5,116,116.5,117,117.5,118,119,120,121,122,123,124,125,126,127,128,129,130,130.5,131,131.333,131.667,132,132.5,133,134,134.333,134.667,135,135.5,136,137,138,139,140,141,142,143,143.333,143.667,144,144.333,144.667,145,145.333,145.667,146,146.333,146.667,147,148,149,149.5,150,150.5,151,151.5,152,152.5,153,153.5,154,154.5,155,155.5,156,156.5,157,157.5,158,158.5,159,160,161,162,167]},celular:{paquetes:["guia","1","2","3","4"],extra:["sin3d"],mapa:[25,27,29,31,32.5,33.5,34.5,35.333,36,37,38,39,41,43,45,47,49,51,52.5,53.5,54.5,55.333,56,56.667,57.333,58,58.667,59.333,60,60.667,61.5,62.5,63.5,64.5,65.5,66.5,68,70,72,74,75,75.667,76.333,77,78,80,82,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,99.667,100,100.333,101,102,104,106,108,109.5,110.5,111.333,112,112.667,113.333,114,114.667,115.5,116.5,117.5,119,121,123,125,127,129,130.5,131.333,132,133,134.333,135,136,138,140,142,143.333,144,144.667,145.333,146,146.667,148,149,149.5,150.5,151.5,152.5,153.5,154.5,155.5,156.5,157.5,158.5,160,162,167]}};var oy=20.18,zp=.86,Ji=[9.05,9.82],Gp=1.72,rl=[[0,0],[3.9,3.9],[5.1,4.7],[5.65,5.2],[6.65,6],[8,7],[10.05,Ji[0]],[11.8,Ji[1]],[20.18,18.2]],Wp=(i,e,t)=>{if(i<=0)return i;let n=0;for(;n<rl.length-2&&i>rl[n+1][e];)n++;let r=rl[n],s=rl[n+1];return r[t]+(i-r[e])*(s[t]-r[t])/(s[e]-r[e])},cy=i=>Wp(i,0,1),ly=i=>Wp(i,1,0),Ir=11.44,Ds=[11.47,11.64],Ls=[6.84,6.94],uy={almohadilla_D:[-14.6,-152,0],tela_D:[-6.9,-113,.05],marco_D:[-3.1,-85,.1],tornillos_D:[1.5,-66,.14],bafle_D:[-1.6,-48,.18],diafragma_D:[0,0,.3],bobina_D:[2.3,21,.3],iman_D:[2.9,42,.27],placa_D:[12,88,.2],carcasa_D:[9.2,132,.12],botones_D:[13.2,136,.12],brazo_D:[14,172,.06],bisagra_D:[12,170,.06],terminal_D:[11,169,.06],tapa_D:[17.8,212,.02],logo_D:[22.3,220,0]},Bp=/^(diafragma|bobina|iman)_D$/,hy=[["almohadilla_D",[49,-49,0],"Almohadilla",1,.055],["tela_D",[56.7,-34,0],"Tela",1,.17],["bafle_D",[61,-47,0],"Rejilla",1,.06],["diafragma_D",[63.6,19.8,0],"Membrana<u>, 40 mm</u>",-1,.17],["bobina_D",[66,-8.3,0],"Bobina",1,.17],["iman_D",[66.5,20.6,0],"Im\xE1n",-1,.08],["placa_D",[75.6,-26,0],"Placa<u> Bluetooth</u>",1,.13],["carcasa_D",[72,49,0],"Carcasa",-1,.07],["tapa_D",[81,-28,0],"Tapa",1,.09]],kp=i=>({giro:Qe([[-1,[4,-16,0]],[0,[4,-7,0],ot],[.9,[5,3,0],ot],[1.55,[-2.8,49,-4.7]],[2.05,[-2.4,45.5,-4.3],ot],[2.9,i?[3,37,61]:[7,35,11.5]],[3.45,i?[3,42,60]:[7.4,40,11],ot],[4,[-7,54,5]],[4.26,[-9,58,6],ot],[4.66,[9,90,0]],[4.98,[9,90,0]],[5.44,[-2.8,49,-4.7]],[6.4,[-1.6,42,-4],ot]]),alto:Qe([[-1,.27],[.9,.262,ot],[1.55,.244],[2.05,.247,ot],[2.9,.263],[3.45,.256,ot],[4,.064],[4.24,.078,ot],[4.66,.15],[5.02,.205],[5.44,.252],[6,.246,ot]]),ancho:Qe([[-1,.215],[.9,.21,ot],[1.55,.196],[2.05,.2,ot],[2.9,.27],[3.45,.264,ot],[4,.054],[4.24,.062,ot],[4.66,.112],[5.02,.16],[5.44,.2],[6,.196,ot]]),ancla:Qe(i?[[0,[.5,.4]],[.9,[.5,.4]],[1.55,[.5,.35]],[2.05,[.5,.35]],[2.9,[.47,.335]],[3.45,[.47,.335]],[4,[.52,.36]],[4.72,[.5,.35]],[5.35,[.5,.36]]]:[[0,[.5,.455]],[.9,[.5,.455]],[1.55,[.715,.5]],[2.05,[.715,.5]],[2.9,[.525,.58]],[3.45,[.525,.58]],[4,[.715,.5]],[4.72,[.7,.5]],[5.35,[.715,.5]]]),estudio:Qe([[.3,0],[1.4,1],[2.05,1],[2.85,1.35],[3.5,1.35],[4.05,1]]),env:Qe([[-1,0],[.45,.015],[1.4,.43],[2.05,.43],[2.85,.72],[3.5,.72],[4,.7],[4.5,.62],[5,.38]]),contorno:Qe([[-1,.1],[-.2,.3],[.55,1],[.95,1],[1.55,.07],[2.05,.07],[2.8,.1],[4,0]]),rebote:Qe([[4.44,0],[4.72,1],[6.04,1],[6.34,0]]),key:Qe([[.4,0],[1.4,1.78],[2.05,1.78],[2.85,2.4],[3.5,2.4],[4,1.7]]),kicker:Qe([[-1,.2],[.55,.65],[1.4,2.45],[2.05,2.45],[2.85,3.2],[4,2.2]]),edge:Qe([[.5,0],[1.4,1.18],[2.85,1.6],[4,1.2]]),luzGira:Qe([[.4,-1.15],[1.55,0],[2.05,.28,ot],[2.9,.1],[3.45,.32,ot],[4,-.1],[4.6,.25,ot],[5.35,0],[6.4,.35,ot]]),abre:Qe([[2.05,0],[2.95,1],[3.45,1.05,ot],[4,2],[4.66,2],[5.1,0]]),retira:Qe([[2.05,0],[2.85,1],[4.92,1],[5.4,0]]),sube:Qe([[3.84,0],[4.2,.0105],[4.62,.014],[4.9,.007],[5.3,.008],[5.96,.024,ot]]),brasa:Qe([[3.82,0],[4.12,1]]),frente:Qe([[4.34,-3],[4.76,27,ot]]),silencio:Qe([[6.02,-4],[6.56,26,ot]]),fondo:Qe([[4.9,0],[5.1,.13]]),apaga:Qe([[6.04,0],[6.3,1]]),suelta:Qe([[5.99,0],[6.1,1,op]]),vuela:Qe([[6.08,0],[6.8,1,ot]])}),dy=i=>{let e=.14/Gp,t=1/(1-e);return i<e?t*i*i/(2*e):i>1-e?1-t*(1-i)*(1-i)/(2*e):t*(i-e/2)},Vp=i=>({cuadro:Qe([[7,25],[7.72,46],[7.95,46],[8.72,84],[Ji[0],84.2],[Ji[1],121.6,dy],[10.1,121.9],[10.95,143],[11.16,143.2],[Ir,149,dh],[11.9,162]]),foco:Qe([[6.4,[473,550]],[7.05,[473,550]],[7.6,[478,530]],[8.05,[480,530]],[8.7,[482,524]],[9.05,[482,524]],[9.8,[480,590]],[10,[480,590]],[10.45,i?[481,430]:[481,392]],[10.95,i?[481,430]:[481,400]],[Ir-.04,[479,470]]]),escala:Qe(i?[[6.4,.4],[7.05,.4],[7.6,.55],[8.05,.56],[8.7,.62],[9.05,.62],[9.8,.62],[10,.62],[10.45,.86],[10.95,.88],[Ir-.04,.78]]:[[6.4,.655],[7.05,.655],[7.6,.98],[8.05,1],[8.7,1.02],[9.05,1.02],[9.8,.97],[10,.97],[10.45,1.36],[10.95,1.4],[Ir-.04,1.14]]),ancla:Qe(i?[[6.4,[.5,.66]],[7.05,[.5,.66]],[7.6,[.5,.66]],[10,[.5,.67]],[10.45,[.5,.62]],[10.95,[.5,.62]],[Ir-.04,[.5,.62]]]:[[6.4,[.5,.7]],[7.05,[.5,.7]],[7.54,[.7,.51]],[8.05,[.7,.51]],[8.7,[.71,.5]],[10,[.71,.5]],[10.45,[.72,.45]],[10.95,[.72,.45]],[Ir-.04,[.715,.48]]])}),Hp=i=>({frente:Qe([[13.5,1],[13.98,0]]),p:Qe([[13.55,0],[14.9,.5,ot]]),sube:Qe([[13.12,0],[13.52,.4],[13.98,0,dh]]),tapa:Qe([[Ds[1]-.02,1],[12.16,0]]),crece:Qe([[11.72,0],[12.34,1]]),fondo:Qe([[12.92,0],[13.5,.8],[14.3,1]]),firma:Qe([[13.5,0],[14.3,1],[15.5,1],[15.95,0]]),giro:Qe([[12.16,0],[12.85,.2,ot],[13.4,0]]),alto:Qe(i?[[12.16,.51],[12.56,.79],[12.85,.82,ot],[13.22,.5]]:[[12.16,.74],[12.56,1.44],[12.85,1.49,ot],[13.22,.67]]),libre:Qe([[13.1,0],[13.9,1]]),zoom:Qe(i?[[15.5,1],[16.05,.94]]:[[15.5,1],[16.05,.8]]),ancla:Qe(i?[[12.16,[.5,.67]],[12.56,[.44,.8]],[12.85,[.44,.82],ot],[13.22,[.5,.6]],[13.52,[.5,.6]],[13.98,[.5,.5]],[15.5,[.5,.5]],[16.05,[.5,.62]]]:[[12.16,[.705,.5]],[12.56,[.755,.68]],[12.85,[.755,.7],ot],[13.22,[.7,.5]],[13.52,[.7,.5]],[13.98,[.5,.5]],[15.5,[.5,.5]],[16.05,[.69,.52]]]),barrido:Qe([[11.62,-.35],[12.2,-.05],[12.85,.5,ot],[13.4,0]]),a:Qe(i?[[15.62,0],[16.1,1],[16.3,1],[16.72,.27],[17.2,.25,ot],[17.7,0]]:[[15.62,0],[16.1,1],[16.3,1],[16.72,.5],[17.2,.485,ot],[17.72,0]]),b:Qe(i?[[15.62,0],[16.1,1],[16.36,1],[16.78,.52],[17.2,.5,ot],[17.75,0]]:[[15.62,0],[16.1,1],[16.36,1],[16.78,.665],[17.2,.65,ot],[17.78,0]]),c:Qe(i?[[15.62,0],[16.1,1],[16.42,1],[16.84,.77],[17.2,.75,ot],[17.8,0]]:[[15.62,0],[16.1,1],[16.42,1],[16.84,.83],[17.2,.815,ot],[17.84,0]])});function qp(i,{reducido:e,despertar:t}){let n=ae=>i.querySelector(ae),r=ae=>[...i.querySelectorAll(ae)],s=n(".escenario"),a=n(".lienzo"),o=n("canvas.lata"),l=o.getContext("2d"),c=r(".escena").map(ae=>({el:ae,de:+ae.dataset.de,a:+ae.dataset.a})),h=n(".rotulos"),u=n(".cierre"),d=n(".cierre .tinta"),f=n(".cierre .luz"),g=r(".etapa"),v=r(".filo"),m=matchMedia("(pointer: coarse), (max-width: 760px)").matches,p=m?Ch.celular:Ch.escritorio,y=new il({carpeta:m?"media/recorrido/lata-m/":"media/recorrido/lata/",...p,ventana:m?5:8,alCambiar:()=>{D=!0,t()}}),_=1,x=1,T=!1,A=kp(!1),C=Vp(!1),R=Hp(!1),b=0,S=0,I=!1,D=!0,F=null,k=null,H=0,N=0;function j(){let ae=s.clientWidth,ve=s.clientHeight;if(!ae||!ve)return;_=ae,x=ve,Kt=null,B=parseFloat(getComputedStyle(s).top)||0;let ye=_/x<.92;ye!==T&&(T=ye,A=kp(ye),C=Vp(ye),R=Hp(ye)),i.classList.toggle("vertical",ye),i.classList.toggle("bajo",!ye&&x<480);let Re=Math.min(devicePixelRatio||1,2),ze=Math.round(_*Re),Je=Math.round(x*Re);(o.width!==ze||o.height!==Je)&&(o.width=ze,o.height=Je),D=!0,I=!1,t()}new ResizeObserver(j).observe(s);let B=0,Y=()=>cy(Dn((B-i.getBoundingClientRect().top)/(x*zp),-1.2,oy));function te(ae){let ve=C.escala(ae)*x/1080*(T?1:Math.min(1,_/x/1.52)),[ye,Re]=C.foco(ae),[ze,Je]=C.ancla(ae);return{k:ve,x:ze*_-ye*ve,y:Je*x-Re*ve,cx:ze*_,cy:Je*x}}let ce={cx:473.4,cy:550.2,a:437.3,b:323.4,ang:(95.6-90)*Math.PI/180},we=NaN;function fe(ae){if(b>=6.8&&b<13.7&&(o.style.transform=`translateY(${(e()?0:Math.sin(ae*.9)*x*.0035*gt(b,7,7.6)*(1-gt(b,11,11.3))).toFixed(2)}px)`),b===we&&!D)return;we=b,D=!1;let ve=o.width/_;if(l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,o.width,o.height),b<(F?Ls[0]:6.5)||b>(k?Ds[1]+.01:13.6)){if(o.style.visibility="hidden",b>4.6&&b<7){let ue=y.en(0);ue&&ue.i===0&&F?.moneda.pintar(ue.imagen)}else y.soltar();return}o.style.visibility="visible",l.setTransform(ve,0,0,ve,0,0),l.imageSmoothingQuality="high";let ye=te(b),Re=ye.y,ze=y.posicion(C.cuadro(b)),Je=y.en(ze);if(!Je)return;let{imagen:w}=Je,U=960*ye.k,G=1080*ye.k,W=F?gt(b,...Ls):gt(b,6.5,6.8);if(W<=0)return;let O=0;if(Re>0&&ze>y.posicion(122)&&ze<y.posicion(142)){let Se=xe=>Math.round((Re+xe*G)*ve)/ve;O=.15;for(let xe=0;xe<14;xe++){let Oe=O*xe/14,We=O*(xe+1)/14;l.globalAlpha=At((xe+.5)/14),l.drawImage(w,0,Oe*w.height,w.width,(We-Oe)*w.height,ye.x,Se(Oe),U,Se(We)-Se(Oe))}}l.globalAlpha=W,l.drawImage(w,0,O*w.height,w.width,(1-O)*w.height,ye.x,Re+O*G,U,(1-O)*G),l.globalAlpha=1;let se=k?gt(b,...Ds):0;if(se>0){let ue=ye.x+Vn(.18,.82,se)*U,Se=U*.05,xe=l.createLinearGradient(ue-Se,0,ue+Se,G*.03);xe.addColorStop(0,"#000"),xe.addColorStop(1,"#0000"),l.globalCompositeOperation="destination-out",l.fillStyle=xe,l.fillRect(0,0,_,x),l.globalCompositeOperation="source-over"}}let Pe=new P,Ve=new Ct,q=new Ct,$=new P,oe=new P,Me=new P(0,1,0),Te,qe=[];function et(){let ae=F.piezas.diafragma_D;F.raiz.updateMatrixWorld(!0),Te=new Ot().setFromObject(ae,!0).getCenter(new P);let ve=F.piezas.placa_D;ve.userData.centro=new Ot().setFromObject(ve,!0).getCenter(new P);for(let ye of Object.values(F.piezas))ye.userData.giro=ye.quaternion.clone();for(let[ye,Re,ze,Je,w]of hy){let U=document.createElement("div");U.className="rotulo "+(Je<0?"arriba":"abajo")+(/Tapa|Tela/.test(ze)?" ancho":""),U.innerHTML="<i></i><span>"+ze+"</span>",h.append(U);let G=F.piezas[ye];qe.push({el:U,z:G,lado:Je,largo:w,punto:new P(...Re).multiplyScalar(.001).divide(G.scale)})}}function L(ae,ve,ye){let{piezas:Re,raiz:ze,scene:Je,camera:w,control:U,luces:G}=F,W=e(),O=A.abre(b),se=Dn(O),ue=Dn(O-1),Se=A.retira(b),xe=A.giro(b),Oe=W?0:1,We=Oe*(1-.8*se);ze.rotation.set(rn.degToRad(xe[0]+.7*Math.sin(ae*.84)*We-ye*1.6*Oe),rn.degToRad(xe[1]+1.1*Math.sin(ae*.63+.8)*We+ve*2.6*Oe*(1-ue)),rn.degToRad(xe[2]+.7*Math.sin(ae*1.05)*We),"ZXY"),ze.position.set(0,.0022*Math.sin(ae*1.05)*We,0),q.copy(ze.quaternion).invert();for(let[ke,lt]of Object.entries(Re)){let ct=lt.userData;lt.position.copy(ct.base),lt.visible=!0;let Dt=uy[ke];if(Dt){let Tn=At(gt(se,Dt[2],Dt[2]+.68)),zt=(Dt[1]-Dt[0])*Tn;ke==="tela_D"&&b>4.3?(zt=(Dt[1]-Dt[0])*.35*At(Dn(O)),lt.position.add($.set(0,-.3*At(Dn(O/1.25)),0).applyQuaternion(q)),O>1.5&&(lt.visible=!1)):b>4.3&&Dt[1]>0&&!Bp.test(ke)?zt=9*(1-At(gt(b,4.9,5.06))):ue>0&&(Bp.test(ke)?zt*=1-ue:(zt+=Math.sign(Dt[1])*ue*ue*620,ue>.97&&(lt.visible=!1))),lt.position.addScaledVector(ct.eje,zt*.001),ke==="placa_D"&&(Ve.setFromAxisAngle(Me,Math.PI*Tn),oe.copy(ct.centro).addScaledVector(ct.eje,zt*.001),lt.position.sub(oe).applyQuaternion(Ve).add(oe),lt.quaternion.copy(Ve).multiply(ct.giro))}else if(Se>0){let Tn=Se*Se;ke.endsWith("_I")?b<4?lt.position.x-=Tn*.62:lt.position.add($.set(-.42*Tn,0,0).applyQuaternion(q)):lt.position.y+=Tn*.46,Se>.98&&(lt.visible=!1)}}let Be=W?.35*Fi(b,3.86,4.08,4.9,5.02):Fi(b,3.86,4.08,4.9,5.02)*cp(ae);U.golpe.value=Be,Re.bobina_D.position.addScaledVector(Re.bobina_D.userData.eje,-Be*.0011),F.adentro.visible=b>2.04&&b<5.14;let it=A.apaga(b);U.apaga.value=it,F.modelo.visible=!0;for(let ke of["tapa_I","logo_I"])Re[ke].matrixAutoUpdate=!0;ze.updateMatrixWorld(!0);let ft=At(gt(b,2.1,2.85))*(1-At(gt(b,5,5.44))),bt=At(gt(b,2.1,2.85))*(1-At(gt(b,3.5,4.02)));Pe.set(0,Vn(.052,.045,gt(b,.9,1.5)),0);let ht=Re.diafragma_D.userData.eje;Pe.lerp(Te,ft).addScaledVector(ht,bt*(T?.022:.027)),Pe.applyMatrix4(ze.matrixWorld);let xt=T?A.ancho(b):Math.max(A.alto(b)*_/x,b>2.05&&b<4?A.alto(b)*1.6:0);wp(w,Pe,xt,A.ancla(b),_,x),U.tinte.value=H,U.estudio.value=A.estudio(b),U.contorno.value=A.contorno(b),U.rebote.value=A.rebote(b),U.deriva.value=A.luzGira(b)*1.4+.12*Math.sin(ae*.5)*Oe,Je.environmentIntensity=A.env(b),Je.environmentRotation.set(.26,1.27+A.luzGira(b)+.05*Math.sin(ae*.4)*Oe,-.25),G.key.intensity=A.key(b),G.kicker.intensity=A.kicker(b),G.edge.intensity=A.edge(b),G.fill.intensity=.22*Dn(A.estudio(b)),re(ae),He(ae)}let ne=new P(0,0,1),Q=new P,Z=new P,J=new Ct,me=new Ct;function re(ae){let{anillos:{grupo:ve,u:ye},piezas:Re,raiz:ze,camera:Je}=F;if(ve.visible=b>3.82&&b<6.62,!ve.visible)return;let w=e(),U=Re.diafragma_D,G=At(gt(b,4.62,4.94)),W=At(gt(b,5,5.44));Q.set(.0643,0,0).applyQuaternion(U.quaternion).add(U.position).applyMatrix4(ze.matrixWorld),Z.set(-1,0,0).applyQuaternion(U.quaternion).applyQuaternion(ze.quaternion).normalize(),J.setFromUnitVectors(ne,Z),me.identity(),ve.quaternion.copy(J).slerp(me,G),ve.position.copy(Q).lerp(Pe.set(.004,.012,0).applyMatrix4(ze.matrixWorld),W),ve.position.z-=A.fondo(b),ve.updateMatrixWorld(!0),ye.uT.value=w?.24:ae*fh%1,ye.uFlujo.value=w?.3:ae*.26%1,F.control.ondas.value.set(ve.position.x,ve.position.y,Math.min(ve.position.z,-.05),ye.uT.value),ye.uAmp.value=A.sube(b),ye.uLuz.value=A.brasa(b),ye.uFrente.value=A.frente(b),ye.uSilencio.value=A.silencio(b),ye.uCresta.value=.012*Fi(b,4.34,4.4,4.7,4.76)+.015*Fi(b,6,6.06,6.48,6.56);let O=Fi(b,3.86,4.06,4.46,4.62);F.anillos.polvo.visible=O>.01,ye.uPolvo.value=O,ye.uTiempo.value=w?0:ae%1e3,ye.uPunto.value=ye.uPantalla.value.y,ye.uGira.value=ae*.1*(w?0:1)+b*.5,ye.uCalma.value.set(...T?[-.1,-.62,1.25,.62]:[-.62,-.02,.62,.8]),ye.uCalmaK.value=Fi(b,3.86,4,4.5,4.6)*.85+Fi(b,5.02,5.24,5.98,6.08),ye.uSombraK.value=.86*At(gt(b,4.96,5.2))*(1-At(gt(b,6.02,6.2)))}let be=0,Ye=NaN;function Xe(ae){let{anillos:{u:ve,sombrear:ye},moneda:Re,adentro:ze,scene:Je,raiz:w}=F;ve.uSombraK.value<=0||Math.abs(b-Ye)<1e-4&&be++%6||(Ye=b,ye(ae,Je,Pe.set(0,.045,0).applyMatrix4(w.matrixWorld),[F.anillos.grupo,Re.disco,ze]))}let E=new Fe,M=new Fe,V=new Fe,X=new Fe,ee=new P,K=new P,Ie=new P,ge=new Ct,De=new Ct,Ne=new P,he=new qt,Ae=new P,je=new P;function He(ae){let{moneda:{disco:ve,u:ye,calzar:Re},piezas:ze,raiz:Je,camera:w,anillos:U}=F,G=A.suelta(b),W=A.vuela(b);if(ve.visible=!1,G<=0||b>Ls[1]+.04)return;let O=te(6.9),se=O.k,ue=Re(w,_,x,{x:O.x+ce.cx*se,y:O.y+ce.cy*se,a:ce.a*se,b:ce.b*se,ang:ce.ang},{x:O.x,y:O.y,w:960*se,h:1080*se}),Se=ze.tapa_I;ee.set(-.0828,0,0).applyQuaternion(Se.quaternion).add(Se.position).applyMatrix4(Je.matrixWorld),Ie.set(-1,0,0).applyQuaternion(Se.quaternion).applyQuaternion(Je.quaternion).normalize(),je.set(0,1,0).applyQuaternion(Se.quaternion).applyQuaternion(Je.quaternion).normalize(),Ae.crossVectors(je,Ie).normalize(),je.crossVectors(Ie,Ae),ge.setFromRotationMatrix(E.makeBasis(Ae,je,Ie)),E.compose(ee,ge,Ne.set(1,1,1));let xe=At(W),Oe=Vn(W*W*(3-2*W),1-(1-W)**2.2,.35),We=At(Dn(W/.42)),Be=(ue.tau-2*Math.PI)*At(gt(W,.1,1)*.86+.14*Oe*gt(W,.1,.4));De.setFromEuler(he.set(Be,0,ue.rho*At(gt(W,.3,1)),"ZXY")),Ve.identity(),q.copy(ge).slerp(Ve,We),De.multiply(q),K.set(w.position.x+ue.x,w.position.y+ue.y,w.position.z-ue.d),ee.addScaledVector(Ie,.024*G*(1-xe)),ee.lerp(K,xe),ee.y=Vn(ee.y,K.y,At(gt(W,.05,.6)));let it=Dn(-Be/(Math.PI/2)),ft=it>=1;M.compose(ee,De,Ne.set(1,1,ft?1:Vn(1,.13,At(it)))),ft&&(ve.visible=!0,ve.matrix.copy(M),ve.matrixWorldNeedsUpdate=!0,ye.pinta.value=At(gt(b,6.66,6.8)),ye.corre.value=1.5*Math.sin(Be*1.5+.6)),X.copy(E).invert();for(let bt of["tapa_I","logo_I"]){let ht=ze[bt];ht.visible=!ft,!ft&&(ht.updateMatrix(),V.multiplyMatrices(Je.matrixWorld,ht.matrix).premultiply(X).premultiply(M),ht.matrix.copy(Je.matrixWorld).invert().multiply(V),ht.matrixAutoUpdate=!1,ht.matrixWorldNeedsUpdate=!0)}if(A.apaga(b)>=1)for(let[bt,ht]of Object.entries(ze))bt!=="tapa_I"&&bt!=="logo_I"&&(ht.visible=!1)}function Ee(){if(!(b<2.3||b>3.9))for(let{el:ae,z:ve,lado:ye,largo:Re,punto:ze}of qe){Pe.copy(ze).applyMatrix4(ve.matrixWorld).project(F.camera);let Je=(Pe.x*.5+.5)*_,w=(.5-Pe.y*.5)*x;ae.style.transform=`translate(${Je.toFixed(1)}px,${w.toFixed(1)}px)`,ae.style.setProperty("--largo",(T?_*(.05+Re*.5):Re*x).toFixed(1)+"px")}}function $e(){a.style.visibility=b<Ls[1]+.04&&F||b>Ds[0]-.01&&k?"visible":"hidden"}let z=r(".foto").map(ae=>({el:ae,de:+ae.dataset.de,a:+ae.dataset.a})),pe=r(".tecnica");function _e(){let ae=b<6.5?!F:b>12&&!k;if(i.classList.toggle("con-fotos",ae),!ae)return;for(let Re of z){let ze=Fi(b,Re.de-.12,Re.de+.08,Re.a-.08,Re.a+.12);ze>.01&&!Re.el.src&&(Re.el.src=Re.el.dataset.src),Re.el.style.opacity=ze.toFixed(3)}let ve=b>15.3,ye=[0,R.a(b),R.b(b),R.c(b),1];pe.forEach((Re,ze)=>{b>14&&!Re.src&&(Re.src=Re.dataset.src),Re.style.visibility=ve?"visible":"hidden",Re.style.clipPath=`inset(0 ${((1-ye[ze+1])*100).toFixed(3)}% 0 ${(ye[ze]*100).toFixed(3)}%)`,Re.style.opacity=ze===3?At(gt(b,15.3,15.6)).toFixed(3):1})}let Le=-2;function de(){let ae=-1;c.forEach((Re,ze)=>{b>=Re.de&&b<Re.a&&(ae=ze)}),ae!==Le&&(c.forEach(({el:Re},ze)=>{let Je=ze===ae;Re.classList.toggle("activa",Je),Re.classList.toggle("paso",!Je&&ze<ae),Re.toggleAttribute("inert",!Je)}),Le=ae),h.classList.toggle("ver",b>2.78&&b<3.56&&!!F);let ve=b>4.6&&b<6.24;i.classList.toggle("sobre-naranja",ve);let ye=Dn(gt(b,7.05,12.8));i.style.setProperty("--avance",(4+96*ye).toFixed(1)+"%")}let ie=n(".dato"),Ue=ae=>Math.round(ae).toLocaleString("es-AR"),Ke="";function Mt(){let ae="";k&&(b>7.36&&b<8?ae="segmentos  158":b>8.2&&b<9.08?ae="tri\xE1ngulos  "+Ue(k.triangulos*At(gt(b,8.12,8.72))):b>9.22&&b<10.12?ae="imagen  4096 \xD7 4096 px":b>10.32&&b<11.32?ae="ior  1.333":b>11.86&&b<12.84&&(ae="gotas  "+Ue(k.gotas*Dn(R.crece(b)))+`
draw calls  1`)),ae!==Ke&&(Ke=ae,ie.classList.toggle("ver",!!ae),ae&&(ie.innerHTML=ae.split(`
`).map(ve=>{let[ye,Re]=ve.split("  ");return`<span>${ye}</span><b>${Re}</b>`}).join("")))}function mt(){let ae=b>15.62;if(u.classList.toggle("ver",ae),!ae)return;let ve=[0,R.a(b),R.b(b),R.c(b),1],ye=Re=>(Re*100).toFixed(3)+"%";d.style.clipPath=`inset(0 ${ye(1-ve[1])} 0 0)`,f.style.clipPath=`inset(0 0 0 ${ye(ve[1])})`,u.classList.toggle("uno",b>15.98),u.classList.toggle("dos",b>17.38),u.classList.toggle("fin",b>17.72),g.forEach((Re,ze)=>{let Je=(ve[ze+1]-ve[ze])*_,w=ve[ze]*_;Re.style.transform=`translateX(${w.toFixed(1)}px)`,Re.style.width=Math.max(0,Je).toFixed(1)+"px",Re.classList.toggle("ver",b>16.2&&b<17.84&&Je>(T?62:120))}),v.forEach((Re,ze)=>{let Je=ve[ze+1];Re.style.transform=`translateX(${(Je*_).toFixed(1)}px)`,Re.style.opacity=Je>.002&&Je<.998?1:0})}let Kt=null;function Nn(){let ae=k.medida(_/x),ve=te(Ir);Kt={alto:ae.alto,acerca:Ki.escala*ve.k/x/ae.unidad,x:(ve.x+Ki.x*ve.k)/_,y:(ve.y+Ki.y*ve.k)/x,corre:ae.centro-.5}}function io(ae,ve,ye){let Re=e()?0:1,ze=Re*gt(b,11.9,12.3);Kt||Nn();let Je=R.libre(b),w=1-At(gt(b,Ds[1],12.16)),U=R.alto(b)/Kt.alto,G=Vn(Vn(U,Kt.acerca,w),1,Je)*R.zoom(b),[W,O]=R.ancla(b),se=[Vn(W,Kt.x,w),Vn(O-Kt.corre*U*(1-Je),Kt.y,w)],ue=Gs.forzar||(b>15.62?[R.a(b),R.b(b),R.c(b)]:null);return{p:R.p(b),frente:R.frente(b),tapa:R.tapa(b),sube:R.sube(b),crece:R.crece(b),fondo:R.fondo(b),firma:R.firma(b),grano:b>13.5,giro:R.giro(b),acerca:G,ancla:se,barrido:R.barrido(b),cortes:ue,t:ae*Re,x:ve*ze,y:ye*ze}}let ti=[[-9,.7],[1,1.8],[2.4,3.1],[3.75,4.3],[4.8,5.6],[6.1,7.13],[7.25,7.93],[8.1,8.9],[9.18,10.05],[10.22,11],[11.4,12.7],[13,13.3],[13.8,15.2],[15.7,16.95],[17.5,18.2]],ks=ae=>{let ve=ti[0][1];for(let[ye,Re]of ti)ae>=ye&&(ve=Re);return ve},Vs=0;function ro(ae){let ve=S-b,ye=Math.sign(ve),Re=Math.abs(ve)*(1-Math.exp(-ae/.11)),ze=(Ji[ye>0?0:1]-b)*ye;if((Ji[ye>0?1:0]-b)*ye<=0||Re<=ze)return ye*Re;let w=1+2*gt(Math.abs(ve),3.6,8);return ye*Math.min(Re,Math.max(0,ze)+(Ji[1]-Ji[0])/Gp*ae*w)}function Ur(ae,ve){return H=e()?N:H+Dn(N-H,-ae/1.5,ae/1.5),S=Y(),e()&&(S=ks(S)),!I||Math.abs(S-Vs)>1.6||e()?(b=S,I=!0):b+=ro(ae),Vs=S,Math.abs(S-b)<2e-4&&(b=S),$e(),fe(ve),de(),Mt(),mt(),_e(),b<Ls[1]+.05?F?"jbl":null:b>Ds[0]-.02&&k?"agua":null}let Hs=NaN,$i=0;function so(ae,ve,ye,Re,ze,Je){if(b<Ls[1]+.05)L(Re,ze,Je),Ee(),F.anillos.grupo.visible&&(ae.getDrawingBufferSize(F.anillos.u.uPantalla.value),Xe(ae)),ae.render(F.scene,F.camera);else{let w=io(Re,ze,Je);if(m&&w.cortes&&w.cortes[2]>0&&b===Hs&&ve===$i)return;Hs=b,$i=ve,k.pintar(ae,_/x,w,x)}}r(".colores button").forEach((ae,ve,ye)=>ae.addEventListener("click",()=>{N=ve,ye.forEach((Re,ze)=>Re.setAttribute("aria-pressed",String(ze===ve))),n(".colores p").textContent=ae.getAttribute("aria-label"),t()}));let Gs={forzar:null,raiz:i,escenario:s,lienzo:a,paso:Ur,pintar3d:so,medir:j,leer:Y,get s(){return b},async cargarJBL(ae,ve){let ye=await Sp(ae,ve,{movil:m});await ve.compileAsync?.(ye.scene,ye.camera),F=ye,et(),D=!0},async cargarAgua(ae,ve){let ye=await Op(ae,ve);await ye.resto,await ye.preparar(ve),k=ye,D=!0},cargarCuadros:()=>y.cargar(),cargarFinal:()=>y.cargarExtra(),scene:{set environment(ae){for(let ve of[F,k])ve&&(ve.scene.environment=ae)}},get tieneJBL(){return!!F},get tieneAgua(){return!!k},get jbl(){return F},get agua(){return k},secuencia:y,cuadro:()=>C.cuadro(b),saltar(ae){I=!1,scrollTo({top:scrollY+i.getBoundingClientRect().top-B+ly(ae)*x*zp,behavior:"instant"})}};return Gs}var Nr=i=>document.querySelector(i),Dh=i=>[...document.querySelectorAll(i)],jp=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),gi=matchMedia("(prefers-reduced-motion: reduce)"),fy=(i,e)=>i.forEach((t,n)=>t.setAttribute("aria-pressed",String(n===e))),$a=Dh("[data-stage]"),an=$a[0],Fs=Nr('[data-stage="historia"]'),Qa=Dh(".palette button"),Lr=Nr(".turn input"),bn={},Ph=new Set,eo=new Map,gn={x:0,y:0,tx:0,ty:0},Ih=Nr(".word"),mi=0,sn=null,zs=0,Ns=0,Bs=0,Dr=0,Fr=null,Lh=0,Pt,Us,hn=null,Os=0,ei=0,Ja=0,to=1,Za=0;document.addEventListener("close",Qt,!0);sp(Ih.querySelector(".streaks"));function py(i,e){let t=an.querySelector(".poster");if(bn.shoe||!an.closest("[data-fallback]")||gi.matches||!t.animate){t.src=i;return}let n=t.cloneNode();an.querySelector(".arriving")?.remove(),n.className="arriving",n.onload=()=>{if(!n.isConnected)return;an.querySelector(".departing")?.remove(),t.getAnimations().forEach(o=>o.cancel()),t.className="departing",n.className="poster";let r={translate:"0 0",scale:"1",rotate:"0deg"},s=o=>({translate:o*106+"vw 0",scale:".84",rotate:o*8+"deg"}),a={duration:1120,easing:"cubic-bezier(.46,.04,.17,1)"};t.animate([r,s(e)],a).onfinish=()=>t.remove(),n.animate([s(-e),r],a)},n.src=i,an.append(n)}function Yp(i,e=1){mi=(i+Qa.length)%Qa.length;let t=Qa[mi].dataset.color;fy(Qa,mi),Nr("#colorLive").textContent="Nike Dunk \xB7 "+t,an.setAttribute("aria-label","Nike Dunk en tres dimensiones \xB7 "+t),py(window.ifPosters?.[mi]??"media/"+(mi===0?"panda":t.toLowerCase())+".webp",e),bn.shoe?.setColor(mi,e),Qt()}Qa.forEach((i,e)=>i.onclick=()=>{e!==mi&&Yp(e)});for(let i of Dh("[data-step]"))i.onclick=()=>Yp(mi+Number(i.dataset.step),Number(i.dataset.step));function Kp(){let i=String(Math.round(Xa(zs)*180/Math.PI));Lr.value!==i&&(Lr.value=i,Lr.setAttribute("aria-valuetext",Lr.value+" grados"))}function Fh(){if(Fr||sn)return;gn.tx=gn.ty=0;let i=Xa(Ns);Fr={from:i,tilt:Dr,start:performance.now(),duration:570+420*Math.sqrt(Math.max(Math.abs(i)/Math.PI,Math.abs(Dr)))},Qt()}Lr.oninput=()=>{Fr=null,zs=Number(Lr.value)*Math.PI/180,Bs=0,Qt()};for(let i of["pointerup","pointercancel","lostpointercapture","keyup","blur"])Lr.addEventListener(i,Fh);an.addEventListener("pointerdown",i=>{!i.isPrimary||i.button!==0||!bn.shoe||sn||(Fr=null,zs=Xa(Ns),Bs=Dr,sn={id:i.pointerId,x:i.clientX,y:i.clientY},an.setPointerCapture(i.pointerId))});an.addEventListener("pointermove",i=>{if(!sn||sn.id!==i.pointerId)return;let e=(i.clientX-sn.x)*Math.PI*2/Math.min(an.clientWidth,920);zs+=e,Bs=jp(Bs+(i.clientY-sn.y)*.004,-.5,.61),sn.x=i.clientX,sn.y=i.clientY,Kp(),Qt()});function my(i){!sn||i.pointerId!==sn.id||(sn=null,Fh())}for(let i of["pointerup","pointercancel","lostpointercapture"])an.addEventListener(i,my);window.addEventListener("blur",()=>{sn&&(sn=null,Fh())});window.addEventListener("pointermove",i=>{i.pointerType==="touch"||sn||gi.matches||(gn.tx=i.clientX/innerWidth*2-1,gn.ty=i.clientY/innerHeight*2-1)});document.documentElement.addEventListener("pointerleave",()=>{gn.tx=gn.ty=0});ap(gi);var wn=qp(Nr("#recorrido"),{reducido:()=>gi.matches,despertar:()=>Qt()}),Zi=!1;function no(){Lh=jp(-Nr("#nike").getBoundingClientRect().top/innerHeight),Qt()}addEventListener("scroll",no,{passive:!0});addEventListener("resize",no);gi.addEventListener("change",()=>{gn.tx=gn.ty=0,no()});function Qt(){!Os&&!document.hidden&&(Zi||Pt&&!Pt.getContext().isContextLost())&&(Os=requestAnimationFrame(vy))}function Nh(i,e){i.closest("section").dataset.fallback="",i.classList.remove("live","frozen"),bn[i.dataset.stage]=null,console.warn("Vista est\xE1tica de "+i.dataset.stage,e)}async function Uh(i){let e=i.dataset.stage;if(!(!Pt||Ph.has(e))){Ph.add(e);try{e==="shoe"?(bn.shoe=await rp(Us),mi!==0&&bn.shoe.setColor(mi,1,!0)):(await wn.cargarJBL(Us,Pt),bn.historia=wn),Qt()}catch(t){Nh(i,t)}}}function Jp(){let i=navigator.connection;return!i?.saveData&&!["slow-2g","2g"].includes(i?.effectiveType)}function gy(){if(Ph.has("historia")||!Jp())return;let i=()=>{hn===an&&!document.hidden&&!sn&&Uh(Fs)};window.requestIdleCallback?window.requestIdleCallback(i,{timeout:800}):setTimeout(i,120)}var Xp=!1;function by(){let i=wn.leer();i>-.6&&Uh(Fs),i>.9&&wn.cargarCuadros(),!Pt&&i>6&&wn.cargarFinal(),Pt&&!Xp&&(i>6.2||i>1.6&&bn.historia&&Jp())&&(Xp=!0,wn.cargarAgua(Us,Pt).then(Qt,e=>{console.warn("Sin escena de agua",e),wn.cargarFinal(),Qt()}))}function Zp(i,e,t){let n=i.dataset.stage,r=i.clientWidth,s=i.clientHeight,a=n==="shoe"?Math.max(r,innerWidth):r;if(!a||!s)return;let o=Math.min(devicePixelRatio,1.9),l=n==="historia"&&wn.s<7?Math.max(o,1.5*to):o,c=Math.min(l,Math.sqrt(214e4/(a*s)))*to,h=Math.round(a*c),u=Math.round(s*c),d=Pt.domElement;(d.width!==h||d.height!==u)&&Pt.setSize(h,u,!1);let{x:f,y:g}=gn;n==="shoe"&&(Ih.style.translate=gi.matches?"none":(-f*.72).toFixed(2)+"vw "+(Lh*8-g*.67).toFixed(2)+"vh",Ih.style.rotate=gi.matches?"none":"y "+(f*3.2).toFixed(2)+"deg",bn.shoe.render(Pt,a/s,e,t,f,g,Ns,Dr,gi.matches?0:Lh,gi.matches,r/a)),n==="historia"&&wn.pintar3d(Pt,a,s,t,f,g)}function xy(i,e){if(hn!==i){if(hn&&bn[hn.dataset.stage]){if(eo.get(hn)>0){let t=hn.querySelector(".still")||document.createElement("canvas");t.className="still",t.setAttribute("aria-hidden","true"),Zp(hn,0,e),t.width=Pt.domElement.width,t.height=Pt.domElement.height,t.getContext("2d").drawImage(Pt.domElement,0,0),hn.append(t),hn.classList.add("frozen")}hn.classList.remove("live")}hn=i,i&&(i.querySelector(".still")?.remove(),i.append(Pt.domElement),i.classList.remove("frozen"))}}function vy(i){if(Os=0,document.hidden||document.querySelector("dialog[open]")){ei=0;return}let e=ei?i-ei:16,t=Math.min(.07,e*.001),n=gi.matches;if(!n&&ei&&e<(Zi?7:13.8)){Qt();return}let r=null;Zi&&(by(),r=wn.paso(t,n?0:Ja));let s=null,a=0;if(bn.shoe&&eo.get(an)>0&&(s=an,a=eo.get(an)),bn.historia&&(eo.get(Fs)>=.2||!s&&Zi)&&(s=Fs),s===Fs&&!r){Fs.classList.remove("live"),ei=i,n||(Ja+=t),n||Qt();return}if(!s){ei=Zi?i:0,Zi&&!n&&(Ja+=t,Qt());return}s!==hn&&(ei=0,Za=0,to=1),!n&&e>37&&e<180&&ei?++Za>18&&to>.76&&(to*=.86,Za=0):Za=Math.max(0,Za-1),ei=i,n||(Ja+=t);let o=n?0:Ja,l=(c,h,u)=>n?h:c+(h-c)*(1-Math.exp(-u*t));if(Fr){let{start:c,duration:h,from:u,tilt:d}=Fr,f=n?1:rn.smootherstep(i-c,0,h);zs=Ns=u*(1-f),Bs=Dr=d*(1-f),f===1&&(Fr=null),Kp()}else Ns+=l(0,Xa(zs-Ns),sn?27:12),Dr=l(Dr,Bs,17);gn.x=l(gn.x,gn.tx,5),gn.y=l(gn.y,gn.ty,5);try{let c=s===an&&hn!==an;xy(s,o),Zp(hn,t,o),hn.classList.add("live"),c&&gy()}catch(c){Nh(s,c),hn=null}n||Qt()}function _y(){try{Pt=new Qc({alpha:!0,antialias:!0,powerPreference:"default"}),Pt.toneMapping=dc,Pt.domElement.setAttribute("aria-hidden","true"),Us=Nu(Pt),Pt.domElement.addEventListener("webglcontextlost",()=>{Os&&cancelAnimationFrame(Os),Os=0;for(let t of $a)t.classList.remove("live","frozen")}),Pt.domElement.addEventListener("webglcontextrestored",()=>{Us=Nu(Pt);for(let t of $a)bn[t.dataset.stage]&&(bn[t.dataset.stage].scene.environment=Us,bn[t.dataset.stage].restore?.());Qt()})}catch(t){$a.forEach(n=>Nh(n,t));return}location.hash&&location.hash!=="#nike"&&scrollY===0&&performance.getEntriesByType("navigation")[0]?.type==="navigate"&&document.querySelector(location.hash)?.scrollIntoView({behavior:"instant"});let i=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&(Uh(n.target),i.unobserve(n.target))},{rootMargin:"0% 0px 20% 0px"}),e=new IntersectionObserver(t=>{for(let n of t)eo.set(n.target,n.intersectionRatio),n.isIntersecting||(n.target.querySelector(".still")?.remove(),n.target.classList.remove("frozen"));Qt()},{threshold:Array.from({length:21},(t,n)=>n/20)});for(let t of $a)i.observe(t),e.observe(t);document.addEventListener("visibilitychange",()=>{ei=0,Qt()}),addEventListener("pageshow",no),no()}new IntersectionObserver(([i])=>{Zi=i.isIntersecting,Zi&&(ei=0,Qt())},{rootMargin:"12% 0px"}).observe(Nr("#recorrido"));_y();/^(localhost|127\.)/.test(location.hostname)&&(window.__recorrido=wn,window.__foto=(i,e=innerWidth,t=innerHeight)=>(Pt.setSize(e,t,!1),i&&(wn.forzar=i),wn.pintar3d(Pt,innerWidth,innerHeight,0,0,0),wn.forzar=null,Pt.domElement.toDataURL("image/png")));})();
